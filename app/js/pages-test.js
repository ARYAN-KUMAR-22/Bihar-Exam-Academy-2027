/* Mock test centre, test player, results, question bank, PYQ bank and Mains answer writing. */
(function () {
  'use strict';
  var BEA = window.BEA, esc = BEA.esc, md = BEA.md, S = BEA.state, E = BEA.E;
  var main = function () { return document.getElementById('main'); };
  var EXAMS = function () { var o = {}; BEA.data.exams.list.forEach(function (e) { o[e.id] = e; }); return o; };
  var SCHEMES = { none: { neg: 0, label: 'No negative marking' }, third: { neg: 1 / 3, label: '−1/3 for a wrong answer' }, cce72: { neg: 1 / 3, blankNeg: 1 / 3, optionE: true, label: '72nd CCE rules: wrong −1/3, no bubble −1/3, Option E (not attempted) 0' } };

  /* ---------- Question selection ---------- */
  function areaFilter(area) {
    return function (q) {
      if (area === 'cs') return q.academy === 'cs';
      if (area === 'ped') return q.academy === 'ped';
      if (area === 'lang') return q.academy === 'lang';
      if (area === 'math') return q.academy === 'math';
      if (area === 'gs') return q.academy === 'gs' || q.academy === 'bihar' || (q.src === 'pyq' && q.academy !== 'math');
      if (area === 'cce') return q.src === 'pyq';
      return true;
    };
  }
  function pick(pool, n, filter, seen) {
    var latest = BEA.latestAttempts();
    var c = pool.filter(function (q) { return (!filter || filter(q)) && !seen[q.id]; });
    // unseen-by-you first, then previously wrong, then the rest
    var rank = function (q) { var a = latest[q.id]; return !a ? 0 : (!a.ok ? 1 : 2); };
    c = BEA.shuffle(c).sort(function (a, b) { return rank(a) - rank(b); }).slice(0, n);
    c.forEach(function (q) { seen[q.id] = 1; });
    return c;
  }
  function snapshot(q, section) {
    return { id: q.id, q: q.q, passage: q.passage || null, options: q.options, answer: q.answer, explain: q.explain || '', label: q.label || 'Practice', src: q.src, lesson: q.lesson || null, subject: q.subject || null, academy: q.academy || null, section: section, steps: q.steps || null };
  }
  function startTest(t) {
    t.id = BEA.uid(); t.resp = t.qs.map(function () { return null; }); t.marked = t.qs.map(function () { return false; }); t.visited = t.qs.map(function () { return false; });
    t.times = t.qs.map(function () { return 0; }); t.cur = 0; t.elapsed = 0; t.created = Date.now();
    S.activeTest = t; BEA.save(true); BEA.go('#/test');
  }

  /* ================= Test centre ================= */
  BEA.route('/tests', function () {
    var X = EXAMS(), m = main(), at = S.activeTest, hist = S.tests.slice().reverse();
    var paperNames = ['71st CCE Prelims', '70th CCE Prelims (Re-exam)', '70th CCE Prelims', '69th CCE Prelims', '68th CCE Prelims', '67th CCE Prelims (Re-exam)', '67th CCE Prelims (cancelled)', '66th CCE Prelims', '65th CCE Prelims', '64th CCE Prelims', '63rd CCE Prelims', '60th–62nd CCE Prelims'];
    var subs = Object.keys(BEA.cat.subjects).map(function (k) { return BEA.cat.subjects[k]; }).filter(function (s) { return s.chapters.length && s.chapters.some(function (c) { return BEA.chapterInPath(c); }); });
    m.innerHTML = '<div class="page"><h1>Mock test centre</h1><p class="lead">Timed tests in the exam pattern with a question palette, mark-for-review, negative marking and detailed analysis. Every question shows whether it is a real PYQ (official key) or AI-generated practice.</p>' +
      (at ? '<div class="callout tip"><div class="co-h">Test in progress</div><div class="co-b">' + esc(at.title) + ' — ' + at.resp.filter(function (r) { return r !== null; }).length + ' of ' + at.qs.length + ' answered, ' + Math.max(0, Math.round((at.dur - at.elapsed) / 60)) + ' min left. <a class="btn sm" href="#/test">Resume</a> <button class="btn quiet sm" id="discard">Discard</button></div></div>' : '') +
      '<h2>Full-length mocks</h2><div class="grid g3">' + ['STET', 'TRE', 'CCE'].map(function (id) {
        var e = X[id], mk = e.mock;
        return '<div class="card"><h3 style="margin-top:0">' + BEA.pills([id]) + ' ' + esc(e.short) + ' mock</h3><p class="small">' + mk.questions + ' questions · ' + mk.minutes + ' min · ' + (mk.optionE ? 'wrong −1/3, no bubble −1/3, Option E 0' : mk.neg ? '−1/3 per wrong answer' : 'no negative marking') + '</p><p class="small muted">' + mk.sections.map(function (s) { return esc(s[0]) + ' ' + s[1]; }).join(' · ') + '</p><p class="small muted">' + esc(mk.note) + '</p><a class="btn" href="#/tests/new?kind=full&exam=' + id + '">Start</a></div>';
      }).join('') + '</div>' +
      '<div class="callout limit"><div class="co-h">What the mocks are made of</div><div class="co-b">STET and TRE mocks use AI-generated practice questions written for the syllabus (no verified STET/TRE question texts are available). CCE mocks are assembled from real BPSC Prelims PYQs with official keys; the actual paper will have new questions.</div></div>' +
      '<div class="grid g2" style="margin-top:16px"><form class="card" id="secForm"><h2 style="margin-top:0">Sectional test</h2><label class="f" for="secSub">Subject</label><select id="secSub" style="width:100%">' + subs.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + '</option>'; }).join('') + '</select><div class="grid g2"><div><label class="f" for="secN">Questions</label><input id="secN" type="number" min="5" max="100" value="25"></div><div><label class="f" for="secNeg">Marking</label><select id="secNeg"><option value="third">−1/3</option><option value="none">No negative</option></select></div></div><button class="btn" style="margin-top:10px">Start sectional test</button></form>' +
      '<form class="card" id="paperForm"><h2 style="margin-top:0">Real BPSC Prelims paper</h2><p class="small">Attempt a whole past paper (only questions that have an official key are scored).</p><label class="f" for="ppExam">Paper</label><select id="ppExam" style="width:100%">' + paperNames.map(function (p) { return '<option>' + esc(p) + '</option>'; }).join('') + '</select><label class="f" for="ppScheme">Scoring</label><select id="ppScheme" style="width:100%"><option value="cce72">Current rules (72nd advertisement)</option><option value="third">−1/3 for a wrong answer only</option><option value="none">No negative marking</option></select><p class="small muted">The marking scheme that applied in older papers differed; the score is for practice only.</p><button class="btn" style="margin-top:6px">Start paper (120 min)</button></form></div>' +
      '<form class="card" id="custForm" style="margin-top:16px"><h2 style="margin-top:0">Custom test</h2><div class="grid g4"><div><label class="f" for="cuA">Area</label><select id="cuA"><option value="cs">Computer Science</option><option value="gs">General Studies + Bihar</option><option value="cce">BPSC PYQs only</option><option value="math">Maths & reasoning</option><option value="ped">Teaching aptitude</option><option value="lang">Language</option><option value="mistakes">My wrong answers</option></select></div><div><label class="f" for="cuN">Questions</label><input id="cuN" type="number" min="5" max="150" value="30"></div><div><label class="f" for="cuM">Minutes</label><input id="cuM" type="number" min="5" max="180" value="30"></div><div><label class="f" for="cuS">Marking</label><select id="cuS"><option value="none">No negative</option><option value="third">−1/3</option><option value="cce72">72nd CCE rules</option></select></div></div><button class="btn" style="margin-top:10px">Start custom test</button></form>' +
      '<h2>Your test history</h2>' + (hist.length ? '<div class="tbl-scroll"><table class="data"><thead><tr><th>Date</th><th>Test</th><th>Score</th><th>Accuracy</th><th>Attempted</th><th>Time</th></tr></thead><tbody>' + hist.map(function (t) { return '<tr><td>' + BEA.fmtDate(BEA.isoDate(new Date(t.ts))) + '</td><td><a href="#/results/' + t.id + '">' + esc(t.title) + '</a></td><td>' + t.marks + ' / ' + t.max + '</td><td>' + Math.round(t.accuracy * 100) + '%</td><td>' + (t.correct + t.wrong) + ' / ' + t.n + '</td><td>' + BEA.fmtMin(t.timeUsed) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="empty">No tests yet.</p>') + '</div>';
    var d = document.getElementById('discard'); if (d) d.onclick = function () { if (confirm('Discard the test in progress? Answers will be lost.')) { S.activeTest = null; BEA.save(true); BEA.render(); } };
    document.getElementById('secForm').onsubmit = function (e) { e.preventDefault(); BEA.go('#/tests/new?kind=sectional&sub=' + encodeURIComponent(document.getElementById('secSub').value) + '&n=' + document.getElementById('secN').value + '&scheme=' + document.getElementById('secNeg').value); };
    document.getElementById('paperForm').onsubmit = function (e) { e.preventDefault(); BEA.go('#/tests/new?kind=paper&exam=' + encodeURIComponent(document.getElementById('ppExam').value) + '&scheme=' + document.getElementById('ppScheme').value); };
    document.getElementById('custForm').onsubmit = function (e) { e.preventDefault(); BEA.go('#/tests/new?kind=custom&area=' + document.getElementById('cuA').value + '&n=' + document.getElementById('cuN').value + '&min=' + document.getElementById('cuM').value + '&scheme=' + document.getElementById('cuS').value); };
  }, { nav: 'tests', title: 'Mock tests' });

  /* ================= Build a test ================= */
  BEA.route('/tests/new', function (q) {
    if (S.activeTest && !confirm('A test is already in progress. Discard it and start a new one?')) { BEA.go('#/test'); return; }
    var m = main(); m.innerHTML = '<div class="page"><p class="loading">Preparing your test (loading questions)…</p></div>';
    var kind = q.kind || 'custom', X = EXAMS(), seen = {};
    if (kind === 'full' || kind === 'short') {
      var ex = X[q.exam] || X.STET, mk = ex.mock;
      return BEA.questionPool({ pyq: true }).then(function (pool) {
        var qs = [], short = [], reduced = kind === 'short' && mk.minutes > 120;
        mk.sections.forEach(function (s) { var count = reduced ? Math.round(s[1] * 120 / mk.minutes) : s[1]; var got = pick(pool, count, areaFilter(s[2]), seen); if (got.length < count) short.push(s[0] + ': ' + got.length + ' of ' + count); got.forEach(function (x) { qs.push(snapshot(x, s[0])); }); });
        startTest({ title: ex.short + (reduced ? ' practice mock' : ' full mock'), kind: reduced ? 'short' : 'full', exam: ex.id, dur: mk.minutes * 60 * qs.length / mk.questions, scheme: { neg: mk.neg, blankNeg: mk.blankNeg || 0, optionE: !!mk.optionE }, qs: qs, qualifying: mk.qualifying || [], note: short.length ? 'Not enough questions in the bank for: ' + short.join('; ') + '. Time was reduced in proportion.' : '' });
      });
    }
    if (kind === 'sectional') {
      var subId = q.sub;
      if (!subId) { // weakest subject from analytics, else first CS subject
        var w = BEA.weakChapters()[0]; subId = w ? w.ch.subject : 'L-DB';
      }
      var sub = BEA.cat.subjects[subId]; if (!sub) throw new Error('Unknown subject');
      var n = Math.min(100, +(q.n || 25));
      return BEA.questionPool({ chapters: sub.chapters.map(function (c) { return c.id; }) }).then(function (pool) {
        var qs = pick(pool, n, null, seen).map(function (x) { return snapshot(x, sub.name); });
        if (!qs.length) throw new Error('No auto-scored questions are available for ' + sub.name + ' yet.');
        startTest({ title: 'Sectional: ' + sub.name, kind: 'sectional', dur: qs.length * 60, scheme: SCHEMES[q.scheme || 'third'], qs: qs });
      });
    }
    if (kind === 'chapter') {
      var ch = BEA.cat.chapters[q.ch]; if (!ch) throw new Error('Unknown chapter');
      return BEA.getLesson(ch.id, { quick: q.quick === '1' }).then(function (L) {
        var pool = (L.practice || []).map(BEA.normQ).filter(Boolean);
        var qs = pick(pool, 20, null, seen).map(function (x) { return snapshot(x, ch.title); });
        if (!qs.length) throw new Error('This chapter has no auto-scored questions.');
        var neg = ch.exams.indexOf('TRE') >= 0 || ch.exams.indexOf('CCE') >= 0;
        startTest({ title: 'Chapter test: ' + ch.title, kind: 'chapter', chapter: ch.id, dur: qs.length * 60, scheme: neg ? SCHEMES.third : SCHEMES.none, qs: qs });
      });
    }
    if (kind === 'week') {
      var day = +(q.day || BEA.planDay() || 7), chs = {};
      BEA.plan().days.slice(Math.max(0, day - 7), day).forEach(function (d) { d.tasks.forEach(function (t) { if (t.chapter) chs[t.chapter] = 1; }); });
      var ids = Object.keys(chs);
      if (!ids.length) throw new Error('No chapters were scheduled in the 7 days before Day ' + day + '.');
      return BEA.questionPool({ chapters: ids }).then(function (pool) {
        var qs = pick(pool, 30, null, seen).map(function (x) { return snapshot(x, (BEA.cat.chapters[x.lesson] || {}).subjectName || 'Mixed'); });
        if (!qs.length) throw new Error('The chapters of this week have no auto-scored questions yet.');
        startTest({ title: 'Weekly test (Day ' + day + ')', kind: 'week', dur: qs.length * 60, scheme: S.profile.path === 'stet' ? SCHEMES.none : SCHEMES.third, qs: qs });
      });
    }
    if (kind === 'paper') {
      return BEA.loadPyq(['data/pyqs/bpsc-pyq-chapters.js']).then(function () {
        var all = BEA.pyqQuestions().filter(function (x) { return x.exam === q.exam; });
        var total = (BEA.data['pyq-prelims'] || []).filter(function (x) { return x.exam === q.exam; }).length;
        if (!all.length) throw new Error('No keyed questions for ' + q.exam);
        all.sort(function (a, b) { return +a.id.split('-q')[1] - +b.id.split('-q')[1]; });
        var sc = SCHEMES[q.scheme || 'cce72'];
        startTest({ title: q.exam + ' (real paper)', kind: 'paper', exam: 'CCE', dur: Math.round(120 * 60 * all.length / 150), scheme: sc, qs: all.map(function (x) { return snapshot(x, 'General Studies'); }), note: (total - all.length) + ' of ' + total + ' questions are left out because no official answer key is available, BPSC deleted them, or the stored key is under review (see the PYQ bank). Scoring: ' + sc.label + '.' });
      });
    }
    // custom
    var area = q.area || 'cs', N = Math.min(150, +(q.n || 30));
    return BEA.questionPool({ pyq: area === 'cce' || area === 'gs' || area === 'mistakes' }).then(function (pool) {
      var filt = areaFilter(area);
      if (area === 'mistakes') { var latest = BEA.latestAttempts(); filt = function (x) { return latest[x.id] && !latest[x.id].ok; }; }
      var qs = pick(pool, N, filt, seen).map(function (x) { return snapshot(x, (BEA.cat.chapters[x.lesson] || {}).subjectName || (x.src === 'pyq' ? 'BPSC PYQ' : 'Mixed')); });
      if (!qs.length) throw new Error(area === 'mistakes' ? 'You have no wrong answers to retest — well done.' : 'No questions found for this area.');
      startTest({ title: 'Custom test (' + area + ')', kind: 'custom', dur: Math.max(5, +(q.min || 30)) * 60, scheme: SCHEMES[q.scheme || 'none'], qs: qs });
    });
  }, { nav: 'tests', title: 'New test' });

  /* ================= Test player ================= */
  var ticker = null;
  BEA.route('/test', function () {
    var T = S.activeTest, m = main();
    if (!T) { m.innerHTML = '<div class="page"><p class="empty">No test in progress. <a href="#/tests">Open the test centre</a>.</p></div>'; return; }
    clearInterval(ticker);
    var render = function () {
      var i = T.cur, q = T.qs[i]; T.visited[i] = true;
      var secs = []; T.qs.forEach(function (x, k) { if (!secs.length || secs[secs.length - 1].name !== x.section) secs.push({ name: x.section, from: k }); });
      m.innerHTML = '<div class="page"><div class="tp-top"><div><strong>' + esc(T.title) + '</strong><div class="small muted">' + esc(q.section) + ' · Question ' + (i + 1) + ' of ' + T.qs.length + '</div></div><div class="timer" id="timer" aria-live="off"></div><button class="btn warn" id="submitBtn">Submit test</button></div>' +
        (T.note && i === 0 ? '<div class="callout limit"><div class="co-b">' + esc(T.note) + '</div></div>' : '') +
        '<div class="tp" style="margin-top:12px"><div><div class="qcard"><div class="qc-h"><span class="prov ' + (/^PYQ/.test(q.label) ? 'pyq' : 'ai') + '">' + esc(q.label) + '</span><span class="small muted">' + (T.scheme.neg ? '+1 / −' + (Math.round(T.scheme.neg * 100) / 100) : '+1 / 0') + '</span></div>' +
        (q.passage ? '<details class="passage" open><summary>Passage</summary><p>' + md(q.passage) + '</p></details>' : '') + '<div class="qc-q">' + md(q.q) + '</div><div class="opts" role="radiogroup" aria-label="Options">' +
        q.options.map(function (o, k) { return '<label class="opt"><input type="radio" name="tp" value="' + k + '"' + (T.resp[i] === k ? ' checked' : '') + '><span class="ol">' + String.fromCharCode(65 + k) + '</span><span>' + md(o) + '</span></label>'; }).join('') +
        (T.scheme.optionE ? '<label class="opt"><input type="radio" name="tp" value="E"' + (T.resp[i] === 'E' ? ' checked' : '') + '><span class="ol">NA</span><span>Not attempted — 72nd-pattern "Option E" (0 marks; leaving the question with no choice costs −1/3)</span></label>' : '') + '</div>' +
        '<div class="row" style="margin-top:14px"><button class="btn quiet" id="prevB"' + (i === 0 ? ' disabled' : '') + '>← Previous</button><button class="btn quiet" id="clearB">Clear response</button><button class="btn ghost" id="markB">' + (T.marked[i] ? 'Unmark review' : 'Mark for review & next') + '</button><button class="btn" id="nextB">Save & next →</button></div></div>' +
        '<p class="small muted">Keys: 1–' + q.options.length + ' choose · N next · P previous · M mark for review. Your answers are saved automatically; you can close the page and resume (the timer pauses while the test is closed).</p></div>' +
        '<aside><div class="card"><div class="small" id="tpCounts"></div>' + secs.map(function (s, si) { var to = si + 1 < secs.length ? secs[si + 1].from : T.qs.length; var btns = ''; for (var k = s.from; k < to; k++) btns += '<button data-go="' + k + '" class="' + pal(k) + '" aria-label="Question ' + (k + 1) + '">' + (k + 1) + '</button>'; return '<div class="small" style="margin:10px 0 6px"><strong>' + esc(s.name) + '</strong></div><div class="palette">' + btns + '</div>'; }).join('') +
        '<div class="legend"><span><i style="background:var(--ok)"></i>Answered</span><span><i style="background:#6b4fb0"></i>Marked</span><span><i style="border-color:var(--bad)"></i>Seen, not answered</span><span><i></i>Not seen</span></div></div></aside></div></div>';
      counts(); tick();
      var $ = function (id) { return document.getElementById(id); };
      BEA.$$('input[name=tp]', m).forEach(function (r) { r.onchange = function () { T.resp[i] = r.value === 'E' ? 'E' : +r.value; BEA.save(); refreshPal(); }; });
      $('prevB').onclick = function () { if (i > 0) { T.cur--; render(); } };
      $('nextB').onclick = function () { if (i < T.qs.length - 1) { T.cur++; render(); } else BEA.toast('This is the last question. Review the palette or submit.'); };
      $('clearB').onclick = function () { T.resp[i] = null; BEA.save(); render(); };
      $('markB').onclick = function () { T.marked[i] = !T.marked[i]; BEA.save(); if (T.marked[i] && i < T.qs.length - 1) T.cur++; render(); };
      BEA.$$('[data-go]', m).forEach(function (b) { b.onclick = function () { T.cur = +b.getAttribute('data-go'); render(); }; });
      $('submitBtn').onclick = function () {
        var un = T.resp.filter(function (r) { return r === null; }).length, mk = T.marked.filter(Boolean).length;
        if (confirm('Submit now?\n\nAnswered: ' + (T.qs.length - un) + '\nNot answered: ' + un + (T.scheme.optionE ? ' (each costs −1/3 under 72nd rules; choose "Not attempted" for 0)' : '') + '\nMarked for review: ' + mk)) submit();
      };
    };
    function pal(k) { return (T.resp[k] !== null ? (T.resp[k] === 'E' ? 'e' : 'ans') : (T.visited[k] ? 'vis' : '')) + (T.marked[k] ? ' rev' : '') + (k === T.cur ? ' cur' : ''); }
    function refreshPal() { BEA.$$('[data-go]', m).forEach(function (b) { b.className = pal(+b.getAttribute('data-go')); }); counts(); }
    function counts() { var a = T.resp.filter(function (r) { return r !== null; }).length; var c = document.getElementById('tpCounts'); if (c) c.innerHTML = 'Answered <strong>' + a + '</strong> · Not answered <strong>' + (T.qs.length - a) + '</strong> · Marked <strong>' + T.marked.filter(Boolean).length + '</strong>'; }
    function tick() {
      var el = document.getElementById('timer'); if (!el) return;
      var left = Math.max(0, Math.round(T.dur - T.elapsed)), h = Math.floor(left / 3600), mi = Math.floor(left % 3600 / 60), s = left % 60;
      el.textContent = (h ? h + ':' : '') + (mi < 10 && h ? '0' : '') + mi + ':' + (s < 10 ? '0' : '') + s; el.classList.toggle('low', left < 300);
    }
    function onKey(e) {
      if (location.hash !== '#/test' || /INPUT|TEXTAREA|SELECT/.test((e.target.tagName || '')) && e.target.type !== 'radio') return;
      var k = e.key.toLowerCase(), q = T.qs[T.cur];
      if (/^[1-9]$/.test(k) && +k <= q.options.length) { T.resp[T.cur] = +k - 1; BEA.save(); render(); }
      else if (k === 'n') document.getElementById('nextB').click(); else if (k === 'p') document.getElementById('prevB').click(); else if (k === 'm') document.getElementById('markB').click();
    }
    document.removeEventListener('keydown', BEA._tpKey || function () {}); BEA._tpKey = onKey; document.addEventListener('keydown', onKey);
    ticker = setInterval(function () {
      if (location.hash !== '#/test' || !S.activeTest) { clearInterval(ticker); return; }
      if (document.visibilityState !== 'visible') return;
      T.elapsed++; T.times[T.cur] = (T.times[T.cur] || 0) + 1; tick();
      if (T.elapsed % 10 === 0) BEA.save();
      if (T.elapsed >= T.dur) { clearInterval(ticker); BEA.toast('Time is up — your test was submitted.'); submit(); }
    }, 1000);
    function submit() {
      clearInterval(ticker);
      var r = E.scoreTest(T.qs, T.resp, T.scheme);
      T.qs.forEach(function (q, k) { var a = T.resp[k]; if (a !== null && a !== 'E') BEA.recordAttempt(q, a === q.answer, { src: 'test', sec: T.times[k] }); });
      var rec = { id: T.id, ts: Date.now(), title: T.title, kind: T.kind, exam: T.exam || null, chapter: T.chapter || null, scheme: T.scheme, n: T.qs.length, marks: r.marks, max: r.max, correct: r.correct, wrong: r.wrong, blank: r.blank, optionE: r.optionE, accuracy: r.accuracy, timeUsed: T.elapsed, dur: T.dur, sections: r.sections, qualifying: T.qualifying || [], note: T.note || '',
        resp: T.resp, times: T.times, marked: T.marked, qs: T.qs };
      S.tests.push(rec);
      // keep full question text for the 25 most recent tests only (storage limit)
      if (S.tests.length > 25) S.tests.slice(0, S.tests.length - 25).forEach(function (t) { if (t.qs) { t.qs = t.qs.map(function (x) { return { id: x.id, answer: x.answer, lesson: x.lesson, section: x.section }; }); t.trimmed = true; } });
      S.activeTest = null; BEA.save(true); document.removeEventListener('keydown', onKey); BEA.go('#/results/' + rec.id);
    }
    render();
  }, { nav: 'tests', title: 'Test' });

  /* ================= Results ================= */
  BEA.route('/results/([a-z0-9]+)', function (id, q) {
    var t = S.tests.filter(function (x) { return x.id === id; })[0], m = main();
    if (!t) { m.innerHTML = '<div class="page"><p class="empty">Result not found.</p></div>'; return; }
    var filter = q.show || 'wrong';
    var merit = null;
    if (t.qualifying && t.qualifying.length) { merit = 0; Object.keys(t.sections).forEach(function (k) { if (t.qualifying.indexOf(k) < 0) merit += t.sections[k].marks; }); merit = Math.round(merit * 100) / 100; }
    var bySub = {}; t.qs.forEach(function (x, k) { var c = x.lesson && BEA.cat.chapters[x.lesson]; var key = c ? c.title : (x.section || 'Other'); var b = bySub[key] = bySub[key] || { n: 0, ok: 0, wrong: 0, ch: c }; b.n++; if (t.resp[k] === x.answer) b.ok++; else if (t.resp[k] !== null && t.resp[k] !== 'E') b.wrong++; });
    var times = t.times || [], slow = times.map(function (s, k) { return [s, k]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 5);
    var used = times.reduce(function (a, b) { return a + b; }, 0);
    var html = '<div class="page"><div class="crumbs"><a href="#/tests">Mock test centre</a> › Result</div><h1>' + esc(t.title) + '</h1><p class="small muted">' + new Date(t.ts).toLocaleString('en-IN') + ' · Scoring: ' + (t.scheme.optionE ? '72nd CCE rules' : t.scheme.neg ? '−1/3 per wrong answer' : 'no negative marking') + '</p>' + (t.note ? '<p class="small">' + esc(t.note) + '</p>' : '') +
      '<div class="grid g4"><div class="card stat"><div class="n">' + t.marks + ' / ' + t.max + '</div><div class="l">Score' + (merit !== null ? ' (merit parts: ' + merit + ')' : '') + '</div></div><div class="card stat"><div class="n">' + Math.round(t.accuracy * 100) + '%</div><div class="l">Accuracy (of attempted)</div></div><div class="card stat"><div class="n">' + t.correct + ' / ' + t.wrong + ' / ' + (t.blank + t.optionE) + '</div><div class="l">Right / wrong / not attempted</div></div><div class="card stat"><div class="n">' + BEA.fmtMin(t.timeUsed) + '</div><div class="l">Time used of ' + BEA.fmtMin(t.dur) + (t.n ? ' · ' + Math.round(used / t.n) + ' s per question' : '') + '</div></div></div>' +
      (t.wrong && t.scheme.neg ? '<p class="small">Negative marking cost you <strong>' + Math.round(t.wrong * t.scheme.neg * 100) / 100 + '</strong> marks' + (t.scheme.optionE && t.blank ? ' plus ' + Math.round(t.blank * t.scheme.blankNeg * 100) / 100 + ' for unmarked questions' : '') + '. Guess only when you can eliminate at least two options.</p>' : '') +
      '<div class="grid g2" style="margin-top:16px"><div class="card"><h2>Sections</h2><table class="data"><thead><tr><th>Section</th><th>Marks</th><th>Right</th><th>Wrong</th><th>Blank</th></tr></thead>' + Object.keys(t.sections).map(function (k) { var s = t.sections[k]; return '<tr><td>' + esc(k) + (t.qualifying.indexOf(k) >= 0 ? ' <span class="small muted">(qualifying)</span>' : '') + '</td><td>' + s.marks + ' / ' + s.max + '</td><td>' + s.correct + '</td><td>' + s.wrong + '</td><td>' + s.blank + '</td></tr>'; }).join('') + '</table>' + (t.qualifying.length ? '<p class="small muted">Qualifying sections are not added to merit. The qualifying percentage for TRE 4.0 was not verified here — check the notification.</p>' : '') + '</div>' +
      '<div class="card"><h2>Chapters to revise</h2>' + (Object.keys(bySub).filter(function (k) { return bySub[k].ok < bySub[k].n; }).length ? '<ul class="list">' + Object.keys(bySub).filter(function (k) { return bySub[k].ok < bySub[k].n; }).sort(function (a, b) { return (bySub[a].ok / bySub[a].n) - (bySub[b].ok / bySub[b].n); }).slice(0, 10).map(function (k) { var b = bySub[k]; return '<li>' + (b.ch ? '<a href="#/learn/' + encodeURIComponent(b.ch.id) + '">' + esc(k) + '</a>' : esc(k)) + '<span class="small">' + b.ok + '/' + b.n + ' right' + (b.wrong ? ', ' + b.wrong + ' wrong' : '') + '</span></li>'; }).join('') + '</ul>' : '<p class="empty">Everything correct!</p>') +
      (slow.length && slow[0][0] ? '<h3>Slowest questions</h3><p class="small">' + slow.filter(function (s) { return s[0]; }).map(function (s) { return 'Q' + (s[1] + 1) + ' (' + s[0] + ' s)'; }).join(', ') + '</p>' : '') + '</div></div>';
    if (t.trimmed) html += '<p class="empty">Question texts of older tests are not kept (storage limit); the scores above are complete.</p>';
    else {
      var idx = t.qs.map(function (x, k) { return k; }).filter(function (k) { var a = t.resp[k], x = t.qs[k]; return filter === 'all' || (filter === 'wrong' && a !== null && a !== 'E' && a !== x.answer) || (filter === 'blank' && (a === null || a === 'E')) || (filter === 'marked' && t.marked && t.marked[k]) || (filter === 'right' && a === x.answer); });
      html += '<h2>Review answers</h2><div class="tabs">' + [['wrong', 'Wrong'], ['blank', 'Not attempted'], ['marked', 'Marked'], ['right', 'Right'], ['all', 'All']].map(function (f) { return '<a href="#/results/' + t.id + '?show=' + f[0] + '" class="' + (filter === f[0] ? 'on' : '') + '">' + f[1] + '</a>'; }).join('') + '</div>' +
        (idx.length ? idx.map(function (k) {
          var x = t.qs[k], a = t.resp[k], c = x.lesson && BEA.cat.chapters[x.lesson];
          return '<div class="qcard"><div class="qc-h"><span class="prov ' + (/^PYQ/.test(x.label) ? 'pyq' : 'ai') + '">' + esc(x.label) + '</span><span class="small muted">Q' + (k + 1) + ' · ' + (t.times ? t.times[k] + ' s' : '') + '</span></div>' + (x.passage ? '<details class="passage"><summary>Passage</summary><p>' + md(x.passage) + '</p></details>' : '') + '<div class="qc-q">' + md(x.q) + '</div><div class="opts">' +
            x.options.map(function (o, j) { return '<div class="opt ' + (j === x.answer ? 'right' : (j === a ? 'wrong' : 'dim')) + '"><span class="ol">' + String.fromCharCode(65 + j) + '</span><span>' + md(o) + '</span></div>'; }).join('') + '</div>' +
            '<div class="verdict ' + (a === x.answer ? 'ok' : 'bad') + '">' + (a === null ? 'Not answered' : a === 'E' ? 'Marked not attempted (Option E)' : a === x.answer ? 'Correct' : 'Your answer ' + String.fromCharCode(65 + a) + ' — correct ' + String.fromCharCode(65 + x.answer)) + '</div>' +
            (x.explain ? '<div class="explain">' + md(x.explain) + '</div>' : '') + (x.steps ? '<ol class="sol-steps">' + x.steps.map(function (s) { return '<li>' + md(s) + '</li>'; }).join('') + '</ol>' : '') + (c ? '<p class="small">Learn it: <a href="#/learn/' + encodeURIComponent(c.id) + '">' + esc(c.title) + '</a></p>' : '') + '</div>';
        }).join('') : '<p class="empty">No questions in this group.</p>');
    }
    m.innerHTML = html + '<div class="row" style="margin-top:20px"><a class="btn" href="#/tests">Back to test centre</a><a class="btn quiet" href="#/revision">Revise wrong answers</a></div></div>';
  }, { nav: 'tests', title: 'Result' });

  /* ================= Question bank ================= */
  BEA.route('/practice', function (q) {
    var m = main(); m.innerHTML = '<div class="page"><p class="loading">Loading the question bank (all lessons)…</p></div>';
    var acad = q.acad || '', src = q.src || 'all', st = q.st || 'all', page = +(q.page || 1), f = (q.f || '').toLowerCase(), per = 20;
    return BEA.questionPool({ pyq: true }).then(function (pool) {
      var latest = BEA.latestAttempts();
      var total = pool.length, by = { pyq: 0, ai: 0 }; pool.forEach(function (x) { by[x.src === 'pyq' ? 'pyq' : 'ai']++; });
      var list = pool.filter(function (x) {
        if (acad && x.academy !== acad) return false;
        if (src === 'pyq' && x.src !== 'pyq') return false; if (src === 'ai' && x.src === 'pyq') return false;
        var a = latest[x.id]; if (st === 'new' && a) return false; if (st === 'wrong' && !(a && !a.ok)) return false;
        if (f && (x.q + ' ' + x.options.join(' ')).toLowerCase().indexOf(f) < 0) return false;
        return true;
      });
      var pages = Math.max(1, Math.ceil(list.length / per)); page = Math.min(page, pages);
      var link = function (o) { var p = { acad: acad, src: src, st: st, f: q.f || '', page: page }; Object.keys(o).forEach(function (k) { p[k] = o[k]; }); return '#/practice?' + Object.keys(p).filter(function (k) { return p[k]; }).map(function (k) { return k + '=' + encodeURIComponent(p[k]); }).join('&'); };
      m.innerHTML = '<div class="page narrow"><h1>Question bank</h1><p class="lead">' + total + ' auto-scored questions: ' + by.pyq + ' real BPSC Prelims PYQs (official keys) and ' + by.ai + ' AI-generated practice questions, each labelled. Descriptive and Mains questions are inside lessons and in Answer writing.</p>' +
        '<form class="row" id="pf"><select id="pfA" aria-label="Academy"><option value="">All academies</option>' + BEA.ACADEMIES.map(function (a) { return '<option value="' + a.id + '"' + (a.id === acad ? ' selected' : '') + '>' + esc(a.short) + '</option>'; }).join('') + '</select>' +
        '<select id="pfS" aria-label="Source"><option value="all">All sources</option><option value="pyq"' + (src === 'pyq' ? ' selected' : '') + '>Real PYQs only</option><option value="ai"' + (src === 'ai' ? ' selected' : '') + '>AI-generated only</option></select>' +
        '<select id="pfT" aria-label="Status"><option value="all">All</option><option value="new"' + (st === 'new' ? ' selected' : '') + '>Not attempted</option><option value="wrong"' + (st === 'wrong' ? ' selected' : '') + '>Wrong last time</option></select><input id="pfF" type="search" placeholder="Keyword" value="' + esc(q.f || '') + '" aria-label="Keyword"><button class="btn sm">Filter</button></form>' +
        '<p class="small">' + list.length + ' questions match · page ' + page + ' of ' + pages + '</p>' +
        list.slice((page - 1) * per, page * per).map(function (x) { var c = x.lesson && BEA.cat.chapters[x.lesson]; return '<div class="small muted" style="margin-top:12px">' + (c ? '<a href="#/learn/' + encodeURIComponent(c.id) + '">' + esc(c.subjectName + ' › ' + c.title) + '</a>' : 'Chapter not mapped') + (latest[x.id] ? (latest[x.id].ok ? ' · ✓ before' : ' · ✗ wrong last time') : '') + '</div>' + BEA.questionCard(x, { src: 'bank' }); }).join('') +
        '<div class="row" style="justify-content:space-between;margin:18px 0">' + (page > 1 ? '<a class="btn quiet" href="' + link({ page: page - 1 }) + '">← Previous</a>' : '<span></span>') + (page < pages ? '<a class="btn quiet" href="' + link({ page: page + 1 }) + '">Next →</a>' : '') + '</div></div>';
      document.getElementById('pf').onsubmit = function (e) { e.preventDefault(); acad = document.getElementById('pfA').value; src = document.getElementById('pfS').value; st = document.getElementById('pfT').value; q.f = document.getElementById('pfF').value; BEA.go(link({ acad: acad, src: src, st: st, f: q.f, page: 1 })); };
    });
  }, { nav: 'practice', title: 'Question bank' });

  /* ================= PYQ bank ================= */
  BEA.route('/pyq', function (q) {
    var m = main(), tab = q.tab || 'prelims';
    if (tab === 'teacher') return BEA.teacherPapers(m);
    return BEA.loadPyq(['data/pyqs/bpsc-mains.js', 'data/pyqs/bpsc-pyq-chapters.js']).then(function () {
      var P = BEA.data['pyq-prelims'], M = BEA.data['pyq-mains'], map = (BEA.data['pyq-chapters'] || {}).map || {};
      var keyed = {}; BEA.pyqQuestions().forEach(function (x) { keyed[x.id.slice(4)] = x; });
      var page = +(q.page || 1), per = 20, f = (q.f || '').toLowerCase();
      var link = function (o) { var p = { tab: tab, exam: q.exam || '', subj: q.subj || '', key: q.key || '', f: q.f || '', page: page }; Object.keys(o).forEach(function (k) { p[k] = o[k]; }); return '#/pyq?' + Object.keys(p).filter(function (k) { return p[k]; }).map(function (k) { return k + '=' + encodeURIComponent(p[k]); }).join('&'); };
      var html = '<div class="page narrow"><h1>BPSC previous-year questions</h1><p class="lead">Real questions from BPSC CCE papers, imported from the BPSC-Saral project. Prelims answers come <strong>only</strong> from official BPSC answer keys (final or provisional, as marked); questions without an official key show no answer. BPSC does not publish model answers for Mains.</p>' +
        '<div class="callout tip"><strong>Preparing for STET or TRE?</strong><p>Open five paper copies and check Computer Science responses against the BPSC TRE 3.0 final key.</p><a class="btn" href="#/pyq?tab=teacher">STET &amp; TRE papers &rarr;</a></div>' +
        '<div class="tabs"><a href="#/pyq" class="' + (tab === 'prelims' ? 'on' : '') + '">Prelims (' + P.length + ')</a><a href="#/pyq?tab=mains" class="' + (tab === 'mains' ? 'on' : '') + '">Mains (' + M.length + ')</a></div>';
      if (q.id) {
        var one = P.filter(function (x) { return x.id === q.id; })[0];
        if (one) { m.innerHTML = html + card(one) + '<p><a href="#/pyq">← All PYQs</a></p></div>'; return; }
      }
      if (tab === 'prelims') {
        var exams = []; P.forEach(function (x) { if (exams.indexOf(x.exam) < 0) exams.push(x.exam); });
        var subjs = []; P.forEach(function (x) { if (subjs.indexOf(x.subject) < 0) subjs.push(x.subject); });
        var list = P.filter(function (x) { return (!q.exam || x.exam === q.exam) && (!q.subj || x.subject === q.subj) && (!q.key || keyed[x.id]) && (!f || (x.q + ' ' + x.options.join(' ')).toLowerCase().indexOf(f) >= 0); });
        var pages = Math.max(1, Math.ceil(list.length / per)); page = Math.min(page, pages);
        html += '<form class="row" id="qf"><select id="qfE" aria-label="Exam"><option value="">All papers</option>' + exams.map(function (e) { return '<option' + (e === q.exam ? ' selected' : '') + '>' + esc(e) + '</option>'; }).join('') + '</select><select id="qfS" aria-label="Subject"><option value="">All subjects</option>' + subjs.map(function (e) { return '<option' + (e === q.subj ? ' selected' : '') + '>' + esc(e) + '</option>'; }).join('') + '</select><label class="small"><input type="checkbox" id="qfK"' + (q.key ? ' checked' : '') + '> Only with official key</label><input id="qfF" type="search" placeholder="Keyword" value="' + esc(q.f || '') + '" aria-label="Keyword"><button class="btn sm">Filter</button></form>' +
          '<p class="small">' + list.length + ' questions · page ' + page + ' of ' + pages + (q.exam ? ' · <a href="#/tests/new?kind=paper&exam=' + encodeURIComponent(q.exam) + '&scheme=cce72">Attempt this paper as a timed test</a>' : '') + '</p>' +
          list.slice((page - 1) * per, page * per).map(card).join('');
        html += pager(page, pages, link);
      } else {
        var papers = []; M.forEach(function (x) { if (papers.indexOf(x.paper) < 0) papers.push(x.paper); });
        var mexams = []; M.forEach(function (x) { if (mexams.indexOf(x.exam) < 0) mexams.push(x.exam); });
        var ml = M.filter(function (x) { return (!q.exam || x.exam === q.exam) && (!q.subj || x.paper === q.subj) && (!f || JSON.stringify([x.q, x.parts || []]).toLowerCase().indexOf(f) >= 0); });
        var mp = Math.max(1, Math.ceil(ml.length / per)); page = Math.min(page, mp);
        html += '<form class="row" id="qf"><select id="qfE" aria-label="Exam"><option value="">All exams</option>' + mexams.map(function (e) { return '<option' + (e === q.exam ? ' selected' : '') + '>' + esc(e) + '</option>'; }).join('') + '</select><select id="qfS" aria-label="Paper"><option value="">All papers</option>' + papers.map(function (e) { return '<option' + (e === q.subj ? ' selected' : '') + '>' + esc(e) + '</option>'; }).join('') + '</select><input id="qfF" type="search" placeholder="Keyword" value="' + esc(q.f || '') + '" aria-label="Keyword"><input type="checkbox" id="qfK" hidden><button class="btn sm">Filter</button></form><p class="small">' + ml.length + ' questions · page ' + page + ' of ' + mp + '</p>' +
          ml.slice((page - 1) * per, page * per).map(function (x) { return '<div class="card" style="margin:10px 0"><div class="small muted">' + esc(x.exam + ' · ' + x.paper + (x.section ? ' · Section ' + x.section : '') + ' · Q' + x.n + (x.marks ? ' · ' + x.marks + ' marks' : '')) + '</div><p>' + md(x.q) + '</p>' + (x.parts ? '<ol type="a">' + x.parts.map(function (p) { return '<li>' + md(p.t) + (p.marks ? ' <span class="small muted">(' + p.marks + ')</span>' : '') + '</li>'; }).join('') + '</ol>' : '') + '<a class="btn quiet sm" href="#/mains?pid=' + encodeURIComponent(x.id) + '">Write an answer</a></div>'; }).join('');
        html += pager(page, mp, link);
      }
      m.innerHTML = html + '</div>';
      var form = document.getElementById('qf');
      if (form) form.onsubmit = function (e) { e.preventDefault(); BEA.go(link({ exam: document.getElementById('qfE').value, subj: document.getElementById('qfS').value, key: document.getElementById('qfK').checked ? '1' : '', f: document.getElementById('qfF').value, page: 1 })); };
      function card(x) {
        var c = BEA.cat.chapters[map[x.id]];
        var qq = keyed[x.id] || BEA.pyqUnscored(x);
        var source = /^https:\/\/bpsc\.bihar\.gov\.in\//.test(x.keySource) ? ' · <a target="_blank" rel="noopener noreferrer" href="' + esc(x.keySource) + '">BPSC ' + esc(x.keyType) + ' key · Set ' + esc(x.series) + '</a>' : '';
        return '<div class="small muted" style="margin-top:12px">' + esc(x.subject) + source + (c ? ' · <a href="#/learn/' + encodeURIComponent(c.id) + '">' + esc(c.title) + '</a> <span title="Chapter assigned by AI, not checked by a human">(AI-mapped)</span>' : '') + '</div>' + BEA.questionCard(qq, { src: 'pyq' });
      }
    });
  }, { nav: 'pyq', title: 'PYQ bank' });
  function pager(page, pages, link) { return '<div class="row" style="justify-content:space-between;margin:18px 0">' + (page > 1 ? '<a class="btn quiet" href="' + link({ page: page - 1 }) + '">← Previous</a>' : '<span></span>') + (page < pages ? '<a class="btn quiet" href="' + link({ page: page + 1 }) + '">Next →</a>' : '') + '</div>'; }

  /* ================= Mains answer writing ================= */
  var RUBRIC = [['directive', 'Answered what the directive word asks (discuss / examine / critically analyse / explain)'], ['intro', 'Short introduction that defines or sets context'], ['body', 'Body in clear sub-headings or points covering all parts of the question'], ['facts', 'Facts, data, articles, cases or examples (with years)'], ['bihar', 'Bihar angle where relevant'], ['balance', 'Balanced view: positives, negatives, way forward'], ['concl', 'Conclusion that is forward-looking'], ['limit', 'Within the word and time limit'], ['legible', 'Neat structure: short paragraphs, underlining, a diagram or flowchart if useful']];
  BEA.route('/mains', function (q) {
    var m = main();
    return BEA.load('data/pyqs/bpsc-mains.js').then(function () {
      var M = BEA.data['pyq-mains'], pq = q.pid && M.filter(function (x) { return x.id === q.pid; })[0];
      var question = pq ? pq.q + (pq.parts ? '\n' + pq.parts.map(function (p) { return '(' + p.l + ') ' + p.t; }).join('\n') : '') : (q.q || '');
      var saved = Object.keys(S.mains).map(function (k) { var o = S.mains[k]; o.key = k; return o; }).sort(function (a, b) { return b.ts - a.ts; });
      var key = q.edit || (pq ? 'pyq:' + pq.id : (question ? 'q:' + question.slice(0, 60) : ''));
      var cur = S.mains[key] || {};
      var html = '<div class="page narrow"><h1>Mains answer writing</h1><div class="row"><a class="btn quiet" href="#/learn/cce-interview">Interview practice · 5 cases</a></div><details class="recall-step"><summary>Choosing an optional subject</summary><p>Confirm the allowed subjects in your examination notice. Shortlist two you can study in your preferred language. For each, mark the syllabus topics you already know and attempt 20 questions in the same time limit.</p><p>Compare your correct answers, the time needed to fix mistakes and the quality of the books you have. Repeat with a fresh set a week later before choosing. A subject-specific course is still pending.</p></details><p class="lead">Practise BPSC Mains answers: pick a real Mains question, write against the clock, then check yourself with the rubric. Answers stay on this device.</p>' +
        '<aside class="callout limit"><div class="co-h">Honest limitation</div><div class="co-b">The app does not grade answers automatically — unvalidated automatic grading would be misleading. The rubric is a self-check; for real feedback, show your answers to a teacher or a study partner.</div></aside>';
      if (!question && !q.edit) {
        var gs = M.filter(function (x) { return /GS Paper|Essay/.test(x.paper); });
        html += '<div class="card"><h2 style="margin-top:0">Choose a question</h2><div class="row"><a class="btn" href="#/mains?pid=' + encodeURIComponent(gs[Math.floor(Math.random() * gs.length)].id) + '">Random GS Mains PYQ</a><a class="btn quiet" href="#/pyq?tab=mains">Browse all Mains PYQs</a></div><form id="ownQ" style="margin-top:12px"><label class="f" for="ownQt">Or type your own question</label><input id="ownQt" type="text" style="width:100%"><button class="btn quiet sm" style="margin-top:6px">Use this question</button></form></div>';
      } else {
        var qtext = q.edit ? cur.q : question;
        html += '<div class="card"><div class="small muted">' + (pq ? esc(pq.exam + ' · ' + pq.paper + ' · Q' + pq.n + (pq.marks ? ' · ' + pq.marks + ' marks' : '')) + ' · real BPSC question' : 'Your question') + '</div><p style="white-space:pre-wrap"><strong>' + esc(qtext) + '</strong></p>' +
          '<div class="row"><span class="timer" id="mTimer">00:00</span><button class="btn quiet sm" id="mStart">Start timer</button><span class="small muted">Typical: ~7–8 min per 8-mark part; ~20 min for a 38-mark question.</span></div>' +
          '<textarea id="mText" rows="16" style="width:100%;margin-top:10px" placeholder="Write your answer here (or write on paper and note key points here)">' + esc(cur.text || '') + '</textarea><div class="small" id="mWords"></div>' +
          '<h3>Self-check rubric</h3>' + RUBRIC.map(function (r) { return '<label style="display:block;margin:4px 0"><input type="checkbox" data-rb="' + r[0] + '"' + (cur.rubric && cur.rubric[r[0]] ? ' checked' : '') + '> ' + esc(r[1]) + '</label>'; }).join('') +
          '<div class="row" style="margin-top:12px"><button class="btn" id="mSave">Save answer</button><a class="btn quiet" href="#/mains">Another question</a></div></div>';
      }
      html += '<h2>Saved answers (' + saved.length + ')</h2>' + (saved.length ? '<ul class="list">' + saved.map(function (s) { return '<li><a href="#/mains?edit=' + encodeURIComponent(s.key) + '">' + esc((s.q || '').slice(0, 110)) + '</a><span class="small">' + s.words + ' words · rubric ' + Object.keys(s.rubric || {}).filter(function (k) { return s.rubric[k]; }).length + '/' + RUBRIC.length + ' · ' + BEA.fmtDate(BEA.isoDate(new Date(s.ts))) + '</span></li>'; }).join('') + '</ul>' : '<p class="empty">No saved answers yet.</p>') + '</div>';
      m.innerHTML = html;
      var own = document.getElementById('ownQ'); if (own) own.onsubmit = function (e) { e.preventDefault(); var v = document.getElementById('ownQt').value.trim(); if (v) BEA.go('#/mains?q=' + encodeURIComponent(v)); };
      var ta = document.getElementById('mText');
      if (ta) {
        var wc = function () { var n = (ta.value.trim().match(/\S+/g) || []).length; document.getElementById('mWords').textContent = n + ' words'; return n; }; ta.oninput = wc; wc();
        var sec = cur.secs || 0, tm = null, show = function () { document.getElementById('mTimer').textContent = (sec / 60 < 10 ? '0' : '') + Math.floor(sec / 60) + ':' + (sec % 60 < 10 ? '0' : '') + sec % 60; }; show();
        document.getElementById('mStart').onclick = function () { if (tm) { clearInterval(tm); tm = null; this.textContent = 'Resume timer'; } else { tm = setInterval(function () { if (!document.getElementById('mTimer')) return clearInterval(tm); sec++; show(); }, 1000); this.textContent = 'Pause timer'; } };
        document.getElementById('mSave').onclick = function () {
          var rb = {}; BEA.$$('[data-rb]').forEach(function (c) { rb[c.getAttribute('data-rb')] = c.checked; });
          S.mains[key] = { q: q.edit ? cur.q : question, text: ta.value, words: wc(), rubric: rb, secs: sec, ts: Date.now(), pid: pq ? pq.id : cur.pid };
          BEA.save(true); clearInterval(tm); BEA.toast('Answer saved.'); BEA.go('#/mains?edit=' + encodeURIComponent(key));
        };
      }
    });
  }, { nav: 'mains', title: 'Answer writing' });
})();
