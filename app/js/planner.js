/* 150-day planner: builds a realistic day-by-day plan from the unified catalogue, so every task links to real content.
   Budgets (minutes/day, total 120) adapt to the chosen path. Phases follow the 5-month plan in MASTER_PROJECT_REQUIREMENTS.md. */
(function () {
  'use strict';
  var BEA = window.BEA;
  BEA.PLAN_DAYS = 150;
  BEA.PHASES = [
    { from: 1, to: 30, name: 'Month 1 — Foundation', goal: 'CS fundamentals, number systems, Python basics, essential maths; NCERT-level GS; Bihar introduction; first assessments.' },
    { from: 31, to: 60, name: 'Month 2 — Core concepts', goal: 'Major CS subjects (DBMS, networks, OS); polity, history, geography; Bihar Special; numerical methods.' },
    { from: 61, to: 90, name: 'Month 3 — Exam-level preparation', goal: 'Remaining priority syllabus, advanced numericals, economy, science, teaching aptitude, language, topic-wise PYQs.' },
    { from: 91, to: 120, name: 'Month 4 — Practice & consolidation', goal: 'Sectional tests, previous-year papers, weak-topic work, cumulative revision, Mains answer writing.' },
    { from: 121, to: 150, name: 'Month 5 — Intensive revision', goal: 'Full-length mocks, formula and fact revision, mistake revision, final readiness checks.' }
  ];
  // Minutes per day by stream. "gs2" = teaching aptitude / language / maths slot.
  var BUDGET = {
    combined: { cs: 55, gs: 40, ca: 10, rev: 15 },
    stet: { cs: 70, ped: 20, gs: 5, math: 5, ca: 5, rev: 15 },
    tre: { cs: 60, gs: 30, lang: 5, ca: 10, rev: 15 },
    cce: { gs: 75, math: 15, ca: 15, rev: 15 }
  };
  var CS_ORDER = ['FUN', 'DL', 'PY', 'DB', 'CN', 'COA', 'C', 'OOP', 'DS', 'ALG', 'OS', 'SEC', 'WEB', 'SE', 'EMG', 'DM', 'TOC', 'CD'];
  var GS_ORDER = ['S-exam', 'S-bihar', 'S-polity', 'S-history-modern', 'S-geography', 'S-economy', 'S-history-ancient', 'S-history-medieval', 'S-science', 'S-culture', 'L-GS'];
  var LOW_PRIORITY_CS = { DM: 1, TOC: 1, CD: 1 }; // provisional for STET/TRE per syllabus marks

  function unitsForSchedule(subjectIds, cat, opts, legacy) {
    var out = [];
    subjectIds.forEach(function (sid) {
      var sub = cat.subjects[sid]; if (!sub) return;
      sub.chapters.forEach(function (ch) {
        var pr = ch.importance === 'L' || LOW_PRIORITY_CS[sub.code] ? 'adv' : (ch.importance === 'M' ? 'rec' : 'mand');
        if (opts && opts.priority) pr = opts.priority(ch, pr);
        var n = ch.topics.length || 1, per = Math.max(15, Math.round((ch.est || n * 25) / n));
        if (ch.kind === 'full') { // full chapter: one task per lesson topic of the full lesson
          var f = (BEA.data['new-chapters'] || []).filter(function (x) { return x.id === ch.full; })[0];
          var info = !legacy && (BEA.data['lesson-map'] || {})[ch.full];
          var mapped = info || (f && f.starts);
          var offset = mapped ? ch.firstTopic || 0 : 0;
          var cnt = (mapped && ch.topicCount) || (info && info.titles.length) || (ch.full === 'cs-dbms-normalization' ? 18 : (f && f.topics ? f.topics.length : n));
          per = Math.min(30, Math.max(15, Math.round((legacy && f && !f.starts ? f.est : ch.est) / cnt)));
          for (var k = 0; k < cnt; k++) out.push({ ch: ch, topic: offset + k, title: ch.fullTitle || ch.title, sub: info ? info.titles[offset + k] : 'Part ' + (k + 1) + ' of ' + cnt, min: per, pr: pr });
        } else ch.topics.forEach(function (t, j) {
          // long topics are split into parts of at most 30 minutes so every day stays near its budget
          var parts = Math.ceil(per / 30);
          for (var k = 1; k <= parts; k++) out.push({ ch: ch, topic: j, title: ch.title, sub: t.title + (parts > 1 ? ' (part ' + k + ' of ' + parts + ')' : ''), min: Math.round(per / parts), pr: pr });
        });
      });
    });
    return out;
  }

  BEA.buildPlan = function (profile) {
    var cat = BEA.cat, path = profile.path || 'combined', B = BUDGET[path];
    var strict = !!profile.strict120;
    function units(ids, catalogue, opts) { return unitsForSchedule(ids, catalogue, opts, profile.oldSchedule); }
    var streams = {};
    var csSubs = CS_ORDER.map(function (c) { return 'L-' + c; });
    if (B.cs) streams.cs = units(csSubs, cat);
    var gsSubs = GS_ORDER.slice();
    if (path === 'stet') gsSubs = ['L-GS', 'S-bihar'];
    if (B.gs) streams.gs = units(gsSubs, cat, { priority: function (ch, pr) {
      if (path === 'tre' || path === 'stet') return ch.kind === 'quick' ? 'mand' : (ch.subject === 'S-bihar' || ch.subject === 'S-polity' ? 'rec' : 'adv');
      if (ch.subject === 'L-GS') return 'adv';
      // Combined path shares 120 min/day between three exams, so only the CCE core that also serves TRE GS is mandatory
      var core = ['S-exam', 'S-bihar', 'S-polity', 'S-history-modern'];
      if (path === 'combined') return core.indexOf(ch.subject) >= 0 ? 'mand' : 'rec';
      return core.indexOf(ch.subject) >= 0 || ch.subject === 'S-geography' || ch.subject === 'S-economy' ? 'mand' : 'rec';
    } });
    if (B.ped) streams.ped = units(['L-PED'], cat);
    if (B.lang) streams.lang = units(['L-LANG'], cat);
    if (B.math) streams.math = units(path === 'cce' ? ['S-gma'] : ['L-QA', 'L-RE'], cat);
    // Combined path: weave teaching aptitude, language, maths and Mains-writing into the GS slot from Month 3
    if (path === 'combined') { streams.ped = units(['L-PED'], cat); streams.lang = units(['L-LANG'], cat); streams.math = units(['S-gma', 'L-QA', 'L-RE'], cat); }
    Object.keys(streams).forEach(function (k) { streams[k].sort(function (a, b) { return ({ mand: 0, rec: 1, adv: 2 }[a.pr]) - ({ mand: 0, rec: 1, adv: 2 }[b.pr]); }); });
    // stable sort keeps curriculum order inside each priority band

    var days = [], start = profile.start || BEA.today();
    // Each stream earns its daily budget as "credit"; a topic is scheduled only when enough credit has built up.
    // So a 5-min/day stream gets one 25-min topic every ~5 days instead of overflowing every day.
    var credit = {}, learnLeft = 0; // learnLeft = learning minutes still free today (daily cap)
    var take = function (stream, budget, day, list, label) {
      var q = streams[stream]; if (!q) return 0;
      credit[stream] = (credit[stream] || 0) + budget;
      var used = 0;
      while (q.length && credit[stream] >= q[0].min - 5 && learnLeft >= q[0].min) {
        var u = q[0];
        q.shift(); used += u.min; credit[stream] -= u.min; learnLeft -= u.min;
        list.push({ kind: 'learn', stream: label || stream, chapter: u.ch.id, topic: u.topic, title: u.title, sub: u.sub, min: u.min, pr: u.pr,
          href: '#/learn/' + encodeURIComponent(u.ch.id) + '?t=' + u.topic, objective: 'Study "' + u.sub + '", attempt its practice questions and mark it read.' });
      }
      return used;
    };
    for (var d = 1; d <= BEA.PLAN_DAYS; d++) {
      var tasks = [], phase = BEA.PHASES.filter(function (p) { return d >= p.from && d <= p.to; })[0];
      var weekly = d % 7 === 0;
      var month = Math.ceil(d / 30);
      tasks.push({ kind: 'ca', title: 'Current affairs', sub: d % 7 === 6 ? 'Weekly revision of current affairs' : 'Read today’s entries (Bihar first) and add verified items', min: B.ca, pr: 'mand', href: '#/current-affairs' });
      if (weekly && month <= 4) {
        tasks.push({ kind: 'test', title: 'Weekly test', sub: 'Mixed test on everything you studied in the last 7 days (30 questions)', min: 45, pr: 'mand', href: '#/tests/new?kind=week&day=' + d });
        tasks.push({ kind: 'revise', title: 'Weekly revision', sub: 'Clear the revision queue; re-read short notes of this week’s chapters; review wrong answers', min: 120 - 45 - B.ca, pr: 'mand', href: '#/revision' });
      } else if (month <= 3 || (month === 4)) {
        // Month 4 adds a 30–40 min practice task every day, so learning shrinks to keep the day at ~120 min
        var factor = month === 4 ? Math.max(0.3, (120 - B.ca - B.rev - 40) / (120 - B.ca - B.rev)) : 1;
        learnLeft = (120 - B.ca - B.rev - (month === 4 ? 40 : 0)) + (strict ? 0 : 8);
        if (B.cs) take('cs', Math.round(B.cs * factor), d, tasks, 'cs');
        var gsMin = (B.gs || 0) * factor;
        if (path === 'combined') {
          // The GS slot is shared: maths from Month 1; teaching aptitude and language from Month 3
          var share = month >= 3 ? { ped: 7, lang: 4, math: 6 } : { math: 3 };
          Object.keys(share).forEach(function (k) { var m = share[k] * factor; if (streams[k].length) { take(k, m, d, tasks, k); gsMin -= m; } });
        }
        if (gsMin > 0) take('gs', gsMin, d, tasks, 'gs');
        if (B.ped) take('ped', B.ped * factor, d, tasks, 'ped');
        if (B.lang) take('lang', B.lang * factor, d, tasks, 'lang');
        if (B.math && path !== 'combined') take('math', B.math * factor, d, tasks, 'math');
        // A stream that has run out of content gives its minutes to the rest of the syllabus (main subject first)
        ['cs', 'gs', 'math', 'ped', 'lang'].forEach(function (k) {
          var q = streams[k];
          while (q && q.length && learnLeft - (strict ? 0 : 8) >= q[0].min) take(k, q[0].min, d, tasks, k);
        });
        if (month === 4) {
          if (d % 3 === 0) tasks.push({ kind: 'test', title: 'Sectional test', sub: 'Subject test on your weakest subject (see Analytics)', min: 40, pr: 'mand', href: '#/tests/new?kind=sectional' });
          else if ((path === 'cce' || path === 'combined') && (d % 7 === 2 || d % 7 === 5)) tasks.push({ kind: 'mains', title: 'Mains answer writing', sub: 'Write two answers (≈ 25 min) and self-check with the rubric', min: 30, pr: 'rec', href: '#/mains' });
          else tasks.push({ kind: 'pyq', title: 'Previous-year questions', sub: path === 'stet' || path === 'tre' ? 'Topic-wise practice from the question bank on chapters done this week' : 'Topic-wise BPSC Prelims PYQs for chapters done this week', min: 30, pr: 'rec', href: path === 'stet' || path === 'tre' ? '#/practice' : '#/pyq' });
        }
        tasks.push({ kind: 'revise', title: 'Spaced revision', sub: 'Due flashcards, wrong questions and chapters (1-3-7-14-30 day schedule)', min: B.rev, pr: 'mand', href: '#/revision' });
      } else { // Month 5: revision and mocks
        var mockFor = path === 'combined' ? ['STET', 'TRE', 'CCE'][Math.floor(d / 3) % 3] : ({ stet: 'STET', tre: 'TRE', cce: 'CCE' }[path]);
        // A full mock takes the real exam time (2 h CCE, 2 h 30 min STET/TRE); current affairs is skipped that day
        if (d % 3 === 0 && strict && mockFor !== 'CCE') {
          tasks = [{ kind: 'test', title: mockFor + ' practice mock', sub: '120 questions in two hours. Full mocks are available in Tests.', min: 120, pr: 'mand', href: '#/tests/new?kind=short&exam=' + mockFor }];
        } else if (d % 3 === 0) { tasks.length = 0; tasks.push({ kind: 'test', title: 'Full-length mock: ' + mockFor, sub: 'Exam pattern, timed (real exam length); analyse every wrong answer the next day', min: mockFor === 'CCE' ? 120 : 150, pr: 'mand', href: '#/tests/new?kind=full&exam=' + mockFor }); }
        else if (d % 3 === 1) tasks.push({ kind: 'revise', title: 'Mock analysis + mistake revision', sub: 'Re-learn every topic you got wrong in the last mock; add flashcards', min: 60, pr: 'mand', href: '#/analytics' }, { kind: 'revise', title: 'Formula & fact revision', sub: 'Formula sheets and summary pages of high-weight chapters', min: 45, pr: 'mand', href: '#/revision?mode=formulas' });
        else tasks.push({ kind: 'test', title: 'Sectional test + weak topics', sub: 'Test on one weak subject, then re-read its summary', min: 60, pr: 'mand', href: '#/tests/new?kind=sectional' }, { kind: 'revise', title: 'Revision queue', sub: 'All due revision items', min: 45, pr: 'mand', href: '#/revision' });
      }
      tasks.forEach(function (t, i) { t.id = 'd' + d + '-' + i; });
      days.push({ day: d, date: BEA.addDays(start, d - 1), phase: phase, tasks: tasks, total: tasks.reduce(function (a, t) { return a + t.min; }, 0) });
    }
    // Month-5 days get any leftover MANDATORY learning so nothing essential is dropped silently
    var left = []; Object.keys(streams).forEach(function (k) { streams[k].forEach(function (u) { left.push(u); }); });
    var mandLeft = left.filter(function (u) { return u.pr === 'mand'; });
    var di = 120;
    mandLeft.forEach(function (u) {
      while (di < 150 && days[di].total + u.min > (strict ? 120 : 135)) di++;
      if (di >= 150) return;
      days[di].tasks.push({ id: 'd' + (di + 1) + '-x' + days[di].tasks.length, kind: 'learn', stream: 'catch', chapter: u.ch.id, topic: u.topic, title: u.title, sub: u.sub, min: u.min, pr: 'mand', href: '#/learn/' + encodeURIComponent(u.ch.id) + '?t=' + u.topic, objective: 'Finish this mandatory topic.' });
      days[di].total += u.min; u.placed = true;
    });
    var unscheduled = left.filter(function (u) { return !u.placed; });
    // Capacity report shown in the planner: where the 300 hours go and what does not fit
    var cap = { scheduled: {}, unscheduled: { mand: 0, rec: 0, adv: 0 }, total: 0 };
    days.forEach(function (d) { d.tasks.forEach(function (t) { var k = t.kind === 'learn' ? 'learn:' + (t.stream === 'catch' ? 'catch-up' : t.stream) : t.kind; cap.scheduled[k] = (cap.scheduled[k] || 0) + t.min; cap.total += t.min; }); });
    unscheduled.forEach(function (u) { cap.unscheduled[u.pr] += u.min; });
    return { days: days, path: path, start: start, budget: B, unscheduled: unscheduled, capacity: cap };
  };

  BEA.planDay = function () {
    var s = BEA.state.profile.start; if (!s) return null;
    return BEA.daysBetween(s, BEA.today()) + 1;
  };
  // Old checklist entries used day and slot. Move only matching topics to the new schedule.
  function migrateChecklist(p, plan) {
    var done = BEA.state.plan.done, prefix = p.path + (p.strict120 ? ':120:' : ':');
    if (!Object.keys(done).some(function (key) { return key.indexOf(prefix+'d') === 0; })) return;
    var old = BEA.buildPlan(Object.assign({}, p, {oldSchedule:true}));
    var completed = new Map();
    old.days.forEach(function (day) { day.tasks.forEach(function (t) {
      var key = prefix + t.id;
      if (!done[key]) return;
      if (t.kind === 'learn') completed.set(t.href+'|'+t.sub, done[key]);
      else completed.set(day.day+'|'+t.href, done[key]);
      done['archive:'+key] = done[key];
      delete done[key];
    }); });
    plan.days.forEach(function (day) { day.tasks.forEach(function (t) {
      var oldLabel = t.sub, c = BEA.cat.chapters[t.chapter];
      if (c && c.kind === 'full') {
        var f = BEA.data['new-chapters'].find(function (x) { return x.id === c.full; });
        var n = f.starts ? c.topicCount : c.full === 'cs-dbms-normalization' ? 18 : f.topics ? f.topics.length : c.topics.length || 1;
        oldLabel = 'Part ' + (t.topic + 1 - (f.starts ? c.firstTopic : 0)) + ' of ' + n;
      }
      var stamp = completed.get(t.kind === 'learn' ? t.href+'|'+oldLabel : day.day+'|'+t.href);
      if (stamp) done[taskKey(t)] = stamp;
    }); });
    BEA.save();
  }
  BEA.plan = function () {
    var p = BEA.state.profile, key = p.path + (p.strict120 ? '-120' : '') + '|' + (p.start || '');
    if (!BEA._plan || BEA._planKey !== key) { BEA._plan = BEA.buildPlan(p); BEA._planKey = key; migrateChecklist(p, BEA._plan); }
    return BEA._plan;
  };
  // The two schedules may assign different topics to the same day and slot.
  function taskKey(t) {
    var p = BEA.state.profile;
    return 'mapped:' + p.path + (p.strict120 ? ':120:' : ':') + t.id;
  }
  BEA.taskDone = function (t) { return !!BEA.state.plan.done[taskKey(t)]; };
  BEA.setTaskDone = function (t, v) { var k = taskKey(t); if (v) BEA.state.plan.done[k] = Date.now(); else delete BEA.state.plan.done[k]; BEA.save(); };
  BEA.extensionDays = function (plan) {
    var days = [], rank = {mand:0,rec:1,adv:2}, batch;
    plan.unscheduled.slice().sort(function(a,b){return rank[a.pr]-rank[b.pr];}).forEach(function(u){
      if (!batch || batch.total + u.min > 120 || batch.priority !== u.pr) {
        batch = { priority:u.pr, total:15, tasks:[] };
        days.push(batch);
      }
      batch.total += u.min;
      batch.tasks.push({id:'extra:'+u.ch.id+':'+u.topic+':'+u.sub, title:u.title, sub:u.sub,
        min:u.min, href:'#/learn/'+encodeURIComponent(u.ch.id)+'?t='+u.topic});
    });
    return days;
  };
  BEA.backlog = function () {
    var cur = BEA.planDay(); if (!cur) return [];
    var out = [];
    BEA.plan().days.forEach(function (d) { if (d.day < cur) d.tasks.forEach(function (t) { if (!BEA.taskDone(t) && t.kind === 'learn') out.push({ day: d.day, task: t }); }); });
    return out;
  };
})();
