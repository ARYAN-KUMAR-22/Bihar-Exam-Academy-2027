/* Lesson block renderer and interactive question cards. */
(function () {
  'use strict';
  var BEA = window.BEA, esc = BEA.esc, md = BEA.md;
  var CALLOUT = { fact: ['Key fact', 'i'], exam: ['Exam focus', '★'], bihar: ['Bihar link', 'B'], warn: ['Careful', '!'], tip: ['Tip', '✓'], source: ['Source', '§'],
    example: ['Worked example', '✎'], trap: ['Conceptual trap', '!'], shortcut: ['Exam shortcut', '⚡'], limit: ['Limit of the shortcut', '⚠'], analogy: ['Real-life analogy', '≈'], why: ['Why it works', '?'], mistake: ['Common mistake', '✗'], exception: ['Exception', '≠'], recognise: ['How to recognise this question type', '⌕'] };

  /* Small offline syntax highlighter: comments, strings, numbers, keywords. Text is escaped piece by piece. */
  var KW = {
    c: 'auto break case char const continue default do double else enum extern float for goto if int long register return short signed sizeof static struct switch typedef union unsigned void volatile while include define printf scanf malloc free NULL',
    java: 'abstract boolean break byte case catch char class continue default do double else extends final finally float for if implements import instanceof int interface long new null package private protected public return short static super switch this throw throws try void while true false String System',
    python: 'and as assert break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield print range len self',
    sql: 'select from where and or not insert into values update set delete create table alter drop primary key foreign references join inner left right full outer on group by having order asc desc distinct as in between like is null count sum avg min max union all exists view index grant revoke commit rollback savepoint unique check default',
    js: 'var let const function return if else for while do switch case break continue new this class extends import export from try catch finally throw typeof instanceof null undefined true false await async document window console'
  };
  KW.cpp = KW.c + ' class public private protected virtual friend template typename new delete this namespace using std cout cin endl bool true false try catch throw operator inline';
  KW.php = 'echo print if else elseif foreach as while for do switch case break continue function return new class public private protected static require require_once include include_once isset empty unset array null true false try catch finally throw die exit';
  KW.javascript = KW.js; KW.py = KW.python; KW.mysql = KW.sql;
  function highlight(code, lang) {
    code = String(code == null ? '' : code); lang = String(lang || '').toLowerCase();
    var words = KW[lang]; if (!words) return esc(code);
    var set = {}; words.split(' ').forEach(function (w) { set[lang === 'sql' || lang === 'mysql' ? w.toLowerCase() : w] = 1; });
    var cm = lang === 'python' || lang === 'py' ? /#[^\n]*/.source : lang === 'sql' || lang === 'mysql' ? /--[^\n]*|\/\*[\s\S]*?\*\//.source : /\/\/[^\n]*|\/\*[\s\S]*?\*\//.source;
    var re = new RegExp('(' + cm + ')|(' + /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/.source + ')|(' + /\b\d+(?:\.\d+)?\b/.source + ')|([A-Za-z_][A-Za-z0-9_]*)', 'g');
    var out = '', last = 0, m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index)); last = re.lastIndex;
      if (m[1]) out += '<span class="tk-c">' + esc(m[1]) + '</span>';
      else if (m[2]) out += '<span class="tk-s">' + esc(m[2]) + '</span>';
      else if (m[3]) out += '<span class="tk-n">' + esc(m[3]) + '</span>';
      else out += set[lang === 'sql' || lang === 'mysql' ? m[4].toLowerCase() : m[4]] ? '<span class="tk-k">' + esc(m[4]) + '</span>' : esc(m[4]);
    }
    return out + esc(code.slice(last));
  }
  BEA.highlight = highlight;

  BEA.renderBlocks = function (blocks) { return (blocks || []).map(BEA.renderBlock).join(''); };
  BEA.renderBlock = function (b) {
    switch (b.t) {
      case 'h': return '<h3 class="bh">' + md(b.text) + '</h3>';
      case 'h4': return '<h4 class="bh4">' + md(b.text) + '</h4>';
      case 'p': return '<p>' + md(b.text) + '</p>';
      case 'hinglish': return '<div class="hinglish"><span class="tag">Hinglish</span>' + md(b.text) + '</div>';
      case 'list': return (b.title ? '<div class="blk-title">' + md(b.title) + '</div>' : '') + (b.ordered ? '<ol>' : '<ul>') + b.items.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + (b.ordered ? '</ol>' : '</ul>');
      case 'table': return '<figure class="tbl-wrap">' + (b.title ? '<div class="blk-title">' + md(b.title) + '</div>' : '') + '<div class="tbl-scroll"><table><thead><tr>' + b.head.map(function (h) { return '<th>' + md(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        b.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return (i === 0 ? '<th scope="row">' : '<td>') + md(c) + (i === 0 ? '</th>' : '</td>'); }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' + (b.caption ? '<figcaption>' + md(b.caption) + '</figcaption>' : '') + '</figure>';
      case 'timeline': return '<ol class="timeline">' + b.items.map(function (x) { return '<li><span class="tl-d">' + md(x[0]) + '</span><span class="tl-e">' + md(x[1]) + '</span></li>'; }).join('') + '</ol>';
      case 'callout': var c = CALLOUT[b.kind] || CALLOUT.fact; return '<aside class="callout ' + esc(b.kind) + '"><div class="co-h"><span class="co-i" aria-hidden="true">' + c[1] + '</span>' + md(b.title || c[0]) + '</div><div class="co-b">' + md(b.text) + '</div></aside>';
      case 'terms': return '<dl class="terms">' + b.items.map(function (x) { return '<div><dt>' + md(x[0]) + '</dt><dd>' + md(x[1]) + '</dd></div>'; }).join('') + '</dl>';
      case 'cards': return '<div class="cards">' + b.items.map(function (x) { return '<div class="mini-card"><div class="mc-i">' + esc(x.icon || '') + '</div><div class="mc-t">' + md(x.title) + '</div><div class="mc-x">' + md(x.text) + '</div></div>'; }).join('') + '</div>';
      case 'flow': return flow(b);
      case 'tree': return '<figure class="tree-fig">' + (b.title ? '<div class="blk-title">' + md(b.title) + '</div>' : '') + '<ul class="tree">' + treeNode(b.root) + '</ul>' + (b.caption ? '<figcaption>' + md(b.caption) + '</figcaption>' : '') + '</figure>';
      case 'bars': return bars(b);
      case 'formula': return '<div class="formula"><div class="f-main">' + BEA.trusted(b.html) + '</div>' + (b.name ? '<div class="f-name">' + md(b.name) + '</div>' : '') +
        (b.vars ? '<table class="f-vars"><tbody>' + b.vars.map(function (v) { return '<tr><th>' + BEA.trusted(v[0]) + '</th><td>' + md(v[1]) + '</td></tr>'; }).join('') + '</tbody></table>' : '') + '</div>';
      case 'code': return '<figure class="code"><figcaption>' + esc(b.lang || 'code') + (b.title ? ' · ' + esc(b.title) : '') + '</figcaption><pre><code>' + highlight(b.code, b.lang) + '</code></pre></figure>';
      case 'svg': return '<figure class="svg-fig">' + (b.title ? '<div class="blk-title">' + md(b.title) + '</div>' : '') + BEA.trusted(b.svg) + (b.caption ? '<figcaption>' + md(b.caption) + '</figcaption>' : '') + '</figure>';
      case 'example': return example(b);
      case 'gantt': return gantt(b);
      case 'steps': return '<div class="steps">' + (b.title ? '<div class="blk-title">' + md(b.title) + '</div>' : '') + '<ol>' + b.items.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ol></div>';
      case 'check': return '<div class="check">' + BEA.questionCard(Object.assign({ id: 'check:' + b.id, label: 'Quick check' }, b.q), { compact: true, noRecord: true }) + '</div>';
      case 'lab': return '<div class="lab-embed"><div class="co-h">Try it in the lab</div><p>' + md(b.text || '') + '</p><a class="btn" href="#/labs/' + esc(b.lab) + (b.preset ? '?preset=' + encodeURIComponent(b.preset) : '') + '">Open ' + esc(b.name || 'lab') + ' →</a></div>';
      case 'practice': return '<div class="pset">' + (b.title ? '<div class="blk-title">' + md(b.title) + '</div>' : '') + b.items.map(function (q, i) { return BEA.problemCard(q, i + 1); }).join('') + '</div>';
      default: return '<p class="muted">[Unknown block ' + esc(b.t) + ']</p>';
    }
  };

  /* Gantt chart drawn from the scheduling engine itself, so a lesson's chart can never disagree with its numbers.
     b = { procs: [[id, at, bt, pr?], ...], algo (or 'MLFQ' with quanta), q, title, caption, table: true|false, expect: {...} checked by tests } */
  function gantt(b) {
    var r;
    try { var ps = b.procs.map(function (p) { return { id: p[0], at: p[1], bt: p[2], pr: p[3] || 0 }; }); r = b.algo === 'MLFQ' ? BEA.E.mlfq(ps, b.quanta) : BEA.E.schedule(ps, b.algo, b.q || 2); }
    catch (e) { return '<p class="muted">[Gantt chart could not be drawn: ' + esc(e.message) + ']</p>'; }
    var f2 = function (x) { return Math.round(x * 100) / 100; }, pri = b.algo.indexOf('PRI') >= 0;
    var g = '<div class="gantt" role="img" aria-label="Gantt chart: ' + esc(r.gantt.map(function (s) { return (s.id || 'idle') + ' ' + s.s + ' to ' + s.e; }).join(', ')) + '">' +
      r.gantt.map(function (s, i) { return '<div class="' + (s.id ? 'g-' + esc(String(s.id)) : 'idle') + '" style="flex:' + (s.e - s.s) + '">' + esc(s.id || 'idle') + (i === 0 ? '<span>' + s.s + '</span>' : '') + '<em>' + s.e + '</em></div>'; }).join('') + '</div>';
    var t = b.table === false ? '' : '<div class="tbl-scroll"><table><thead><tr><th>Process</th><th>AT</th><th>BT</th>' + (pri ? '<th>Priority</th>' : '') + '<th>CT</th><th>TAT</th><th>WT</th><th>RT</th></tr></thead><tbody>' +
      r.rows.map(function (x) { return '<tr><th scope="row">' + esc(x.id) + '</th><td>' + x.at + '</td><td>' + x.bt + '</td>' + (pri ? '<td>' + x.pr + '</td>' : '') + '<td>' + x.ct + '</td><td>' + x.tat + '</td><td>' + x.wt + '</td><td>' + x.rt + '</td></tr>'; }).join('') +
      '</tbody></table></div><p class="small">Average TAT ' + f2(r.avgTAT) + ' · Average WT ' + f2(r.avgWT) + ' · Average RT ' + f2(r.avgRT) + '</p>';
    return '<figure class="gantt-fig">' + (b.title ? '<div class="blk-title">' + md(b.title) + '</div>' : '') + g + t + (b.caption ? '<figcaption>' + md(b.caption) + '</figcaption>' : '') + '</figure>';
  }

  function treeNode(n) {
    return '<li><span class="tn">' + md(n.text) + (n.note ? ' <small>' + md(n.note) + '</small>' : '') + '</span>' +
      (n.children && n.children.length ? '<ul>' + n.children.map(treeNode).join('') + '</ul>' : '') + '</li>';
  }
  function bars(b) {
    var max = 0; b.items.forEach(function (it) { var s = it.parts.reduce(function (a, p) { return a + p[1]; }, 0); if (s > max) max = s; });
    var pal = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)'];
    return '<figure class="bars">' + (b.title ? '<div class="blk-title">' + md(b.title) + '</div>' : '') + b.items.map(function (it) {
      var s = it.parts.reduce(function (a, p) { return a + p[1]; }, 0);
      return '<div class="bar-row"><div class="bar-l">' + md(it.label) + '</div><div class="bar-t">' + it.parts.map(function (p, i) {
        return '<span class="bar-s" style="width:' + (100 * p[1] / max).toFixed(2) + '%;background:' + pal[i % 4] + '" title="' + esc(p[0] + ': ' + p[1]) + '"></span>';
      }).join('') + '</div><div class="bar-v">' + s.toLocaleString('en-IN') + (b.unit ? ' ' + esc(b.unit) : '') + (it.note ? ' <small>' + md(it.note) + '</small>' : '') + '</div></div>';
    }).join('') + (b.items[0] && b.items[0].parts.length > 1 ? '<div class="bar-key">' + b.items[0].parts.map(function (p, i) { return '<span><i style="background:' + pal[i % 4] + '"></i>' + esc(p[0]) + '</span>'; }).join('') + '</div>' : '') +
      (b.caption ? '<figcaption>' + md(b.caption) + '</figcaption>' : '') + '</figure>';
  }
  // Flowchart: layered layout (rank = longest path from a start node), arrows drawn in SVG after layout.
  function flow(b) {
    var id = 'fl' + BEA.uid(), rank = {}, nodes = b.nodes, edges = b.edges;
    nodes.forEach(function (n) { rank[n.id] = 0; });
    for (var k = 0; k < nodes.length; k++) edges.forEach(function (e) { if (rank[e[1]] < rank[e[0]] + 1) rank[e[1]] = rank[e[0]] + 1; });
    var rows = []; nodes.forEach(function (n) { (rows[rank[n.id]] = rows[rank[n.id]] || []).push(n); });
    BEA.after(function () { drawFlow(id, edges); });
    return '<figure class="flow" id="' + id + '">' + (b.title ? '<div class="blk-title">' + md(b.title) + '</div>' : '') + '<div class="fl-body"><svg class="fl-svg" aria-hidden="true"></svg>' +
      rows.map(function (r) { return '<div class="fl-row">' + r.map(function (n) { return '<div class="fl-n ' + esc(n.kind || 'step') + '" data-id="' + esc(n.id) + '">' + md(n.text) + '</div>'; }).join('') + '</div>'; }).join('') +
      '</div>' + (b.caption ? '<figcaption>' + md(b.caption) + '</figcaption>' : '') + '</figure>';
  }
  function drawFlow(id, edges) {
    var fig = document.getElementById(id); if (!fig) return;
    var body = fig.querySelector('.fl-body'), svg = fig.querySelector('.fl-svg'), br = body.getBoundingClientRect();
    if (!br.width) return;
    svg.setAttribute('width', br.width); svg.setAttribute('height', br.height);
    var out = '<defs><marker id="ah' + id + '" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs>';
    edges.forEach(function (e) {
      var a = body.querySelector('[data-id="' + e[0] + '"]'), c = body.querySelector('[data-id="' + e[1] + '"]'); if (!a || !c) return;
      var ra = a.getBoundingClientRect(), rc = c.getBoundingClientRect();
      var x1 = ra.left + ra.width / 2 - br.left, y1 = ra.bottom - br.top, x2 = rc.left + rc.width / 2 - br.left, y2 = rc.top - br.top;
      out += '<path d="M' + x1 + ',' + y1 + ' C' + x1 + ',' + (y1 + 18) + ' ' + x2 + ',' + (y2 - 18) + ' ' + x2 + ',' + (y2 - 2) + '" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#ah' + id + ')"/>';
      if (e[2]) out += '<text x="' + ((x1 + x2) / 2 + 4) + '" y="' + ((y1 + y2) / 2) + '" class="fl-lbl">' + esc(e[2]) + '</text>';
    });
    svg.innerHTML = out;
  }
  var afterQ = [];
  BEA.after = function (f) { afterQ.push(f); };
  BEA.runAfter = function () { var q = afterQ; afterQ = []; requestAnimationFrame(function () { q.forEach(function (f) { try { f(); } catch (e) { console.error(e); } }); }); };
  window.addEventListener('resize', function () { BEA.$$('.flow').forEach(function (f) { var ev = f._edges; }); });

  // Worked example: problem, method choice, numbered steps, answer, verification, alternative method, exam shortcut
  function example(b) {
    var lvl = { 1: 'Foundation', 2: 'Exam level', 3: 'Advanced' }[b.level] || '';
    return '<section class="example"><div class="ex-h"><span class="ex-tag">Solved example' + (b.n ? ' ' + esc(b.n) : '') + '</span>' + (lvl ? '<span class="lvl l' + b.level + '">' + lvl + '</span>' : '') + (b.title ? '<span class="ex-t">' + md(b.title) + '</span>' : '') + '</div>' +
      '<div class="ex-q">' + md(b.problem) + '</div>' +
      (b.recognise ? '<p class="ex-m"><strong>Recognise:</strong> ' + md(b.recognise) + '</p>' : '') +
      (b.method ? '<p class="ex-m"><strong>Method:</strong> ' + md(b.method) + '</p>' : '') +
      '<ol class="ex-steps">' + b.steps.map(function (s) { return '<li>' + (typeof s === 'string' ? md(s) : BEA.renderBlock(s)) + '</li>'; }).join('') + '</ol>' +
      '<div class="ex-ans"><strong>Answer:</strong> ' + md(b.answer) + '</div>' +
      (b.verify ? '<p class="ex-v"><strong>Check:</strong> ' + md(b.verify) + '</p>' : '') +
      (b.alt ? '<details class="ex-alt"><summary>Alternative method</summary><div>' + md(b.alt) + '</div></details>' : '') +
      (b.shortcut ? '<p class="ex-s"><strong>Exam shortcut:</strong> ' + md(b.shortcut) + '</p>' : '') + '</section>';
  }

  /* Practice problem with optional hint and full worked solution (for numericals) */
  BEA.problemCard = function (p, n) {
    var lvl = { E: 'Easy', M: 'Moderate', H: 'Difficult' }[p.difficulty] || '';
    return '<div class="problem"><div class="pr-h"><span class="pr-n">Problem ' + n + '</span>' + (lvl ? '<span class="diff ' + p.difficulty + '">' + lvl + '</span>' : '') + '</div><div class="pr-q">' + md(p.q) + '</div>' +
      (p.hint ? '<details><summary>Hint</summary><div>' + md(p.hint) + '</div></details>' : '') +
      '<details><summary>Full solution</summary><div class="pr-sol">' + (p.steps ? '<ol>' + p.steps.map(function (s) { return '<li>' + md(s) + '</li>'; }).join('') + '</ol>' : '') + '<p><strong>Answer:</strong> ' + md(p.answer) + '</p></div></details></div>';
  };

  /* Interactive question card. Works for mcq, tf, multi, ar, match, short, mains. Records attempts unless noRecord. */
  var registry = {};
  BEA.questionCard = function (q, opt) {
    opt = opt || {}; var cid = 'q' + BEA.uid(); registry[cid] = { q: q, opt: opt };
    var label = q.label || 'Practice', isPyq = /^PYQ/.test(label);
    var head = '<div class="qc-h"><span class="prov ' + (isPyq ? 'pyq' : 'ai') + '">' + esc(label) + '</span>' + (q.difficulty ? '<span class="diff ' + esc(q.difficulty) + '">' + ({ E: 'Easy', M: 'Moderate', H: 'Difficult' }[q.difficulty] || q.difficulty) + '</span>' : '') + (q.time ? '<span class="muted small">~' + q.time + ' s</span>' : '') + '</div>';
    var body = (q.passage ? '<details class="passage"><summary>Read the passage</summary><p>' + md(q.passage) + '</p></details>' : '') + '<div class="qc-q">' + md(q.q) + '</div>';
    var t = q.type || 'mcq';
    if (t === 'tf') { q = Object.assign({}, q, { options: ['True', 'False'], answer: q.answer ? 0 : 1, type: 'mcq' }); registry[cid].q = q; t = 'mcq'; }
    if (t === 'mcq' && BEA.shuffleQ) { q = BEA.shuffleQ(q); registry[cid].q = q; }
    if (t === 'short' || t === 'mains') {
      body += '<textarea class="qc-txt" rows="' + (t === 'mains' ? 8 : 3) + '" aria-label="Your answer" placeholder="Write your answer first, then reveal the model answer"></textarea>' +
        '<button class="btn" data-qc="reveal" data-cid="' + cid + '">Reveal model answer</button><div class="qc-fb" hidden>' +
        (q.modelAnswer ? '<div class="model"><strong>Model answer</strong><p>' + md(q.modelAnswer) + '</p></div>' : '') +
        (q.points ? '<div><strong>Points to cover</strong><ul>' + q.points.map(function (p) { return '<li>' + md(p) + '</li>'; }).join('') + '</ul></div>' : '') +
        '<div class="self"><span>How did you do?</span> <button class="btn sm" data-qc="self" data-ok="1" data-cid="' + cid + '">I covered it</button> <button class="btn sm ghost" data-qc="self" data-ok="0" data-cid="' + cid + '">I missed points</button></div></div>';
    } else {
      var multi = t === 'multi';
      body += '<div class="opts" role="' + (multi ? 'group' : 'radiogroup') + '">' + (q.options || []).map(function (o, i) {
        return '<label class="opt"><input type="' + (multi ? 'checkbox' : 'radio') + '" name="' + cid + '" value="' + i + '"><span class="ol">' + String.fromCharCode(65 + i) + '</span><span>' + md(o) + '</span></label>';
      }).join('') + '</div>' +
        (q.hint ? '<details class="qc-hint"><summary>Hint</summary>' + md(q.hint) + '</details>' : '') +
        (q.answer === null || q.answer === undefined ? (q.reviewNote ? '<aside class="callout warn"><div class="co-h">Answer key under review</div><div class="co-b">' + md(q.reviewNote) + '</div></aside>' : '<p class="muted small">No official answer key is available for this question, so it is not scored.</p>') : '<button class="btn" data-qc="check" data-cid="' + cid + '">Check answer</button>') + '<div class="qc-fb" hidden></div>';
    }
    return '<div class="qcard' + (opt.compact ? ' compact' : '') + '" id="' + cid + '">' + head + body + '</div>';
  };
  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-qc]'); if (!btn) return;
    var cid = btn.getAttribute('data-cid'), r = registry[cid]; if (!r) return;
    var card = document.getElementById(cid), q = r.q, fb = card.querySelector('.qc-fb'), act = btn.getAttribute('data-qc');
    if (act === 'reveal') { fb.hidden = false; btn.hidden = true; return; }
    if (act === 'self') { if (!r.opt.noRecord) BEA.recordAttempt(q, btn.getAttribute('data-ok') === '1', { src: 'practice', self: 1 }); fb.querySelector('.self').innerHTML = '<span class="muted">Recorded. ' + (btn.getAttribute('data-ok') === '1' ? 'Good.' : 'Added to your revision queue.') + '</span>'; return; }
    var picked = BEA.$$('input:checked', card).map(function (i) { return +i.value; });
    if (!picked.length) { BEA.toast('Choose an option first.'); return; }
    var ok, ans = q.answer;
    if (Array.isArray(ans)) ok = picked.length === ans.length && ans.every(function (a) { return picked.indexOf(a) >= 0; });
    else ok = picked[0] === ans;
    var correct = Array.isArray(ans) ? ans : [ans];
    BEA.$$('.opt', card).forEach(function (l, i) { l.classList.add(correct.indexOf(i) >= 0 ? 'right' : (picked.indexOf(i) >= 0 ? 'wrong' : 'dim')); l.querySelector('input').disabled = true; });
    fb.hidden = false;
    fb.innerHTML = '<div class="verdict ' + (ok ? 'ok' : 'bad') + '">' + (ok ? 'Correct' : 'Not correct — the answer is ' + correct.map(function (a) { return String.fromCharCode(65 + a); }).join(', ')) + '</div>' +
      (q.explain ? '<div class="explain">' + md(q.explain) + '</div>' : '') +
      (q.steps ? '<ol class="sol-steps">' + q.steps.map(function (s) { return '<li>' + md(s) + '</li>'; }).join('') + '</ol>' : '') +
      (q.why ? '<div class="why-wrong"><strong>Why the other options are wrong</strong><ul>' + q.why.map(function (w, i) { return w ? '<li><b>' + String.fromCharCode(65 + i) + '.</b> ' + md(w) + '</li>' : ''; }).join('') + '</ul></div>' : '') +
      (q.formula ? '<div class="small"><strong>Formula:</strong> ' + BEA.trusted(q.formula) + '</div>' : '');
    btn.hidden = true;
    if (!r.opt.noRecord) BEA.recordAttempt(q, ok, { src: r.opt.src || 'practice' });
    if (r.opt.onAnswer) r.opt.onAnswer(ok);
  });
})();
