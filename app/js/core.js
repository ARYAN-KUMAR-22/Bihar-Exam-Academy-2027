/* Bihar Exam Academy 2027 — core: registry, lazy loader, persistent store, router, helpers.
   Plain browser JavaScript (no build step) so the app runs from file:// or the bundled PowerShell server. */
(function () {
  'use strict';
  var BEA = window.BEA = window.BEA || {};
  BEA.version = '1.0.0';

  /* ---------- Registry: content files call BEA.reg.* when they load ---------- */
  var lessons = {}, data = {}, extensions = {};
  BEA.reg = {
    lesson: function (l) { lessons[l.id] = l; if (extensions[l.id]) applyExt(l); },
    data: function (k, v) { data[k] = v; },
    extend: function (id, ext) { extensions[id] = ext; if (lessons[id]) applyExt(lessons[id]); }
  };
  function applyExt(l) {
    var e = extensions[l.id]; if (!e || l._extended) return;
    l._extended = true;
    if (e.topics) l.topics = l.topics.concat(e.topics);
    if (e.practice) l.practice = (l.practice || []).concat(e.practice);
    if (e.flashcards) l.flashcards = (l.flashcards || []).concat(e.flashcards);
    if (e.mains) l.mainsPractice = (l.mainsPractice || []).concat(e.mains);
    if (e.note) l.extNote = e.note;
    if (e.sources) l.sources = (l.sources || []).concat(e.sources);
    // An extension may add a "before you start" line and outcomes when the imported lesson has none.
    if (e.prereq || e.outcomes) {
      l.intro = Object.assign({}, l.intro || {});
      if (e.prereq && !l.intro.prereq) l.intro.prereq = [].concat(e.prereq); // always a list (rendered with .map)
      if (e.outcomes) l.intro.outcomes = (l.intro.outcomes || []).concat(e.outcomes);
    }
    if (e.pyqIds) { l.exam = Object.assign({}, l.exam || {}); l.exam.pyqIds = (l.exam.pyqIds || []).concat(e.pyqIds.filter(function (id) { return (l.exam.pyqIds || []).indexOf(id) < 0; })); }
    if (e.summaryPoints) l.summary = Object.assign({}, l.summary || {}, { points: ((l.summary && l.summary.points) || []).concat(e.summaryPoints) });
  }
  BEA.lessons = lessons; BEA.data = data;

  /* ---------- Lazy loader (classic <script> tags work on file:// too) ---------- */
  var loading = {};
  BEA.load = function (src) {
    if (loading[src]) return loading[src];
    // Retries twice: when the site is served online, one file in a burst of ~100 parallel requests can fail transiently.
    loading[src] = new Promise(function (res, rej) {
      var tries = 0;
      (function attempt() {
        var s = document.createElement('script');
        var url = window.academyRelease ? src + (src.indexOf('?') < 0 ? '?' : '&') + 'v=' + window.academyRelease : src;
        s.src = tries ? url + (url.indexOf('?') < 0 ? '?' : '&') + 'retry=' + tries : url; s.async = true;
        s.onload = function () { res(); };
        s.onerror = function () {
          s.parentNode && s.parentNode.removeChild(s);
          if (++tries <= 2) return setTimeout(attempt, 400 * tries * tries);
          delete loading[src]; rej(new Error('Could not load ' + src));
        };
        document.head.appendChild(s);
      })();
    });
    return loading[src];
  };
  BEA.loadAll = function (srcs) { return Promise.all(srcs.map(BEA.load)); };

  /* ---------- Dates ---------- */
  BEA.today = function () { return BEA.isoDate(new Date()); };
  BEA.isoDate = function (d) {
    var z = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate());
  };
  BEA.parseDate = function (s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
  BEA.addDays = function (s, n) { var d = BEA.parseDate(s); d.setDate(d.getDate() + n); return BEA.isoDate(d); };
  BEA.daysBetween = function (a, b) { return Math.round((BEA.parseDate(b) - BEA.parseDate(a)) / 86400000); };
  BEA.fmtDate = function (s) {
    if (!s) return '—';
    var d = BEA.parseDate(s.slice(0, 10));
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };
  BEA.fmtMin = function (sec) {
    var m = Math.round((sec || 0) / 60);
    return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + (m % 60) + ' min';
  };

  /* ---------- Persistent store (localStorage, versioned, autosaved) ---------- */
  var KEY = 'bea2027.v1';
  function blank() {
    return {
      v: 1, created: new Date().toISOString(),
      profile: { name: '', start: null, path: 'combined', dailyMin: 120 },
      progress: {},      // lessonId -> {opened, read:{topicId:1}, completed, sec}
      attempts: [],      // {qid, ok, ts, src, lesson, subject, exam, sec, d}
      srs: {},           // itemId -> {kind, ref, due, step, last, lapses}
      tests: [],         // finished test records
      activeTest: null,  // a test in progress (resume after closing)
      bookmarks: {},     // key -> {title, href, ts}
      notes: {},         // lessonId -> [{id, topic, text, ts}]
      highlights: {},    // lessonId -> [text]
      plan: { done: {}, catchUp: {} },
      study: {},         // yyyy-mm-dd -> seconds
      mains: {},         // questionId -> {text, ts, rubric:{}}
      ca: [],            // user-added verified current-affairs items
      recruit: {},       // examId -> {status, note}
      settings: { theme: 'auto', font: 18, srsSteps: [1, 3, 7, 14, 30], level: 'all' }
    };
  }
  var state;
  try { state = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { state = null; }
  if (!state || state.v !== 1) state = blank();
  // Fill keys added in later versions
  var b = blank(); Object.keys(b).forEach(function (k) { if (state[k] === undefined) state[k] = b[k]; });
  Object.keys(b.settings).forEach(function (k) { if (state.settings[k] === undefined) state.settings[k] = b.settings[k]; });
  BEA.state = state;

  var saveTimer = null, listeners = [], stopped = false;
  function stopSaving() {
    stopped = true;
    clearTimeout(saveTimer);
  }
  // A stale tab must not undo a restore or reset from a different tab.
  window.addEventListener('storage', function (e) {
    if (!stopped && e.storageArea === localStorage && (e.key === KEY || e.key === null)) {
      stopSaving();
      var notice = document.createElement('dialog');
      notice.className = 'card';
      notice.innerHTML = '<h2>Progress changed in another tab</h2><p>Saving is paused here. Reload to use the latest progress.</p><div class="row"><button class="btn">Reload</button><button class="btn quiet">Back up this tab first</button></div>';
      document.body.appendChild(notice);
      notice.querySelector('.btn').onclick = function () { location.reload(); };
      notice.querySelector('.quiet').onclick = function () { BEA.download('previous-tab.json', BEA.exportState()); };
      notice.oncancel = function (event) { event.preventDefault(); };
      notice.showModal();
    }
  });
  BEA.save = function (now) {
    if (stopped) return;
    clearTimeout(saveTimer);
    var doIt = function () {
      try { localStorage.setItem(KEY, JSON.stringify(state)); BEA.lastSaved = Date.now(); }
      catch (e) { BEA.toast('Could not save progress: browser storage is full or blocked. Download a backup in Settings.', 'warn'); }
      listeners.forEach(function (f) { f(); });
    };
    if (now) doIt(); else saveTimer = setTimeout(doIt, 250);
  };
  BEA.onSave = function (f) { listeners.push(f); };
  window.addEventListener('beforeunload', function () { BEA.save(true); });
  BEA.exportState = function () { return JSON.stringify({ app: 'Bihar Exam Academy 2027', exported: new Date().toISOString(), state: state }, null, 1); };
  BEA.importState = function (text) {
    var o = JSON.parse(text); var s = o && (o.state || o);
    function record(x) { return x && typeof x === 'object' && !Array.isArray(x); }
    var defaults = blank();
    if (!record(s) || !record(s.progress) || !record(s.profile) ||
        ['combined', 'stet', 'tre', 'cce'].indexOf(s.profile.path) < 0 ||
        (s.profile.start && !/^\d{4}-\d{2}-\d{2}$/.test(s.profile.start)) ||
        (s.plan !== undefined && !record(s.plan && s.plan.done)) ||
        (s.settings && s.settings.srsSteps !== undefined && !Array.isArray(s.settings.srsSteps)) ||
        Object.keys(defaults).some(function (k) {
          if (s[k] === undefined) return false;
          if (Array.isArray(defaults[k])) return !Array.isArray(s[k]);
          return record(defaults[k]) && !record(s[k]);
        })) throw new Error('Invalid or incomplete backup. Your progress is unchanged.');
    if (!s || s.v !== 1 || !s.progress) throw new Error('This file is not a Bihar Exam Academy backup.');
    localStorage.setItem(KEY, JSON.stringify(s)); stopSaving(); location.reload();
  };
  BEA.resetState = function () { localStorage.removeItem(KEY); stopSaving(); location.reload(); };

  /* ---------- HTML helpers ---------- */
  BEA.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  };
  // Light inline markup used in content: **bold**, *italic*, `code`, x_{sub}, x^{sup}. Escapes everything else.
  BEA.md = function (s) {
    var t = BEA.esc(s);
    t = t.replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<em>$2</em>')
      .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>')
      .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
      .replace(/\n/g, '<br>');
    return t;
  };
  // Trusted HTML from this project's own content files (formulas, SVG). Never used for user input.
  BEA.trusted = function (s) { return String(s || ''); };
  BEA.$ = function (sel, root) { return (root || document).querySelector(sel); };
  BEA.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  BEA.uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); };
  BEA.pct = function (a, b) { return b ? Math.round(100 * a / b) : 0; };
  BEA.shuffle = function (arr, seed) {
    var a = arr.slice(), r = seed || Math.random() * 1e9;
    var rnd = function () { r = (r * 9301 + 49297) % 233280; return r / 233280; };
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  BEA.download = function (name, text, type) {
    var blob = new Blob([text], { type: type || 'application/json' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };
  BEA.toast = function (msg, kind) {
    var t = document.createElement('div'); t.className = 'toast ' + (kind || ''); t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t); setTimeout(function () { t.classList.add('out'); }, 2600); setTimeout(function () { t.remove(); }, 3100);
  };

  /* ---------- Study-time tracker: counts only while the tab is visible and the user was active in the last 2 min ---------- */
  var lastActive = Date.now();
  ['mousemove', 'keydown', 'scroll', 'touchstart', 'click'].forEach(function (ev) {
    window.addEventListener(ev, function () { lastActive = Date.now(); }, { passive: true });
  });
  setInterval(function () {
    if (document.visibilityState !== 'visible' || Date.now() - lastActive > 120000) return;
    var d = BEA.today(); state.study[d] = (state.study[d] || 0) + 15;
    var cur = BEA.currentLessonId;
    if (cur) { var p = BEA.prog(cur); p.sec = (p.sec || 0) + 15; }
    BEA.save();
  }, 15000);

  /* ---------- Progress, attempts, mastery ---------- */
  BEA.prog = function (id) { return state.progress[id] || (state.progress[id] = { read: {} }); };
  BEA.recordAttempt = function (q, ok, extra) {
    var a = { qid: q.id, ok: !!ok, ts: Date.now(), d: BEA.today() };
    if (extra) Object.keys(extra).forEach(function (k) { a[k] = extra[k]; });
    if (q.lesson) a.lesson = q.lesson; if (q.subject) a.subject = q.subject;
    if (q.numerical) a.num = 1;
    state.attempts.push(a);
    if (state.attempts.length > 20000) state.attempts = state.attempts.slice(-20000);
    if (!ok) BEA.srsAdd('q:' + q.id, 'question', { qid: q.id, lesson: q.lesson });
    BEA.save();
  };
  BEA.latestAttempts = function (filter) {
    var m = {};
    state.attempts.forEach(function (a) { if (!filter || filter(a)) m[a.qid] = a; });
    return m;
  };
  /* Transparent mastery rule (also shown in the app):
     Mastered  = every topic marked read + at least 80% of the lesson's practice questions attempted
                 + accuracy of latest attempts >= 75% + at least one spaced revision done.
     Practised = all topics read and some practice done.  Read = all topics read.  Started = opened. */
  BEA.mastery = function (lessonId, topicIds, qids) {
    var p = state.progress[lessonId];
    if (!p || !p.opened) return { level: 0, label: 'Not started' };
    var read = topicIds.filter(function (t) { return p.read && p.read[t]; }).length;
    var allRead = topicIds.length > 0 && read === topicIds.length;
    var latest = BEA.latestAttempts(function (a) { return a.lesson === lessonId; });
    var att = qids.filter(function (q) { return latest[q]; });
    var ok = att.filter(function (q) { return latest[q].ok; }).length;
    var acc = att.length ? ok / att.length : 0;
    var srs = state.srs['l:' + lessonId];
    var revised = srs && srs.step > 0;
    var res = { readPct: topicIds.length ? Math.round(100 * read / topicIds.length) : 0, attempted: att.length, total: qids.length, acc: Math.round(acc * 100), revised: !!revised };
    if (allRead && qids.length && att.length >= Math.ceil(qids.length * 0.8) && acc >= 0.75 && revised) { res.level = 4; res.label = 'Mastered'; }
    else if (allRead && att.length > 0) { res.level = 3; res.label = 'Practised'; }
    else if (allRead) { res.level = 2; res.label = 'Read'; }
    else { res.level = 1; res.label = 'Started'; }
    return res;
  };

  /* ---------- Spaced repetition (default steps 1, 3, 7, 14, 30 days; adapts to answers) ---------- */
  BEA.srsAdd = function (id, kind, ref) {
    if (state.srs[id]) return state.srs[id];
    var steps = state.settings.srsSteps;
    state.srs[id] = { kind: kind, ref: ref || {}, step: 0, due: BEA.addDays(BEA.today(), steps[0]), added: BEA.today(), lapses: 0 };
    BEA.save(); return state.srs[id];
  };
  // grade: 'again' | 'hard' | 'good' | 'easy'
  BEA.srsReview = function (id, grade) {
    var it = state.srs[id]; if (!it) return;
    var steps = state.settings.srsSteps, t = BEA.today();
    if (grade === 'again') { it.lapses++; it.step = 0; it.due = BEA.addDays(t, 1); }
    else {
      var jump = grade === 'easy' ? 2 : grade === 'hard' ? 0 : 1;
      it.step = Math.min(it.step + jump, steps.length);
      var gap = it.step < steps.length ? steps[it.step] - (it.step ? steps[it.step - 1] : 0) : 60;
      if (grade === 'hard') gap = Math.max(1, Math.round(gap / 2));
      it.due = BEA.addDays(t, Math.max(1, gap));
      if (it.step >= steps.length) it.retired = true;
    }
    it.last = t; it.lastGrade = grade; BEA.save();
  };
  BEA.srsDue = function () {
    var t = BEA.today();
    return Object.keys(state.srs).map(function (k) { var o = state.srs[k]; o.id = k; return o; })
      .filter(function (o) { return !o.retired && o.due <= t; })
      .sort(function (a, b) { return a.due < b.due ? -1 : 1; });
  };

  /* ---------- Router ---------- */
  var routes = [];
  BEA.route = function (pattern, fn, meta) { routes.push({ re: new RegExp('^' + pattern + '$'), fn: fn, meta: meta || {} }); };
  BEA.go = function (hash) { location.hash = hash; };
  BEA.render = function () {
    var h = location.hash.replace(/^#/, '') || '/';
    var path = h.split('?')[0], query = {};
    (h.split('?')[1] || '').split('&').forEach(function (kv) { if (kv) { var p = kv.split('='); query[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); } });
    BEA.currentLessonId = null;
    var main = document.getElementById('main');
    for (var i = 0; i < routes.length; i++) {
      var m = path.match(routes[i].re);
      if (m) {
        var nav = routes[i].meta.nav; if (typeof nav === 'function') nav = nav.apply(null, m.slice(1));
        BEA.activeNav(nav);
        main.innerHTML = '<div class="loading">Loading…</div>';
        document.body.classList.toggle('reader-mode', !!routes[i].meta.reader);
        try {
          var r = routes[i].fn.apply(null, m.slice(1).map(decodeURIComponent).concat([query]));
          if (r && r.then) r.catch(function (e) { main.innerHTML = BEA.errorBox(e); });
        } catch (e) { main.innerHTML = BEA.errorBox(e); console.error(e); }
        window.scrollTo(0, 0);
        if (routes[i].meta.title) document.title = routes[i].meta.title + ' · Bihar Exam Academy 2027';
        main.focus({ preventScroll: true });
        return;
      }
    }
    main.innerHTML = '<div class="page"><h1>Page not found</h1><p><a href="#/">Go to the dashboard</a></p></div>';
  };
  BEA.errorBox = function (e) {
    return '<div class="page"><div class="callout warn"><strong>Something went wrong.</strong> ' + BEA.esc(e && e.message || e) +
      '<br>If you opened the file directly, try START.bat instead.</div></div>';
  };
  window.addEventListener('hashchange', BEA.render);
})();
