/* Library, academies, lesson reader and virtual-lab pages. */
(function () {
  'use strict';
  var BEA = window.BEA, esc = BEA.esc, md = BEA.md, S = BEA.state;
  var main = function () { return document.getElementById('main'); };
  var LVL = { 1: 'Foundation', 2: 'Exam level', 3: 'Advanced' };

  /* ================= Library ================= */
  function chapterRow(c) {
    var st = BEA.chStatus(c);
    return '<div class="chap"><div><a href="#/learn/' + encodeURIComponent(c.id) + '">' + esc(c.kind === 'full' && c.fullTitle ? c.fullTitle : c.title) + '</a><div class="meta">' + BEA.kindPill(c.kind) + ' ' + BEA.pills(c.exams) + ' · ~' + Math.round(c.est / 6) / 10 + ' h' + (c.numerical ? ' · numericals' : '') + (c.plus ? ' · + extension' : '') + (c.importance ? ' · importance ' + ({ H: 'high', M: 'medium', L: 'low' }[c.importance] || c.importance) : '') + (c.pyqCount ? ' · ' + c.pyqCount + ' PYQs linked' : '') + '</div></div><div class="small" style="text-align:right">' + st.label + '<div class="bar" style="width:90px;margin-top:4px"><i style="width:' + st.readPct + '%"></i></div></div></div>';
  }
  BEA.route('/library', function (q) {
    var m = main(), mine = q.all !== '1';
    var counts = { full: 0, imported: 0, quick: 0 };
    BEA.allChapters().forEach(function (c) { if (!mine || BEA.chapterInPath(c)) counts[c.kind]++; });
    m.innerHTML = '<div class="page"><h1>Unified knowledge library</h1><p class="lead">One library for all three exams. A topic shared by several exams is taught once and tagged with every exam it serves, so your progress counts everywhere.</p>' +
      '<div class="row"><a class="btn sm ' + (mine ? '' : 'quiet') + '" href="#/library">My path: ' + esc(BEA.PATHS[S.profile.path].name) + '</a><a class="btn sm ' + (mine ? 'quiet' : '') + '" href="#/library?all=1">Everything</a></div>' +
      '<div class="grid g3" style="margin-top:14px"><div class="card stat"><div class="n">' + counts.full + '</div><div class="l">Full chapters written for this platform</div></div><div class="card stat"><div class="n">' + counts.imported + '</div><div class="l">Full chapters imported (BPSC-Saral)</div></div><div class="card stat"><div class="n">' + counts.quick + '</div><div class="l">Quick-notes chapters (to be upgraded)</div></div></div>' +
      '<div class="grid g2" style="margin-top:16px">' + BEA.cat.academies.map(function (a) {
        var chs = []; a.subjects.forEach(function (s) { s.chapters.forEach(function (c) { if (!mine || BEA.chapterInPath(c)) chs.push(c); }); });
        if (!chs.length) return '';
        var read = chs.filter(function (c) { return BEA.chStatus(c).level >= 2; }).length;
        return '<a class="card" href="#/library/' + a.id + '" style="text-decoration:none;color:inherit"><div class="card-h"><h2>' + esc(a.name) + '</h2>' + BEA.pills(a.exams) + '</div><p class="small">' + esc(a.blurb) + '</p><div class="small muted">' + a.subjects.length + ' subjects · ' + chs.length + ' chapters · ' + read + ' read</div><div class="bar" style="margin-top:6px"><i style="width:' + BEA.pct(read, chs.length) + '%"></i></div></a>';
      }).join('') + '</div>' +
      '<div class="card" style="margin-top:16px"><h2>What the labels mean</h2><ul class="small"><li>' + BEA.kindPill('full') + ' Textbook-depth chapter built to the 43-point quality standard: theory from zero, diagrams, many solved examples, practice with solutions, revision notes, flashcards.</li><li>' + BEA.kindPill('imported') + ' Detailed chapter from the earlier BPSC-Saral project, written from NCERT/standard books with page references; most link real BPSC PYQs.</li><li>' + BEA.kindPill('quick') + ' Short notes (key points, one example, traps, 5 MCQs per topic) from the earlier STET-TRE project. Useful for revision but <strong>not yet</strong> full-depth; each will be upgraded (see the content register).</li></ul></div></div>';
  }, { nav: 'library', title: 'Library' });

  BEA.route('/library/([a-z]+)', function (aid, q) {
    var a = BEA.cat.academies.filter(function (x) { return x.id === aid; })[0], m = main();
    if (!a) { m.innerHTML = '<div class="page"><p>Unknown academy.</p></div>'; return; }
    var mine = q.all !== '1', f = (q.f || '').toLowerCase(), kind = q.kind || '';
    var html = '<div class="page"><div class="crumbs"><a href="#/library">Library</a> › ' + esc(a.name) + '</div><h1>' + esc(a.name) + '</h1><p class="lead">' + esc(a.blurb) + '</p>' +
      '<form class="row" id="lf"><input type="search" id="lfq" placeholder="Filter chapters…" value="' + esc(q.f || '') + '" aria-label="Filter chapters"><select id="lfk" aria-label="Chapter type"><option value="">All types</option><option value="full"' + (kind === 'full' ? ' selected' : '') + '>Full (new)</option><option value="imported"' + (kind === 'imported' ? ' selected' : '') + '>Full (imported)</option><option value="quick"' + (kind === 'quick' ? ' selected' : '') + '>Quick notes</option></select><label class="small"><input type="checkbox" id="lfm"' + (mine ? ' checked' : '') + '> Only my path</label><button class="btn sm">Apply</button></form>';
    var any = false;
    a.subjects.forEach(function (s) {
      var chs = s.chapters.filter(function (c) { return (!mine || BEA.chapterInPath(c)) && (!kind || c.kind === kind) && (!f || (c.title + ' ' + c.topics.map(function (t) { return t.title; }).join(' ')).toLowerCase().indexOf(f) >= 0); });
      if (!chs.length) return; any = true;
      var read = chs.filter(function (c) { return BEA.chStatus(c).level >= 2; }).length;
      html += '<details class="sub"' + (f || kind || a.subjects.length <= 3 ? ' open' : '') + '><summary><span><strong>' + esc(s.name) + '</strong> <span class="small muted">' + chs.length + ' chapters' + (s.tip ? ' · ' + esc(s.tip) : '') + '</span></span><span class="small">' + read + '/' + chs.length + ' read</span></summary>' + chs.map(chapterRow).join('') + '</details>';
    });
    if (!any) html += '<p class="empty">No chapters match. ' + (mine ? 'This academy may not be part of your path — try "Everything".' : '') + '</p>';
    if (aid === 'cs') html += '<p class="small muted" style="margin-top:14px">Subject order follows the STET-TRE detailed syllabus outline. Marks next to subjects in the coverage matrix say whether a subject is reported in the official syllabus or provisional.</p>';
    m.innerHTML = html + '</div>';
    document.getElementById('lf').onsubmit = function (e) { e.preventDefault(); BEA.go('#/library/' + aid + '?f=' + encodeURIComponent(document.getElementById('lfq').value) + '&kind=' + document.getElementById('lfk').value + (document.getElementById('lfm').checked ? '' : '&all=1')); };
  }, { nav: function (aid) { return 'acad-' + aid; }, title: 'Academy' });

  /* ================= Lesson reader ================= */
  var VIEWS = [['learn', 'Learn'], ['visual', 'Visualize'], ['methods', 'Methods'], ['examples', 'Solved examples'], ['practice', 'Practice'], ['pyq', 'PYQs & exam focus'], ['assess', 'Assessment'], ['revision', 'Revise'], ['flashcards', 'Flashcards'], ['mains', 'Answer writing'], ['notes', 'My notes']];
  /* Virtual labs that teach each chapter (shown in the Visualize tab). */
  var LAB_CHAPTERS = { base: ['DL.1'], complement: ['DL.1'], ieee754: ['DL.1'], kmap: ['DL.3'], boolean: ['DL.3'], combo: ['DL.4'], hamming: ['DL.2', 'CN.3'], cpu: ['OS.2'], banker: ['OS.3'], sync: ['OS.3'], paging: ['OS.4'], memory: ['OS.4'], datalink: ['CN.3'], memorg: ['COA.3'], pipeline: ['COA.5'], complexity: ['ALG.1'], disk: ['OS.5'],
    fd: ['DB.5'], er: ['DB.1', 'DB.2'], relalg: ['DB.3'], sql: ['DB.4'], txn: ['DB.6'], datacomm: ['CN.1'], netmodels: ['CN.2'], decomp: ['DB.5'], subnet: ['CN.4'], iproute: ['CN.4'], crc: ['CN.3'], delay: ['CN.1', 'CN.3'], sort: ['ALG.2'], tree: ['DS.4'], array: ['DS.1'], linkedlist: ['DS.2'], graph: ['DS.5', 'ALG.4'], stack: ['DS.3'],
    cache: ['COA.3', 'COA.5'], converter: ['cs-dl-converters'], alu: ['cs-coa-alu-mcu', 'DL.4'], protection: ['cs-os-protection'], iot: ['cs-iot'], 'ai-search': ['cs-ai-search'], ecommerce: ['cs-ecommerce'], multimedia: ['cs-multimedia'], toc: ['cs-toc-cfg-tm'], webtools: ['cs-web-server-tools'], 'bihar-rivers': ['bih-rivers', 'bih-geography'], constitution: ['pol-fr'] };
  function labsFor(cid) { return (BEA.LABS || []).filter(function (l) { return (LAB_CHAPTERS[l.id] || []).indexOf(cid) >= 0; }); }
  BEA.labsFor = labsFor;
  var VISUAL = ['svg', 'tree', 'flow', 'bars', 'gantt', 'lab'], METHOD_CALLOUTS = ['recognise', 'shortcut', 'limit', 'mistake', 'exception'];
  function isMethodBlock(b) { return b.t === 'steps' || b.t === 'formula' || (b.t === 'callout' && METHOD_CALLOUTS.indexOf(b.kind) >= 0); }
  /* Reading time for a beginner: about 150 words a minute, plus 1 minute for each worked example. */
  function blockWords(v) { var n = 0; (function walk(x) { if (x == null) return; if (typeof x === 'string') { n += (x.replace(/<[^>]+>/g, ' ').match(/[A-Za-z0-9\u0900-\u097F]+/g) || []).length; return; } if (Array.isArray(x)) return x.forEach(walk); if (typeof x === 'object') for (var k in x) if (k !== 'svg' && k !== 'html' && k !== 'id' && k !== 't' && k !== 'kind') walk(x[k]); })(v); return n; }
  function readMin(blocks) { var ex = (blocks || []).filter(function (b) { return b.t === 'example'; }).length; return Math.max(1, Math.round(blockWords(blocks) / 150 + ex)); }
  BEA.readMin = readMin;
  BEA.route('/learn/([^/?]+)', function (cid, q) {
    var ch = BEA.cat.chapters[cid], m = main();
    if (!ch) { m.innerHTML = '<div class="page"><h1>Chapter not found</h1><p>No chapter has the id ' + esc(cid) + '. <a href="#/library">Open the library</a>.</p></div>'; return; }
    var quick = q.quick === '1' && ch.kind === 'full' && ch.file !== ch.fullFile && ch.file.indexOf('legacy-cs/') >= 0;
    return BEA.getLesson(cid, { quick: quick }).then(function (L) { reader(ch, L, q, quick); });
  }, { nav: 'library', title: 'Lesson', reader: true });

  function views(L) {
    return VIEWS.filter(function (v) {
      if (v[0] === 'examples') return hasBlocks(L, ['example', 'practice']);
      if (v[0] === 'visual') return hasBlocks(L, VISUAL) || labsFor(L.chapterId || L.id).length;
      if (v[0] === 'methods') return (L.formulaSheet && L.formulaSheet.length) || L.topics.some(function (t) { return (t.blocks || []).some(isMethodBlock); });
      if (v[0] === 'practice') return (L.practice || []).some(function (p) { return p.type !== 'mains'; });
      if (v[0] === 'assess') return (L.practice || []).map(BEA.normQ).filter(Boolean).length > 0;
      if (v[0] === 'flashcards') return L.flashcards && L.flashcards.length;
      if (v[0] === 'mains') return (L.mainsPractice && L.mainsPractice.length) || (L.practice || []).some(function (p) { return p.type === 'mains'; }) || (L.exam && L.exam.mains && L.exam.mains.length);
      return true;
    });
  }
  function hasBlocks(L, types) { return L.topics.some(function (t) { return (t.blocks || []).some(function (b) { return types.indexOf(b.t) >= 0; }); }); }

  function reader(ch, L, q, quick) {
    var pid = quick ? ch.id + '~quick' : ch.id, p = BEA.prog(pid), m = main();
    L.chapterId = ch.id;
    var resumed = false;
    if (q.t == null && q.view == null && !q.find && p.pos && p.pos.t >= 0 && p.pos.t < L.topics.length) { q = Object.assign({}, q, { t: p.pos.t }); resumed = true; }
    var view = q.view || 'learn', ti = Math.min(Math.max(+(q.t == null && !quick ? ch.firstTopic || 0 : q.t || 0), 0), L.topics.length - 1);
    if (!views(L).some(function (v) { return v[0] === view; })) view = 'learn';
    var firstOpen = !p.opened;
    if (view === 'learn') p.pos = { t: ti, y: p.pos && p.pos.t === ti ? p.pos.y || 0 : 0 };
    p.opened = p.opened || Date.now(); p.last = Date.now(); p.nTopics = L.topics.length; p.qTotal = (L.practice || []).length;
    if (!quick) { S.lastLesson = ch.id; } BEA.save();
    BEA.currentLessonId = pid;
    var sub = BEA.cat.subjects[ch.subject], acad = BEA.cat.academies.filter(function (a) { return a.id === ch.academy; })[0];
    var base = '#/learn/' + encodeURIComponent(ch.id) + (quick ? '?quick=1&' : '?');
    var bkKey = ch.id + ':' + ti, bk = !!S.bookmarks[bkKey];
    var lvl = S.settings.level || 'all';
    var mast = BEA.mastery(pid, L.topics.map(function (t) { return t.id; }), (L.practice || []).map(function (x) { return x.id; }));
    var sibs = sub.chapters, si = sibs.map(function (c) { return c.id; }).indexOf(ch.id), prevCh = si > 0 ? sibs[si - 1] : null, nextCh = si >= 0 && si < sibs.length - 1 ? sibs[si + 1] : null;
    var chMin = L.topics.reduce(function (a, t) { return a + readMin(t.blocks); }, 0), leftMin = L.topics.reduce(function (a, t) { return a + (p.read[t.id] ? 0 : readMin(t.blocks)); }, 0);

    var nav = '<div class="crumbs small"><a href="#/library/' + ch.academy + '">' + esc(acad.short) + '</a> › ' + esc(sub.name) + '</div><div class="small muted" style="margin:10px 0 4px">Topics</div>' +
      L.topics.map(function (t, i) { return '<a href="' + base + 't=' + i + '" class="' + (i === ti && view === 'learn' ? 'on ' : '') + (p.read[t.id] ? 'done' : '') + '">' + esc(t.title) + (t.level && t.level > 1 ? ' <span class="small muted">· ' + LVL[t.level] + '</span>' : '') + '</a>'; }).join('') +
      '<div class="row small" style="justify-content:space-between;margin-top:12px">' + (prevCh ? '<a href="#/learn/' + encodeURIComponent(prevCh.id) + '" title="' + esc(prevCh.title) + '">← Previous chapter</a>' : '<span></span>') + (nextCh ? '<a href="#/learn/' + encodeURIComponent(nextCh.id) + '" title="' + esc(nextCh.title) + '">Next chapter →</a>' : '') + '</div>' +
      '<div class="small muted" style="margin:14px 0 4px">Other chapters in ' + esc(sub.name) + '</div>' + sub.chapters.map(function (c) { return '<a href="#/learn/' + encodeURIComponent(c.id) + '" class="' + (c.id === ch.id ? 'on' : '') + '">' + esc(c.title) + '</a>'; }).join('');

    var head = '<header><div class="meta-row row">' + BEA.kindPill(quick ? 'quick' : L.kind || ch.kind) + ' ' + BEA.pills(ch.exams) + ' <span class="small muted">~' + Math.round(ch.est / 6) / 10 + ' h planned · reading ≈ ' + chMin + ' min' + (leftMin < chMin ? ' (' + leftMin + ' min left)' : '') + ' · ' + mast.label + ' · ' + mast.readPct + '% read' + (mast.attempted ? ' · ' + mast.attempted + '/' + mast.total + ' questions, ' + mast.acc + '%' : '') + '</span></div><h1>' + esc(L.title) + '</h1>' +
      '<div class="row small" role="toolbar" aria-label="Reading tools"><button class="btn quiet sm" id="bkBtn" aria-pressed="' + bk + '">' + (bk ? '★ Bookmarked' : '☆ Bookmark') + '</button><button class="btn quiet sm" id="fMinus" aria-label="Smaller text">A−</button><button class="btn quiet sm" id="fPlus" aria-label="Larger text">A+</button><button class="btn quiet sm" id="focusBtn">Focus mode</button><button class="btn quiet sm" id="hlBtn" title="Select text in the lesson first">Highlight selection</button>' +
      (ch.file.indexOf('legacy-cs/') >= 0 ? '<a class="btn quiet sm" href="#/learn/' + encodeURIComponent(ch.id) + (quick ? '">Full lesson' : '?quick=1">Quick revision') + '</a>' : '') +
      '<label>Level <select id="lvlSel" aria-label="Difficulty level filter"><option value="all">All levels</option><option value="1"' + (lvl == 1 ? ' selected' : '') + '>Foundation only</option><option value="2"' + (lvl == 2 ? ' selected' : '') + '>Up to exam level</option></select></label>' +
      '<form id="inFind" class="row" style="gap:4px"><input type="search" id="inFindQ" placeholder="Find in lesson" value="' + esc(q.find || '') + '" style="width:130px" aria-label="Find in this lesson"></form>' +
      '</div>' +
      '<nav class="tabs" aria-label="Lesson sections">' + views(L).map(function (v) { return '<a href="' + base + 'view=' + v[0] + (v[0] === 'learn' ? '&t=' + ti : '') + '" class="' + (view === v[0] ? 'on' : '') + '">' + v[1] + '</a>'; }).join('') + '</nav></header>';

    var body = '';
    if (view === 'learn') body = learnView(ch, L, ti, p, base, lvl, nextCh);
    else if (view === 'visual') body = visualView(ch, L, lvl);
    else if (view === 'methods') body = methodsView(L);
    else if (view === 'examples') body = examplesView(L, lvl);
    else if (view === 'practice') body = practiceView(L);
    else if (view === 'pyq') body = '<div id="pyqBox">' + pyqView(ch, L) + '</div>';
    else if (view === 'revision') body = revisionView(ch, L, pid);
    else if (view === 'flashcards') body = flashView(L, ch);
    else if (view === 'mains') body = mainsView(L);
    else if (view === 'assess') body = assessView(ch, L, pid);
    else if (view === 'notes') body = notesView(pid);

    m.innerHTML = '<div class="reader"><nav class="r-nav" aria-label="Chapter navigation">' + nav + '</nav><div class="r-body"><article class="lesson" id="lessonEl">' + head + body + '</article></div><aside class="r-toc" id="rtoc" aria-label="On this page"></aside></div>';
    BEA.runAfter();
    document.title = L.title + ' · Bihar Exam Academy 2027';
    // headings → table of contents
    var hs = BEA.$$('#lessonEl .bh, #lessonEl h2, #lessonEl .ex-h .ex-t', m), toc = '<div class="small muted" style="margin-bottom:6px">On this page</div>';
    hs.forEach(function (h, i) { h.id = h.id || 'h' + i; toc += '<a href="javascript:void 0" data-jump="' + h.id + '"' + (h.classList.contains('ex-t') ? ' style="padding-left:10px;font-size:12px"' : '') + '>' + esc(h.textContent.slice(0, 70)) + '</a>'; });
    var sideInfo = '<div class="card" style="margin-top:14px;padding:10px"><div class="small"><strong>Mastery rule</strong></div><div class="small muted">' + esc(BEA.MASTERY_RULE) + '</div></div>';
    document.getElementById('rtoc').innerHTML = (hs.length ? toc : '') + sideInfo;
    BEA.$$('[data-jump]', m).forEach(function (a) { a.onclick = function () { var t = document.getElementById(a.getAttribute('data-jump')); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
    // highlights and find
    (S.highlights[pid] || []).forEach(function (h) { markText(document.getElementById('lessonEl'), h, 'hl'); });
    if (q.find) { var n = markText(document.getElementById('lessonEl'), q.find, 'find'); var first = BEA.$('mark.find', m); if (first) first.scrollIntoView({ block: 'center' }); else BEA.toast('"' + q.find + '" is not in this view.'); if (n > 1) BEA.toast(n + ' matches'); }
    wireReader(ch, L, pid, p, ti, base, bkKey, view, q);
    wirePosition(p, ti, view, base, L, resumed, nextCh);
    if (firstOpen && !quick) BEA.toast('Chapter opened. Mark each topic as read when you finish it.');
    else if (resumed) BEA.toast('Continuing where you stopped: topic ' + (ti + 1) + ' of ' + L.topics.length + '.');
  }

  function levelFilter(blocks, lvl) {
    if (lvl === 'all') return BEA.renderBlocks(blocks);
    return blocks.map(function (b) {
      if (b.t === 'example' && b.level > +lvl) return '<details class="card" style="margin:10px 0"><summary class="small">' + LVL[b.level] + ' example ' + esc(b.n || '') + ' hidden by your level filter — click to show</summary>' + BEA.renderBlock(b) + '</details>';
      return BEA.renderBlock(b);
    }).join('');
  }

  function learnView(ch, L, ti, p, base, lvl, nextCh) {
    var t = L.topics[ti], out = '';
    if (ti === 0 && L.intro) {
      var I = L.intro;
      out += '<section class="card" style="margin:14px 0"><h2 style="margin-top:0">About this chapter</h2><p>' + md(I.about) + '</p>' + (I.why ? '<p><strong>Why it matters for your exams:</strong> ' + md(I.why) + '</p>' : '') +
        (I.prereq ? '<p class="small"><strong>Before you start:</strong> ' + I.prereq.map(md).join('; ') + '</p>' : '') +
        (I.outcomes ? '<details open><summary><strong>Learning outcomes</strong> — after this chapter you can:</summary><ul>' + I.outcomes.map(function (o) { return '<li>' + md(o) + '</li>'; }).join('') + '</ul></details>' : '') + '</section>';
      if (L.verifiedNote) out += '<aside class="callout source"><div class="co-h">How this chapter was checked</div><div class="co-b">' + md(L.verifiedNote) + '</div></aside>';
      if (L.extNote) out += '<aside class="callout tip"><div class="co-h">Extension added by this platform</div><div class="co-b">' + md(L.extNote) + '</div></aside>';
    }
    if (lvl !== 'all' && t.level > +lvl) out += '<aside class="callout limit"><div class="co-h">' + LVL[t.level] + ' topic</div><div class="co-b">Your level filter is "' + (lvl == 1 ? 'Foundation only' : 'Up to exam level') + '". This topic is beyond it, but it is shown so nothing is hidden from the syllabus. Skip it on the first pass if you are short of time.</div></aside>';
    out += '<section class="topic"><div class="topic-head"><h2>' + esc(t.title) + '</h2>' + (t.level ? '<span class="lvl l' + t.level + ' level-chip">' + LVL[t.level] + '</span>' : '') + '<span class="small muted read-time">Topic ' + (ti + 1) + ' of ' + L.topics.length + ' · ≈ ' + readMin(t.blocks) + ' min</span></div>' + levelFilter(t.blocks || [], lvl) +
      (t.source ? '<p class="small muted">Source: ' + esc(t.source) + '</p>' : '') + '</section>';
    var qs = (L.practice || []).filter(function (x) { return x.topicId === t.id; });
    if (ch.kind === 'imported' && L.flashcards && L.flashcards.length) {
      var recall = L.flashcards.filter(function (card, j) { return j % L.topics.length === ti; });
      if (recall.length) out += '<section><h3>Chapter recall</h3><p class="small muted">Try answering from memory before opening each card.</p>' +
        recall.map(function (card) { return '<details class="recall-step"><summary>' + md(card.q) + '</summary><p>' + md(card.a) + '</p></details>'; }).join('') + '</section>';
    }
    if (qs.length) out += '<section><h3 class="bh">Check yourself: ' + qs.length + ' questions on this topic</h3>' + qs.map(function (x) { return BEA.questionCard(x, { src: 'practice' }); }).join('') + '</section>';
    out += '<div class="row" style="justify-content:space-between;margin:26px 0"><span>' + (ti > 0 ? '<a class="btn quiet" href="' + base + 't=' + (ti - 1) + '">← Previous</a>' : '') + '</span>' +
      '<button class="btn mark-read ' + (p.read[t.id] ? 'ghost' : '') + '" id="markRead">' + (p.read[t.id] ? '✓ Marked as read' : 'Mark this topic as read') + '</button>' +
      '<span>' + (ti < L.topics.length - 1 ? '<a class="btn" href="' + base + 't=' + (ti + 1) + '">Next →</a>' : (L.practice || []).some(function (x) { return x.type !== 'mains'; }) ? '<a class="btn" href="' + base + 'view=practice">Practice questions →</a>' : (nextCh ? '<a class="btn" href="#/learn/' + encodeURIComponent(nextCh.id) + '">Next chapter →</a>' : '')) + '</span></div>' +
      (ti === L.topics.length - 1 && nextCh ? '<p class="small muted" style="text-align:right">Next chapter: <a href="#/learn/' + encodeURIComponent(nextCh.id) + '">' + esc(nextCh.title) + '</a></p>' : '') +
      '<p class="small muted kbd-hint">Keys: ← previous topic · → next topic.</p>';
    return out;
  }

  function visualView(ch, L, lvl) {
    var out = '<p class="lead">Every diagram, flowchart, chart and interactive lab in this chapter in one place. Pictures first, then read the topic for the words.</p>';
    L.topics.forEach(function (t, i) {
      var bl = (t.blocks || []).filter(function (b) { return VISUAL.indexOf(b.t) >= 0; });
      if (bl.length) out += '<h2>' + esc(t.title) + '</h2>' + BEA.renderBlocks(bl) + '<p class="small"><a href="#/learn/' + encodeURIComponent(ch.id) + '?t=' + i + '">Read this topic →</a></p>';
    });
    var labs = labsFor(ch.id);
    if (labs.length) out += '<h2>Virtual labs for this chapter</h2><p class="small muted">Enter your own numbers; each lab shows every intermediate step.</p><div class="grid g3">' + labs.map(function (l) { return '<a class="card" href="#/labs/' + l.id + '" style="text-decoration:none;color:inherit"><h3 style="margin-top:0">' + esc(l.name) + '</h3><p class="small">' + esc(l.desc) + '</p></a>'; }).join('') + '</div>';
    return out;
  }

  function methodsView(L) {
    var out = '<p class="lead">How to solve questions on this chapter: formulas with their variables, step-by-step methods, how to recognise each question type, shortcuts and when they fail, and the usual mistakes.</p>';
    if (L.formulaSheet && L.formulaSheet.length) out += '<h2>Formula & rule sheet</h2><table class="data">' + L.formulaSheet.map(function (f) { return '<tr><th>' + md(f[0]) + '</th><td>' + md(f[1]) + '</td></tr>'; }).join('') + '</table>';
    L.topics.forEach(function (t, i) {
      var bl = (t.blocks || []).filter(isMethodBlock), ex = (t.blocks || []).filter(function (b) { return b.t === 'example' && (b.method || b.recognise); });
      if (!bl.length && !ex.length) return;
      out += '<h2>' + esc(t.title) + '</h2>' + BEA.renderBlocks(bl);
      if (ex.length) out += '<table class="data"><thead><tr><th>Solved example</th><th>How to recognise it</th><th>Method</th></tr></thead>' + ex.map(function (e) { return '<tr><td>' + esc((e.n ? e.n + ' ' : '') + (e.title || '')) + '</td><td>' + md(e.recognise || '—') + '</td><td>' + md(e.method || '—') + '</td></tr>'; }).join('') + '</table>';
    });
    return out;
  }

  function examplesView(L, lvl) {
    var out = '<p class="lead">Every solved example and practice set from this chapter in one place. Try each problem yourself before reading the steps.</p>';
    L.topics.forEach(function (t, i) {
      var bl = (t.blocks || []).filter(function (b) { return b.t === 'example' || b.t === 'practice'; });
      if (bl.length) out += '<h2>' + esc(t.title) + '</h2>' + levelFilter(bl, lvl);
    });
    return out;
  }

  function practiceView(L) {
    var qs = (L.practice || []).filter(function (x) { return x.type !== 'mains'; });
    if (!qs.length) return '<p class="empty">No practice questions in this chapter yet.</p>';
    var latest = BEA.latestAttempts(), done = qs.filter(function (x) { return latest[x.id]; }), ok = done.filter(function (x) { return latest[x.id].ok; }).length;
    return '<p class="lead">' + qs.length + ' questions. You have answered ' + done.length + ' (' + (done.length ? BEA.pct(ok, done.length) : 0) + '% correct in your latest attempts). Wrong answers go to your revision queue automatically.</p>' +
      '<div class="callout source"><div class="co-h">Question provenance</div><div class="co-b">Every question shows its origin. Questions written by AI for practice are labelled so; only questions from real BPSC papers with official keys are labelled PYQ.</div></div>' +
      '<div class="row"><a class="btn quiet sm" href="#/tests/new?kind=chapter&ch=' + encodeURIComponent(L.id === 'cs-dbms-normalization' ? 'DB.5' : L.id) + '">Take these as a timed test instead</a></div>' +
      qs.map(function (x, i) { return '<div class="small muted" style="margin-top:14px">Question ' + (i + 1) + (latest[x.id] ? (latest[x.id].ok ? ' · ✓ answered correctly before' : ' · ✗ wrong last time') : '') + '</div>' + BEA.questionCard(x, { src: 'practice' }); }).join('');
  }

  function pyqView(ch, L) {
    var E = L.exam || {}, out = '';
    if (E.prelims && E.prelims.length) out += '<h2>Prelims focus points</h2><ul>' + E.prelims.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>';
    if (E.mains && E.mains.length) out += '<h2>Likely Mains themes</h2><ul>' + E.mains.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>';
    if (E.focus) out += '<h2>Exam focus</h2>' + (Array.isArray(E.focus) ? '<ul>' + E.focus.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>' : '<p>' + md(E.focus) + '</p>');
    if (E.note) out += '<p class="small muted">' + md(E.note) + '</p>';
    var ids = E.pyqIds || [];
    if (ids.length) {
      out += '<h2>Real BPSC questions linked to this chapter (' + ids.length + ')</h2><div id="pyqList"><p class="muted">Loading questions…</p></div>';
      BEA.loadPyq().then(function () {
        var all = BEA.pyqQuestions(), byId = {}; all.forEach(function (x) { byId[x.id.slice(4)] = x; });
        var raw = {}; (BEA.data['pyq-prelims'] || []).forEach(function (x) { raw[x.id] = x; });
        var box = document.getElementById('pyqList'); if (!box) return;
        box.innerHTML = ids.map(function (id) {
          if (byId[id]) return BEA.questionCard(byId[id], { src: 'pyq' });
          if (raw[id]) return BEA.questionCard(BEA.pyqUnscored(raw[id]), { src: 'pyq' });
          return '<p class="small err">Question ' + esc(id) + ' was not found in the PYQ bank.</p>';
        }).join('');
      });
    } else if (ch.academy === 'cs' || ch.academy === 'ped' || ch.academy === 'lang' || /^L-/.test(ch.subject)) {
      out += '<aside class="callout tip"><div class="co-h">Practise with past papers</div><div class="co-b"><a href="#/pyq?tab=teacher">STET recall drills and TRE 3.0 final answer checker</a>. The counts below describe previous papers and do not predict the next paper.</div></aside>' + tallyFor(ch);
    } else out += '<p class="empty">No BPSC PYQs are linked to this chapter yet. Search the PYQ bank by keyword.</p><a class="btn quiet" href="#/pyq?f=' + encodeURIComponent(ch.title.split(/[:—(]/)[0].trim()) + '">Search PYQs for "' + esc(ch.title.split(/[:—(]/)[0].trim()) + '"</a>';
    return out || '<p class="empty">No exam-focus information for this chapter.</p>';
  }
  function tallyFor(ch) {
    var T = BEA.data['pyq-tally'];
    if (!T) { BEA.load('data/pyqs/stet-tre-tally.js').then(function () { var b = document.getElementById('pyqList-t'); if (b && BEA.data['pyq-tally']) b.innerHTML = tallyFor(ch); }); return '<div id="pyqList-t"></div>'; }
    var code = (BEA.cat.subjects[ch.subject] || {}).code;
    if (!code) return '';
    var rows = T.map(function (p) { return [p.name, (p.c && p.c[code]) || 0, p.n]; });
    return '<div id="pyqList-t"><h2>How often ' + esc(BEA.cat.subjects[ch.subject].name) + ' was asked</h2><table class="data"><thead><tr><th>Real paper</th><th>Questions on this subject</th><th>CS questions in paper</th></tr></thead>' + rows.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</table><p class="small muted">Each Computer Science question in these papers was classified by subject by hand in the earlier STET-TRE project (December 2026). Counts are per subject, not per chapter.</p></div>';
  }

  function revisionView(ch, L, pid) {
    var Sm = L.summary || {}, out = '<p class="lead">Read this page the day before a test and during spaced revision.</p>';
    if (Sm.points) out += '<h2>Key points</h2><ul>' + Sm.points.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>';
    if (L.formulaSheet) out += '<h2>Formula & rule sheet</h2><table class="data">' + L.formulaSheet.map(function (f) { return '<tr><th>' + md(f[0]) + '</th><td>' + md(f[1]) + '</td></tr>'; }).join('') + '</table>';
    if (Sm.terms) out += '<h2>Key terms</h2><dl class="terms">' + Sm.terms.map(function (x) { return '<div><dt>' + md(x[0]) + '</dt><dd>' + md(x[1]) + '</dd></div>'; }).join('') + '</dl>';
    if (Sm.dates) out += '<h2>Important dates</h2><ol class="timeline">' + Sm.dates.map(function (x) { return '<li><span class="tl-d">' + md(x[0]) + '</span><span class="tl-e">' + md(x[1]) + '</span></li>'; }).join('') + '</ol>';
    if (Sm.mnemonics) out += '<h2>Memory aids</h2><ul>' + Sm.mnemonics.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>';
    if (Sm.mistakes) out += '<h2>Common mistakes</h2><ul>' + Sm.mistakes.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>';
    Object.keys(Sm).forEach(function (k) { if (['points', 'terms', 'dates', 'mnemonics', 'mistakes'].indexOf(k) < 0 && Array.isArray(Sm[k]) && typeof Sm[k][0] === 'string') out += '<h2>' + esc(k[0].toUpperCase() + k.slice(1)) + '</h2><ul>' + Sm[k].map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>'; });
    if (!Sm.points && L.kind === 'quick') out += '<h2>Topic key points</h2>' + L.topics.map(function (t) { var p0 = (t.blocks || []).filter(function (b) { return b.t === 'p'; })[0]; return '<p><strong>' + esc(t.title) + ':</strong> ' + (p0 ? md(p0.text) : '—') + '</p>'; }).join('');
    var it = S.srs['l:' + pid];
    out += '<div class="card" style="margin-top:18px"><h3>Spaced revision of this chapter</h3>' + (it ? '<p>Next revision due: <strong>' + (it.retired ? 'finished all steps' : BEA.fmtDate(it.due)) + '</strong> (step ' + it.step + ' of ' + S.settings.srsSteps.length + ').</p>' : '<p>This chapter is not in your revision schedule yet. It is added automatically when you mark every topic as read.</p>') +
      '<div class="row"><button class="btn" id="revNow">I revised it now</button>' + (it ? '' : '<button class="btn quiet" id="revAdd">Add to revision schedule</button>') + '</div></div>';
    return out;
  }

  function flashView(L, ch) {
    var cards = L.flashcards || [];
    return '<p class="lead">' + cards.length + ' cards. Click a card to reveal the answer. Add them to spaced revision to be quizzed on the 1-3-7-14-30 day schedule.</p><div class="row"><button class="btn" id="fcAdd">Add all ' + cards.length + ' cards to revision</button><button class="btn quiet" id="fcShuffle">Shuffle</button></div>' +
      '<div id="fcStage" style="margin-top:14px"></div><div class="row" style="justify-content:space-between;margin-top:10px"><button class="btn quiet" id="fcPrev">← Previous</button><span id="fcPos" class="small"></span><button class="btn quiet" id="fcNext">Next →</button></div>' +
      '<details style="margin-top:18px"><summary>See all cards as a list</summary><table class="data">' + cards.map(function (c) { return '<tr><td>' + md(c.q) + '</td><td>' + md(c.a) + '</td></tr>'; }).join('') + '</table></details>';
  }

  function mainsView(L) {
    var list = (L.mainsPractice || []).concat((L.practice || []).filter(function (p) { return p.type === 'mains'; }));
    var out = '<p class="lead">Write your answer in the box (or on paper), then compare with the model answer or points and assess yourself honestly. Saved answers appear in Answer writing.</p>' +
      '<aside class="callout limit"><div class="co-h">About grading</div><div class="co-b">The app cannot grade descriptive answers reliably. Use the rubric checklist and, if possible, ask a teacher to check. Self-assessment is recorded only as your own judgement.</div></aside>';
    if (list.length) out += list.map(function (x, i) { return '<div class="small muted" style="margin-top:14px">Question ' + (i + 1) + (x.marks ? ' · ' + x.marks + ' marks' : '') + (x.words ? ' · ' + x.words + ' words' : '') + '</div>' + BEA.questionCard(Object.assign({ type: 'mains', label: x.label || 'Practice (AI-written model answer)' }, x), { src: 'mains' }); }).join('');
    if (L.exam && L.exam.mains && L.exam.mains.length) out += '<h2>Further themes to practise</h2><ul>' + L.exam.mains.map(function (x) { return '<li>' + md(x) + ' <a class="small" href="#/mains?q=' + encodeURIComponent(x) + '">write an answer</a></li>'; }).join('') + '</ul>';
    return out;
  }

  function assessView(ch, L, pid) {
    var n = (L.practice || []).map(BEA.normQ).filter(Boolean).length;
    var hist = S.tests.filter(function (t) { return t.chapter === ch.id; });
    return '<p class="lead">A timed, exam-style test on this chapter: ' + Math.min(n, 20) + ' auto-scored questions, 1 minute each' + (ch.exams.indexOf('TRE') >= 0 || ch.exams.indexOf('CCE') >= 0 ? ', with −1/3 negative marking (TRE/CCE style)' : '') + '. Results feed your analytics and mastery.</p>' +
      (n ? '<a class="btn" href="#/tests/new?kind=chapter&ch=' + encodeURIComponent(ch.id) + (pid.indexOf('~quick') > 0 ? '&quick=1' : '') + '">Start chapter test</a>' : '<p class="empty">This chapter has no auto-scorable questions yet.</p>') +
      (hist.length ? '<h2>Your previous attempts</h2><ul class="list">' + hist.map(function (t) { return '<li><a href="#/results/' + t.id + '">' + BEA.fmtDate(new Date(t.ts).toISOString()) + '</a><span>' + t.marks + '/' + t.max + ' · ' + Math.round(t.accuracy * 100) + '%</span></li>'; }).join('') + '</ul>' : '');
  }

  function notesView(pid) {
    var notes = S.notes[pid] || [], hls = S.highlights[pid] || [];
    return '<form id="noteForm"><label class="f" for="noteTxt">New note</label><textarea id="noteTxt" rows="4" style="width:100%" placeholder="Your own words: summary, doubt, mnemonic…"></textarea><button class="btn" style="margin-top:6px">Save note</button></form>' +
      '<h2>Saved notes (' + notes.length + ')</h2>' + (notes.length ? notes.map(function (n) { return '<div class="card" style="margin:8px 0"><div class="row" style="justify-content:space-between"><span class="small muted">' + new Date(n.ts).toLocaleString('en-IN') + '</span><button class="btn quiet sm" data-delnote="' + n.id + '">Delete</button></div><p style="white-space:pre-wrap">' + esc(n.text) + '</p></div>'; }).join('') : '<p class="empty">No notes yet.</p>') +
      '<h2>Highlights (' + hls.length + ')</h2>' + (hls.length ? '<ul>' + hls.map(function (h, i) { return '<li><mark>' + esc(h) + '</mark> <button class="btn quiet sm" data-delhl="' + i + '">Remove</button></li>'; }).join('') + '</ul>' : '<p class="empty">Select text in the lesson and press "Highlight selection".</p>');
  }

  function wireReader(ch, L, pid, p, ti, base, bkKey, view, q) {
    var $ = function (id) { return document.getElementById(id); };
    $('bkBtn').onclick = function () {
      if (S.bookmarks[bkKey]) delete S.bookmarks[bkKey]; else S.bookmarks[bkKey] = { title: L.title + ' — ' + L.topics[ti].title, href: base + 't=' + ti, ts: Date.now() };
      BEA.save(); this.textContent = S.bookmarks[bkKey] ? '★ Bookmarked' : '☆ Bookmark'; this.setAttribute('aria-pressed', !!S.bookmarks[bkKey]);
    };
    var font = function (d) { S.settings.font = Math.min(24, Math.max(14, S.settings.font + d)); document.documentElement.style.setProperty('--font', S.settings.font + 'px'); BEA.save(); };
    $('fMinus').onclick = function () { font(-1); }; $('fPlus').onclick = function () { font(1); };
    $('focusBtn').onclick = function () { var on = document.body.classList.toggle('focus'); this.textContent = on ? 'Exit focus mode' : 'Focus mode'; if (on) BEA.toast('Focus mode: press Esc to exit.'); };
    $('hlBtn').onclick = function () {
      var s = (window.getSelection() || '').toString().trim();
      if (!s || s.length < 3) { BEA.toast('Select some text in the lesson first.'); return; }
      if (s.length > 400) { BEA.toast('Please select a shorter passage (under 400 characters).'); return; }
      (S.highlights[pid] = S.highlights[pid] || []).push(s); BEA.save(); markText($('lessonEl'), s, 'hl'); window.getSelection().removeAllRanges(); BEA.toast('Highlighted. See all in Notes.');
    };
    $('lvlSel').onchange = function () { S.settings.level = this.value; BEA.save(); BEA.render(); };
    $('inFind').onsubmit = function (e) { e.preventDefault(); var v = $('inFindQ').value.trim(); BEA.go(base + 'view=' + view + '&t=' + ti + (v ? '&find=' + encodeURIComponent(v) : '')); };
    var mr = $('markRead');
    if (mr) mr.onclick = function () {
      var t = L.topics[ti];
      if (p.read[t.id]) { delete p.read[t.id]; } else p.read[t.id] = Date.now();
      var all = L.topics.every(function (x) { return p.read[x.id]; });
      if (all && !p.completed) { p.completed = Date.now(); BEA.srsAdd('l:' + pid, 'lesson', { ch: ch.id, quick: pid !== ch.id }); BEA.toast('Chapter complete! It is now in your spaced-revision schedule.'); }
      BEA.save(true);
      if (p.read[t.id] && ti < L.topics.length - 1) BEA.go(base + 't=' + (ti + 1)); else BEA.render();
    };
    var rn = $('revNow'); if (rn) rn.onclick = function () { BEA.srsAdd('l:' + pid, 'lesson', { ch: ch.id }); BEA.srsReview('l:' + pid, 'good'); BEA.updateChrome(); BEA.toast('Revision recorded.'); BEA.render(); };
    var ra = $('revAdd'); if (ra) ra.onclick = function () { BEA.srsAdd('l:' + pid, 'lesson', { ch: ch.id }); BEA.updateChrome(); BEA.render(); };
    // flashcards
    if (view === 'flashcards') {
      var cards = (L.flashcards || []).slice(), i = 0;
      var show = function () {
        if (!cards.length) { $('fcStage').innerHTML = '<p class="empty">No cards.</p>'; return; }
        var c = cards[i]; $('fcStage').innerHTML = '<div class="flash" tabindex="0" role="button" aria-label="Flashcard: click to reveal" id="fcCard"><div><div>' + md(c.q) + '</div><div class="a" hidden>' + md(c.a) + '</div></div></div>';
        $('fcPos').textContent = (i + 1) + ' / ' + cards.length;
        var flip = function () { BEA.$('#fcCard .a').hidden = !BEA.$('#fcCard .a').hidden; };
        $('fcCard').onclick = flip; $('fcCard').onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } };
      };
      $('fcPrev').onclick = function () { i = (i - 1 + cards.length) % cards.length; show(); };
      $('fcNext').onclick = function () { i = (i + 1) % cards.length; show(); };
      $('fcShuffle').onclick = function () { cards = BEA.shuffle(cards); i = 0; show(); };
      $('fcAdd').onclick = function () { var n = 0; (L.flashcards || []).forEach(function (c, k) { var id = 'c:' + ch.id + ':' + k; if (!S.srs[id]) { BEA.srsAdd(id, 'card', { q: c.q, a: c.a, ch: ch.id }); n++; } }); BEA.updateChrome(); BEA.toast(n ? n + ' cards added to revision (first review tomorrow).' : 'All cards are already in revision.'); };
      show();
    }
    // notes
    var nf = $('noteForm');
    if (nf) {
      nf.onsubmit = function (e) { e.preventDefault(); var t = $('noteTxt').value.trim(); if (!t) return; (S.notes[pid] = S.notes[pid] || []).push({ id: BEA.uid(), topic: ti, text: t, ts: Date.now() }); BEA.save(true); BEA.render(); };
      BEA.$$('[data-delnote]').forEach(function (b) { b.onclick = function () { if (!confirm('Delete this note?')) return; S.notes[pid] = S.notes[pid].filter(function (n) { return n.id !== b.getAttribute('data-delnote'); }); BEA.save(true); BEA.render(); }; });
      BEA.$$('[data-delhl]').forEach(function (b) { b.onclick = function () { S.highlights[pid].splice(+b.getAttribute('data-delhl'), 1); BEA.save(true); BEA.render(); }; });
    }
  }

  /* Saved reading position (topic and scroll) and arrow-key topic navigation. */
  function wirePosition(p, ti, view, base, L, resumed, nextCh) {
    if (BEA._readerOff) BEA._readerOff();
    var timer = null, hash = location.hash;
    var onScroll = function () {
      if (view !== 'learn' || location.hash !== hash) return;
      clearTimeout(timer); timer = setTimeout(function () { p.pos = { t: ti, y: Math.round(window.scrollY || 0) }; BEA.save(); }, 400);
    };
    var onKey = function (e) {
      if (view !== 'learn' || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      var tg = e.target && e.target.tagName; if (/INPUT|TEXTAREA|SELECT/.test(tg || '') || (e.target && e.target.isContentEditable)) return;
      if (e.key === 'ArrowLeft' && ti > 0) { e.preventDefault(); BEA.go(base + 't=' + (ti - 1)); }
      else if (e.key === 'ArrowRight' && ti < L.topics.length - 1) { e.preventDefault(); BEA.go(base + 't=' + (ti + 1)); }
    };
    window.addEventListener('scroll', onScroll, { passive: true }); document.addEventListener('keydown', onKey);
    BEA._readerOff = function () { window.removeEventListener('scroll', onScroll); document.removeEventListener('keydown', onKey); clearTimeout(timer); BEA._readerOff = null; };
    window.addEventListener('hashchange', function off() { if (!/^#\/learn\//.test(location.hash) && BEA._readerOff) BEA._readerOff(); window.removeEventListener('hashchange', off); });
    if (resumed && p.pos && p.pos.y) setTimeout(function () { window.scrollTo(0, p.pos.y); }, 50);
  }

  /* Wrap occurrences of text in <mark> inside root (text nodes only, safe). Returns the count. */
  function markText(root, text, cls) {
    if (!root || !text) return 0;
    var low = text.toLowerCase(), n = 0, walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (nd) { return nd.parentNode.closest('script,style,textarea,mark,header') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
    var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (nd) {
      var v = nd.nodeValue, at = v.toLowerCase().indexOf(low);
      if (at < 0) return;
      var frag = document.createDocumentFragment(), pos = 0;
      while (at >= 0) { frag.appendChild(document.createTextNode(v.slice(pos, at))); var mk = document.createElement('mark'); mk.className = cls; mk.textContent = v.slice(at, at + text.length); frag.appendChild(mk); n++; pos = at + text.length; at = v.toLowerCase().indexOf(low, pos); }
      frag.appendChild(document.createTextNode(v.slice(pos))); nd.parentNode.replaceChild(frag, nd);
    });
    return n;
  }
  BEA.markText = markText;

  /* ================= Virtual labs ================= */
  BEA.route('/labs', function () {
    var groups = {}; BEA.LABS.forEach(function (l) { (groups[l.group] = groups[l.group] || []).push(l); });
    main().innerHTML = '<div class="page"><h1>Virtual labs</h1><p class="lead">' + BEA.LABS.length + ' interactive simulators. Enter your own problem or pick a sample; every lab shows the intermediate steps so you can check your hand working — not just the answer. All calculations are verified by the automatic tests in <code>tests/tests.html</code>.</p>' +
      Object.keys(groups).map(function (g) { return '<h2>' + esc(g) + '</h2><div class="grid g3">' + groups[g].map(function (l) { return '<a class="card" href="#/labs/' + l.id + '" style="text-decoration:none;color:inherit"><h3 style="margin-top:0">' + esc(l.name) + '</h3><p class="small">' + esc(l.desc) + '</p>' + BEA.pills(l.exams) + '</a>'; }).join('') + '</div>'; }).join('') + '</div>';
  }, { nav: 'labs', title: 'Virtual labs' });
  BEA.route('/labs/([a-z0-9-]+)', function (id, q) {
    var l = BEA.LABS.filter(function (x) { return x.id === id; })[0], m = main();
    if (!l) { m.innerHTML = '<div class="page"><p>Unknown lab. <a href="#/labs">All labs</a></p></div>'; return; }
    m.innerHTML = '<div class="page"><div class="crumbs"><a href="#/labs">Virtual labs</a> › ' + esc(l.group) + '</div><h1>' + esc(l.name) + '</h1><p class="lead">' + esc(l.desc) + '</p><div id="labRoot"></div></div>';
    l.render(document.getElementById('labRoot'), q);
    document.title = l.name + ' · Bihar Exam Academy 2027';
  }, { nav: 'labs', title: 'Lab' });
})();
