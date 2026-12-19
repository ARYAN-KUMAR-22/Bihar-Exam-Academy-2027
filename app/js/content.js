/* Unified knowledge library: builds ONE catalogue of chapters from
   (a) new full chapters written for this project, (b) imported BPSC-Saral chapters, (c) imported STET-TRE quick-notes chapters.
   Every chapter carries the exams it supports, so progress in a shared chapter counts for every exam. */
(function () {
  'use strict';
  var BEA = window.BEA;
  var D = BEA.data;

  // Legacy (STET-TRE roadmap) subject -> file and academy
  var LEGACY_FILE = { FUN: 'fun', DL: 'dl', COA: 'coa', C: 'c', OOP: 'oop', PY: 'py', DS: 'ds', ALG: 'alg', OS: 'os', DB: 'db', CN: 'cn', WEB: 'web', SE: 'se', SEC: 'sec', TOC: 'tcd', CD: 'tcd', DM: 'tcd', EMG: 'emg', PED: 'ped', GS: 'gen', QA: 'gen', RE: 'gen', LANG: 'gen' };
  var LEGACY_ACADEMY = { PED: 'ped', LANG: 'lang', QA: 'math', RE: 'math', GS: 'gs' };
  var SAR_ACADEMY = { bihar: 'bihar', gma: 'math', mains: 'mains', exam: 'mains' };

  BEA.ACADEMIES = [
    { id: 'cs', name: 'Computer Science Academy', short: 'Computer Science', exams: ['STET', 'TRE'], blurb: 'Every Computer Science subject for STET Paper II and TRE Classes 11–12, taught once for both exams.' },
    { id: 'gs', name: 'General Studies Academy', short: 'General Studies', exams: ['CCE', 'TRE'], blurb: 'History, geography, polity, economy, science and culture — shared by BPSC CCE and the TRE General Studies part.' },
    { id: 'bihar', name: 'Bihar Special Academy', short: 'Bihar Special', exams: ['CCE', 'TRE', 'STET'], blurb: 'Bihar history, geography, economy, polity, culture and schemes.' },
    { id: 'math', name: 'Maths & Mental Ability', short: 'Maths & Reasoning', exams: ['CCE', 'TRE', 'STET'], blurb: 'Arithmetic, data interpretation and reasoning with methods and solved examples.' },
    { id: 'ped', name: 'Teaching Aptitude Academy', short: 'Teaching Aptitude', exams: ['STET'], blurb: 'Pedagogy, learning theories, assessment and inclusion for the STET teaching section.' },
    { id: 'lang', name: 'Language Academy (TRE)', short: 'Language', exams: ['TRE'], blurb: 'Hindi and English for the qualifying TRE language part.' },
    { id: 'mains', name: 'BPSC Mains & Interview Academy', short: 'Mains & Interview', exams: ['CCE'], blurb: 'Answer writing, essay, General Hindi, exam strategy and interview preparation.' }
  ];
  BEA.EXAM_NAMES = { STET: 'STET Paper II CS', TRE: 'BPSC TRE 11–12 CS', CCE: 'BPSC CCE' };
  BEA.PATHS = {
    combined: { name: 'Combined preparation', exams: ['STET', 'TRE', 'CCE'] },
    stet: { name: 'STET only', exams: ['STET'] },
    tre: { name: 'TRE only', exams: ['TRE'] },
    cce: { name: 'BPSC Civil Services', exams: ['CCE'] }
  };

  function parseSyl(txt) {
    var subs = [], s = null, c = null;
    txt.split(/\r?\n/).forEach(function (line) {
      if (line[0] === '#') {
        var p = line.slice(1).split('|');
        var exams = [];
        (p[2] || '').split(',').forEach(function (e) { e = e.trim(); if (e[0] === 'S') exams.push({ id: 'STET', mark: e[1] || '' }); if (e[0] === 'T') exams.push({ id: 'TRE', mark: e[1] || '' }); });
        s = { code: p[0], name: p[1], exams: exams, tip: p[3] || '', chapters: [] }; subs.push(s);
      } else if (line[0] === '@' && s) {
        var q = line.slice(1).split('|');
        c = { title: q[0], diff: q[1], imp: q[2], topics: [] }; s.chapters.push(c);
      } else if (line.indexOf('- ') === 0 && c) {
        var r = line.slice(2).split('|'); c.topics.push({ title: r[0], types: r[1] || '' });
      }
    });
    return subs;
  }

  BEA.buildCatalog = function () {
    var cat = { academies: [], chapters: {}, subjects: {} };
    var acad = {};
    BEA.ACADEMIES.forEach(function (a) { var o = Object.assign({ subjects: [] }, a); acad[a.id] = o; cat.academies.push(o); });
    var full = D['new-chapters'] || [];
    var fullByCover = {}; full.forEach(function (f) { (f.covers || []).forEach(function (cv) { fullByCover[cv] = f; }); });

    function addSubject(academyId, sub) { acad[academyId].subjects.push(sub); cat.subjects[sub.id] = sub; sub.academy = academyId; }
    function addChapter(sub, ch) { ch.subject = sub.id; ch.subjectName = sub.name; ch.academy = sub.academy; sub.chapters.push(ch); cat.chapters[ch.id] = ch; }

    // (c) STET-TRE syllabus -> CS, Teaching, Language, Maths, GS quick chapters
    var syl = parseSyl(D['stet-syl'] || '');
    syl.forEach(function (s) {
      var academyId = LEGACY_ACADEMY[s.code] || 'cs';
      var sub = { id: 'L-' + s.code, code: s.code, name: s.name, tip: s.tip, exams: s.exams.map(function (e) { return e.id; }), examMarks: s.exams, chapters: [] };
      if (s.code === 'GS') sub.name = 'Quick GS notes for STET/TRE';
      addSubject(academyId, sub);
      s.chapters.forEach(function (c, i) {
        var cid = s.code + '.' + (i + 1);
        var ch = {
          id: cid, title: c.title, kind: 'quick', file: 'content/legacy-cs/lessons_' + LEGACY_FILE[s.code] + '.js',
          exams: sub.exams.slice(), difficulty: c.diff, importance: c.imp,
          topics: c.topics.map(function (t, j) { return { id: cid + '.' + (j + 1), title: t.title, types: t.types }; })
        };
        ch.numerical = ch.topics.some(function (t) { return /N/.test(t.types); });
        var f = fullByCover[cid];
        if (f) { ch.full = f.id; ch.kind = 'full'; ch.fullFile = f.file; ch.fullTitle = f.title; ch.est = f.est;
          var info = (D['lesson-map'] || {})[f.id];
          if (info) {
            var start = info.starts[f.covers.indexOf(cid)];
            ch.firstTopic = start;
            ch.topicCount = (info.starts[f.covers.indexOf(cid) + 1] || info.titles.length) - start;
            ch.fullTitle = f.covers.length > 1 ? ch.title : f.title;
            ch.est = Math.round(f.est * ch.topicCount / info.titles.length);
          } else if (f.starts) {
            var slot = f.covers.indexOf(cid);
            ch.firstTopic = f.starts[slot];
            ch.topicCount = (f.starts[slot + 1] || f.count) - ch.firstTopic;
            ch.fullTitle = ch.title;
            ch.est = Math.round(f.est * ch.topicCount / f.count);
          }
        }
        ch.est = ch.est || ch.topics.length * 25;
        addChapter(sub, ch);
      });
    });

    // (b) BPSC-Saral imported chapters
    var gi = D['gs-index'];
    if (gi) gi.curriculum.subjects.forEach(function (s) {
      var academyId = SAR_ACADEMY[s.id] || 'gs';
      var sub = { id: 'S-' + s.id, name: s.name, paper: s.paper, chapters: [] };
      addSubject(academyId, sub);
      s.units.forEach(function (u) {
        u.chapters.forEach(function (c) {
          var m = gi.meta[c.id] || {};
          var ch = { id: c.id, title: c.title, unit: u.name, kind: 'imported', file: 'content/gs/' + c.id + '.js', exams: m.exams || ['CCE'], est: m.est || 60, words: m.words, practiceCount: m.practice, flashCount: m.flashcards, pyqCount: m.pyqs,
            topics: (m.topics || []).map(function (t, j) { return { id: c.id + ':' + j, title: t }; }) };
          var f = fullByCover[c.id];
          if (f) { ch.plus = f; }
          addChapter(sub, ch);
        });
      });
      sub.exams = sub.chapters.length ? sub.chapters[0].exams : [];
    });

    // (a) New full chapters that are not overlays of an existing chapter
    full.forEach(function (f) {
      if (f.covers && f.covers.length) return;
      var sub = cat.subjects[f.subject];
      if (!sub) { sub = { id: f.subject, name: f.subjectName, chapters: [], exams: f.exams }; addSubject(f.academy, sub); }
      addChapter(sub, { id: f.id, title: f.title, kind: 'full', full: f.id, fullFile: f.file, file: f.file, exams: f.exams, est: f.est, numerical: !!f.numerical, topics: (f.topics || []).map(function (t, j) { return { id: f.id + ':' + j, title: t }; }) });
      if (f.after) { // place right after a given chapter
        var arr = sub.chapters, last = arr.pop(), at = arr.findIndex(function (c) { return c.id === f.after; });
        arr.splice(at >= 0 ? at + 1 : arr.length, 0, last);
      }
    });

    BEA.cat = cat;
    return cat;
  };

  BEA.chapterInPath = function (ch, pathId) {
    var ex = (BEA.PATHS[pathId || BEA.state.profile.path] || BEA.PATHS.combined).exams;
    return ch.exams.some(function (e) { return ex.indexOf(e) >= 0; });
  };

  /* ---------- Turning any chapter into one lesson object for the reader ---------- */
  function legacyTopic(tid, title, o) {
    var blocks = [];
    (o.e || []).forEach(function (p) { blocks.push({ t: 'p', text: p }); });
    if (o.x) blocks.push({ t: 'callout', kind: 'example', title: 'Worked example', text: o.x });
    if (o.tr && o.tr.length) blocks.push({ t: 'callout', kind: 'warn', title: 'Common traps', text: o.tr.map(function (x) { return '• ' + x; }).join('\n') });
    if (!o.e) blocks.push({ t: 'callout', kind: 'warn', title: 'Not written yet', text: 'This topic has no lesson text yet. It is listed so that no syllabus topic is silently omitted.' });
    return { id: tid, title: title, level: 1, blocks: blocks, source: 'Quick notes imported from the STET-TRE CS Roadmap' };
  }
  BEA.legacyQuestions = function (tid, o, ch) {
    return (o && o.q || []).map(function (q, i) {
      return { id: tid + '#' + (i + 1), type: 'mcq', q: q[0], options: q[1], answer: q[2], explain: q[3], label: 'AI-generated practice (earlier project)', src: 'ai-legacy',
        lesson: ch.id, subject: ch.subject, academy: ch.academy, exams: ch.exams, topicId: tid, difficulty: 'E' };
    });
  };

  BEA.getLesson = function (chapterId, opts) {
    var ch = BEA.cat.chapters[chapterId];
    if (!ch) return Promise.reject(new Error('Unknown chapter ' + chapterId));
    var wantQuick = opts && opts.quick;
    if (ch.kind === 'quick' || (ch.kind === 'full' && wantQuick)) {
      return BEA.load(ch.file).then(function () {
        var topics = ch.topics.map(function (t) { return legacyTopic(t.id, t.title, LESSONS[t.id] || {}); });
        var practice = []; ch.topics.forEach(function (t) { practice = practice.concat(BEA.legacyQuestions(t.id, LESSONS[t.id], ch)); });
        return {
          id: ch.id, title: ch.title, kind: 'quick', exams: ch.exams, topics: topics, practice: practice, flashcards: [],
          intro: { about: 'Quick notes for ' + ch.title + ' (' + ch.subjectName + '). Each topic gives the key points, one worked example and common traps.', why: 'Syllabus chapter for ' + ch.exams.map(function (e) { return BEA.EXAM_NAMES[e]; }).join(' and ') + '. Importance: ' + ({ H: 'high', M: 'medium', L: 'low' }[ch.importance] || '—') + '.', outcomes: ch.topics.map(function (t) { return t.title; }) },
          verifiedNote: 'Imported from the earlier STET-TRE CS Roadmap. These are short quick-notes lessons (key points, one example, traps, 5 MCQs per topic) — NOT yet at this platform’s full-chapter standard. See CONTENT_COMPLETION_REGISTER.md.',
          sources: [{ label: 'STET-TRE CS Roadmap (earlier project), ' + ch.file.split('/').pop() }]
        };
      });
    }
    var file = ch.kind === 'full' ? ch.fullFile : ch.file;
    var files = [file]; if (ch.plus) files.push(ch.plus.file);
    var lid = ch.kind === 'full' ? ch.full : ch.id;
    return BEA.loadAll(files).then(function () {
      var l = BEA.lessons[lid];
      if (!l) throw new Error('Lesson file loaded but lesson ' + lid + ' not found');
      // A shared file can back multiple syllabus chapters. Never mutate its question IDs.
      l = Object.assign({}, l, { practice: (l.practice || []).map(function (q) { return Object.assign({}, q); }) });
      l.exams = l.exams || ch.exams; l.kind = l.kind || ch.kind;
      (l.practice || []).forEach(function (q) {
        q.lesson = ch.id; q.subject = ch.subject; q.academy = ch.academy; q.exams = q.exams || ch.exams;
        if (!q.label) q.label = 'AI-generated practice';
        q.src = q.src || (q.label === 'PYQ' ? 'pyq' : (ch.kind === 'imported' ? 'ai-saral' : 'ai-new'));
        if (!q.id.indexOf || q.id.indexOf(ch.id) !== 0) q.id = ch.id + ':' + q.id;
      });
      return l;
    });
  };

  /* ---------- Question pool for tests ---------- */
  BEA.loadAllLegacy = function () {
    var files = {}; Object.keys(LEGACY_FILE).forEach(function (k) { files['content/legacy-cs/lessons_' + LEGACY_FILE[k] + '.js'] = 1; });
    return BEA.loadAll(Object.keys(files).concat(['data/questions/legacy-cs-bank.js']));
  };
  BEA.questionPool = function (opts) {
    opts = opts || {};
    var cat = BEA.cat, jobs = [BEA.loadAllLegacy()];
    var chs = Object.keys(cat.chapters).map(function (k) { return cat.chapters[k]; });
    if (opts.chapters) chs = chs.filter(function (c) { return opts.chapters.indexOf(c.id) >= 0; });
    var richer = chs.filter(function (c) { return c.kind !== 'quick'; });
    var byChapter = {};
    richer.forEach(function (c) {
      jobs.push(BEA.getLesson(c.id).then(function (lesson) { byChapter[c.id] = lesson; }));
    });
    if (opts.pyq) jobs.push(BEA.loadPyq());
    return Promise.all(jobs).then(function () {
      var out = [], included = new Set();
      chs.forEach(function (c) {
        if (c.kind === 'quick' || c.kind === 'full') c.topics.forEach(function (t) { out = out.concat(BEA.legacyQuestions(t.id, LESSONS[t.id], c)); });
        if (c.kind !== 'quick') {
          var l = byChapter[c.id];
          (l.practice || []).forEach(function (q, i) {
            var key = l.id + ':' + i;
            if (included.has(key)) return;
            if (c.topicCount && q.topicId) {
              var at = l.topics.findIndex(function (topic) { return topic.id === q.topicId; });
              if (at >= 0 && (at < c.firstTopic || at >= c.firstTopic + c.topicCount) && (!opts.chapters || opts.chapters.length > 1)) {
                var owner = chs.some(function (other) { return other.full === c.full && at >= other.firstTopic && at < other.firstTopic + other.topicCount; });
                if (owner) return;
              }
            }
            included.add(key);
            var n = BEA.normQ(q);
            if (n) out.push(n);
          });
        }
      });
      if (!opts.chapters) {
        // extra bank questions (B(topicId, q, options, answer, why))
        (window.BANK || []).forEach(function (b, i) {
          var cid = b[0].split('.').slice(0, 2).join('.'), c = cat.chapters[cid];
          if (!c) return;
          var passage = b[5] && window.PASS && PASS[b[5]];
          out.push({ id: 'bank:' + i, type: 'mcq', q: b[1], passage: passage || null, options: b[2], answer: b[3], explain: b[4], label: 'AI-generated practice (earlier project)', src: 'ai-legacy', lesson: c.id, subject: c.subject, academy: c.academy, exams: c.exams, topicId: b[0], difficulty: 'M' });
        });
      }
      if (opts.pyq) out = out.concat(BEA.pyqQuestions());
      return out.map(BEA.shuffleQ);
    });
  };
  // Answer-position balance: AI-written options put the right answer at B far too often (43%).
  // Each AI question gets a fixed option order from a hash of its id, so it looks the same every time
  // and progress records (keyed by id) still match. PYQs keep BPSC's order. Options that point at other
  // options ("All of the above", "Both A and B", "1 and 2") or explanations that name a letter keep their order.
  var LETTER_REF = /\b(all|none|both|neither|more than one|any)\b.*\b(above|of these|of them)\b|\b(both|only|either)\s+\(?[a-e1-4]\)?\s+(and|or)\b|\b[a-e1-4]\s+and\s+[a-e1-4]\b|^\s*\(?[a-e]\)?\s*(and|&|,)\s/i;
  var EXPL_REF = /\b(option|choice|answer)\s*\(?[a-e]\)?(\s|\.|,|$)|\([a-e]\)|\b[A-E]\)|\boption\s+[1-5]\b/;
  BEA.shuffleQ = function (q) {
    if (!q || q._shuf || q.src === 'pyq' || /^PYQ/.test(q.label || '') || (q.type && q.type !== 'mcq') || !q.options || q.options.length < 3 || typeof q.answer !== 'number') return q;
    if (q.options.some(function (o) { return LETTER_REF.test(String(o)); }) || EXPL_REF.test(String(q.explain || ''))) return Object.assign({}, q, { _shuf: true });
    var h = 2166136261, id = String(q.id || q.q); for (var i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    var order = q.options.map(function (_, k) { return k; });
    for (var j = order.length - 1; j > 0; j--) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; var r = h % (j + 1), t = order[j]; order[j] = order[r]; order[r] = t; }
    var out = Object.assign({}, q, { options: order.map(function (k) { return q.options[k]; }), answer: order.indexOf(q.answer), _shuf: true });
    if (Array.isArray(q.why) && q.why.length === q.options.length) out.why = order.map(function (k) { return q.why[k]; }); // per-option reasons move with their option
    return out;
  };
  // Keep only questions a test can auto-score (one correct option)
  BEA.normQ = function (q) {
    if (q.type === 'tf') return Object.assign({}, q, { type: 'mcq', options: ['True', 'False'], answer: q.answer ? 0 : 1 });
    if ((q.type === 'mcq' || q.type === 'ar' || q.type === 'match' || !q.type) && q.options && typeof q.answer === 'number') return Object.assign({}, q, { type: 'mcq' });
    return null;
  };
  // Load the PYQ bank together with the review-flag overlay (plus any extra files)
  BEA.loadPyq = function (extra) {
    return BEA.loadAll(['data/pyqs/bpsc-prelims.js', 'data/pyqs/pyq-review-flags.js', 'data/pyqs/series-keys.js'].concat(extra || [])).then(function () {
      var keys = D['series-keys'];
      D['pyq-prelims'].forEach(function (p) {
        var row = keys[p.exam];
        if (!row || row.series !== p.series || p.qno < 1 || p.qno > 150 || row.answers.length !== 150) return;
        var letter = row.answers[p.qno - 1], index = 'ABCDE'.indexOf(letter);
        if (letter !== '-' && (index < 0 || !p.options[index])) return;
        p.answer = letter === '-' ? null : index;
        p.status = letter === '-' ? 'deleted-by-bpsc' : 'ok';
        p.keyType = row.type;
        p.keySource = row.url;
      });
    });
  };
  // A question whose stored key looks wrong for its text: shown, never auto-scored
  BEA.pyqFlag = function (id) { return (D['pyq-flags'] || {})[String(id).replace(/^pyq:/, '')] || null; };
  // Card data for a PYQ that is not auto-scored (no key, deleted, or key under review)
  BEA.pyqUnscored = function (p) {
    var f = BEA.pyqFlag(p.id);
    var why = f ? 'key under review' : p.status === 'deleted-by-bpsc' ? 'deleted by BPSC' : 'no official key in the library';
    return { id: 'pyq:' + p.id, type: 'mcq', q: p.q, options: p.options, answer: null, label: 'PYQ — ' + p.exam + ' Q' + p.qno + ' (' + why + ')',
      reviewNote: f ? 'Not scored. The library holds ' + f.libraryKey + '. ' + f.reason : null };
  };
  BEA.pyqQuestions = function () {
    var map = (D['pyq-chapters'] || {}).map || {};
    return (D['pyq-prelims'] || []).filter(function (p) { return typeof p.answer === 'number' && (!p.status || p.status === 'ok') && !BEA.pyqFlag(p.id); }).map(function (p) {
      var cid = map[p.id], c = BEA.cat.chapters[cid];
      return { id: 'pyq:' + p.id, type: 'mcq', q: p.q, options: p.options, answer: p.answer, explain: p.officialRemark ? 'BPSC remark: ' + p.officialRemark : 'Answer from the ' + p.keyType + ' official BPSC key.',
        label: 'PYQ — ' + p.exam + ' Q' + p.qno + ' (' + p.keyType + ' key)', src: 'pyq', exams: ['CCE'], exam: p.exam, year: p.year,
        lesson: c ? c.id : null, subject: c ? c.subject : 'S-pyq', academy: c ? c.academy : 'gs', difficulty: 'M' };
    });
  };
})();
