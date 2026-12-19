/* Pages: dashboard, planner, revision, analytics, current affairs, recruitment, syllabus coverage, notes, search, settings. */
(function () {
  'use strict';
  var BEA = window.BEA, esc = BEA.esc, md = BEA.md, S = BEA.state;
  var main = function () { return document.getElementById('main'); };
  var pills = function (exams) { return (exams || []).map(function (e) { return '<span class="pill ' + e + '">' + e + '</span>'; }).join(' '); };
  BEA.pills = pills;
  var KIND = { full: ['full', 'Full chapter'], imported: ['imported', 'Full chapter (imported)'], quick: ['quick', 'Quick notes'] };
  BEA.kindPill = function (k) { var x = KIND[k] || ['', k]; return '<span class="pill ' + x[0] + '">' + x[1] + '</span>'; };

  /* ---------- Chapter status without loading the lesson ---------- */
  BEA.chStatus = function (ch) {
    var p = S.progress[ch.id] || {}, n = p.nTopics || ch.topics.length || 1;
    var read = Object.keys(p.read || {}).length;
    var latest = BEA.latestAttempts(function (a) { return a.lesson === ch.id; }), ids = Object.keys(latest);
    var ok = ids.filter(function (k) { return latest[k].ok; }).length;
    var total = p.qTotal || ch.practiceCount || (ch.kind === 'quick' ? ch.topics.length * 5 : 0);
    var srs = S.srs['l:' + ch.id], revised = !!(srs && srs.step > 0);
    var r = { read: read, n: n, readPct: Math.min(100, Math.round(100 * read / n)), attempted: ids.length, total: total, acc: ids.length ? Math.round(100 * ok / ids.length) : null, revised: revised, opened: !!p.opened };
    if (!p.opened) { r.level = 0; r.label = 'Not started'; }
    else if (read >= n && total && ids.length >= Math.ceil(total * 0.8) && ok / ids.length >= 0.75 && revised) { r.level = 4; r.label = 'Mastered'; }
    else if (read >= n && ids.length) { r.level = 3; r.label = 'Practised'; }
    else if (read >= n) { r.level = 2; r.label = 'Read'; }
    else { r.level = 1; r.label = 'In progress'; }
    return r;
  };
  BEA.MASTERY_RULE = 'Mastered = every topic marked read + at least 80% of the chapter’s practice questions attempted + accuracy of your latest attempts ≥ 75% + at least one spaced revision of the chapter done. Opening a chapter never counts as mastery.';
  function allChapters() { return Object.keys(BEA.cat.chapters).map(function (k) { return BEA.cat.chapters[k]; }); }
  BEA.allChapters = allChapters;
  function examProgress(exam) {
    var chs = allChapters().filter(function (c) { return c.exams.indexOf(exam) >= 0; });
    var st = chs.map(BEA.chStatus);
    return { total: chs.length, read: st.filter(function (s) { return s.level >= 2; }).length, mastered: st.filter(function (s) { return s.level >= 4; }).length, started: st.filter(function (s) { return s.level >= 1; }).length };
  }
  BEA.examProgress = examProgress;
  function weekSeconds(offsetDays) { var t = 0; for (var i = 0; i < 7; i++) t += S.study[BEA.addDays(BEA.today(), -i - (offsetDays || 0))] || 0; return t; }
  function barChart(values, labels, opts) {
    opts = opts || {}; var W = 560, H = 150, max = Math.max.apply(null, values.concat([opts.min || 1])), bw = W / values.length;
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + (H + 22) + '" role="img" aria-label="' + esc(opts.label || 'chart') + '">' + values.map(function (v, i) {
      var h = Math.round((H - 14) * v / max); return '<rect x="' + (i * bw + 3) + '" y="' + (H - h) + '" width="' + (bw - 6) + '" height="' + h + '" rx="2" fill="var(--brand)"><title>' + esc(labels[i] + ': ' + (opts.fmt ? opts.fmt(v) : v)) + '</title></rect>' +
        (values.length <= 31 && (values.length <= 10 || i % 5 === 0) ? '<text x="' + (i * bw + bw / 2) + '" y="' + (H + 14) + '" text-anchor="middle">' + esc(labels[i]) + '</text>' : '');
    }).join('') + '</svg>';
  }
  function lineChart(values, labels) {
    var W = 560, H = 150; if (!values.length) return '';
    var pts = values.map(function (v, i) { return [values.length === 1 ? W / 2 : 20 + i * (W - 40) / (values.length - 1), H - 10 - (H - 30) * v / 100]; });
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + (H + 10) + '" role="img" aria-label="Mock score trend"><line x1="0" x2="' + W + '" y1="' + (H - 10) + '" y2="' + (H - 10) + '" stroke="var(--line)"/><text x="2" y="' + (H - 12) + '">0%</text><text x="2" y="24">100%</text>' +
      '<polyline fill="none" stroke="var(--brand)" stroke-width="2" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '"/>' + pts.map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="var(--accent)"><title>' + esc(labels[i] + ': ' + values[i] + '%') + '</title></circle>'; }).join('') + '</svg>';
  }
  BEA.barChart = barChart;

  /* ================= The five learning centres ================= */
  BEA.CENTRES = [
    { id: 'study', name: 'Study Room', about: 'Where each study day starts: today\'s plan from the 150-day planner, the lesson you were reading, and your own notes.',
      tools: [['#/', 'Today', 'Today\'s tasks, the lesson to continue and your streak.'], ['#/planner', '150-day planner', 'Day-by-day plan for your exam path, with what fits in 300 hours and what does not.'], ['#/notes', 'Notes & bookmarks', 'Every note, highlight and bookmark you saved in lessons.']] },
    { id: 'library', name: 'Knowledge Library', about: 'Every chapter for STET, TRE and BPSC CCE, organised by subject, with its coverage of the official syllabus.',
      tools: [['#/library', 'All chapters', 'Browse or filter every chapter in your path.'], ['#/syllabus', 'Syllabus coverage', 'Which syllabus lines each chapter teaches, and what is still thin.'], ['#/current-affairs', 'Current affairs', 'Verified entries you add, plus imported roundups marked unverified.']] },
    { id: 'problems', name: 'Problem Solving Academy', about: 'Practice for numericals and concepts: labs that show every intermediate step, and a question bank you can filter by chapter and difficulty.',
      tools: [['#/labs', 'Virtual labs', 'Number systems, K-maps, CPU scheduling, paging, subnetting, normal forms and more, step by step.'], ['#/practice', 'Question bank', 'Auto-scored questions by chapter; each shows where it came from.']] },
    { id: 'exam', name: 'Examination Centre', about: 'Exam conditions: full mocks with each exam\'s timing and negative marking, real BPSC papers, answer writing and the latest exam facts.',
      tools: [['#/tests', 'Mock tests', 'Full, sectional, chapter, past-paper and mistakes-only tests.'], ['#/pyq', 'PYQ bank', 'Real BPSC Prelims and Mains questions with official keys where they exist.'], ['#/mains', 'Answer writing', 'Write Mains answers and check them against a rubric.'], ['#/recruitment', 'Recruitment & eligibility', 'Exam facts with their status: documented, reported, historical or unknown.']] },
    { id: 'progress', name: 'Revision & Progress', about: 'Spaced revision on the 1-3-7-14-30 day schedule and analytics built only from your real attempts.',
      tools: [['#/revision', 'Revision', 'Chapters and cards due today.'], ['#/analytics', 'Analytics', 'Study time, accuracy by subject, mock trend and weak chapters.'], ['#/settings', 'Settings & backup', 'Exam path, theme, and backup or restore of your progress.']] }
  ];
  BEA.route('/centre/([a-z]+)', function (id) {
    var c = BEA.CENTRES.filter(function (x) { return x.id === id; })[0], m = main();
    if (!c) { m.innerHTML = '<div class="page"><h1>Not found</h1><p><a href="#/">Go to Today</a></p></div>'; return; }
    var live = '';
    if (id === 'study' && S.lastLesson && BEA.cat.chapters[S.lastLesson]) live = '<p><a class="btn" href="#/learn/' + encodeURIComponent(S.lastLesson) + '">Continue: ' + esc(BEA.cat.chapters[S.lastLesson].title) + '</a></p>';
    if (id === 'progress') { var due = BEA.srsDue().length; live = '<p class="lead">' + (due ? due + ' revision item' + (due > 1 ? 's are' : ' is') + ' due today.' : 'Nothing is due for revision today.') + '</p>'; }
    if (id === 'library') { var n = allChapters().length, q = allChapters().filter(function (x) { return x.kind === 'quick'; }).length; live = '<p class="small muted">' + n + ' chapters; ' + q + ' are still quick notes and are being rewritten as full chapters.</p>'; }
    if (id === 'problems') live = '<p class="small muted">' + BEA.LABS.length + ' labs. Every lab calculation is checked by the automatic engine tests.</p>';
    m.innerHTML = '<div class="page"><h1>' + esc(c.name) + '</h1><p class="lead">' + esc(c.about) + '</p>' + live + '<div class="grid g3 centre-tools">' +
      c.tools.map(function (t) { return '<a class="card" href="' + t[0] + '" style="text-decoration:none;color:inherit"><h3 style="margin-top:0">' + esc(t[1]) + '</h3><p class="small">' + esc(t[2]) + '</p></a>'; }).join('') + '</div></div>';
  }, { nav: function (id) { return 'centre-' + id; }, title: 'Centre' });

  /* ================= Onboarding / Dashboard ================= */
  var CENTRE_ICONS = { study: '⌂', library: '▤', problems: '⚙', exam: '⏱', progress: '↻' };
  BEA.route('/', function () {
    if (!S.profile.start) return onboarding();
    var plan = BEA.plan(), day = BEA.planDay(), m = main();
    var today = plan.days[Math.min(Math.max(day, 1), 150) - 1];
    var before = day < 1, after = day > 150;
    var clampedDay = Math.min(Math.max(day, 0), 150);
    var planPct = Math.round(100 * clampedDay / 150);
    var due = BEA.srsDue().length, backlog = BEA.backlog();
    var last = S.lastLesson && BEA.cat.chapters[S.lastLesson];
    var lastSt = last ? BEA.chStatus(last) : null;
    var t = S.study[BEA.today()] || 0, wk = weekSeconds(0);
    var exams = BEA.PATHS[S.profile.path].exams;
    var upcoming = []; plan.days.slice(Math.max(day, 1) - 1, Math.max(day, 1) + 13).forEach(function (d) { d.tasks.forEach(function (x) { if (x.kind === 'test' && !BEA.taskDone(x)) upcoming.push({ d: d, t: x }); }); });
    var tests = S.tests.slice(-5).reverse();
    var weak = BEA.weakChapters().slice(0, 5);
    var rec = BEA.data.exams.recruitment.filter(function (r) { return exams.indexOf(r.exam) >= 0 && r.certainty !== 'historical'; });
    var subj = {}; allChapters().filter(function (c) { return BEA.chapterInPath(c); }).forEach(function (c) { var s = subj[c.academy] = subj[c.academy] || { n: 0, read: 0 }; s.n++; if (BEA.chStatus(c).level >= 2) s.read++; });
    var days7 = [], lab7 = []; for (var i = 6; i >= 0; i--) { var dd = BEA.addDays(BEA.today(), -i); days7.push(Math.round((S.study[dd] || 0) / 60)); lab7.push(BEA.parseDate(dd).toLocaleDateString('en-IN', { weekday: 'short' })); }
    var doneCount = today.tasks.filter(BEA.taskDone).length, totalCount = today.tasks.length;
    

    m.innerHTML = '<div class="page">' +
      '<section class="dash-banner"><div class="dash-banner-main">' +
      '<div class="dash-greet"><span>Namaste, ' + esc((S.profile.name || 'Student').split(' ')[0]) + '</span><span class="pill imported">' + esc(BEA.PATHS[S.profile.path].name) + '</span></div>' +
      (before ? '<div class="daynum">Starts ' + BEA.fmtDate(S.profile.start) + '</div>' : after ? '<div class="daynum">150-day plan complete</div>' : '<div class="daynum">Day ' + day + ' <span class="muted" style="font-size:1rem;font-weight:500">of 150 · ' + (150 - day) + ' days left</span></div>') +
      '<div class="dash-phase"><strong>' + esc(today.phase.name) + '</strong> — ' + esc(today.phase.goal) + '</div>' +
      '<div class="dash-prog"><div class="dash-prog-lbl"><span>Plan timeline</span><span>' + planPct + '%</span></div><div class="bar"><i style="width:' + planPct + '%"></i></div></div>' +
      '</div><div class="dash-actions">' +
      (last ? '<a class="btn ghost" href="#/learn/' + encodeURIComponent(last.id) + '">Continue lesson</a>' : '') +
      (due ? '<a class="btn ghost" href="#/revision">Revise (' + due + ' due)</a>' : '') +
      '<a class="btn quiet" href="#/planner?day=' + today.day + '">150-day planner</a>' +
      '</div></section>' +
      (!before && !after ? '<section class="focus-task" id="focusTask" aria-live="polite">' + focusTask(today) + '</section>' : '') +

      '<section class="dash-kpis">' +
      '<div class="kpi"><div class="n">' + BEA.fmtMin(t) + '</div><div class="l">Studied today</div></div>' +
      '<div class="kpi kpi-ok"><div class="n">' + BEA.fmtMin(wk) + '</div><div class="l">Last 7 days</div></div>' +
      '<a class="kpi kpi-accent" href="#/revision"><div class="n">' + due + '</div><div class="l">Revision due →</div></a>' +
      '<a class="kpi" href="#/tests"><div class="n">' + upcoming.length + '</div><div class="l">Tests in 14 days →</div></a>' +
      '</section>' +

      '<section class="dash-main">' +
      '<div class="card"><div class="card-h"><h2>' + (before ? 'Day 1 schedule' : 'Today’s schedule') + '</h2>' +
      '<div class="sched-meta"><span class="pill full" id="todayDonePill">' + doneCount + '/' + totalCount + ' done</span><span class="small muted">' + today.total + ' min</span></div></div>' +
      '<div class="bar" style="margin-bottom:10px"><i id="todayDoneBar" style="width:' + BEA.pct(doneCount, totalCount) + '%"></i></div>' +
      '<div id="todayTasks">' + taskList(today) + '</div>' +
      '<div class="row" style="margin-top:12px"><a class="btn ghost sm" href="#/planner?day=' + today.day + '">Open planner</a>' + (backlog.length ? '<a class="btn quiet sm" href="#/planner?view=backlog">Backlog: ' + backlog.length + ' topics</a>' : '') + '</div></div>' +

      '<div class="dash-side">' +
      '<div class="card resume-card"><div class="card-h"><h2>Continue learning</h2>' + (lastSt ? '<span class="pill imported">' + esc(lastSt.label) + '</span>' : '') + '</div>' +
      (last ? '<a class="resume-title" href="#/learn/' + encodeURIComponent(last.id) + '">' + esc(last.title) + '</a><div class="small muted" style="margin-bottom:8px">' + esc(last.subjectName) + ' · ' + lastSt.readPct + '% read</div><div class="bar" style="margin-bottom:10px"><i style="width:' + lastSt.readPct + '%"></i></div><a class="btn sm" href="#/learn/' + encodeURIComponent(last.id) + '">Resume chapter →</a>' : '<p class="empty">You have not opened a lesson yet. Start with today’s first task or browse the Library.</p><a class="btn sm" href="#/library">Browse library →</a>') +
      '</div>' +
      '<div class="card"><div class="card-h"><h2>Learning centres</h2><a class="small" href="#/syllabus">Syllabus</a></div><div class="quick-centres">' +
      BEA.CENTRES.map(function (c) { return '<a class="qc-link" href="#/centre/' + c.id + '"><span>' + (CENTRE_ICONS[c.id] || '•') + '</span><span>' + esc(c.name) + '</span></a>'; }).join('') +
      '</div></div></div></section>' +

      '<div class="grid g3" style="margin-top:16px">' + exams.map(function (e) { var p = examProgress(e), pc = BEA.pct(p.read, p.total); return '<div class="card exam-card"><div class="card-h"><h3>' + pills([e]) + ' ' + esc(BEA.EXAM_NAMES[e]) + '</h3><span class="exam-pct">' + pc + '%</span></div><div class="bar"><i style="width:' + pc + '%"></i></div><div class="small muted" style="margin-top:8px">' + p.read + ' of ' + p.total + ' read · ' + p.mastered + ' mastered · ' + p.started + ' started</div></div>'; }).join('') + '</div>' +
      '<div class="grid g2" style="margin-top:16px"><div class="card"><div class="card-h"><h2>Study time, last 7 days (minutes)</h2></div>' + barChart(days7, lab7, { label: 'Minutes studied per day' }) + '</div>' +
      '<div class="card"><div class="card-h"><h2>Subject progress (your path)</h2></div>' + Object.keys(subj).map(function (k) { var a = BEA.ACADEMIES.filter(function (x) { return x.id === k; })[0]; return '<div style="margin:8px 0"><div class="row" style="justify-content:space-between"><a href="#/library/' + k + '">' + esc(a.short) + '</a><span class="small muted">' + subj[k].read + '/' + subj[k].n + '</span></div><div class="bar"><i style="width:' + BEA.pct(subj[k].read, subj[k].n) + '%"></i></div></div>'; }).join('') + '</div></div>' +
      '<div class="grid g3" style="margin-top:16px"><div class="card"><div class="card-h"><h2>Upcoming assessments</h2></div>' + (upcoming.length ? '<ul class="list">' + upcoming.slice(0, 5).map(function (u) { return '<li><span>Day ' + u.d.day + ': ' + esc(u.t.title) + '</span><a class="small" href="' + u.t.href + '">Start</a></li>'; }).join('') + '</ul>' : '<p class="empty">No tests in the next two weeks.</p>') + '</div>' +
      '<div class="card"><div class="card-h"><h2>Recent mock scores</h2><a class="small" href="#/analytics">Analytics</a></div>' + (tests.length ? '<ul class="list">' + tests.map(function (x) { return '<li><a href="#/results/' + x.id + '">' + esc(x.title) + '</a><span class="small">' + x.marks + '/' + x.max + ' · ' + Math.round(x.accuracy * 100) + '%</span></li>'; }).join('') + '</ul>' : '<p class="empty">No tests taken yet — scores appear here after your first test.</p>') + '</div>' +
      '<div class="card"><div class="card-h"><h2>Weak topics</h2></div>' + (weak.length ? '<ul class="list">' + weak.map(function (w) { return '<li><a href="#/learn/' + encodeURIComponent(w.ch.id) + '">' + esc(w.ch.title) + '</a><span class="small">' + w.acc + '% of ' + w.n + '</span></li>'; }).join('') + '</ul>' : '<p class="empty">Weak topics appear after at least 5 answered questions in a chapter with accuracy below 60%.</p>') + '</div></div>' +
      '<div class="card" style="margin-top:16px"><div class="card-h"><h2>Recruitment notices for your path</h2><a class="small" href="#/recruitment">Tracker</a></div><ul class="list">' + rec.map(function (r) { return '<li><span>' + pills([r.exam]) + ' ' + esc(r.event) + ': ' + esc(r.date) + '</span><span class="small st-' + r.certainty + '">' + r.certainty + '</span></li>'; }).join('') + '</ul><p class="small muted">Last checked ' + BEA.fmtDate(BEA.data.exams.researched) + '. No future date is guessed; confirm on the official websites.</p></div></div>';
    wireTasks(m);
  }, { nav: 'home', title: 'Dashboard' });

  function focusTask(day) {
    var left = day.tasks.filter(function (t) { return !BEA.taskDone(t); });
    var next = left[0], minutes = left.reduce(function (a, t) { return a + t.min; }, 0);
    if (!next) return '<div><strong>Day ' + day.day + ' complete</strong><div>Every task is checked off.</div></div><a class="btn" href="#/analytics">See progress</a>';
    return '<div><span class="focus-label">Up next &nbsp; / &nbsp; ' + next.min + ' min</span><h2>' + esc(next.title) + '</h2><div class="small">' + esc(next.sub || '') + '</div></div>' +
      '<div class="focus-action"><a class="btn" href="' + esc(next.href) + '">Start task &rarr;</a><span class="small">' + minutes + ' min left in plan today</span></div>';
  }

  function paceControl(enabled) {
    return '<div class="pace-control"><label><input type="checkbox" id="strict120"' + (enabled ? ' checked' : '') + '> Limit each day to 2 hours</label>' +
      '<div class="small muted">Uses shorter STET and TRE practice mocks. Full mocks stay in Tests. Each schedule keeps its own checklist. Lessons and scores are shared.</div></div>';
  }

  function taskList(day) {
    return day.tasks.map(function (t) {
      var done = BEA.taskDone(t);
      return '<div class="task' + (done ? ' done' : '') + '"><input type="checkbox" data-task="' + t.id + '" data-day="' + day.day + '"' + (done ? ' checked' : '') + ' aria-label="Mark done: ' + esc(t.title) + '"><div class="tt"><a href="' + t.href + '">' + esc(t.title) + '</a> <span class="tag-m ' + t.pr + '">' + ({ mand: 'Mandatory', rec: 'Recommended', adv: 'Advanced' }[t.pr]) + '</span><div class="small muted">' + esc(t.sub || '') + '</div></div><div class="tm">' + t.min + ' min</div></div>';
    }).join('');
  }
  BEA.taskList = taskList;
  function wireTasks(root) {
    BEA.$$('[data-task]', root).forEach(function (cb) {
      cb.addEventListener('change', function () {
        var d = BEA.plan().days[+cb.getAttribute('data-day') - 1], t = d.tasks.filter(function (x) { return x.id === cb.getAttribute('data-task'); })[0];
        BEA.setTaskDone(t, cb.checked); cb.closest('.task').classList.toggle('done', cb.checked);
        var pill = document.getElementById('todayDonePill'), bar = document.getElementById('todayDoneBar');
        if (pill && bar) {
          var dn = d.tasks.filter(BEA.taskDone).length, tot = d.tasks.length;
          var focus = document.getElementById('focusTask');
          if (focus) focus.innerHTML = focusTask(d);
          pill.textContent = dn + '/' + tot + ' done';
          bar.style.width = BEA.pct(dn, tot) + '%';
        }
      });
    });
  }
  BEA.wireTasks = wireTasks;

  function onboarding() {
    var m = main();
    var chCount = allChapters().length;
    var fullCount = allChapters().filter(function (c) { return c.kind === 'full'; }).length;
    var labCount = (BEA.LABS || []).length;
    m.innerHTML = '<div class="page"><div class="lp-wrap">' +
      '<section class="lp-hero">' +
      '<div>' +
      '<span class="lp-kicker">Offline-first · Free · Bihar 2027</span>' +
      '<h1 class="lp-title">Bihar Exam Academy 2027</h1>' +
      '<p class="lp-sub">A calm, structured digital coaching platform for <strong>Bihar STET Paper II (CS)</strong>, <strong>BPSC TRE 11–12 (CS)</strong> and <strong>BPSC CCE</strong>. Built around 2 focused hours a day for 150 days — with everything saved privately in your browser.</p>' +
      '<div class="lp-exams">' + pills(['STET', 'TRE', 'CCE']) + ' <span class="pill full">Works 100% offline</span></div>' +
      '<div class="lp-stats">' +
      '<div class="lp-stat"><b>' + chCount + '</b><span>Chapters (' + fullCount + ' full)</span></div>' +
      '<div class="lp-stat"><b>' + labCount + '</b><span>Interactive labs</span></div>' +
      '<div class="lp-stat"><b>150</b><span>Day study plan</span></div>' +
      '<div class="lp-stat"><b>2 hrs</b><span>Daily pace</span></div>' +
      '</div></div>' +

      '<div class="lp-setup">' +
      '<h2>Build your 150-day study plan</h2>' +
      '<p class="lp-setup-sub">Takes 10 seconds. Change your path anytime in Settings.</p>' +
      '<form id="ob">' +
      '<div class="lp-row2">' +
      '<div><label class="f" for="obName">Your name</label><input id="obName" type="text" value="' + esc(S.profile.name) + '" placeholder="e.g. Aryan" autocomplete="name"></div>' +
      '<div><label class="f" for="obStart">Day 1 start date</label><input id="obStart" type="date" value="' + BEA.today() + '"></div>' +
      '</div>' +
      '<label class="f">Choose your preparation path</label>' +
      '<div class="path-grid">' + Object.keys(BEA.PATHS).map(function (k) {
        var on = k === 'combined';
        return '<label class="path-opt' + (on ? ' is-on' : '') + '"><input type="radio" name="path" value="' + k + '"' + (on ? ' checked' : '') + '><div class="path-opt-body"><div class="path-opt-top"><strong>' + esc(BEA.PATHS[k].name) + '</strong><span>' + pills(BEA.PATHS[k].exams) + '</span></div><div class="path-opt-desc">' + BEA.PATHS[k].exams.map(function (e) { return esc(BEA.EXAM_NAMES[e]); }).join(' · ') + '</div></div></label>';
      }).join('') + '</div>' +
      paceControl(true) +
      '<button class="btn lp-cta">Create my 150-day plan →</button>' +
      '<p class="small muted" style="margin:10px 0 0">Stored locally on this device only. Nothing is uploaded.</p>' +
      '</form></div>' +
      '</section>' +

      '<section>' +
      '<div class="lp-sec-h"><div><h2>Five learning centres</h2><p>Jump straight into any workspace, or start your guided daily plan above.</p></div><a class="btn quiet sm" href="#/library">Browse all ' + chCount + ' chapters →</a></div>' +
      '<div class="lp-centres">' + BEA.CENTRES.map(function (c) {
        return '<a class="lp-centre" href="#/centre/' + c.id + '"><span class="lp-ic" aria-hidden="true">' + (CENTRE_ICONS[c.id] || '•') + '</span><h3>' + esc(c.name) + '</h3><p>' + esc(c.about) + '</p><span class="lp-go">Open centre →</span></a>';
      }).join('') + '</div>' +
      '</section>' +

      '<section class="lp-pillars">' +
      '<div class="lp-pillar"><span class="lp-ic" aria-hidden="true">⚙</span><h3>Step-by-step virtual labs</h3><p>' + labCount + ' interactive CS labs (K-maps, CPU scheduling, paging, SQL, subnetting, network models) where every numerical result is verified by automatic engine tests.</p></div>' +
      '<div class="lp-pillar"><span class="lp-ic" aria-hidden="true">✓</span><h3>Real PYQs & honest labels</h3><p>Real BPSC Prelims and Mains questions with official keys where available. Every AI-generated practice question is clearly labelled — never disguised as a PYQ.</p></div>' +
      '<div class="lp-pillar"><span class="lp-ic" aria-hidden="true">↻</span><h3>Spaced revision & offline backup</h3><p>Wrong answers enter your 1-3-7-14-30 day revision queue automatically. Export or restore your entire progress JSON anytime with zero accounts or lock-in.</p></div>' +
      '</section>' +

      '<div class="callout warn"><div class="co-h">Honest expectations</div><div class="co-b">300 hours over 150 days can cover the STET/TRE Computer Science syllabus and build a solid BPSC foundation. It cannot guarantee complete Civil Services mastery or selection. The plan marks mandatory, recommended and advanced content so you can prioritise.</div></div>' +
      '</div></div>';

    BEA.$$('.path-opt input[name=path]', m).forEach(function (inp) {
      inp.addEventListener('change', function () {
        BEA.$$('.path-opt', m).forEach(function (el) { el.classList.remove('is-on'); });
        inp.closest('.path-opt').classList.add('is-on');
      });
    });
    document.getElementById('ob').addEventListener('submit', function (e) {
      e.preventDefault(); S.profile.strict120 = document.getElementById('strict120').checked; S.profile.name = document.getElementById('obName').value.trim() || 'Student';
      S.profile.start = document.getElementById('obStart').value || BEA.today(); S.profile.path = (BEA.$('input[name=path]:checked') || {}).value || 'combined';
      BEA.save(true); BEA.updateChrome(); BEA.render();
    });
  }
  /* ================= Planner ================= */
  BEA.route('/planner', function (q) {
    if (!S.profile.start) return BEA.go('#/');
    var plan = BEA.plan(), cur = BEA.planDay(), m = main();
    var sel = +(q.day || Math.min(Math.max(cur, 1), 150));
    var view = q.view || 'day';
    var backlog = BEA.backlog();
    var html = '<div class="page"><h1>150-day planner</h1><p class="lead">' + esc(BEA.PATHS[plan.path].name) + ' · Day 1 = ' + BEA.fmtDate(plan.start) + ' · daily budget: ' + Object.keys(plan.budget).map(function (k) { return k.toUpperCase() + ' ' + plan.budget[k]; }).join(', ') + ' min</p>' +
      '<div class="tabs"><a href="#/planner?view=day&day=' + sel + '" class="' + (view === 'day' ? 'on' : '') + '">Day view</a><a href="#/planner?view=month" class="' + (view === 'month' ? 'on' : '') + '">All 150 days</a><a href="#/planner?view=extra" class="' + (view === 'extra' ? 'on' : '') + '">After day 150</a><a href="#/planner?view=backlog" class="' + (view === 'backlog' ? 'on' : '') + '">Backlog (' + backlog.length + ')</a><a href="#/planner?view=about" class="' + (view === 'about' ? 'on' : '') + '">How the plan works</a></div>';
    if (view === 'day') {
      var d = plan.days[sel - 1];
      html += '<div class="row" style="justify-content:space-between"><a class="btn quiet sm" href="#/planner?day=' + Math.max(1, sel - 1) + '">← Day ' + Math.max(1, sel - 1) + '</a><div><strong>Day ' + sel + '</strong> · ' + BEA.fmtDate(d.date) + (sel === cur ? ' · <span class="pill full">Today</span>' : sel < cur ? ' · past' : '') + '</div><a class="btn quiet sm" href="#/planner?day=' + Math.min(150, sel + 1) + '">Day ' + Math.min(150, sel + 1) + ' →</a></div>' +
        '<div class="card" style="margin-top:12px"><div class="small muted">' + esc(d.phase.name) + ' — ' + esc(d.phase.goal) + '</div>' + taskList(d) + '<p class="small muted" style="margin-top:8px">Total ' + d.total + ' minutes.</p></div>' +
        '<div class="card" style="margin-top:12px"><h3>Expected outcome for today</h3><ul>' + d.tasks.filter(function (t) { return t.objective; }).map(function (t) { return '<li>' + esc(t.objective) + '</li>'; }).join('') + '<li>All due revision cleared; today’s practice answers recorded.</li></ul></div>';
    } else if (view === 'extra') {
      var extras = BEA.extensionDays(plan), remaining = [], next = false;
      html += '<h2>After day 150</h2><p>' + extras.length + ' extra study days for lessons outside the original plan. Each total includes 15 minutes for <a href="#/revision">revision</a>. Finish missed days separately in Backlog.</p>';
      html += extras.map(function(group,i){
        var count = group.tasks.filter(BEA.taskDone).length, active = !next && count < group.tasks.length;
        if (active) next = true;
        return '<details class="recall-step"'+(active?' open':'')+'><summary>Day '+(151+i)+' · '+({mand:'Mandatory',rec:'Recommended',adv:'Advanced'})[group.priority]+' · '+group.total+' min</summary>' +
          group.tasks.map(function(t){
            var index = remaining.push(t)-1;
            return '<div class="task"><input type="checkbox" data-extra="'+index+'" aria-label="Complete '+esc(t.sub)+'"'+(BEA.taskDone(t)?' checked':'')+'><div class="tt"><a href="'+t.href+'">'+esc(t.title)+'</a><div class="small muted">'+esc(t.sub)+'</div></div><div class="tm">'+t.min+' min</div></div>';
          }).join('')+'</details>';
      }).join('');
    } else if (view === 'month') {
      html += BEA.PHASES.map(function (ph) {
        return '<h2>' + esc(ph.name) + '</h2><p class="small muted">' + esc(ph.goal) + '</p><div class="tbl-scroll"><table class="data"><thead><tr><th>Day</th><th>Date</th><th>Tasks</th><th>Min</th><th>Done</th></tr></thead><tbody>' + plan.days.slice(ph.from - 1, ph.to).map(function (d) {
          var done = d.tasks.filter(BEA.taskDone).length;
          return '<tr' + (d.day === cur ? ' style="background:var(--brand-soft)"' : '') + '><td><a href="#/planner?day=' + d.day + '">' + d.day + '</a></td><td class="small">' + BEA.fmtDate(d.date) + '</td><td class="small">' + d.tasks.filter(function (t) { return t.kind !== 'ca' && t.kind !== 'revise' || /Weekly/.test(t.title); }).map(function (t) { return '<a href="' + t.href + '">' + esc(t.kind === 'learn' ? t.sub : t.title) + '</a>'; }).join(' · ') + '</td><td>' + d.total + '</td><td>' + done + '/' + d.tasks.length + '</td></tr>';
        }).join('') + '</tbody></table></div>';
      }).join('') + (plan.unscheduled.length ? '<h2>Outside this schedule (' + plan.unscheduled.length + ' topics)</h2><p class="small">Mandatory topics appear first. Select a topic to open its lesson.</p><ul class="small">' + plan.unscheduled.slice().sort(function (a,b) { var rank = { mand:0, rec:1, adv:2 }; return rank[a.pr] - rank[b.pr]; }).map(function (u) { return '<li><a href="#/learn/' + encodeURIComponent(u.ch.id) + '?t=' + u.topic + '">' + esc(u.title + ' — ' + u.sub) + '</a> <span class="tag-m ' + u.pr + '">' + ({ mand:'Mandatory', rec:'Recommended', adv:'Advanced' })[u.pr] + '</span></li>'; }).join('') + '</ul>' : '');
    } else if (view === 'backlog') {
      html += backlog.length ? '<div class="card"><p>You have <strong>' + backlog.length + '</strong> learning topics from earlier days that are not ticked. Do them in order (mandatory first), or shift the remaining plan.</p><div class="row"><button class="btn" id="shift1">Shift plan by 1 day</button><button class="btn quiet" id="shiftN">Shift by the number of missed days</button></div><p class="small muted">Shifting moves Day 1 later, so every future task moves too; ticks already made stay with their tasks.</p></div><div class="card" style="margin-top:12px"><ul class="list">' +
        backlog.sort(function (a, b) { return ({ mand: 0, rec: 1, adv: 2 }[a.task.pr]) - ({ mand: 0, rec: 1, adv: 2 }[b.task.pr]) || a.day - b.day; }).map(function (b) { return '<li><span><span class="tag-m ' + b.task.pr + '">' + b.task.pr + '</span> Day ' + b.day + ': <a href="' + b.task.href + '">' + esc(b.task.sub) + '</a> <span class="small muted">' + esc(b.task.title) + '</span></span><span class="small">' + b.task.min + ' min</span></li>'; }).join('') + '</ul></div>' : '<p class="empty">No backlog. Well done.</p>';
    } else {
      var C = plan.capacity, NAMES = { 'learn:cs': 'Learning — Computer Science', 'learn:gs': 'Learning — General Studies & Bihar', 'learn:ped': 'Learning — Teaching aptitude', 'learn:lang': 'Learning — Language', 'learn:math': 'Learning — Maths & reasoning', 'learn:catch-up': 'Learning — catch-up of mandatory topics (Month 5)', ca: 'Current affairs', revise: 'Revision', test: 'Tests and mocks', pyq: 'PYQ practice', mains: 'Mains answer writing' };
      var hrs = function (m) { return Math.round(m / 6) / 10 + ' h'; };
      html += '<div class="card" style="margin-bottom:16px"><h3>Where your ' + hrs(C.total) + ' go (' + esc(BEA.PATHS[plan.path].name) + ')</h3><table class="data">' + Object.keys(C.scheduled).sort(function (a, b) { return C.scheduled[b] - C.scheduled[a]; }).map(function (k) { return '<tr><td>' + esc(NAMES[k] || k) + '</td><td>' + hrs(C.scheduled[k]) + '</td><td><div class="bar" style="width:140px"><i style="width:' + BEA.pct(C.scheduled[k], C.total) + '%"></i></div></td></tr>'; }).join('') + '</table>' +
        '<h3>Topics outside the 150-day schedule</h3><p>Mandatory: <strong>' + hrs(C.unscheduled.mand) + '</strong> · Recommended: <strong>' + hrs(C.unscheduled.rec) + '</strong> · Advanced: <strong>' + hrs(C.unscheduled.adv) + '</strong> of lesson time (estimates).</p>' +
        (C.unscheduled.mand ? '<p class="callout warn">Some mandatory topics need extra time. Open <a href="#/planner?view=extra">After day 150</a> for a continuation plan with up to two hours per day.</p>' : '<p class="small">All mandatory topics are scheduled. Unscheduled recommended/advanced topics stay available in the Library.</p>') +
        '<p class="small muted">Estimates come from each chapter’s estimated study time (imported chapters) or 25 minutes per quick-notes topic. They are planning figures, not promises.</p></div>';
      html += '<div class="card"><h3>How the plan is built</h3><ul><li>Every learning task points to a real lesson section in the Library (Computer Science, General Studies, Bihar, Teaching Aptitude, Language, Maths).</li><li>Content is ordered by priority: <span class="tag-m mand">Mandatory</span> high-weight chapters first, then <span class="tag-m rec">Recommended</span>, then <span class="tag-m adv">Advanced</span>. Anything that does not fit 300 hours is listed, not hidden.</li><li>Every 7th day (Months 1–4) is a test + revision day. Month 4 adds sectional tests, PYQs and Mains writing; Month 5 is mocks and revision.</li><li>Daily spaced revision follows the 1-3-7-14-30 day schedule and adapts to your answers.</li><li>Missed days go to the Backlog; you can shift the plan. Weak topics (accuracy &lt; 60%) appear on the dashboard for priority revision.</li><li>Changing your path in Settings rebuilds the plan instantly.</li></ul><p class="small muted">' + esc(BEA.MASTERY_RULE) + '</p></div>';
    }
    m.innerHTML = html + '</div>';
    wireTasks(m);
    if (view === 'extra') BEA.$$('[data-extra]',m).forEach(function(box) {
      box.onchange = function () { BEA.setTaskDone(remaining[Number(box.dataset.extra)],box.checked); };
    });
    var shift = function (n) { S.profile.start = BEA.addDays(S.profile.start, n); BEA.save(true); BEA.toast('Plan shifted by ' + n + ' day(s).'); BEA.render(); };
    var s1 = document.getElementById('shift1'); if (s1) s1.onclick = function () { shift(1); };
    var sN = document.getElementById('shiftN'); if (sN) sN.onclick = function () { var daysMissed = {}; backlog.forEach(function (b) { daysMissed[b.day] = 1; }); shift(Object.keys(daysMissed).length); };
  }, { nav: 'planner', title: 'Planner' });

  /* ================= Revision ================= */
  BEA.route('/revision', function (q) {
    var m = main(), due = BEA.srsDue(), mode = q.mode || 'queue';
    var html = '<div class="page narrow"><h1>Revision</h1><p class="lead">Spaced repetition on a 1 → 3 → 7 → 14 → 30-day schedule. "Again" brings an item back tomorrow; "Easy" skips a step. Wrong answers anywhere in the app are added automatically.</p>' +
      '<div class="tabs"><a href="#/revision" class="' + (mode === 'queue' ? 'on' : '') + '">Due now (' + due.length + ')</a><a href="#/revision?mode=all" class="' + (mode === 'all' ? 'on' : '') + '">All items (' + Object.keys(S.srs).length + ')</a><a href="#/revision?mode=formulas" class="' + (mode === 'formulas' ? 'on' : '') + '">Formula & fact sheets</a></div>';
    if (mode === 'queue') {
      if (!due.length) { m.innerHTML = html + '<p class="empty">Nothing is due. Items are added when you finish a chapter, add flashcards, or answer a question wrongly.</p></div>'; return; }
      var it = due[0];
      html += '<p class="small muted">Item 1 of ' + due.length + ' · added ' + BEA.fmtDate(it.added) + ' · step ' + it.step + '</p><div id="revItem"></div></div>';
      m.innerHTML = html; renderRevItem(it);
    } else if (mode === 'all') {
      var items = Object.keys(S.srs).map(function (k) { var o = S.srs[k]; o.id = k; return o; }).sort(function (a, b) { return a.due < b.due ? -1 : 1; });
      m.innerHTML = html + (items.length ? '<table class="data"><thead><tr><th>Item</th><th>Type</th><th>Next due</th><th>Step</th><th>Lapses</th></tr></thead><tbody>' + items.map(function (o) { return '<tr><td>' + esc(revTitle(o)) + '</td><td>' + o.kind + '</td><td>' + (o.retired ? 'retired' : BEA.fmtDate(o.due)) + '</td><td>' + o.step + '</td><td>' + o.lapses + '</td></tr>'; }).join('') + '</tbody></table>' : '<p class="empty">No items yet.</p>') + '</div>';
    } else {
      m.innerHTML = html + '<div id="fs">Loading formula sheets…</div></div>';
      var full = (BEA.data['new-chapters'] || []).map(function (f) { return f.file; });
      BEA.loadAll(full).then(function () {
        var out = '';
        Object.keys(BEA.lessons).forEach(function (k) { var l = BEA.lessons[k]; if (l.formulaSheet || (l.summary && l.summary.points)) out += '<div class="card" style="margin:12px 0"><h3>' + esc(l.title) + '</h3>' + (l.formulaSheet ? '<table class="data">' + l.formulaSheet.map(function (f) { return '<tr><th>' + md(f[0]) + '</th><td>' + md(f[1]) + '</td></tr>'; }).join('') + '</table>' : '') + '<ul>' + l.summary.points.map(function (p) { return '<li>' + md(p) + '</li>'; }).join('') + '</ul></div>'; });
        document.getElementById('fs').innerHTML = out + '<p class="small muted">Summary pages of every chapter are in each lesson under "Revision notes".</p>';
      });
    }
  }, { nav: 'revision', title: 'Revision' });
  function revTitle(o) {
    if (o.kind === 'lesson') { var c = BEA.cat.chapters[o.ref.ch]; return 'Chapter: ' + (c ? c.title : o.ref.ch); }
    if (o.kind === 'card') return 'Flashcard: ' + o.ref.q;
    if (o.kind === 'question') return 'Question you got wrong (' + (o.ref.qid || '') + ')';
    return o.id;
  }
  function renderRevItem(it) {
    var box = document.getElementById('revItem'), grades = '<div class="row" style="margin-top:12px"><button class="btn quiet" data-g="again">Again (tomorrow)</button><button class="btn quiet" data-g="hard">Hard</button><button class="btn" data-g="good">Good</button><button class="btn ghost" data-g="easy">Easy</button></div>';
    var wire = function () { BEA.$$('[data-g]', box).forEach(function (b) { b.onclick = function () { BEA.srsReview(it.id, b.getAttribute('data-g')); BEA.updateChrome(); BEA.render(); }; }); };
    if (it.kind === 'card') {
      box.innerHTML = '<div class="flash" id="fc"><div><div>' + md(it.ref.q) + '</div><div class="a" hidden>' + md(it.ref.a) + '</div><div class="small muted" style="margin-top:10px">Click to show the answer</div></div></div>' + grades;
      document.getElementById('fc').onclick = function () { BEA.$('.a', box).hidden = false; }; wire();
    } else if (it.kind === 'lesson') {
      var c = BEA.cat.chapters[it.ref.ch];
      box.innerHTML = '<div class="card"><h3>' + esc(c ? c.title : it.ref.ch) + '</h3><p>Retrieval practice: before opening the chapter, write down (on paper) its 5 most important points. Then open the revision notes and compare.</p><a class="btn ghost" href="#/learn/' + encodeURIComponent(it.ref.ch) + '?view=revision" target="_blank">Open revision notes</a></div>' + grades; wire();
    } else if (it.kind === 'question') {
      box.innerHTML = '<p>Loading question…</p>';
      BEA.findQuestion(it.ref.qid).then(function (qq) {
        if (!qq) { box.innerHTML = '<p class="empty">This question is no longer available.</p>' + grades; wire(); return; }
        box.innerHTML = BEA.questionCard(qq, { src: 'revision' }) + grades; wire();
      });
    } else { box.innerHTML = grades; wire(); }
  }
  BEA.findQuestion = function (qid) {
    if (/^pyq:/.test(qid)) return BEA.loadPyq().then(function () { return BEA.pyqQuestions().filter(function (q) { return q.id === qid; })[0]; });
    var chId = qid.split(/[:#]/)[0], legacy = /^[A-Z]+\.\d+\.\d+#/.test(qid);
    if (legacy) chId = qid.split('.').slice(0, 2).join('.');
    var ch = BEA.cat.chapters[chId];
    if (/^bank:/.test(qid)) return BEA.questionPool({}).then(function (p) { return p.filter(function (q) { return q.id === qid; })[0]; });
    if (!ch) return Promise.resolve(null);
    return BEA.getLesson(chId, { quick: legacy }).then(function (l) { return (l.practice || []).filter(function (q) { return q.id === qid; }).map(BEA.normQ)[0] || (l.practice || []).filter(function (q) { return q.id === qid; })[0]; });
  };

  /* ================= Analytics ================= */
  BEA.weakChapters = function () {
    var by = {};
    var latest = BEA.latestAttempts();
    Object.keys(latest).forEach(function (k) { var a = latest[k]; if (!a.lesson) return; var b = by[a.lesson] = by[a.lesson] || { n: 0, ok: 0 }; b.n++; if (a.ok) b.ok++; });
    return Object.keys(by).filter(function (k) { return by[k].n >= 5 && BEA.cat.chapters[k] && by[k].ok / by[k].n < 0.6; }).map(function (k) { return { ch: BEA.cat.chapters[k], n: by[k].n, acc: Math.round(100 * by[k].ok / by[k].n) }; }).sort(function (a, b) { return a.acc - b.acc; });
  };
  BEA.route('/analytics', function () {
    var m = main(), A = S.attempts, latest = BEA.latestAttempts(), keys = Object.keys(latest);
    var start = S.profile.start || BEA.today(), span = Math.max(1, Math.min(150, BEA.daysBetween(start, BEA.today()) + 1));
    var studied = Object.keys(S.study).filter(function (d) { return S.study[d] >= 600 && d >= start; }).length;
    var streak = 0; for (var i = 0; i < 400; i++) { if ((S.study[BEA.addDays(BEA.today(), -i)] || 0) >= 600) streak++; else if (i > 0) break; }
    var d30 = [], l30 = []; for (var j = 29; j >= 0; j--) { var dd = BEA.addDays(BEA.today(), -j); d30.push(Math.round((S.study[dd] || 0) / 60)); l30.push(dd.slice(8)); }
    var weeks = [], wl = []; for (var w = 7; w >= 0; w--) { weeks.push(Math.round(weekSeconds(w * 7) / 3600 * 10) / 10); wl.push(w === 0 ? 'this' : '-' + w); }
    var bySub = {}, byExam = {}, num = { n: 0, ok: 0 };
    keys.forEach(function (k) { var a = latest[k], c = a.lesson && BEA.cat.chapters[a.lesson]; var sn = c ? c.subjectName : (/^pyq/.test(k) ? 'BPSC PYQs (unmapped)' : 'Other'); var b = bySub[sn] = bySub[sn] || { n: 0, ok: 0 }; b.n++; if (a.ok) b.ok++; (c ? c.exams : (/^pyq/.test(k) ? ['CCE'] : [])).forEach(function (e) { var x = byExam[e] = byExam[e] || { n: 0, ok: 0 }; x.n++; if (a.ok) x.ok++; }); if (c && c.numerical) { num.n++; if (a.ok) num.ok++; } });
    var okAll = keys.filter(function (k) { return latest[k].ok; }).length;
    var wrongCount = {}; A.forEach(function (a) { if (!a.ok) wrongCount[a.qid] = (wrongCount[a.qid] || 0) + 1; });
    var repeated = Object.keys(wrongCount).filter(function (k) { return wrongCount[k] >= 2; });
    var chs = allChapters().filter(function (c) { return BEA.chapterInPath(c); }), st = chs.map(BEA.chStatus);
    var lvls = [0, 0, 0, 0, 0]; st.forEach(function (s) { lvls[s.level]++; });
    var weak = BEA.weakChapters();
    var strong = []; (function () { var by = {}; keys.forEach(function (k) { var a = latest[k]; if (!a.lesson) return; var b = by[a.lesson] = by[a.lesson] || { n: 0, ok: 0 }; b.n++; if (a.ok) b.ok++; }); Object.keys(by).forEach(function (k) { if (by[k].n >= 5 && by[k].ok / by[k].n >= 0.8 && BEA.cat.chapters[k]) strong.push({ ch: BEA.cat.chapters[k], acc: Math.round(100 * by[k].ok / by[k].n), n: by[k].n }); }); })();
    var tests = S.tests, overdue = BEA.srsDue().filter(function (o) { return o.due < BEA.today(); }).length;
    var avgSec = (function () { var t = 0, n = 0; tests.forEach(function (x) { if (x.timeUsed && x.n) { t += x.timeUsed; n += x.n; } }); return n ? Math.round(t / n) : null; })();
    var recs = [];
    if (!A.length) recs.push('Answer the practice questions at the end of each lesson — analytics need real answers.');
    if (weak.length) recs.push('Re-study "' + weak[0].ch.title + '" (accuracy ' + weak[0].acc + '%), then retake its chapter test.');
    if (overdue) recs.push(overdue + ' revision items are overdue: clear them before new learning tomorrow.');
    if (span >= 7 && studied / span < 0.7) recs.push('You studied ≥ 10 minutes on ' + studied + ' of ' + span + ' days. Aim for every day — consistency beats long sessions.');
    if (num.n >= 10 && num.ok / num.n < 0.7) recs.push('Numerical accuracy is ' + Math.round(100 * num.ok / num.n) + '%. Use the virtual labs to check each step of your working.');
    if (avgSec && avgSec > 72) recs.push('Average ' + avgSec + ' s per test question — above the ~60–72 s an exam allows. Practise timed sectional tests.');
    if (repeated.length) recs.push(repeated.length + ' questions were answered wrongly more than once — they are in your revision queue.');
    var row = function (label, o) { return '<tr><td>' + esc(label) + '</td><td>' + o.n + '</td><td>' + BEA.pct(o.ok, o.n) + '%</td><td><div class="bar" style="width:120px"><i style="width:' + BEA.pct(o.ok, o.n) + '%"></i></div></td></tr>'; };
    m.innerHTML = '<div class="page"><h1>Performance analytics</h1><p class="lead">Every number below is computed from your own activity on this device. Nothing is estimated or invented. No figure here predicts exam selection.</p>' +
      '<div class="grid g4"><div class="card stat"><div class="n">' + BEA.fmtMin(Object.keys(S.study).reduce(function (a, k) { return a + S.study[k]; }, 0)) + '</div><div class="l">Total study time</div></div><div class="card stat"><div class="n">' + studied + '/' + span + '</div><div class="l">Days with ≥ 10 min (since Day 1)</div></div><div class="card stat"><div class="n">' + streak + '</div><div class="l">Current streak (days)</div></div><div class="card stat"><div class="n">' + (keys.length ? BEA.pct(okAll, keys.length) + '%' : '—') + '</div><div class="l">Accuracy, ' + keys.length + ' distinct questions</div></div></div>' +
      '<div class="grid g2" style="margin-top:16px"><div class="card"><h2>Daily study (last 30 days, min)</h2>' + barChart(d30, l30, { label: 'daily minutes' }) + '</div><div class="card"><h2>Weekly study (hours)</h2>' + barChart(weeks, wl, { label: 'weekly hours' }) + '</div></div>' +
      '<div class="grid g2" style="margin-top:16px"><div class="card"><h2>Chapter mastery (your path, ' + chs.length + ' chapters)</h2><table class="data">' + ['Not started', 'In progress', 'Read', 'Practised', 'Mastered'].map(function (l, i) { return '<tr><td>' + l + '</td><td>' + lvls[i] + '</td><td><div class="bar" style="width:160px"><i style="width:' + BEA.pct(lvls[i], chs.length) + '%"></i></div></td></tr>'; }).join('') + '</table><p class="small muted">' + esc(BEA.MASTERY_RULE) + '</p></div>' +
      '<div class="card"><h2>Exam-wise accuracy</h2>' + (Object.keys(byExam).length ? '<table class="data"><thead><tr><th>Exam</th><th>Questions</th><th>Accuracy</th><th></th></tr></thead>' + Object.keys(byExam).map(function (e) { return row(BEA.EXAM_NAMES[e], byExam[e]); }).join('') + '</table>' : '<p class="empty">No answers yet.</p>') + '<h3>Numerical questions</h3>' + (num.n ? '<p>' + num.ok + ' / ' + num.n + ' correct (' + BEA.pct(num.ok, num.n) + '%) in chapters with numerical topics.</p>' : '<p class="empty">No numerical answers yet.</p>') + '</div></div>' +
      '<div class="card" style="margin-top:16px"><h2>Subject-wise performance</h2>' + (Object.keys(bySub).length ? '<div class="tbl-scroll"><table class="data"><thead><tr><th>Subject</th><th>Questions</th><th>Accuracy</th><th></th></tr></thead>' + Object.keys(bySub).sort().map(function (k) { return row(k, bySub[k]); }).join('') + '</table></div>' : '<p class="empty">No answers yet.</p>') + '</div>' +
      '<div class="grid g2" style="margin-top:16px"><div class="card"><h2>Mock test trend</h2>' + (tests.length ? lineChart(tests.map(function (t) { return Math.max(0, Math.round(100 * t.marks / t.max)); }), tests.map(function (t) { return t.title; })) + '<p class="small">Average time per question: ' + (avgSec ? avgSec + ' s' : '—') + '</p>' : '<p class="empty">Take a test to see your trend.</p>') + '</div>' +
      '<div class="card"><h2>Recommendations</h2>' + (recs.length ? '<ul>' + recs.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' : '<p class="empty">Keep going — nothing needs attention right now.</p>') + '<p class="small muted">Each recommendation comes from a simple rule shown in its wording; none is a prediction.</p></div></div>' +
      '<div class="grid g3" style="margin-top:16px"><div class="card"><h2>Weak chapters</h2>' + (weak.length ? '<ul class="list">' + weak.map(function (w) { return '<li><a href="#/learn/' + encodeURIComponent(w.ch.id) + '">' + esc(w.ch.title) + '</a><span class="small">' + w.acc + '%</span></li>'; }).join('') + '</ul>' : '<p class="empty">None (needs ≥ 5 answers and &lt; 60%).</p>') + '</div><div class="card"><h2>Strong chapters</h2>' + (strong.length ? '<ul class="list">' + strong.map(function (w) { return '<li>' + esc(w.ch.title) + '<span class="small">' + w.acc + '%</span></li>'; }).join('') + '</ul>' : '<p class="empty">None yet (needs ≥ 5 answers and ≥ 80%).</p>') + '</div><div class="card"><h2>Mistakes & backlog</h2><p>Questions wrong more than once: <strong>' + repeated.length + '</strong></p><p>Overdue revision items: <strong>' + overdue + '</strong></p><p>Planner backlog topics: <strong>' + BEA.backlog().length + '</strong></p></div></div></div>';
  }, { nav: 'analytics', title: 'Analytics' });

  /* ================= Current affairs ================= */
  var CA_CATS = ['Bihar', 'National', 'International', 'Economy', 'Government schemes', 'Science & technology', 'Environment', 'Reports & indices', 'Awards', 'Appointments', 'Events'];
  BEA.route('/current-affairs', function (q) {
    var m = main(), view = q.view || 'mine';
    var items = (BEA.data['ca-manual'] || []).map(function (x) { x.shipped = true; return x; }).concat(S.ca).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var html = '<div class="page"><h1>Current affairs centre</h1><p class="lead">There is no live news feed (the app works offline and must never invent news). Add verified items from official or reliable sources with the form below, or import a JSON file. Each entry keeps its date and source, and links to a static syllabus topic.</p>' +
      '<div class="tabs"><a href="#/current-affairs" class="' + (view === 'mine' ? 'on' : '') + '">Verified entries (' + items.length + ')</a><a href="#/current-affairs?view=add" class="' + (view === 'add' ? 'on' : '') + '">Add entry</a><a href="#/current-affairs?view=weekly" class="' + (view === 'weekly' ? 'on' : '') + '">Imported weekly roundups</a><a href="#/current-affairs?view=io" class="' + (view === 'io' ? 'on' : '') + '">Import / export</a></div>';
    if (view === 'mine') {
      var span = q.span || 'all', cat = q.cat || '';
      var cut = span === 'day' ? BEA.today() : span === 'week' ? BEA.addDays(BEA.today(), -6) : span === 'month' ? BEA.addDays(BEA.today(), -29) : '0000';
      var shown = items.filter(function (x) { return x.date >= cut && (!cat || x.category === cat); });
      html += '<div class="row"><span class="small">Show:</span>' + [['all', 'All'], ['day', 'Today'], ['week', 'Last 7 days'], ['month', 'Last 30 days']].map(function (s) { return '<a class="btn sm ' + (span === s[0] ? '' : 'quiet') + '" href="#/current-affairs?span=' + s[0] + '&cat=' + encodeURIComponent(cat) + '">' + s[1] + '</a>'; }).join('') +
        '<select id="caCat" aria-label="Category"><option value="">All categories</option>' + CA_CATS.map(function (c) { return '<option' + (c === cat ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></div>' +
        (shown.length ? shown.map(caCard).join('') : '<p class="empty" style="margin-top:14px">No verified entries yet. Use "Add entry" after reading an official source (PIB, Bihar Government press releases, RBI, Economic Survey, reputable newspapers).</p>');
    } else if (view === 'add') {
      html += '<form class="card" id="caForm"><div class="grid g2"><div><label class="f">Date of the event</label><input name="date" type="date" required value="' + BEA.today() + '"></div><div><label class="f">Category</label><select name="category">' + CA_CATS.map(function (c) { return '<option>' + c + '</option>'; }).join('') + '</select></div></div>' +
        '<label class="f">Headline</label><input name="title" type="text" required style="width:100%"><label class="f">Source (name and link)</label><input name="source" type="text" required style="width:100%" placeholder="e.g. PIB press release, 12 Jan 2027, https://pib.gov.in/…">' +
        '<label class="f">Background</label><textarea name="background" rows="2"></textarea><label class="f">Detailed explanation</label><textarea name="explain" rows="4" required></textarea><label class="f">Exam relevance</label><input name="relevance" type="text" style="width:100%" placeholder="Prelims GS / Mains GS-II / TRE GS">' +
        '<label class="f">Important facts (one per line)</label><textarea name="facts" rows="3"></textarea><label class="f">Related static syllabus chapter</label><select name="chapter"><option value="">—</option>' + allChapters().filter(function (c) { return c.academy !== 'cs'; }).map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.subjectName + ' — ' + c.title) + '</option>'; }).join('') + '</select>' +
        '<fieldset style="margin-top:12px;border:1px solid var(--line);border-radius:8px"><legend class="small">Possible MCQ (optional)</legend><input name="mq" type="text" placeholder="Question" style="width:100%"><div class="grid g2" style="margin-top:6px"><input name="m0" placeholder="Option A"><input name="m1" placeholder="Option B"><input name="m2" placeholder="Option C"><input name="m3" placeholder="Option D"></div><label class="f">Correct option</label><select name="mans"><option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option></select></fieldset>' +
        '<label class="f">Possible Mains question (optional)</label><input name="mains" type="text" style="width:100%"><label style="display:block;margin:12px 0"><input type="checkbox" name="verified" required> I checked this against the source named above.</label><button class="btn">Save entry</button></form>';
    } else if (view === 'weekly') {
      var weeks = BEA.data['ca-weeks'] || [];
      html += '<div class="callout warn"><div class="co-h">Unverified material</div><div class="co-b">These weekly roundups were compiled by AI (Claude) from news reports in the earlier BPSC-Saral project. They were not independently verified for this platform and may be outdated. Check every fact before you rely on it; add confirmed facts as verified entries.</div></div><div id="wk">' + weeks.map(function (w) { return '<details class="card" style="margin:10px 0" data-week="' + w + '"><summary>Week from ' + BEA.fmtDate(w) + '</summary><div class="wk-body">Loading…</div></details>'; }).join('') + '</div>';
    } else {
      html += '<div class="card"><h3>Export your entries</h3><button class="btn" id="caExp">Download JSON</button><h3 style="margin-top:18px">Import entries</h3><p class="small">A JSON array of entries with the same fields as the form (date, category, title, source, background, explain, relevance, facts[], chapter, mcq{q, options[], answer}, mains). Entries without a date or source are rejected.</p><input type="file" id="caImp" accept=".json,application/json"></div>';
    }
    m.innerHTML = html + '</div>';
    var sel = document.getElementById('caCat'); if (sel) sel.onchange = function () { BEA.go('#/current-affairs?span=' + (q.span || 'all') + '&cat=' + encodeURIComponent(sel.value)); };
    var f = document.getElementById('caForm');
    if (f) f.onsubmit = function (e) {
      e.preventDefault(); var v = function (n) { return f.elements[n].value.trim(); };
      var it = { id: BEA.uid(), date: v('date'), category: v('category'), title: v('title'), source: v('source'), background: v('background'), explain: v('explain'), relevance: v('relevance'), facts: v('facts').split('\n').filter(Boolean), chapter: v('chapter'), mains: v('mains'), added: BEA.today() };
      if (v('mq') && v('m0') && v('m1')) it.mcq = { q: v('mq'), options: [v('m0'), v('m1'), v('m2'), v('m3')].filter(Boolean), answer: +v('mans') };
      S.ca.push(it); BEA.save(true); BEA.toast('Entry saved.'); BEA.go('#/current-affairs');
    };
    BEA.$$('[data-week]', m).forEach(function (d) { d.addEventListener('toggle', function () { if (!d.open || d._done) return; d._done = 1; var w = d.getAttribute('data-week'); BEA.load('data/current-affairs/week-' + w + '.js').then(function () { var W = BEA.data['ca-week-' + w]; d.querySelector('.wk-body').innerHTML = '<p class="small muted">' + BEA.fmtDate(W.from) + ' – ' + BEA.fmtDate(W.to) + ' · compiled ' + BEA.fmtDate(W.asOf) + '</p>' + W.sections.map(function (s) { return '<h3>' + esc(s.name) + '</h3>' + s.groups.map(function (g) { return '<h4>' + esc(g.name) + '</h4><ul>' + g.items.map(function (i) { return '<li>' + (i.lead ? '<strong>' + esc(i.lead) + ':</strong> ' : '') + esc(i.text) + (i.sub ? '<ul>' + i.sub.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') + '</li>'; }).join('') + '</ul>'; }).join(''); }).join('') + (W.quiz ? '<h3>Quiz (AI-generated)</h3>' + W.quiz.map(function (qq, i) { return BEA.questionCard({ id: 'caw:' + w + ':' + i, type: 'mcq', q: qq.q, options: qq.options, answer: qq.answer, explain: qq.explain, label: 'AI-generated practice (unverified roundup)' }, { src: 'ca' }); }).join('') : ''); }); }); });
    var ex = document.getElementById('caExp'); if (ex) ex.onclick = function () { BEA.download('current-affairs-' + BEA.today() + '.json', JSON.stringify(S.ca, null, 1)); };
    var im = document.getElementById('caImp'); if (im) im.onchange = function () { var r = new FileReader(); r.onload = function () { try { var arr = JSON.parse(r.result); if (!Array.isArray(arr)) throw new Error('Expected a JSON array.'); var ok = arr.filter(function (x) { return x && x.date && x.source && x.title; }); ok.forEach(function (x) { x.id = x.id || BEA.uid(); S.ca.push(x); }); BEA.save(true); BEA.toast('Imported ' + ok.length + ' entries; rejected ' + (arr.length - ok.length) + '.'); } catch (e) { BEA.toast(e.message, 'warn'); } }; r.readAsText(im.files[0]); };
  }, { nav: 'ca', title: 'Current affairs' });
  function caCard(x) {
    var ch = x.chapter && BEA.cat.chapters[x.chapter];
    return '<article class="card" style="margin:12px 0"><div class="row" style="justify-content:space-between"><span class="pill">' + esc(x.category) + '</span><span class="small muted">' + BEA.fmtDate(x.date) + '</span></div><h3>' + esc(x.title) + '</h3>' +
      (x.background ? '<p><strong>Background:</strong> ' + esc(x.background) + '</p>' : '') + '<p>' + esc(x.explain) + '</p>' + (x.facts && x.facts.length ? '<ul>' + x.facts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' : '') +
      (x.relevance ? '<p class="small"><strong>Exam relevance:</strong> ' + esc(x.relevance) + '</p>' : '') + (ch ? '<p class="small">Static topic: <a href="#/learn/' + encodeURIComponent(ch.id) + '">' + esc(ch.title) + '</a></p>' : '') +
      (x.mcq ? BEA.questionCard({ id: 'ca:' + x.id, type: 'mcq', q: x.mcq.q, options: x.mcq.options, answer: x.mcq.answer, label: 'Your current-affairs MCQ' }, { src: 'ca' }) : '') + (x.mains ? '<p class="small"><strong>Mains:</strong> ' + esc(x.mains) + '</p>' : '') +
      '<p class="small muted">Source: ' + esc(x.source) + '</p></article>';
  }

  /* ================= Recruitment & eligibility ================= */
  BEA.route('/recruitment', function () {
    var X = BEA.data.exams, m = main();
    m.innerHTML = '<div class="page"><h1>Recruitment & eligibility tracker</h1><p class="lead">Facts are labelled <span class="st-documented">documented</span> (read from an official document), <span class="st-reported">reported</span> (exam-prep/news reports of an official notice), <span class="st-historical">historical</span> or <span class="st-unknown">unknown</span>. No 2027 date is guessed. Last research: ' + BEA.fmtDate(X.researched) + '.</p>' +
      X.list.map(function (e) {
        var mine = S.recruit[e.id] || {};
        return '<section class="card" style="margin:16px 0"><div class="card-h"><h2>' + pills([e.id]) + ' ' + esc(e.name) + '</h2></div><p class="small">' + esc(e.body) + ' — ' + esc(e.nature) + '</p><div class="tbl-scroll"><table class="data"><thead><tr><th>Item</th><th>Detail</th><th>Status</th></tr></thead><tbody>' + e.facts.map(function (f) { return '<tr><td><strong>' + esc(f[0]) + '</strong></td><td>' + esc(f[1]) + '</td><td class="st-' + f[2] + '">' + f[2] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
          '<p class="small">Official: ' + e.official.map(function (o) { return '<a href="' + esc(o[1]) + '" target="_blank" rel="noopener">' + esc(o[0]) + '</a>'; }).join(' · ') + '</p>' +
          '<div class="grid g2"><div><label class="f" for="rs-' + e.id + '">My application status</label><select id="rs-' + e.id + '" data-rs="' + e.id + '">' + ['Not yet notified', 'Notification out — reading', 'Applied', 'Admit card downloaded', 'Exam taken', 'Result awaited', 'Qualified', 'Not this cycle'].map(function (s) { return '<option' + (mine.status === s ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select></div><div><label class="f" for="rn-' + e.id + '">My notes (dates, application no.)</label><input id="rn-' + e.id + '" data-rn="' + e.id + '" type="text" style="width:100%" value="' + esc(mine.note || '') + '"></div></div></section>';
      }).join('') +
      '<section class="card"><h2>Timeline</h2><table class="data"><thead><tr><th>Exam</th><th>Event</th><th>Date</th><th>Certainty</th><th>Source</th></tr></thead><tbody>' + X.recruitment.map(function (r) { return '<tr><td>' + pills([r.exam]) + '</td><td>' + esc(r.event) + '</td><td>' + esc(r.date) + '</td><td class="st-' + r.certainty + '">' + r.certainty + '</td><td class="small">' + esc(r.src) + '</td></tr>'; }).join('') + '</tbody></table></section>' +
      '<section class="card" style="margin-top:16px"><h2>Your eligibility (B.Tech CSE, result in 2027)</h2><ul><li><strong>STET Paper II CS:</strong> B.Tech CSE is reported as an accepted qualification. Whether final-year students may apply depends on the next bulletin’s cut-off date — unknown.</li><li><strong>TRE 11–12 CS:</strong> needs STET Paper II CS qualified first, plus the degree requirement of the advertisement; B.Ed reported as not mandatory for CS.</li><li><strong>BPSC CCE:</strong> needs a graduation degree by the date in the advertisement; age limits by post and category. You can prepare now and apply to the first cycle whose cut-off falls after your result.</li></ul><p class="small muted">Re-check every point in the official notification before applying.</p></section></div>';
    BEA.$$('[data-rs]', m).forEach(function (s) { s.onchange = function () { var id = s.getAttribute('data-rs'); S.recruit[id] = S.recruit[id] || {}; S.recruit[id].status = s.value; BEA.save(); BEA.toast('Saved'); }; });
    BEA.$$('[data-rn]', m).forEach(function (s) { s.onchange = function () { var id = s.getAttribute('data-rn'); S.recruit[id] = S.recruit[id] || {}; S.recruit[id].note = s.value; BEA.save(); BEA.toast('Saved'); }; });
  }, { nav: 'recruit', title: 'Recruitment' });

  /* ================= Syllabus coverage matrix ================= */
  // Official (or reported) syllabus units for one exam, with coverage, gaps and links (content/index/official-syllabus.js)
  function officialUnits(exam) {
    BEA.load('content/index/official-syllabus.js').then(function () {
      var box = document.getElementById('offUnits'), OS = BEA.data['official-syllabus']; if (!box || !OS) return;
      var cat = BEA.cat, byCode = {}, topicCh = {};
      cat.academies.forEach(function (a) { a.subjects.forEach(function (sb) { if (sb.code) byCode[sb.code] = sb; byCode[sb.id.replace(/^S-/, '')] = sb; }); });
      Object.keys(cat.chapters).forEach(function (k) { (cat.chapters[k].topics || []).forEach(function (t) { if (t.id) topicCh[t.id] = k; }); });
      var resolve = function (id) { return cat.chapters[id] ? [id] : topicCh[id] ? [topicCh[id]] : byCode[id] ? byCode[id].chapters.map(function (c) { return c.id; }) : []; };
      var SRC = { documented: 'Read from an official document', reported: 'Reported by an exam-prep site (official PDF not read)', unknown: 'No official syllabus available' };
      var COV = { covered: ['Covered', 'ok'], partial: ['Partly covered', 'warn'], missing: ['Not covered yet', 'bad'] };
      var papers = OS.papers.filter(function (p) { return p.exam === exam; });
      var counts = { covered: 0, partial: 0, missing: 0 };
      papers.forEach(function (p) { p.units.forEach(function (u) { counts[u.coverage] = (counts[u.coverage] || 0) + 1; }); });
      box.innerHTML = '<h2>Official syllabus units</h2><p>' + counts.covered + ' covered · ' + counts.partial + ' partly covered · ' + counts.missing + ' not covered yet. Each unit lists the chapters here that teach it and the gaps that still have no lesson. Checked on ' + BEA.fmtDate(OS.researched) + '.</p>' +
        papers.map(function (p) {
          return '<div class="card" style="margin:12px 0"><h3 style="margin-top:0">' + esc(p.name) + '</h3><p class="small"><strong>' + esc(SRC[p.status] || p.status) + '.</strong> ' + esc(p.source || '').replace(/https:\/\/bpsc\.bihar\.gov\.in\/[^\s]+/g, function (url) { return '<a href="' + url + '" rel="noopener noreferrer" target="_blank">BPSC syllabus PDF</a>'; }) + '</p>' +
            '<div class="tbl-scroll"><table class="data"><thead><tr><th>Unit</th><th>Coverage</th><th>Chapters here</th><th>Gaps (no lesson yet)</th></tr></thead><tbody>' +
            p.units.map(function (u) {
              var seen = {}, chs = []; (u.maps || []).forEach(function (mm) { resolve(mm).forEach(function (id) { if (!seen[id] && cat.chapters[id]) { seen[id] = 1; chs.push(cat.chapters[id]); } }); });
              var cv = COV[u.coverage] || [u.coverage, ''];
              var links = chs.slice(0, 6).map(function (c) { return '<a href="#/learn/' + encodeURIComponent(c.id) + '">' + esc(c.title) + '</a>'; }).join('<br>') + (chs.length > 6 ? '<br><span class="small muted">and ' + (chs.length - 6) + ' more</span>' : '');
              return '<tr><td><strong>' + u.n + '. ' + esc(u.name) + '</strong><div class="small muted">' + esc(u.areas || '') + '</div></td><td><span class="verdict ' + cv[1] + '">' + cv[0] + '</span></td><td>' + (links || '<span class="muted">—</span>') + '</td><td>' + ((u.gaps || []).length ? '<ul class="small">' + u.gaps.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul>' : '<span class="muted">None</span>') + '</td></tr>';
            }).join('') + '</tbody></table></div></div>';
        }).join('');
    }).catch(function () { var box = document.getElementById('offUnits'); if (box) box.innerHTML = '<p class="small err">The official syllabus list could not be loaded. Reload the page to try again.</p>'; });
  }
  BEA.route('/syllabus', function (q) {
    var m = main(), exam = q.exam || 'STET';
    var chs = allChapters().filter(function (c) { return c.exams.indexOf(exam) >= 0; });
    var rows = [];
    chs.forEach(function (c) {
      var theory = c.kind === 'full' ? 'Full (benchmark)' : c.kind === 'imported' ? 'Full (imported)' : 'Quick notes';
      var ver = c.kind === 'quick' ? (BEA.cat.subjects[c.subject].examMarks || []).filter(function (e) { return e.id === exam; }).map(function (e) { return e.mark === '~' ? 'reported' : e.mark === '*' ? 'provisional' : 'named'; })[0] || 'reported' : (exam === 'CCE' ? 'BPSC syllabus areas (documented)' : 'reported');
      var st = BEA.chStatus(c);
      (c.kind === 'quick' || c.kind === 'full' ? c.topics : [{ title: c.title }]).forEach(function (t, i) {
        rows.push([exam, esc(c.subjectName), '<a href="#/learn/' + encodeURIComponent(c.id) + (c.kind === 'imported' ? '' : '?t=' + i) + '">' + esc(c.title) + '</a>', esc(t.title), theory, (t.types && /N/.test(t.types)) || c.numerical ? (c.kind === 'full' ? 'Methods + solved + practice' : 'Example + MCQs') : '—', c.kind === 'quick' ? '5 MCQs' : (c.practiceCount || (c.kind === 'full' ? '25+' : '—')), c.kind === 'imported' && c.pyqCount ? c.pyqCount + ' real BPSC PYQs' : (exam === 'CCE' ? 'via PYQ bank' : 'texts not available'), ver, st.label]);
      });
    });
    var full = rows.filter(function (r) { return /Full/.test(r[4]); }).length;
    m.innerHTML = '<div class="page"><h1>Syllabus coverage matrix</h1><p class="lead">Every syllabus line mapped to the lesson that teaches it. Nothing is silently omitted: topics with only quick notes are shown as such. Theory status, numericals, practice, PYQ availability, how the syllabus line was verified, and your own completion.</p>' +
      '<div class="tabs">' + ['STET', 'TRE', 'CCE'].map(function (e) { return '<a href="#/syllabus?exam=' + e + '" class="' + (e === exam ? 'on' : '') + '">' + BEA.EXAM_NAMES[e] + '</a>'; }).join('') + '</div>' +
      '<section id="offUnits" aria-live="polite"><p class="muted">Loading the official syllabus units…</p></section><h2>Every syllabus line in this platform</h2>' +
      '<p><strong>' + rows.length + '</strong> syllabus lines · <strong>' + full + '</strong> taught at full-chapter depth · <strong>' + (rows.length - full) + '</strong> quick notes only. <button class="btn sm quiet" id="csv">Download CSV</button></p>' +
      (exam !== 'CCE' ? '<div class="callout limit"><div class="co-h">About the STET/TRE syllabus lines</div><div class="co-b">The official STET/TRE PDFs were not read by this project; the earlier STET-TRE project also reports that it could not read them. The lines below are that project’s detailed outline, built from reports of the official syllabus and five real question papers. Check them against the next official bulletin/advertisement. "Reported" = named in reports of the official syllabus; "provisional" = commonly relevant but not confirmed.</div></div>' : '') +
      '<div class="tbl-scroll"><table class="data"><thead><tr><th>Exam</th><th>Subject</th><th>Chapter / lesson</th><th>Syllabus line</th><th>Theory</th><th>Numericals</th><th>Practice</th><th>PYQs</th><th>Verification</th><th>Your status</th></tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td class="small">' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></div>';
    officialUnits(exam);
    document.getElementById('csv').onclick = function () { BEA.download('coverage-' + exam + '.csv', rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/<[^>]+>/g, '').replace(/"/g, '""') + '"'; }).join(','); }).join('\n'), 'text/csv'); };
  }, { nav: 'syllabus', title: 'Syllabus coverage' });

  /* ================= Notes & bookmarks ================= */
  BEA.route('/notes', function () {
    var m = main(), bks = Object.keys(S.bookmarks).map(function (k) { return S.bookmarks[k]; }).sort(function (a, b) { return b.ts - a.ts; });
    var notes = []; Object.keys(S.notes).forEach(function (l) { (S.notes[l] || []).forEach(function (n) { notes.push({ l: l, n: n }); }); });
    var hls = []; Object.keys(S.highlights).forEach(function (l) { (S.highlights[l] || []).forEach(function (h) { hls.push({ l: l, h: h }); }); });
    var title = function (id) { var c = BEA.cat.chapters[id]; return c ? c.title : id; };
    m.innerHTML = '<div class="page narrow"><h1>Notes, bookmarks & highlights</h1><h2>Bookmarks (' + bks.length + ')</h2>' + (bks.length ? '<ul class="list">' + bks.map(function (b) { return '<li><a href="' + esc(b.href) + '">' + esc(b.title) + '</a><span class="small muted">' + BEA.fmtDate(new Date(b.ts).toISOString()) + '</span></li>'; }).join('') + '</ul>' : '<p class="empty">Use the ☆ button in any lesson to bookmark it.</p>') +
      '<h2>Personal notes (' + notes.length + ')</h2>' + (notes.length ? notes.map(function (x) { return '<div class="card" style="margin:8px 0"><div class="small muted"><a href="#/learn/' + encodeURIComponent(x.l) + '?view=notes">' + esc(title(x.l)) + '</a> · ' + BEA.fmtDate(new Date(x.n.ts).toISOString()) + '</div><p style="white-space:pre-wrap">' + esc(x.n.text) + '</p></div>'; }).join('') : '<p class="empty">Notes you write in a lesson ("My notes" tab) appear here.</p>') +
      '<h2>Highlights (' + hls.length + ')</h2>' + (hls.length ? '<ul>' + hls.map(function (x) { return '<li><mark>' + esc(x.h) + '</mark> — <a class="small" href="#/learn/' + encodeURIComponent(x.l) + '">' + esc(title(x.l)) + '</a></li>'; }).join('') + '</ul>' : '<p class="empty">Select text in a lesson and press "Highlight".</p>') + '</div>';
  }, { nav: 'notes', title: 'Notes' });

  /* ================= Search ================= */
  BEA.route('/search', function (q) {
    var term = (q.q || '').trim(), m = main();
    var low = term.toLowerCase();
    var html = '<div class="page narrow"><h1>Search</h1><form id="sf" class="row"><input id="sq" type="search" value="' + esc(term) + '" style="flex:1" aria-label="Search"><button class="btn">Search</button></form>';
    if (!term) { m.innerHTML = html + '<p class="empty">Type a word: a topic, an article number, a river, a protocol…</p></div>'; wireS(); return; }
    var hits = [];
    allChapters().forEach(function (c) {
      if ((c.title + ' ' + c.subjectName).toLowerCase().indexOf(low) >= 0) hits.push({ s: 3, h: '<a href="#/learn/' + encodeURIComponent(c.id) + '"><strong>' + esc(c.title) + '</strong></a> <span class="small muted">chapter · ' + esc(c.subjectName) + '</span>' });
      c.topics.forEach(function (t, i) { if (t.title.toLowerCase().indexOf(low) >= 0) hits.push({ s: 2, h: '<a href="#/learn/' + encodeURIComponent(c.id) + '?t=' + i + '">' + esc(t.title) + '</a> <span class="small muted">topic in ' + esc(c.title) + '</span>' }); });
    });
    BEA.LABS.forEach(function (l) { if ((l.name + ' ' + l.desc).toLowerCase().indexOf(low) >= 0) hits.push({ s: 2, h: '<a href="#/labs/' + l.id + '">' + esc(l.name) + '</a> <span class="small muted">virtual lab</span>' }); });
    m.innerHTML = html + '<h2>Chapters, topics & labs (' + hits.length + ')</h2>' + (hits.length ? '<ul class="list">' + hits.sort(function (a, b) { return b.s - a.s; }).slice(0, 60).map(function (x) { return '<li>' + x.h + '</li>'; }).join('') + '</ul>' : '<p class="empty">No titles match.</p>') +
      '<h2>Inside lesson text and PYQs</h2><div id="deep"><button class="btn quiet" id="deepBtn">Search the full text of all lessons and BPSC PYQs</button></div></div>';
    wireS();
    document.getElementById('deepBtn').onclick = function () {
      var box = document.getElementById('deep'); box.innerHTML = '<p class="muted">Loading all lessons (a few seconds)…</p>';
      var files = {}; allChapters().forEach(function (c) { files[c.kind === 'full' ? c.fullFile : c.file] = 1; if (c.plus) files[c.plus.file] = 1; });
      Promise.all([BEA.loadAll(Object.keys(files)), BEA.loadPyq()]).then(function () {
        var out = [];
        Object.keys(BEA.lessons).forEach(function (id) { var l = BEA.lessons[id]; (l.topics || []).forEach(function (t, i) { var txt = JSON.stringify(t.blocks).toLowerCase(), at = txt.indexOf(low); if (at >= 0) { var owner = allChapters().find(function (c) { return c.full === id && (!c.topicCount || (i >= c.firstTopic && i < c.firstTopic + c.topicCount)); });
          var chId = owner ? owner.id : id; out.push('<li><a href="#/learn/' + encodeURIComponent(chId) + '?t=' + i + '&find=' + encodeURIComponent(term) + '">' + esc(l.title + ' — ' + t.title) + '</a><div class="small muted">…' + esc(JSON.stringify(t.blocks).slice(Math.max(0, at - 60), at + 80).replace(/["{}\[\]]|\\n|"t":"\w+",|"text":/g, ' ')) + '…</div></li>'); } }); });
        Object.keys(LESSONS).forEach(function (id) { var o = LESSONS[id]; var txt = ((o.e || []).join(' ') + ' ' + (o.x || '')).toLowerCase(); if (txt.indexOf(low) >= 0) { var ch = id.split('.').slice(0, 2).join('.'); out.push('<li><a href="#/learn/' + ch + '?t=' + (+id.split('.')[2] - 1) + (BEA.cat.chapters[ch] && BEA.cat.chapters[ch].kind === 'full' ? '&quick=1' : '') + '">' + esc((BEA.cat.chapters[ch] || {}).title + ' — quick notes ' + id) + '</a></li>'); } });
        var pyq = (BEA.data['pyq-prelims'] || []).filter(function (p) { return (p.q + ' ' + p.options.join(' ')).toLowerCase().indexOf(low) >= 0; });
        box.innerHTML = '<h3>Lessons (' + out.length + ')</h3>' + (out.length ? '<ul class="list">' + out.slice(0, 80).join('') + '</ul>' : '<p class="empty">No lesson text matches.</p>') + '<h3>BPSC PYQs (' + pyq.length + ')</h3>' + (pyq.length ? '<ul class="list">' + pyq.slice(0, 40).map(function (p) { return '<li><span>' + esc(p.q.slice(0, 160)) + '</span><a class="small" href="#/pyq?id=' + encodeURIComponent(p.id) + '">' + esc(p.exam) + ' Q' + p.qno + '</a></li>'; }).join('') + '</ul>' : '<p class="empty">No PYQ matches.</p>');
      });
    };
    function wireS() { document.getElementById('sf').onsubmit = function (e) { e.preventDefault(); BEA.go('#/search?q=' + encodeURIComponent(document.getElementById('sq').value)); }; }
  }, { nav: '', title: 'Search' });

  /* ================= Settings ================= */
  BEA.route('/settings', function () {
    var m = main(), size = (localStorage.getItem('bea2027.v1') || '').length;
    m.innerHTML = '<div class="page narrow"><h1>Settings & backup</h1><form class="card" id="pf"><h2>Profile and plan</h2><label class="f" for="pn">Name</label><input id="pn" type="text" value="' + esc(S.profile.name) + '" style="width:100%"><label class="f" for="ps">Day 1 of the plan</label><input id="ps" type="date" value="' + esc(S.profile.start || BEA.today()) + '">' +
      '<label class="f" for="pp">Preparation path</label><select id="pp">' + Object.keys(BEA.PATHS).map(function (k) { return '<option value="' + k + '"' + (k === S.profile.path ? ' selected' : '') + '>' + BEA.PATHS[k].name + '</option>'; }).join('') + '</select>' +
      paceControl(S.profile.strict120) +
      '<label class="f" for="pt">Theme</label><select id="pt">' + [['auto', 'Follow system'], ['light', 'Light'], ['dark', 'Dark']].map(function (o) { return '<option value="' + o[0] + '"' + (S.settings.theme === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>' +
      '<label class="f" for="pf2">Reading font size (px)</label><input id="pf2" type="number" min="14" max="24" value="' + S.settings.font + '">' +
      '<label class="f" for="pr">Revision intervals (days, comma separated)</label><input id="pr" type="text" value="' + S.settings.srsSteps.join(', ') + '">' +
      '<div style="margin-top:14px"><button class="btn">Save settings</button></div></form>' +
      '<div class="card" style="margin-top:16px"><h2>Backup and restore</h2><p>Your progress is saved automatically in this browser (' + Math.round(size / 1024) + ' KB used). Browsers can clear storage, so download a backup every week and keep it on the D drive or a pen drive.</p><div class="row"><button class="btn" id="bk">Download backup</button><label class="btn quiet" for="rs">Restore from backup…</label><input type="file" id="rs" accept=".json" hidden></div>' +
      '<p class="small muted">Restoring replaces all current progress with the backup.</p><h3>Reset</h3><button class="btn warn" id="rst">Erase all progress</button></div>' +
      '<div class="card" style="margin-top:16px"><h2>Offline use</h2><p>The whole platform — lessons, labs, tests, PYQs — is stored in this folder and needs no internet. Start it with <code>START.bat</code> (local server, recommended) or open <code>index.html</code> directly. Only links to official websites need internet.</p></div>' +
      '<div class="card" style="margin-top:16px"><h2>Where content comes from</h2><ul class="small"><li><strong>Full chapters (benchmark):</strong> written for this platform; selected worked examples checked by automated tests.</li><li><strong>Full chapters (imported):</strong> 86 lessons from the earlier BPSC-Saral project, with source page references.</li><li><strong>Quick notes:</strong> Short topic lessons from the earlier STET-TRE roadmap project — not yet at full-chapter depth.</li><li><strong>PYQs:</strong> 1,771 real BPSC CCE Prelims questions (answers only from official keys) and 884 Mains questions. The PYQ bank links to STET and TRE paper copies and includes a TRE 3.0 Computer Science answer checker.</li><li><strong>Practice questions:</strong> AI-generated, always labelled.</li></ul></div></div>';
    document.getElementById('pf').onsubmit = function (e) {
      e.preventDefault();
      var steps = document.getElementById('pr').value.split(/[\s,]+/).map(Number).filter(function (x) { return x > 0; });
      if (!steps.length || steps.some(function (x, i) { return i && x <= steps[i - 1]; })) { BEA.toast('Revision intervals must be increasing numbers.', 'warn'); return; }
      S.profile.strict120 = document.getElementById('strict120').checked; S.profile.name = document.getElementById('pn').value.trim() || S.profile.name; S.profile.start = document.getElementById('ps').value || S.profile.start; S.profile.path = document.getElementById('pp').value;
      S.settings.theme = document.getElementById('pt').value; S.settings.font = Math.min(24, Math.max(14, +document.getElementById('pf2').value || 18)); S.settings.srsSteps = steps;
      BEA.save(true); BEA.applyTheme(); BEA.updateChrome(); BEA.toast('Settings saved. The plan was rebuilt for your path.');
    };
    document.getElementById('bk').onclick = function () { BEA.download('bihar-exam-academy-backup-' + BEA.today() + '.json', BEA.exportState()); };
    document.getElementById('rs').onchange = function (e) { var f = e.target.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { if (!confirm('Replace ALL current progress with this backup?')) return; try { BEA.importState(r.result); } catch (err) { BEA.toast(err.message, 'warn'); } }; r.readAsText(f); };
    document.getElementById('rst').onclick = function () { if (confirm('Erase all progress, notes, tests and settings on this device? This cannot be undone unless you have a backup.') && confirm('Are you sure? Download a backup first if unsure.')) BEA.resetState(); };
  }, { nav: 'settings', title: 'Settings' });
})();
