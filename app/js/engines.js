/* Pure calculation engines used by the virtual labs and the test system.
   No DOM access here, so tests/tests.html can verify every function against known textbook answers. */
(function () {
  'use strict';
  var E = (window.BEA = window.BEA || {}).E = {};

  /* =============== Number systems =============== */
  var DIG = '0123456789ABCDEF';
  E.convertBase = function (input, from, to, fracDigits) {
    fracDigits = fracDigits == null ? 8 : fracDigits;
    var s = String(input).trim().toUpperCase(), neg = false, steps = [];
    if (s[0] === '-') { neg = true; s = s.slice(1); }
    if (!/^[0-9A-F]*(\.[0-9A-F]*)?$/.test(s) || s === '' || s === '.') throw new Error('Enter a number using digits 0–9 and A–F only.');
    var parts = s.split('.'), ip = parts[0] || '0', fp = parts[1] || '';
    (ip + fp).split('').forEach(function (c) { if (DIG.indexOf(c) >= from) throw new Error('Digit ' + c + ' is not allowed in base ' + from + '.'); });
    // Step 1: to decimal (positional value)
    var intVal = 0, terms = [];
    for (var i = 0; i < ip.length; i++) { var d = DIG.indexOf(ip[i]), pw = ip.length - 1 - i; intVal = intVal * from + d; terms.push(d + '×' + from + '^{' + pw + '}'); }
    var fracVal = 0;
    for (var j = 0; j < fp.length; j++) { var dd = DIG.indexOf(fp[j]); fracVal += dd / Math.pow(from, j + 1); terms.push(dd + '×' + from + '^{−' + (j + 1) + '}'); }
    if (from !== 10) steps.push('Positional value in base ' + from + ': ' + terms.join(' + ') + ' = ' + (intVal + fracVal) + ' (decimal)');
    // Step 2: decimal to target
    var outInt = '', divs = [];
    if (to === 10) outInt = String(intVal);
    else {
      var n = intVal;
      if (n === 0) outInt = '0';
      while (n > 0) { var r = n % to; divs.push(n + ' ÷ ' + to + ' = ' + Math.floor(n / to) + ', remainder ' + DIG[r]); outInt = DIG[r] + outInt; n = Math.floor(n / to); }
      if (divs.length) steps.push('Integer part — repeated division by ' + to + ' (read remainders bottom to top):\n' + divs.join('\n'));
    }
    var outFrac = '', muls = [], f = fracVal, exact = true;
    if (fp.length || fracVal) {
      if (to === 10) { outFrac = String(fracVal).split('.')[1] || ''; }
      else {
        for (var k = 0; k < fracDigits && f > 0; k++) { var prod = f * to, dg = Math.floor(prod + 1e-12); muls.push(f.toFixed(6).replace(/0+$/, '') + ' × ' + to + ' = ' + prod.toFixed(6).replace(/0+$/, '').replace(/\.$/, '') + ' → digit ' + DIG[dg]); outFrac += DIG[dg]; f = prod - dg; if (f < 1e-12) f = 0; }
        if (f > 0) exact = false;
        if (muls.length) steps.push('Fraction part — repeated multiplication by ' + to + ' (read digits top to bottom):\n' + muls.join('\n') + (exact ? '' : '\n(stopped after ' + fracDigits + ' digits: the fraction does not terminate in base ' + to + ')'));
      }
    }
    var out = (neg ? '-' : '') + outInt + (outFrac ? '.' + outFrac : '');
    return { result: out, decimal: (neg ? -1 : 1) * (intVal + fracVal), steps: steps, exact: exact };
  };
  // Shortcut grouping: binary <-> octal/hex
  E.groupBits = function (bin, size) {
    var s = bin.replace(/^0+(?=\d)/, ''); while (s.length % size) s = '0' + s;
    var g = []; for (var i = 0; i < s.length; i += size) g.push(s.slice(i, i + size));
    return g;
  };
  E.complements = function (value, bits) {
    var min = -Math.pow(2, bits - 1), max = Math.pow(2, bits - 1) - 1;
    if (value < min || value > max || Math.floor(value) !== value) throw new Error(bits + '-bit two’s complement holds integers from ' + min + ' to ' + max + '.');
    var mag = Math.abs(value).toString(2); while (mag.length < bits) mag = '0' + mag;
    var flip = mag.split('').map(function (b) { return b === '0' ? '1' : '0'; }).join('');
    var two = value < 0 ? ((Math.pow(2, bits) + value).toString(2)) : mag;
    while (two.length < bits) two = '0' + two;
    var ones = value < 0 ? flip : mag;
    var sm = value < 0 ? '1' + mag.slice(1) : mag;
    var okSM = Math.abs(value) <= max;
    return { magnitude: mag, signMagnitude: okSM ? sm : null, ones: value < 0 && value === min ? null : ones, twos: two,
      ranges: { unsigned: [0, Math.pow(2, bits) - 1], signMagnitude: [-(Math.pow(2, bits - 1) - 1), max], ones: [-(Math.pow(2, bits - 1) - 1), max], twos: [min, max] } };
  };
  E.addBinary = function (a, b) {
    if (!/^[01]+$/.test(a) || !/^[01]+$/.test(b)) throw new Error('Use only 0 and 1.');
    var n = Math.max(a.length, b.length); while (a.length < n) a = '0' + a; while (b.length < n) b = '0' + b;
    var carry = 0, out = '', carries = '';
    for (var i = n - 1; i >= 0; i--) { var s = +a[i] + +b[i] + carry; out = (s % 2) + out; carries = carry + carries; carry = s > 1 ? 1 : 0; }
    if (carry) out = '1' + out;
    return { sum: out, carryOut: carry, carries: carries };
  };

  /* =============== Boolean minimisation (Quine–McCluskey + exact cover) =============== */
  E.minimize = function (nv, minterms, dcs) {
    dcs = dcs || [];
    var lim = 1 << nv;
    minterms.concat(dcs).forEach(function (m) { if (m < 0 || m >= lim || m !== Math.floor(m)) throw new Error('Minterm ' + m + ' is out of range 0–' + (lim - 1) + ' for ' + nv + ' variables.'); });
    if (!minterms.length) return { sop: '0', pis: [], essential: [], cover: [] };
    var all = minterms.concat(dcs).filter(function (v, i, a) { return a.indexOf(v) === i; });
    if (minterms.filter(function (m) { return dcs.indexOf(m) < 0; }).length + dcs.length === lim && all.length === lim) return { sop: '1', pis: [], essential: [], cover: [] };
    var toStr = function (m) { var s = m.toString(2); while (s.length < nv) s = '0' + s; return s; };
    var groups = all.map(function (m) { return { t: toStr(m), ms: [m] }; }), primes = [];
    while (groups.length) {
      var next = [], used = {};
      for (var i = 0; i < groups.length; i++) for (var j = i + 1; j < groups.length; j++) {
        var a = groups[i].t, b = groups[j].t, diff = 0, pos = -1;
        for (var k = 0; k < nv; k++) if (a[k] !== b[k]) { diff++; pos = k; }
        if (diff === 1 && a[pos] !== '-' && b[pos] !== '-') {
          var t = a.slice(0, pos) + '-' + a.slice(pos + 1);
          used[i] = used[j] = true;
          if (!next.some(function (g) { return g.t === t; })) next.push({ t: t, ms: groups[i].ms.concat(groups[j].ms).sort(function (x, y) { return x - y; }) });
        }
      }
      groups.forEach(function (g, i) { if (!used[i] && !primes.some(function (p) { return p.t === g.t; })) primes.push(g); });
      groups = next;
    }
    var V = 'ABCDEFGH';
    var term = function (t) { var s = ''; for (var i = 0; i < nv; i++) if (t[i] === '1') s += V[i]; else if (t[i] === '0') s += V[i] + "'"; return s || '1'; };
    primes.forEach(function (p) { p.term = term(p.t); p.lits = p.t.replace(/-/g, '').length; });
    var need = minterms.filter(function (m) { return dcs.indexOf(m) < 0; });
    var essential = [];
    need.forEach(function (m) { var cov = primes.filter(function (p) { return p.ms.indexOf(m) >= 0; }); if (cov.length === 1 && essential.indexOf(cov[0]) < 0) essential.push(cov[0]); });
    var covered = {}; essential.forEach(function (p) { p.ms.forEach(function (m) { covered[m] = 1; }); });
    var left = need.filter(function (m) { return !covered[m]; });
    var rest = primes.filter(function (p) { return essential.indexOf(p) < 0 && p.ms.some(function (m) { return left.indexOf(m) >= 0; }); });
    var best = null;
    if (left.length) {
      if (rest.length > 18) throw new Error('Too many prime implicants for exact search.');
      for (var mask = 1; mask < (1 << rest.length); mask++) {
        var pick = rest.filter(function (p, i) { return mask & (1 << i); });
        if (!left.every(function (m) { return pick.some(function (p) { return p.ms.indexOf(m) >= 0; }); })) continue;
        var cost = [pick.length, pick.reduce(function (a, p) { return a + p.lits; }, 0)];
        if (!best || cost[0] < best.cost[0] || (cost[0] === best.cost[0] && cost[1] < best.cost[1])) best = { pick: pick, cost: cost };
      }
    }
    var cover = essential.concat(best ? best.pick : []);
    return { pis: primes, essential: essential, cover: cover, sop: cover.map(function (p) { return p.term; }).join(' + ') };
  };
  // Evaluate an SOP string like "AB' + C" for a minterm (used by tests to verify equivalence)
  E.evalSop = function (sop, nv, m) {
    if (sop === '1') return 1; if (sop === '0') return 0;
    var bits = {}; for (var i = 0; i < nv; i++) bits['ABCDEFGH'[i]] = (m >> (nv - 1 - i)) & 1;
    return sop.split('+').some(function (t) { t = t.trim(); return t.match(/[A-H]'?/g).every(function (l) { return l.length === 2 ? !bits[l[0]] : !!bits[l[0]]; }); }) ? 1 : 0;
  };
  E.kmapOrder = { 2: [0, 1], 3: [0, 1, 3, 2], 4: [0, 1, 3, 2] }; // Gray code order

  /* =============== CPU scheduling =============== */
  // procs: [{id, at, bt, pr}] ; algo: FCFS | SJF | SRTF | PRI | PPRI | RR | HRRN | LJF | LRTF ; q: time quantum. Lower priority number = higher priority.
  // HRRN: non-pre-emptive, highest response ratio (waiting + burst) / burst first. LJF: non-pre-emptive longest burst first.
  // LRTF: pre-emptive longest remaining time first, re-decided every time unit (integer bursts). Ties: earlier arrival, then input order.
  E.schedule = function (procs, algo, q) {
    if (!procs.length) throw new Error('Add at least one process.');
    procs.forEach(function (p) { if (!(p.bt > 0)) throw new Error('Burst time of ' + p.id + ' must be positive.'); if (!(p.at >= 0)) throw new Error('Arrival time of ' + p.id + ' must be 0 or more.'); });
    if (algo === 'RR' && !(q > 0)) throw new Error('Time quantum must be positive.');
    var P = procs.map(function (p, i) { return { id: p.id, at: +p.at, bt: +p.bt, pr: +(p.pr || 0), rem: +p.bt, idx: i, start: null, ct: null }; });
    var t = 0, gantt = [], done = 0, n = P.length;
    var push = function (id, s, e) { var last = gantt[gantt.length - 1]; if (last && last.id === id && last.e === s) last.e = e; else gantt.push({ id: id, s: s, e: e }); };
    var tie = function (a, b) { return a.at - b.at || a.idx - b.idx; };
    if (algo === 'RR') {
      var queue = [], arrived = {}, order = P.slice().sort(tie);
      var admit = function (upto) { order.forEach(function (p) { if (!arrived[p.idx] && p.at <= upto) { arrived[p.idx] = 1; queue.push(p); } }); };
      admit(t);
      while (done < n) {
        if (!queue.length) { var nx = order.filter(function (p) { return !arrived[p.idx]; })[0]; push(null, t, nx.at); t = nx.at; admit(t); continue; }
        var cur = queue.shift();
        if (cur.start === null) cur.start = t;
        var run = Math.min(q, cur.rem); push(cur.id, t, t + run); t += run; cur.rem -= run;
        admit(t); // processes that arrived during this slice join BEFORE the pre-empted one
        if (cur.rem > 0) queue.push(cur); else { cur.ct = t; done++; }
      }
    } else if (algo === 'LRTF') {
      P.forEach(function (p) { if (p.bt !== Math.floor(p.bt) || p.at !== Math.floor(p.at)) throw new Error('LRTF needs whole-number times.'); });
      while (done < n) {
        var rq = P.filter(function (p) { return p.at <= t && p.rem > 0; });
        if (!rq.length) { var na = Math.min.apply(null, P.filter(function (p) { return p.rem > 0; }).map(function (p) { return p.at; })); push(null, t, na); t = na; continue; }
        var lp = rq.sort(function (a, b) { return b.rem - a.rem || tie(a, b); })[0];
        if (lp.start === null) lp.start = t;
        push(lp.id, t, t + 1); t += 1; lp.rem -= 1;
        if (lp.rem === 0) { lp.ct = t; done++; }
      }
    } else {
      var preempt = algo === 'SRTF' || algo === 'PPRI';
      while (done < n) {
        var ready = P.filter(function (p) { return p.at <= t && p.rem > 0; });
        if (!ready.length) { var nxt = Math.min.apply(null, P.filter(function (p) { return p.rem > 0; }).map(function (p) { return p.at; })); push(null, t, nxt); t = nxt; continue; }
        var key = { FCFS: function (a, b) { return tie(a, b); }, SJF: function (a, b) { return a.bt - b.bt || tie(a, b); }, SRTF: function (a, b) { return a.rem - b.rem || tie(a, b); },
          PRI: function (a, b) { return a.pr - b.pr || tie(a, b); }, PPRI: function (a, b) { return a.pr - b.pr || tie(a, b); },
          LJF: function (a, b) { return b.bt - a.bt || tie(a, b); },
          HRRN: function (a, b) { var ra = (t - a.at + a.bt) / a.bt, rb = (t - b.at + b.bt) / b.bt; return rb - ra || tie(a, b); } }[algo];
        if (!key) throw new Error('Unknown algorithm');
        var c = ready.sort(key)[0];
        if (c.start === null) c.start = t;
        var runFor = c.rem;
        if (preempt) { var arrivals = P.filter(function (p) { return p.at > t && p.rem > 0; }).map(function (p) { return p.at; }); if (arrivals.length) runFor = Math.min(runFor, Math.min.apply(null, arrivals) - t); }
        push(c.id, t, t + runFor); t += runFor; c.rem -= runFor;
        if (c.rem === 0) { c.ct = t; done++; }
      }
    }
    var rows = P.map(function (p) { return { id: p.id, at: p.at, bt: p.bt, pr: p.pr, ct: p.ct, tat: p.ct - p.at, wt: p.ct - p.at - p.bt, rt: p.start - p.at }; });
    var avg = function (k) { return rows.reduce(function (a, r) { return a + r[k]; }, 0) / n; };
    var busy = gantt.filter(function (g) { return g.id !== null; }).reduce(function (a, g) { return a + g.e - g.s; }, 0);
    return { gantt: gantt, rows: rows, avgTAT: avg('tat'), avgWT: avg('wt'), avgRT: avg('rt'), makespan: t, utilisation: busy / (t - Math.min.apply(null, P.map(function (p) { return p.at; }))), throughput: n / t };
  };

  /* Multilevel feedback queue (Galvin's rules). quanta: e.g. [8, 16, 0] — 0 (or missing) on the last level means FCFS.
     Every process enters level 0. Using a full quantum sends it one level down. A process in a lower level is pre-empted
     as soon as a higher level has work; it then waits at the BACK of its own level with a fresh quantum.
     Arrivals at time t join their queue before a process moved at time t. Whole-number times only. */
  E.mlfq = function (procs, quanta) {
    var P = procs.map(function (p, i) { return { id: p.id, at: +p.at, bt: +p.bt, rem: +p.bt, idx: i, start: null, ct: null, lvl: 0, used: 0 }; });
    P.forEach(function (p) { if (p.bt !== Math.floor(p.bt) || p.at !== Math.floor(p.at) || p.bt <= 0) throw new Error('MLFQ needs whole-number arrival and burst times.'); });
    var L = quanta.length, Q = quanta.map(function () { return []; }), gantt = [], t = 0, done = 0, n = P.length, cur = null, arrived = 0;
    var order = P.slice().sort(function (a, b) { return a.at - b.at || a.idx - b.idx; });
    function admit() { while (arrived < n && order[arrived].at <= t) Q[0].push(order[arrived++]); }
    function push(id, s, e) { var g = gantt[gantt.length - 1]; if (g && g.id === id && g.e === s) g.e = e; else gantt.push({ id: id, s: s, e: e }); }
    admit();
    while (done < n) {
      var lv = -1; for (var i = 0; i < L; i++) if (Q[i].length) { lv = i; break; }
      if (cur && lv >= 0 && lv < cur.lvl) { cur.used = 0; Q[cur.lvl].push(cur); cur = null; }
      if (!cur) {
        lv = -1; for (i = 0; i < L; i++) if (Q[i].length) { lv = i; break; }
        if (lv < 0) { var nx = order[arrived].at; push(null, t, nx); t = nx; admit(); continue; }
        cur = Q[lv].shift();
      }
      if (cur.start === null) cur.start = t;
      push(cur.id, t, t + 1); t += 1; cur.rem -= 1; cur.used += 1;
      admit();
      var qq = quanta[cur.lvl];
      if (cur.rem === 0) { cur.ct = t; done++; cur = null; }
      else if (qq && cur.used >= qq) { cur.used = 0; cur.lvl = Math.min(cur.lvl + 1, L - 1); Q[cur.lvl].push(cur); cur = null; }
    }
    var rows = P.map(function (p) { return { id: p.id, at: p.at, bt: p.bt, ct: p.ct, tat: p.ct - p.at, wt: p.ct - p.at - p.bt, rt: p.start - p.at, lvl: p.lvl }; });
    var avg = function (k) { return rows.reduce(function (a, r) { return a + r[k]; }, 0) / n; };
    return { gantt: gantt, rows: rows, avgTAT: avg('tat'), avgWT: avg('wt'), avgRT: avg('rt'), makespan: t };
  };

  /* =============== Page replacement =============== */
  E.pageReplace = function (refs, frames, algo) {
    if (!(frames > 0)) throw new Error('Number of frames must be at least 1.');
    var F = [], loaded = [], lastUse = {}, steps = [], faults = 0;
    refs.forEach(function (p, i) {
      var hit = F.indexOf(p) >= 0, victim = null;
      if (!hit) {
        faults++;
        if (F.length < frames) { F.push(p); loaded.push(p); }
        else {
          if (algo === 'FIFO') victim = loaded.shift();
          else if (algo === 'LRU') victim = F.slice().sort(function (a, b) { return lastUse[a] - lastUse[b]; })[0];
          else if (algo === 'OPT') {
            var far = -1;
            F.forEach(function (f) { var nx = refs.indexOf(f, i + 1); var d = nx < 0 ? Infinity : nx; if (d > far || (d === far && d === Infinity && loaded.indexOf(f) < loaded.indexOf(victim))) { far = d; victim = f; } });
          } else throw new Error('Unknown algorithm');
          F[F.indexOf(victim)] = p;
          if (algo !== 'FIFO') loaded.splice(loaded.indexOf(victim), 1);
          loaded.push(p);
        }
      }
      lastUse[p] = i;
      steps.push({ ref: p, frames: F.slice(), hit: hit, victim: victim });
    });
    return { steps: steps, faults: faults, hits: refs.length - faults, hitRatio: (refs.length - faults) / refs.length };
  };

  /* =============== Banker's algorithm =============== */
  E.banker = function (alloc, max, avail) {
    var n = alloc.length, m = avail.length;
    var need = alloc.map(function (r, i) { return r.map(function (a, j) { var v = max[i][j] - a; if (v < 0) throw new Error('Allocation exceeds Max for P' + i + '.'); return v; }); });
    var work = avail.slice(), finish = alloc.map(function () { return false; }), seq = [], steps = [];
    var progress = true;
    while (progress) {
      progress = false;
      for (var i = 0; i < n; i++) {
        if (finish[i]) continue;
        var ok = need[i].every(function (v, j) { return v <= work[j]; });
        steps.push({ p: i, need: need[i].slice(), work: work.slice(), ok: ok });
        if (ok) { work = work.map(function (w, j) { return w + alloc[i][j]; }); finish[i] = true; seq.push(i); progress = true; steps[steps.length - 1].workAfter = work.slice(); }
      }
    }
    return { need: need, safe: seq.length === n, sequence: seq, steps: steps, finalWork: work };
  };
  E.bankerRequest = function (alloc, max, avail, p, req) {
    var need = max[p].map(function (v, j) { return v - alloc[p][j]; });
    if (req.some(function (r, j) { return r > need[j]; })) return { granted: false, reason: 'Request exceeds the remaining need of P' + p + ' (error condition).' };
    if (req.some(function (r, j) { return r > avail[j]; })) return { granted: false, reason: 'Not enough resources available now: P' + p + ' must wait.' };
    var a2 = alloc.map(function (r, i) { return i === p ? r.map(function (v, j) { return v + req[j]; }) : r.slice(); });
    var av2 = avail.map(function (v, j) { return v - req[j]; });
    var res = E.banker(a2, max, av2);
    return { granted: res.safe, reason: res.safe ? 'Pretend-allocation leaves a safe state: <' + res.sequence.map(function (i) { return 'P' + i; }).join(', ') + '>. Grant it.' : 'Pretend-allocation leaves an UNSAFE state: P' + p + ' must wait.', after: res };
  };

  /* =============== Disk scheduling =============== */
  E.disk = function (reqs, head, algo, opts) {
    opts = opts || {}; var size = opts.size || 200, dir = opts.dir || 'up', countJump = opts.countJump !== false;
    reqs.forEach(function (r) { if (r < 0 || r >= size) throw new Error('Cylinder ' + r + ' is outside 0–' + (size - 1) + '.'); });
    var order = [], pos = head, pend = reqs.slice(), path = [head], total = 0, jumps = 0;
    var up = pend.filter(function (r) { return r >= head; }).sort(function (a, b) { return a - b; });
    var down = pend.filter(function (r) { return r < head; }).sort(function (a, b) { return b - a; });
    if (algo === 'FCFS') order = pend;
    else if (algo === 'SSTF') { while (pend.length) { pend.sort(function (a, b) { return Math.abs(a - pos) - Math.abs(b - pos) || a - b; }); var nx = pend.shift(); order.push(nx); pos = nx; } }
    else if (algo === 'SCAN') order = dir === 'up' ? up.concat(down.length ? [size - 1] : []).concat(down) : down.concat(up.length ? [0] : []).concat(up);
    else if (algo === 'LOOK') order = dir === 'up' ? up.concat(down) : down.concat(up);
    else if (algo === 'CSCAN') order = dir === 'up' ? up.concat(down.length ? [size - 1, 0] : []).concat(down.slice().reverse()) : down.concat(up.length ? [0, size - 1] : []).concat(up.slice().reverse());
    else if (algo === 'CLOOK') order = dir === 'up' ? up.concat(down.slice().reverse()) : down.concat(up.slice().reverse());
    else throw new Error('Unknown algorithm');
    pos = head; var moves = [];
    order.forEach(function (c, i) {
      var d = Math.abs(c - pos), isJump = (algo === 'CSCAN' && ((c === 0 && pos === size - 1) || (c === size - 1 && pos === 0))) || (algo === 'CLOOK' && i > 0 && ((dir === 'up' && c < pos) || (dir === 'down' && c > pos)));
      if (isJump) { jumps += d; if (countJump) total += d; } else total += d;
      moves.push({ from: pos, to: c, d: d, jump: isJump }); pos = c; path.push(c);
    });
    return { order: order, path: path, total: total, jumpDistance: jumps, moves: moves };
  };

  /* =============== DBMS: functional dependencies =============== */
  // Attributes are single upper-case letters. FD text: "AB->C, C->D" (also accepts → and ;).
  E.parseFDs = function (text) {
    var fds = [];
    String(text).replace(/→/g, '->').split(/[,;\n]+/).forEach(function (s) {
      s = s.replace(/\s+/g, ''); if (!s) return;
      var p = s.split('->'); if (p.length !== 2 || !p[0] || !p[1]) throw new Error('Cannot read "' + s + '". Write FDs like AB->C.');
      if (!/^[A-Z]+$/.test(p[0] + p[1])) throw new Error('Use single capital letters as attribute names in "' + s + '".');
      fds.push({ l: uniq(p[0]), r: uniq(p[1]) });
    });
    return fds;
  };
  function uniq(s) { return s.split('').filter(function (c, i, a) { return a.indexOf(c) === i; }).sort().join(''); }
  function has(set, attrs) { return attrs.split('').every(function (c) { return set.indexOf(c) >= 0; }); }
  E.fdStr = function (f) { return f.l + '→' + f.r; };
  E.closure = function (attrs, fds) {
    var X = uniq(attrs), steps = [], changed = true;
    steps.push({ x: X, note: 'Start: ' + attrs + '⁺ = {' + X + '}' });
    while (changed) {
      changed = false;
      fds.forEach(function (f) {
        if (has(X, f.l) && !has(X, f.r)) { X = uniq(X + f.r); changed = true; steps.push({ x: X, fd: E.fdStr(f), note: 'Use ' + E.fdStr(f) + ' (since ' + f.l + ' ⊆ closure) → {' + X + '}' }); }
      });
    }
    return { closure: X, steps: steps };
  };
  E.candidateKeys = function (R, fds) {
    R = uniq(R);
    var lhs = fds.map(function (f) { return f.l; }).join(''), rhs = fds.map(function (f) { return f.r; }).join('');
    var must = R.split('').filter(function (a) { return rhs.indexOf(a) < 0; }).join('');            // never on a RHS -> in every key
    var never = R.split('').filter(function (a) { return rhs.indexOf(a) >= 0 && lhs.indexOf(a) < 0; }).join(''); // only on RHS -> in no key
    var middle = R.split('').filter(function (a) { return must.indexOf(a) < 0 && never.indexOf(a) < 0; });
    var keys = [], tried = [];
    var sub = function (size, start, acc) {
      if (acc.length === size) {
        var cand = uniq(must + acc.join(''));
        if (keys.some(function (k) { return has(cand, k); })) return; // superset of a key -> not minimal
        var c = E.closure(cand, fds).closure; tried.push({ set: cand, closure: c, key: c.length === R.length });
        if (c.length === R.length && has(c, R)) keys.push(cand);
        return;
      }
      for (var i = start; i < middle.length; i++) sub(size, i + 1, acc.concat(middle[i]));
    };
    for (var size = 0; size <= middle.length; size++) sub(size, 0, []);
    var prime = uniq(keys.join(''));
    return { keys: keys, must: must, never: never, middle: middle.join(''), tried: tried, prime: prime, nonPrime: R.split('').filter(function (a) { return prime.indexOf(a) < 0; }).join('') };
  };
  E.minimalCover = function (fds) {
    var steps = [], F = [];
    fds.forEach(function (f) { f.r.split('').forEach(function (a) { if (f.l.indexOf(a) < 0 && !F.some(function (g) { return g.l === f.l && g.r === a; })) F.push({ l: f.l, r: a }); }); });
    steps.push('1. Split right sides (and drop trivial parts): ' + F.map(E.fdStr).join(', '));
    F.forEach(function (f) {
      if (f.l.length < 2) return;
      f.l.split('').forEach(function (a) {
        if (f.l.length < 2 || f.l.indexOf(a) < 0) return;
        var smaller = f.l.replace(a, '');
        if (E.closure(smaller, F).closure.indexOf(f.r) >= 0) { steps.push('2. In ' + f.l + '→' + f.r + ', ' + a + ' is extraneous because ' + smaller + '⁺ already contains ' + f.r + ' → ' + smaller + '→' + f.r); f.l = smaller; }
      });
    });
    F = F.filter(function (f, i) { return F.findIndex(function (g) { return g.l === f.l && g.r === f.r; }) === i; });
    for (var i = F.length - 1; i >= 0; i--) {
      var others = F.filter(function (g, j) { return j !== i; });
      if (E.closure(F[i].l, others).closure.indexOf(F[i].r) >= 0) { steps.push('3. ' + E.fdStr(F[i]) + ' is redundant: ' + F[i].l + '⁺ without it still contains ' + F[i].r); F.splice(i, 1); }
    }
    steps.push('Minimal cover: ' + F.map(E.fdStr).join(', '));
    return { cover: F, steps: steps };
  };
  // Highest normal form (assuming atomic values = 1NF). Uses FDs as given (plus split RHS) — standard exam approach.
  E.normalForm = function (R, fds) {
    var ck = E.candidateKeys(R, fds), keys = ck.keys, prime = ck.prime, v2 = [], v3 = [], vb = [];
    var isSuper = function (X) { return E.closure(X, fds).closure.length === uniq(R).length; };
    fds.forEach(function (f) {
      f.r.split('').forEach(function (a) {
        if (f.l.indexOf(a) >= 0) return; // trivial part
        var fd = f.l + '→' + a;
        var sk = isSuper(f.l);
        if (!sk) vb.push(fd + ' (' + f.l + ' is not a superkey)');
        if (!sk && prime.indexOf(a) < 0) {
          v3.push(fd + ' (' + f.l + ' is not a superkey and ' + a + ' is non-prime)');
          var partial = keys.some(function (k) { return k.length > f.l.length && has(k, f.l); });
          if (partial) v2.push(fd + ' (' + f.l + ' is a proper part of key ' + keys.filter(function (k) { return has(k, f.l) && k !== f.l; })[0] + ', ' + a + ' is non-prime: partial dependency)');
        }
      });
    });
    var nf = v2.length ? '1NF' : v3.length ? '2NF' : vb.length ? '3NF' : 'BCNF';
    return { nf: nf, keys: keys, prime: prime, nonPrime: ck.nonPrime, violations: { '2NF': v2, '3NF': v3, 'BCNF': vb } };
  };
  E.losslessBinary = function (R1, R2, fds) {
    var common = R1.split('').filter(function (a) { return R2.indexOf(a) >= 0; }).join('');
    if (!common) return { lossless: false, common: '', reason: 'R1 ∩ R2 is empty, so the join is a cross product: lossy.' };
    var c = E.closure(common, fds).closure;
    var ok1 = has(c, R1), ok2 = has(c, R2);
    return { lossless: ok1 || ok2, common: common, closure: c, reason: ok1 || ok2 ? '(R1 ∩ R2)⁺ = {' + c + '} contains all of ' + (ok1 ? 'R1' : 'R2') + ', so R1 ∩ R2 is a key of it: lossless.' : '(R1 ∩ R2)⁺ = {' + c + '} is not a superkey of R1 or R2: lossy.' };
  };
  // Dependency preservation via the standard closure-restricted test (no need to compute F+).
  E.preserves = function (parts, fds) {
    var res = fds.map(function (f) {
      var Z = f.l, changed = true;
      while (changed) { changed = false; parts.forEach(function (Ri) { var inter = Z.split('').filter(function (a) { return Ri.indexOf(a) >= 0; }).join(''); var t = E.closure(inter, fds).closure.split('').filter(function (a) { return Ri.indexOf(a) >= 0; }).join(''); var nz = uniq(Z + t); if (nz !== Z) { Z = nz; changed = true; } }); }
      return { fd: E.fdStr(f), preserved: has(Z, f.r), z: Z };
    });
    return { all: res.every(function (r) { return r.preserved; }), detail: res };
  };
  // BCNF decomposition (textbook algorithm) — result is always lossless, not always dependency-preserving.
  E.bcnfDecompose = function (R, fds) {
    var out = [], steps = [], queue = [uniq(R)], guard = 0;
    while (queue.length && guard++ < 50) {
      var Ri = queue.shift(), bad = null;
      // test every subset X of Ri: X+ ∩ Ri  must be X or all of Ri
      var attrs = Ri.split('');
      for (var mask = 1; mask < (1 << attrs.length) - 1 && !bad; mask++) {
        var X = attrs.filter(function (a, i) { return mask & (1 << i); }).join('');
        var cl = E.closure(X, fds).closure.split('').filter(function (a) { return Ri.indexOf(a) >= 0; }).join('');
        if (cl !== X && cl.length < Ri.length) bad = { X: X, Y: cl.split('').filter(function (a) { return X.indexOf(a) < 0; }).join('') };
      }
      if (!bad) { out.push(Ri); steps.push(Ri + ' is in BCNF'); continue; }
      var R1 = uniq(bad.X + bad.Y), R2 = Ri.split('').filter(function (a) { return bad.Y.indexOf(a) < 0; }).join('');
      steps.push(Ri + ' violates BCNF because ' + bad.X + '→' + bad.Y + ' holds and ' + bad.X + ' is not a key of ' + Ri + ' → split into ' + R1 + ' and ' + R2);
      queue.push(R1, R2);
    }
    return { relations: out, steps: steps };
  };

  /* =============== Networks =============== */
  E.parseIP = function (s) {
    var p = String(s).trim().split('.'); if (p.length !== 4) throw new Error('An IPv4 address has 4 numbers separated by dots.');
    return p.map(function (x) { if (!/^\d{1,3}$/.test(x) || +x > 255) throw new Error('Each part must be 0–255 ("' + x + '").'); return +x; });
  };
  var toInt = function (o) { return ((o[0] << 24) >>> 0) + (o[1] << 16) + (o[2] << 8) + o[3]; };
  var toIP = function (n) { return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.'); };
  var bin8 = function (n) { var s = n.toString(2); while (s.length < 8) s = '0' + s; return s; };
  E.subnet = function (ip, prefix) {
    var o = E.parseIP(ip); prefix = +prefix;
    if (!(prefix >= 0 && prefix <= 32) || Math.floor(prefix) !== prefix) throw new Error('Prefix length must be 0–32.');
    var mask = prefix === 0 ? 0 : (0xFFFFFFFF << (32 - prefix)) >>> 0, a = toInt(o);
    var net = (a & mask) >>> 0, bc = (net | (~mask >>> 0)) >>> 0, size = Math.pow(2, 32 - prefix);
    var hosts = prefix === 32 ? 1 : prefix === 31 ? 2 : size - 2;
    var cls = o[0] < 128 ? 'A' : o[0] < 192 ? 'B' : o[0] < 224 ? 'C' : o[0] < 240 ? 'D (multicast)' : 'E (reserved)';
    var priv = o[0] === 10 || (o[0] === 172 && o[1] >= 16 && o[1] <= 31) || (o[0] === 192 && o[1] === 168);
    return { network: toIP(net), broadcast: toIP(bc), mask: toIP(mask), wildcard: toIP(~mask >>> 0), first: prefix >= 31 ? toIP(net) : toIP(net + 1), last: prefix >= 31 ? toIP(bc) : toIP(bc - 1),
      size: size, hosts: hosts, cls: cls, private: priv, binIP: o.map(bin8).join('.'), binMask: E.parseIP(toIP(mask)).map(bin8).join('.') };
  };
  E.subnetsFor = function (prefix, need) { var bits = 0; while (Math.pow(2, bits) < need) bits++; return { borrow: bits, newPrefix: prefix + bits, subnets: Math.pow(2, bits), hostsEach: Math.pow(2, 32 - prefix - bits) - 2 }; };
  E.crc = function (data, gen) {
    if (!/^[01]+$/.test(data) || !/^[01]+$/.test(gen)) throw new Error('Use only 0 and 1.');
    if (gen[0] !== '1' || gen.length < 2) throw new Error('Generator must start with 1 and have at least 2 bits.');
    var r = gen.length - 1, dividend = (data + Array(r + 1).join('0')).split('').map(Number), g = gen.split('').map(Number), steps = [];
    for (var i = 0; i <= dividend.length - g.length; i++) {
      if (dividend[i] === 1) { var before = dividend.slice(i, i + g.length).join(''); for (var j = 0; j < g.length; j++) dividend[i + j] ^= g[j]; steps.push({ at: i, before: before, xor: gen, after: dividend.slice(i, i + g.length).join('') }); }
    }
    var rem = dividend.slice(-r).join('');
    return { remainder: rem, codeword: data + rem, appended: data + Array(r + 1).join('0'), steps: steps, r: r };
  };
  E.crcCheck = function (received, gen) {
    var r = gen.length - 1, res = E.crc(received.slice(0, received.length - r), gen);
    var dividend = received.split('').map(Number), g = gen.split('').map(Number);
    for (var i = 0; i <= dividend.length - g.length; i++) if (dividend[i] === 1) for (var j = 0; j < g.length; j++) dividend[i + j] ^= g[j];
    var rem = dividend.slice(-r).join('');
    return { remainder: rem, ok: !/1/.test(rem) };
  };
  // Hamming code, even parity. Positions numbered 1..n from the LEFT; parity bits at 1,2,4,8...
  E.hammingEncode = function (data) {
    if (!/^[01]+$/.test(data)) throw new Error('Use only 0 and 1.');
    var m = data.length, r = 0; while (Math.pow(2, r) < m + r + 1) r++;
    var n = m + r, code = [], di = 0, steps = [];
    for (var pos = 1; pos <= n; pos++) code[pos] = (pos & (pos - 1)) === 0 ? null : +data[di++];
    for (var k = 0; k < r; k++) {
      var p = 1 << k, cover = [], ones = 0;
      for (var q = 1; q <= n; q++) if ((q & p) && q !== p) { cover.push(q); ones += code[q]; }
      code[p] = ones % 2; steps.push('P' + p + ' checks positions ' + cover.join(',') + ' → ' + ones + ' ones → P' + p + ' = ' + code[p]);
    }
    return { code: code.slice(1).join(''), r: r, n: n, steps: steps };
  };
  E.hammingDecode = function (word) {
    if (!/^[01]+$/.test(word)) throw new Error('Use only 0 and 1.');
    var n = word.length, b = [null].concat(word.split('').map(Number)), syn = 0, steps = [];
    for (var p = 1; p <= n; p <<= 1) { var ones = 0, cover = []; for (var q = 1; q <= n; q++) if (q & p) { ones += b[q]; cover.push(q); } steps.push('Check P' + p + ' over ' + cover.join(',') + ': ' + ones + ' ones → ' + (ones % 2 ? 'odd (fails, add ' + p + ')' : 'even (ok)')); if (ones % 2) syn += p; }
    var fixed = word;
    if (syn && syn <= n) { b[syn] ^= 1; fixed = b.slice(1).join(''); }
    var data = ''; for (var i = 1; i <= n; i++) if ((i & (i - 1)) !== 0) data += b[i];
    return { syndrome: syn, errorAt: syn || null, corrected: fixed, data: data, steps: steps };
  };
  E.delays = function (o) { // o: {L bits, R bps, d metres, s m/s}
    var tt = o.L / o.R, tp = o.d / o.s, a = tp / tt;
    return { transmission: tt, propagation: tp, a: a, swEfficiency: 1 / (1 + 2 * a), rtt: 2 * tp };
  };

  /* =============== Data structures & algorithms =============== */
  E.sortTrace = function (arr, algo) {
    var a = arr.slice(), passes = [], cmp = 0, sw = 0, n = a.length;
    if (algo === 'bubble') for (var i = 0; i < n - 1; i++) { var swapped = false; for (var j = 0; j < n - 1 - i; j++) { cmp++; if (a[j] > a[j + 1]) { var t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; sw++; swapped = true; } } passes.push(a.slice()); if (!swapped) break; }
    else if (algo === 'selection') for (var s = 0; s < n - 1; s++) { var mi = s; for (var k = s + 1; k < n; k++) { cmp++; if (a[k] < a[mi]) mi = k; } if (mi !== s) { var t2 = a[s]; a[s] = a[mi]; a[mi] = t2; sw++; } passes.push(a.slice()); }
    else if (algo === 'insertion') for (var x = 1; x < n; x++) { var key = a[x], y = x - 1; while (y >= 0) { cmp++; if (a[y] > key) { a[y + 1] = a[y]; sw++; y--; } else break; } a[y + 1] = key; passes.push(a.slice()); }
    else throw new Error('Unknown algorithm');
    return { passes: passes, sorted: a, comparisons: cmp, swaps: sw };
  };
  E.bst = function (keys, avl) {
    var log = [];
    var h = function (n) { return n ? n.h : 0; }, upd = function (n) { n.h = 1 + Math.max(h(n.l), h(n.r)); };
    var rotR = function (y) { var x = y.l; y.l = x.r; x.r = y; upd(y); upd(x); return x; }, rotL = function (x) { var y = x.r; x.r = y.l; y.l = x; upd(x); upd(y); return y; };
    var ins = function (n, k) {
      if (!n) return { k: k, l: null, r: null, h: 1 };
      if (k < n.k) n.l = ins(n.l, k); else if (k > n.k) n.r = ins(n.r, k); else { log.push(k + ' is a duplicate: ignored'); return n; }
      upd(n); if (!avl) return n;
      var bf = h(n.l) - h(n.r);
      if (bf > 1 && k < n.l.k) { log.push('Insert ' + k + ': node ' + n.k + ' has balance +2 (LL case) → right rotation at ' + n.k); return rotR(n); }
      if (bf < -1 && k > n.r.k) { log.push('Insert ' + k + ': node ' + n.k + ' has balance −2 (RR case) → left rotation at ' + n.k); return rotL(n); }
      if (bf > 1 && k > n.l.k) { log.push('Insert ' + k + ': node ' + n.k + ' has balance +2 (LR case) → left rotation at ' + n.l.k + ', then right rotation at ' + n.k); n.l = rotL(n.l); return rotR(n); }
      if (bf < -1 && k < n.r.k) { log.push('Insert ' + k + ': node ' + n.k + ' has balance −2 (RL case) → right rotation at ' + n.r.k + ', then left rotation at ' + n.k); n.r = rotR(n.r); return rotL(n); }
      return n;
    };
    var root = null; keys.forEach(function (k) { root = ins(root, k); });
    var pre = [], ino = [], post = [], lvl = [];
    (function walk(n) { if (!n) return; pre.push(n.k); walk(n.l); ino.push(n.k); walk(n.r); post.push(n.k); })(root);
    var qq = root ? [root] : []; while (qq.length) { var c = qq.shift(); lvl.push(c.k); if (c.l) qq.push(c.l); if (c.r) qq.push(c.r); }
    return { root: root, pre: pre, in: ino, post: post, level: lvl, height: h(root), log: log };
  };
  E.parseGraph = function (text, directed) {
    var adj = {}, edges = [];
    String(text).split(/[\n,;]+/).forEach(function (line) {
      line = line.trim(); if (!line) return;
      var m = line.match(/^([A-Za-z0-9]+)\s*-+>?\s*([A-Za-z0-9]+)\s*(-?\d+(\.\d+)?)?$/);
      if (!m) throw new Error('Cannot read edge "' + line + '". Write edges like A-B 4.');
      var w = m[3] === undefined ? 1 : +m[3];
      edges.push({ u: m[1], v: m[2], w: w });
      (adj[m[1]] = adj[m[1]] || []).push({ v: m[2], w: w }); adj[m[2]] = adj[m[2]] || [];
      if (!directed) adj[m[2]].push({ v: m[1], w: w });
    });
    Object.keys(adj).forEach(function (k) { adj[k].sort(function (a, b) { return a.v < b.v ? -1 : a.v > b.v ? 1 : 0; }); });
    return { adj: adj, edges: edges, nodes: Object.keys(adj).sort() };
  };
  E.bfs = function (g, s) { var seen = {}, q = [s], order = []; seen[s] = 1; while (q.length) { var u = q.shift(); order.push(u); g.adj[u].forEach(function (e) { if (!seen[e.v]) { seen[e.v] = 1; q.push(e.v); } }); } return order; };
  E.dfs = function (g, s) { var seen = {}, order = []; (function go(u) { seen[u] = 1; order.push(u); g.adj[u].forEach(function (e) { if (!seen[e.v]) go(e.v); }); })(s); return order; };
  E.dijkstra = function (g, s) {
    if (g.edges.some(function (e) { return e.w < 0; })) throw new Error('Dijkstra’s algorithm does not work with negative edge weights (use Bellman–Ford).');
    var dist = {}, prev = {}, done = {}, steps = [];
    g.nodes.forEach(function (n) { dist[n] = Infinity; }); dist[s] = 0;
    for (var i = 0; i < g.nodes.length; i++) {
      var u = null; g.nodes.forEach(function (n) { if (!done[n] && (u === null || dist[n] < dist[u])) u = n; });
      if (u === null || dist[u] === Infinity) break;
      done[u] = 1;
      g.adj[u].forEach(function (e) { if (dist[u] + e.w < dist[e.v]) { dist[e.v] = dist[u] + e.w; prev[e.v] = u; } });
      var snap = {}; g.nodes.forEach(function (n) { snap[n] = dist[n]; });
      steps.push({ pick: u, dist: snap });
    }
    var paths = {}; g.nodes.forEach(function (n) { if (dist[n] === Infinity) return; var p = [n]; while (prev[p[0]]) p.unshift(prev[p[0]]); paths[n] = p; });
    return { dist: dist, paths: paths, steps: steps };
  };
  E.prim = function (g, s) {
    var inT = {}, tree = [], total = 0; inT[s] = 1;
    while (Object.keys(inT).length < g.nodes.length) {
      var best = null;
      Object.keys(inT).forEach(function (u) { g.adj[u].forEach(function (e) { if (!inT[e.v] && (!best || e.w < best.w || (e.w === best.w && (u + e.v) < (best.u + best.v)))) best = { u: u, v: e.v, w: e.w }; }); });
      if (!best) break; inT[best.v] = 1; tree.push(best); total += best.w;
    }
    return { tree: tree, total: total, spanning: tree.length === g.nodes.length - 1 };
  };
  E.kruskal = function (g) {
    var parent = {}; g.nodes.forEach(function (n) { parent[n] = n; });
    var find = function (x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
    var sorted = g.edges.slice().sort(function (a, b) { return a.w - b.w || ((a.u + a.v) < (b.u + b.v) ? -1 : 1); }), tree = [], steps = [], total = 0;
    sorted.forEach(function (e) { var a = find(e.u), b = find(e.v); if (a !== b) { parent[a] = b; tree.push(e); total += e.w; steps.push(e.u + '-' + e.v + ' (' + e.w + '): accepted'); } else steps.push(e.u + '-' + e.v + ' (' + e.w + '): rejected — would form a cycle'); });
    return { tree: tree, total: total, steps: steps, spanning: tree.length === g.nodes.length - 1 };
  };
  E.evalPostfix = function (expr) {
    var st = [], steps = [];
    expr.trim().split(/\s+/).forEach(function (tk) {
      if (/^-?\d+(\.\d+)?$/.test(tk)) { st.push(+tk); steps.push('push ' + tk + '   stack: [' + st.join(', ') + ']'); return; }
      if (st.length < 2) throw new Error('Not enough operands before "' + tk + '".');
      var b = st.pop(), a = st.pop(), r = { '+': a + b, '-': a - b, '*': a * b, '/': a / b, '^': Math.pow(a, b) }[tk];
      if (r === undefined) throw new Error('Unknown operator ' + tk);
      st.push(r); steps.push('pop ' + b + ', pop ' + a + ' → ' + a + ' ' + tk + ' ' + b + ' = ' + r + '   stack: [' + st.join(', ') + ']');
    });
    if (st.length !== 1) throw new Error('Expression leaves ' + st.length + ' values on the stack.');
    return { value: st[0], steps: steps };
  };
  E.infixToPostfix = function (expr) {
    var prec = { '^': 3, '*': 2, '/': 2, '+': 1, '-': 1 }, out = [], st = [], steps = [];
    var tokens = expr.replace(/\s+/g, '').match(/[A-Za-z0-9]+|[-+*/^()]/g) || [];
    tokens.forEach(function (t) {
      if (/^[A-Za-z0-9]+$/.test(t)) out.push(t);
      else if (t === '(') st.push(t);
      else if (t === ')') { while (st.length && st[st.length - 1] !== '(') out.push(st.pop()); if (!st.length) throw new Error('Unbalanced brackets.'); st.pop(); }
      else { while (st.length && st[st.length - 1] !== '(' && (prec[st[st.length - 1]] > prec[t] || (prec[st[st.length - 1]] === prec[t] && t !== '^'))) out.push(st.pop()); st.push(t); }
      steps.push({ tok: t, stack: st.join(' '), out: out.join(' ') });
    });
    while (st.length) { var o = st.pop(); if (o === '(') throw new Error('Unbalanced brackets.'); out.push(o); }
    return { postfix: out.join(' '), steps: steps };
  };

  /* =============== Computer architecture =============== */
  E.log2 = function (n) { var l = Math.log2(n); if (Math.abs(l - Math.round(l)) > 1e-9) throw new Error(n + ' is not a power of 2.'); return Math.round(l); };
  E.cacheSplit = function (o) { // o: {addrBits | memBytes, cacheBytes, blockBytes, ways (1 = direct, 0 = fully assoc.)}
    var addr = o.addrBits || E.log2(o.memBytes), lines = o.cacheBytes / o.blockBytes;
    if (lines < 1 || Math.floor(lines) !== lines) throw new Error('Cache size must be a multiple of block size.');
    var ways = o.ways === 0 ? lines : o.ways, sets = lines / ways;
    if (Math.floor(sets) !== sets) throw new Error('Number of lines must be divisible by associativity.');
    var off = E.log2(o.blockBytes), idx = E.log2(sets), tag = addr - idx - off;
    if (tag < 0) throw new Error('Address is too short for this cache.');
    return { addrBits: addr, lines: lines, sets: sets, offset: off, index: idx, tag: tag, tagStorageBits: tag * lines };
  };
  E.emat = function (h, tc, tm, mode) { return mode === 'simultaneous' ? h * tc + (1 - h) * tm : h * tc + (1 - h) * (tc + tm); };
  E.cpu = function (o) { // {ic, cpi, clockHz}
    var time = o.ic * o.cpi / o.clockHz; return { time: time, mips: o.clockHz / (o.cpi * 1e6) };
  };
  E.pipeline = function (k, n, tp, tn) { // k stages, n tasks, tp stage time (pipelined), tn non-pipelined time per task
    tn = tn || k * tp; var piped = (k + n - 1) * tp, non = n * tn;
    return { pipelined: piped, nonPipelined: non, speedup: non / piped, maxSpeedup: tn / tp, efficiency: (non / piped) / k, throughput: n / piped };
  };

  /* =============== Data converters and logic families (DL chapter "cs-dl-converters") =============== */
  function rnd(x) { return Math.round(x * 1e9) / 1e9; }
  function bin(n, bits) { var b = n.toString(2); while (b.length < bits) b = '0' + b; return b; }
  // D/A: mode 'ref' → step = Vref / 2^n (R-2R or weighted ladder driven by Vref);
  //      mode 'fs'  → the full-scale output (all 1s) is given, so step = Vfs / (2^n − 1).
  E.dac = function (bits, v, code, mode) {
    bits = +bits; v = +v; if (!(bits >= 1 && bits <= 24)) throw new Error('Bits must be 1–24.');
    var levels = Math.pow(2, bits), c = typeof code === 'string' ? parseInt(code, 2) : +code;
    if (typeof code === 'string' && !/^[01]+$/.test(code)) throw new Error('Digital input must be binary (0 and 1 only).');
    if (!(c >= 0 && c < levels)) throw new Error('Input does not fit in ' + bits + ' bits.');
    var step = mode === 'fs' ? v / (levels - 1) : v / levels, fs = step * (levels - 1), out = step * c, steps = [];
    steps.push(mode === 'fs' ? 'Step size = V_FS / (2^n − 1) = ' + v + ' / ' + (levels - 1) + ' = ' + rnd(step) + ' V' : 'Step size (1 LSB) = V_ref / 2^n = ' + v + ' / ' + levels + ' = ' + rnd(step) + ' V');
    steps.push('Digital input ' + bin(c, bits) + ' = ' + c + ' in decimal');
    steps.push('V_out = step × D = ' + rnd(step) + ' × ' + c + ' = ' + rnd(out) + ' V');
    return { step: rnd(step), out: rnd(out), fullScale: rnd(fs), pctResolution: rnd(100 / (levels - 1)), levels: levels, code: c, steps: steps };
  };
  // A/D: input range 0 … Vref, step = Vref / 2^n. 'trunc' (most ADCs, and SAR) or 'round'.
  E.adc = function (bits, vref, vin, mode) {
    bits = +bits; vref = +vref; vin = +vin; var levels = Math.pow(2, bits), step = vref / levels;
    if (!(vin >= 0)) throw new Error('Input voltage must be 0 or more.');
    var raw = vin / step, c = mode === 'round' ? Math.round(raw) : Math.floor(rnd(raw)), clipped = false;
    if (c > levels - 1) { c = levels - 1; clipped = true; }
    return { step: rnd(step), ratio: rnd(raw), code: c, binary: bin(c, bits), quantError: rnd(vin - c * step), clipped: clipped, maxQuantError: rnd(mode === 'round' ? step / 2 : step) };
  };
  // Successive approximation: try each bit from the MSB; keep it if the DAC output ≤ Vin.
  E.sar = function (bits, step, vin) {
    bits = +bits; step = +step; vin = +vin; var code = 0, trace = [];
    for (var i = bits - 1; i >= 0; i--) {
      var trial = code | (1 << i), vd = rnd(trial * step), keep = vd <= vin;
      trace.push({ bit: i, trial: bin(trial, bits), vdac: vd, keep: keep });
      if (keep) code = trial;
    }
    return { code: code, binary: bin(code, bits), vout: rnd(code * step), trace: trace, clocks: bits };
  };
  E.adcTimes = function (bits, fclkHz) {
    bits = +bits; var t = 1 / +fclkHz, worst = Math.pow(2, bits) - 1;
    return { flashComparators: worst, sarClocks: bits, sarTime: rnd(bits * t), counterWorstClocks: worst, counterWorstTime: rnd(worst * t), tclk: rnd(t) };
  };
  E.noiseMargin = function (voh, vol, vih, vil) {
    var h = rnd(voh - vih), l = rnd(vil - vol); return { nmh: h, nml: l, nm: Math.min(h, l) };
  };
  E.fanOut = function (iol, iil, ioh, iih) {
    var lo = Math.floor(rnd(iol / iil)), hi = Math.floor(rnd(ioh / iih)); return { low: lo, high: hi, fanout: Math.min(lo, hi) };
  };
  E.cmosPower = function (c, v, f) { return rnd(c * v * v * f); };

  /* =============== ALU design and the 8051 microcontroller (chapter "cs-coa-alu-mcu") =============== */
  function bits(str, n, what) {
    str = String(str).trim(); if (!/^[01]+$/.test(str)) throw new Error((what || 'Input') + ' must be binary (0 and 1 only).');
    if (str.length > n) throw new Error((what || 'Input') + ' has more than ' + n + ' bits.');
    return parseInt(str, 2);
  }
  // Carry look-ahead: Gi = Ai·Bi, Pi = Ai⊕Bi, C(i+1) = Gi + Pi·Ci, Si = Pi⊕Ci (bit 0 = LSB)
  E.cla = function (a, b, cin, n) {
    n = n || Math.max(String(a).length, String(b).length);
    var A = bits(a, n, 'A'), B = bits(b, n, 'B'), c = +cin ? 1 : 0, G = [], P = [], C = [c], S = [];
    for (var i = 0; i < n; i++) { var ai = (A >> i) & 1, bi = (B >> i) & 1; G[i] = ai & bi; P[i] = ai ^ bi; C[i + 1] = G[i] | (P[i] & C[i]); S[i] = P[i] ^ C[i]; }
    var sum = 0; for (var j = 0; j < n; j++) sum |= S[j] << j;
    return { G: G, P: P, C: C, sum: bin(sum, n), cout: C[n], value: sum + C[n] * Math.pow(2, n) };
  };
  // n-bit adder-subtractor: M = 0 → A + B, M = 1 → A + B' + 1 = A − B. V = C(n) ⊕ C(n−1).
  E.addSub = function (a, b, m, n) {
    n = n || Math.max(String(a).length, String(b).length);
    var A = bits(a, n, 'A'), B = bits(b, n, 'B'), M = +m ? 1 : 0, mask = Math.pow(2, n) - 1, Bx = M ? (~B & mask) : B;
    var r = E.cla(bin(A, n), bin(Bx, n), M, n);
    return { bIn: bin(Bx, n), result: r.sum, cout: r.cout, overflow: r.C[n] ^ r.C[n - 1], carries: r.C };
  };
  // Mano's 4-bit ALU function table: S2 = 0 arithmetic (B input chosen by S1S0: 0, B, B', all 1s; plus Cin), S2 = 1 logic (AND, OR, XOR, NOT A).
  var ALU_NAMES = { '0000': 'F = A (transfer)', '0001': 'F = A + 1 (increment)', '0010': 'F = A + B (add)', '0011': 'F = A + B + 1', '0100': 'F = A + B′', '0101': 'F = A + B′ + 1 = A − B (subtract)', '0110': 'F = A − 1 (decrement)', '0111': 'F = A (transfer)' };
  E.alu = function (sel, a, b, n) {
    sel = String(sel).trim(); if (!/^[01]{4}$/.test(sel)) throw new Error('Select code must be 4 bits: S2 S1 S0 Cin.');
    n = n || 4; var A = bits(a, n, 'A'), B = bits(b, n, 'B'), mask = Math.pow(2, n) - 1, s2 = sel[0] === '1', s10 = sel.slice(1, 3), cin = +sel[3];
    if (s2) {
      var f = s10 === '00' ? A & B : s10 === '01' ? A | B : s10 === '10' ? A ^ B : ~A & mask;
      return { F: bin(f, n), cout: null, op: ['F = A AND B', 'F = A OR B', 'F = A XOR B', 'F = NOT A'][parseInt(s10, 2)] };
    }
    var y = s10 === '00' ? 0 : s10 === '01' ? B : s10 === '10' ? (~B & mask) : mask, t = A + y + cin;
    return { F: bin(t & mask, n), cout: t > mask ? 1 : 0, y: bin(y, n), op: ALU_NAMES[sel] };
  };
  // Status flags after an 8-bit ADD (as in most 8-bit CPUs): C carry, Z zero, S sign, V overflow, P even parity, AC carry out of bit 3.
  E.flags8 = function (aHex, bHex) {
    var a = parseInt(aHex, 16), b = parseInt(bHex, 16); if (isNaN(a) || isNaN(b) || a > 255 || b > 255 || a < 0 || b < 0) throw new Error('Give two 8-bit hex numbers (00–FF).');
    var t = a + b, r = t & 255, ones = r.toString(2).split('').filter(function (x) { return x === '1'; }).length;
    return { result: ('0' + r.toString(16).toUpperCase()).slice(-2), C: t > 255 ? 1 : 0, Z: r === 0 ? 1 : 0, S: r >> 7, V: (~(a ^ b) & (a ^ r) & 128) ? 1 : 0, P: ones % 2 === 0 ? 1 : 0, AC: ((a & 15) + (b & 15)) > 15 ? 1 : 0 };
  };
  // 8051 timer (mode 1, 16-bit): machine cycle = 12 / f_osc; count = delay / cycle; initial value = 65536 − count.
  E.timer51 = function (foscMHz, delayUs) {
    var cyc = 12 / foscMHz, count = Math.round(delayUs / cyc * 1e6) / 1e6;
    if (count > 65536) throw new Error('Delay longer than one 16-bit timer run (' + rnd(65536 * cyc) + ' µs); use a loop.');
    var whole = Math.round(count), init = 65536 - whole;
    return { cycleUs: rnd(cyc), count: count, init: init, hex: ('000' + init.toString(16).toUpperCase()).slice(-4), maxDelayUs: rnd(65536 * cyc) };
  };
  // 8051 serial mode 1 with timer 1 in mode 2: baud = 2^SMOD × f_osc / (32 × 12 × (256 − TH1)).
  E.baud51 = function (foscMHz, baud, smod) {
    var k = (smod ? 2 : 1) * foscMHz * 1e6 / 384, n = k / baud, th1 = 256 - Math.round(n);
    return { divisor: rnd(n), exact: Math.abs(n - Math.round(n)) < 1e-6, th1: th1, hex: ('0' + th1.toString(16).toUpperCase()).slice(-2), actualBaud: rnd(k / Math.round(n)) };
  };

  /* =============== Protection, security and recovery (chapter "cs-os-protection") =============== */
  // UNIX permissions: accepts octal ("754", "4755") or a 9/10-character string ("rwxr-xr--", "-rwsr-xr-x").
  E.perm = function (x) {
    x = String(x).trim(); var special = 0, bitsArr = [];
    if (/^[0-7]{3,4}$/.test(x)) {
      var d = x.length === 4 ? x : '0' + x; special = +d[0]; bitsArr = [+d[1], +d[2], +d[3]];
    } else {
      var t = x.length === 10 ? x.slice(1) : x; if (!/^[r-][w-][xsS-][r-][w-][xsS-][r-][w-][xtT-]$/.test(t)) throw new Error('Give octal (e.g. 754) or a string like rwxr-xr--.');
      for (var i = 0; i < 3; i++) { var c = t.slice(i * 3, i * 3 + 3), v = (c[0] === 'r' ? 4 : 0) + (c[1] === 'w' ? 2 : 0) + (/[xst]/.test(c[2]) ? 1 : 0); bitsArr.push(v); if (/[sStT]/.test(c[2])) special += [4, 2, 1][i]; }
    }
    var who = ['owner', 'group', 'others'], sym = '', out = { special: special };
    bitsArr.forEach(function (v, i) {
      var r = v & 4 ? 'r' : '-', w = v & 2 ? 'w' : '-', xx = v & 1 ? 'x' : '-', sp = special & [4, 2, 1][i];
      if (sp) xx = i < 2 ? (v & 1 ? 's' : 'S') : (v & 1 ? 't' : 'T');
      sym += r + w + xx; out[who[i]] = (v & 4 ? 'read ' : '') + (v & 2 ? 'write ' : '') + (v & 1 ? 'execute' : '');
      out[who[i]] = out[who[i]].trim() || 'none';
    });
    out.octal = (special ? String(special) : '') + bitsArr.join(''); out.symbolic = sym;
    out.setuid = !!(special & 4); out.setgid = !!(special & 2); out.sticky = !!(special & 1);
    return out;
  };
  // umask: new files start from 666, new directories from 777; the mask bits are removed (AND NOT, not subtraction).
  E.umask = function (mask) {
    mask = String(mask).trim(); if (!/^0?[0-7]{3}$/.test(mask)) throw new Error('umask must be 3 octal digits, e.g. 022.');
    var m = parseInt(mask, 8), f = 438 & ~m, d = 511 & ~m, o = function (n) { return ('00' + n.toString(8)).slice(-3); };
    return { file: o(f), dir: o(d), fileSym: E.perm(o(f)).symbolic, dirSym: E.perm(o(d)).symbolic };
  };
  // Password space: N characters, length L → N^L passwords; bits = L·log2 N; time to try all at a given rate.
  E.pwSpace = function (charset, length, perSecond) {
    var N = +charset, L = +length, R = +perSecond; if (!(N >= 2 && L >= 1 && R > 0)) throw new Error('Need at least 2 characters, length 1 and a positive guessing rate.');
    var combos = Math.pow(N, L), sec = combos / R;
    return { combos: combos, bits: rnd(L * Math.log(N) / Math.LN2), seconds: rnd(sec), avgSeconds: rnd(sec / 2), days: rnd(sec / 86400), years: rnd(sec / 31536000) };
  };
  // Access matrix → access control lists (by object) and capability lists (by domain); optional request check.
  // Text: one line per domain, e.g. "D1: F1 read; F2 read,write; printer print"
  E.accessMatrix = function (text, req) {
    var acl = {}, caps = {}, order = [], objs = [];
    String(text).split(/\n+/).forEach(function (line, i) {
      line = line.trim(); if (!line) return; var m = line.match(/^([^:]+):(.*)$/); if (!m) throw new Error('Line ' + (i + 1) + ': write "Domain: object rights; object rights".');
      var dom = m[1].trim(); order.push(dom); caps[dom] = [];
      m[2].split(';').forEach(function (part) {
        part = part.trim(); if (!part) return; var p = part.split(/\s+/), obj = p[0], rights = (p.slice(1).join('') || '').split(',').map(function (r) { return r.trim(); }).filter(Boolean);
        if (!rights.length) throw new Error('Line ' + (i + 1) + ': give rights for ' + obj + '.');
        caps[dom].push({ object: obj, rights: rights }); if (!acl[obj]) { acl[obj] = []; objs.push(obj); } acl[obj].push({ domain: dom, rights: rights });
      });
    });
    var res = { domains: order, objects: objs, acl: acl, caps: caps };
    if (req) {
      var r = String(req).trim().split(/\s+/), d = r[0], o = r[1], right = r[2], cell = (caps[d] || []).filter(function (c) { return c.object === o; })[0];
      var ok = !!cell && (cell.rights.indexOf(right) >= 0 || cell.rights.indexOf(right + '*') >= 0);
      res.request = { domain: d, object: o, right: right, allowed: ok, cell: cell ? cell.rights.join(', ') : '(empty)' };
    }
    return res;
  };
  // Backups: full on day 0, then incremental or differential each day. Which sets are needed to restore after day k?
  E.backupRestore = function (type, failAfterDay) {
    var k = +failAfterDay; if (!(k >= 0 && k <= 30)) throw new Error('Day must be 0–30.');
    var names = ['full (day 0)'];
    if (k > 0) { if (type === 'incremental') for (var i = 1; i <= k; i++) names.push('incremental day ' + i); else names.push('differential day ' + k); }
    return { sets: names, count: names.length };
  };

  /* =============== Internet of Things (chapter "cs-iot") =============== */
  // Data volume: n devices × bytes per message every `intervalSec` seconds.
  E.iotData = function (n, bytes, intervalSec, days) {
    n = +n; bytes = +bytes; intervalSec = +intervalSec; days = days == null ? 1 : +days;
    if (!(n > 0 && bytes > 0 && intervalSec > 0 && days > 0)) throw new Error('All values must be more than 0.');
    var perDevicePerDay = 86400 / intervalSec, msgs = n * perDevicePerDay * days, total = msgs * bytes;
    return { msgsPerDevicePerDay: rnd(perDevicePerDay), messages: rnd(msgs), bytes: rnd(total), kB: rnd(total / 1000), MB: rnd(total / 1e6), GB: rnd(total / 1e9), bitsPerSecond: rnd(n * bytes * 8 / intervalSec) };
  };
  // Battery life of a duty-cycled sensor node: awake `activeMs` (drawing activeMa) once every `periodSec`, asleep otherwise (sleepUa).
  E.battery = function (mAh, activeMa, sleepUa, activeMs, periodSec) {
    mAh = +mAh; activeMa = +activeMa; var sleepMa = +sleepUa / 1000, on = +activeMs / 1000, T = +periodSec;
    if (!(mAh > 0 && activeMa > 0 && sleepMa >= 0 && on > 0 && T > on)) throw new Error('Need capacity > 0, active current > 0, and an active time shorter than the period.');
    var duty = on / T, avg = duty * activeMa + (1 - duty) * sleepMa, hours = mAh / avg;
    return { duty: rnd(duty), dutyPct: rnd(duty * 100), avgMa: rnd(avg), hours: rnd(hours), days: rnd(hours / 24), years: rnd(hours / 8760), alwaysOnHours: rnd(mAh / activeMa) };
  };
  // MQTT control packets for one PUBLISH from sender to receiver at each QoS level.
  E.mqttPackets = function (qos, n) {
    qos = +qos; n = n == null ? 1 : +n; var flows = { 0: ['PUBLISH'], 1: ['PUBLISH', 'PUBACK'], 2: ['PUBLISH', 'PUBREC', 'PUBREL', 'PUBCOMP'] };
    if (!flows[qos]) throw new Error('QoS must be 0, 1 or 2.');
    return { flow: flows[qos], perMessage: flows[qos].length, total: flows[qos].length * n, guarantee: ['at most once', 'at least once', 'exactly once'][qos] };
  };

  /* =============== AI: search, games, knowledge and probability (chapter "cs-ai-search") =============== */
  // Graph text: one edge per line "A B 3" (cost optional, default 1). Heuristic text: "A 7, B 6" or one per line.
  // Conventions (stated in the chapter and the lab): children are taken in alphabetical order; the goal test is made when a
  // node is taken out of the frontier (expanded); BFS marks a node when it is added; DFS behaves like recursive DFS;
  // UCS, greedy and A* break ties by name; A* re-opens a node if a cheaper path to it is found.
  function parseGraph(text, undirected) {
    var adj = {}, nodes = {};
    String(text).split(/[\n;]+/).forEach(function (line) {
      var p = line.trim().split(/[\s,]+/).filter(Boolean); if (!p.length) return;
      if (p.length < 2) throw new Error('Write each edge as: from to cost');
      var c = p.length > 2 ? +p[2] : 1; if (!(c >= 0)) throw new Error('Edge ' + p[0] + '–' + p[1] + ': cost must be a number ≥ 0.');
      nodes[p[0]] = nodes[p[1]] = 1; (adj[p[0]] = adj[p[0]] || []).push({ to: p[1], c: c });
      if (undirected) (adj[p[1]] = adj[p[1]] || []).push({ to: p[0], c: c });
    });
    Object.keys(adj).forEach(function (k) { adj[k].sort(function (a, b) { return a.to < b.to ? -1 : a.to > b.to ? 1 : a.c - b.c; }); });
    return { adj: adj, nodes: Object.keys(nodes).sort() };
  }
  function parseH(text) {
    var h = {}; String(text || '').split(/[\n,;]+/).forEach(function (x) { var p = x.trim().split(/[\s:=]+/).filter(Boolean); if (p.length >= 2) h[p[0]] = +p[1]; });
    return h;
  }
  E.search = function (graphText, start, goal, algo, hText, undirected) {
    var G = parseGraph(graphText, !!undirected), H = parseH(hText), A = String(algo || 'BFS').toUpperCase();
    if (G.nodes.indexOf(start) < 0) throw new Error('Start node ' + start + ' is not in the graph.');
    function h(n) { return H[n] == null ? 0 : H[n]; }
    var order = [], trace = [], parent = {}, g = {}, found = false, kids = function (n) { return G.adj[n] || []; };
    function pathTo(n) { var p = [n]; while (parent[n] != null) { n = parent[n]; p.unshift(n); } return p; }
    if (A === 'BFS') {
      var q = [start], seen = {}; seen[start] = 1; g[start] = 0;
      while (q.length) {
        var n = q.shift(); order.push(n); trace.push({ expand: n, frontier: q.slice() });
        if (n === goal) { found = true; break; }
        kids(n).forEach(function (e) { if (!seen[e.to]) { seen[e.to] = 1; parent[e.to] = n; g[e.to] = g[n] + e.c; q.push(e.to); } });
        trace[trace.length - 1].frontier = q.slice();
      }
    } else if (A === 'DFS') {
      var st = [{ n: start, p: null, g: 0 }], vis = {};
      while (st.length) {
        var it = st.pop(); if (vis[it.n]) continue; vis[it.n] = 1; parent[it.n] = it.p; g[it.n] = it.g; order.push(it.n);
        if (it.n === goal) { found = true; trace.push({ expand: it.n, frontier: st.map(function (x) { return x.n; }).reverse() }); break; }
        kids(it.n).slice().reverse().forEach(function (e) { if (!vis[e.to]) st.push({ n: e.to, p: it.n, g: it.g + e.c }); });
        trace.push({ expand: it.n, frontier: st.map(function (x) { return x.n; }).reverse() });
      }
    } else if (A === 'UCS' || A === 'GREEDY' || A === 'ASTAR' || A === 'A*') {
      var key = A === 'UCS' ? function (n) { return g[n]; } : A === 'GREEDY' ? function (n) { return h(n); } : function (n) { return g[n] + h(n); };
      var open = [start], closed = {}; g[start] = 0; parent[start] = null;
      var cmp = function (a, b) { return key(a) - key(b) || (a < b ? -1 : a > b ? 1 : 0); };
      while (open.length) {
        open.sort(cmp); var n2 = open.shift(); closed[n2] = 1; order.push(n2);
        if (n2 === goal) { found = true; trace.push({ expand: n2, frontier: open.map(function (x) { return x + '(' + rnd(key(x)) + ')'; }) }); break; }
        kids(n2).forEach(function (e) {
          var ng = g[n2] + e.c, inOpen = open.indexOf(e.to) >= 0;
          if (A === 'GREEDY') { if (!closed[e.to] && !inOpen) { g[e.to] = ng; parent[e.to] = n2; open.push(e.to); } return; }
          if ((!closed[e.to] && !inOpen) || ng < g[e.to]) { g[e.to] = ng; parent[e.to] = n2; if (closed[e.to]) delete closed[e.to]; if (open.indexOf(e.to) < 0) open.push(e.to); }
        });
        open.sort(cmp); trace.push({ expand: n2, frontier: open.map(function (x) { return x + '(' + rnd(key(x)) + ')'; }) });
      }
    } else throw new Error('Algorithm must be BFS, DFS, UCS, GREEDY or ASTAR.');
    return { order: order, found: found, path: found ? pathTo(goal) : [], cost: found ? rnd(g[goal]) : null, expanded: order.length, trace: trace };
  };
  // Nodes generated by a full tree of branching factor b to depth d: 1 + b + b² + … + b^d.
  E.treeNodes = function (b, d) {
    b = +b; d = +d; if (!(b >= 1 && d >= 0 && d <= 40)) throw new Error('Need b ≥ 1 and 0 ≤ d ≤ 40.');
    var t = 0, levels = []; for (var i = 0; i <= d; i++) { levels.push(Math.pow(b, i)); t += Math.pow(b, i); }
    return { total: t, levels: levels, lastLevel: Math.pow(b, d) };
  };
  // Minimax with optional alpha-beta pruning on a game tree written as nested arrays, e.g. [[3,12,8],[2,4,6],[14,5,2]]; root is MAX.
  E.minimax = function (tree, alphaBeta) {
    var T = typeof tree === 'string' ? JSON.parse(tree) : tree, visited = [], total = 0, prunedAt = [];
    (function count(x) { if (Array.isArray(x)) x.forEach(count); else total++; })(T);
    function mm(node, max, a, b, path) {
      if (!Array.isArray(node)) { visited.push(node); return +node; }
      var best = max ? -Infinity : Infinity;
      for (var i = 0; i < node.length; i++) {
        var v = mm(node[i], !max, a, b, path.concat(i));
        if (max) { best = Math.max(best, v); a = Math.max(a, best); } else { best = Math.min(best, v); b = Math.min(b, best); }
        if (alphaBeta && a >= b && i < node.length - 1) { prunedAt.push(path.concat(i).join('.')); break; }
      }
      return best;
    }
    // exact value of each root move (each searched on its own), then one alpha-beta pass from the root for the counts
    var vals = T.map(function (c, i) { return mm(c, false, -Infinity, Infinity, [i]); });
    visited = []; prunedAt = [];
    var value = mm(T, true, -Infinity, Infinity, []);
    var best = 0; for (var k = 1; k < vals.length; k++) if (vals[k] > vals[best]) best = k;
    return { value: value, leavesVisited: visited.length, leavesPruned: total - visited.length, totalLeaves: total, visitedLeaves: visited, cutoffs: prunedAt, bestMove: best + 1, childValues: vals };
  };
  // 8-puzzle heuristics. States as 9 characters row by row, 0 or _ for the blank: "123405678".
  E.puzzleH = function (state, goal) {
    var s = String(state).replace(/[^0-9_]/g, '').replace(/_/g, '0'), t = String(goal || '123456780').replace(/[^0-9_]/g, '').replace(/_/g, '0');
    if (s.length !== 9 || t.length !== 9) throw new Error('Write each state as 9 digits, 0 for the blank.');
    var mis = 0, man = 0;
    for (var i = 0; i < 9; i++) { var c = s[i]; if (c === '0') continue; var j = t.indexOf(c); if (j < 0) throw new Error('Tile ' + c + ' is not in the goal.'); if (j !== i) mis++; man += Math.abs(Math.floor(i / 3) - Math.floor(j / 3)) + Math.abs(i % 3 - j % 3); }
    return { misplaced: mis, manhattan: man };
  };
  // n-queens: number of attacking pairs, given the row of the queen in each column (1-based), e.g. "4 3 2 5 4 3 2 3".
  E.queensH = function (rows) {
    var r = (Array.isArray(rows) ? rows : String(rows).trim().split(/[\s,]+/)).map(Number), pairs = 0, list = [];
    for (var i = 0; i < r.length; i++) for (var j = i + 1; j < r.length; j++) if (r[i] === r[j] || Math.abs(r[i] - r[j]) === j - i) { pairs++; list.push((i + 1) + '-' + (j + 1)); }
    return { attacking: pairs, pairs: list, n: r.length, maxPairs: r.length * (r.length - 1) / 2 };
  };
  // Bayes' rule for a test: P(D) prior, P(+|D) sensitivity, P(+|not D) false-positive rate.
  E.bayes = function (prior, pPosGivenD, pPosGivenNotD) {
    var p = +prior, s = +pPosGivenD, f = +pPosGivenNotD;
    if (![p, s, f].every(function (x) { return x >= 0 && x <= 1; })) throw new Error('Probabilities must be between 0 and 1.');
    var pos = s * p + f * (1 - p);
    return { pPositive: rnd(pos), posterior: rnd(pos ? s * p / pos : 0), pNegative: rnd(1 - pos), negPosterior: rnd(1 - pos ? (1 - s) * p / (1 - pos) : 0) };
  };
  // Bayesian network with Boolean variables. net: { X: { parents: [..], p: number or { 'TF': prob of X=true given parents T,F } } }
  // (keys of p list parent values in the order of `parents`). query(net, 'B', { J: true, M: true }) by enumeration.
  function bnParse(net) { var N = typeof net === 'string' ? JSON.parse(net) : net; var order = [], done = {};
    function visit(x) { if (done[x]) return; if (!N[x]) throw new Error('Unknown variable ' + x); done[x] = 1; (N[x].parents || []).forEach(visit); order.push(x); }
    Object.keys(N).forEach(visit); return { N: N, order: order }; }
  function bnP(N, x, val, a) { var d = N[x], pr = d.parents || [], pt;
    if (!pr.length) pt = +d.p; else { var k = pr.map(function (q) { return a[q] ? 'T' : 'F'; }).join(''); pt = d.p[k]; if (pt == null) throw new Error('Missing P(' + x + ' | ' + k + ')'); pt = +pt; }
    return val ? pt : 1 - pt; }
  E.bnJoint = function (net, assign) {
    var B = bnParse(net), a = {}, prod = 1, factors = [];
    Object.keys(assign).forEach(function (k) { a[k] = !!assign[k]; });
    B.order.forEach(function (x) { if (!(x in a)) throw new Error('Joint needs a value for every variable; missing ' + x); var f = bnP(B.N, x, a[x], a); factors.push(rnd(f)); prod *= f; });
    return { p: rnd(prod), factors: factors, order: B.order };
  };
  E.bnQuery = function (net, q, evidence) {
    var B = bnParse(net), ev = {}; Object.keys(evidence || {}).forEach(function (k) { ev[k] = !!evidence[k]; });
    function enumAll(vars, a) { if (!vars.length) return 1; var y = vars[0], rest = vars.slice(1);
      if (y in a) return bnP(B.N, y, a[y], a) * enumAll(rest, a);
      var s = 0; [true, false].forEach(function (v) { var b = Object.assign({}, a); b[y] = v; s += bnP(B.N, y, v, b) * enumAll(rest, b); }); return s; }
    var t = enumAll(B.order, Object.assign({}, ev, (function () { var o = {}; o[q] = true; return o; })())), f = enumAll(B.order, Object.assign({}, ev, (function () { var o = {}; o[q] = false; return o; })()));
    return { pTrue: rnd(t / (t + f)), pFalse: rnd(f / (t + f)), unnormTrue: rnd(t), unnormFalse: rnd(f) };
  };
  // Forward chaining over propositional Horn rules: "A & B -> C" per line; facts "A, B".
  E.forwardChain = function (rulesText, factsText, goal) {
    var rules = String(rulesText).split(/[\n;]+/).map(function (l) { l = l.trim(); if (!l) return null; var p = l.split(/->|=>/); if (p.length !== 2) throw new Error('Write rules as: A & B -> C'); return { ifs: p[0].split(/&|\^|,|\band\b/).map(function (x) { return x.trim(); }).filter(Boolean), then: p[1].trim() }; }).filter(Boolean);
    var known = {}, order = [], fired = []; String(factsText).split(/[\s,]+/).filter(Boolean).forEach(function (f) { known[f] = 1; });
    var changed = true;
    while (changed && !(goal && known[goal])) { changed = false;
      for (var i = 0; i < rules.length; i++) { var r = rules[i]; if (known[r.then]) continue;
        if (r.ifs.every(function (x) { return known[x]; })) { known[r.then] = 1; order.push(r.then); fired.push(i + 1); changed = true; break; } } }
    return { inferred: order, rulesFired: fired, proved: goal ? !!known[goal] : null, known: Object.keys(known).sort() };
  };

  // Entropy of a class distribution (counts) in bits, and information gain of a split: parent counts, then child count lists.
  E.entropy = function (counts) {
    var c = (Array.isArray(counts) ? counts : String(counts).split(/[\s,]+/)).map(Number).filter(function (x) { return x >= 0; }), n = c.reduce(function (a, b) { return a + b; }, 0);
    if (!n) throw new Error('Counts must add up to more than 0.');
    var h = 0; c.forEach(function (k) { if (k) h -= (k / n) * Math.log2(k / n); });
    return { entropy: rnd(h), total: n };
  };
  E.infoGain = function (parent, children) {
    var H = E.entropy(parent), n = H.total, rem = 0, parts = [];
    children.forEach(function (ch) { var e = E.entropy(ch); rem += e.total / n * e.entropy; parts.push({ counts: ch, n: e.total, entropy: e.entropy }); });
    return { parentEntropy: H.entropy, remainder: rnd(rem), gain: rnd(H.entropy - rem), parts: parts };
  };
  // MYCIN-style certainty factors (−1 … 1): combine two pieces of evidence for the same conclusion.
  E.cfCombine = function (a, b) {
    a = +a; b = +b; if (!(a >= -1 && a <= 1 && b >= -1 && b <= 1)) throw new Error('Certainty factors lie between −1 and 1.');
    var r, rule;
    if (a >= 0 && b >= 0) { r = a + b * (1 - a); rule = 'both positive: CF1 + CF2(1 − CF1)'; }
    else if (a < 0 && b < 0) { r = a + b * (1 + a); rule = 'both negative: CF1 + CF2(1 + CF1)'; }
    else { r = (a + b) / (1 - Math.min(Math.abs(a), Math.abs(b))); rule = 'opposite signs: (CF1 + CF2) / (1 − min(|CF1|, |CF2|))'; }
    return { cf: rnd(r), rule: rule };
  };

  /* =============== E-Commerce (chapter "cs-ecommerce") =============== */
  // Funnel metrics from raw counts: visitors (sessions), carts (sessions that added to cart), orders, revenue (₹).
  E.ecomFunnel = function (visitors, carts, orders, revenue) {
    visitors = +visitors; carts = +carts; orders = +orders; revenue = +revenue;
    if (!(visitors > 0)) throw new Error('Visitors must be more than 0.');
    if (!(orders >= 0 && carts >= orders && visitors >= carts)) throw new Error('Need visitors ≥ carts ≥ orders ≥ 0.');
    if (!(revenue >= 0)) throw new Error('Revenue must be 0 or more.');
    return { conversionPct: rnd(orders / visitors * 100), cartRatePct: rnd(carts / visitors * 100),
      abandonPct: carts ? rnd((carts - orders) / carts * 100) : 0, aov: orders ? rnd(revenue / orders) : 0, revenuePerVisitor: rnd(revenue / visitors) };
  };
  function paise(x) { return Math.round(x * 100 + 1e-9) / 100; }
  // Merchant settlement for one payment: fee = amount × rate % + fixed fee; GST is charged on the fee; net = amount − fee − GST.
  E.mdrSettle = function (amount, ratePct, fixed, gstPct) {
    amount = +amount; ratePct = +ratePct; fixed = +(fixed || 0); gstPct = +(gstPct || 0);
    if (!(amount > 0)) throw new Error('Amount must be more than 0.');
    if (!(ratePct >= 0 && fixed >= 0 && gstPct >= 0)) throw new Error('Rates and fees cannot be negative.');
    var fee = paise(amount * ratePct / 100 + fixed), gst = paise(fee * gstPct / 100), ded = paise(fee + gst);
    return { fee: fee, gst: gst, deduction: ded, net: paise(amount - ded), effectivePct: rnd(ded / amount * 100) };
  };
  // GST on a taxable value: within one state → CGST + SGST (half each); between states → IGST (whole rate).
  E.gstInvoice = function (base, ratePct, interState) {
    base = +base; ratePct = +ratePct;
    if (!(base >= 0 && ratePct >= 0)) throw new Error('Value and rate must be 0 or more.');
    var tax = paise(base * ratePct / 100), half = paise(tax / 2);
    return interState ? { igst: tax, cgst: 0, sgst: 0, tax: tax, total: paise(base + tax) }
      : { igst: 0, cgst: half, sgst: paise(tax - half), tax: tax, total: paise(base + tax) };
  };
  // Toy RSA with small primes (teaching only): keys, encryption c = m^e mod n, decryption, and a signature s = h^d mod n.
  function isPrimeN(x) { if (x < 2 || x % 1) return false; for (var i = 2; i * i <= x; i++) if (x % i === 0) return false; return true; }
  function gcdN(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function modPowB(b, e, m) { b = BigInt(b) % BigInt(m); e = BigInt(e); m = BigInt(m); var r = 1n; while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return Number(r); }
  E.rsaToy = function (p, q, e, m) {
    p = +p; q = +q; e = +e; m = +m;
    if (!isPrimeN(p) || !isPrimeN(q)) throw new Error('p and q must both be prime.');
    if (p === q) throw new Error('p and q must be different primes.');
    var n = p * q, phi = (p - 1) * (q - 1);
    if (!(e > 1 && e < phi && e % 1 === 0) || gcdN(e, phi) !== 1) throw new Error('e must be between 1 and φ(n) = ' + phi + ' and share no factor with it.');
    if (!(m >= 0 && m < n && m % 1 === 0)) throw new Error('The message number must be a whole number from 0 to n − 1 = ' + (n - 1) + '.');
    var d = 1; while ((d * e) % phi !== 1) d++;   // small numbers: a simple search is enough and easy to follow
    var c = modPowB(m, e, n), s = modPowB(m, d, n);
    return { n: n, phi: phi, d: d, cipher: c, decrypted: modPowB(c, d, n), signature: s, verified: modPowB(s, e, n) === m };
  };
  // Market-basket association rule X ⇒ Y: support, confidence and lift. Transactions: one per line, items separated by commas or spaces.
  function itemList(x) { return (Array.isArray(x) ? x : String(x).split(/[,\s]+/)).map(function (s) { return String(s).trim().toLowerCase(); }).filter(Boolean); }
  E.assocRule = function (transactions, X, Y) {
    var T = (Array.isArray(transactions) ? transactions : String(transactions).split(/[\n;]+/)).map(itemList).filter(function (t) { return t.length; });
    X = itemList(X); Y = itemList(Y);
    if (!T.length) throw new Error('Enter at least one transaction.');
    if (!X.length || !Y.length) throw new Error('Both sides of the rule need at least one item.');
    function has(t, s) { return s.every(function (i) { return t.indexOf(i) >= 0; }); }
    var n = T.length, cx = 0, cy = 0, cxy = 0;
    T.forEach(function (t) { var a = has(t, X), b = has(t, Y); if (a) cx++; if (b) cy++; if (a && b) cxy++; });
    var conf = cx ? cxy / cx : 0, supY = cy / n;
    return { n: n, countX: cx, countY: cy, countXY: cxy, supportPct: rnd(cxy / n * 100), confidencePct: rnd(conf * 100), lift: supY ? rnd(conf / supY) : null };
  };
  // Data cube: number of cuboids = Π (L_i + 1), L_i = hierarchy levels of dimension i (no hierarchies: 2^n).
  E.cuboids = function (levels) {
    var L = (Array.isArray(levels) ? levels : String(levels).split(/[,\s]+/)).filter(function (x) { return x !== ''; }).map(Number);
    if (!L.length || L.some(function (x) { return !(x >= 1 && x % 1 === 0); })) throw new Error('Give each dimension’s number of levels as a whole number ≥ 1.');
    return { dimensions: L.length, cuboids: L.reduce(function (a, x) { return a * (x + 1); }, 1), withoutHierarchies: Math.pow(2, L.length) };
  };

  /* =============== Multimedia (chapter "cs-multimedia") =============== */
  // Uncompressed (PCM) audio: bits per second = sample rate × bit depth × channels; size = that × seconds ÷ 8 bytes (1 MB = 10^6 B).
  E.audioSize = function (rate, bits, channels, seconds) {
    rate = +rate; bits = +bits; channels = +channels; seconds = +seconds;
    if (!(rate > 0 && bits > 0 && channels >= 1 && seconds >= 0)) throw new Error('Rate, bit depth and channels must be more than 0.');
    var bps = rate * bits * channels;
    return { bitsPerSecond: bps, kbps: rnd(bps / 1000), bytes: rnd(bps * seconds / 8), mb: rnd(bps * seconds / 8 / 1e6) };
  };
  // Quantisation: 2^n levels; SNR of a full-scale sine ≈ 6.02n + 1.76 dB; dynamic range ≈ 20·log10(2^n) ≈ 6.02n dB.
  E.audioQuant = function (bits) {
    bits = +bits; if (!(bits >= 1 && bits <= 32 && bits % 1 === 0)) throw new Error('Bit depth must be a whole number from 1 to 32.');
    return { levels: Math.pow(2, bits), snrDb: rnd(6.02 * bits + 1.76), dynamicRangeDb: rnd(20 * Math.log10(Math.pow(2, bits))) };
  };
  // Sampling check: Nyquist rate = 2 × highest frequency; if fs is too low, a tone f appears at the alias frequency |f − k·fs| (nearest k).
  E.sampling = function (f, fs) {
    f = +f; fs = +fs; if (!(f >= 0 && fs > 0)) throw new Error('Frequencies must be positive.');
    var alias = Math.abs(f - fs * Math.round(f / fs));
    return { nyquistRate: 2 * f, ok: fs > 2 * f, heardAt: fs > 2 * f ? f : rnd(alias) };
  };
  // Bitmap image: bytes = width × height × bits per pixel ÷ 8; colours = 2^bpp.
  E.imageSize = function (w, h, bpp) {
    w = +w; h = +h; bpp = +bpp; if (!(w > 0 && h > 0 && bpp > 0)) throw new Error('Width, height and bits per pixel must be more than 0.');
    return { pixels: w * h, bytes: rnd(w * h * bpp / 8), mb: rnd(w * h * bpp / 8 / 1e6), colours: Math.pow(2, bpp) };
  };
  // Uncompressed video: frame = w × h × bpp ÷ 8 bytes (bpp 24 = 4:4:4, 16 = 4:2:2, 12 = 4:2:0 at 8 bits per sample).
  E.videoSize = function (w, h, bpp, fps, seconds) {
    w = +w; h = +h; bpp = +bpp; fps = +fps; seconds = +seconds;
    if (!(w > 0 && h > 0 && bpp > 0 && fps > 0 && seconds >= 0)) throw new Error('All values must be more than 0.');
    var fb = w * h * bpp / 8, bps = fb * fps;
    return { frameBytes: rnd(fb), frames: rnd(fps * seconds), bytesPerSecond: rnd(bps), mbps: rnd(bps * 8 / 1e6), totalBytes: rnd(bps * seconds), gb: rnd(bps * seconds / 1e9) };
  };
  // Compressed stream: size from bitrate; compression ratio and space saved.
  E.streamSize = function (kbps, seconds) {
    kbps = +kbps; seconds = +seconds; if (!(kbps > 0 && seconds >= 0)) throw new Error('Bitrate must be more than 0.');
    return { bytes: rnd(kbps * 1000 * seconds / 8), mb: rnd(kbps * 1000 * seconds / 8 / 1e6) };
  };
  E.compression = function (original, compressed) {
    original = +original; compressed = +compressed; if (!(original > 0 && compressed > 0)) throw new Error('Sizes must be more than 0.');
    return { ratio: rnd(original / compressed), savedPct: rnd((1 - compressed / original) * 100) };
  };
  // Run-length encoding: each run becomes count + symbol ("AAAB" → "3A1B"); sizes in symbols (counts written as digits).
  E.rle = function (s) {
    s = String(s); if (!s.length) throw new Error('Enter some symbols.');
    var out = '', runs = [], i = 0;
    while (i < s.length) { var j = i; while (j < s.length && s[j] === s[i]) j++; runs.push([j - i, s[i]]); out += (j - i) + s[i]; i = j; }
    return { encoded: out, runs: runs.length, originalLength: s.length, encodedLength: out.length, ratio: rnd(s.length / out.length) };
  };
  // Linear tweening between two key values over n frames (key frames included): value_k = start + k·(end − start)/(n − 1).
  E.tween = function (start, end, n) {
    start = +start; end = +end; n = +n; if (!(n >= 2 && n % 1 === 0)) throw new Error('Need at least 2 frames.');
    var step = (end - start) / (n - 1), v = [];
    for (var k = 0; k < n; k++) v.push(rnd(start + k * step));
    return { step: rnd(step), values: v, inBetweens: n - 2 };
  };

  /* =============== Grammars, automata and computability (chapter "cs-toc-cfg-tm") =============== */
  // Grammar text: one rule per line, "S -> AB | a". Variables: a capital letter, optionally followed by digits or primes (S, A1, B′).
  // Every other non-space character is a terminal. ε (or "e" alone, or "#") is the empty string.
  function cfgParse(text) {
    var lines = String(text).split(/\n|;/).map(function (l) { return l.trim(); }).filter(Boolean), P = {}, order = [], start = null;
    if (!lines.length) throw new Error('Enter at least one rule, such as S -> aSb | ε.');
    lines.forEach(function (l) {
      var m = l.match(/^([A-Z][0-9′']*)\s*(->|→)\s*(.*)$/);
      if (!m) throw new Error('Cannot read the rule "' + l + '". Write it like S -> aSb | ε.');
      var A = m[1]; if (start === null) start = A; if (!P[A]) { P[A] = []; order.push(A); }
      m[3].split('|').forEach(function (alt) {
        alt = alt.replace(/\s+/g, ''); var toks = [];
        if (alt === '' || alt === 'ε' || alt === 'e' || alt === '#') { P[A].push([]); return; }
        var re = /[A-Z][0-9′']*|./g, t; while ((t = re.exec(alt))) toks.push(t[0]);
        P[A].push(toks);
      });
    });
    return { P: P, vars: order, start: start };
  }
  function isVar(t) { return /^[A-Z]/.test(t); }
  E.cfgParse = cfgParse;
  // Nullable variables, generating variables (derive some terminal string), reachable symbols, useless variables, unit pairs.
  E.cfgAnalyse = function (text) {
    var G = cfgParse(text), P = G.P, V = Object.keys(P), nullable = {}, gen = {}, ch = true;
    V.forEach(function (A) { (P[A].some(function (r) { return !r.length; })) && (nullable[A] = true); });
    while (ch) { ch = false; V.forEach(function (A) { if (!nullable[A] && P[A].some(function (r) { return r.length && r.every(function (x) { return nullable[x]; }); })) { nullable[A] = true; ch = true; } }); }
    ch = true;
    while (ch) { ch = false; V.forEach(function (A) { if (!gen[A] && P[A].some(function (r) { return r.every(function (x) { return !isVar(x) || gen[x]; }); })) { gen[A] = true; ch = true; } }); }
    var reach = {}, stack = [G.start]; reach[G.start] = true;
    while (stack.length) { var A = stack.pop(); (P[A] || []).forEach(function (r) { if (!r.every(function (x) { return !isVar(x) || gen[x]; })) return; r.forEach(function (x) { if (isVar(x) && !reach[x]) { reach[x] = true; stack.push(x); } }); }); }
    var unit = [];
    V.forEach(function (A) { var seen = {}, st = [A]; seen[A] = true; while (st.length) { var B = st.pop(); (P[B] || []).forEach(function (r) { if (r.length === 1 && isVar(r[0]) && !seen[r[0]]) { seen[r[0]] = true; st.push(r[0]); if (r[0] !== A) unit.push(A + '⇒' + r[0]); } }); } });
    function sorted(o) { return Object.keys(o).filter(function (k) { return o[k]; }).sort(); }
    return { start: G.start, variables: V.slice().sort(), nullable: sorted(nullable), generating: sorted(gen), reachable: sorted(reach).filter(isVar),
      useless: V.filter(function (A) { return !gen[A] || !reach[A]; }).sort(), unitPairs: unit.sort(), startNullable: !!nullable[G.start] };
  };
  // Normal-form check: CNF = every rule A → BC or A → a (S → ε allowed if S is not on any right side); GNF = A → aα with α only variables.
  E.cfgNormalForm = function (text) {
    var G = cfgParse(text), P = G.P, cnf = [], gnf = [], startOnRight = false;
    Object.keys(P).forEach(function (A) { P[A].forEach(function (r) { if (r.indexOf(G.start) >= 0) startOnRight = true; }); });
    Object.keys(P).forEach(function (A) {
      P[A].forEach(function (r) {
        var s = A + ' → ' + (r.length ? r.join('') : 'ε');
        var okC = (r.length === 2 && isVar(r[0]) && isVar(r[1])) || (r.length === 1 && !isVar(r[0])) || (!r.length && A === G.start && !startOnRight);
        var okG = (r.length >= 1 && !isVar(r[0]) && r.slice(1).every(isVar)) || (!r.length && A === G.start && !startOnRight);
        if (!okC) cnf.push(s); if (!okG) gnf.push(s);
      });
    });
    return { isCNF: !cnf.length, isGNF: !gnf.length, notCNF: cnf, notGNF: gnf };
  };
  // Lengths: in CNF a string of length n ≥ 1 needs exactly 2n − 1 rule uses; in GNF exactly n.
  E.cnfSteps = function (n) { n = +n; if (!(n >= 1 && n % 1 === 0)) throw new Error('Length must be a whole number of 1 or more.'); return { cnfSteps: 2 * n - 1, gnfSteps: n, cnfBinaryRules: n - 1, cnfTerminalRules: n }; };
  // CYK membership for a grammar in CNF. table[len-1][i] = variables deriving w[i .. i+len-1].
  E.cyk = function (text, w) {
    var G = cfgParse(text), nf = E.cfgNormalForm(text); w = String(w).replace(/\s+/g, '');
    if (!nf.isCNF) throw new Error('CYK needs the grammar in Chomsky normal form. Not in CNF: ' + nf.notCNF.join(', '));
    if (!w.length) return { accepted: G.P[G.start].some(function (r) { return !r.length; }), table: [], n: 0 };
    var n = w.length, T = [];
    for (var len = 1; len <= n; len++) {
      T.push([]);
      for (var i = 0; i + len <= n; i++) {
        var set = {};
        Object.keys(G.P).forEach(function (A) {
          G.P[A].forEach(function (r) {
            if (len === 1 && r.length === 1 && r[0] === w[i]) set[A] = true;
            if (len > 1 && r.length === 2) for (var k = 1; k < len; k++) if (T[k - 1][i].indexOf(r[0]) >= 0 && T[len - k - 1][i + k].indexOf(r[1]) >= 0) set[A] = true;
          });
        });
        T[len - 1].push(Object.keys(set).sort());
      }
    }
    return { accepted: T[n - 1][0].indexOf(G.start) >= 0, table: T, n: n, top: T[n - 1][0] };
  };
  // Turing machine. Rules "q0,a -> q1,X,R" (moves L, R or S). Blank "_". Halts in the accept or reject state, or when no rule applies (reject).
  E.tm = function (rulesText, input, opt) {
    opt = opt || {}; var start = opt.start || 'q0', acc = opt.accept || 'qa', rej = opt.reject || 'qr', max = opt.maxSteps || 2000, R = {};
    String(rulesText).split(/\n|;/).map(function (l) { return l.trim(); }).filter(Boolean).forEach(function (l) {
      var m = l.match(/^(\w+)\s*,\s*(\S)\s*(->|→)\s*(\w+)\s*,\s*(\S)\s*,\s*([LRS])$/);
      if (!m) throw new Error('Cannot read the rule "' + l + '". Write it like q0,a -> q1,X,R.');
      var k = m[1] + ',' + m[2]; if (R[k]) throw new Error('Two rules for (' + m[1] + ', ' + m[2] + '): a standard Turing machine is deterministic.'); R[k] = [m[4], m[5], m[6]];
    });
    var tape = String(input).replace(/\s+/g, '').split(''), h = 0, q = start, steps = 0, trace = [];
    if (!tape.length) tape = ['_'];
    function cfg() { var t = tape.slice(); while (t.length > 1 && t[t.length - 1] === '_' && t.length - 1 > h) t.pop(); return t.slice(0, h).join('') + '[' + q + ']' + t.slice(h).join(''); }
    trace.push(cfg());
    while (q !== acc && q !== rej && steps < max) {
      var r = R[q + ',' + tape[h]]; if (!r) break;
      tape[h] = r[1]; q = r[0]; if (r[2] === 'R') { h++; if (h === tape.length) tape.push('_'); } else if (r[2] === 'L') { if (h === 0) tape.unshift('_'); else h--; }
      steps++; if (trace.length < 60) trace.push(cfg());
    }
    var out = tape.join('').replace(/^_+|_+$/g, '');
    return { accepted: q === acc, halted: steps < max, state: q, steps: steps, tape: out, trace: trace };
  };
  // Pushdown automaton (non-deterministic), acceptance by final state or by empty stack. Rules "q0,a,Z -> q0,AZ" (ε written e or ε).
  // The stack string is written top first. Breadth-first search over configurations, limited to keep it fast.
  E.pda = function (rulesText, input, opt) {
    opt = opt || {}; var start = opt.start || 'q0', Z = opt.bottom || 'Z', finals = (opt.finals || 'qf').split(/[\s,]+/), mode = opt.mode || 'final', rules = [];
    String(rulesText).split(/\n|;/).map(function (l) { return l.trim(); }).filter(Boolean).forEach(function (l) {
      var m = l.match(/^(\w+)\s*,\s*(\S)\s*,\s*(\S)\s*(->|→)\s*(\w+)\s*,\s*(\S+)$/);
      if (!m) throw new Error('Cannot read the rule "' + l + '". Write it like q0,a,Z -> q0,AZ.');
      function eps(x) { return x === 'e' || x === 'ε' ? '' : x; }
      rules.push({ q: m[1], a: eps(m[2]), X: m[3], p: m[5], push: eps(m[6]) });
    });
    var w = String(input).replace(/\s+/g, ''), seen = {}, queue = [{ q: start, i: 0, st: Z, path: [] }], found = null, visited = 0;
    while (queue.length && visited < 20000) {
      var c = queue.shift(), key = c.q + '|' + c.i + '|' + c.st; if (seen[key]) continue; seen[key] = true; visited++;
      if (c.i === w.length && ((mode === 'final' && finals.indexOf(c.q) >= 0) || (mode === 'empty' && c.st === ''))) { found = c; break; }
      if (c.st.length > w.length * 2 + 10) continue;
      rules.forEach(function (r) {
        if (r.q !== c.q || !c.st.length || r.X !== c.st[0]) return;
        if (r.a && w[c.i] !== r.a) return;
        var ni = c.i + (r.a ? 1 : 0), ns = r.push + c.st.slice(1);
        queue.push({ q: r.p, i: ni, st: ns, path: c.path.concat(['(' + r.p + ', ' + (w.slice(ni) || 'ε') + ', ' + (ns || 'ε') + ')']) });
      });
    }
    return { accepted: !!found, moves: found ? found.path.length : null, path: found ? ['(' + start + ', ' + (w || 'ε') + ', ' + Z + ')'].concat(found.path) : [], explored: visited };
  };
  // Post Correspondence Problem: check a proposed index sequence against tiles [[top, bottom], ...] (indices from 1).
  E.pcp = function (tiles, seq) {
    if (typeof tiles === 'string') tiles = tiles.split(/\n|;/).map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) { var p = l.split('/'); if (p.length !== 2) throw new Error('Write each tile as top/bottom, such as ab/a.'); return [p[0].trim(), p[1].trim()]; });
    if (typeof seq === 'string') seq = seq.split(/[\s,]+/).filter(Boolean).map(Number);
    var top = '', bottom = '';
    seq.forEach(function (k) { if (!(k >= 1 && k <= tiles.length && k % 1 === 0)) throw new Error('Tile number ' + k + ' does not exist.'); top += tiles[k - 1][0]; bottom += tiles[k - 1][1]; });
    return { top: top, bottom: bottom, match: !!seq.length && top === bottom };
  };
  // Closure of language classes under an operation (standard textbook results). (E.closure is the attribute closure used by DBMS.)
  E.langClosure = function (cls, op) {
    var T = { regular: { union: true, concatenation: true, star: true, intersection: true, complement: true, difference: true, reversal: true, homomorphism: true },
      dcfl: { union: false, concatenation: false, star: false, intersection: false, complement: true, difference: false, reversal: false, homomorphism: false },
      cfl: { union: true, concatenation: true, star: true, intersection: false, complement: false, difference: false, reversal: true, homomorphism: true },
      csl: { union: true, concatenation: true, star: true, intersection: true, complement: true, difference: true, reversal: true, homomorphism: false },
      recursive: { union: true, concatenation: true, star: true, intersection: true, complement: true, difference: true, reversal: true, homomorphism: false },
      re: { union: true, concatenation: true, star: true, intersection: true, complement: false, difference: false, reversal: true, homomorphism: true } };
    if (!T[cls] || !(op in T[cls])) throw new Error('Unknown class or operation.');
    return { closed: T[cls][op] };
  };

  /* =============== Web server tools: forms, npm versions, Git, PHP–MySQL paging, cookies, XML DOM (chapter "cs-web-server-tools") =============== */
  // Parse "name=value" lines (or "name=value&name2=value2") into [[name, value], ...]. Values are kept exactly as typed (spaces included).
  function webFields(text) {
    var lines = String(text).indexOf('\n') >= 0 ? String(text).split('\n') : String(text).split('&').reduce(function (a, seg) {
      // a piece with no "=" (as in "city=Gaya & Nalanda") belongs to the value before it
      if (a.length && seg.indexOf('=') < 0) a[a.length - 1] += '&' + seg; else a.push(seg); return a; }, []);
    return lines.map(function (l) { return l.replace(/\r$/, ''); }).filter(function (l) { return l.trim(); }).map(function (l) {
      var i = l.indexOf('='); if (i < 1) throw new Error('Write each field as name=value, such as city=Patna.'); return [l.slice(0, i).trim(), l.slice(i + 1)];
    });
  }
  // application/x-www-form-urlencoded (the HTML form rule): letters, digits and * - . _ stay; a space becomes +; every other byte of the UTF-8 text becomes %XX.
  function formEnc(s) {
    var out = '', b = unescape(encodeURIComponent(String(s)));
    for (var i = 0; i < b.length; i++) { var c = b.charAt(i), k = b.charCodeAt(i);
      if (/[A-Za-z0-9*\-._]/.test(c)) out += c; else if (c === ' ') out += '+'; else out += '%' + (k < 16 ? '0' : '') + k.toString(16).toUpperCase(); }
    return out;
  }
  E.formEncode = function (text) {
    var f = webFields(text), enc = f.map(function (p) { return formEnc(p[0]) + '=' + formEnc(p[1]); }).join('&');
    return { fields: f.length, encoded: enc, bytes: enc.length };
  };
  // What the browser sends for <form method="GET|POST" action="...">: request line, headers that change, body and Content-Length.
  E.httpForm = function (method, action, text) {
    method = String(method).toUpperCase(); if (method !== 'GET' && method !== 'POST') throw new Error('A form method is GET or POST.');
    var q = E.formEncode(text).encoded, path = String(action || '/').trim() || '/';
    if (method === 'GET') { var url = path + (q ? '?' + q : ''); return { method: method, requestLine: 'GET ' + url + ' HTTP/1.1', url: url, urlLength: url.length, body: '', contentLength: 0, inUrl: true }; }
    return { method: method, requestLine: 'POST ' + path + ' HTTP/1.1', url: path, urlLength: path.length, body: q, contentLength: q.length, contentType: 'application/x-www-form-urlencoded', inUrl: false };
  };
  // npm semantic-version ranges: exact 1.2.3, ^1.2.3, ~1.2.3, >=1.2.3, 1.2.x / 1.x / *. Returns the allowed interval and whether a version fits.
  function sv(v) { var m = String(v).trim().replace(/^v/, '').match(/^(\d+)\.(\d+)\.(\d+)$/); if (!m) throw new Error('Write a version as major.minor.patch, such as 4.18.2.'); return [+m[1], +m[2], +m[3]]; }
  function svCmp(a, b) { for (var i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1; return 0; }
  E.semver = function (range, version) {
    var r = String(range).trim(), lo, hi = null, m;
    if (r === '*' || r === 'x' || r === '') { lo = [0, 0, 0]; }
    else if ((m = r.match(/^(\d+)\.(x|\*)(\.(x|\*))?$/))) { lo = [+m[1], 0, 0]; hi = [+m[1] + 1, 0, 0]; }
    else if ((m = r.match(/^(\d+)\.(\d+)\.(x|\*)$/))) { lo = [+m[1], +m[2], 0]; hi = [+m[1], +m[2] + 1, 0]; }
    else if (r[0] === '^') { lo = sv(r.slice(1)); hi = lo[0] > 0 ? [lo[0] + 1, 0, 0] : lo[1] > 0 ? [0, lo[1] + 1, 0] : [0, 0, lo[2] + 1]; }
    else if (r[0] === '~') { lo = sv(r.slice(1)); hi = [lo[0], lo[1] + 1, 0]; }
    else if (r.slice(0, 2) === '>=') { lo = sv(r.slice(2)); }
    else { lo = sv(r); hi = [lo[0], lo[1], lo[2] + 1]; }
    var v = sv(version), ok = svCmp(v, lo) >= 0 && (!hi || svCmp(v, hi) < 0);
    return { satisfies: ok, from: lo.join('.'), below: hi ? hi.join('.') : null };
  };
  // A tiny Git simulator: commit "msg", branch b, checkout b / switch b, checkout -b b / switch -c b, merge b, log.
  // Commits are numbered C1, C2, ...; a merge is fast-forward, a merge commit, or "already up to date". (File contents and conflicts are not modelled.)
  E.git = function (text) {
    var C = {}, n = 0, br = { main: null }, head = 'main', events = [];
    function anc(x, y) { // is x an ancestor of (or equal to) y?
      var st = [y], seen = {}; while (st.length) { var k = st.pop(); if (!k || seen[k]) continue; if (k === x) return true; seen[k] = true; st.push.apply(st, C[k].parents); } return false; }
    function mk(msg, parents) { n++; var id = 'C' + n; C[id] = { id: id, msg: msg, parents: parents.filter(Boolean) }; br[head] = id; return id; }
    String(text).split(/\n|;/).map(function (l) { return l.trim().replace(/^git\s+/, ''); }).filter(Boolean).forEach(function (l) {
      var m;
      if ((m = l.match(/^commit(?:\s+-m)?\s*(?:"([^"]*)"|'([^']*)'|(.*))$/))) { var msg = (m[1] || m[2] || m[3] || '').trim() || 'commit'; var id = mk(msg, [br[head]]); events.push(id + ' on ' + head + ': ' + msg); }
      else if ((m = l.match(/^(?:checkout\s+-b|switch\s+-c)\s+(\S+)$/))) { if (m[1] in br) throw new Error('Branch ' + m[1] + ' already exists.'); br[m[1]] = br[head]; head = m[1]; events.push('new branch ' + m[1] + ' at ' + (br[head] || '(no commit)') + ', HEAD → ' + head); }
      else if ((m = l.match(/^branch\s+(\S+)$/))) { if (m[1] in br) throw new Error('Branch ' + m[1] + ' already exists.'); br[m[1]] = br[head]; events.push('new branch ' + m[1] + ' at ' + (br[head] || '(no commit)')); }
      else if ((m = l.match(/^(?:checkout|switch)\s+(\S+)$/))) { if (!(m[1] in br)) throw new Error('No branch called ' + m[1] + '.'); head = m[1]; events.push('HEAD → ' + head + ' (' + (br[head] || 'no commit') + ')'); }
      else if ((m = l.match(/^merge\s+(\S+)$/))) {
        var o = m[1]; if (!(o in br)) throw new Error('No branch called ' + o + '.'); var a = br[head], b = br[o];
        if (!b || anc(b, a)) events.push('merge ' + o + ' into ' + head + ': already up to date');
        else if (!a || anc(a, b)) { br[head] = b; events.push('merge ' + o + ' into ' + head + ': fast-forward to ' + b); }
        else { var mid = mk('Merge ' + o + ' into ' + head, [a, b]); events.push('merge ' + o + ' into ' + head + ': merge commit ' + mid + ' (parents ' + a + ', ' + b + ')'); }
      }
      else if (/^(log|status|init|add\b.*)$/.test(l)) { /* no effect on the graph */ }
      else throw new Error('Cannot read "' + l + '". Use commit "msg", branch x, checkout x, checkout -b x, merge x.');
    });
    var log = [], k = br[head], seen = {};
    // first-parent log of the current branch, newest first
    while (k && !seen[k]) { seen[k] = true; log.push(k); k = C[k].parents[0]; }
    var mergeCommits = Object.keys(C).filter(function (id) { return C[id].parents.length > 1; });
    var all = {}; (function walk(x) { if (!x || all[x]) return; all[x] = true; C[x].parents.forEach(walk); })(br[head]);
    return { head: head, headCommit: br[head], branches: br, commits: n, mergeCommits: mergeCommits, log: log, reachable: Object.keys(all).length, events: events };
  };
  // Paging a MySQL result: page p (from 1) of k rows each, out of total rows.
  E.paginate = function (total, perPage, page) {
    total = +total; perPage = +perPage; page = +page;
    if (!(total >= 0 && perPage >= 1 && page >= 1) || total % 1 || perPage % 1 || page % 1) throw new Error('Rows, rows per page and page number must be whole numbers (rows per page and page at least 1).');
    var pages = Math.max(1, Math.ceil(total / perPage)), offset = (page - 1) * perPage, first = offset + 1, last = Math.min(total, offset + perPage);
    return { pages: pages, offset: offset, limit: perPage, sql: 'LIMIT ' + perPage + ' OFFSET ' + offset, shortSql: 'LIMIT ' + offset + ', ' + perPage, first: first <= total ? first : null, last: first <= total ? last : null, rowsOnPage: Math.max(0, last - offset), exists: page <= pages };
  };
  // When a cookie set at hh:mm(:ss) with Max-Age seconds stops being sent (same day clock, wraps past midnight).
  E.cookieExpiry = function (setAt, maxAge) {
    var m = String(setAt).trim().match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/); if (!m) throw new Error('Write the time as hh:mm or hh:mm:ss (24-hour).');
    maxAge = +maxAge; if (!(maxAge % 1 === 0)) throw new Error('Max-Age is a whole number of seconds.');
    if (maxAge <= 0) return { deleteNow: true, expiresAt: null, days: 0 };
    var s = (+m[1]) * 3600 + (+m[2]) * 60 + (+(m[3] || 0)) + maxAge, d = Math.floor(s / 86400), r = s % 86400;
    function p(x) { return (x < 10 ? '0' : '') + x; }
    return { deleteNow: false, expiresAt: p(Math.floor(r / 3600)) + ':' + p(Math.floor(r % 3600 / 60)) + ':' + p(r % 60), days: d };
  };
  // A small XML parser that builds a DOM-like tree, checks well-formedness and answers getElementsByTagName(tag) and attribute look-ups.
  function xmlParse(text) {
    var s = String(text).replace(/<\?[\s\S]*?\?>/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<!DOCTYPE[\s\S]*?>/i, ''), i = 0, root = null, stack = [], count = 0;
    function ent(t) { return t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&'); }
    while (i < s.length) {
      var lt = s.indexOf('<', i);
      var txt = lt < 0 ? s.slice(i) : s.slice(i, lt);
      if (txt.trim()) { if (!stack.length) throw new Error('Text outside the root element: "' + txt.trim().slice(0, 20) + '".'); stack[stack.length - 1].children.push({ text: ent(txt) }); }
      if (lt < 0) break;
      var gt = s.indexOf('>', lt); if (gt < 0) throw new Error('A tag is not closed with >.');
      var tag = s.slice(lt + 1, gt).trim(), m;
      if (tag[0] === '/') { var nm = tag.slice(1).trim(), top = stack.pop(); if (!top) throw new Error('Closing tag </' + nm + '> has no opening tag.'); if (top.name !== nm) throw new Error('Tags are not properly nested: <' + top.name + '> is closed by </' + nm + '>.'); }
      else if ((m = tag.match(/^([A-Za-z_][\w.\-:]*)([\s\S]*?)(\/?)$/))) {
        var el = { name: m[1], attrs: {}, children: [] }, ar = /([A-Za-z_][\w.\-:]*)\s*=\s*("([^"]*)"|'([^']*)')/g, a, rest = m[2].replace(ar, '').trim();
        if (rest) throw new Error('Attribute values must be in quotes (in <' + m[1] + '>).');
        while ((a = ar.exec(m[2]))) { if (a[1] in el.attrs) throw new Error('Attribute ' + a[1] + ' appears twice in <' + m[1] + '>.'); el.attrs[a[1]] = ent(a[3] != null ? a[3] : a[4]); }
        count++;
        if (stack.length) stack[stack.length - 1].children.push(el); else { if (root) throw new Error('More than one root element (<' + root.name + '> and <' + el.name + '>).'); root = el; }
        if (!m[3]) stack.push(el);
      } else throw new Error('Cannot read the tag <' + tag.slice(0, 20) + '>.');
      i = gt + 1;
    }
    if (stack.length) throw new Error('<' + stack[stack.length - 1].name + '> is never closed.');
    if (!root) throw new Error('There is no root element.');
    return { root: root, count: count };
  }
  function xmlText(n) { return n.text != null ? n.text : n.children.map(xmlText).join(''); }
  E.xmlDom = function (text, tag, attr) {
    var r; try { r = xmlParse(text); } catch (e) { return { wellFormed: false, error: e.message }; }
    var found = [], depth = 0;
    (function walk(n, d) { if (n.text != null) return; depth = Math.max(depth, d); if (!tag || n.name === tag || tag === '*') found.push(n); n.children.forEach(function (c) { walk(c, d + 1); }); })(r.root, 1);
    return { wellFormed: true, root: r.root.name, elements: r.count, depth: depth, matches: tag ? found.length : null,
      texts: tag ? found.map(function (n) { return xmlText(n).trim(); }) : null,
      attrs: tag && attr ? found.map(function (n) { return attr in n.attrs ? n.attrs[attr] : null; }) : null,
      rootChildren: r.root.children.filter(function (c) { return c.text == null; }).length };
  };

  /* =============== Network layer: FLSM lists, VLSM, route aggregation, IPv6 notation, longest-prefix match, distance-vector update (chapter "cs-cn-network-layer") =============== */
  function cidr(s) { var m = String(s).trim().match(/^([\d.]+)\s*\/\s*(\d{1,2})$/); if (!m) throw new Error('Write a block as address/prefix, such as 192.168.1.0/24.'); return { ip: m[1], prefix: +m[2] }; }
  function hostBits(n) { var h = 0; while (Math.pow(2, h) - 2 < n) h++; return Math.max(h, 2); }
  // Fixed-length subnetting: split net/prefix into equal subnets of newPrefix and list them.
  E.flsm = function (ip, prefix, newPrefix) {
    prefix = +prefix; newPrefix = +newPrefix;
    if (!(newPrefix >= prefix && newPrefix <= 30)) throw new Error('The new prefix must be between the old prefix and /30.');
    var base = E.subnet(ip, prefix), start = toInt(E.parseIP(base.network)), size = Math.pow(2, 32 - newPrefix), count = Math.pow(2, newPrefix - prefix), list = [];
    for (var i = 0; i < count && i < 256; i++) { var n = start + i * size; list.push({ n: i + 1, network: toIP(n), first: toIP(n + 1), last: toIP(n + size - 2), broadcast: toIP(n + size - 1) }); }
    return { borrowed: newPrefix - prefix, subnets: count, size: size, hosts: size - 2, mask: E.subnet('0.0.0.0', newPrefix).mask, list: list, listed: list.length };
  };
  // Variable-length subnetting: biggest need first, each block the smallest power of two that holds need + 2 addresses.
  E.vlsm = function (ip, prefix, needs) {
    var base = E.subnet(ip, prefix), cur = toInt(E.parseIP(base.network)), end = toInt(E.parseIP(base.broadcast)), out = [], used = 0;
    var items = (Array.isArray(needs) ? needs : String(needs).split(/[,\n]+/)).map(function (x, i) {
      x = String(x).trim(); var m = x.match(/^(?:([^:=]+?)\s*[:=]\s*)?(\d+)$/); if (!m) throw new Error('Write each need as a number of hosts, such as LAN-A: 100.');
      return { name: (m[1] || 'Net ' + (i + 1)).trim(), need: +m[2], order: i }; }).filter(function (x) { return x.need > 0; });
    items.sort(function (a, b) { return b.need - a.need || a.order - b.order; });
    items.forEach(function (it) {
      var h = hostBits(it.need), size = Math.pow(2, h), pre = 32 - h;
      if (cur + size - 1 > end) { out.push({ name: it.name, need: it.need, prefix: pre, size: size, fits: false }); return; }
      out.push({ name: it.name, need: it.need, prefix: pre, size: size, hosts: size - 2, network: toIP(cur), first: toIP(cur + 1), last: toIP(cur + size - 2), broadcast: toIP(cur + size - 1), mask: E.subnet('0.0.0.0', pre).mask, wasted: size - 2 - it.need, fits: true });
      cur += size; used += size;
    });
    return { allocations: out, used: used, total: base.size, free: base.size - used, nextFree: cur <= end ? toIP(cur) : null, allFit: out.every(function (a) { return a.fits; }) };
  };
  // Route aggregation (supernetting): the smallest single block that holds every listed block.
  E.aggregate = function (blocks) {
    var list = (Array.isArray(blocks) ? blocks : String(blocks).split(/[,\s]+/)).filter(Boolean).map(cidr);
    if (list.length < 1) throw new Error('List at least one block.');
    var ranges = list.map(function (b) { var s = E.subnet(b.ip, b.prefix); if (s.network !== b.ip) throw new Error(b.ip + '/' + b.prefix + ' is not a network address (it should be ' + s.network + '/' + b.prefix + ').'); return [toInt(E.parseIP(s.network)), toInt(E.parseIP(s.broadcast))]; });
    var lo = Math.min.apply(null, ranges.map(function (r) { return r[0]; })), hi = Math.max.apply(null, ranges.map(function (r) { return r[1]; })), p = 32;
    while (p > 0) { var mask = p === 0 ? 0 : (0xFFFFFFFF << (32 - p)) >>> 0; if (((lo & mask) >>> 0) === ((hi & mask) >>> 0)) break; p--; }
    var sup = E.subnet(toIP(lo), p), covered = ranges.reduce(function (a, r) { return a + (r[1] - r[0] + 1); }, 0);
    return { supernet: sup.network + '/' + p, prefix: p, mask: sup.mask, size: sup.size, covered: covered, exact: covered === sup.size, extra: sup.size - covered, commonBits: p };
  };
  // IPv6: expand to 8 full groups, compress (leading zeros dropped, the longest run of 2+ zero groups as ::), and name the address type.
  E.ipv6 = function (s) {
    s = String(s).trim().toLowerCase();
    if (!/^[0-9a-f:]+$/.test(s)) throw new Error('An IPv6 address uses only hex digits 0–9, a–f and colons.');
    if ((s.match(/::/g) || []).length > 1) throw new Error(':: may appear only once in an address.');
    var parts;
    if (s.indexOf('::') >= 0) { var lr = s.split('::'), L = lr[0] ? lr[0].split(':') : [], R = lr[1] ? lr[1].split(':') : [];
      if (L.length + R.length > 7) throw new Error('Too many groups around ::.');
      parts = L.concat(Array(8 - L.length - R.length).fill('0'), R); }
    else parts = s.split(':');
    if (parts.length !== 8) throw new Error('An IPv6 address has 8 groups (or fewer with ::).');
    parts.forEach(function (g) { if (!/^[0-9a-f]{1,4}$/.test(g)) throw new Error('Each group has 1 to 4 hex digits ("' + g + '").'); });
    var full = parts.map(function (g) { return ('0000' + g).slice(-4); }), short = full.map(function (g) { return g.replace(/^0+(?=.)/, ''); });
    var best = -1, bestLen = 0; for (var i = 0; i < 8;) { if (short[i] === '0') { var j = i; while (j < 8 && short[j] === '0') j++; if (j - i > bestLen) { best = i; bestLen = j - i; } i = j; } else i++; }
    var comp = bestLen >= 2 ? short.slice(0, best).join(':') + '::' + short.slice(best + bestLen).join(':') : short.join(':');
    var first = parseInt(full[0], 16), type = full.join('') === '0'.repeat(32) ? 'unspecified (::)' : full.join('') === '0'.repeat(31) + '1' ? 'loopback (::1)' :
      (first & 0xff00) === 0xff00 ? 'multicast (ff00::/8)' : (first & 0xffc0) === 0xfe80 ? 'link-local (fe80::/10)' : (first & 0xfe00) === 0xfc00 ? 'unique local (fc00::/7)' : (first & 0xe000) === 0x2000 ? 'global unicast (2000::/3)' : 'other / reserved';
    return { expanded: full.join(':'), compressed: comp, groups: 8, zeroGroupsDropped: bestLen >= 2 ? bestLen : 0, type: type };
  };
  // Longest-prefix match: which routing-table entry a router uses for a destination.
  E.lpm = function (table, dest) {
    var d = toInt(E.parseIP(dest)), rows = (Array.isArray(table) ? table : String(table).split('\n')).map(function (l) { return String(l).trim(); }).filter(Boolean).map(function (l) {
      var m = l.match(/^([\d.]+\/\d{1,2})\s*(?:->|→|via|,)?\s*(.*)$/); if (!m) throw new Error('Write each route as block -> next hop, such as 10.1.0.0/16 -> R2.'); var b = cidr(m[1]); return { block: m[1].replace(/\s/g, ''), ip: b.ip, prefix: b.prefix, hop: m[2].trim() || '?' }; });
    var matches = rows.filter(function (r) { var mask = r.prefix === 0 ? 0 : (0xFFFFFFFF << (32 - r.prefix)) >>> 0; return ((d & mask) >>> 0) === ((toInt(E.parseIP(r.ip)) & mask) >>> 0); });
    matches.sort(function (a, b) { return b.prefix - a.prefix; });
    return { matches: matches.map(function (r) { return r.block; }), chosen: matches.length ? matches[0].block : null, nextHop: matches.length ? matches[0].hop : null };
  };
  // One distance-vector (Bellman–Ford) update at a router: D(x) = min over neighbours v of c(v) + Dv(x).
  E.dvUpdate = function (self, links, vectors) {
    var dests = {}, table = {}; dests[self] = 1;
    Object.keys(vectors).forEach(function (v) { Object.keys(vectors[v]).forEach(function (x) { dests[x] = 1; }); dests[v] = 1; });
    Object.keys(dests).sort().forEach(function (x) {
      if (x === self) { table[x] = { cost: 0, via: '-' }; return; }
      var best = Infinity, via = null, tries = [];
      Object.keys(links).sort().forEach(function (v) { var dv = v === x ? 0 : (vectors[v] && vectors[v][x] != null ? vectors[v][x] : Infinity), c = links[v] + dv; tries.push(v + ': ' + links[v] + ' + ' + (dv === Infinity ? '∞' : dv) + ' = ' + (c === Infinity ? '∞' : c)); if (c < best) { best = c; via = v; } });
      table[x] = { cost: best === Infinity ? null : best, via: via, tries: tries };
    });
    return table;
  };

  /* =============== Number systems II: binary arithmetic, signed numbers, IEEE 754 (chapter "cs-dl-number-systems") =============== */
  function bits01(x, what) { x = String(x).replace(/\s/g, ''); if (!/^[01]+$/.test(x)) throw new Error((what || 'A binary number') + ' may use only 0 and 1.'); return x; }
  function padL(x, n) { while (x.length < n) x = '0' + x; return x; }
  // a − b on unsigned binary using the 2's complement (or 1's complement with end-around carry) of b, on the width of the longer number.
  E.subComplement = function (a, b, method) {
    a = bits01(a, 'The first number'); b = bits01(b, 'The second number'); method = String(method || '2');
    var n = Math.max(a.length, b.length); a = padL(a, n); b = padL(b, n);
    var ones = b.split('').map(function (c) { return c === '0' ? '1' : '0'; }).join(''), steps = [];
    steps.push('Make both ' + n + ' bits: A = ' + a + ', B = ' + b + '.');
    steps.push('1’s complement of B (flip every bit): ' + ones + '.');
    var addend = ones;
    if (method === '2') { addend = E.addBinary(ones, '1').sum.slice(-n); steps.push('2’s complement of B (1’s complement + 1): ' + addend + '.'); }
    var raw = E.addBinary(a, addend), carry = raw.sum.length > n ? 1 : 0, low = raw.sum.slice(-n), result, negative = false;
    steps.push('A + ' + (method === '2' ? '2’s' : '1’s') + ' complement of B = ' + (carry ? '1 ' : '') + low + (carry ? ' (carry out 1)' : ' (no carry out)') + '.');
    if (method === '2') {
      if (carry) { result = low; steps.push('Carry out 1 → the answer is positive: drop the carry. A − B = ' + low + '.'); }
      else { negative = true; var mag = E.addBinary(low.split('').map(function (c) { return c === '0' ? '1' : '0'; }).join(''), '1').sum.slice(-n); result = mag; steps.push('No carry → the answer is negative: take the 2’s complement of ' + low + ' = ' + mag + '. A − B = −' + mag + '.'); }
    } else {
      if (carry) { result = E.addBinary(low, '1').sum.slice(-n); steps.push('Carry out 1 → add it back (end-around carry): ' + low + ' + 1 = ' + result + '. A − B = ' + result + '.'); }
      else { negative = true; result = low.split('').map(function (c) { return c === '0' ? '1' : '0'; }).join(''); steps.push('No carry → the answer is negative: take the 1’s complement of ' + low + ' = ' + result + '. A − B = −' + result + '.'); }
    }
    var val = parseInt(result, 2) * (negative ? -1 : 1);
    return { n: n, ones: ones, addend: addend, sumBits: low, carry: carry, negative: negative, magnitude: result, value: val, check: parseInt(a, 2) - parseInt(b, 2), steps: steps };
  };
  // n-bit two's complement addition of two decimal integers, with carry out and overflow.
  E.signedAdd = function (x, y, bits) {
    x = +x; y = +y; bits = +bits || 8;
    var A = E.complements(x, bits).twos, B = E.complements(y, bits).twos, s = E.addBinary(A, B), carry = s.sum.length > bits ? 1 : 0, low = s.sum.slice(-bits);
    var val = low[0] === '1' ? parseInt(low, 2) - Math.pow(2, bits) : parseInt(low, 2), overflow = (A[0] === B[0]) && (low[0] !== A[0]);
    return { a: A, b: B, sum: low, carryOut: carry, overflow: overflow, value: val, trueSum: x + y, carries: s.carries };
  };
  // Shift-and-add binary multiplication.
  E.binMul = function (a, b) {
    a = bits01(a, 'The multiplicand').replace(/^0+(?=.)/, ''); b = bits01(b, 'The multiplier').replace(/^0+(?=.)/, '');
    var partials = [], total = '0';
    for (var i = b.length - 1, k = 0; i >= 0; i--, k++) { var p = b[i] === '1' ? a + Array(k + 1).join('0') : Array(a.length + k + 1).join('0'); partials.push(p); total = E.addBinary(total, p).sum.replace(/^0+(?=.)/, ''); }
    return { partials: partials, product: total, decimal: parseInt(a, 2) * parseInt(b, 2), check: parseInt(total, 2) };
  };
  // Binary long division (restoring, as on paper).
  E.binDiv = function (a, b) {
    a = bits01(a, 'The dividend').replace(/^0+(?=.)/, ''); b = bits01(b, 'The divisor').replace(/^0+(?=.)/, '');
    if (!/1/.test(b)) throw new Error('Division by zero is not defined.');
    var dv = parseInt(b, 2), rem = 0, q = '', steps = [];
    for (var i = 0; i < a.length; i++) { rem = rem * 2 + +a[i]; if (rem >= dv) { steps.push('Bring down ' + a[i] + ' → ' + rem.toString(2) + ' ≥ ' + b + ': write 1, subtract → ' + (rem - dv).toString(2)); q += '1'; rem -= dv; } else { steps.push('Bring down ' + a[i] + ' → ' + rem.toString(2) + ' < ' + b + ': write 0'); q += '0'; } }
    q = q.replace(/^0+(?=.)/, '');
    return { quotient: q, remainder: rem.toString(2), qDec: parseInt(q, 2), rDec: rem, steps: steps };
  };
  // IEEE 754 single (32) or double (64) precision: decimal → fields, using the machine's own encoding for the exact bits.
  E.ieee754 = function (num, prec) {
    prec = +prec === 64 ? 64 : 32; var str = String(num).trim(), x = Number(str);
    if (str === '' || isNaN(x) && !/^nan$/i.test(str)) throw new Error('Enter a decimal number such as -13.625.');
    var buf = new ArrayBuffer(8), dv = new DataView(buf), bitsStr = '', i;
    if (prec === 32) { dv.setFloat32(0, x); for (i = 0; i < 4; i++) bitsStr += padL(dv.getUint8(i).toString(2), 8); }
    else { dv.setFloat64(0, x); for (i = 0; i < 8; i++) bitsStr += padL(dv.getUint8(i).toString(2), 8); }
    var eb = prec === 32 ? 8 : 11, bias = prec === 32 ? 127 : 1023, sign = bitsStr[0], exp = bitsStr.slice(1, 1 + eb), man = bitsStr.slice(1 + eb), e = parseInt(exp, 2), kind;
    if (e === 0) kind = /1/.test(man) ? 'subnormal' : 'zero'; else if (e === Math.pow(2, eb) - 1) kind = /1/.test(man) ? 'NaN' : 'infinity'; else kind = 'normal';
    var hex = ''; for (i = 0; i < bitsStr.length; i += 4) hex += parseInt(bitsStr.slice(i, i + 4), 2).toString(16).toUpperCase();
    var stored = prec === 32 ? dv.getFloat32(0) : dv.getFloat64(0), steps = [];
    if (kind === 'normal') {
      var ax = Math.abs(x), unb = e - bias;
      steps.push('Sign: the number is ' + (sign === '1' ? 'negative → S = 1' : 'positive → S = 0') + '.');
      steps.push('Normalise: ' + ax + ' = 1.' + (man.replace(/0+$/, '') || '0') + (stored === x ? '' : '…') + ' × 2^' + unb + ' (move the binary point until one 1 is left before it).');
      steps.push('Biased exponent = ' + unb + ' + ' + bias + ' = ' + e + ' = ' + exp + '.');
      steps.push('Mantissa (fraction after the leading 1, ' + man.length + ' bits): ' + man + '.');
    }
    return { sign: sign, exponent: exp, mantissa: man, bits: bitsStr, hex: hex, biasedExponent: e, unbiased: kind === 'normal' ? e - bias : (kind === 'subnormal' ? 1 - bias : null), bias: bias, kind: kind, stored: stored, exact: stored === x, steps: steps };
  };
  // Decode IEEE 754 from hex (8 or 16 digits) or bits (32 or 64).
  E.ieee754Decode = function (code) {
    var c = String(code).replace(/\s|^0x/gi, ''), bitsStr;
    if (/^[01]{32}$|^[01]{64}$/.test(c)) bitsStr = c;
    else if (/^[0-9a-f]{8}$|^[0-9a-f]{16}$/i.test(c)) bitsStr = c.split('').map(function (h) { return padL(parseInt(h, 16).toString(2), 4); }).join('');
    else throw new Error('Give 8 or 16 hex digits, or 32 or 64 bits.');
    var prec = bitsStr.length, eb = prec === 32 ? 8 : 11, bias = prec === 32 ? 127 : 1023, sign = bitsStr[0], exp = bitsStr.slice(1, 1 + eb), man = bitsStr.slice(1 + eb), e = parseInt(exp, 2), frac = 0;
    for (var i = 0; i < man.length; i++) if (man[i] === '1') frac += Math.pow(2, -(i + 1));
    var value, kind;
    if (e === 0) { kind = frac ? 'subnormal' : 'zero'; value = frac * Math.pow(2, 1 - bias); }
    else if (e === Math.pow(2, eb) - 1) { kind = frac ? 'NaN' : 'infinity'; value = frac ? NaN : Infinity; }
    else { kind = 'normal'; value = (1 + frac) * Math.pow(2, e - bias); }
    if (sign === '1') value = -value;
    return { precision: prec, sign: sign, exponent: exp, mantissa: man, biasedExponent: e, unbiased: kind === 'normal' ? e - bias : null, significand: kind === 'normal' ? 1 + frac : frac, value: value, kind: kind };
  };

  /* =============== Boolean expressions: truth tables, canonical forms, POS, equivalence (chapter "cs-dl-boolean-algebra") =============== */
  // Grammar: OR (+ | ∨) < XOR (⊕ ^) < AND (· * . & ∧ or juxtaposition) < NOT (postfix ' or ′, prefix ~ ! ¬). Variables are single capital letters; 0 and 1 are constants.
  E.boolParse = function (src) {
    var s = String(src || '').replace(/\s+/g, ''), i = 0;
    if (!s) throw new Error('Type a Boolean expression such as AB\' + C.');
    function peek() { return s[i]; }
    function fail(msg) { throw new Error(msg + ' (at position ' + (i + 1) + ' of "' + s + '")'); }
    function orE() { var n = xorE(); while (peek() === '+' || peek() === '|' || peek() === '∨') { i++; n = { op: '+', a: n, b: xorE() }; } return n; }
    function xorE() { var n = andE(); while (peek() === '⊕' || peek() === '^') { i++; n = { op: '^', a: n, b: andE() }; } return n; }
    function startsAtom(c) { return c && (/[A-Z01(~!¬]/.test(c)); }
    function andE() { var n = notE(); for (;;) { var c = peek(); if (c === '·' || c === '*' || c === '.' || c === '&' || c === '∧') { i++; n = { op: '&', a: n, b: notE() }; } else if (startsAtom(c)) n = { op: '&', a: n, b: notE() }; else return n; } }
    function notE() { var c = peek(); if (c === '~' || c === '!' || c === '¬') { i++; return { op: '!', a: notE() }; } var n = atom(); while (peek() === "'" || peek() === '′' || peek() === '’') { i++; n = { op: '!', a: n }; } return n; }
    function atom() { var c = peek(); if (c === '(') { i++; var n = orE(); if (peek() !== ')') fail('Missing )'); i++; return n; } if (c === '0' || c === '1') { i++; return { op: 'c', v: +c }; } if (/[A-Z]/.test(c || '')) { i++; return { op: 'v', v: c }; } if (c && /[a-z]/.test(c)) fail('Use capital letters for variables'); fail(c ? 'Unexpected "' + c + '"' : 'The expression ends too early'); }
    var tree = orE(); if (i < s.length) fail('Unexpected "' + s[i] + '"');
    var vars = []; (function walk(n) { if (n.op === 'v' && vars.indexOf(n.v) < 0) vars.push(n.v); if (n.a) walk(n.a); if (n.b) walk(n.b); })(tree);
    vars.sort(); if (vars.length > 8) throw new Error('Use at most 8 variables.');
    return { tree: tree, vars: vars };
  };
  function boolEval(n, env) { switch (n.op) { case 'c': return n.v; case 'v': return env[n.v]; case '!': return 1 - boolEval(n.a, env); case '&': return boolEval(n.a, env) & boolEval(n.b, env); case '+': return boolEval(n.a, env) | boolEval(n.b, env); default: return boolEval(n.a, env) ^ boolEval(n.b, env); } }
  function mtTerm(m, vars, kind) { // kind 'min' → AB'C ; 'max' → (A' + B + C')
    var n = vars.length, out = [];
    for (var k = 0; k < n; k++) { var bit = (m >> (n - 1 - k)) & 1; out.push(kind === 'min' ? vars[k] + (bit ? '' : "'") : vars[k] + (bit ? "'" : '')); }
    return kind === 'min' ? out.join('') : '(' + out.join(' + ') + ')';
  }
  // Truth table and canonical forms of an expression. vars (optional) fixes the variable list and order, e.g. 'ABC'.
  E.boolExpr = function (expr, varsOpt) {
    var P = E.boolParse(expr), vars = varsOpt ? String(varsOpt).split('') : P.vars;
    P.vars.forEach(function (v) { if (vars.indexOf(v) < 0) throw new Error('Variable ' + v + ' is not in the list ' + vars.join('') + '.'); });
    if (!vars.length) vars = ['A'];
    var n = vars.length, rows = [], minterms = [], maxterms = [];
    for (var m = 0; m < (1 << n); m++) { var env = {}; for (var k = 0; k < n; k++) env[vars[k]] = (m >> (n - 1 - k)) & 1; var f = boolEval(P.tree, env); rows.push({ m: m, bits: padBits(m, n), f: f }); (f ? minterms : maxterms).push(m); }
    return { vars: vars.join(''), n: n, rows: rows, minterms: minterms, maxterms: maxterms,
      sigma: 'Σm(' + minterms.join(', ') + ')', pi: 'ΠM(' + maxterms.join(', ') + ')',
      canonicalSop: minterms.length ? minterms.map(function (m) { return mtTerm(m, vars, 'min'); }).join(' + ') : '0',
      canonicalPos: maxterms.length ? maxterms.map(function (m) { return mtTerm(m, vars, 'max'); }).join('') : '1',
      minimalSop: E.sortedSop(n, minterms, []).replace(/[A-H]/g, function (c) { return vars['ABCDEFGH'.indexOf(c)]; }),
      minimalPos: E.minimizePos(n, minterms, []).pos.replace(/[A-H]/g, function (c) { return vars['ABCDEFGH'.indexOf(c)]; }) };
  };
  // Minimal SOP with its terms in textbook order (A before B, plain before complemented).
  function termKey(t, flip) { return t.split('').map(function (c) { return c === '-' ? 2 : (c === (flip ? '0' : '1') ? 0 : 1); }); }
  function cmpKey(a, b) { for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; }
  E.sortedSop = function (nv, minterms, dcs) { var r = E.minimize(nv, minterms, dcs || []); if (!r.cover.length) return r.sop; return r.cover.slice().sort(function (x, y) { return cmpKey(termKey(x.t), termKey(y.t)); }).map(function (p) { return p.term; }).join(' + '); };
  // Prime implicants (Quine–McCluskey) in textbook order, with the essential ones marked.
  E.qmPrimes = function (nv, minterms, dcs) {
    var r = E.minimize(nv, minterms, dcs || []), srt = function (a) { return a.slice().sort(function (x, y) { return cmpKey(termKey(x.t), termKey(y.t)); }); };
    return { primes: srt(r.pis).map(function (p) { return p.term; }), covers: srt(r.pis).map(function (p) { return p.term + ' = m(' + p.ms.join(',') + ')'; }), essential: srt(r.essential).map(function (p) { return p.term; }), sop: E.sortedSop(nv, minterms, dcs) };
  };
  function padBits(m, n) { var s = m.toString(2); while (s.length < n) s = '0' + s; return s; }
  // Minimal POS: group the 0s (minimal SOP of F'), then apply De Morgan to each product term.
  E.minimizePos = function (nv, minterms, dcs) {
    dcs = dcs || []; var lim = 1 << nv, zeros = [];
    for (var m = 0; m < lim; m++) if (minterms.indexOf(m) < 0 && dcs.indexOf(m) < 0) zeros.push(m);
    if (!zeros.length) return { pos: '1', fbarSop: '0', groups: [], zeros: [] };
    var r = E.minimize(nv, zeros, dcs);
    if (r.sop === '1') return { pos: '0', fbarSop: '1', groups: r.cover, zeros: zeros };
    var sums = r.cover.slice().sort(function (x, y) { return cmpKey(termKey(x.t, true), termKey(y.t, true)); }).map(function (p) { var lits = []; for (var i = 0; i < nv; i++) { if (p.t[i] === '0') lits.push('ABCDEFGH'[i]); else if (p.t[i] === '1') lits.push('ABCDEFGH'[i] + "'"); } return lits.length > 1 ? '(' + lits.join(' + ') + ')' : lits[0]; });
    return { pos: sums.join(''), fbarSop: r.sop, groups: r.cover, zeros: zeros, sums: sums };
  };
  // Are two expressions equal for every input? Gives the first row where they differ.
  E.boolEquiv = function (e1, e2) {
    var a = E.boolParse(e1), b = E.boolParse(e2), vars = a.vars.concat(b.vars.filter(function (v) { return a.vars.indexOf(v) < 0; })).sort();
    var A = E.boolExpr(e1, vars.join('')), B = E.boolExpr(e2, vars.join('')), diff = [];
    A.rows.forEach(function (r, i) { if (r.f !== B.rows[i].f) diff.push(r.bits); });
    return { equal: diff.length === 0, vars: vars.join(''), differAt: diff, left: A.minterms, right: B.minterms };
  };
  // Complement by De Morgan on the expression tree (pushes NOT inward), and the dual (swap + and ·, 0 and 1).
  E.boolComplement = function (expr) {
    var P = E.boolParse(expr);
    function neg(n) { switch (n.op) { case 'c': return { op: 'c', v: 1 - n.v }; case 'v': return { op: '!', a: n }; case '!': return n.a; case '&': return { op: '+', a: neg(n.a), b: neg(n.b) }; case '+': return { op: '&', a: neg(n.a), b: neg(n.b) }; default: return { op: '^', a: neg(n.a), b: n.b }; } }
    var out = boolStr(neg(P.tree));
    return { complement: out, check: E.boolEquiv('(' + expr + ")'", out).equal };
  };
  E.boolDual = function (expr) {
    var P = E.boolParse(expr);
    function du(n) { switch (n.op) { case 'c': return { op: 'c', v: 1 - n.v }; case 'v': return n; case '!': return { op: '!', a: du(n.a) }; case '&': return { op: '+', a: du(n.a), b: du(n.b) }; case '+': return { op: '&', a: du(n.a), b: du(n.b) }; default: return { op: '^', a: du(n.a), b: du(n.b) }; } }
    return { dual: boolStr(du(P.tree)) };
  };
  function boolStr(n, parent) {
    switch (n.op) {
      case 'c': return String(n.v);
      case 'v': return n.v;
      case '!': var x = boolStr(n.a, '!'); return (n.a.op === 'v' || n.a.op === 'c' || n.a.op === '!') ? x + "'" : '(' + x + ")'";
      case '&': return boolStr(n.a, '&') + (n.a.op === 'c' || n.b.op === 'c' ? '·' : '') + boolStr(n.b, '&');
      case '+': var t = boolStr(n.a, '+') + ' + ' + boolStr(n.b, '+'); return (parent === '&' || parent === '!' || parent === '^') ? '(' + t + ')' : t;
      default: var u = boolStr(n.a, '^') + ' ⊕ ' + boolStr(n.b, '^'); return (parent === '&' || parent === '!') ? '(' + u + ')' : u;
    }
  }
  // Minterm list → maxterm list and the other canonical form (n variables).
  E.canonicalConvert = function (nv, minterms) {
    var lim = 1 << nv, M = []; for (var m = 0; m < lim; m++) if (minterms.indexOf(m) < 0) M.push(m);
    var vars = 'ABCDEFGH'.slice(0, nv).split('');
    return { maxterms: M, sop: minterms.map(function (m) { return mtTerm(m, vars, 'min'); }).join(' + ') || '0', pos: M.map(function (m) { return mtTerm(m, vars, 'max'); }).join('') || '1', functions: Math.pow(2, lim) };
  };

  /* =============== Combinational circuits (DL.4) =============== */
  function cbits(s, what) { s = String(s).trim(); if (!/^[01]+$/.test(s)) throw new Error((what || 'Input') + ' must be binary (0 and 1 only).'); return s; }
  function cpad(n, w) { var b = n.toString(2); while (b.length < w) b = '0' + b; return b; }
  // Half/full adder and subtractor outputs for single bits.
  E.halfAdder = function (a, b) { a = +a ? 1 : 0; b = +b ? 1 : 0; return { sum: a ^ b, carry: a & b }; };
  E.fullAdder = function (a, b, c) { a = +a ? 1 : 0; b = +b ? 1 : 0; c = +c ? 1 : 0; return { sum: a ^ b ^ c, cout: (a & b) | (c & (a ^ b)) }; };
  E.halfSub = function (a, b) { a = +a ? 1 : 0; b = +b ? 1 : 0; return { diff: a ^ b, borrow: (1 - a) & b }; };
  E.fullSub = function (a, b, bin) { a = +a ? 1 : 0; b = +b ? 1 : 0; bin = +bin ? 1 : 0; return { diff: a ^ b ^ bin, bout: ((1 - a) & b) | ((1 - a) & bin) | (b & bin) }; };
  // Ripple-carry addition traced stage by stage (stage 0 = least significant bit).
  E.rippleAdd = function (a, b, cin) {
    a = cbits(a, 'A'); b = cbits(b, 'B'); var n = Math.max(a.length, b.length); while (a.length < n) a = '0' + a; while (b.length < n) b = '0' + b;
    var c = +cin ? 1 : 0, carries = [c], sum = '', stages = [];
    for (var i = 0; i < n; i++) { var ai = +a[n - 1 - i], bi = +b[n - 1 - i], f = E.fullAdder(ai, bi, c); stages.push({ stage: i, a: ai, b: bi, cin: c, sum: f.sum, cout: f.cout }); sum = f.sum + sum; c = f.cout; carries.push(c); }
    return { sum: sum, cout: c, carries: carries, stages: stages, value: parseInt(a, 2) + parseInt(b, 2) + (+cin ? 1 : 0), check: parseInt((c ? '1' : '') + sum, 2) };
  };
  // Worst-case delay of an n-bit ripple-carry adder: each full adder has carry delay tc and sum delay ts.
  E.rippleDelay = function (n, tc, ts) {
    n = +n; tc = +tc; ts = ts === undefined || ts === '' ? tc : +ts; if (!(n >= 1) || !(tc > 0) || !(ts > 0)) throw new Error('Give n ≥ 1 and positive delays.');
    var cout = n * tc, lastSum = (n - 1) * tc + ts; return { coutDelay: rnd(cout), lastSumDelay: rnd(lastSum), worst: rnd(Math.max(cout, lastSum)), maxRateMHz: rnd(1000 / Math.max(cout, lastSum)) };
  };
  // Carry look-ahead carries as Boolean expressions C1..Cn.
  E.claExpr = function (n) {
    n = +n; if (!(n >= 1 && n <= 8)) throw new Error('n must be 1–8.');
    var out = [];
    for (var i = 1; i <= n; i++) { var terms = []; for (var j = i - 1; j >= -1; j--) { var t = j >= 0 ? 'G' + j : 'C0', ps = ''; for (var k = i - 1; k > j; k--) ps += 'P' + k; terms.push(ps + t); } out.push('C' + i + ' = ' + terms.join(' + ')); }
    return { carries: out, last: out[n - 1], andGates: n * (n + 1) / 2, terms: n + 1 };
  };
  // BCD addition digit by digit: add 6 (0110) when a digit sum exceeds 9 or produces a carry.
  E.bcdAdd = function (x, y) {
    x = String(x).trim(); y = String(y).trim(); if (!/^\d+$/.test(x) || !/^\d+$/.test(y)) throw new Error('Give two decimal whole numbers.');
    var n = Math.max(x.length, y.length); while (x.length < n) x = '0' + x; while (y.length < n) y = '0' + y;
    var c = 0, digits = [], steps = [];
    for (var i = n - 1; i >= 0; i--) {
      var s = +x[i] + +y[i] + c, raw = cpad(s, 5), fix = s > 9; var d = fix ? s - 10 : s;
      steps.unshift({ a: cpad(+x[i], 4), b: cpad(+y[i], 4), cin: c, binarySum: raw, correction: fix, corrected: fix ? cpad(s + 6, 5) : raw, digit: cpad(d, 4), cout: fix ? 1 : 0 });
      digits.unshift(cpad(d, 4)); c = fix ? 1 : 0;
    }
    if (c) digits.unshift('0001');
    return { bcd: digits.join(' '), decimal: String(+x + +y), steps: steps, corrections: steps.filter(function (s) { return s.correction; }).length };
  };
  // Implement f(minterms) of nv variables with a 2^(nv-1):1 MUX: the first nv-1 variables are the select lines, the last variable feeds the data inputs.
  E.muxImplement = function (nv, minterms, dc) {
    nv = +nv; if (!(nv >= 2 && nv <= 5)) throw new Error('Use 2 to 5 variables.');
    var m = (minterms || []).map(Number), d = (dc || []).map(Number), V = 'ABCDE'.slice(0, nv), last = V[nv - 1], ins = [];
    m.concat(d).forEach(function (x) { if (!(x >= 0 && x < (1 << nv))) throw new Error('Minterm ' + x + ' is out of range.'); });
    for (var k = 0; k < (1 << (nv - 1)); k++) {
      var m0 = 2 * k, m1 = 2 * k + 1, f0 = m.indexOf(m0) >= 0 ? 1 : d.indexOf(m0) >= 0 ? 'x' : 0, f1 = m.indexOf(m1) >= 0 ? 1 : d.indexOf(m1) >= 0 ? 'x' : 0, v;
      if (f0 === 'x' && f1 === 'x') v = '0'; else if (f0 === 'x') v = f1 ? '1' : '0'; else if (f1 === 'x') v = f0 ? '1' : '0';
      else v = f0 && f1 ? '1' : !f0 && !f1 ? '0' : f1 ? last : last + "'";
      ins.push(v);
    }
    return { select: V.slice(0, nv - 1).split(''), dataVar: last, size: (1 << (nv - 1)) + ':1', inputs: ins, list: ins.map(function (v, i) { return 'I' + i + ' = ' + v; }).join(', ') };
  };
  // Tree of small MUXes (or decoders) to make a big one: N inputs from k:1 blocks, level by level.
  E.treeCount = function (N, k) {
    N = +N; k = +k; if (!(N >= 2 && k >= 2)) throw new Error('Give sizes of at least 2.');
    var per = [], c = N; while (c > 1) { c = Math.ceil(c / k); per.push(c); }
    return { count: per.reduce(function (s, x) { return s + x; }, 0), levels: per.length, perLevel: per };
  };
  // n-to-2^n decoder with enable; activeLow gives 74138-style outputs (selected output 0).
  E.decoder = function (input, enable, activeLow) {
    input = cbits(input, 'Input'); var n = input.length, k = parseInt(input, 2), en = enable === undefined ? 1 : (+enable ? 1 : 0), out = '';
    for (var i = (1 << n) - 1; i >= 0; i--) { var on = en && i === k ? 1 : 0; out += activeLow ? 1 - on : on; }
    return { active: en ? 'D' + k : 'none', index: en ? k : -1, outputs: out, lines: 1 << n };
  };
  // Priority encoder: input written D(n-1)…D0; the highest-numbered 1 wins (lowPriority = true makes D0 win).
  E.priorityEncode = function (input, lowFirst) {
    input = cbits(input, 'Input'); var n = input.length, w = Math.max(1, Math.ceil(Math.log2(n))), idx = -1;
    if (lowFirst) { for (var i = 0; i < n; i++) if (input[n - 1 - i] === '1') { idx = i; break; } }
    else { for (var j = n - 1; j >= 0; j--) if (input[n - 1 - j] === '1') { idx = j; break; } }
    return { code: idx < 0 ? cpad(0, w) : cpad(idx, w), valid: idx < 0 ? 0 : 1, winner: idx < 0 ? 'none' : 'D' + idx, bits: w };
  };
  // Magnitude comparator: scan from the MSB; the first unequal bit decides.
  E.magCompare = function (a, b) {
    a = cbits(a, 'A'); b = cbits(b, 'B'); var n = Math.max(a.length, b.length); while (a.length < n) a = '0' + a; while (b.length < n) b = '0' + b;
    var x = [], at = -1;
    for (var i = 0; i < n; i++) { x.push(a[i] === b[i] ? 1 : 0); if (at < 0 && a[i] !== b[i]) at = i; }
    var gt = at >= 0 && a[at] === '1' ? 1 : 0, lt = at >= 0 && b[at] === '1' ? 1 : 0;
    return { gt: gt, lt: lt, eq: at < 0 ? 1 : 0, decidedAtBit: at < 0 ? null : n - 1 - at, x: x.join(''), result: at < 0 ? 'A = B' : gt ? 'A > B' : 'A < B' };
  };
  // Code conversion among binary, Gray, decimal, BCD 8421, Excess-3 and 2421.
  var W2421 = ['0000', '0001', '0010', '0011', '0100', '1011', '1100', '1101', '1110', '1111'];
  function toDec(v, from) {
    v = String(v).replace(/\s+/g, '');
    if (from === 'dec') { if (!/^\d+$/.test(v)) throw new Error('Give a decimal whole number.'); return v; }
    if (from === 'bin') return String(parseInt(cbits(v, 'Binary'), 2));
    if (from === 'gray') { cbits(v, 'Gray code'); var b = v[0], s = b; for (var i = 1; i < v.length; i++) { b = String(+b ^ +v[i]); s += b; } return String(parseInt(s, 2)); }
    cbits(v, 'Code'); if (v.length % 4) throw new Error('A BCD-type code needs groups of 4 bits.');
    var out = ''; for (var j = 0; j < v.length; j += 4) { var g = v.slice(j, j + 4), dgt;
      if (from === 'bcd') dgt = parseInt(g, 2); else if (from === 'xs3') dgt = parseInt(g, 2) - 3; else dgt = W2421.indexOf(g);
      if (!(dgt >= 0 && dgt <= 9)) throw new Error('Group ' + g + ' is not a valid ' + ({ bcd: 'BCD', xs3: 'Excess-3', w2421: '2421' })[from] + ' digit.'); out += dgt; }
    return String(+out);
  }
  E.codeConvert = function (value, from, to) {
    var d = toDec(value, from), n = +d, b = n.toString(2), r, iw = String(value).replace(/\s+/g, '').length;
    if ((from === 'gray' || from === 'bin') && b.length < iw) b = cpad(n, iw);
    if (to === 'dec') r = d; else if (to === 'bin') r = b;
    else if (to === 'gray') { var w = b.length; var bb = cpad(n, w), g = bb[0]; for (var i = 1; i < bb.length; i++) g += String(+bb[i - 1] ^ +bb[i]); r = g; }
    else r = d.split('').map(function (c) { return to === 'bcd' ? cpad(+c, 4) : to === 'xs3' ? cpad(+c + 3, 4) : W2421[+c]; }).join(' ');
    return { result: r, decimal: d };
  };
  // Seven-segment patterns (a top, b top-right, c bottom-right, d bottom, e bottom-left, f top-left, g middle); 6 with a, 9 with d.
  var SEG = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg'];
  E.sevenSeg = function (digit) {
    digit = +digit; if (!(digit >= 0 && digit <= 9) || digit % 1) throw new Error('Give one decimal digit 0–9.');
    var on = SEG[digit], bits = 'abcdefg'.split('').map(function (s) { return on.indexOf(s) >= 0 ? 1 : 0; }).join('');
    return { segments: on, count: on.length, bits: bits, commonAnode: bits.split('').map(function (x) { return 1 - x; }).join('') };
  };
  E.segmentMinterms = function (seg) { var m = []; for (var i = 0; i < 10; i++) if (SEG[i].indexOf(seg) >= 0) m.push(i); return { minterms: m, dontCares: [10, 11, 12, 13, 14, 15] }; };
  // Parity generator / checker.
  E.parity = function (data, even) {
    data = cbits(data, 'Data'); var ones = data.split('').filter(function (c) { return c === '1'; }).length, ev = even === undefined ? true : !!(+even || even === true || even === 'even');
    var p = ev ? ones % 2 : 1 - ones % 2; return { ones: ones, parityBit: p, sent: data + p };
  };
  E.parityCheck = function (word, even) {
    word = cbits(word, 'Received word'); var ones = word.split('').filter(function (c) { return c === '1'; }).length, ev = even === undefined ? true : !!(+even || even === true || even === 'even');
    var err = ev ? ones % 2 : 1 - ones % 2; return { ones: ones, error: err, verdict: err ? 'error detected' : 'no error detected' };
  };

  /* =============== Synchronization and deadlock (OS.3) =============== */
  // Race condition: two threads each run "load r; r = r op k; store r" on a shared x. Every interleaving of the 3 + 3 steps is tried.
  E.raceValues = function (x0, opA, opB) {
    function parse(o) { var m = String(o).replace(/\s+/g, '').match(/^([+\-*])(\d+)$/); if (!m) throw new Error('Write each operation as +k, -k or *k, such as +1.'); return { op: m[1], k: +m[2] }; }
    function ap(r, o) { return o.op === '+' ? r + o.k : o.op === '-' ? r - o.k : r * o.k; }
    var A = parse(opA), B = parse(opB), seen = {}, count = 0, serial = [ap(ap(+x0, A), B), ap(ap(+x0, B), A)];
    (function go(i, j, x, ra, rb, trace) {
      if (i === 3 && j === 3) { count++; if (!(x in seen)) seen[x] = trace.join(' '); return; }
      if (i < 3) { if (i === 0) go(1, j, x, x, rb, trace.concat('A:load')); else if (i === 1) go(2, j, x, ap(ra, A), rb, trace.concat('A:op')); else go(3, j, ra, ra, rb, trace.concat('A:store')); }
      if (j < 3) { if (j === 0) go(i, 1, x, ra, x, trace.concat('B:load')); else if (j === 1) go(i, 2, x, ra, ap(rb, B), trace.concat('B:op')); else go(i, 3, rb, ra, rb, trace.concat('B:store')); }
    })(0, 0, +x0, null, null, []);
    var vals = Object.keys(seen).map(Number).sort(function (a, b) { return a - b; });
    return { values: vals, interleavings: count, serialResults: serial.filter(function (v, i, s) { return s.indexOf(v) === i; }).sort(function (a, b) { return a - b; }), lostUpdate: vals.some(function (v) { return serial.indexOf(v) < 0; }), example: seen };
  };
  // Counting semaphore trace. ops: a string such as "P P V P" (P = wait, V = signal). The value may go negative: −k means k processes are blocked.
  E.semaphoreTrace = function (init, ops) {
    var s = +init, list = String(ops).trim().toUpperCase().split(/[\s,]+/).filter(Boolean), steps = [], blocked = 0, maxBlocked = 0;
    list.forEach(function (o) {
      if (o === 'P' || o === 'WAIT' || o === 'DOWN') { s--; if (s < 0) blocked++; }
      else if (o === 'V' || o === 'SIGNAL' || o === 'UP') { s++; if (blocked > 0) blocked--; }
      else throw new Error('Use P (wait) and V (signal) only.');
      maxBlocked = Math.max(maxBlocked, blocked); steps.push({ op: o, value: s, blocked: blocked });
    });
    return { final: s, blocked: blocked, maxBlocked: maxBlocked, steps: steps, p: list.filter(function (o) { return /^(P|WAIT|DOWN)$/.test(o); }).length, v: list.filter(function (o) { return /^(V|SIGNAL|UP)$/.test(o); }).length };
  };
  // Cycle in a wait-for graph or a single-instance resource-allocation graph. edges: "P1->R1, R1->P2, ..." (process names start with P).
  E.graphCycle = function (edges) {
    var adj = {}, nodes = [];
    String(edges).split(/[,;\n]+/).map(function (e) { return e.trim(); }).filter(Boolean).forEach(function (e) {
      var m = e.match(/^([A-Za-z]\w*)\s*(?:->|→)\s*([A-Za-z]\w*)$/); if (!m) throw new Error('Write each edge as X->Y, such as P1->R1.');
      [m[1], m[2]].forEach(function (n) { if (nodes.indexOf(n) < 0) { nodes.push(n); adj[n] = []; } }); adj[m[1]].push(m[2]);
    });
    var color = {}, stack = [], cycle = null;
    function dfs(u) { color[u] = 1; stack.push(u);
      for (var i = 0; i < adj[u].length && !cycle; i++) { var w = adj[u][i]; if (color[w] === 1) { cycle = stack.slice(stack.indexOf(w)).concat(w); } else if (!color[w]) dfs(w); }
      stack.pop(); color[u] = 2; }
    nodes.forEach(function (n) { if (!color[n] && !cycle) dfs(n); });
    var procs = cycle ? cycle.slice(0, -1).filter(function (n) { return /^P/i.test(n); }) : [];
    return { cycle: !!cycle, path: cycle ? cycle.join(' → ') : '', processes: procs, nodes: nodes.length };
  };
  // Deadlock detection (multiple instances): like the safety check but with the current Request matrix; a process holding nothing is finished at once.
  E.deadlockDetect = function (alloc, request, avail) {
    var n = alloc.length, work = avail.slice(), finish = alloc.map(function (r) { return r.every(function (x) { return x === 0; }); }), seq = [], progress = true;
    while (progress) { progress = false;
      for (var i = 0; i < n; i++) { if (finish[i]) continue;
        if (request[i].every(function (v, j) { return v <= work[j]; })) { work = work.map(function (w, j) { return w + alloc[i][j]; }); finish[i] = true; seq.push(i); progress = true; } } }
    var dl = []; finish.forEach(function (f, i) { if (!f) dl.push(i); });
    return { deadlock: dl.length > 0, deadlocked: dl, order: seq, finalWork: work };
  };
  // Minimum units of one resource that guarantee no deadlock when process i may need up to k[i] units: Σ(k[i] − 1) + 1.
  E.deadlockFreeMin = function (needs) {
    var k = String(needs).split(/[\s,]+/).filter(Boolean).map(Number); if (!k.length || k.some(function (x) { return !(x >= 1) || x % 1; })) throw new Error('Give each process’s maximum need as a whole number ≥ 1.');
    var worst = k.reduce(function (s, x) { return s + x - 1; }, 0); return { worstHold: worst, minimum: worst + 1 };
  };
  // With R units and every process needing up to k units, the largest number of processes that can never deadlock: floor((R − 1) / (k − 1)).
  E.deadlockFreeMaxProcs = function (R, k) { R = +R; k = +k; if (!(k >= 2) || !(R >= 1)) throw new Error('Need k ≥ 2 and R ≥ 1.'); return { maxProcesses: Math.floor((R - 1) / (k - 1)) }; };

  /* =============== Memory management (OS.4) =============== */
  function mrnd(x) { return Math.round(x * 1e6) / 1e6; }
  function lg2(n) { var l = Math.log2(n); if (Math.abs(l - Math.round(l)) > 1e-9) throw new Error(n + ' is not a power of 2.'); return Math.round(l); }
  // Contiguous allocation. holes and requests: arrays (or strings) of sizes. algo: first, best, worst, next.
  E.memFit = function (holes, requests, algo) {
    function arr(x) { return Array.isArray(x) ? x.map(Number) : String(x).split(/[\s,]+/).filter(Boolean).map(Number); }
    var H = arr(holes), R = arr(requests), out = [], last = 0; algo = String(algo || 'first').toLowerCase();
    if (['first', 'best', 'worst', 'next'].indexOf(algo) < 0) throw new Error('Use first, best, worst or next.');
    R.forEach(function (r) {
      var pick = -1, i;
      if (algo === 'first') { for (i = 0; i < H.length; i++) if (H[i] >= r) { pick = i; break; } }
      else if (algo === 'next') { for (var k = 0; k < H.length; k++) { i = (last + k) % H.length; if (H[i] >= r) { pick = i; break; } } }
      else H.forEach(function (h, j) { if (h >= r && (pick < 0 || (algo === 'best' ? h < H[pick] : h > H[pick]))) pick = j; });
      if (pick < 0) out.push({ request: r, hole: null, holeSize: null, left: null });
      else { out.push({ request: r, hole: pick, holeSize: H[pick], left: H[pick] - r }); H[pick] -= r; last = pick; }
    });
    var un = out.filter(function (o) { return o.hole === null; }).map(function (o) { return o.request; });
    return { assignments: out, holesAfter: H, unallocated: un, placed: out.map(function (o) { return o.hole === null ? 'wait' : o.holeSize; }), totalFree: H.reduce(function (s, x) { return s + x; }, 0) };
  };
  // Logical → physical with a page table (array: page → frame; null/-1 = not in memory).
  E.pageAddress = function (logical, pageSize, table) {
    logical = +logical; pageSize = +pageSize; var off = lg2(pageSize), page = Math.floor(logical / pageSize), d = logical % pageSize;
    var t = Array.isArray(table) ? table : String(table).split(/[\s,]+/).filter(Boolean).map(function (x) { return /^-|^x$/i.test(x) ? null : +x; });
    var f = t[page]; if (page >= t.length) return { page: page, offset: d, offsetBits: off, valid: false, result: 'trap: page ' + page + ' is outside the page table' };
    if (f === null || f === undefined || f < 0) return { page: page, offset: d, offsetBits: off, valid: false, result: 'page fault: page ' + page + ' is not in memory' };
    return { page: page, offset: d, offsetBits: off, frame: f, valid: true, physical: f * pageSize + d, result: String(f * pageSize + d) };
  };
  // Sizes of a paging system. o: {logicalBits | logicalBytes, physicalBits | physicalBytes, pageBytes, pteBytes}
  E.pagingSizes = function (o) {
    var lb = o.logicalBits != null ? +o.logicalBits : lg2(+o.logicalBytes), pb = o.physicalBits != null ? +o.physicalBits : (o.physicalBytes ? lg2(+o.physicalBytes) : null);
    var d = lg2(+o.pageBytes), pages = Math.pow(2, lb - d), r = { offsetBits: d, pageBits: lb - d, pages: pages };
    if (pb != null) { r.frameBits = pb - d; r.frames = Math.pow(2, pb - d); }
    if (o.pteBytes) { r.pageTableBytes = pages * o.pteBytes; r.ptePerPage = (+o.pageBytes) / o.pteBytes; r.tablePages = Math.ceil(r.pageTableBytes / o.pageBytes);
      var per = lg2(r.ptePerPage), levels = Math.ceil((lb - d) / per); r.levels = levels; }
    return r;
  };
  // TLB effective access time. levels = memory accesses for the page table on a miss (1 for a single-level table).
  E.tlbEat = function (h, tlb, mem, levels) {
    h = +h; tlb = +tlb; mem = +mem; levels = levels == null ? 1 : +levels;
    var hit = tlb + mem, miss = tlb + (levels + 1) * mem;
    return { hit: mrnd(hit), miss: mrnd(miss), eat: mrnd(h * hit + (1 - h) * miss), noTlb: mrnd((levels + 1) * mem) };
  };
  // Demand-paging effective access time: (1 − p)·m + p·service. Optional dirty fraction: service = clean·(1 − dirty) + dirtyService·dirty.
  E.faultEat = function (p, mem, service, dirty, dirtyService) {
    p = +p; mem = +mem; var s = +service; if (dirty != null && dirty !== '') s = (1 - dirty) * service + dirty * dirtyService;
    return { service: mrnd(s), eat: mrnd((1 - p) * mem + p * s), slowdown: mrnd(((1 - p) * mem + p * s) / mem) };
  };
  // Largest page-fault rate that keeps the effective access time within maxEat: p ≤ (maxEat − m) / (service − m).
  E.maxFaultRate = function (mem, service, maxEat) { var p = (maxEat - mem) / (service - mem); return { p: Number(p.toPrecision(4)), onceIn: Math.ceil(1 / p) }; };
  // Segmentation: table = [[base, limit], ...]. Offset must be below the limit.
  E.segAddress = function (table, s, d) {
    var row = table[s]; if (!row) return { valid: false, result: 'trap: no segment ' + s };
    if (d >= row[1]) return { valid: false, base: row[0], limit: row[1], result: 'trap: offset ' + d + ' ≥ limit ' + row[1] };
    return { valid: true, base: row[0], limit: row[1], physical: row[0] + d, result: String(row[0] + d) };
  };
  // Internal fragmentation of paging: a process of `size` bytes in pages of `page` bytes.
  E.pageFrag = function (size, page) { var n = Math.ceil(size / page); return { pages: n, lastPageUsed: size - (n - 1) * page, waste: n * page - size }; };
  // Working set at time t (1-based position in refs) with window delta: the distinct pages in refs[t − delta .. t − 1].
  E.workingSet = function (refs, delta, t) {
    var r = Array.isArray(refs) ? refs : String(refs).split(/[\s,]+/).filter(Boolean).map(Number), w = r.slice(Math.max(0, t - delta), t), set = [];
    w.forEach(function (p) { if (set.indexOf(p) < 0) set.push(p); }); set.sort(function (a, b) { return a - b; });
    return { window: w, set: set, size: set.length };
  };

  // Proportional frame allocation: a_i = floor(s_i / S × m). Equal allocation: floor(m / n).
  E.propAlloc = function (sizes, m) {
    var s = Array.isArray(sizes) ? sizes.map(Number) : String(sizes).split(/[\s,]+/).filter(Boolean).map(Number), S = s.reduce(function (a, b) { return a + b; }, 0);
    var a = s.map(function (x) { return Math.floor(x / S * m); });
    return { total: S, frames: a, used: a.reduce(function (x, y) { return x + y; }, 0), equal: Math.floor(m / s.length) };
  };

  /* =============== Data link layer (CN.3) =============== */
  function dlr(x) { return Math.round(x * 1e9) / 1e9; }
  function dlWords(w, what) { var a = Array.isArray(w) ? w.map(String) : String(w).trim().split(/[\s,]+/); a = a.filter(Boolean); if (!a.length) throw new Error('Enter at least one ' + (what || 'word') + '.'); a.forEach(function (x) { cbits(x, what); }); return a; }
  // Bit stuffing (HDLC): after five consecutive 1s in the data, insert a 0.
  E.bitStuff = function (bits) {
    bits = cbits(bits, 'Data'); var out = '', run = 0, pos = [];
    for (var i = 0; i < bits.length; i++) { out += bits[i]; if (bits[i] === '1') { run++; if (run === 5) { out += '0'; pos.push(out.length); run = 0; } } else run = 0; }
    return { stuffed: out, inserted: pos.length, positions: pos, framed: '01111110' + out + '01111110' };
  };
  E.bitUnstuff = function (bits) {
    bits = cbits(bits, 'Received bits'); var out = '', run = 0, removed = 0;
    for (var i = 0; i < bits.length; i++) {
      if (run === 5) { if (bits[i] === '0') { removed++; run = 0; continue; } throw new Error('Six 1s in a row: that is a flag or an error, not data.'); }
      out += bits[i]; run = bits[i] === '1' ? run + 1 : 0;
    }
    return { data: out, removed: removed };
  };
  // Byte stuffing: an ESC is put before every FLAG or ESC inside the data; the frame is FLAG data FLAG.
  E.byteStuff = function (tokens, flag, esc) {
    flag = flag || 'FLAG'; esc = esc || 'ESC';
    var t = (Array.isArray(tokens) ? tokens : String(tokens).trim().split(/\s+/)).filter(Boolean), out = [], added = 0;
    t.forEach(function (x) { if (x === flag || x === esc) { out.push(esc); added++; } out.push(x); });
    return { stuffed: out.join(' '), framed: [flag].concat(out, [flag]).join(' '), added: added };
  };
  // Hamming distance and what a code can detect and correct.
  E.hammingDistance = function (words) {
    var w = dlWords(words, 'Codeword'); if (w.length < 2) throw new Error('Enter at least two codewords.');
    var n = w[0].length; w.forEach(function (x) { if (x.length !== n) throw new Error('All codewords must have the same length.'); });
    var pairs = [], dmin = Infinity;
    for (var i = 0; i < w.length; i++) for (var j = i + 1; j < w.length; j++) { var d = 0; for (var k = 0; k < n; k++) if (w[i][k] !== w[j][k]) d++; pairs.push({ a: w[i], b: w[j], d: d }); if (d < dmin) dmin = d; }
    return { pairs: pairs, dmin: dmin, detect: dmin - 1, correct: Math.floor((dmin - 1) / 2), distance: pairs[0].d };
  };
  // Two-dimensional parity: rows of equal length; a parity bit per row and a parity row (even parity by default).
  E.parity2D = function (rows, even) {
    var r = dlWords(rows, 'Row'), n = r[0].length, ev = even === undefined ? true : !!(+even || even === true || even === 'even');
    r.forEach(function (x) { if (x.length !== n) throw new Error('All rows must have the same length.'); });
    function pb(s) { var o = s.split('').filter(function (c) { return c === '1'; }).length % 2; return ev ? o : 1 - o; }
    var block = r.map(function (x) { return x + pb(x); }), col = '';
    for (var c = 0; c <= n; c++) col += pb(block.map(function (x) { return x[c]; }).join(''));
    block.push(col);
    return { rowParity: r.map(pb), parityRow: col, block: block, sent: block.join(' ') };
  };
  E.parity2DCheck = function (block, even) {
    var b = dlWords(block, 'Row'), n = b[0].length, ev = even === undefined ? true : !!(+even || even === true || even === 'even');
    b.forEach(function (x) { if (x.length !== n) throw new Error('All rows must have the same length.'); });
    function bad(s) { var o = s.split('').filter(function (c) { return c === '1'; }).length % 2; return ev ? o === 1 : o === 0; }
    var badRows = [], badCols = [];
    b.forEach(function (x, i) { if (bad(x)) badRows.push(i + 1); });
    for (var c = 0; c < n; c++) if (bad(b.map(function (x) { return x[c]; }).join(''))) badCols.push(c + 1);
    var one = badRows.length === 1 && badCols.length === 1;
    return { badRows: badRows, badCols: badCols, errorAt: one ? [badRows[0], badCols[0]] : null, ok: !badRows.length && !badCols.length,
      verdict: !badRows.length && !badCols.length ? 'no error detected' : one ? 'single error at row ' + badRows[0] + ', column ' + badCols[0] + ' (can be corrected)' : 'error detected (cannot be located)' };
  };
  // One's-complement checksum over k-bit words (the Internet checksum when k = 16).
  E.checksum = function (words) {
    var w = dlWords(words, 'Word'), k = w[0].length, mod = Math.pow(2, k), sum = 0, steps = [];
    w.forEach(function (x) { if (x.length !== k) throw new Error('All words must have the same number of bits.'); });
    w.forEach(function (x, i) { var raw = sum + parseInt(x, 2), wrap = raw >= mod; sum = wrap ? raw - mod + 1 : raw; steps.push((i ? 'add ' : 'start ') + x + (wrap ? ' → carry wrapped round' : '') + ' → ' + sum.toString(2).padStart(k, '0')); });
    var s = sum.toString(2).padStart(k, '0'), c = s.split('').map(function (b) { return b === '1' ? '0' : '1'; }).join('');
    return { bits: k, sum: s, checksum: c, steps: steps };
  };
  E.checksumCheck = function (words) { var r = E.checksum(words); return { sum: r.sum, ok: !/0/.test(r.sum), verdict: !/0/.test(r.sum) ? 'accepted (sum is all 1s)' : 'error detected' }; };
  // Polynomial ↔ bit string: x^3 + x + 1 ↔ 1011.
  E.polyBits = function (p) {
    p = String(p).replace(/\s+/g, '');
    if (/^[01]+$/.test(p)) { var d = p.length - 1, terms = []; for (var i = 0; i < p.length; i++) if (p[i] === '1') { var e = d - i; terms.push(e === 0 ? '1' : e === 1 ? 'x' : 'x^' + e); } return { bits: p.replace(/^0+(?=.)/, ''), degree: p.replace(/^0+(?=.)/, '').length - 1, poly: terms.join(' + ') || '0' }; }
    var ex = [], parts = p.split('+');
    parts.forEach(function (t) { var m = t.match(/^x(?:\^?(\d+))?$/); if (t === '1') ex.push(0); else if (m) ex.push(m[1] ? +m[1] : 1); else throw new Error('Write the polynomial like x^3 + x + 1.'); });
    var deg = Math.max.apply(null, ex), b = ''; for (var k = deg; k >= 0; k--) b += ex.indexOf(k) >= 0 ? '1' : '0';
    return { bits: b, degree: deg, poly: p.replace(/\+/g, ' + ') };
  };
  // Link efficiency: stop-and-wait (W = 1) or a sliding window of W frames.
  E.linkEfficiency = function (o) {
    var tt = o.tt != null ? +o.tt : o.L / o.R, tp = o.tp != null ? +o.tp : o.d / o.s, W = +o.W || 1;
    if (!(tt > 0) || !(tp >= 0)) throw new Error('Give the frame size and bandwidth (or Tt) and the distance and speed (or Tp).');
    var a = tp / tt, eff = Math.min(1, W / (1 + 2 * a));
    return { tt: dlr(tt), tp: dlr(tp), a: dlr(a), efficiency: dlr(eff), percent: dlr(eff * 100), throughput: o.R ? dlr(eff * o.R) : null, cycle: dlr(tt + 2 * tp), windowFor100: Math.ceil(dlr(1 + 2 * a)) };
  };
  E.windowSizes = function (m) {
    m = +m; if (!(m >= 1) || m % 1) throw new Error('The number of sequence-number bits must be a whole number ≥ 1.');
    var n = Math.pow(2, m); return { sequenceNumbers: n, range: '0 to ' + (n - 1), gbnSender: n - 1, gbnReceiver: 1, srSender: n / 2, srReceiver: n / 2 };
  };
  E.seqBits = function (W, proto) { W = +W; var p = String(proto || 'GBN').toUpperCase(); var need = p === 'SR' ? 2 * W : W + 1; return { bits: Math.ceil(Math.log2(need) - 1e-12), needed: need }; };
  E.arqResend = function (W, lost, proto) {
    W = +W; lost = +lost; var p = String(proto || 'GBN').toUpperCase(), out = [];
    if (p === 'SR') out = [lost]; else for (var i = lost; i < lost + W; i++) out.push(i);
    return { resend: out, count: out.length };
  };
  // ALOHA throughput: pure S = G e^(−2G), slotted S = G e^(−G).
  E.aloha = function (G, type) {
    G = +G; var slotted = /slot/i.test(type || ''), S = slotted ? G * Math.exp(-G) : G * Math.exp(-2 * G);
    return { S: +S.toFixed(4), percent: +(S * 100).toFixed(2), maxS: +(slotted ? 1 / Math.E : 1 / (2 * Math.E)).toFixed(4), maxAtG: slotted ? 1 : 0.5 };
  };
  E.alohaFrames = function (R, L, rate, type) {
    var ft = L / R, G = dlr(rate * ft), a = E.aloha(G, type);
    return { frameTime: dlr(ft), G: G, S: a.S, perSecond: Math.round(a.S / ft) };
  };
  E.slottedSuccess = function (N, p) { N = +N; p = +p; var P = N * p * Math.pow(1 - p, N - 1), best = Math.pow(1 - 1 / N, N - 1); return { P: +P.toFixed(4), bestP: dlr(1 / N), best: +best.toFixed(4) }; };
  // CSMA/CD: a frame must last at least one round trip: L ≥ 2 × Tp × R.
  E.csmacdFrame = function (o) {
    var tp = o.tp != null ? +o.tp : o.d / o.s, R = +o.R, minBits = dlr(2 * tp * R), r = { tp: dlr(tp), minBits: minBits, minBytes: dlr(minBits / 8) };
    if (o.L && o.s) r.maxDistance = dlr(o.L * o.s / (2 * R));
    return r;
  };
  E.backoff = function (n, slot) {
    n = +n; if (!(n >= 1) || n % 1) throw new Error('n is the collision count, 1 or more.'); if (n > 16) throw new Error('Ethernet gives up after 16 attempts.');
    var k = Math.pow(2, Math.min(n, 10)), s = slot == null ? 51.2 : +slot;
    return { choices: k, range: [0, k - 1], maxWait: dlr((k - 1) * s), sameChoice: dlr(1 / k) };
  };

  /* =============== Memory organization and cache (COA.3) =============== */
  function mor(x) { return Math.round(x * 1e9) / 1e9; }
  function mlog(n, what) { var l = Math.log2(n); if (!(n >= 1) || Math.abs(l - Math.round(l)) > 1e-9) throw new Error((what || 'The value') + ' must be a power of 2 (got ' + n + ').'); return Math.round(l); }
  function memSize(x) { // '512K', '4M', 1024, '2^16'
    if (typeof x === 'number') return x; var s = String(x).trim().replace(/\s+/g, ''), m;
    if ((m = /^2\^(\d+)$/.exec(s))) return Math.pow(2, +m[1]);
    if ((m = /^(\d+(?:\.\d+)?)([KMGT]?)i?B?$/i.exec(s))) return +m[1] * Math.pow(1024, ' KMGT'.indexOf(m[2].toUpperCase() || ' '));
    throw new Error('"' + x + '" is not a size (use a number or forms like 64K, 4M).');
  }
  // A chip of W words × w bits: address lines log2 W, data lines w.
  E.chipLines = function (words, width) {
    var W = memSize(words), w = +width, a = mlog(W, 'The number of words');
    return { addressLines: a, dataLines: w, capacityBits: W * w, capacityBytes: mor(W * w / 8), pins: a + w };
  };
  // Build a W × w memory from chips of cw × cwid: rows (banks) of chips, decoder for the rows.
  E.memChips = function (words, width, chipWords, chipWidth) {
    var W = memSize(words), w = +width, cW = memSize(chipWords), cw = +chipWidth;
    if (W % cW || w % cw) throw new Error('The memory must be a whole number of chips in both length and width.');
    var rows = W / cW, perRow = w / cw, aTotal = mlog(W, 'The number of words'), aChip = mlog(cW, 'The chip’s number of words'), dec = aTotal - aChip;
    return { chips: rows * perRow, rows: rows, perRow: perRow, addressLines: aTotal, chipAddressLines: aChip, decoderInputs: dec, decoder: dec ? dec + ' × ' + Math.pow(2, dec) : 'none', dataLines: w };
  };
  // Interleaving with m modules. 'low': module = A mod m, word = ⌊A ÷ m⌋. 'high': module = ⌊A ÷ moduleWords⌋, word = A mod moduleWords.
  E.interleave = function (addr, modules, mode, totalWords) {
    var A = +addr, m = +modules, bits = mlog(m, 'The number of modules');
    if (/high/i.test(mode || '')) { var T = memSize(totalWords); if (!T) throw new Error('High-order interleaving needs the memory size.'); var size = T / m; if (A >= T) throw new Error('Address beyond memory.'); return { module: Math.floor(A / size), word: A % size, moduleBits: bits, moduleWords: size, mode: 'high-order' }; }
    return { module: A % m, word: Math.floor(A / m), moduleBits: bits, mode: 'low-order' };
  };
  // Time to read a block of b consecutive words: one module → b × t; m-way low-order interleaving → ⌈b ÷ m⌉ × t (accesses in each round overlap).
  E.interleaveTime = function (blockWords, modules, t) {
    var b = +blockWords, m = +modules, T = +t, without = b * T, withI = Math.ceil(b / m) * T;
    return { without: mor(without), with: mor(withI), speedup: mor(without / withI) };
  };
  // Average access time. 'hier' (look-through: memory accessed only after a miss): Tc + (1 − h)·Tm. 'sim' (look-aside, in parallel): h·Tc + (1 − h)·Tm.
  E.cacheTime = function (h, tc, tm, mode) {
    h = +h; tc = +tc; tm = +tm; if (!(h >= 0 && h <= 1)) throw new Error('The hit ratio must be between 0 and 1.');
    var sim = /sim|par/i.test(mode || ''), t = sim ? h * tc + (1 - h) * tm : h * tc + (1 - h) * (tc + tm);
    return { tavg: mor(t), mode: sim ? 'simultaneous' : 'hierarchical', missTime: mor(sim ? tm : tc + tm), speedup: mor(tm / t), missRatio: mor(1 - h) };
  };
  // Hit ratio needed for a target average time.
  E.hitRatioFor = function (target, tc, tm, mode) {
    var T = +target, c = +tc, m = +tm, sim = /sim|par/i.test(mode || ''), h = sim ? (m - T) / (m - c) : (c + m - T) / m;
    if (!(h >= 0 && h <= 1)) throw new Error('That average time cannot be reached with these access times.');
    return { h: mor(h), percent: mor(h * 100) };
  };
  // Hit ratio from counts.
  E.hitRatio = function (hits, total) { hits = +hits; total = +total; return { h: mor(hits / total), miss: mor(1 - hits / total), misses: total - hits }; };
  // Two-level cache: AMAT = t1 + m1 × (t2 + m2 × tm), m1 and m2 local miss rates.
  E.amat2 = function (t1, m1, t2, m2, tm) {
    t1 = +t1; m1 = +m1; t2 = +t2; m2 = +m2; tm = +tm; var l2 = t2 + m2 * tm;
    return { amat: mor(t1 + m1 * l2), l2Time: mor(l2), globalMiss: mor(m1 * m2), withoutL2: mor(t1 + m1 * tm) };
  };
  // Average access time with a block-transfer miss penalty: hit time + miss rate × penalty, penalty = words × time per word (or given).
  E.missPenalty = function (hitTime, missRate, blockWords, wordTime, firstWord) {
    var pen = firstWord != null ? +firstWord + (blockWords - 1) * +wordTime : blockWords * +wordTime;
    return { penalty: mor(pen), amat: mor(+hitTime + +missRate * pen) };
  };
  // Where an address goes: o as for E.cacheSplit plus the address (number, or hex string like 0x1A2B).
  E.cacheMap = function (address, o) {
    var A = typeof address === 'string' ? (/^0x/i.test(address) ? parseInt(address, 16) : parseInt(address, 10)) : +address;
    if (!(A >= 0)) throw new Error('Give the address as a number or as hex (0x…).');
    var c = E.cacheSplit(o); if (A >= Math.pow(2, c.addrBits)) throw new Error('The address does not fit in ' + c.addrBits + ' bits.');
    var blockBytes = Math.pow(2, c.offset), block = Math.floor(A / blockBytes), set = block % c.sets, tag = Math.floor(block / c.sets);
    var b = A.toString(2); while (b.length < c.addrBits) b = '0' + b;
    return { block: block, offset: A % blockBytes, index: set, tag: tag, tagBits: c.tag, indexBits: c.index, offsetBits: c.offset, binary: b, fields: b.slice(0, c.tag) + ' | ' + (c.index ? b.slice(c.tag, c.tag + c.index) + ' | ' : '') + b.slice(c.tag + c.index), lines: c.lines, sets: c.sets };
  };
  // Tag-directory size: lines × (tag + valid + dirty + LRU bits).
  E.tagDirectory = function (o, extraBits) {
    var c = E.cacheSplit(o), e = +extraBits || 0;
    return { tagBits: c.tag, perLine: c.tag + e, totalBits: (c.tag + e) * c.lines, lines: c.lines, comparators: c.sets === c.lines ? 1 : c.lines / c.sets, comparatorBits: c.tag };
  };
  // Simulate a cache on a string of block numbers. lines, ways (1 = direct; = lines → fully associative), policy LRU or FIFO.
  E.cacheSim = function (refs, lines, ways, policy) {
    var R = Array.isArray(refs) ? refs.map(Number) : String(refs).trim().split(/[\s,]+/).map(Number), L = +lines, k = +ways || L, P = /fifo/i.test(policy || '') ? 'FIFO' : 'LRU';
    if (L % k) throw new Error('The number of lines must divide by the associativity.');
    if (R.some(function (x) { return !(x >= 0) || x % 1; })) throw new Error('References are block numbers (whole numbers ≥ 0).');
    var S = L / k, sets = []; for (var i = 0; i < S; i++) sets.push([]);
    var hits = 0, trace = [], seen = {}, compulsory = 0;
    R.forEach(function (b, t) {
      var s = b % S, set = sets[s], pos = -1; for (var j = 0; j < set.length; j++) if (set[j].b === b) pos = j;
      var out = { ref: b, set: s, hit: pos >= 0, evicted: null };
      if (pos >= 0) { hits++; if (P === 'LRU') set[pos].t = t; }
      else {
        if (!seen[b]) compulsory++;
        if (set.length < k) set.push({ b: b, t: t, in: t });
        else { var v = 0; for (var q = 1; q < set.length; q++) if ((P === 'LRU' ? set[q].t : set[q].in) < (P === 'LRU' ? set[v].t : set[v].in)) v = q; out.evicted = set[v].b; set[v] = { b: b, t: t, in: t }; }
      }
      seen[b] = 1; trace.push(out);
    });
    return { hits: hits, misses: R.length - hits, hitRatio: mor(hits / R.length), compulsory: compulsory, trace: trace, sets: S, ways: k, policy: P, final: sets.map(function (st) { return st.map(function (x) { return x.b; }); }), pattern: trace.map(function (x) { return x.hit ? 'H' : 'M'; }).join('') };
  };
  // Write-through traffic: every write goes to memory. Average time over reads and writes when a write always costs Tm
  // (no write buffer) and reads use the hierarchical formula: fr × (Tc + (1 − h)Tm) + fw × Tm.
  E.writeThroughTime = function (fracRead, h, tc, tm) {
    var fr = +fracRead, fw = 1 - fr, rd = +tc + (1 - h) * +tm;
    return { read: mor(rd), write: mor(+tm), tavg: mor(fr * rd + fw * +tm) };
  };
  // Write-back: a miss that evicts a dirty block costs 2 × Tm (write the old block, read the new); clean costs Tm.
  E.writeBackTime = function (h, tc, tm, dirty) {
    var d = +dirty, pen = (1 + d) * +tm;
    return { missPenalty: mor(pen), tavg: mor(+tc + (1 - h) * pen) };
  };
  // Average cost per bit of a hierarchy: Σ size × cost ÷ Σ size.
  E.memCost = function (levels) { // [[sizeBits, costPerBit], ...]
    var L = levels.map(function (x) { return [memSize(x[0]), +x[1]]; }), tot = 0, cost = 0;
    L.forEach(function (x) { tot += x[0]; cost += x[0] * x[1]; });
    return { total: mor(cost), perBit: mor(cost / tot), size: tot };
  };

  /* =============== Pipelining and parallel processing (COA.5) =============== */
  function prr(x) { return Math.round(x * 1e9) / 1e9; }
  // Pipeline performance. o = {k, n, tp} for equal stages, or {delays: [..], latch, n}; tn = time of one instruction without a pipeline
  // (default: sum of the stage delays, or k × tp).
  E.pipePerf = function (o) {
    var delays = o.delays ? (typeof o.delays === 'string' ? o.delays.trim().split(/[\s,]+/).map(Number) : o.delays) : null;
    var k = delays ? delays.length : +o.k, n = +o.n, latch = +o.latch || 0;
    if (!(k >= 1) || !(n >= 1)) throw new Error('Give the number of stages and at least one instruction.');
    var slow = delays ? Math.max.apply(null, delays) : +o.tp, cycle = slow + latch;
    var tn = o.tn != null ? +o.tn : (delays ? delays.reduce(function (a, b) { return a + b; }, 0) : k * +o.tp);
    var cycles = k + n - 1, piped = cycles * cycle, non = n * tn;
    return { k: k, n: n, cycle: prr(cycle), cycles: cycles, pipelined: prr(piped), nonPipelined: prr(non), speedup: prr(non / piped), efficiency: prr(non / piped / k),
      throughput: prr(n / piped), latency: prr(k * cycle), maxSpeedup: prr(tn / cycle), timePerInstr: prr(tn) };
  };
  // Cycles with stalls: k + n − 1 + total stall cycles.
  E.pipeStall = function (k, n, stalls, cycle) { var c = k + n - 1 + (+stalls || 0); return { cycles: c, time: cycle ? prr(c * cycle) : null, ideal: k + n - 1 }; };
  // CPI with stalls: base CPI + Σ (fraction × penalty). items: [[fraction, penalty], …]. Speed-up of a k-stage pipeline = k ÷ CPI (balanced stages).
  E.pipeCpi = function (base, items, k) {
    var add = 0; (items || []).forEach(function (it) { add += it[0] * it[1]; });
    var cpi = prr(base + add); return { cpi: cpi, stallCpi: prr(add), speedup: k ? prr(k / cpi) : null, idealSpeedup: k || null };
  };
  // Branch penalty: fraction of branches b, fraction of them that cost the penalty (taken or mispredicted) m, penalty p cycles.
  E.branchCpi = function (b, m, p, base) { base = base == null ? 1 : base; var cpi = prr(base + b * m * p); return { cpi: cpi, extra: prr(b * m * p), slowdown: prr(cpi / base) }; };
  // Space-time diagram: which instruction is in which stage in each cycle.
  E.spaceTime = function (k, n) {
    var cycles = k + n - 1, grid = [];
    for (var s = 0; s < k; s++) { var row = []; for (var c = 1; c <= cycles; c++) { var i = c - s; row.push(i >= 1 && i <= n ? i : 0); } grid.push(row); }
    return { cycles: cycles, grid: grid, firstOut: k, completes: Array.from({ length: n }, function (_, i) { return k + i; }) };
  };
  // Data hazards between instructions written like "ADD R1, R2, R3" (destination first), "LOAD R1, 0(R2)", "STORE R1, 0(R2)".
  E.hazards = function (text, window) {
    var lines = String(text).split(/\s*[;\n]\s*/).filter(Boolean), ins = lines.map(function (l, i) {
      var m = l.trim().match(/^(\w+)\s*(.*)$/), op = m[1].toUpperCase(), regs = (m[2].match(/R\d+/gi) || []).map(function (r) { return r.toUpperCase(); });
      var dst = null, src = regs.slice();
      if (/^(ST|STORE|SW|SB|SH|SD|BEQ|BNE|B|J|JMP|CMP|OUT|PUSH)/.test(op)) dst = null;
      else if (regs.length) { dst = regs[0]; src = regs.slice(1); }
      return { i: i + 1, text: l.trim(), op: op, dst: dst, src: src };
    });
    window = window || ins.length; var out = [];
    for (var a = 0; a < ins.length; a++) for (var b = a + 1; b < ins.length && b - a <= window; b++) {
      var A = ins[a], B = ins[b];
      if (A.dst && B.src.indexOf(A.dst) >= 0) out.push({ from: A.i, to: B.i, type: 'RAW', reg: A.dst });
      if (B.dst && A.src.indexOf(B.dst) >= 0) out.push({ from: A.i, to: B.i, type: 'WAR', reg: B.dst });
      if (A.dst && B.dst && A.dst === B.dst) out.push({ from: A.i, to: B.i, type: 'WAW', reg: A.dst });
    }
    return { instructions: ins, hazards: out, raw: out.filter(function (h) { return h.type === 'RAW'; }).length, war: out.filter(function (h) { return h.type === 'WAR'; }).length, waw: out.filter(function (h) { return h.type === 'WAW'; }).length,
      list: out.map(function (h) { return h.type + ' ' + h.reg + ' (I' + h.from + '→I' + h.to + ')'; }) };
  };
  // Amdahl's law: fraction f of the work sped up by s (s = Infinity gives the limit).
  E.amdahl = function (f, s) { var sp = 1 / ((1 - f) + f / s); return { speedup: prr(sp), limit: f < 1 ? prr(1 / (1 - f)) : Infinity, efficiency: isFinite(s) ? prr(sp / s) : null }; };
  // Parallel fraction needed for a target speed-up on s processors.
  E.amdahlFraction = function (target, s) { var f = (1 - 1 / target) / (1 - 1 / s); return { f: prr(f), percent: prr(f * 100) }; };
  // 8086 physical address = segment × 10H + offset (20 bits, wraps at 1 MB).
  E.phys8086 = function (seg, off) {
    var S = parseInt(String(seg).replace(/h$/i, ''), 16), O = parseInt(String(off).replace(/h$/i, ''), 16);
    if (isNaN(S) || isNaN(O) || S > 0xFFFF || O > 0xFFFF) throw new Error('Give a 16-bit segment and offset in hex.');
    var p = (S * 16 + O) % 0x100000, hx = p.toString(16).toUpperCase(); while (hx.length < 5) hx = '0' + hx;
    var lo = (S * 16).toString(16).toUpperCase(); while (lo.length < 5) lo = '0' + lo; var hi = (S * 16 + 0xFFFF) % 0x100000, hh = hi.toString(16).toUpperCase(); while (hh.length < 5) hh = '0' + hh;
    return { physical: hx, decimal: p, segmentBase: lo, segmentEnd: hh };
  };
  // CPU time and MIPS: instructions, CPI, clock in MHz.
  E.cpuPerf = function (ic, cpi, mhz) { var t = ic * cpi / (mhz * 1e6); return { time: prr(t), ms: prr(t * 1000), mips: prr(mhz / cpi), cycles: prr(ic * cpi) }; };

  /* =============== Analysis of algorithms (ALG.1) =============== */
  function algFn(expr, vars) { // safe arithmetic in n (and loop variables): numbers, + − × ÷ ^ ( ), log (base 2), ln, sqrt, floor, ceil, n!
    vars = vars || ['n'];
    var src = String(expr).toLowerCase().replace(/[−–]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/√\s*\(/g, 'sqrt(').replace(/√\s*([a-z0-9]+)/g, 'sqrt($1)').replace(/lg/g, 'log').replace(/log₂/g, 'log').replace(/([a-z0-9)]+)\s*!/g, 'fact($1)');
    var re = /\s*(\d+(?:\.\d+)?|log2|log|ln|sqrt|floor|ceil|fact|[a-z]|\*\*|[-+*\/^(),])/g, toks = [], m, pos = 0;
    while ((m = re.exec(src)) !== null) { if (m.index !== pos && src.slice(pos, m.index).trim()) throw new Error('Cannot read “' + expr + '”.'); toks.push(m[1]); pos = re.lastIndex; }
    if (src.slice(pos).trim()) throw new Error('Cannot read “' + expr + '”.');
    var fn = { log: 'L2', log2: 'L2', ln: 'Math.log', sqrt: 'Math.sqrt', floor: 'Math.floor', ceil: 'Math.ceil', fact: 'FA' }, out = [], prev = null;
    toks.forEach(function (tk) {
      var isVal = /^[\d.]+$/.test(tk) || (/^[a-z]$/.test(tk) && vars.indexOf(tk) >= 0), isFn = fn[tk] !== undefined;
      if (/^[a-z]$/.test(tk) && vars.indexOf(tk) < 0) throw new Error('Unknown letter “' + tk + '” in “' + expr + '”.');
      if (prev && (prev.val || prev.tk === ')') && (isVal || isFn || tk === '(')) out.push('*');
      out.push(isFn ? fn[tk] : tk === '^' ? '**' : tk);
      prev = { tk: tk, val: isVal };
    });
    var js = out.join(' ').replace(/(L2|Math\.log|Math\.sqrt|Math\.floor|Math\.ceil|FA) (?!\()([\w.]+)/g, '$1($2)');
    var f = new Function('L2', 'FA', vars.join(','), 'return ' + js + ';');
    var L2 = function (x) { return Math.log2(x); }, FA = function (x) { if (x > 170) return Infinity; var r = 1; for (var i = 2; i <= x; i++) r *= i; return r; };
    return function () { return f.apply(null, [L2, FA].concat([].slice.call(arguments))); };
  }
  E.algExpr = function (expr, n) { return algFn(expr)(n); };
  E.loopCount = function (n, outer, middle, inner) { // C-style headers, e.g. 'i=1; i<=n; i*=2'
    var heads = [outer, middle, inner].filter(function (x) { return x != null && String(x).trim() !== ''; });
    var vars = ['n'];
    var parsed = heads.map(function (h) {
      var m = String(h).replace(/\s+/g, '').match(/^([a-z])=(.+?);(.+?)(<=|<|>=|>)(.+?);\1(\+\+|--|\+=|-=|\*=|\/=)(.*)$/);
      if (!m) throw new Error('Write each loop like i=1; i<=n; i++ (got “' + h + '”).');
      var V = vars.concat(m[1]), L = { v: m[1], init: algFn(m[2], V), lhs: algFn(m[3], V), cmp: m[4], lim: algFn(m[5], V), op: m[6], step: m[7] === '' ? null : algFn(m[7], V) };
      vars = vars.concat(m[1]); L.vars = vars.slice(); return L;
    });
    if (!parsed.length) throw new Error('Give at least one loop.');
    var total = 0, per = parsed.map(function () { return 0; }), env = { n: n }, budget = 5e7;
    function val(f, L) { return f.apply(null, L.vars.map(function (k) { return env[k]; })); }
    (function run(d) {
      var L = parsed[d]; env[L.v] = val(L.init, L);
      for (;;) {
        var x = env[L.v], lhs = val(L.lhs, L), lim = val(L.lim, L);
        if (!(L.cmp === '<=' ? lhs <= lim : L.cmp === '<' ? lhs < lim : L.cmp === '>=' ? lhs >= lim : lhs > lim)) break;
        per[d]++; if (d === parsed.length - 1) { total++; if (total > budget) throw new Error('More than 50 million iterations: use a smaller n.'); } else run(d + 1);
        env[L.v] = x;
        var s = L.step ? val(L.step, L) : 1, nx = L.op === '++' ? x + 1 : L.op === '--' ? x - 1 : L.op === '+=' ? x + s : L.op === '-=' ? x - s : L.op === '*=' ? x * s : Math.trunc(x / s);
        if (nx === x) throw new Error('The loop variable ' + L.v + ' never changes (infinite loop).');
        env[L.v] = nx;
      }
    })(0);
    return { count: total, perLoop: per, loops: parsed.length };
  };
  function growthKey(s) {
    var src = String(s).toLowerCase().replace(/\s+/g, ' ').replace(/[·*×]/g, ' ').replace(/√\s*n|sqrt\s*\(?\s*n\s*\)?/g, 'n^0.5').replace(/\(\s*log\s*n\s*\)\s*\^\s*/g, 'log^').replace(/lg/g, 'log').replace(/log₂/g, 'log')
      .replace(/loglog/g, 'log log').replace(/logn/g, 'log n').replace(/nlog/g, 'n log').replace(/\^\s*\(?\s*([\d.]+)\s*\/\s*([\d.]+)\s*\)?/g, function (m, a, b) { return '^' + (+a / +b); }).replace(/\^\s*\(\s*([\d.]+)\s*\)/g, '^$1').replace(/\s*\^\s*/g, '^').trim();
    var key = { nn: 0, fact: 0, eb: 0, p: 0, q: 0, r: 0 }, re = /log log n|log\^([\d.]+) n|log n|n!|n\^n|([\d.]+)\^n|n\^([\d.]+)|n|([\d.]+)/g, m, pos = 0;
    while ((m = re.exec(src)) !== null) {
      if (src.slice(pos, m.index).trim()) throw new Error('Cannot read “' + s + '”. Use terms like n^2, n log n, log n, 2^n, n!, sqrt n.');
      var w = m[0];
      if (w === 'log log n') key.r += 1; else if (m[1]) key.q += +m[1]; else if (w === 'log n') key.q += 1; else if (w === 'n!') key.fact += 1; else if (w === 'n^n') key.nn += 1;
      else if (m[2]) { if (+m[2] > 1) key.eb += Math.log(+m[2]); else if (+m[2] < 1) key.eb -= Math.log(1 / +m[2]); }
      else if (m[3]) key.p += +m[3]; else if (w === 'n') key.p += 1;
      pos = re.lastIndex;
    }
    if (src.slice(pos).trim()) throw new Error('Cannot read “' + s + '”.');
    return key;
  }
  function growthCmp(a, b) { var ks = ['nn', 'fact', 'eb', 'p', 'q', 'r']; for (var i = 0; i < ks.length; i++) { var d = a[ks[i]] - b[ks[i]]; if (Math.abs(d) > 1e-12) return d < 0 ? -1 : 1; } return 0; }
  E.growthRank = function (list) {
    var items = (Array.isArray(list) ? list : String(list).split(/[,;]/)).map(function (s) { return String(s).trim(); }).filter(Boolean).map(function (s) { return { f: s, key: growthKey(s) }; });
    items.sort(function (a, b) { return growthCmp(a.key, b.key); });
    var text = items.map(function (x, i) { return (i ? (growthCmp(items[i - 1].key, x.key) === 0 ? ' = ' : ' < ') : '') + x.f; }).join('');
    return { order: items.map(function (x) { return x.f; }), text: text };
  };
  E.growthCompare = function (f, g) { var c = growthCmp(growthKey(f), growthKey(g)); return { cmp: c, relation: c < 0 ? 'f = o(g): f = O(g) but not Ω(g)' : c > 0 ? 'f = ω(g): f = Ω(g) but not O(g)' : 'f = Θ(g)' }; };
  E.findN0 = function (coeffs, c, k, kind) { // f(n) = Σ coeffs[i]·nⁱ (coeffs from the constant upward) against c·n^k
    var g = []; var deg = Math.max(coeffs.length - 1, k); for (var i = 0; i <= deg; i++) g[i] = 0;
    coeffs.forEach(function (x, i) { g[i] += (kind === 'omega' ? x : -x); }); g[k] += (kind === 'omega' ? -c : c);
    var top = deg; while (top > 0 && Math.abs(g[top]) < 1e-12) top--;
    var lead = g[top];
    if (lead < 0 || (top === 0 && lead < 0)) return { holds: false, n0: null, note: 'No n₀ works: c·n^' + k + ' never stays ' + (kind === 'omega' ? 'below' : 'above') + ' f(n).' };
    var B = 1; for (var j = 0; j < top; j++) B = Math.max(B, 1 + Math.abs(g[j] / lead));
    var val = function (n) { var s = 0; for (var t = top; t >= 0; t--) s = s * n + g[t]; return s; }, last = 0;
    for (var n = 1; n <= Math.ceil(B) + 1; n++) if (val(n) < -1e-9) last = n;
    return { holds: true, n0: last + 1, bound: Math.ceil(B) };
  };
  function powText(x) { if (Math.abs(x) < 1e-12) return '1'; if (Math.abs(x - 1) < 1e-12) return 'n'; var r = Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : String(+x.toPrecision(4)); return 'n^' + r; }
  function logText(p) { if (p < 0) return '/ ' + logText(-p); return p === 0 ? '' : p === 1 ? 'log n' : 'log^' + (+p.toPrecision(4)) + ' n'; }
  function join2(a, b) { if (a === '1' && b && b.charAt(0) !== '/') return b; return b ? a + ' ' + b : a; }
  E.master = function (a, b, k, p) { // T(n) = a·T(n/b) + Θ(n^k · log^p n)
    p = p || 0; if (!(a >= 1) || !(b > 1)) throw new Error('The master theorem needs a ≥ 1 and b > 1.');
    var e = Math.log(a) / Math.log(b); if (Math.abs(e - Math.round(e)) < 1e-9) e = Math.round(e);
    var cs, res, basic = true;
    if (k < e - 1e-9) { cs = 1; res = powText(e); }
    else if (Math.abs(k - e) <= 1e-9) { cs = 2; if (p !== 0) basic = false; res = p > -1 ? join2(powText(k), logText(p + 1)) : p === -1 ? join2(powText(k), 'log log n') : powText(k); }
    else { cs = 3; res = join2(powText(k), logText(p)); }
    return { e: +e.toPrecision(10), nE: powText(e), f: join2(powText(k), logText(p)), caseNo: cs, result: 'Θ(' + res + ')', basic: basic };
  };
  E.recEval = function (spec) { // {form:'div', a, b, f, base, n} or {form:'sub', a, d, f, base, n, start}
    var f = algFn(spec.f), a = +spec.a, base = spec.base == null ? 1 : +spec.base, n = +spec.n;
    if (spec.form === 'sub') {
      var d = +(spec.d || 1), start = spec.start == null ? 1 : +spec.start, T = {}; if (n > 1e6) throw new Error('n is too large.');
      for (var m = start; m <= n; m++) T[m] = m - d < start ? (m === start ? base : a * base + f(m)) : a * T[m - d] + f(m);
      return { value: T[n] };
    }
    var b = +spec.b, memo = {};
    function rec(m) { if (m <= 1) return base; if (memo[m] != null) return memo[m]; return memo[m] = a * rec(Math.floor(m / b)) + f(m); }
    var levels = [], size = n, nodes = 1, depth = 0;
    while (size > 1) { levels.push({ depth: depth, nodes: nodes, size: size, each: f(size), total: nodes * f(size) }); size = Math.floor(size / b); nodes *= a; depth++; }
    levels.push({ depth: depth, nodes: nodes, size: size, each: base, total: nodes * base, leaves: true });
    return { value: rec(n), levels: levels, height: depth };
  };
  E.runTime = function (expr, n, ops) { var v = algFn(expr)(n), s = v / ops; return { ops: v, seconds: +s.toPrecision(10) }; };
  E.maxN = function (expr, seconds, ops) {
    var f = algFn(expr), budget = seconds * ops, lo = 1, hi = 1;
    if (!(f(1) <= budget)) return { n: 0 };
    while (f(hi * 2) <= budget && hi < 1e15) hi *= 2;
    lo = hi; hi = hi * 2;
    while (hi - lo > 1) { var mid = Math.floor((lo + hi) / 2); if (f(mid) <= budget) lo = mid; else hi = mid; }
    return { n: lo, ops: f(lo), next: f(lo + 1) };
  };
  E.crossover = function (f, g, limit) { // smallest n₀ with f(n) > g(n) for every n from n₀ to the limit
    var F = algFn(f), G = algFn(g), L = limit || 100000, n0 = null;
    for (var n = L; n >= 1; n--) { if (F(n) > G(n)) n0 = n; else break; }
    return { n0: n0, lastNotGreater: n0 ? n0 - 1 : L };
  };
  E.linearAvg = function (n, q) { q = q == null ? 1 : q; var succ = (n + 1) / 2; return { successful: succ, unsuccessful: n, average: +(q * succ + (1 - q) * n).toPrecision(10), best: 1, worst: n }; };
  E.dynArray = function (n, factor) {
    factor = factor || 2; var cap = 1, size = 0, copies = 0, grows = [];
    for (var i = 0; i < n; i++) { if (size === cap) { copies += size; grows.push(size); cap = cap * factor; } size++; }
    return { copies: copies, total: n + copies, amortized: +((n + copies) / n).toPrecision(10), resizes: grows.length, capacity: cap, at: grows };
  };

  /* =============== Searching and sorting (ALG.2) =============== */
  E.linSearch = function (arr, key, sentinel) {
    var a = arr.slice(), n = a.length, c = 0, i;
    if (sentinel) { a.push(key); i = 0; while (true) { c++; if (a[i] === key) break; i++; } return { index: i < n ? i : -1, comparisons: c, boundChecks: 0 }; }
    for (i = 0; i < n; i++) { c++; if (a[i] === key) return { index: i, comparisons: c, boundChecks: i + 1 }; }
    return { index: -1, comparisons: c, boundChecks: n + 1 };
  };
  E.binSearch = function (arr, key, mode, noCheck) { // mode: undefined (any), 'first', 'last'
    var lo = 0, hi = arr.length - 1, c = 0, steps = [], ans = -1;
    if (!noCheck) for (var k = 1; k < arr.length; k++) if (arr[k] < arr[k - 1]) throw new Error('Binary search needs the array sorted in increasing order.');
    while (lo <= hi) {
      var mid = Math.floor((lo + hi) / 2); c++;
      var st = { low: lo, high: hi, mid: mid, value: arr[mid] };
      if (arr[mid] === key) { ans = mid; st.action = 'found';
        if (mode === 'first') { hi = mid - 1; st.action = 'found, keep looking left'; } else if (mode === 'last') { lo = mid + 1; st.action = 'found, keep looking right'; } else { steps.push(st); break; } }
      else if (arr[mid] < key) { lo = mid + 1; st.action = 'go right'; } else { hi = mid - 1; st.action = 'go left'; }
      steps.push(st);
    }
    return { index: ans, found: ans >= 0, comparisons: c, steps: steps };
  };
  E.binStats = function (n) {
    if (!(n >= 1 && n <= 200000)) throw new Error('Choose n from 1 to 200000.');
    var a = [], s = 0, f = 0, mf = 0, i; for (i = 0; i < n; i++) a.push(2 * i + 2);
    for (i = 0; i < n; i++) s += E.binSearch(a, a[i], undefined, true).comparisons;
    for (i = 0; i <= n; i++) { var c = E.binSearch(a, 2 * i + 1, undefined, true).comparisons; f += c; if (c > mf) mf = c; }
    var r = function (x) { return +x.toPrecision(10); };
    return { max: Math.floor(Math.log2(n)) + 1, avgSuccess: r(s / n), avgFail: r(f / (n + 1)), maxFail: mf, totalSuccess: s };
  };
  E.interpSearch = function (arr, key) {
    var lo = 0, hi = arr.length - 1, steps = [], probes = 0;
    while (lo <= hi && key >= arr[lo] && key <= arr[hi]) {
      var pos = arr[hi] === arr[lo] ? lo : lo + Math.floor((key - arr[lo]) * (hi - lo) / (arr[hi] - arr[lo]));
      probes++; steps.push({ low: lo, high: hi, pos: pos, value: arr[pos] });
      if (arr[pos] === key) return { index: pos, probes: probes, steps: steps };
      if (arr[pos] < key) lo = pos + 1; else hi = pos - 1;
    }
    return { index: -1, probes: probes, steps: steps };
  };
  E.jumpSearch = function (arr, key, step) {
    var n = arr.length, m = step || Math.floor(Math.sqrt(n)), prev = 0, end = m, jumps = 0, lin = 0;
    while (true) { jumps++; if (arr[Math.min(end, n) - 1] >= key) break; prev = end; end += m; if (prev >= n) return { index: -1, jumps: jumps, linear: 0, comparisons: jumps, step: m }; }
    for (var i = prev; i < Math.min(end, n); i++) { lin++; if (arr[i] === key) return { index: i, jumps: jumps, linear: lin, comparisons: jumps + lin, step: m, block: [prev, Math.min(end, n) - 1] }; if (arr[i] > key) break; }
    return { index: -1, jumps: jumps, linear: lin, comparisons: jumps + lin, step: m, block: [prev, Math.min(end, n) - 1] };
  };
  E.inversions = function (arr) {
    var c = 0, pairs = [];
    for (var i = 0; i < arr.length; i++) for (var j = i + 1; j < arr.length; j++) if (arr[i] > arr[j]) { c++; if (pairs.length < 50) pairs.push([arr[i], arr[j]]); }
    return { count: c, pairs: pairs, max: arr.length * (arr.length - 1) / 2 };
  };
  E.shellSort = function (arr, gaps) {
    var a = arr.slice(), n = a.length, g = gaps || [], cmp = 0, mv = 0, passes = [];
    if (!g.length) for (var h = Math.floor(n / 2); h >= 1; h = Math.floor(h / 2)) g.push(h);
    g.forEach(function (gap) {
      for (var i = gap; i < n; i++) { var t = a[i], j = i; while (j >= gap) { cmp++; if (a[j - gap] > t) { a[j] = a[j - gap]; j -= gap; mv++; } else break; } a[j] = t; }
      passes.push({ gap: gap, array: a.slice() });
    });
    return { gaps: g, passes: passes, sorted: a, comparisons: cmp, moves: mv };
  };
  E.mergeTwo = function (x, y) {
    var i = 0, j = 0, out = [], c = 0;
    while (i < x.length && j < y.length) { c++; if (x[i] <= y[j]) out.push(x[i++]); else out.push(y[j++]); }
    return { result: out.concat(x.slice(i), y.slice(j)), comparisons: c };
  };
  E.mergeTrace = function (arr) {
    var merges = [], total = 0, depth = 0;
    var go = function (a, d) { if (d > depth) depth = d; if (a.length <= 1) return a.slice(); var mid = Math.ceil(a.length / 2), L = go(a.slice(0, mid), d + 1), R = go(a.slice(mid), d + 1), m = E.mergeTwo(L, R); total += m.comparisons; merges.push({ left: L, right: R, result: m.result, comparisons: m.comparisons }); return m.result; };
    var s = go(arr, 0);
    return { sorted: s, merges: merges, comparisons: total, levels: depth };
  };
  function partLomuto(a, lo, hi, st) {
    var p = a[hi], i = lo - 1, t;
    for (var j = lo; j < hi; j++) { st.cmp++; if (a[j] <= p) { i++; if (i !== j) { t = a[i]; a[i] = a[j]; a[j] = t; st.sw++; } } }
    if (i + 1 !== hi) { t = a[i + 1]; a[i + 1] = a[hi]; a[hi] = t; st.sw++; }
    return i + 1;
  }
  function partFirst(a, lo, hi, st) {
    var p = a[lo], i = lo + 1, j = hi, t;
    while (true) {
      while (i <= hi && (st.cmp++, a[i] <= p)) i++;
      while ((st.cmp++, a[j] > p)) j--;
      if (i < j) { t = a[i]; a[i] = a[j]; a[j] = t; st.sw++; } else break;
    }
    if (j !== lo) { t = a[lo]; a[lo] = a[j]; a[j] = t; st.sw++; }
    return j;
  }
  E.partition = function (arr, scheme, lo, hi) {
    var a = arr.slice(), st = { cmp: 0, sw: 0 }; lo = lo === undefined ? 0 : lo; hi = hi === undefined ? a.length - 1 : hi;
    var pv = scheme === 'first' ? a[lo] : a[hi], k = (scheme === 'first' ? partFirst : partLomuto)(a, lo, hi, st);
    return { array: a, pivot: pv, pivotIndex: k, comparisons: st.cmp, swaps: st.sw, left: a.slice(lo, k), right: a.slice(k + 1, hi + 1) };
  };
  E.quickTrace = function (arr, scheme) {
    var a = arr.slice(), st = { cmp: 0, sw: 0 }, calls = [], depth = 0, f = scheme === 'first' ? partFirst : partLomuto;
    var go = function (lo, hi, d) { if (lo >= hi) return; if (d > depth) depth = d; var pv = scheme === 'first' ? a[lo] : a[hi], k = f(a, lo, hi, st); calls.push({ low: lo, high: hi, pivot: pv, pivotIndex: k, array: a.slice() }); go(lo, k - 1, d + 1); go(k + 1, hi, d + 1); };
    go(0, a.length - 1, 1);
    return { sorted: a, calls: calls, partitions: calls.length, comparisons: st.cmp, swaps: st.sw, depth: depth };
  };
  function siftDown(a, i, n, min, st) {
    while (true) { var l = 2 * i + 1, r = l + 1, b = i;
      if (l < n) { st.cmp++; if (min ? a[l] < a[b] : a[l] > a[b]) b = l; }
      if (r < n) { st.cmp++; if (min ? a[r] < a[b] : a[r] > a[b]) b = r; }
      if (b === i) return; var t = a[i]; a[i] = a[b]; a[b] = t; st.sw++; i = b; }
  }
  E.heapBuild = function (arr, kind, method) {
    var min = kind === 'min', st = { cmp: 0, sw: 0 }, steps = [], a;
    if (method === 'insert') { a = [];
      arr.forEach(function (x) { a.push(x); var i = a.length - 1; while (i > 0) { var p = Math.floor((i - 1) / 2); st.cmp++; if (min ? a[i] < a[p] : a[i] > a[p]) { var t = a[i]; a[i] = a[p]; a[p] = t; st.sw++; i = p; } else break; } steps.push({ insert: x, array: a.slice() }); });
    } else { a = arr.slice(); for (var i = Math.floor(a.length / 2) - 1; i >= 0; i--) { siftDown(a, i, a.length, min, st); steps.push({ node: i, array: a.slice() }); } }
    return { heap: a, swaps: st.sw, comparisons: st.cmp, steps: steps };
  };
  E.heapSort = function (arr) {
    var b = E.heapBuild(arr, 'max'), a = b.heap.slice(), st = { cmp: 0, sw: 0 }, passes = [];
    for (var end = a.length - 1; end > 0; end--) { var t = a[0]; a[0] = a[end]; a[end] = t; st.sw++; siftDown(a, 0, end, false, st); passes.push(a.slice()); }
    return { built: b.heap, passes: passes, sorted: a, swaps: b.swaps + st.sw, buildSwaps: b.swaps };
  };
  E.countingSort = function (arr, k) {
    var m = k === undefined ? Math.max.apply(null, arr) : k, cnt = [], i;
    for (i = 0; i <= m; i++) cnt.push(0);
    arr.forEach(function (x) { if (x < 0 || x > m || x !== Math.floor(x)) throw new Error('Counting sort needs whole numbers from 0 to ' + m + '.'); cnt[x]++; });
    var cum = cnt.slice(); for (i = 1; i <= m; i++) cum[i] += cum[i - 1];
    var pos = cum.slice(), out = new Array(arr.length);
    for (i = arr.length - 1; i >= 0; i--) { pos[arr[i]]--; out[pos[arr[i]]] = arr[i]; }
    return { count: cnt, cumulative: cum, output: out };
  };
  E.radixSort = function (arr, base) {
    var b = base || 10, a = arr.slice(), mx = Math.max.apply(null, a), passes = [], d = 1;
    if (a.some(function (x) { return x < 0 || x !== Math.floor(x); })) throw new Error('Radix sort here needs whole numbers 0 or more.');
    do { var bk = []; for (var i = 0; i < b; i++) bk.push([]); a.forEach(function (x) { bk[Math.floor(x / d) % b].push(x); }); a = [].concat.apply([], bk); passes.push(a.slice()); d *= b; } while (Math.floor(mx / d) > 0);
    return { passes: passes, sorted: a, digits: passes.length };
  };
  E.bucketSort = function (arr, nb) {
    var k = nb || arr.length, bk = []; for (var i = 0; i < k; i++) bk.push([]);
    arr.forEach(function (x) { if (x < 0 || x >= 1) throw new Error('Bucket sort here needs values from 0 up to (not including) 1.'); bk[Math.floor(x * k)].push(x); });
    bk.forEach(function (b) { b.sort(function (p, q) { return p - q; }); });
    return { buckets: bk, sorted: [].concat.apply([], bk) };
  };
  E.sortBound = function (n) {
    var f = 1, lg = 0; for (var i = 2; i <= n; i++) { f *= i; lg += Math.log2(i); }
    return { perms: f, log2: +lg.toPrecision(10), minHeight: Math.ceil(lg - 1e-9) };
  };

  /* =============== Trees (DS.4) =============== */
  // Traversals of a {k, l, r} tree; height counts edges (an empty tree has height −1, one node 0).
  function treeOut(root) {
    var pre = [], ino = [], post = [], lvl = [], leaves = 0, nodes = 0;
    (function walk(n) { if (!n) return; nodes++; if (!n.l && !n.r) leaves++; pre.push(n.k); walk(n.l); ino.push(n.k); walk(n.r); post.push(n.k); })(root);
    var q = root ? [root] : []; while (q.length) { var c = q.shift(); lvl.push(c.k); if (c.l) q.push(c.l); if (c.r) q.push(c.r); }
    var ht = function (n) { return n ? 1 + Math.max(ht(n.l), ht(n.r)) : -1; };
    return { root: root, pre: pre, in: ino, post: post, level: lvl, height: ht(root), nodes: nodes, leaves: leaves };
  }
  function catalanN(n) { var c = 1; for (var i = 0; i < n; i++) c = c * 2 * (2 * i + 1) / (i + 2); return Math.round(c); }
  // Facts about binary trees with n nodes.
  E.binTree = function (n) {
    n = +n; if (!(n >= 1 && n <= 20 && Math.floor(n) === n)) throw new Error('Give n from 1 to 20.');
    var f = 1; for (var i = 2; i <= n; i++) f *= i;
    return { edges: n - 1, nullLinks: n + 1, minHeight: Math.ceil(Math.log2(n + 1) - 1e-12) - 1, maxHeight: n - 1, shapes: catalanN(n), labelled: catalanN(n) * f };
  };
  // Facts about binary trees of height h (edges), root at level 0.
  E.binTreeH = function (h) {
    h = +h; if (!(h >= 0 && h <= 40 && Math.floor(h) === h)) throw new Error('Give h from 0 to 40.');
    return { atLevel: Math.pow(2, h), maxNodes: Math.pow(2, h + 1) - 1, minNodes: h + 1, maxLeaves: Math.pow(2, h) };
  };
  // Full k-ary tree with i internal nodes: leaves = (k − 1)i + 1.
  E.kAryTree = function (k, internal) {
    k = +k; internal = +internal; if (!(k >= 2 && internal >= 0)) throw new Error('Need k ≥ 2 and internal nodes ≥ 0.');
    return { leaves: (k - 1) * internal + 1, total: k * internal + 1 };
  };
  // Rebuild a binary tree from its inorder and its preorder or postorder (distinct keys).
  E.treeBuild = function (inorder, other, kind) {
    var ino = inorder.map(String), oth = other.map(String); kind = kind || 'pre';
    if (ino.length !== oth.length) throw new Error('Both traversals must have the same number of keys.');
    if (ino.slice().sort().join('\u0001') !== oth.slice().sort().join('\u0001')) throw new Error('The two traversals do not hold the same keys.');
    if (new Set(ino).size !== ino.length) throw new Error('Keys must be distinct.');
    var pi = kind === 'pre' ? 0 : oth.length - 1;
    var build = function (lo, hi) {
      if (lo > hi) return null;
      var k = oth[pi]; pi += kind === 'pre' ? 1 : -1;
      var m = ino.indexOf(k); if (m < lo || m > hi) throw new Error('These traversals do not describe one binary tree.');
      var n = { k: k, l: null, r: null };
      if (kind === 'pre') { n.l = build(lo, m - 1); n.r = build(m + 1, hi); } else { n.r = build(m + 1, hi); n.l = build(lo, m - 1); }
      return n;
    };
    return treeOut(build(0, ino.length - 1));
  };
  // Expression tree from an infix expression: prefix, postfix, fully bracketed infix, height and value.
  E.exprTree = function (infix) {
    var pf = E.infixToPostfix(infix).postfix.split(' ').filter(Boolean), st = [];
    pf.forEach(function (t) {
      if (/^[A-Za-z0-9]+$/.test(t)) st.push({ k: t, l: null, r: null });
      else { if (st.length < 2) throw new Error('Operator ' + t + ' is missing an operand.'); var b = st.pop(), a = st.pop(); st.push({ k: t, l: a, r: b }); }
    });
    if (st.length !== 1) throw new Error('Could not read the expression.');
    var o = treeOut(st[0]);
    var br = function (n) { return n.l ? '(' + br(n.l) + ' ' + n.k + ' ' + br(n.r) + ')' : n.k; };
    var numeric = pf.every(function (t) { return !/^[A-Za-z]/.test(t); });
    return { prefix: o.pre.join(' '), postfix: o.post.join(' '), infix: br(st[0]), height: o.height, nodes: o.nodes, leaves: o.leaves, value: numeric ? rnd(E.evalPostfix(o.post.join(' ')).value) : null };
  };
  function bstInsertPlain(root, k) {
    var n = { k: k, l: null, r: null }; if (!root) return n;
    var c = root; while (true) { if (k < c.k) { if (!c.l) { c.l = n; break; } c = c.l; } else if (k > c.k) { if (!c.r) { c.r = n; break; } c = c.r; } else break; }
    return root;
  }
  // Search a BST built by inserting keys in order: path of keys compared.
  E.bstSearch = function (keys, key) {
    var root = null; keys.forEach(function (k) { root = bstInsertPlain(root, k); });
    var path = [], c = root; while (c) { path.push(c.k); if (key === c.k) return { found: true, path: path, comparisons: path.length }; c = key < c.k ? c.l : c.r; }
    return { found: false, path: path, comparisons: path.length };
  };
  // Build a BST from keys, then delete keys one by one (two children: inorder successor or predecessor).
  E.bstDelete = function (keys, dels, mode) {
    mode = mode || 'succ'; var root = null, log = []; keys.forEach(function (k) { root = bstInsertPlain(root, k); });
    var del = function (n, k) {
      if (!n) { log.push(k + ' is not in the tree'); return null; }
      if (k < n.k) { n.l = del(n.l, k); return n; } if (k > n.k) { n.r = del(n.r, k); return n; }
      if (!n.l && !n.r) { log.push('Delete ' + k + ': a leaf, removed'); return null; }
      if (!n.l || !n.r) { var ch = n.l || n.r; log.push('Delete ' + k + ': one child, replaced by ' + ch.k); return ch; }
      var s;
      if (mode === 'succ') { s = n.r; while (s.l) s = s.l; log.push('Delete ' + k + ': two children, replaced by inorder successor ' + s.k); n.k = s.k; n.r = delQuiet(n.r, s.k); }
      else { s = n.l; while (s.r) s = s.r; log.push('Delete ' + k + ': two children, replaced by inorder predecessor ' + s.k); n.k = s.k; n.l = delQuiet(n.l, s.k); }
      return n;
    };
    var delQuiet = function (n, k) { var keep = log.length, r = del(n, k); log.length = keep; return r; };
    dels.forEach(function (k) { root = del(root, k); });
    var o = treeOut(root); o.log = log; return o;
  };
  // AVL trees: fewest nodes for height h (edges) and the greatest height for n nodes.
  E.avlBounds = function (h) {
    h = +h; if (!(h >= 0 && h <= 60 && Math.floor(h) === h)) throw new Error('Give h from 0 to 60.');
    var N = [1, 2]; for (var i = 2; i <= h; i++) N.push(N[i - 1] + N[i - 2] + 1);
    return { minNodes: N[h], maxNodes: Math.pow(2, h + 1) - 1, sequence: N.slice(0, h + 1) };
  };
  E.avlHeight = function (n) {
    n = +n; if (!(n >= 1)) throw new Error('Give n ≥ 1.');
    var N = [1, 2], h = 0; while (true) { var next = h + 1 < 2 ? N[h + 1] : N[h] + N[h - 1] + 1; if (h + 1 >= 2) N.push(next); if (next > n) break; h++; }
    return { maxHeight: h, minHeight: Math.ceil(Math.log2(n + 1) - 1e-12) - 1 };
  };
  // B-tree of order m (at most m − 1 keys and m children per node). Insert keys one by one; a node that reaches m keys
  // splits and sends up the key at index ⌊(m − 1)/2⌋ (0-based), so the left part keeps the smaller half.
  E.btree = function (keys, m) {
    m = +m; if (!(m >= 3 && m <= 10)) throw new Error('Give an order m from 3 to 10.');
    var root = { keys: [], kids: [] }, splits = 0, log = [];
    var split = function (n) { var mid = Math.floor((m - 1) / 2), up = n.keys[mid];
      var L = { keys: n.keys.slice(0, mid), kids: n.kids.slice(0, mid + 1) }, R = { keys: n.keys.slice(mid + 1), kids: n.kids.slice(mid + 1) };
      splits++; return { up: up, L: L, R: R }; };
    var ins = function (n, k) {
      if (n.keys.indexOf(k) >= 0) { log.push(k + ' is a duplicate: ignored'); return null; }
      var i = 0; while (i < n.keys.length && k > n.keys[i]) i++;
      if (!n.kids.length) n.keys.splice(i, 0, k);
      else { var r = ins(n.kids[i], k); if (r) { n.keys.splice(i, 0, r.up); n.kids.splice(i, 1, r.L, r.R); } }
      if (n.keys.length >= m) { var s = split(n); log.push('Insert ' + k + ': a node held ' + m + ' keys, so ' + s.up + ' moves up'); return s; }
      return null;
    };
    keys.forEach(function (k) { var r = ins(root, k); if (r) root = { keys: [r.up], kids: [r.L, r.R] }; });
    var levels = [], q = [root], nodes = 0; while (q.length) { levels.push(q.map(function (n) { return n.keys.slice(); })); nodes += q.length; var nx = []; q.forEach(function (n) { nx = nx.concat(n.kids); }); q = nx; }
    return { levels: levels, height: levels.length, splits: splits, nodes: nodes, log: log };
  };
  // Levels a B-tree of order m holding n keys can have: fewest when every node is full, most when every node is minimal.
  E.btreeBounds = function (n, m) {
    n = +n; m = +m; if (!(n >= 1 && m >= 3)) throw new Error('Need n ≥ 1 and m ≥ 3.');
    var t = Math.ceil(m / 2), minL = 1; while (Math.pow(m, minL) - 1 < n) minL++;
    var maxL = 1; while (2 * Math.pow(t, maxL) - 1 <= n) maxL++;
    return { minLevels: minL, maxLevels: maxL, t: t, capacity: Math.pow(m, minL) - 1 };
  };
  // Priority queue as a binary heap: a number inserts it, 'd' deletes the root.
  E.heapOps = function (ops, kind) {
    var a = [], better = kind === 'min' ? function (x, y) { return x < y; } : function (x, y) { return x > y; }, steps = [];
    ops.forEach(function (op) {
      if (op === 'd' || op === 'D') {
        if (!a.length) throw new Error('Delete from an empty heap.');
        var top = a[0], last = a.pop();
        if (a.length) { a[0] = last; var i = 0; while (true) { var l = 2 * i + 1, r = l + 1, b = i; if (l < a.length && better(a[l], a[b])) b = l; if (r < a.length && better(a[r], a[b])) b = r; if (b === i) break; var tmp = a[i]; a[i] = a[b]; a[b] = tmp; i = b; } }
        steps.push({ op: 'delete', removed: top, heap: a.slice() });
      } else {
        var x = +op; if (isNaN(x)) throw new Error('"' + op + '" is not a number or d.');
        a.push(x); var j = a.length - 1; while (j > 0 && better(a[j], a[(j - 1) >> 1])) { var p = (j - 1) >> 1, t2 = a[j]; a[j] = a[p]; a[p] = t2; j = p; }
        steps.push({ op: 'insert ' + x, heap: a.slice() });
      }
    });
    return { heap: a, steps: steps };
  };
  // Huffman code. The two lowest weights are joined each time; ties go to the node made earlier; the first removed is the 0 branch.
  E.huffman = function (pairs) {
    if (!pairs || pairs.length < 2) throw new Error('Give at least two symbols.');
    var id = 0, pq = pairs.map(function (p) { return { s: String(p[0]), w: +p[1], id: id++ }; }), merges = [];
    pq.forEach(function (x) { if (!(x.w > 0)) throw new Error('Weights must be positive.'); });
    var pick = function () { var b = 0; for (var i = 1; i < pq.length; i++) if (pq[i].w < pq[b].w || (pq[i].w === pq[b].w && pq[i].id < pq[b].id)) b = i; return pq.splice(b, 1)[0]; };
    while (pq.length > 1) { var a = pick(), b = pick(), n = { w: a.w + b.w, l: a, r: b, id: id++ }; merges.push(rnd(a.w) + ' + ' + rnd(b.w) + ' = ' + rnd(n.w)); pq.push(n); }
    var codes = {}, lengths = {}, total = 0, W = 0;
    (function walk(n, c) { if (n.s !== undefined) { codes[n.s] = c || '0'; lengths[n.s] = (c || '0').length; total += n.w * (c || '0').length; W += n.w; return; } walk(n.l, c + '0'); walk(n.r, c + '1'); })(pq[0], '');
    return { codes: codes, lengths: lengths, totalBits: rnd(total), avgBits: rnd(total / W), merges: merges, fixedBits: Math.ceil(Math.log2(pairs.length)) };
  };

  /* =============== Arrays (DS.1) =============== */
  /* Address of an element of an n-dimensional array. dims = [[lb, ub], …], idx = [i1, i2, …], order 'row' or 'col'. */
  E.arrAddr = function (base, w, dims, idx, order) {
    if (!dims || !dims.length || !idx || idx.length !== dims.length) throw new Error('Give one index for each dimension.');
    if (!(w > 0)) throw new Error('Element size must be positive.');
    var sizes = dims.map(function (d) { if (d[1] < d[0]) throw new Error('Upper bound below lower bound.'); return d[1] - d[0] + 1; });
    idx.forEach(function (x, k) { if (x < dims[k][0] || x > dims[k][1]) throw new Error('Index ' + x + ' is outside ' + dims[k][0] + '…' + dims[k][1] + '.'); });
    var n = dims.length, offset = 0, terms = [];
    for (var k = 0; k < n; k++) {
      var mult = 1;
      for (var m = 0; m < n; m++) if ((order === 'col') ? m < k : m > k) mult *= sizes[m];
      var d = idx[k] - dims[k][0]; offset += d * mult; terms.push(d + ' × ' + mult);
    }
    var total = sizes.reduce(function (a, b) { return a * b; }, 1);
    return { address: base + w * offset, offset: offset, sizes: sizes, total: total, bytes: total * w, last: base + w * (total - 1), terms: terms.join(' + ') };
  };
  /* Insert and delete in an array with shifting. ops: ['i', pos, val] or ['d', pos]; positions from 1. */
  E.arrOps = function (arr, ops) {
    var a = arr.slice(), steps = [], total = 0;
    ops.forEach(function (o) {
      var p = o[1];
      if (o[0] === 'i') { if (p < 1 || p > a.length + 1) throw new Error('Insert position ' + p + ' is outside 1…' + (a.length + 1) + '.'); var sh = a.length - p + 1; a.splice(p - 1, 0, o[2]); total += sh; steps.push({ op: 'insert ' + o[2] + ' at ' + p, shifts: sh, array: a.slice() }); }
      else { if (p < 1 || p > a.length) throw new Error('Delete position ' + p + ' is outside 1…' + a.length + '.'); var sh2 = a.length - p, v = a[p - 1]; a.splice(p - 1, 1); total += sh2; steps.push({ op: 'delete position ' + p + ' (' + v + ')', shifts: sh2, array: a.slice() }); }
    });
    return { array: a, steps: steps, shifts: total };
  };
  /* Position of a[i][j] (1-based) of an n×n special matrix stored in a 1-D array. Returns 1-based k and the element count. */
  E.matIndex = function (n, i, j, kind, order) {
    if (i < 1 || j < 1 || i > n || j > n) throw new Error('Index outside the matrix.');
    var k = null, count;
    if (kind === 'lower') { count = n * (n + 1) / 2; if (i >= j) k = order === 'col' ? (j - 1) * n - (j - 1) * (j - 2) / 2 + (i - j) + 1 : i * (i - 1) / 2 + j; }
    else if (kind === 'upper') { count = n * (n + 1) / 2; if (i <= j) k = order === 'col' ? j * (j - 1) / 2 + i : (i - 1) * n - (i - 1) * (i - 2) / 2 + (j - i) + 1; }
    else if (kind === 'tri') { count = 3 * n - 2; if (Math.abs(i - j) <= 1) k = 2 * i + j - 2; }
    else if (kind === 'diag') { count = n; if (i === j) k = i; }
    else throw new Error('Kind must be lower, upper, tri or diag.');
    return { k: k, zero: k === null, count: count, full: n * n, saved: n * n - count };
  };
  /* Sparse matrix in triplet form (row, column, value; 0-based), with its transpose and storage counts. */
  E.sparse = function (M) {
    var r = M.length, c = M[0].length, t = [];
    M.forEach(function (row, i) { if (row.length !== c) throw new Error('Rows must have the same length.'); row.forEach(function (v, j) { if (v !== 0) t.push([i, j, v]); }); });
    var tr = t.map(function (x) { return [x[1], x[0], x[2]]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    return { rows: r, cols: c, nonZero: t.length, triplets: t, transpose: tr, denseCells: r * c, tripletCells: 3 * (t.length + 1), sparsity: Math.round((r * c - t.length) / (r * c) * 10000) / 10000, worthIt: 3 * (t.length + 1) < r * c };
  };

  /* =============== Linked lists (DS.2) =============== */
  // ops on a linked list. opts.kind 'single' | 'double' | 'circular' (circular keeps only a tail pointer); opts.tail: keep a tail pointer.
  // moves = number of p = p->next steps before the change; comparisons = data comparisons (search, delete by value, sorted insert).
  E.llOps = function (list, ops, opts) {
    opts = opts || {}; var kind = opts.kind || 'single', tail = kind === 'circular' ? true : !!opts.tail, a = list.slice(), steps = [], M = 0, C = 0;
    ops.forEach(function (o) {
      var n = a.length, mv = 0, cmp = 0, txt, k, i;
      switch (o[0]) {
        case 'ib': a.unshift(o[1]); txt = 'insert ' + o[1] + ' at the beginning'; break;
        case 'ie': mv = tail || n === 0 ? 0 : n - 1; a.push(o[1]); txt = 'insert ' + o[1] + ' at the end'; break;
        case 'ip': k = o[1]; if (k < 1 || k > n + 1) throw new Error('Position ' + k + ' is outside 1…' + (n + 1) + '.');
          mv = k === 1 ? 0 : (k === n + 1 && tail ? 0 : k - 2); a.splice(k - 1, 0, o[2]); txt = 'insert ' + o[2] + ' at position ' + k; break;
        case 'is': for (i = 0; i < n && a[i] < o[1]; i++); cmp = Math.min(i + 1, n); mv = Math.max(i - 1, 0); a.splice(i, 0, o[1]); txt = 'insert ' + o[1] + ' in sorted order (position ' + (i + 1) + ')'; break;
        case 'db': if (!n) throw new Error('Underflow: the list is empty.'); txt = 'delete the first node (' + a[0] + ')'; a.shift(); break;
        case 'de': if (!n) throw new Error('Underflow: the list is empty.'); mv = kind === 'double' && tail ? 0 : Math.max(n - 2, 0); txt = 'delete the last node (' + a[n - 1] + ')'; a.pop(); break;
        case 'dp': k = o[1]; if (k < 1 || k > n) throw new Error('Position ' + k + ' is outside 1…' + n + '.'); mv = k === 1 ? 0 : k - 2; txt = 'delete position ' + k + ' (' + a[k - 1] + ')'; a.splice(k - 1, 1); break;
        case 'dv': i = a.indexOf(o[1]); cmp = i < 0 ? n : i + 1; mv = i <= 0 ? Math.max(i, 0) : i - 1; if (i < 0) txt = 'delete ' + o[1] + ': not found'; else { a.splice(i, 1); txt = 'delete ' + o[1] + ' (position ' + (i + 1) + ')'; } if (i < 0) mv = Math.max(n - 1, 0); break;
        case 's': i = a.indexOf(o[1]); cmp = i < 0 ? n : i + 1; mv = i < 0 ? Math.max(n - 1, 0) : i; txt = 'search ' + o[1] + (i < 0 ? ': not found' : ': found at position ' + (i + 1)); break;
        default: throw new Error('Unknown operation "' + o[0] + '".');
      }
      M += mv; C += cmp; steps.push({ op: txt, moves: mv, comparisons: cmp, list: a.slice() });
    });
    return { list: a, steps: steps, moves: M, comparisons: C, length: a.length };
  };
  E.llReverse = function (list) {
    var a = list.slice(), steps = [], done = [];
    for (var i = 0; i < a.length; i++) { done.unshift(a[i]); steps.push({ curr: a[i], prev: i ? a[i - 1] : null, next: i + 1 < a.length ? a[i + 1] : null, reversed: done.slice(), rest: a.slice(i + 1) }); }
    return { reversed: done, iterations: a.length, linkChanges: a.length, steps: steps, head: a.length ? a[a.length - 1] : null };
  };
  E.llFind = function (list, k) { // slow/fast middle (second middle when even) and k-th node from the end
    var n = list.length; if (!n) throw new Error('The list is empty.');
    var slow = 0, fast = 0, it = 0; while (fast < n && fast + 1 < n) { slow++; fast += 2; it++; }
    var r = { middle: list[slow], middlePos: slow + 1, iterations: it };
    if (k != null) { if (k < 1 || k > n) throw new Error('k must be 1…' + n + '.'); r.kthFromEnd = list[n - k]; r.kthPos = n - k + 1; }
    return r;
  };
  E.floyd = function (n, loopTo) { // nodes 1..n; node n points to node loopTo (0 = NULL, no loop)
    function nx(x) { return x === n ? (loopTo ? loopTo : 0) : x + 1; }
    var s = 1, f = 1, it = 0;
    while (true) { if (!f || !nx(f)) return { loop: false, steps: it, fastEnd: true }; s = nx(s); f = nx(nx(f)); it++; if (!f) return { loop: false, steps: it, fastEnd: true }; if (s === f) break; }
    var meet = s, p = 1, q = s, st = 0; while (p !== q) { p = nx(p); q = nx(q); st++; }
    return { loop: true, meetAt: meet, steps: it, loopStart: p, loopLength: n - loopTo + 1, phase2: st };
  };
  E.josephus = function (n, k) {
    if (n < 1 || k < 1) throw new Error('n and k must be at least 1.');
    var a = []; for (var i = 1; i <= n; i++) a.push(i); var out = [], pos = 0;
    while (a.length > 1) { pos = (pos + k - 1) % a.length; out.push(a.splice(pos, 1)[0]); if (pos === a.length) pos = 0; }
    var r = { order: out, survivor: a[0] };
    if (k === 2) { var L = 1; while (L * 2 <= n) L *= 2; r.formula = '2(' + n + ' − ' + L + ') + 1 = ' + (2 * (n - L) + 1); }
    return r;
  };
  function polyNorm(t) { var m = {}; t.forEach(function (x) { m[x[1]] = (m[x[1]] || 0) + x[0]; }); return Object.keys(m).map(Number).sort(function (a, b) { return b - a; }).filter(function (e) { return m[e] !== 0; }).map(function (e) { return [m[e], e]; }); }
  function polyText(t) {
    if (!t.length) return '0';
    return t.map(function (x, i) { var c = x[0], e = x[1], ac = Math.abs(c), body = e === 0 ? String(ac) : (ac === 1 ? '' : ac) + 'x' + (e === 1 ? '' : '^' + e); return (i ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : '')) + body; }).join('');
  }
  E.polyAdd = function (p, q) { // terms [[coef, exp], …] in decreasing exponent order, as in a linked list
    var i = 0, j = 0, r = [], cmp = 0;
    while (i < p.length && j < q.length) { cmp++; if (p[i][1] > q[j][1]) r.push(p[i++].slice()); else if (p[i][1] < q[j][1]) r.push(q[j++].slice()); else { var c = p[i][0] + q[j][0]; if (c) r.push([c, p[i][1]]); i++; j++; } }
    while (i < p.length) r.push(p[i++].slice()); while (j < q.length) r.push(q[j++].slice());
    return { terms: r, text: polyText(r), comparisons: cmp, nodes: r.length };
  };
  E.polyMul = function (p, q) {
    var raw = []; p.forEach(function (a) { q.forEach(function (b) { raw.push([a[0] * b[0], a[1] + b[1]]); }); });
    var r = polyNorm(raw); return { terms: r, text: polyText(r), products: raw.length, nodes: r.length };
  };
  E.llMemory = function (n, data, ptr, kind, cap) { // bytes for n nodes; kind 'single' | 'double'; optional array capacity to compare
    var node = data + ptr * (kind === 'double' ? 2 : 1), r = { nodeBytes: node, total: n * node, pointerBytes: n * (node - data), overhead: Math.round((node - data) / node * 10000) / 100 };
    if (cap != null) { r.arrayBytes = cap * data; r.linkedSmallerUpTo = Math.ceil(cap * data / node) - 1; }
    return r;
  };

  /* =============== Stacks and queues (DS.3) =============== */
  // ops: ['push', v] | ['pop'] | ['peek']. cap = array size (omit for a linked stack). Overflow and underflow are recorded, not thrown.
  E.stackOps = function (ops, cap) {
    var st = [], steps = [], popped = [], peeked = [], ov = 0, un = 0, maxSize = 0, lim = cap > 0 ? cap : Infinity;
    ops.forEach(function (o) {
      var res;
      if (o[0] === 'push') { if (st.length >= lim) { ov++; res = 'overflow (top = ' + (st.length - 1) + ' = MAX − 1)'; } else { st.push(o[1]); res = 'pushed ' + o[1]; } }
      else if (o[0] === 'pop') { if (!st.length) { un++; res = 'underflow (top = −1)'; } else { var x = st.pop(); popped.push(x); res = 'popped ' + x; } }
      else if (o[0] === 'peek') { if (!st.length) { un++; res = 'underflow (empty)'; } else { peeked.push(st[st.length - 1]); res = 'top is ' + st[st.length - 1]; } }
      else throw new Error('Unknown stack operation "' + o[0] + '".');
      maxSize = Math.max(maxSize, st.length);
      steps.push({ op: o[0] + (o.length > 1 ? ' ' + o[1] : ''), result: res, stack: st.slice(), top: st.length - 1 });
    });
    return { stack: st, top: st.length - 1, popped: popped, peeked: peeked, overflows: ov, underflows: un, maxSize: maxSize, steps: steps };
  };
  // Two stacks in one array of size cap: stack 1 grows from index 0, stack 2 from index cap − 1.
  E.twoStacks = function (cap, ops) {
    var s1 = [], s2 = [], steps = [], ov = 0, popped = [];
    ops.forEach(function (o) {
      var res, which = o[0].charAt(o[0].length - 1);
      if (o[0] === 'push1' || o[0] === 'push2') {
        if (s1.length + s2.length >= cap) { ov++; res = 'overflow: top1 + 1 = top2'; } else { (which === '1' ? s1 : s2).push(o[1]); res = 'pushed ' + o[1] + ' on stack ' + which; }
      } else if (o[0] === 'pop1' || o[0] === 'pop2') {
        var s = which === '1' ? s1 : s2; if (!s.length) res = 'underflow on stack ' + which; else { var x = s.pop(); popped.push(x); res = 'popped ' + x + ' from stack ' + which; }
      } else throw new Error('Unknown operation "' + o[0] + '".');
      steps.push({ op: o[0] + (o.length > 1 ? ' ' + o[1] : ''), result: res, top1: s1.length - 1, top2: cap - s2.length, s1: s1.slice(), s2: s2.slice() });
    });
    return { s1: s1, s2: s2, top1: s1.length - 1, top2: cap - s2.length, free: cap - s1.length - s2.length, overflows: ov, popped: popped, steps: steps };
  };
  function exprTokens(expr) { return expr.replace(/\s+/g, '').match(/[A-Za-z0-9]+|[-+*/^()]/g) || []; }
  // Infix → prefix by the reversal method: reverse (swapping brackets), convert (popping only strictly higher precedence,
  // or equal precedence for ^), then reverse the output.
  E.infixToPrefix = function (expr) {
    var prec = { '^': 3, '*': 2, '/': 2, '+': 1, '-': 1 }, toks = exprTokens(expr).reverse().map(function (t) { return t === '(' ? ')' : t === ')' ? '(' : t; });
    var out = [], st = [], steps = [];
    toks.forEach(function (t) {
      if (/^[A-Za-z0-9]+$/.test(t)) out.push(t);
      else if (t === '(') st.push(t);
      else if (t === ')') { while (st.length && st[st.length - 1] !== '(') out.push(st.pop()); if (!st.length) throw new Error('Unbalanced brackets.'); st.pop(); }
      else { while (st.length && st[st.length - 1] !== '(' && (prec[st[st.length - 1]] > prec[t] || (prec[st[st.length - 1]] === prec[t] && t === '^'))) out.push(st.pop()); st.push(t); }
      steps.push({ tok: t, stack: st.join(' '), out: out.join(' ') });
    });
    while (st.length) { var o = st.pop(); if (o === '(') throw new Error('Unbalanced brackets.'); out.push(o); }
    return { prefix: out.slice().reverse().join(' '), reversedInfix: toks.join(' '), beforeReverse: out.join(' '), steps: steps };
  };
  E.evalPrefix = function (expr) {
    var st = [], steps = [], tk = expr.trim().split(/\s+/);
    for (var i = tk.length - 1; i >= 0; i--) {
      var t = tk[i];
      if (/^-?\d+(\.\d+)?$/.test(t)) { st.push(+t); steps.push('push ' + t + '   stack: [' + st.join(', ') + ']'); continue; }
      if (st.length < 2) throw new Error('Not enough operands for "' + t + '".');
      var a = st.pop(), b = st.pop(), r = { '+': a + b, '-': a - b, '*': a * b, '/': a / b, '^': Math.pow(a, b) }[t];
      if (r === undefined) throw new Error('Unknown operator ' + t);
      st.push(r); steps.push('pop ' + a + ', pop ' + b + ' → ' + a + ' ' + t + ' ' + b + ' = ' + r + '   stack: [' + st.join(', ') + ']');
    }
    if (st.length !== 1) throw new Error('Expression leaves ' + st.length + ' values on the stack.');
    return { value: st[0], steps: steps };
  };
  // Postfix or prefix → infix (minimal brackets and fully bracketed), prefix and postfix, through the expression tree.
  E.exprConvert = function (expr, from) {
    var prec = { '^': 3, '*': 2, '/': 2, '+': 1, '-': 1 }, tk = expr.trim().split(/\s+/), st = [], isOp = function (t) { return prec[t] !== undefined; };
    var mk = function (op, l, r) {
      var lw = l.op && (prec[l.op] < prec[op] || (prec[l.op] === prec[op] && op === '^')), rw = r.op && (prec[r.op] < prec[op] || (prec[r.op] === prec[op] && op !== '^'));
      return { op: op, min: (lw ? '(' + l.min + ')' : l.min) + ' ' + op + ' ' + (rw ? '(' + r.min + ')' : r.min), full: '(' + l.full + ' ' + op + ' ' + r.full + ')', pre: op + ' ' + l.pre + ' ' + r.pre, post: l.post + ' ' + r.post + ' ' + op };
    };
    var leaf = function (t) { return { min: t, full: t, pre: t, post: t }; };
    if (from === 'postfix') tk.forEach(function (t) { if (!isOp(t)) st.push(leaf(t)); else { if (st.length < 2) throw new Error('Not enough operands for "' + t + '".'); var r = st.pop(), l = st.pop(); st.push(mk(t, l, r)); } });
    else if (from === 'prefix') for (var i = tk.length - 1; i >= 0; i--) { var t = tk[i]; if (!isOp(t)) st.push(leaf(t)); else { if (st.length < 2) throw new Error('Not enough operands for "' + t + '".'); var l2 = st.pop(), r2 = st.pop(); st.push(mk(t, l2, r2)); } }
    else throw new Error('Choose postfix or prefix.');
    if (st.length !== 1) throw new Error('The expression is not complete: ' + st.length + ' parts are left.');
    return { infix: st[0].min, full: st[0].full, prefix: st[0].pre, postfix: st[0].post };
  };
  E.balanced = function (str) {
    var open = '([{', close = ')]}', st = [], steps = [], depth = 0;
    for (var i = 0; i < str.length; i++) {
      var c = str.charAt(i), oi = open.indexOf(c), ci = close.indexOf(c);
      if (oi >= 0) { st.push(c); depth = Math.max(depth, st.length); steps.push({ pos: i + 1, ch: c, action: 'push', stack: st.join('') }); }
      else if (ci >= 0) {
        if (!st.length) { steps.push({ pos: i + 1, ch: c, action: 'stack empty', stack: '' }); return { balanced: false, reason: 'extra closing ' + c, at: i + 1, maxDepth: depth, steps: steps }; }
        var t = st.pop();
        if (open.indexOf(t) !== ci) { steps.push({ pos: i + 1, ch: c, action: 'pop ' + t + ': mismatch', stack: st.join('') }); return { balanced: false, reason: t + ' closed by ' + c, at: i + 1, maxDepth: depth, steps: steps }; }
        steps.push({ pos: i + 1, ch: c, action: 'pop ' + t + ': match', stack: st.join('') });
      }
    }
    if (st.length) return { balanced: false, reason: st.length + ' unclosed (' + st.join('') + ')', at: str.length, maxDepth: depth, steps: steps };
    return { balanced: true, reason: 'every bracket matched', at: null, maxDepth: depth, steps: steps };
  };
  // Array queues. kind 'linear' (front = rear = −1), 'circular' (front = rear = −1, all cap cells used),
  // 'gap' (front = rear = 0, one cell kept empty, so it holds cap − 1).
  E.queueOps = function (ops, cap, kind) {
    kind = kind || 'linear'; var Q = [], i, f = kind === 'gap' ? 0 : -1, r = f, steps = [], del = [], ov = 0, un = 0;
    for (i = 0; i < cap; i++) Q.push(null);
    var items = function () {
      var a = [], k;
      if (kind === 'gap') { for (k = f; k !== r;) { k = (k + 1) % cap; a.push(Q[k]); } }
      else if (f !== -1) { if (kind === 'linear') for (k = f; k <= r; k++) a.push(Q[k]); else for (k = f; ; k = (k + 1) % cap) { a.push(Q[k]); if (k === r) break; } }
      return a;
    };
    var slots = function () {
      var s = Q.map(function () { return null; }), k;
      if (kind === 'gap') { for (k = f; k !== r;) { k = (k + 1) % cap; s[k] = Q[k]; } }
      else if (f !== -1) { if (kind === 'linear') for (k = f; k <= r; k++) s[k] = Q[k]; else for (k = f; ; k = (k + 1) % cap) { s[k] = Q[k]; if (k === r) break; } }
      return s;
    };
    ops.forEach(function (o) {
      var res;
      if (o[0] === 'enq') {
        var full = kind === 'linear' ? r === cap - 1 : (r + 1) % cap === f;
        if (full) { ov++; res = 'overflow' + (kind === 'linear' && f > 0 ? ' (rear = MAX − 1 although ' + f + ' cells at the front are free)' : ''); }
        else if (kind === 'gap') { r = (r + 1) % cap; Q[r] = o[1]; res = 'enqueued ' + o[1] + ' at index ' + r; }
        else { if (f === -1) f = 0; r = kind === 'linear' ? r + 1 : (r + 1) % cap; Q[r] = o[1]; res = 'enqueued ' + o[1] + ' at index ' + r; }
      } else if (o[0] === 'deq') {
        var empty = kind === 'gap' ? f === r : f === -1;
        if (empty) { un++; res = 'underflow'; }
        else if (kind === 'gap') { f = (f + 1) % cap; del.push(Q[f]); res = 'dequeued ' + Q[f] + ' from index ' + f; }
        else { var x = Q[f]; del.push(x); res = 'dequeued ' + x + ' from index ' + f; if (f === r) { f = -1; r = -1; } else f = kind === 'linear' ? f + 1 : (f + 1) % cap; }
      } else throw new Error('Unknown queue operation "' + o[0] + '".');
      steps.push({ op: o[0] + (o.length > 1 ? ' ' + o[1] : ''), result: res, front: f, rear: r, slots: slots(), queue: items() });
    });
    var q = items();
    return { queue: q, front: f, rear: r, count: q.length, slots: slots(), deleted: del, overflows: ov, underflows: un, capacity: kind === 'gap' ? cap - 1 : cap, steps: steps };
  };
  // Deque: 'if' insert front, 'ir' insert rear, 'df' delete front, 'dr' delete rear.
  // restrict 'input' = insert at the rear only; 'output' = delete at the front only.
  E.dequeOps = function (list, ops, restrict) {
    var d = list.slice(), del = [], steps = [];
    ops.forEach(function (o) {
      if (restrict === 'input' && o[0] === 'if') throw new Error('An input-restricted deque inserts at the rear only.');
      if (restrict === 'output' && o[0] === 'dr') throw new Error('An output-restricted deque deletes at the front only.');
      var res;
      if (o[0] === 'if') { d.unshift(o[1]); res = 'inserted ' + o[1] + ' at the front'; }
      else if (o[0] === 'ir') { d.push(o[1]); res = 'inserted ' + o[1] + ' at the rear'; }
      else if (o[0] === 'df' || o[0] === 'dr') { if (!d.length) throw new Error('Underflow: the deque is empty.'); var x = o[0] === 'df' ? d.shift() : d.pop(); del.push(x); res = 'deleted ' + x + ' from the ' + (o[0] === 'df' ? 'front' : 'rear'); }
      else throw new Error('Unknown deque operation "' + o[0] + '".');
      steps.push({ op: o[0] + (o.length > 1 ? ' ' + o[1] : ''), result: res, deque: d.slice() });
    });
    return { deque: d, deleted: del, steps: steps };
  };
  // Can `output` be produced from `input` (taken in order) using a stack, a queue, an input-restricted or an output-restricted deque?
  function seqCheck(inp, out, kind) {
    var memo = {}, path = [];
    function go(i, j, d) {
      if (j === out.length) return true;
      var key = i + '|' + j + '|' + d.join(','); if (memo[key]) return false; memo[key] = 1;
      var want = out[j], n = d.length;
      if (kind === 'stack') { if (n && d[n - 1] === want) { path.push('pop ' + want); if (go(i, j + 1, d.slice(0, -1))) return true; path.pop(); } }
      else { if (n && d[0] === want) { path.push((kind === 'queue' ? 'dequeue ' : 'delete front ') + want); if (go(i, j + 1, d.slice(1))) return true; path.pop(); }
        if (kind === 'input' && n > 1 && d[n - 1] === want) { path.push('delete rear ' + want); if (go(i, j + 1, d.slice(0, -1))) return true; path.pop(); } }
      if (i < inp.length) {
        var x = inp[i];
        path.push((kind === 'stack' ? 'push ' : kind === 'queue' ? 'enqueue ' : kind === 'output' ? 'insert rear ' : 'insert ') + x); if (go(i + 1, j, d.concat([x]))) return true; path.pop();
        if (kind === 'output') { path.push('insert front ' + x); if (go(i + 1, j, [x].concat(d))) return true; path.pop(); }
      }
      return false;
    }
    var ok = go(0, 0, []);
    return { possible: ok, ops: ok ? path.slice() : [] };
  }
  E.seqPossible = function (input, output, kind) {
    kind = kind || 'stack';
    if (['stack', 'queue', 'input', 'output'].indexOf(kind) < 0) throw new Error('Kind must be stack, queue, input or output.');
    if (input.length !== output.length || input.slice().sort().join() !== output.slice().sort().join()) throw new Error('The output must use exactly the input values.');
    var r = seqCheck(input, output, kind), n = input.length;
    if (n <= 7) {
      var cnt = 0, perm = function (a, rest) { if (!rest.length) { if (seqCheck(input, a, kind).possible) cnt++; return; } for (var k = 0; k < rest.length; k++) perm(a.concat([rest[k]]), rest.slice(0, k).concat(rest.slice(k + 1))); };
      perm([], input.slice()); r.count = cnt;
    }
    var f = 1; for (var k = 2; k <= n; k++) f *= k; r.permutations = f;
    if (kind === 'stack') r.catalan = catalanN(n);
    return r;
  };
  // Priority queue as a list: ['ins', value, priority] | ['del']. Smaller priority number is served first unless order = 'max'; ties are FIFO.
  E.pqOps = function (ops, order) {
    var q = [], del = [], steps = [], seq = 0;
    ops.forEach(function (o) {
      var res;
      if (o[0] === 'ins') { q.push({ v: o[1], p: o[2], s: seq++ }); res = 'inserted ' + o[1] + ' (priority ' + o[2] + ')'; }
      else if (o[0] === 'del') {
        if (!q.length) throw new Error('Underflow: the priority queue is empty.');
        var b = 0; for (var i = 1; i < q.length; i++) { var better = order === 'max' ? q[i].p > q[b].p : q[i].p < q[b].p; if (better) b = i; }
        var x = q.splice(b, 1)[0]; del.push(x.v); res = 'deleted ' + x.v + ' (priority ' + x.p + ')';
      } else throw new Error('Unknown operation "' + o[0] + '".');
      steps.push({ op: o[0] + (o.length > 1 ? ' ' + o[1] + ',' + o[2] : ''), result: res, queue: q.map(function (e) { return e.v + '(' + e.p + ')'; }) });
    });
    return { deleted: del, remaining: q.map(function (e) { return e.v; }), steps: steps };
  };
  // Queue built from two stacks (lazy transfer): enqueue pushes on S1; dequeue pops S2, refilling it from S1 only when S2 is empty.
  E.twoStackQueue = function (ops) {
    var s1 = [], s2 = [], push = 0, pop = 0, transfers = 0, del = [], steps = [];
    ops.forEach(function (o) {
      var res;
      if (o[0] === 'enq') { s1.push(o[1]); push++; res = 'push ' + o[1] + ' on S1'; }
      else if (o[0] === 'deq') {
        if (!s2.length) { if (!s1.length) throw new Error('Underflow: the queue is empty.'); var moved = s1.length; while (s1.length) { s2.push(s1.pop()); pop++; push++; } transfers++; res = 'move ' + moved + ' from S1 to S2, '; } else res = '';
        var x = s2.pop(); pop++; del.push(x); res += 'pop ' + x + ' from S2';
      } else throw new Error('Unknown operation "' + o[0] + '".');
      steps.push({ op: o[0] + (o.length > 1 ? ' ' + o[1] : ''), result: res, s1: s1.slice(), s2: s2.slice() });
    });
    return { deleted: del, pushes: push, pops: pop, stackOps: push + pop, transfers: transfers, s1: s1, s2: s2, steps: steps };
  };
  // Tower of Hanoi from A to C using B. k (optional) asks which disk moves at move k.
  E.hanoi = function (n, k) {
    if (!(n >= 1 && n <= 30 && n === Math.floor(n))) throw new Error('Use 1 to 30 disks.');
    var total = Math.pow(2, n) - 1, list = [];
    if (n <= 6) (function mv(m, a, b, c) { if (!m) return; mv(m - 1, a, c, b); list.push('disk ' + m + ': ' + a + ' → ' + c); mv(m - 1, b, a, c); })(n, 'A', 'B', 'C');
    var r = { moves: total, list: list, maxDepth: n, smallestDiskMoves: Math.pow(2, n - 1), largestDiskMoves: 1 };
    if (k) { if (k < 1 || k > total) throw new Error('Move number must be 1 to ' + total + '.'); var d = 1, t = k; while (t % 2 === 0) { t /= 2; d++; } r.diskAt = d; }
    return r;
  };
  // Calls and recursion depth for factorial (base n ≤ 1) and naive Fibonacci (fib(0) = 0, fib(1) = 1).
  E.recTrace = function (fn, n) {
    if (!(n >= 0 && n === Math.floor(n))) throw new Error('n must be a whole number.');
    if (fn === 'fact') { var v = 1; for (var i = 2; i <= n; i++) v *= i; return { value: v, calls: Math.max(n, 1), maxDepth: Math.max(n, 1), multiplications: Math.max(n - 1, 0) }; }
    if (fn === 'fib') {
      if (n > 40) throw new Error('Use n ≤ 40.');
      var F = [0, 1], C = [1, 1]; for (var j = 2; j <= n + 1; j++) { F.push(F[j - 1] + F[j - 2]); C.push(1 + C[j - 1] + C[j - 2]); }
      return { value: F[n], calls: C[n], additions: Math.max(F[n + 1] - 1, 0), maxDepth: Math.max(n, 1), formula: '2·F(' + (n + 1) + ') − 1 = ' + (2 * F[n + 1] - 1) };
    }
    throw new Error('Choose fact or fib.');
  };

  /* =============== DBMS basics and the ER model (DB.1, DB.2) =============== */
  /* ER diagram → relational tables, by the textbook mapping rules.
     spec = { entities: [{ name, key: [..], attrs: [..], composite: { attr: [parts] }, multi: [..], derived: [..],
                           weak: bool, owner: 'Name', partial: [..] }],
              rels: [{ name, a, b, card: '1:1'|'1:N'|'N:1'|'M:N', totalA, totalB, attrs: [..], roles: [ra, rb] }
                     or { name, ents: [E1, E2, E3], attrs: [..] } for a ternary (n-ary) relationship],
              merge11: true merges a 1:1 relationship with total participation on both sides into one table } */
  E.erToTables = function (spec) {
    spec = typeof spec === 'string' ? E.parseER(spec) : spec;
    var ents = spec.entities || [], rels = spec.rels || [], byName = {}, tables = [], tab = {}, steps = [], multiTables = [];
    if (!ents.length) throw new Error('Give at least one entity.');
    ents.forEach(function (e) { if (byName[e.name]) throw new Error('Entity ' + e.name + ' is given twice.'); byName[e.name] = e; });
    function simple(e) {
      var out = [];
      (e.attrs || []).forEach(function (a) {
        if ((e.derived || []).indexOf(a) >= 0 || (e.multi || []).indexOf(a) >= 0) return;
        var parts = (e.composite || {})[a]; if (parts) parts.forEach(function (p) { out.push(p); }); else out.push(a);
      });
      return out;
    }
    function addCol(T, c) { if (T.cols.indexOf(c) < 0) T.cols.push(c); }
    function pkOf(name, seen) {
      var e = byName[name]; if (!e) throw new Error('No entity called ' + name + '.');
      if (!e.weak) { if (!(e.key || []).length) throw new Error(name + ' is a strong entity, so it needs a key attribute.'); return e.key.slice(); }
      seen = seen || {}; if (seen[name]) throw new Error('Weak entities ' + name + ' own each other in a loop.'); seen[name] = 1;
      if (!e.owner) throw new Error('Weak entity ' + name + ' needs an owner entity.');
      if (!(e.partial || []).length) throw new Error('Weak entity ' + name + ' needs a partial key (discriminator).');
      return pkOf(e.owner, seen).concat(e.partial);
    }
    // 1. entities
    ents.forEach(function (e) {
      var pk = pkOf(e.name), T = { name: e.name, cols: [], pk: pk.slice(), fk: [], from: [e.name] };
      pk.forEach(function (c) { addCol(T, c); });
      simple(e).forEach(function (c) { addCol(T, c); });
      if (e.weak) { T.fk.push({ cols: pkOf(e.owner), ref: e.owner }); steps.push('Weak entity ' + e.name + ' → table ' + e.name + '; its key is the owner ' + e.owner + '’s key + its partial key ' + e.partial.join(', ') + '. The identifying relationship needs no table of its own.'); }
      else steps.push('Strong entity ' + e.name + ' → table ' + e.name + ' with primary key ' + pk.join(', ') + '.' + (Object.keys(e.composite || {}).length ? ' Composite attributes are stored as their parts.' : '') + ((e.derived || []).length ? ' Derived attribute ' + e.derived.join(', ') + ' is not stored.' : ''));
      tables.push(T); tab[e.name] = T;
      (e.multi || []).forEach(function (m) {
        var M = { name: e.name + '_' + m, cols: pk.concat([m]), pk: pk.concat([m]), fk: [{ cols: pk.slice(), ref: e.name }], from: [e.name] };
        multiTables.push(M);
        steps.push('Multivalued attribute ' + m + ' of ' + e.name + ' → its own table ' + M.name + '(' + M.cols.join(', ') + '); all its columns form the key.');
      });
    });
    function fkCols(T, owner, roleP) {
      return pkOf(owner).map(function (c) { var n = roleP ? roleP + '_' + c : c; return T.cols.indexOf(n) >= 0 ? owner.toLowerCase() + '_' + n : n; });
    }
    // 2. relationships
    rels.forEach(function (r) {
      if (r.ents) {
        r.ents.forEach(function (n) { if (!byName[n]) throw new Error('Relationship ' + r.name + ' names an unknown entity ' + n + '.'); });
        var R = { name: r.name, cols: [], pk: [], fk: [], from: r.ents.slice() };
        r.ents.forEach(function (n) { var cs = fkCols(R, n); cs.forEach(function (c) { addCol(R, c); R.pk.push(c); }); R.fk.push({ cols: cs, ref: n }); });
        (r.attrs || []).forEach(function (c) { addCol(R, c); });
        tables.push(R); steps.push(r.ents.length + '-ary relationship ' + r.name + ' → its own table with the keys of ' + r.ents.join(', ') + ' (together the primary key)' + ((r.attrs || []).length ? ' plus ' + r.attrs.join(', ') : '') + '.');
        return;
      }
      var A = byName[r.a], B = byName[r.b];
      if (!A || !B) throw new Error('Relationship ' + r.name + ' names an unknown entity.');
      var card = String(r.card || '').toUpperCase().replace(/\s/g, ''); if (card === 'M:1') card = 'N:1'; if (card === '1:M') card = '1:N'; if (card === 'N:M' || card === 'M:M') card = 'M:N';
      if (['1:1', '1:N', 'N:1', 'M:N'].indexOf(card) < 0) throw new Error('Cardinality of ' + r.name + ' must be 1:1, 1:N, N:1 or M:N.');
      var rec = r.a === r.b, roles = r.roles || (rec ? [r.name.toLowerCase(), r.name.toLowerCase() + '2'] : [null, null]);
      if ((A.weak && A.owner === r.b) || (B.weak && B.owner === r.a)) { steps.push('Relationship ' + r.name + ' is the identifying relationship of a weak entity, so it needs no table.'); return; }
      if (card === 'M:N') {
        var R2 = { name: r.name, cols: [], pk: [], fk: [], from: [r.a, r.b] };
        var ca = fkCols(R2, r.a, roles[0]); ca.forEach(function (c) { addCol(R2, c); R2.pk.push(c); });
        var cb = fkCols(R2, r.b, roles[1]); cb.forEach(function (c) { addCol(R2, c); R2.pk.push(c); });
        R2.fk.push({ cols: ca, ref: r.a }, { cols: cb, ref: r.b });
        (r.attrs || []).forEach(function (c) { addCol(R2, c); });
        tables.push(R2); steps.push('M:N relationship ' + r.name + ' → its own table ' + r.name + '(' + R2.cols.join(', ') + '); the keys of both sides together form the primary key.');
        return;
      }
      if (card === '1:1' && r.totalA && r.totalB && spec.merge11 !== false && !rec) {
        var TA = tab[r.a], TB = tab[r.b];
        if (TA === TB) { (r.attrs || []).forEach(function (c) { addCol(TA, c); }); return; }
        TB.cols.forEach(function (c) { addCol(TA, c); }); (r.attrs || []).forEach(function (c) { addCol(TA, c); });
        TA.fk = TA.fk.concat(TB.fk); TA.from = TA.from.concat(TB.from); TA.name = TA.name + '_' + TB.name;
        tables.splice(tables.indexOf(TB), 1); Object.keys(tab).forEach(function (k) { if (tab[k] === TB) tab[k] = TA; });
        steps.push('1:1 relationship ' + r.name + ' with total participation on both sides → ' + r.a + ' and ' + r.b + ' merge into one table ' + TA.name + ' (primary key ' + TA.pk.join(', ') + ').');
        return;
      }
      // FK goes into the "many" side; for 1:1 into the side with total participation (else side b)
      var into, other, role;
      if (card === '1:N') { into = r.b; other = r.a; role = roles[0]; }
      else if (card === 'N:1') { into = r.a; other = r.b; role = roles[1]; }
      else if (r.totalA && !r.totalB) { into = r.a; other = r.b; role = roles[1]; }
      else { into = r.b; other = r.a; role = roles[0]; }
      var T = tab[into], cs = fkCols(T, other, role);
      cs.forEach(function (c) { addCol(T, c); }); T.fk.push({ cols: cs, ref: other });
      (r.attrs || []).forEach(function (c) { addCol(T, c); });
      steps.push(card + ' relationship ' + r.name + ' → no new table: the key of ' + other + ' (' + cs.join(', ') + ') goes into ' + T.name + ' as a foreign key' + ((r.attrs || []).length ? ', with ' + r.attrs.join(', ') : '') + (card === '1:1' ? ' (the side with total participation, so the column is never empty)' : ' (the “many” side)') + '.');
    });
    var all = tables.concat(multiTables);
    return { count: all.length, tables: all.map(function (T) { return { name: T.name, cols: T.cols, pk: T.pk, fk: T.fk }; }),
      names: all.map(function (T) { return T.name; }), text: all.map(function (T) { return T.name + '(' + T.cols.map(function (c) { return T.pk.indexOf(c) >= 0 ? c + '*' : c; }).join(', ') + ')'; }), steps: steps };
  };
  /* Text form of an ER design, one item per line:
       entity Student: roll*, name(first last), {phone}, [age], dob     (* key, ( ) composite, { } multivalued, [ ] derived)
       weak Dependent of Employee: dname*, dob                           (* partial key)
       rel Enrols: Student M:N Course; grade                             (! after a name = total participation)
       rel Supplies: Supplier, Part, Project; qty                        (three or more names = n-ary) */
  E.parseER = function (text) {
    var spec = { entities: [], rels: [] };
    String(text).split(/\n|;;/).map(function (s) { return s.trim(); }).filter(function (s) { return s && s.charAt(0) !== '#'; }).forEach(function (line) {
      var m;
      if ((m = line.match(/^(entity|weak)\s+(\w+)(?:\s+of\s+(\w+))?\s*:\s*(.*)$/i))) {
        var weak = m[1].toLowerCase() === 'weak', e = { name: m[2], key: [], attrs: [], composite: {}, multi: [], derived: [], weak: weak };
        if (weak) { if (!m[3]) throw new Error('Write: weak ' + m[2] + ' of OwnerEntity: …'); e.owner = m[3]; e.partial = []; }
        var items = [], depth = 0, cur = '';
        m[4].split('').forEach(function (ch) { if (ch === '(') depth++; if (ch === ')') depth--; if (ch === ',' && depth === 0) { items.push(cur); cur = ''; } else cur += ch; }); items.push(cur);
        items.map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (it) {
          var key = /\*$/.test(it); it = it.replace(/\*$/, '').trim(); var mm;
          if ((mm = it.match(/^\{\s*(\w+)\s*\}$/))) { e.attrs.push(mm[1]); e.multi.push(mm[1]); return; }
          if ((mm = it.match(/^\[\s*(\w+)\s*\]$/))) { e.attrs.push(mm[1]); e.derived.push(mm[1]); return; }
          if ((mm = it.match(/^(\w+)\s*\(([^)]*)\)$/))) { e.attrs.push(mm[1]); e.composite[mm[1]] = mm[2].split(/[\s,]+/).filter(Boolean); if (key) (weak ? e.partial : e.key).push.apply(weak ? e.partial : e.key, e.composite[mm[1]]); return; }
          if (!/^\w+$/.test(it)) throw new Error('Cannot read the attribute “' + it + '”.');
          if (key) (weak ? e.partial : e.key).push(it); else e.attrs.push(it);
        });
        spec.entities.push(e); return;
      }
      if ((m = line.match(/^rel\s+(\w+)\s*:\s*([^;]*?)\s*(?:;\s*(.*))?$/i))) {
        var body = m[2], attrs = (m[3] || '').split(/[\s,]+/).filter(Boolean), c;
        if ((c = body.match(/^(\w+)(!?)\s+(1:1|1:N|N:1|M:N|1:M|M:1|N:M)\s+(\w+)(!?)$/i))) { spec.rels.push({ name: m[1], a: c[1], b: c[4], card: c[3].toUpperCase(), totalA: !!c[2], totalB: !!c[5], attrs: attrs }); return; }
        var list = body.split(/[\s,]+/).filter(Boolean).map(function (s) { return s.replace(/!$/, ''); });
        if (list.length >= 3) { spec.rels.push({ name: m[1], ents: list, attrs: attrs }); return; }
        throw new Error('Write a relationship as: rel Name: A 1:N B; attributes');
      }
      throw new Error('Each line must start with entity, weak or rel: “' + line + '”.');
    });
    return spec;
  };
  /* Smallest and largest number of relationship pairs between m entities of A and n entities of B. */
  E.erPairs = function (m, n, card, totalA, totalB) {
    m = +m; n = +n; if (!(m >= 0 && n >= 0 && m % 1 === 0 && n % 1 === 0)) throw new Error('Entity counts must be whole numbers.');
    card = String(card).toUpperCase(); if (card === '1:M') card = '1:N'; if (card === 'M:1') card = 'N:1';
    var max, min, ok = true, why = '';
    if (card === '1:1') {
      max = Math.min(m, n);
      if (totalA && totalB) { ok = m === n; min = m; why = 'Every A and every B is paired exactly once, so m must equal n.'; }
      else if (totalA) { ok = m <= n; min = m; why = 'Every A needs its own B.'; }
      else if (totalB) { ok = n <= m; min = n; why = 'Every B needs its own A.'; }
      else min = 0;
    } else if (card === '1:N') {
      max = n; min = totalB ? n : totalA ? m : 0; if (totalA) { ok = n >= m; why = 'Each A needs at least one B of its own.'; }
    } else if (card === 'N:1') {
      max = m; min = totalA ? m : totalB ? n : 0; if (totalB) { ok = m >= n; why = 'Each B needs at least one A of its own.'; }
    } else if (card === 'M:N') {
      max = m * n; min = totalA && totalB ? Math.max(m, n) : totalA ? m : totalB ? n : 0;
      if (totalA && !n || totalB && !m) { ok = false; why = 'Total participation needs at least one partner.'; }
    } else throw new Error('Cardinality must be 1:1, 1:N, N:1 or M:N.');
    return { max: max, min: ok ? min : null, feasible: ok, reason: ok ? '' : why };
  };
  /* Mapping a specialisation of one superclass into k subclasses (Elmasri and Navathe options 8A–8D). */
  E.specMap = function (k, total, disjoint, method) {
    k = +k; if (!(k >= 1 && k % 1 === 0)) throw new Error('Number of subclasses must be 1 or more.');
    var M = { 'super+sub': [k + 1, true, 'One table for the superclass and one for each subclass; each subclass table holds the superclass key. Works for every case.'],
      'sub-only': [k, total, total ? (disjoint ? 'One table per subclass, each repeating the superclass attributes.' : 'One table per subclass; an entity in two subclasses has its superclass data stored twice (redundancy).') : 'Not allowed: a superclass entity that is in no subclass would have no table to live in (the specialisation is partial).'],
      'single-type': [1, disjoint, disjoint ? 'One table with all attributes and one type column; columns of other subclasses stay NULL.' : 'Not allowed: one type column cannot say that an entity is in two subclasses (overlapping).'],
      'single-flags': [1, true, 'One table with all attributes and one yes/no flag column per subclass; works for overlapping too, with many NULLs.'] };
    var r = M[method]; if (!r) throw new Error('Method must be super+sub, sub-only, single-type or single-flags.');
    return { tables: r[0], valid: r[1], note: r[2], flags: method === 'single-flags' ? k : 0 };
  };
  /* Which SQL sub-language a statement belongs to. */
  E.sqlKind = function (stmt) {
    var s = String(stmt).trim().replace(/^\(+/, '').toUpperCase(), w = (s.match(/^[A-Z]+/) || [''])[0], w2 = (s.match(/^[A-Z]+\s+([A-Z]+)/) || [])[1];
    if (!w) throw new Error('Type an SQL statement.');
    var map = { CREATE: 'DDL', ALTER: 'DDL', DROP: 'DDL', TRUNCATE: 'DDL', RENAME: 'DDL', COMMENT: 'DDL', SELECT: 'DQL', INSERT: 'DML', UPDATE: 'DML', DELETE: 'DML', MERGE: 'DML', GRANT: 'DCL', REVOKE: 'DCL', COMMIT: 'TCL', ROLLBACK: 'TCL', SAVEPOINT: 'TCL' };
    var kind = map[w];
    if (!kind && (w === 'START' || w === 'BEGIN')) kind = 'TCL';
    if (!kind && w === 'SET' && w2 === 'TRANSACTION') kind = 'TCL';
    if (!kind) throw new Error('“' + w + '” is not a statement keyword this tool knows.');
    var full = { DDL: 'Data definition language: defines or changes structure', DML: 'Data manipulation language: changes the rows', DQL: 'Data query language: reads rows (many books call SELECT DML)', DCL: 'Data control language: gives or takes back permissions', TCL: 'Transaction control language: ends or marks a transaction' }[kind];
    return { kind: kind, keyword: w, alsoDML: kind === 'DQL', autoCommit: kind === 'DDL', meaning: full };
  };
  /* Space wasted when the same records are kept in several files, and how many copies go stale after an update. */
  E.fileRedundancy = function (records, bytes, copies, updated) {
    records = +records; bytes = +bytes; copies = +copies; if (!(records >= 0 && bytes > 0 && copies >= 1)) throw new Error('Give records ≥ 0, bytes > 0 and copies ≥ 1.');
    var needed = records * bytes, stored = needed * copies;
    var r = { needed: needed, stored: stored, wasted: stored - needed, wastePct: Math.round((copies - 1) / copies * 10000) / 100 };
    if (updated != null && updated !== '') { updated = +updated; if (!(updated >= 0 && updated <= copies)) throw new Error('Updated copies must be between 0 and the number of copies.'); r.staleCopies = copies - updated; r.inconsistent = updated > 0 && updated < copies; }
    return r;
  };

  /* =============== Relational model: keys, constraints, relational algebra (DB.3) =============== */
  /* Count super keys of a relation on attributes R (a string of capital letters) from its candidate keys
     (array or comma list) or from functional dependencies (text with ->). */
  E.superKeys = function (R, keysOrFds) {
    R = String(R).replace(/[\s,{}()]/g, '');
    if (!/^[A-Z]+$/.test(R)) throw new Error('Write the attributes as capital letters, e.g. ABCD.');
    if (R.length > 16) throw new Error('At most 16 attributes.');
    var keys, viaFd = typeof keysOrFds === 'string' && /->|→/.test(keysOrFds);
    if (viaFd) keys = E.candidateKeys(R, E.parseFDs(keysOrFds)).keys;
    else keys = (Array.isArray(keysOrFds) ? keysOrFds : String(keysOrFds).split(/[\s,;]+/)).map(function (k) { return String(k).replace(/[\s{}()]/g, ''); }).filter(Boolean);
    if (!keys.length) throw new Error('Give at least one candidate key.');
    keys.forEach(function (k) { k.split('').forEach(function (c) { if (R.indexOf(c) < 0) throw new Error('Key ' + k + ' uses ' + c + ', which is not in R.'); }); });
    var n = R.length, masks = keys.map(function (k) { return k.split('').reduce(function (m, c) { return m | (1 << R.indexOf(c)); }, 0); }), count = 0, list = [];
    for (var s = 1; s < (1 << n); s++) if (masks.some(function (m) { return (s & m) === m; })) { count++; if (n <= 5) list.push(R.split('').filter(function (c, i) { return s & (1 << i); }).join('')); }
    list.sort(function (a, b) { return a.length - b.length || (a < b ? -1 : 1); });
    var minimal = keys.filter(function (k, i) { return !masks.some(function (m, j) { return j !== i && (masks[i] & m) === m && m !== masks[i]; }); });
    return { count: count, total: Math.pow(2, n) - 1, keys: keys, minimal: minimal, list: n <= 5 ? list : null };
  };

  /* Relations as text: a header line Name(a, b, c), then one row per line (values separated by commas);
     a blank line separates relations. NULL (or a dash) is a null. */
  E.parseRelations = function (text) {
    var db = {}, order = [];
    String(text).replace(/\r/g, '').split(/\n\s*\n/).forEach(function (block) {
      var lines = block.split('\n').map(function (l) { return l.trim(); }).filter(function (l) { return l && l.charAt(0) !== '#'; });
      if (!lines.length) return;
      var h = lines[0].match(/^(\w+)\s*\(([^)]*)\)\s*$/); if (!h) throw new Error('A relation starts with a header like Student(roll, name): “' + lines[0] + '”.');
      var attrs = h[2].split(',').map(function (a) { return a.trim(); }).filter(Boolean);
      if (!attrs.length) throw new Error(h[1] + ' needs at least one attribute.');
      attrs.forEach(function (a, i) { if (!/^\w+$/.test(a)) throw new Error('Bad attribute name “' + a + '”.'); if (attrs.indexOf(a) !== i) throw new Error(h[1] + ' repeats the attribute ' + a + '.'); });
      var rows = lines.slice(1).map(function (l) {
        var vals = l.split(',').map(function (x) { x = x.trim().replace(/^['"]|['"]$/g, ''); return /^(NULL|-)$/i.test(x) ? null : (x !== '' && !isNaN(+x) ? +x : x); });
        if (vals.length !== attrs.length) throw new Error('Row “' + l + '” of ' + h[1] + ' has ' + vals.length + ' values, not ' + attrs.length + '.');
        return vals;
      });
      if (db[h[1]]) throw new Error('Relation ' + h[1] + ' is given twice.');
      db[h[1]] = { attrs: attrs.map(function (a) { return { name: a, rel: h[1] }; }), rows: rows }; order.push(h[1]);
    });
    if (!order.length) throw new Error('Give at least one relation.');
    return { db: db, order: order };
  };
  function raDedup(rows) { var seen = {}, out = []; rows.forEach(function (r) { var k = JSON.stringify(r); if (!seen[k]) { seen[k] = 1; out.push(r); } }); return out; }
  function raFind(attrs, ref) {
    var p = ref.split('.'), hits = attrs.map(function (a, i) { return i; }).filter(function (i) { return p.length === 2 ? attrs[i].rel === p[0] && attrs[i].name === p[1] : attrs[i].name === ref; });
    if (!hits.length) throw new Error('No attribute ' + ref + ' here (have: ' + attrs.map(function (a) { return a.rel ? a.rel + '.' + a.name : a.name; }).join(', ') + ').');
    if (hits.length > 1) throw new Error('Attribute ' + ref + ' is ambiguous; write Relation.' + ref + '.');
    return hits[0];
  }
  function raTok(s) {
    var toks = [], re = /\s*(σ|π|ρ|∪|∩|−|×|⋈|⟕|⟖|⟗|÷|∧|∨|¬|<=|>=|<>|!=|≠|≤|≥|=|<|>|\(|\)|\[|\]|,|->|'[^']*'|"[^"]*"|-?\d+(?:\.\d+)?|[A-Za-z_]\w*(?:\.\w+)?|-)/y, m, i = 0;
    s = String(s).replace(/\s+$/, '');
    while (i < s.length) { re.lastIndex = i; m = re.exec(s); if (!m) throw new Error('Cannot read the query near “' + s.slice(i, i + 12) + '”.'); toks.push(m[1]); i = re.lastIndex; }
    return toks;
  }
  var RA_WORD = { select: 'σ', sigma: 'σ', project: 'π', pi: 'π', rename: 'ρ', rho: 'ρ', union: '∪', intersect: '∩', minus: '−', '-': '−', cross: '×', times: '×', join: '⋈', natjoin: '⋈', ljoin: '⟕', rjoin: '⟖', fjoin: '⟗', divide: '÷', and: '∧', or: '∨', not: '¬', '≠': '!=', '<>': '!=', '≤': '<=', '≥': '>=' };
  /* Evaluate a relational-algebra query on relations given as text (see E.parseRelations). Set semantics. */
  E.relAlg = function (query, dbText) {
    var P = typeof dbText === 'string' ? E.parseRelations(dbText) : dbText, db = P.db, steps = [];
    var raw = raTok(query), toks = raw.map(function (t, i) { var w = RA_WORD[t.toLowerCase()]; if (!w) return t;
      if (w === 'σ' || w === 'π' || w === 'ρ') return raw[i + 1] === '[' ? w : t;
      return /^[A-Z]/.test(t) && /\w/.test(t) ? t : w; }), pos = 0;
    function peek() { return toks[pos]; } function next() { return toks[pos++]; }
    function want(t) { if (toks[pos] !== t) throw new Error('Expected “' + t + '” but found “' + (toks[pos] || 'end of query') + '”.'); pos++; }
    function bracketTokens() { want('['); var depth = 1, out = []; while (pos < toks.length) { var t = next(); if (t === '[') depth++; if (t === ']' && !--depth) return out; out.push(t); } throw new Error('A [ is not closed.'); }
    function lit(t) { if (/^['"]/.test(t)) return t.slice(1, -1); if (/^-?\d/.test(t)) return +t; return undefined; }
    function compileCond(ct, attrs) {
      var p = 0;
      function or() { var a = and(); while (ct[p] === '∨') { p++; var b = and(), x = a; a = (function (x, b) { return function (r) { return x(r) || b(r); }; })(x, b); } return a; }
      function and() { var a = not(); while (ct[p] === '∧') { p++; var b = not(), x = a; a = (function (x, b) { return function (r) { return x(r) && b(r); }; })(x, b); } return a; }
      function not() { if (ct[p] === '¬') { p++; var a = not(); return function (r) { return !a(r); }; } if (ct[p] === '(') { p++; var e = or(); if (ct[p++] !== ')') throw new Error('A ( in the condition is not closed.'); return e; } return cmp(); }
      function operand() { var t = ct[p++]; if (t === undefined) throw new Error('The condition ends too early.'); var l = lit(t); if (l !== undefined) return function () { return l; }; var i = raFind(attrs, t); return function (r) { return r[i]; }; }
      function cmp() { var a = operand(), op = RA_WORD[ct[p]] || ct[p]; if (['=', '!=', '<', '>', '<=', '>='].indexOf(op) < 0) throw new Error('Expected a comparison (=, !=, <, >, <=, >=) in the condition.'); p++; var b = operand();
        return function (r) { var x = a(r), y = b(r); if (x === null || y === null) return false; switch (op) { case '=': return x == y; case '!=': return x != y; case '<': return x < y; case '>': return x > y; case '<=': return x <= y; default: return x >= y; } }; }
      var f = or(); if (p < ct.length) throw new Error('Cannot read the condition near “' + ct[p] + '”.'); return f;
    }
    function show(R) { return R.attrs.map(function (a) { return a.name; }).join(', '); }
    function term() {
      var t = peek();
      if (t === '(') { next(); var e = expr(); want(')'); return e; }
      if (t === 'σ') { next(); var ct = bracketTokens(); want('('); var R = expr(); want(')'); var f = compileCond(ct, R.attrs); var rows = R.rows.filter(f); steps.push('σ[' + ct.join(' ') + '] keeps ' + rows.length + ' of ' + R.rows.length + ' rows'); return { attrs: R.attrs, rows: rows }; }
      if (t === 'π') { next(); var lt = bracketTokens().filter(function (x) { return x !== ','; }); want('('); var R2 = expr(); want(')'); var idx = lt.map(function (a) { return raFind(R2.attrs, a); });
        var rows2 = raDedup(R2.rows.map(function (r) { return idx.map(function (i) { return r[i]; }); })); steps.push('π[' + lt.join(', ') + ']: ' + R2.rows.length + ' rows → ' + rows2.length + ' after removing duplicates'); return { attrs: idx.map(function (i) { return R2.attrs[i]; }), rows: rows2 }; }
      if (t === 'ρ') { next(); var nt = bracketTokens(); want('('); var R3 = expr(); want(')'); var name = nt[0], attrs = R3.attrs.map(function (a) { return { name: a.name, rel: name }; });
        if (nt[1] === '(') { var names = nt.slice(2, -1).filter(function (x) { return x !== ','; }); if (names.length !== attrs.length) throw new Error('ρ gives ' + names.length + ' names for ' + attrs.length + ' attributes.'); attrs = names.map(function (n) { return { name: n, rel: name }; }); }
        else if (nt[1] === '->') { attrs = R3.attrs.map(function (a) { return { name: a.name, rel: a.rel }; }); for (var k = 0; k < nt.length; k += 4) { var i = raFind(attrs, nt[k]); attrs[i] = { name: nt[k + 2], rel: attrs[i].rel }; } }
        steps.push('ρ renames to ' + nt.join('')); return { attrs: attrs, rows: R3.rows }; }
      if (/^[A-Za-z_]\w*$/.test(t)) { next(); if (!db[t]) throw new Error('No relation called ' + t + '.'); return { attrs: db[t].attrs.slice(), rows: db[t].rows.slice() }; }
      throw new Error('Unexpected “' + (t || 'end of query') + '”.');
    }
    function compatible(A, B, op) { if (A.attrs.length !== B.attrs.length) throw new Error(op + ' needs union-compatible relations: ' + A.attrs.length + ' and ' + B.attrs.length + ' columns.'); }
    function binary(op, A, B, ct) {
      var key = function (r) { return JSON.stringify(r); }, inB = {}, rows, attrs;
      if (op === '∪' || op === '∩' || op === '−') {
        compatible(A, B, op); B.rows.forEach(function (r) { inB[key(r)] = 1; });
        rows = op === '∪' ? raDedup(A.rows.concat(B.rows)) : raDedup(A.rows.filter(function (r) { return op === '∩' ? inB[key(r)] : !inB[key(r)]; }));
        steps.push(op + ': ' + A.rows.length + ' and ' + B.rows.length + ' rows → ' + rows.length); return { attrs: A.attrs, rows: rows };
      }
      if (op === '×' || (op === '⋈' && ct)) {
        attrs = A.attrs.concat(B.attrs); rows = [];
        A.rows.forEach(function (a) { B.rows.forEach(function (b) { rows.push(a.concat(b)); }); });
        if (op === '×') { steps.push('×: ' + A.rows.length + ' × ' + B.rows.length + ' = ' + rows.length + ' rows, ' + attrs.length + ' columns'); return { attrs: attrs, rows: rows }; }
        var f = compileCond(ct, attrs), kept = raDedup(rows.filter(f)); steps.push('⋈[' + ct.join(' ') + ']: ' + rows.length + ' combinations → ' + kept.length + ' rows'); return { attrs: attrs, rows: kept };
      }
      if (op === '⋈' || op === '⟕' || op === '⟖' || op === '⟗') {
        var common = A.attrs.map(function (a) { return a.name; }).filter(function (n) { return B.attrs.some(function (b) { return b.name === n; }); });
        var ia = common.map(function (n) { return A.attrs.map(function (a) { return a.name; }).indexOf(n); }), ib = common.map(function (n) { return B.attrs.map(function (b) { return b.name; }).indexOf(n); });
        var rest = B.attrs.map(function (b, i) { return i; }).filter(function (i) { return ib.indexOf(i) < 0; });
        attrs = A.attrs.concat(rest.map(function (i) { return B.attrs[i]; })); rows = [];
        var usedB = {};
        A.rows.forEach(function (a) { var hit = false; B.rows.forEach(function (b, j) { if (ia.every(function (x, k) { return a[x] !== null && a[x] == b[ib[k]]; })) { hit = true; usedB[j] = 1; rows.push(a.concat(rest.map(function (i) { return b[i]; }))); } });
          if (!hit && (op === '⟕' || op === '⟗')) rows.push(a.concat(rest.map(function () { return null; }))); });
        if (op === '⟖' || op === '⟗') B.rows.forEach(function (b, j) { if (usedB[j]) return; var r = A.attrs.map(function (x, i) { var k = ia.indexOf(i); return k >= 0 ? b[ib[k]] : null; }); rows.push(r.concat(rest.map(function (i) { return b[i]; }))); });
        rows = raDedup(rows);
        steps.push((op === '⋈' ? 'natural join' : op === '⟕' ? 'left outer join' : op === '⟖' ? 'right outer join' : 'full outer join') + (common.length ? ' on ' + common.join(', ') : ' (no common attribute, so it is a cartesian product)') + ': ' + rows.length + ' rows');
        return { attrs: attrs, rows: rows };
      }
      if (op === '÷') {
        var bn = B.attrs.map(function (b) { return b.name; }), ix = bn.map(function (n) { return raFind(A.attrs, n); }), keep = A.attrs.map(function (a, i) { return i; }).filter(function (i) { return ix.indexOf(i) < 0; });
        if (!keep.length) throw new Error('÷ needs the dividend to have attributes the divisor does not.');
        var have = {}; A.rows.forEach(function (r) { have[JSON.stringify(keep.map(function (i) { return r[i]; })) + '|' + JSON.stringify(ix.map(function (i) { return r[i]; }))] = 1; });
        var cands = raDedup(A.rows.map(function (r) { return keep.map(function (i) { return r[i]; }); })), bRows = raDedup(B.rows);
        rows = cands.filter(function (c) { return bRows.every(function (b) { return have[JSON.stringify(c) + '|' + JSON.stringify(b)]; }); });
        steps.push('÷: ' + rows.length + ' of ' + cands.length + ' candidate rows pair with all ' + bRows.length + ' divisor rows'); return { attrs: keep.map(function (i) { return A.attrs[i]; }), rows: rows };
      }
      throw new Error('Unknown operator ' + op + '.');
    }
    function expr() {
      var A = term();
      while (['∪', '∩', '−', '×', '⋈', '⟕', '⟖', '⟗', '÷'].indexOf(peek()) >= 0) { var op = next(), ct = null; if (op === '⋈' && peek() === '[') ct = bracketTokens(); A = binary(op, A, term(), ct); }
      return A;
    }
    var R = expr(); if (pos < toks.length) throw new Error('Unexpected “' + toks[pos] + '” after the end of the query.');
    var names = R.attrs.map(function (a) { return a.name; }), dup = names.filter(function (n, i) { return names.indexOf(n) !== i; });
    return { attrs: R.attrs.map(function (a) { return dup.indexOf(a.name) >= 0 && a.rel ? a.rel + '.' + a.name : a.name; }), rows: R.rows, degree: R.attrs.length, cardinality: R.rows.length, steps: steps,
      text: R.rows.map(function (r) { return r.map(function (x) { return x === null ? 'NULL' : x; }).join(', '); }) };
  };

  /* Degree and the smallest and largest cardinality of a relational-algebra result.
     r, s = rows of R and S; m, n = columns of R and S; c = common attributes (natural join). */
  E.raBounds = function (op, r, s, m, n, c) {
    r = +r; s = +(s || 0); m = +(m || 0); n = +(n || 0); c = +(c || 0);
    if (!(r >= 0 && s >= 0)) throw new Error('Row counts must be 0 or more.');
    var B = {
      select: [m, 0, r, 'σ keeps the columns and any number of rows from none to all'],
      project: [null, r ? 1 : 0, r, 'π removes duplicate rows, so at least 1 (if R is not empty) and at most r; exactly r if the list contains a key'],
      'project-key': [null, r, r, 'projecting on a list that contains a key keeps every row'],
      cross: [m + n, r * s, r * s, '× pairs every row of R with every row of S'],
      union: [m, Math.max(r, s), r + s, '∪ needs union-compatible relations; overlap removes duplicates'],
      intersect: [m, 0, Math.min(r, s), '∩ keeps rows in both'],
      minus: [m, Math.max(0, r - s), r, 'R − S removes at most s rows of R'],
      join: [m + n - c, 0, r * s, 'natural join: from no matches to every pair matching'],
      'join-key': [m + n - c, 0, r, 'common attributes form a key of S: each R row matches at most one S row'],
      'join-fk': [m + n - c, r, r, 'common attributes are S’s key and a NOT NULL foreign key in R: each R row matches exactly one S row'],
      ljoin: [m + n - c, r, Math.max(r, r * s), 'left outer join keeps every R row at least once'],
      fjoin: [m + n - c, Math.max(r, s), Math.max(r * s, r + s), 'full outer join keeps every row of both sides at least once'],
      divide: [m - n, 0, s ? Math.floor(r / s) : r, 'R ÷ S: each answer row needs s rows of R']
    }[op];
    if (!B) throw new Error('Unknown operation ' + op + '.');
    if ((op === 'union' || op === 'intersect' || op === 'minus') && m !== n) throw new Error(op + ' needs the same number of columns on both sides.');
    return { degree: B[0], min: B[1], max: B[2], note: B[3] };
  };

  /* Delete rows from a self-referencing table rows = [[key, ref], …] (ref is a foreign key to key, or null)
     with ON DELETE CASCADE, SET NULL or RESTRICT. */
  E.cascadeDelete = function (rows, del, action) {
    action = String(action || 'cascade').toLowerCase().replace(/\s|_/g, '');
    var keys = rows.map(function (r) { return r[0]; }), dels = [].concat(del), gone = {}, order = [], q = dels.slice(), setNull = [];
    dels.forEach(function (d) { if (keys.indexOf(d) < 0) throw new Error('No row with key ' + d + '.'); });
    if (action === 'restrict' || action === 'noaction') {
      var blockers = rows.filter(function (r) { return dels.indexOf(r[1]) >= 0 && dels.indexOf(r[0]) < 0; }).map(function (r) { return r[0]; });
      if (blockers.length) return { allowed: false, blockedBy: blockers, deleted: [], remaining: rows.map(function (r) { return r.slice(); }) };
      return { allowed: true, blockedBy: [], deleted: dels, remaining: rows.filter(function (r) { return dels.indexOf(r[0]) < 0; }) };
    }
    if (action === 'setnull') {
      var rem = rows.filter(function (r) { return dels.indexOf(r[0]) < 0; }).map(function (r) { if (dels.indexOf(r[1]) >= 0) { setNull.push(r[0]); return [r[0], null]; } return r.slice(); });
      return { allowed: true, deleted: dels, setNull: setNull, remaining: rem };
    }
    if (action !== 'cascade') throw new Error('Action must be cascade, set null or restrict.');
    while (q.length) { var k = q.shift(); if (gone[k]) continue; gone[k] = 1; order.push(k); rows.forEach(function (r) { if (r[1] === k && !gone[r[0]]) q.push(r[0]); }); }
    return { allowed: true, deleted: order, count: order.length, remaining: rows.filter(function (r) { return !gone[r[0]]; }) };
  };

  /* Does an instance allow these attributes to be a key? An instance can disprove a key, never prove one. */
  E.keyHolds = function (relText, attrs) {
    var P = E.parseRelations(relText), R = P.db[P.order[0]], names = R.attrs.map(function (a) { return a.name; });
    var list = (Array.isArray(attrs) ? attrs : String(attrs).split(/[\s,]+/)).filter(Boolean), idx = list.map(function (a) { var i = names.indexOf(a); if (i < 0) throw new Error('No attribute ' + a + '.'); return i; });
    var seen = {}, clashes = [], nulls = [];
    R.rows.forEach(function (r, j) { var v = idx.map(function (i) { return r[i]; }); if (v.some(function (x) { return x === null; })) { nulls.push(j + 1); return; } var k = JSON.stringify(v); if (seen[k] !== undefined) clashes.push([seen[k] + 1, j + 1]); else seen[k] = j; });
    return { possible: !clashes.length, clashes: clashes, nullRows: nulls, primaryOk: !clashes.length && !nulls.length };
  };

  /* =============== Small SQL engine (DB.4) ===============
     E.sql(script, dbText?) runs SQL statements on an in-memory database and returns every statement's result.
     Supports CREATE/DROP/ALTER/TRUNCATE TABLE with NOT NULL, UNIQUE, PRIMARY KEY, DEFAULT, CHECK and FOREIGN KEY
     (ON DELETE CASCADE / SET NULL / RESTRICT), INSERT (VALUES or SELECT), UPDATE, DELETE, CREATE/DROP VIEW,
     SELECT with DISTINCT, joins (inner, left, right, full, cross, natural, USING, self), WHERE with three-valued
     logic, LIKE, BETWEEN, IN, EXISTS, ANY/ALL, scalar and correlated subqueries, CASE, GROUP BY, HAVING,
     aggregates (COUNT, SUM, AVG, MIN, MAX, with DISTINCT), ORDER BY (NULLs first ascending, as in MySQL), LIMIT,
     UNION [ALL], INTERSECT, EXCEPT/MINUS, and START TRANSACTION, SAVEPOINT, ROLLBACK [TO], COMMIT (DDL commits).
     A failing statement changes nothing, is reported with its error, and later statements still run. */
  var SQL_KW = ('select from where group by having order asc desc distinct all as on join inner left right full outer cross natural using ' +
    'and or not null is in between like exists any some case when then else end union intersect except minus limit offset insert into values ' +
    'update set delete create table drop alter add column truncate view primary key foreign references unique check default ' +
    'cascade restrict no action true false start transaction begin commit rollback savepoint to work constraint grant revoke index if').split(' ');
  function sqlTok(src) {
    var out = [], i = 0, s = String(src), m;
    var re = /\s+|--[^\n]*|\/\*[\s\S]*?\*\/|('(?:[^']|'')*')|(`[^`]+`|"[^"]+")|(\d+(?:\.\d+)?|\.\d+)|([A-Za-z_][A-Za-z0-9_$]*)|(<=|>=|<>|!=|\|\||[=<>+\-*\/%(),.;])/y;
    while (i < s.length) {
      re.lastIndex = i; m = re.exec(s);
      if (!m) throw new Error('Cannot read the SQL near “' + s.slice(i, i + 15) + '”.');
      if (m[1] !== undefined) out.push({ k: 'str', v: m[1].slice(1, -1).replace(/''/g, "'"), p: i, e: re.lastIndex });
      else if (m[2] !== undefined) out.push({ k: 'id', v: m[2].slice(1, -1), p: i, e: re.lastIndex, q: 1 });
      else if (m[3] !== undefined) out.push({ k: 'num', v: +m[3], p: i, e: re.lastIndex });
      else if (m[4] !== undefined) { var lw = m[4].toLowerCase(); out.push(SQL_KW.indexOf(lw) >= 0 ? { k: 'kw', v: lw, p: i, e: re.lastIndex, raw: m[4] } : { k: 'id', v: m[4], p: i, e: re.lastIndex }); }
      else if (m[5] !== undefined) out.push({ k: 'op', v: m[5] === '!=' ? '<>' : m[5], p: i, e: re.lastIndex });
      i = re.lastIndex;
    }
    out.push({ k: 'eof', v: '', p: s.length, e: s.length });
    return out;
  }
  var SQL_AGG = { count: 1, sum: 1, avg: 1, min: 1, max: 1 };
  function sqlParser(src) {
    var T = sqlTok(src), pos = 0;
    function pk(o) { return T[pos + (o || 0)]; }
    function isKw(w, o) { var t = pk(o); return t.k === 'kw' && t.v === w; }
    function isOp(v, o) { var t = pk(o); return t.k === 'op' && t.v === v; }
    function eatKw(w) { if (isKw(w)) { pos++; return true; } return false; }
    function eatOp(v) { if (isOp(v)) { pos++; return true; } return false; }
    function near() { var t = pk(); return t.k === 'eof' ? 'the end' : '“' + src.slice(t.p, t.p + 20) + '”'; }
    function needKw(w) { if (!eatKw(w)) throw new Error('Expected ' + w.toUpperCase() + ' near ' + near() + '.'); }
    function needOp(v) { if (!eatOp(v)) throw new Error('Expected “' + v + '” near ' + near() + '.'); }
    function ident(what) {
      var t = pk();
      if (t.k === 'id') { pos++; return t.v; }
      throw new Error('Expected ' + (what || 'a name') + ' near ' + near() + '.');
    }
    /* ---- expressions ---- */
    function expr() { return orE(); }
    function orE() { var a = andE(); while (eatKw('or')) a = { t: 'or', a: a, b: andE() }; return a; }
    function andE() { var a = notE(); while (eatKw('and')) a = { t: 'and', a: a, b: notE() }; return a; }
    function notE() { if (eatKw('not')) return { t: 'not', a: notE() }; return cmpE(); }
    function cmpE() {
      var start = pk().p;
      if (isKw('exists')) { pos++; needOp('('); var q = query(); needOp(')'); return { t: 'exists', q: q }; }
      var a = addE(), neg;
      for (;;) {
        var t = pk();
        if (t.k === 'op' && /^(=|<>|<|>|<=|>=)$/.test(t.v)) {
          pos++;
          if (isKw('any') || isKw('some') || isKw('all')) { var qa = pk().v === 'all' ? 'all' : 'any'; pos++; needOp('('); var sq = query(); needOp(')'); a = { t: 'quant', op: t.v, q: qa, a: a, s: sq }; continue; }
          a = { t: 'cmp', op: t.v, a: a, b: addE() }; continue;
        }
        if (isKw('is')) { pos++; neg = eatKw('not'); if (eatKw('null')) { a = { t: 'isnull', a: a, neg: neg }; continue; }
          if (eatKw('true')) { a = { t: 'istruth', a: a, v: true, neg: neg }; continue; } if (eatKw('false')) { a = { t: 'istruth', a: a, v: false, neg: neg }; continue; }
          throw new Error('Expected NULL after IS near ' + near() + '.'); }
        neg = false;
        if (isKw('not') && (isKw('in', 1) || isKw('between', 1) || isKw('like', 1))) { pos++; neg = true; }
        if (eatKw('between')) { var lo = addE(); needKw('and'); a = { t: 'between', a: a, lo: lo, hi: addE(), neg: neg }; continue; }
        if (eatKw('like')) { a = { t: 'like', a: a, b: addE(), neg: neg }; continue; }
        if (eatKw('in')) {
          needOp('(');
          if (isKw('select')) { var iq = query(); needOp(')'); a = { t: 'insub', a: a, q: iq, neg: neg }; continue; }
          var list = [expr()]; while (eatOp(',')) list.push(expr()); needOp(')');
          a = { t: 'inlist', a: a, list: list, neg: neg }; continue;
        }
        if (neg) throw new Error('Expected IN, BETWEEN or LIKE after NOT near ' + near() + '.');
        return a;
      }
    }
    function addE() { var a = mulE(); for (;;) { if (isOp('+') || isOp('-') || isOp('||')) { var o = pk().v; pos++; a = { t: 'bin', op: o, a: a, b: mulE() }; } else return a; } }
    function mulE() { var a = unE(); for (;;) { if (isOp('*') || isOp('/') || isOp('%')) { var o = pk().v; pos++; a = { t: 'bin', op: o, a: a, b: unE() }; } else return a; } }
    function unE() { if (eatOp('-')) return { t: 'neg', a: unE() }; if (eatOp('+')) return unE(); return prim(); }
    function prim() {
      var t = pk(), start = t.p;
      if (t.k === 'num') { pos++; return { t: 'lit', v: t.v }; }
      if (t.k === 'str') { pos++; return { t: 'lit', v: t.v }; }
      if (eatKw('null')) return { t: 'lit', v: null };
      if (eatKw('true')) return { t: 'lit', v: true };
      if (eatKw('false')) return { t: 'lit', v: false };
      if (eatKw('case')) {
        var base = null, whens = [], els = null;
        if (!isKw('when')) base = expr();
        while (eatKw('when')) { var c = expr(); needKw('then'); whens.push([c, expr()]); }
        if (!whens.length) throw new Error('CASE needs at least one WHEN.');
        if (eatKw('else')) els = expr(); needKw('end');
        return { t: 'case', base: base, whens: whens, els: els };
      }
      if (eatOp('(')) {
        if (isKw('select')) { var q = query(); needOp(')'); return { t: 'scalar', q: q }; }
        var e = expr(); needOp(')'); return e;
      }
      if (t.k === 'id' || (t.k === 'kw' && (t.v === 'left' || t.v === 'right') && isOp('(', 1))) {
        pos++; var name = t.v;
        if (eatOp('(')) {
          var fn = name.toLowerCase(), args = [], dist = false, star = false;
          if (SQL_AGG[fn]) {
            if (fn === 'count' && eatOp('*')) star = true;
            else { dist = eatKw('distinct'); if (!dist) eatKw('all'); args.push(expr()); }
            needOp(')'); return { t: 'agg', fn: fn, star: star, dist: dist, a: args[0], src: src.slice(start, T[pos - 1].e) };
          }
          if (!isOp(')')) { args.push(expr()); while (eatOp(',')) args.push(expr()); }
          needOp(')'); return { t: 'fn', fn: fn, args: args };
        }
        if (eatOp('.')) { if (eatOp('*')) return { t: 'star', tb: name }; var c2 = ident('a column name'); return { t: 'col', tb: name, c: c2 }; }
        return { t: 'col', tb: null, c: name };
      }
      throw new Error('Expected a value or column near ' + near() + '.');
    }
    /* ---- queries ---- */
    function query() {
      var q = selectCore();
      while (isKw('union') || isKw('intersect') || isKw('except') || isKw('minus')) {
        var op = pk().v; pos++; if (op === 'minus') op = 'except';
        var all = eatKw('all'); if (!all) eatKw('distinct');
        q = { t: 'setop', op: op, all: all, a: q, b: selectCore() };
      }
      if (isKw('order')) { pos++; needKw('by'); q.order = orderList(); }
      if (eatKw('limit')) { q.limit = num(); if (eatOp(',')) { q.offset = q.limit; q.limit = num(); } else if (eatKw('offset')) q.offset = num(); }
      return q;
    }
    function num() { var t = pk(); if (t.k !== 'num') throw new Error('Expected a number near ' + near() + '.'); pos++; return t.v; }
    function orderList() {
      var l = [];
      do { var e = expr(), desc = false; if (eatKw('desc')) desc = true; else eatKw('asc'); l.push({ e: e, desc: desc }); } while (eatOp(','));
      return l;
    }
    function selectCore() {
      if (eatOp('(')) { var inner = query(); needOp(')'); return inner; }
      needKw('select');
      var q = { t: 'select', distinct: false, items: [], from: null, where: null, group: null, having: null };
      if (eatKw('distinct')) q.distinct = true; else eatKw('all');
      do {
        var st = pk().p;
        if (eatOp('*')) { q.items.push({ star: true }); continue; }
        var e = expr(), alias = null, en = T[pos - 1].e;
        if (eatKw('as')) alias = ident('an alias'); else if (pk().k === 'id') alias = ident();
        q.items.push({ e: e, alias: alias, src: src.slice(st, en).replace(/\s+/g, ' ') });
      } while (eatOp(','));
      if (eatKw('from')) q.from = fromList();
      if (eatKw('where')) q.where = expr();
      if (isKw('group')) { pos++; needKw('by'); q.group = [expr()]; while (eatOp(',')) q.group.push(expr()); }
      if (eatKw('having')) q.having = expr();
      return q;
    }
    function tableRef() {
      if (eatOp('(')) { var sq = query(); needOp(')'); eatKw('as'); var al = ident('an alias for the subquery in FROM'); return { t: 'sub', q: sq, alias: al }; }
      var n = ident('a table name'), a = null;
      if (eatKw('as')) a = ident('an alias'); else if (pk().k === 'id') a = ident();
      return { t: 'tbl', name: n, alias: a || n };
    }
    function fromList() {
      var f = joinChain();
      while (eatOp(',')) f = { t: 'join', kind: 'cross', a: f, b: joinChain(), comma: true };
      return f;
    }
    function joinChain() {
      var f = tableRef();
      for (;;) {
        var kind = null, nat = false;
        if (eatKw('natural')) nat = true;
        if (eatKw('cross')) { needKw('join'); f = { t: 'join', kind: 'cross', a: f, b: tableRef() }; continue; }
        if (eatKw('inner')) kind = 'inner';
        else if (isKw('left') || isKw('right') || isKw('full')) { kind = pk().v; pos++; eatKw('outer'); }
        if (!kind && !isKw('join')) { if (nat) throw new Error('Expected JOIN after NATURAL.'); return f; }
        needKw('join'); kind = kind || 'inner';
        var b = tableRef(), j = { t: 'join', kind: kind, a: f, b: b };
        if (nat) j.natural = true;
        else if (eatKw('on')) j.on = expr();
        else if (eatKw('using')) { needOp('('); j.using = [ident()]; while (eatOp(',')) j.using.push(ident()); needOp(')'); }
        else throw new Error(kind.toUpperCase() + ' JOIN needs ON or USING (or write NATURAL JOIN or CROSS JOIN).');
        f = j;
      }
    }
    /* ---- statements ---- */
    function colDef() {
      var c = { name: ident('a column name'), type: '', notNull: false, unique: false, pk: false, def: undefined, check: null, fk: null };
      var tt = pk(); if (tt.k === 'id') { pos++; c.type = tt.v.toUpperCase();
        if (eatOp('(')) { c.type += '(' + num(); while (eatOp(',')) c.type += ', ' + num(); needOp(')'); c.type += ')'; } }
      for (;;) {
        if (eatKw('constraint')) { ident(); continue; }
        if (eatKw('not')) { needKw('null'); c.notNull = true; continue; }
        if (eatKw('null')) continue;
        if (eatKw('primary')) { needKw('key'); c.pk = true; continue; }
        if (eatKw('unique')) { c.unique = true; continue; }
        if (eatKw('default')) { c.def = expr(); continue; }
        if (eatKw('check')) { needOp('('); var cs = pk().p, ce = expr(); c.check = { e: ce, src: src.slice(cs, T[pos - 1].e) }; needOp(')'); continue; }
        if (eatKw('references')) { c.fk = refs([c.name]); continue; }
        return c;
      }
    }
    function refs(cols) {
      var r = { cols: cols, table: ident('the referenced table'), rcols: null, onDelete: 'restrict', onUpdate: 'restrict' };
      if (eatOp('(')) { r.rcols = [ident()]; while (eatOp(',')) r.rcols.push(ident()); needOp(')'); }
      while (eatKw('on')) {
        var ev = isKw('delete') ? 'onDelete' : isKw('update') ? 'onUpdate' : null; if (!ev) throw new Error('Expected ON DELETE or ON UPDATE.'); pos++;
        if (eatKw('cascade')) r[ev] = 'cascade'; else if (eatKw('set')) { if (eatKw('null')) r[ev] = 'set null'; else { needKw('default'); r[ev] = 'set default'; } }
        else if (eatKw('restrict')) r[ev] = 'restrict'; else if (eatKw('no')) { needKw('action'); r[ev] = 'restrict'; } else throw new Error('Expected CASCADE, SET NULL or RESTRICT.');
      }
      return r;
    }
    function nameList() { needOp('('); var l = [ident()]; while (eatOp(',')) l.push(ident()); needOp(')'); return l; }
    function statement() {
      var st = pk().p, s;
      if (isKw('select') || isOp('(')) s = { t: 'query', q: query() };
      else if (eatKw('create')) {
        if (eatKw('table')) {
          s = { t: 'create', name: ident('a table name'), cols: [], pk: null, uniques: [], checks: [], fks: [] };
          needOp('(');
          do {
            if (eatKw('constraint')) ident();
            if (eatKw('primary')) { needKw('key'); s.pk = nameList(); }
            else if (eatKw('unique')) s.uniques.push(nameList());
            else if (eatKw('check')) { needOp('('); var cs = pk().p, ce = expr(); s.checks.push({ e: ce, src: src.slice(cs, T[pos - 1].e) }); needOp(')'); }
            else if (eatKw('foreign')) { needKw('key'); var fc = nameList(); needKw('references'); s.fks.push(refs(fc)); }
            else s.cols.push(colDef());
          } while (eatOp(','));
          needOp(')');
        } else if (eatKw('view')) { s = { t: 'cview', name: ident('a view name') }; needKw('as'); var qs = pk().p; s.q = query(); s.src = src.slice(qs, T[pos - 1].e); }
        else if (eatKw('unique') || isKw('index')) { needKw('index'); s = { t: 'index', name: ident() }; needKw('on'); s.table = ident(); s.cols = nameList(); }
        else throw new Error('This engine can CREATE TABLE, CREATE VIEW and CREATE INDEX.');
      } else if (eatKw('drop')) {
        var what = eatKw('table') ? 'table' : eatKw('view') ? 'view' : null; if (!what) throw new Error('Expected DROP TABLE or DROP VIEW.');
        var ifx = false; if (eatKw('if')) { needKw('exists'); ifx = true; }
        s = { t: 'drop', what: what, name: ident(), ifExists: ifx };
      } else if (eatKw('truncate')) { eatKw('table'); s = { t: 'truncate', name: ident() }; }
      else if (eatKw('alter')) {
        needKw('table'); s = { t: 'alter', name: ident() };
        if (eatKw('add')) { if (isKw('primary') || isKw('unique') || isKw('check') || isKw('foreign') || isKw('constraint')) throw new Error('This engine adds columns with ALTER TABLE; declare constraints in CREATE TABLE.'); eatKw('column'); s.add = colDef(); }
        else if (eatKw('drop')) { eatKw('column'); s.drop = ident(); }
        else throw new Error('This engine supports ALTER TABLE … ADD column and ALTER TABLE … DROP column.');
      } else if (eatKw('insert')) {
        needKw('into'); s = { t: 'insert', name: ident('a table name'), cols: null, rows: null, q: null };
        if (isOp('(') && !isKw('select', 1)) s.cols = nameList();
        if (eatKw('values')) { s.rows = []; do { needOp('('); var r = [expr()]; while (eatOp(',')) r.push(expr()); needOp(')'); s.rows.push(r); } while (eatOp(',')); }
        else if (isKw('select') || isOp('(')) s.q = query();
        else throw new Error('Expected VALUES or SELECT in INSERT.');
      } else if (eatKw('update')) {
        s = { t: 'update', name: ident('a table name'), sets: [] }; eatKw('as'); if (pk().k === 'id') s.alias = ident();
        needKw('set'); do { var cn = ident('a column name'); if (eatOp('.')) cn = ident(); needOp('='); s.sets.push([cn, expr()]); } while (eatOp(','));
        if (eatKw('where')) s.where = expr();
      } else if (eatKw('delete')) { needKw('from'); s = { t: 'delete', name: ident('a table name') }; if (pk().k === 'id') s.alias = ident(); if (eatKw('where')) s.where = expr(); }
      else if (eatKw('start')) { needKw('transaction'); s = { t: 'begin' }; }
      else if (eatKw('begin')) { eatKw('transaction'); eatKw('work'); s = { t: 'begin' }; }
      else if (eatKw('commit')) { eatKw('work'); s = { t: 'commit' }; }
      else if (eatKw('rollback')) { eatKw('work'); s = { t: 'rollback' }; if (eatKw('to')) { eatKw('savepoint'); s.to = ident(); } }
      else if (eatKw('savepoint')) s = { t: 'savepoint', name: ident() };
      else if (eatKw('grant') || eatKw('revoke')) { while (!isOp(';') && pk().k !== 'eof') pos++; s = { t: 'dcl' }; }
      else throw new Error('Cannot start a statement with ' + near() + '.');
      s.src = src.slice(st, T[pos - 1] ? T[pos - 1].e : st).trim();
      return s;
    }
    function script() {
      var list = [];
      for (;;) {
        while (eatOp(';')) {}
        if (pk().k === 'eof') return list;
        var st = pk().p, item;
        try { item = statement(); if (!isOp(';') && pk().k !== 'eof') throw new Error('Unexpected ' + near() + ' (missing semicolon?).'); }
        catch (err) { var j = pos; while (T[j].k !== 'eof' && !(T[j].k === 'op' && T[j].v === ';')) j++; item = { t: 'error', err: err.message, src: src.slice(st, T[j].p).trim() }; pos = j; }
        list.push(item);
      }
    }
    return { script: script, expr: function () { var e = expr(); if (pk().k !== 'eof') throw new Error('Unexpected ' + near() + '.'); return e; } };
  }
  /* ---- evaluation ---- */
  function sqlCopy(db) { var o = { tables: {}, views: {} }; Object.keys(db.tables).forEach(function (k) { var t = db.tables[k]; o.tables[k] = { name: t.name, cols: t.cols, pk: t.pk, uniques: t.uniques, checks: t.checks, fks: t.fks, rows: t.rows.map(function (r) { return r.slice(); }) }; }); Object.keys(db.views).forEach(function (k) { o.views[k] = db.views[k]; }); return o; }
  function sqlNum(v) { if (v === null || v === undefined) return null; return typeof v === 'number' ? v : typeof v === 'boolean' ? (v ? 1 : 0) : v !== '' && !isNaN(+v) ? +v : null; }
  function sqlCmp(a, b) { /* null if either is NULL; else -1/0/1 */
    if (a === null || b === null || a === undefined || b === undefined) return null;
    if (typeof a === 'boolean') a = a ? 1 : 0; if (typeof b === 'boolean') b = b ? 1 : 0;
    if (typeof a === 'number' || typeof b === 'number') { var x = sqlNum(a), y = sqlNum(b); if (x !== null && y !== null) return x < y ? -1 : x > y ? 1 : 0; }
    a = String(a); b = String(b); return a < b ? -1 : a > b ? 1 : 0;
  }
  function sqlOp(op, c) { if (c === null) return null; return op === '=' ? c === 0 : op === '<>' ? c !== 0 : op === '<' ? c < 0 : op === '>' ? c > 0 : op === '<=' ? c <= 0 : c >= 0; }
  E.sqlLike = function (s, pat) {
    if (s === null || pat === null) return null;
    var re = '^' + String(pat).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$';
    return new RegExp(re).test(String(s));
  };
  function sqlKey(r) { return JSON.stringify(r.map(function (v) { return typeof v === 'number' ? 'n' + v : v === null ? null : 's' + v; })); }
  function sqlShow(v) { return v === null || v === undefined ? 'NULL' : typeof v === 'number' ? String(Math.round(v * 10000) / 10000) : typeof v === 'boolean' ? (v ? 'TRUE' : 'FALSE') : String(v); }
  function sqlRun(db, stmts, log) {
    var txn = null, saves = [];
    function tbl(name, allowView) {
      var k = name.toLowerCase();
      if (db.tables[k]) return db.tables[k];
      if (allowView && db.views[k]) return null;
      throw new Error('There is no table ' + name + '.');
    }
    function colIdx(t, c) { var lc = c.toLowerCase(); for (var i = 0; i < t.cols.length; i++) if (t.cols[i].name.toLowerCase() === lc) return i; throw new Error(t.name + ' has no column ' + c + '.'); }
    /* A relation in evaluation: { cols: [{ t: alias|null, c: name }], rows: [[…]] }. Scope: { rel cols, row, group, outer } */
    function lookup(sc, tb, c) {
      for (var s = sc; s; s = s.outer) {
        var hits = [], lc = c.toLowerCase(), lt = tb && tb.toLowerCase();
        s.cols.forEach(function (col, i) { if (col.c.toLowerCase() === lc && (!lt || (col.t && col.t.toLowerCase() === lt))) hits.push(i); });
        if (hits.length > 1) {
          var dup = hits.filter(function (i) { return !s.cols[i].hidden; }); if (dup.length === 1) hits = dup;
          else throw new Error('Column ' + c + ' is ambiguous; write table.' + c + '.');
        }
        if (hits.length === 1) return { s: s, i: hits[0] };
      }
      throw new Error('Unknown column ' + (tb ? tb + '.' : '') + c + '.');
    }
    function truth(v) { return v === null || v === undefined ? null : typeof v === 'boolean' ? v : sqlNum(v) !== null ? sqlNum(v) !== 0 : null; }
    function ev(e, sc) {
      switch (e.t) {
        case 'lit': return e.v;
        case 'col': { var h = lookup(sc, e.tb, e.c); if (h.s.group && !h.s.inAgg) { if (!h.s.grouped(e)) throw new Error('Column ' + (e.tb ? e.tb + '.' : '') + e.c + ' must be in GROUP BY or inside an aggregate function.'); return h.s.group.length ? h.s.group[0][h.i] : null; } return h.s.row[h.i]; }
        case 'star': throw new Error('* can only be used in the SELECT list or COUNT(*).');
        case 'neg': { var n = sqlNum(ev(e.a, sc)); return n === null ? null : -n; }
        case 'bin': {
          var a = ev(e.a, sc), b = ev(e.b, sc);
          if (e.op === '||') return a === null || b === null ? null : sqlShow(a) + sqlShow(b);
          a = sqlNum(a); b = sqlNum(b); if (a === null || b === null) return null;
          var rv = e.op === '+' ? a + b : e.op === '-' ? a - b : e.op === '*' ? a * b : b === 0 ? null : e.op === '/' ? a / b : a % b;
          return rv === null ? null : Math.round(rv * 1e9) / 1e9;
        }
        case 'cmp': return sqlOp(e.op, sqlCmp(ev(e.a, sc), ev(e.b, sc)));
        case 'and': { var x = truth(ev(e.a, sc)); if (x === false) return false; var y = truth(ev(e.b, sc)); return y === false ? false : x === null || y === null ? null : true; }
        case 'or': { var x2 = truth(ev(e.a, sc)); if (x2 === true) return true; var y2 = truth(ev(e.b, sc)); return y2 === true ? true : x2 === null || y2 === null ? null : false; }
        case 'not': { var z = truth(ev(e.a, sc)); return z === null ? null : !z; }
        case 'isnull': { var v = ev(e.a, sc), r = v === null || v === undefined; return e.neg ? !r : r; }
        case 'istruth': { var tv = truth(ev(e.a, sc)), r2 = tv === e.v; return e.neg ? !r2 : r2; }
        case 'between': { var bv = ev(e.a, sc), lo = sqlOp('>=', sqlCmp(bv, ev(e.lo, sc))), hi = sqlOp('<=', sqlCmp(bv, ev(e.hi, sc))); var rb = lo === false || hi === false ? false : lo === null || hi === null ? null : true; return e.neg && rb !== null ? !rb : rb; }
        case 'like': { var lk = E.sqlLike(ev(e.a, sc), ev(e.b, sc)); return e.neg && lk !== null ? !lk : lk; }
        case 'inlist': case 'insub': {
          var iv = ev(e.a, sc), vals = e.t === 'inlist' ? e.list.map(function (x) { return ev(x, sc); }) : column1(e.q, sc), sawNull = false, found = false;
          vals.forEach(function (w) { var c = sqlCmp(iv, w); if (c === null) sawNull = true; else if (c === 0) found = true; });
          var ri = found ? true : sawNull ? null : false; return e.neg && ri !== null ? !ri : ri;
        }
        case 'exists': return runQuery(e.q, sc).rows.length > 0;
        case 'quant': {
          var qv = ev(e.a, sc), qs = column1(e.s, sc), anyT = false, anyN = false, allT = true;
          qs.forEach(function (w) { var r3 = sqlOp(e.op, sqlCmp(qv, w)); if (r3 === true) anyT = true; else if (r3 === null) { anyN = true; allT = false; } else allT = false; });
          if (e.q === 'any') return anyT ? true : anyN ? null : false;
          if (!qs.length) return true; var anyF = qs.some(function (w) { return sqlOp(e.op, sqlCmp(qv, w)) === false; });
          return anyF ? false : anyN ? null : true;
        }
        case 'scalar': { var sr = runQuery(e.q, sc); if (sr.cols.length !== 1) throw new Error('A subquery used as a value must return one column.'); if (sr.rows.length > 1) throw new Error('A subquery used as a value returned ' + sr.rows.length + ' rows; it must return at most one.'); return sr.rows.length ? sr.rows[0][0] : null; }
        case 'case': {
          for (var i = 0; i < e.whens.length; i++) { var cond = e.base ? sqlOp('=', sqlCmp(ev(e.base, sc), ev(e.whens[i][0], sc))) : truth(ev(e.whens[i][0], sc)); if (cond === true) return ev(e.whens[i][1], sc); }
          return e.els ? ev(e.els, sc) : null;
        }
        case 'agg': {
          var g = sc; while (g && !g.group) g = g.outer;
          if (!g || sc.inAgg) throw new Error((sc.inAgg ? 'Aggregates cannot be nested: ' : 'Aggregate functions are not allowed here (use HAVING, not WHERE): ') + e.src + '.');
          var vals2 = [];
          g.group.forEach(function (row) { if (e.star) { vals2.push(1); return; } var s2 = { cols: g.cols, row: row, outer: g.outer, inAgg: true }; var w = ev(e.a, s2); if (w !== null && w !== undefined) vals2.push(w); });
          if (e.dist) { var seen = {}; vals2 = vals2.filter(function (w) { var k = sqlKey([w]); if (seen[k]) return false; seen[k] = 1; return true; }); }
          if (e.fn === 'count') return vals2.length;
          if (!vals2.length) return null;
          if (e.fn === 'min' || e.fn === 'max') return vals2.reduce(function (m, w) { var c = sqlCmp(w, m); return (e.fn === 'min' ? c < 0 : c > 0) ? w : m; });
          var nums = vals2.map(sqlNum); if (nums.some(function (w) { return w === null; })) throw new Error(e.fn.toUpperCase() + ' needs numbers.');
          var sum = nums.reduce(function (p, w) { return p + w; }, 0); return e.fn === 'sum' ? sum : sum / nums.length;
        }
        case 'fn': {
          var args = e.args.map(function (x) { return ev(x, sc); }), f = e.fn, a0 = args[0];
          if (f === 'coalesce' || f === 'ifnull' || f === 'nvl') { for (var k = 0; k < args.length; k++) if (args[k] !== null) return args[k]; return null; }
          if (f === 'nullif') return sqlCmp(a0, args[1]) === 0 ? null : a0;
          if (f === 'concat') return args.some(function (w) { return w === null; }) ? null : args.map(sqlShow).join('');
          if (a0 === null || a0 === undefined) return null;
          if (f === 'upper' || f === 'ucase') return String(a0).toUpperCase();
          if (f === 'lower' || f === 'lcase') return String(a0).toLowerCase();
          if (f === 'length' || f === 'len' || f === 'char_length') return sqlShow(a0).length;
          if (f === 'trim') return String(a0).trim();
          if (f === 'abs') return Math.abs(sqlNum(a0));
          if (f === 'round') { var d = args.length > 1 ? sqlNum(args[1]) : 0, p = Math.pow(10, d), n2 = sqlNum(a0); return Math.sign(n2) * Math.round(Math.abs(n2) * p) / p; }
          if (f === 'floor') return Math.floor(sqlNum(a0)); if (f === 'ceil' || f === 'ceiling') return Math.ceil(sqlNum(a0));
          if (f === 'mod') { var m2 = sqlNum(args[1]); return m2 === 0 || m2 === null ? null : sqlNum(a0) % m2; }
          if (f === 'power' || f === 'pow') return Math.pow(sqlNum(a0), sqlNum(args[1]));
          if (f === 'sqrt') return Math.sqrt(sqlNum(a0));
          if (f === 'substr' || f === 'substring' || f === 'mid') { var st = sqlNum(args[1]) || 1, str = sqlShow(a0); var from = st > 0 ? st - 1 : Math.max(0, str.length + st); return args.length > 2 ? str.substr(from, sqlNum(args[2])) : str.substr(from); }
          if (f === 'left') return sqlShow(a0).slice(0, sqlNum(args[1])); if (f === 'right') return sqlShow(a0).slice(-sqlNum(args[1]));
          throw new Error('This engine does not know the function ' + f.toUpperCase() + '().');
        }
      }
      throw new Error('Cannot evaluate this expression.');
    }
    function column1(q, sc) { var r = runQuery(q, sc); if (r.cols.length !== 1) throw new Error('A subquery after IN, ANY or ALL must return exactly one column.'); return r.rows.map(function (x) { return x[0]; }); }
    function source(f, sc) {
      if (f.t === 'tbl') {
        var k = f.name.toLowerCase();
        if (db.views[k]) { var vr = runQuery(db.views[k].q, null); return { cols: vr.cols.map(function (c) { return { t: f.alias, c: c }; }), rows: vr.rows }; }
        var t = tbl(f.name);
        return { cols: t.cols.map(function (c) { return { t: f.alias, c: c.name }; }), rows: t.rows.map(function (r) { return r.slice(); }) };
      }
      if (f.t === 'sub') { var sr = runQuery(f.q, sc); return { cols: sr.cols.map(function (c) { return { t: f.alias, c: c }; }), rows: sr.rows }; }
      var A = source(f.a, sc), B = source(f.b, sc), cols = A.cols.concat(B.cols), rows = [], i, j;
      var common = null;
      if (f.natural || f.using) {
        common = f.using || A.cols.filter(function (c) { return !c.hidden && B.cols.some(function (d) { return !d.hidden && d.c.toLowerCase() === c.c.toLowerCase(); }); }).map(function (c) { return c.c; });
        common = common.map(function (c) {
          var ai = A.cols.map(function (x, n) { return n; }).filter(function (n) { return !A.cols[n].hidden && A.cols[n].c.toLowerCase() === c.toLowerCase(); });
          var bi = B.cols.map(function (x, n) { return n; }).filter(function (n) { return !B.cols[n].hidden && B.cols[n].c.toLowerCase() === c.toLowerCase(); });
          if (ai.length !== 1 || bi.length !== 1) throw new Error('Column ' + c + ' must appear once on each side of the join.');
          return { name: A.cols[ai[0]].c, a: ai[0], b: bi[0] };
        });
      }
      function match(ra, rb) {
        if (common) return common.every(function (c) { return sqlCmp(ra[c.a], rb[c.b]) === 0; });
        if (!f.on) return true;
        return truth(ev(f.on, { cols: cols, row: ra.concat(rb), outer: sc })) === true;
      }
      var nullA = A.cols.map(function () { return null; }), nullB = B.cols.map(function () { return null; }), usedB = {};
      for (i = 0; i < A.rows.length; i++) {
        var hit = false;
        for (j = 0; j < B.rows.length; j++) if (match(A.rows[i], B.rows[j])) { rows.push(A.rows[i].concat(B.rows[j])); hit = true; usedB[j] = 1; }
        if (!hit && (f.kind === 'left' || f.kind === 'full')) rows.push(A.rows[i].concat(nullB));
      }
      if (f.kind === 'right' || f.kind === 'full') for (j = 0; j < B.rows.length; j++) if (!usedB[j]) rows.push(nullA.concat(B.rows[j]));
      if (common && common.length) {
        /* the common columns are shown once, first, with the value from whichever side is present */
        var front = common.map(function (c) { return { t: null, c: c.name }; }), keepA = [], keepB = [];
        var hideA = common.map(function (c) { return c.a; }), hideB = common.map(function (c) { return c.b; });
        var newCols = front.concat(A.cols.map(function (c, n) { return hideA.indexOf(n) >= 0 ? { t: c.t, c: c.c, hidden: true } : c; }), B.cols.map(function (c, n) { return hideB.indexOf(n) >= 0 ? { t: c.t, c: c.c, hidden: true } : c; }));
        rows = rows.map(function (r) { return common.map(function (c) { var v = r[c.a]; return v === null ? r[A.cols.length + c.b] : v; }).concat(r); });
        cols = newCols;
      }
      return { cols: cols, rows: rows };
    }
    function hasAgg(e) { if (!e || typeof e !== 'object') return false; if (e.t === 'agg') return true; if (e.t === 'scalar' || e.t === 'exists' || e.t === 'insub' || e.t === 'quant') return hasAgg(e.a); return ['a', 'b', 'lo', 'hi', 'base', 'els'].some(function (k) { return hasAgg(e[k]); }) || (e.list || e.args || []).some(hasAgg) || (e.whens || []).some(function (w) { return hasAgg(w[0]) || hasAgg(w[1]); }); }
    function same(x, y) { return JSON.stringify(x) === JSON.stringify(y); }
    function runQuery(q, outer) {
      if (q.t === 'setop') {
        var A = runQuery(q.a, outer), B = runQuery(q.b, outer);
        if (A.cols.length !== B.cols.length) throw new Error(q.op.toUpperCase() + ' needs both queries to return the same number of columns (' + A.cols.length + ' and ' + B.cols.length + ').');
        var rows, kb = {}; B.rows.forEach(function (r) { var k = sqlKey(r); kb[k] = (kb[k] || 0) + 1; });
        if (q.op === 'union') rows = A.rows.concat(B.rows);
        else if (q.op === 'intersect') rows = A.rows.filter(function (r) { var k = sqlKey(r); if (kb[k]) { if (q.all) kb[k]--; return true; } return false; });
        else rows = A.rows.filter(function (r) { var k = sqlKey(r); if (kb[k]) { if (q.all) kb[k]--; return false; } return true; });
        if (!q.all) rows = dedup(rows);
        return finish({ cols: A.cols, rows: rows }, q, outer, null);
      }
      var rel = q.from ? source(q.from, outer) : { cols: [], rows: [[]] };
      if (q.where) { if (hasAgg(q.where)) throw new Error('WHERE cannot use aggregate functions; filter groups with HAVING.'); rel = { cols: rel.cols, rows: rel.rows.filter(function (r) { return truth(ev(q.where, { cols: rel.cols, row: r, outer: outer })) === true; }) }; }
      var grouping = q.group || q.having || q.items.some(function (it) { return it.e && hasAgg(it.e); }) || (q.order || []).some(function (o) { return hasAgg(o.e); });
      var outCols = [], exprs = [];
      q.items.forEach(function (it) {
        if (it.star || (it.e && it.e.t === 'star')) {
          if (grouping) throw new Error('SELECT * cannot be used with GROUP BY or aggregates.');
          var tb = it.e && it.e.tb, any = false;
          rel.cols.forEach(function (c, i) { if (c.hidden && !tb) return; if (tb && !(c.t && c.t.toLowerCase() === tb.toLowerCase())) return; if (tb && c.hidden) return; any = true; outCols.push(c.c); exprs.push({ idx: i }); });
          if (tb && !any) { if (!rel.cols.some(function (c) { return c.t && c.t.toLowerCase() === tb.toLowerCase(); })) throw new Error('No table ' + tb + ' in FROM.'); }
          if (!q.from) throw new Error('SELECT * needs FROM.');
        } else { outCols.push(it.alias || (it.e.t === 'col' ? it.e.c : it.src)); exprs.push({ e: it.e }); }
      });
      var units;
      if (grouping) {
        var groups = [], gk = {};
        var gkeys = q.group || [];
        rel.rows.forEach(function (r) { var sc = { cols: rel.cols, row: r, outer: outer }, key = sqlKey(gkeys.map(function (g) { return ev(g, sc); })); if (!(key in gk)) { gk[key] = groups.length; groups.push([]); } groups[gk[key]].push(r); });
        if (!q.group && !groups.length) groups.push([]);
        var grouped = function (e) { return gkeys.some(function (g) { if (same(g, e)) return true; if (g.t === 'col' && e.t === 'col' && g.c.toLowerCase() === e.c.toLowerCase()) { var a = lookup({ cols: rel.cols }, g.tb, g.c), b = lookup({ cols: rel.cols }, e.tb, e.c); return a.i === b.i; } return false; }); };
        units = groups.map(function (g) { return { cols: rel.cols, row: g[0] || rel.cols.map(function () { return null; }), group: g, grouped: grouped, outer: outer }; });
        if (q.having) units = units.filter(function (sc) { return truth(ev(q.having, sc)) === true; });
      } else units = rel.rows.map(function (r) { return { cols: rel.cols, row: r, outer: outer }; });
      var out = units.map(function (sc) { return exprs.map(function (x) { return x.idx !== undefined ? sc.row[x.idx] : ev(x.e, sc); }); });
      var res = { cols: outCols, rows: out };
      return finish(res, q, outer, units);
    }
    function dedup(rows) { var seen = {}; return rows.filter(function (r) { var k = sqlKey(r); if (seen[k]) return false; seen[k] = 1; return true; }); }
    function finish(res, q, outer, units) {
      var rows = res.rows.map(function (r, i) { return { r: r, u: units ? units[i] : null }; });
      if (q.distinct) { var seen = {}; rows = rows.filter(function (x) { var k = sqlKey(x.r); if (seen[k]) return false; seen[k] = 1; return true; }); }
      if (q.order) {
        var keys = rows.map(function (x) {
          return q.order.map(function (o) {
            var e = o.e;
            if (e.t === 'lit' && typeof e.v === 'number') { if (e.v < 1 || e.v > res.cols.length) throw new Error('ORDER BY ' + e.v + ' is not a column position.'); return x.r[e.v - 1]; }
            if (e.t === 'col' && !e.tb) { var ai = res.cols.map(function (c) { return c.toLowerCase(); }).indexOf(e.c.toLowerCase()); if (ai >= 0 && (!x.u || q.t === 'setop' || q.items.some(function (it) { return it.alias && it.alias.toLowerCase() === e.c.toLowerCase(); }) || true)) return x.r[ai]; }
            if (!x.u) throw new Error('ORDER BY after UNION, INTERSECT or EXCEPT must use a column name or position of the result.');
            return ev(e, x.u);
          });
        });
        var idx = rows.map(function (x, i) { return i; });
        idx.sort(function (i, j) {
          for (var k = 0; k < q.order.length; k++) {
            var a = keys[i][k], b = keys[j][k], c;
            if (a === null && b === null) c = 0; else if (a === null) c = -1; else if (b === null) c = 1; else c = sqlCmp(a, b);
            if (c) return q.order[k].desc ? -c : c;
          }
          return i - j;
        });
        rows = idx.map(function (i) { return rows[i]; });
      }
      var out = rows.map(function (x) { return x.r; });
      if (q.offset) out = out.slice(q.offset);
      if (q.limit !== undefined) out = out.slice(0, q.limit);
      return { cols: res.cols, rows: out };
    }
    /* ---- constraints ---- */
    function checkTable(t, rows, which) {
      rows.forEach(function (r) {
        t.cols.forEach(function (c, i) {
          if ((c.notNull || (t.pk && t.pk.some(function (p) { return p.toLowerCase() === c.name.toLowerCase(); }))) && r[i] === null) throw new Error((c.notNull ? 'NOT NULL' : 'PRIMARY KEY') + ' violated: ' + t.name + '.' + c.name + ' cannot be NULL.');
          if (c.check && truth(ev(c.check.e, { cols: t.cols.map(function (x) { return { t: t.name, c: x.name }; }), row: r })) === false) throw new Error('CHECK (' + c.check.src + ') violated for ' + t.name + '.' + c.name + ' = ' + sqlShow(r[i]) + '.');
        });
        t.checks.forEach(function (ch) { if (truth(ev(ch.e, { cols: t.cols.map(function (x) { return { t: t.name, c: x.name }; }), row: r })) === false) throw new Error('CHECK (' + ch.src + ') violated in ' + t.name + '.'); });
      });
      var sets = (t.pk ? [{ cols: t.pk, kind: 'PRIMARY KEY' }] : []).concat(t.uniques.map(function (u) { return { cols: u, kind: 'UNIQUE' }; }));
      sets.forEach(function (s) {
        var ix = s.cols.map(function (c) { return colIdx(t, c); }), seen = {};
        t.rows.forEach(function (r) { if (ix.some(function (i) { return r[i] === null; })) return; var k = sqlKey(ix.map(function (i) { return r[i]; })); if (seen[k]) throw new Error(s.kind + ' violated: duplicate value (' + ix.map(function (i) { return sqlShow(r[i]); }).join(', ') + ') in ' + t.name + '(' + s.cols.join(', ') + ').'); seen[k] = 1; });
      });
      t.fks.forEach(function (fk) {
        var p = tbl(fk.table), ix = fk.cols.map(function (c) { return colIdx(t, c); }), px = fk.rcols.map(function (c) { return colIdx(p, c); });
        t.rows.forEach(function (r) { if (ix.some(function (i) { return r[i] === null; })) return; var vals = ix.map(function (i) { return r[i]; });
          if (!p.rows.some(function (pr) { return px.every(function (j, n) { return sqlCmp(pr[j], vals[n]) === 0; }); })) throw new Error('FOREIGN KEY violated: ' + t.name + '(' + fk.cols.join(', ') + ') = ' + vals.map(sqlShow).join(', ') + ' has no matching row in ' + p.name + '.'); });
      });
    }
    function children(t) { var out = []; Object.keys(db.tables).forEach(function (k) { var c = db.tables[k]; c.fks.forEach(function (fk) { if (fk.table.toLowerCase() === t.name.toLowerCase()) out.push({ child: c, fk: fk }); }); }); return out; }
    function removeRows(t, gone, notes) { /* gone: array of row objects being deleted from t; applies ON DELETE actions */
      if (!gone.length) return;
      children(t).forEach(function (ch) {
        var ix = ch.fk.cols.map(function (c) { return colIdx(ch.child, c); }), px = ch.fk.rcols.map(function (c) { return colIdx(t, c); });
        var refs = ch.child.rows.filter(function (r) { return gone.some(function (g) { return ix.every(function (i, n) { return sqlCmp(r[i], g[px[n]]) === 0; }); }) && (ch.child !== t || gone.indexOf(r) < 0); });
        if (!refs.length) return;
        if (ch.fk.onDelete === 'cascade') { ch.child.rows = ch.child.rows.filter(function (r) { return refs.indexOf(r) < 0; }); notes.push('ON DELETE CASCADE also deleted ' + refs.length + ' row' + (refs.length > 1 ? 's' : '') + ' of ' + ch.child.name + '.'); removeRows(ch.child, refs, notes); }
        else if (ch.fk.onDelete === 'set null') { refs.forEach(function (r) { ix.forEach(function (i) { r[i] = null; }); }); notes.push('ON DELETE SET NULL set ' + ch.fk.cols.join(', ') + ' to NULL in ' + refs.length + ' row' + (refs.length > 1 ? 's' : '') + ' of ' + ch.child.name + '.'); }
        else throw new Error('FOREIGN KEY violated: ' + refs.length + ' row' + (refs.length > 1 ? 's' : '') + ' of ' + ch.child.name + ' still refer' + (refs.length > 1 ? '' : 's') + ' to the row' + (gone.length > 1 ? 's' : '') + ' being deleted (ON DELETE RESTRICT).');
      });
    }
    function checkAll() { Object.keys(db.tables).forEach(function (k) { checkTable(db.tables[k], db.tables[k].rows); }); }
    function exec(s) {
      var notes = [];
      if (s.t === 'error') throw new Error(s.err);
      if (s.t === 'query') { var r = runQuery(s.q, null); return { kind: 'rows', cols: r.cols, rows: r.rows, msg: r.rows.length + ' row' + (r.rows.length === 1 ? '' : 's') + '.' }; }
      if (s.t === 'begin') { if (txn) { txn = null; } txn = sqlCopy(db); saves = []; return { msg: 'Transaction started; changes are not permanent until COMMIT.' }; }
      if (s.t === 'commit') { txn = null; saves = []; return { msg: 'COMMIT: changes are now permanent.' }; }
      if (s.t === 'savepoint') { if (!txn) return { msg: 'SAVEPOINT outside a transaction does nothing (auto-commit is on).' }; saves = saves.filter(function (x) { return x.name.toLowerCase() !== s.name.toLowerCase(); }); saves.push({ name: s.name, db: sqlCopy(db) }); return { msg: 'Savepoint ' + s.name + ' set.' }; }
      if (s.t === 'rollback') {
        if (s.to) { var sv = saves.filter(function (x) { return x.name.toLowerCase() === s.to.toLowerCase(); })[0]; if (!sv || !txn) throw new Error('There is no savepoint ' + s.to + '.'); var c1 = sqlCopy(sv.db); db.tables = c1.tables; db.views = c1.views; saves = saves.slice(0, saves.indexOf(sv) + 1); return { msg: 'Rolled back to savepoint ' + s.to + '; the transaction is still open.' }; }
        if (!txn) return { msg: 'ROLLBACK with nothing to undo: auto-commit had already made every change permanent.' };
        var c2 = sqlCopy(txn); db.tables = c2.tables; db.views = c2.views; txn = null; saves = []; return { msg: 'ROLLBACK: every change since START TRANSACTION was undone.' };
      }
      if (s.t === 'dcl') return { msg: 'GRANT and REVOKE change user privileges; this single-user engine accepts them and changes nothing.' };
      var ddl = /^(create|drop|truncate|alter|cview|index)$/.test(s.t);
      if (ddl && txn) { txn = null; saves = []; notes.push('DDL statements commit the open transaction automatically.'); }
      if (s.t === 'create') {
        var k = s.name.toLowerCase(); if (db.tables[k] || db.views[k]) throw new Error('A table or view called ' + s.name + ' already exists.');
        if (!s.cols.length) throw new Error('A table needs at least one column.');
        var pkc = s.cols.filter(function (c) { return c.pk; }).map(function (c) { return c.name; });
        if (pkc.length && s.pk) throw new Error('A table has at most one PRIMARY KEY.'); if (pkc.length > 1) throw new Error('A table has at most one PRIMARY KEY; for a composite key write PRIMARY KEY (a, b) at the end.');
        var t = { name: s.name, cols: s.cols, pk: s.pk || (pkc.length ? pkc : null), uniques: s.cols.filter(function (c) { return c.unique; }).map(function (c) { return [c.name]; }).concat(s.uniques), checks: s.checks, fks: s.fks.concat(s.cols.filter(function (c) { return c.fk; }).map(function (c) { return c.fk; })), rows: [] };
        s.cols.forEach(function (c, i) { if (s.cols.map(function (x) { return x.name.toLowerCase(); }).indexOf(c.name.toLowerCase()) !== i) throw new Error('Column ' + c.name + ' is repeated.'); });
        (t.pk || []).concat.apply([], t.uniques).forEach(function (c) { colIdx(t, c); });
        db.tables[k] = t;
        try { t.fks.forEach(function (fk) { var p = fk.table.toLowerCase() === k ? t : tbl(fk.table); if (!fk.rcols) { if (!p.pk) throw new Error(p.name + ' has no primary key to reference.'); fk.rcols = p.pk; } if (fk.rcols.length !== fk.cols.length) throw new Error('The foreign key and the referenced key have different numbers of columns.'); fk.rcols.forEach(function (c) { colIdx(p, c); }); fk.cols.forEach(function (c) { colIdx(t, c); }); }); }
        catch (err) { delete db.tables[k]; throw err; }
        return { msg: 'Table ' + s.name + ' created with ' + s.cols.length + ' column' + (s.cols.length > 1 ? 's' : '') + '.', notes: notes };
      }
      if (s.t === 'cview') { var kv = s.name.toLowerCase(); if (db.tables[kv] || db.views[kv]) throw new Error('A table or view called ' + s.name + ' already exists.'); runQuery(s.q, null); db.views[kv] = { name: s.name, q: s.q, src: s.src }; return { msg: 'View ' + s.name + ' created. It stores the query, not the rows.', notes: notes }; }
      if (s.t === 'index') { var ti = tbl(s.table); s.cols.forEach(function (c) { colIdx(ti, c); }); return { msg: 'Index ' + s.name + ' created on ' + ti.name + '(' + s.cols.join(', ') + '). Results do not change; searches on these columns get faster.', notes: notes }; }
      if (s.t === 'drop') {
        var kd = s.name.toLowerCase();
        if (s.what === 'view') { if (!db.views[kd]) { if (s.ifExists) return { msg: 'No view ' + s.name + '; nothing dropped.' }; throw new Error('There is no view ' + s.name + '.'); } delete db.views[kd]; return { msg: 'View ' + s.name + ' dropped. The base tables are unchanged.', notes: notes }; }
        if (!db.tables[kd]) { if (s.ifExists) return { msg: 'No table ' + s.name + '; nothing dropped.' }; throw new Error('There is no table ' + s.name + '.'); }
        var ch = children(db.tables[kd]).filter(function (c) { return c.child !== db.tables[kd]; }); if (ch.length) throw new Error('Cannot drop ' + s.name + ': table ' + ch[0].child.name + ' has a foreign key that refers to it.');
        delete db.tables[kd]; return { msg: 'Table ' + s.name + ' dropped: its structure and all its rows are gone.', notes: notes };
      }
      if (s.t === 'truncate') { var tt = tbl(s.name); var chT = children(tt).filter(function (c) { return c.child !== tt && c.child.rows.length; }); if (chT.length) throw new Error('Cannot truncate ' + s.name + ': table ' + chT[0].child.name + ' refers to it.'); var nT = tt.rows.length; tt.rows = []; return { msg: 'TRUNCATE removed all ' + nT + ' row' + (nT === 1 ? '' : 's') + ' of ' + tt.name + '; the table structure stays.', notes: notes }; }
      if (s.t === 'alter') {
        var ta = tbl(s.name);
        if (s.add) { if (ta.cols.some(function (c) { return c.name.toLowerCase() === s.add.name.toLowerCase(); })) throw new Error(ta.name + ' already has a column ' + s.add.name + '.'); if (s.add.pk || s.add.fk || s.add.unique) throw new Error('Add the column first; this engine does not add keys with ALTER TABLE.');
          var dv = s.add.def !== undefined ? ev(s.add.def, { cols: [] }) : null; if (s.add.notNull && dv === null && ta.rows.length) throw new Error('Cannot add NOT NULL column ' + s.add.name + ' without a DEFAULT: the existing rows would get NULL.');
          ta.cols = ta.cols.concat([s.add]); ta.rows.forEach(function (r) { r.push(dv); }); checkTable(ta, ta.rows); return { msg: 'Column ' + s.add.name + ' added to ' + ta.name + (ta.rows.length ? '; existing rows get ' + sqlShow(dv) + '.' : '.'), notes: notes }; }
        var di = colIdx(ta, s.drop), dn = ta.cols[di].name;
        if ((ta.pk || []).concat.apply([], ta.uniques).concat.apply([], ta.fks.map(function (f) { return f.cols; })).some(function (c) { return c.toLowerCase() === dn.toLowerCase(); })) throw new Error('Cannot drop ' + dn + ': a key uses it.');
        if (children(ta).some(function (c) { return c.fk.rcols.some(function (x) { return x.toLowerCase() === dn.toLowerCase(); }); })) throw new Error('Cannot drop ' + dn + ': another table refers to it.');
        if (ta.cols.length === 1) throw new Error('Cannot drop the only column of a table; use DROP TABLE.');
        ta.cols = ta.cols.filter(function (c, i) { return i !== di; }); ta.rows.forEach(function (r) { r.splice(di, 1); }); return { msg: 'Column ' + dn + ' dropped from ' + ta.name + '.', notes: notes };
      }
      if (db.views[s.name.toLowerCase()]) throw new Error(s.name + ' is a view; this engine changes base tables only.');
      var T = tbl(s.name), before = sqlCopy(db);
      try {
        if (s.t === 'insert') {
          var cols = s.cols ? s.cols.map(function (c) { return colIdx(T, c); }) : T.cols.map(function (c, i) { return i; });
          cols.forEach(function (c, i) { if (cols.indexOf(c) !== i) throw new Error('Column ' + T.cols[c].name + ' is listed twice.'); });
          var src = s.rows ? s.rows.map(function (r) { return r.map(function (e) { return ev(e, { cols: [] }); }); }) : runQuery(s.q, null).rows;
          var added = src.map(function (vals) {
            if (vals.length !== cols.length) throw new Error('INSERT gives ' + vals.length + ' value' + (vals.length > 1 ? 's' : '') + ' for ' + cols.length + ' column' + (cols.length > 1 ? 's' : '') + '.');
            var row = T.cols.map(function (c) { return c.def !== undefined ? ev(c.def, { cols: [] }) : null; });
            cols.forEach(function (c, i) { row[c] = vals[i]; }); return row;
          });
          T.rows = T.rows.concat(added); checkTable(T, added); checkAll();
          return { msg: added.length + ' row' + (added.length === 1 ? '' : 's') + ' inserted into ' + T.name + '.', notes: notes, count: added.length };
        }
        var al = s.alias || T.name, tcols = T.cols.map(function (c) { return { t: al, c: c.name }; });
        var hit = T.rows.filter(function (r) { return !s.where || truth(ev(s.where, { cols: tcols, row: r })) === true; });
        if (s.t === 'update') {
          var newVals = hit.map(function (r) { return s.sets.map(function (st) { return ev(st[1], { cols: tcols, row: r }); }); });
          var ix = s.sets.map(function (st) { return colIdx(T, st[0]); });
                    hit.forEach(function (r, n) { var old = r.slice(); ix.forEach(function (i, m) { r[i] = newVals[n][m]; });
            children(T).forEach(function (c) {
              var cx = c.fk.cols.map(function (cc) { return colIdx(c.child, cc); }), px = c.fk.rcols.map(function (cc) { return colIdx(T, cc); });
              if (px.every(function (pi) { return sqlCmp(old[pi], r[pi]) === 0; })) return;
              var refsU = c.child.rows.filter(function (cr) { return cr !== r && cx.every(function (ci, q) { return sqlCmp(cr[ci], old[px[q]]) === 0; }); });
              if (!refsU.length) return;
              if (c.fk.onUpdate === 'cascade') { refsU.forEach(function (cr) { cx.forEach(function (ci, q) { cr[ci] = r[px[q]]; }); }); notes.push('ON UPDATE CASCADE changed ' + refsU.length + ' row' + (refsU.length > 1 ? 's' : '') + ' of ' + c.child.name + '.'); }
              else if (c.fk.onUpdate === 'set null') { refsU.forEach(function (cr) { cx.forEach(function (ci) { cr[ci] = null; }); }); notes.push('ON UPDATE SET NULL changed ' + refsU.length + ' row' + (refsU.length > 1 ? 's' : '') + ' of ' + c.child.name + '.'); }
              else throw new Error('FOREIGN KEY violated: ' + refsU.length + ' row' + (refsU.length > 1 ? 's' : '') + ' of ' + c.child.name + ' refer to the old value, so it cannot change (ON UPDATE RESTRICT).');
            }); });
          checkAll();
          return { msg: hit.length + ' row' + (hit.length === 1 ? '' : 's') + ' updated in ' + T.name + '.', notes: notes, count: hit.length };
        }
        if (s.t === 'delete') { T.rows = T.rows.filter(function (r) { return hit.indexOf(r) < 0; }); removeRows(T, hit, notes); checkAll(); return { msg: hit.length + ' row' + (hit.length === 1 ? '' : 's') + ' deleted from ' + T.name + '.', notes: notes, count: hit.length }; }
      } catch (err) { db.tables = before.tables; db.views = before.views; throw err; }
      throw new Error('Unknown statement.');
    }
    var results = [];
    stmts.forEach(function (s) {
      try { var r = exec(s); r.ok = true; r.sql = s.src; results.push(r); }
      catch (err) { results.push({ ok: false, sql: s.src, error: err.message }); }
    });
    return results;
  }
  /* Load relations written as text (E.parseRelations format) as tables without constraints. */
  function sqlFromText(text) {
    var db = { tables: {}, views: {} };
    if (!text || !String(text).trim()) return db;
    var P = E.parseRelations(text);
    P.order.forEach(function (n) { db.tables[n.toLowerCase()] = { name: n, cols: P.db[n].attrs.map(function (a) { return { name: a.name, type: '' }; }), pk: null, uniques: [], checks: [], fks: [], rows: P.db[n].rows.map(function (r) { return r.slice(); }) }; });
    return db;
  }
  /* E.sql(script, dbText) → { results: [{ok, sql, msg|error, cols?, rows?, notes?}], last (the last SELECT result), tables: {name: {cols, rows}}, text (last SELECT rows as "a, b"), count, failed } */
  E.sql = function (script, dbText) {
    var db = sqlFromText(dbText), stmts = sqlParser(String(script)).script();
    if (!stmts.length) throw new Error('Type at least one SQL statement.');
    var results = sqlRun(db, stmts), last = null;
    results.forEach(function (r) { if (r.cols) last = r; });
    var tables = {}; Object.keys(db.tables).forEach(function (k) { var t = db.tables[k]; tables[t.name] = { cols: t.cols.map(function (c) { return c.name; }), rows: t.rows.map(function (r) { return r.slice(); }), count: t.rows.length }; });
    return {
      results: results, last: last, tables: tables, views: Object.keys(db.views).map(function (k) { return db.views[k].name; }),
      cols: last ? last.cols : null, rows: last ? last.rows : null, count: last ? last.rows.length : null,
      text: last ? last.rows.map(function (r) { return r.map(sqlShow).join(', '); }) : null,
      failed: results.map(function (r, i) { return r.ok ? 0 : i + 1; }).filter(Boolean),
      errors: results.filter(function (r) { return !r.ok; }).map(function (r) { return r.error; })
    };
  };
  /* Truth of a condition under SQL's three-valued logic: E.sqlTruth("NULL = NULL") → 'UNKNOWN' */
  E.sqlTruth = function (cond) {
    var e = sqlParser(String(cond)).expr();
    var db = { tables: {}, views: {} }, r = sqlRun(db, [{ t: 'query', q: { t: 'select', items: [{ e: e, src: cond }], distinct: false }, src: cond }]);
    if (!r[0].ok) throw new Error(r[0].error);
    var v = r[0].rows[0][0];
    return v === null ? 'UNKNOWN' : v === true ? 'TRUE' : v === false ? 'FALSE' : sqlShow(v);
  };
  E.sqlShow = sqlShow;

  /* =============== Transactions: schedules, serializability, recoverability, locking, timestamps, recovery =============== */
  /* A schedule is written as operations separated by spaces, commas or semicolons:
     R1(A) W2(A) C1 A2   or   r1(A); w2(A); c1; a2   (R = read, W = write, C = commit, A = abort; the digit is the transaction). */
  E.txnParse = function (s) {
    var toks = String(s || '').replace(/[;,]/g, ' ').trim().split(/\s+/).filter(Boolean), ops = [];
    toks.forEach(function (tk) {
      var m = /^([RrWwCcAa])\s*(\d+)\s*(?:\(\s*([A-Za-z_]\w*)\s*\))?$/.exec(tk);
      if (!m) throw new Error('Cannot read “' + tk + '”. Write operations like R1(A), W2(B), C1 or A2.');
      var op = m[1].toUpperCase(), t = +m[2];
      if ((op === 'R' || op === 'W') && !m[3]) throw new Error('“' + tk + '” needs a data item, as in ' + op + t + '(A).');
      if ((op === 'C' || op === 'A') && m[3]) throw new Error('“' + tk + '”: commit and abort take no data item.');
      ops.push({ t: t, op: op, x: m[3] || null, i: ops.length, s: op + t + (m[3] ? '(' + m[3] + ')' : '') });
    });
    if (!ops.length) throw new Error('Enter a schedule such as R1(A) W2(A) W1(A).');
    var done = {};
    ops.forEach(function (o) {
      if (done[o.t]) throw new Error('T' + o.t + ' has an operation (' + o.s + ') after its ' + (done[o.t] === 'C' ? 'commit' : 'abort') + '.');
      if (o.op === 'C' || o.op === 'A') done[o.t] = o.op;
    });
    return ops;
  };
  function txnList(ops) { var t = []; ops.forEach(function (o) { if (t.indexOf(o.t) < 0) t.push(o.t); }); return t.sort(function (a, b) { return a - b; }); }
  function txnTopo(nodes, edges, cap) {
    var out = [], used = {};
    function rec(acc) {
      if (out.length >= cap) return;
      if (acc.length === nodes.length) { out.push(acc.slice()); return; }
      nodes.forEach(function (n) {
        if (used[n]) return;
        if (edges.some(function (e) { return e[1] === n && !used[e[0]]; })) return;
        used[n] = 1; acc.push(n); rec(acc); acc.pop(); used[n] = 0;
      });
    }
    rec([]); return out;
  }
  function txnCycle(nodes, edges) {
    var col = {}, stack = [], found = null;
    function dfs(u) {
      col[u] = 1; stack.push(u);
      for (var k = 0; k < edges.length && !found; k++) {
        if (edges[k][0] !== u) continue;
        var v = edges[k][1];
        if (col[v] === 1) { found = stack.slice(stack.indexOf(v)).concat([v]); return; }
        if (!col[v]) dfs(v);
      }
      stack.pop(); col[u] = 2;
    }
    nodes.forEach(function (n) { if (!col[n] && !found) dfs(n); });
    return found;
  }
  /* Conflict serializability by the precedence graph. Aborted transactions are left out, as the textbooks do for committed projections. */
  E.conflictSerial = function (s) {
    var all = typeof s === 'string' ? E.txnParse(s) : s, aborted = {};
    all.forEach(function (o) { if (o.op === 'A') aborted[o.t] = 1; });
    var ops = all.filter(function (o) { return (o.op === 'R' || o.op === 'W') && !aborted[o.t]; }), nodes = txnList(all).filter(function (t) { return !aborted[t]; }), edges = [], pairs = [];
    for (var a = 0; a < ops.length; a++) for (var b = a + 1; b < ops.length; b++) {
      var p = ops[a], q = ops[b];
      if (p.t !== q.t && p.x === q.x && (p.op === 'W' || q.op === 'W')) {
        pairs.push([p.s, q.s]);
        if (!edges.some(function (e) { return e[0] === p.t && e[1] === q.t; })) edges.push([p.t, q.t, p.s + ' before ' + q.s]);
      }
    }
    var cyc = txnCycle(nodes, edges), orders = cyc ? [] : txnTopo(nodes, edges, 24);
    return { txns: nodes, edges: edges, conflicts: pairs, conflictCount: pairs.length, cycle: cyc, serializable: !cyc, orders: orders.map(function (o) { return o.map(function (t) { return 'T' + t; }).join(' → '); }), order: orders.length ? orders[0].map(function (t) { return 'T' + t; }).join(' → ') : null, aborted: Object.keys(aborted).map(Number) };
  };
  function txnViewInfo(ops) {
    var last = {}, rf = [], fw = {};
    ops.forEach(function (o) {
      if (o.op === 'R') rf.push([o.t, o.x, last[o.x] === undefined ? 0 : last[o.x]]);
      if (o.op === 'W') { last[o.x] = o.t; fw[o.x] = o.t; }
    });
    return { rf: rf, fw: fw };
  }
  function txnSame(a, b) {
    var ka = Object.keys(a.fw), kb = Object.keys(b.fw);
    if (ka.length !== kb.length || ka.some(function (k) { return a.fw[k] !== b.fw[k]; })) return false;
    var A = a.rf.map(function (r) { return r.join(':'); }).sort(), B = b.rf.map(function (r) { return r.join(':'); }).sort();
    return A.join('|') === B.join('|');
  }
  /* View serializability: try every serial order (up to 7 transactions). Reads-from uses 0 for the initial value. */
  E.viewSerial = function (s) {
    var all = typeof s === 'string' ? E.txnParse(s) : s, aborted = {};
    all.forEach(function (o) { if (o.op === 'A') aborted[o.t] = 1; });
    var ops = all.filter(function (o) { return (o.op === 'R' || o.op === 'W') && !aborted[o.t]; }), nodes = txnList(all).filter(function (t) { return !aborted[t]; });
    if (nodes.length > 7) throw new Error('View serializability is checked for at most 7 transactions.');
    var info = txnViewInfo(ops), found = [], perms = txnTopo(nodes, [], 5040);
    perms.forEach(function (pm) {
      var ser = [];
      pm.forEach(function (t) { ops.forEach(function (o) { if (o.t === t) ser.push(o); }); });
      if (txnSame(info, txnViewInfo(ser))) found.push(pm.map(function (t) { return 'T' + t; }).join(' → '));
    });
    var blind = nodes.filter(function (t) {
      return ops.some(function (o) { return o.t === t && o.op === 'W' && !ops.some(function (r) { return r.t === t && r.op === 'R' && r.x === o.x && r.i < o.i; }); });
    });
    var cs = E.conflictSerial(all);
    return { serializable: found.length > 0, orders: found, order: found[0] || null, conflictSerializable: cs.serializable, blindWriters: blind.map(function (t) { return 'T' + t; }),
      readsFrom: info.rf.map(function (r) { return 'T' + r[0] + ' reads ' + r[1] + ' from ' + (r[2] ? 'T' + r[2] : 'the initial value'); }), finalWrites: Object.keys(info.fw).sort().map(function (k) { return k + ': T' + info.fw[k]; }) };
  };
  /* Recoverable, cascadeless (avoids cascading aborts) and strict. A transaction with no C or A in the schedule has not committed. */
  E.recoverability = function (s) {
    var ops = typeof s === 'string' ? E.txnParse(s) : s, endAt = {}, kind = {};
    ops.forEach(function (o) { if (o.op === 'C' || o.op === 'A') { endAt[o.t] = o.i; kind[o.t] = o.op; } });
    function endedBefore(t, i) { return endAt[t] !== undefined && endAt[t] < i; }
    var lastW = {}, rf = [], rec = true, aca = true, strict = true, why = [];
    ops.forEach(function (o) {
      if (o.op !== 'R' && o.op !== 'W') return;
      var w = lastW[o.x];
      if (w && w.t !== o.t && !(kind[w.t] === 'A' && endedBefore(w.t, o.i))) {
        if (!endedBefore(w.t, o.i)) {
          if (strict) why.push(o.s + ' ' + (o.op === 'R' ? 'reads' : 'overwrites') + ' ' + o.x + ' written by T' + w.t + ', which has not committed yet: not strict.');
          strict = false;
          if (o.op === 'R') { if (aca) why.push(o.s + ' reads uncommitted data of T' + w.t + ': not cascadeless.'); aca = false; }
        }
        if (o.op === 'R') {
          rf.push({ reader: o.t, writer: w.t, item: o.x, at: o.s });
          if (kind[o.t] === 'C' && !(kind[w.t] === 'C' && endAt[w.t] < endAt[o.t])) { rec = false; why.push('T' + o.t + ' read ' + o.x + ' from T' + w.t + ' and commits before T' + w.t + (kind[w.t] === 'A' ? ' aborts' : kind[w.t] === 'C' ? ' commits' : ' ends') + ': not recoverable.'); }
        }
      }
      if (o.op === 'W') lastW[o.x] = { t: o.t, i: o.i };
    });
    var cls = !rec ? 'not recoverable' : !aca ? 'recoverable but not cascadeless' : !strict ? 'cascadeless but not strict' : 'strict';
    return { recoverable: rec, cascadeless: aca, strict: strict, classification: cls, readsFrom: rf.map(function (r) { return 'T' + r.reader + ' reads ' + r.item + ' from T' + r.writer + ' (' + r.at + ')'; }), reasons: why };
  };
  /* Two-phase locking check of one transaction's lock sequence: LS(A) / S(A) shared, LX(A) / X(A) exclusive, U(A) unlock, C commit. */
  E.twoPL = function (seq) {
    var toks = String(seq || '').replace(/[;,]/g, ' ').trim().split(/\s+/).filter(Boolean), held = {}, released = false, lockPoint = null, bad = null, ops = [], commitAt = null, xRelBefore = false, anyRelBefore = false;
    toks.forEach(function (tk, i) {
      var m = /^(LS|LX|S|X|U|UNLOCK|R|W)\s*\(\s*([A-Za-z_]\w*)\s*\)$/i.exec(tk), c = /^(C|COMMIT)$/i.test(tk);
      if (!m && !c) throw new Error('Cannot read “' + tk + '”. Use LS(A), LX(A), U(A), R(A), W(A) and C.');
      if (c) { commitAt = i; ops.push('C'); return; }
      var k = m[1].toUpperCase(), x = m[2];
      if (k === 'S') k = 'LS'; if (k === 'X') k = 'LX'; if (k === 'UNLOCK') k = 'U';
      if (commitAt !== null && k !== 'U') throw new Error('“' + tk + '” comes after the commit; only unlocks may follow it.');
      if (k === 'LS' || k === 'LX') {
        if (held[x] === 'X' || (held[x] === 'S' && k === 'LS')) throw new Error(x + ' is already locked by this transaction.');
        if (released && !bad) bad = tk + ' acquires a lock after an unlock';
        held[x] = k === 'LX' ? 'X' : 'S'; if (!released) lockPoint = i;
      } else if (k === 'U') {
        if (!held[x]) throw new Error('U(' + x + ') unlocks an item that is not locked.');
        if (commitAt === null) { if (held[x] === 'X') xRelBefore = true; anyRelBefore = true; } delete held[x]; released = true;
      } else {
        if (!held[x]) throw new Error(tk + ' needs a lock on ' + x + ' first.');
        if (k === 'W' && held[x] !== 'X') throw new Error(tk + ' needs an exclusive lock on ' + x + '.');
      }
      ops.push(tk);
    });
    var is2pl = !bad;
    var strict = is2pl && commitAt !== null && !xRelBefore, rigorous = is2pl && commitAt !== null && !anyRelBefore;
    return { twoPhase: is2pl, reason: bad || (lockPoint === null ? 'no locks' : 'all locks are acquired before the first unlock'), lockPoint: lockPoint === null ? null : toks[lockPoint], strict: strict, rigorous: rigorous,
      note: commitAt === null ? 'No commit in the sequence, so strict and rigorous 2PL cannot be judged.' : (rigorous ? 'Every lock is held until commit (rigorous, hence also strict).' : strict ? 'Exclusive locks are held until commit (strict), but a shared lock is released earlier.' : is2pl ? 'An exclusive lock is released before commit, so it is basic 2PL only.' : '') };
  };
  /* Basic timestamp ordering (optionally with Thomas' write rule). Timestamps default to the transaction numbers (T1 oldest). */
  E.tsOrder = function (s, tsText, thomas) {
    var ops = (typeof s === 'string' ? E.txnParse(s) : s).filter(function (o) { return o.op === 'R' || o.op === 'W'; }), ts = {}, rts = {}, wts = {}, dead = {}, steps = [], skipped = [];
    txnList(ops).forEach(function (t) { ts[t] = t; });
    String(tsText || '').split(/[,;\s]+/).filter(Boolean).forEach(function (p) {
      var m = /^T?(\d+)\s*=\s*(\d+)$/i.exec(p); if (!m) throw new Error('Write timestamps as T1=5, T2=10.'); ts[+m[1]] = +m[2];
    });
    ops.forEach(function (o) {
      var x = o.x, R = rts[x] || 0, W = wts[x] || 0, T = ts[o.t], act;
      if (dead[o.t]) { skipped.push(o.s); return; }
      if (o.op === 'R') {
        if (T < W) { act = 'rolled back: TS(T' + o.t + ') = ' + T + ' < W-TS(' + x + ') = ' + W; dead[o.t] = 1; }
        else { rts[x] = Math.max(R, T); act = 'allowed; R-TS(' + x + ') = ' + rts[x]; }
      } else {
        if (T < R) { act = 'rolled back: TS(T' + o.t + ') = ' + T + ' < R-TS(' + x + ') = ' + R; dead[o.t] = 1; }
        else if (T < W) {
          if (thomas) act = 'ignored (Thomas write rule): TS(T' + o.t + ') = ' + T + ' < W-TS(' + x + ') = ' + W;
          else { act = 'rolled back: TS(T' + o.t + ') = ' + T + ' < W-TS(' + x + ') = ' + W; dead[o.t] = 1; }
        } else { wts[x] = T; act = 'allowed; W-TS(' + x + ') = ' + T; }
      }
      steps.push(o.s + ': ' + act);
    });
    var items = Object.keys(Object.assign({}, rts, wts)).sort();
    return { steps: steps, rolledBack: Object.keys(dead).map(function (t) { return 'T' + t; }), skipped: skipped, final: items.map(function (x) { return x + ': R-TS ' + (rts[x] || 0) + ', W-TS ' + (wts[x] || 0); }) };
  };
  /* Deadlock prevention: requester asks for an item held by holder. Smaller timestamp = older. */
  E.deadlockPrevent = function (scheme, reqTs, holdTs) {
    var r = +reqTs, h = +holdTs, sc = String(scheme).toLowerCase().replace(/[\s_]/g, '-');
    if (!(r >= 0) || !(h >= 0) || r === h) throw new Error('Give two different timestamps.');
    var older = r < h, res;
    if (sc === 'wait-die') res = older ? { action: 'wait', text: 'The requester is older, so it waits.' } : { action: 'die', text: 'The requester is younger, so it dies (rolls back) and restarts later with its original timestamp.' };
    else if (sc === 'wound-wait') res = older ? { action: 'wound', text: 'The requester is older, so it wounds the holder: the younger holder is rolled back.' } : { action: 'wait', text: 'The requester is younger, so it waits.' };
    else throw new Error('Scheme must be wait-die or wound-wait.');
    res.older = older ? 'requester' : 'holder'; return res;
  };
  /* Log-based recovery. Lines: <T1 start>, <T1, A, 100, 50> (immediate: old, new) or <T1, A, 50> (deferred: new only), <T1 commit>, <T1 abort>, <checkpoint T2, T3> or <checkpoint>. */
  E.logRecover = function (text, mode) {
    var lines = String(text || '').replace(/>\s*</g, '>\n<').split('\n').map(function (l) { return l.trim(); }).filter(Boolean), recs = [], deferred = mode === 'deferred';
    lines.forEach(function (l) {
      var m = /^<\s*(.*?)\s*>$/.exec(l); if (!m) throw new Error('Each log record goes in angle brackets, like <T1 start>: “' + l + '”.');
      var b = m[1], k;
      if ((k = /^T(\d+)\s+(start|commit|abort)$/i.exec(b))) recs.push({ type: k[2].toLowerCase(), t: +k[1] });
      else if ((k = /^checkpoint\s*(.*)$/i.exec(b))) recs.push({ type: 'ckpt', active: (k[1].match(/\d+/g) || []).map(Number) });
      else {
        var p = b.split(',').map(function (x) { return x.trim(); });
        var tm = /^T(\d+)$/i.exec(p[0] || '');
        if (!tm || p.length < 3 || p.length > 4) throw new Error('A write record is <T1, A, old, new> (or <T1, A, new> for deferred update): “' + l + '”.');
        if (deferred && p.length !== 3) throw new Error('Deferred-update records carry only the new value: <T1, A, 50>.');
        if (!deferred && p.length !== 4) throw new Error('Immediate-update records carry the old and new values: <T1, A, 100, 50>.');
        var num = function (v) { return /^-?\d+(\.\d+)?$/.test(v) ? +v : v; };
        recs.push({ type: 'w', t: +tm[1], x: p[1], old: deferred ? null : num(p[2]), nw: num(p[p.length - 1]) });
      }
    });
    var ck = -1; recs.forEach(function (r, i) { if (r.type === 'ckpt') ck = i; });
    var status = {}, started = {}, order = [];
    recs.forEach(function (r) { if (r.type === 'start') { started[r.t] = 1; if (order.indexOf(r.t) < 0) order.push(r.t); status[r.t] = status[r.t] || 'active'; } if (r.type === 'commit') status[r.t] = 'committed'; if (r.type === 'abort') status[r.t] = 'aborted'; if (r.type === 'w' && order.indexOf(r.t) < 0) { order.push(r.t); status[r.t] = status[r.t] || 'active'; } });
    var relevant = {}, ignored = [];
    order.forEach(function (t) {
      var stIdx = -1, endIdx = -1;
      recs.forEach(function (r, i) { if ((r.type === 'start' || r.type === 'w') && r.t === t && stIdx < 0) stIdx = i; if ((r.type === 'commit' || r.type === 'abort') && r.t === t) endIdx = i; });
      if (ck >= 0 && endIdx >= 0 && endIdx < ck && status[t] === 'committed') ignored.push('T' + t); else relevant[t] = 1;
    });
    var redo = order.filter(function (t) { return relevant[t] && status[t] === 'committed'; }), undo = deferred ? [] : order.filter(function (t) { return relevant[t] && status[t] !== 'committed'; }), val = {}, steps = [];
    if (!deferred) for (var i = recs.length - 1; i >= 0; i--) { var r = recs[i]; if (r.type === 'w' && undo.indexOf(r.t) >= 0) { val[r.x] = r.old; steps.push('undo ' + r.x + ' = ' + r.old + ' (T' + r.t + ')'); } }
    recs.forEach(function (r) { if (r.type === 'w' && redo.indexOf(r.t) >= 0) { val[r.x] = r.nw; steps.push('redo ' + r.x + ' = ' + r.nw + ' (T' + r.t + ')'); } });
    var notRedone = deferred ? order.filter(function (t) { return relevant[t] && status[t] !== 'committed'; }) : [];
    return { redo: redo.map(function (t) { return 'T' + t; }), undo: undo.map(function (t) { return 'T' + t; }), ignored: ignored, discarded: notRedone.map(function (t) { return 'T' + t; }), steps: steps,
      values: Object.keys(val).sort().map(function (k) { return k + ' = ' + val[k]; }), checkpoint: ck >= 0 };
  };
  /* Number of schedules: n transactions with k1, k2, … operations. */
  E.scheduleCount = function (lens) {
    var a = (Array.isArray(lens) ? lens : String(lens).split(/[\s,]+/)).filter(function (x) { return x !== ''; }).map(Number);
    if (!a.length || a.some(function (x) { return !(x >= 1) || Math.floor(x) !== x; })) throw new Error('Give the number of operations of each transaction, e.g. 2, 3.');
    function f(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
    var N = a.reduce(function (s, x) { return s + x; }, 0);
    if (N > 170) throw new Error('Too many operations.');
    var total = f(N); a.forEach(function (x) { total /= f(x); });
    return { serial: f(a.length), total: Math.round(total), concurrentNonSerial: Math.round(total) - f(a.length), operations: N };
  };

  /* =============== Data communication (CN.1) =============== */
  var cnR = function (x, d) { var p = Math.pow(10, d == null ? 6 : d); return Math.round(x * p) / p; };
  var cnLog2 = function (x) { return Math.log(x) / Math.LN2; };
  E.wave = function (f, speed) { // f in Hz, speed in m/s (default light in vacuum)
    if (!(f > 0)) throw new Error('Frequency must be positive');
    var v = speed || 3e8;
    return { frequency: f, period: cnR(1 / f, 12), wavelength: cnR(v / f, 9) };
  };
  E.bitBaud = function (bitRate, levels) { // bitRate bps, levels L
    if (!(levels >= 2)) throw new Error('At least 2 signal levels are needed');
    var r = cnLog2(levels);
    return { bitsPerSymbol: cnR(r, 6), baud: cnR(bitRate / r, 6), bitDuration: cnR(1 / bitRate, 12) };
  };
  E.decibel = function (p1, p2) { return cnR(10 * Math.log(p2 / p1) / Math.LN10, 4); };
  E.fromDb = function (db) { return cnR(Math.pow(10, db / 10), 6); };
  E.dbChain = function (list) { // list of dB gains (+) and losses (−)
    var t = list.reduce(function (a, b) { return a + b; }, 0);
    return { total: cnR(t, 4), ratio: cnR(Math.pow(10, t / 10), 6) };
  };
  E.nyquist = function (B, L) {
    if (!(L >= 2)) throw new Error('At least 2 levels are needed');
    return { maxRate: cnR(2 * B * cnLog2(L), 3), bitsPerLevel: cnR(cnLog2(L), 6) };
  };
  E.nyquistLevels = function (B, rate) { // levels needed for a bit rate
    var L = Math.pow(2, rate / (2 * B));
    return { levels: cnR(L, 6), wholeLevels: Math.pow(2, Math.ceil(cnLog2(cnR(L, 9)))) };
  };
  E.shannon = function (B, snr, inDb) {
    var s = inDb ? Math.pow(10, snr / 10) : snr;
    return { snr: cnR(s, 6), snrDb: cnR(10 * Math.log(s) / Math.LN10, 4), capacity: cnR(B * cnLog2(1 + s), 3) };
  };
  var CODES = {
    'nrz-l': 'NRZ-L', 'nrz-i': 'NRZ-I', rz: 'RZ', manchester: 'Manchester', 'diff-manchester': 'Differential Manchester', ami: 'AMI (bipolar)', pseudoternary: 'Pseudoternary'
  };
  E.lineCode = function (bits, scheme, start) { // start: level before the first bit for NRZ-I and differential Manchester ('+' default)
    bits = String(bits).replace(/\s+/g, '');
    if (!/^[01]+$/.test(bits)) throw new Error('Bits must be 0s and 1s');
    if (!CODES[scheme]) throw new Error('Unknown scheme ' + scheme);
    var prev = start || '+', lastOne = '-', lastZero = '-', out = [];
    var inv = function (x) { return x === '+' ? '-' : '+'; };
    for (var i = 0; i < bits.length; i++) {
      var b = bits[i], s;
      if (scheme === 'nrz-l') s = b === '0' ? '+' : '-';                    // Forouzan: 0 positive, 1 negative
      else if (scheme === 'nrz-i') { if (b === '1') prev = inv(prev); s = prev; }   // 1 = invert, 0 = no change
      else if (scheme === 'rz') s = b === '1' ? '+0' : '-0';                 // goes to zero in the middle of every bit
      else if (scheme === 'manchester') s = b === '0' ? '+-' : '-+';         // IEEE 802.3: 0 high-to-low, 1 low-to-high
      else if (scheme === 'diff-manchester') { var first = b === '0' ? inv(prev) : prev; s = first + inv(first); prev = inv(first); }
      else if (scheme === 'ami') { if (b === '1') { lastOne = inv(lastOne); s = lastOne; } else s = '0'; }
      else { if (b === '0') { lastZero = inv(lastZero); s = lastZero; } else s = '0'; }
      out.push(s);
    }
    var flat = out.join(''), changes = 0;
    for (var k = 1; k < flat.length; k++) if (flat[k] !== flat[k - 1]) changes++;
    return { scheme: CODES[scheme], levels: out, text: out.join(' '), changes: changes };
  };
  var B4B5 = ['11110', '01001', '10100', '10101', '01010', '01011', '01110', '01111', '10010', '10011', '10110', '10111', '11010', '11011', '11100', '11101'];
  E.block4b5b = function (bits) {
    bits = String(bits).replace(/\s+/g, '');
    if (!/^[01]+$/.test(bits) || bits.length % 4) throw new Error('Give a whole number of 4-bit groups');
    var g = bits.match(/.{4}/g), c = g.map(function (x) { return B4B5[parseInt(x, 2)]; });
    return { groups: g, codes: c, text: c.join(' '), outBits: c.length * 5, overhead: '25%' };
  };
  E.pcm = function (fmax, n, channels) { // highest frequency Hz, bits per sample
    var fs = 2 * fmax, rate = fs * n * (channels || 1);
    return { samplingRate: fs, levels: Math.pow(2, n), bitRate: rate, minBandwidth: rate / 2, sqnrDb: cnR(6.02 * n + 1.76, 2) };
  };
  E.pcmBits = function (sqnrDb) { var n = Math.ceil((sqnrDb - 1.76) / 6.02 - 1e-9); return { bits: n, levels: Math.pow(2, n), sqnrDb: cnR(6.02 * n + 1.76, 2) }; };
  E.modBandwidth = function (type, o) { // o: {S baud | N bit rate & L, d, df, B analog bandwidth, beta}
    var d = o.d || 0;
    if (type === 'ask' || type === 'psk') return { bandwidth: cnR((1 + d) * o.S, 3) };
    if (type === 'bfsk') return { bandwidth: cnR((1 + d) * o.S + 2 * o.df, 3) };
    if (type === 'qam') { var r = cnLog2(o.L), S = o.N / r; return { bitsPerSymbol: r, baud: cnR(S, 3), bandwidth: cnR((1 + d) * S, 3) }; }
    if (type === 'am') return { bandwidth: 2 * o.B };
    if (type === 'fm' || type === 'pm') return { bandwidth: cnR(2 * (1 + o.beta) * o.B, 3) };
    throw new Error('Unknown modulation ' + type);
  };
  E.fdm = function (n, bw, guard) { return { bandwidth: n * bw + (n - 1) * (guard || 0) }; };
  E.tdm = function (n, rate, bitsPerSlot, framing) { // n inputs at rate bps each, k bits per slot, framing bits per frame
    var k = bitsPerSlot || 1, f = framing || 0, frameRate = rate / k, frameBits = n * k + f;
    return { frameRate: cnR(frameRate, 6), frameDuration: cnR(1 / frameRate, 12), frameBits: frameBits, outputRate: cnR(frameRate * frameBits, 6), slotDuration: cnR(k / (frameRate * frameBits), 12), bitDuration: cnR(1 / (frameRate * frameBits), 12), inputBitDuration: cnR(1 / rate, 12) };
  };
  E.switchDelay = function (o) { // o: {mode, L message bits, R bps, hops links, prop per link s, setup s, P packet payload bits, H header bits}
    var h = o.hops || 1, tp = o.prop || 0, R = o.R;
    if (o.mode === 'circuit') { var t = (o.setup || 0) + o.L / R + h * tp; return { total: cnR(t, 9), transmission: cnR(o.L / R, 9) }; }
    if (o.mode === 'message') { var tm = h * (o.L / R) + h * tp; return { total: cnR(tm, 9), transmission: cnR(o.L / R, 9) }; }
    if (o.mode === 'packet') {
      var np = Math.ceil(o.L / o.P), tpk = (o.P + (o.H || 0)) / R, tt = (h + np - 1) * tpk + h * tp;
      return { packets: np, packetTime: cnR(tpk, 9), total: cnR(tt, 9) };
    }
    throw new Error('Unknown switching mode');
  };
  E.bdp = function (R, delay) { return { bits: cnR(R * delay, 3) }; };
  /* =============== Network basics and models (CN.2) =============== */
  E.topology = function (type, n, opts) {
    opts = opts || {};
    n = Math.floor(Number(n));
    if (!(n >= 2)) throw new Error('Need at least 2 nodes');
    if (type === 'mesh') return { type: 'mesh', nodes: n, links: n * (n - 1) / 2, portsPerNode: n - 1, maxHops: 1, spof: false };
    if (type === 'star') return { type: 'star', nodes: n, links: n, portsPerNode: 1, hubPorts: n, maxHops: 2, spof: true };
    if (type === 'bus') return { type: 'bus', nodes: n, links: 1, dropLines: n, terminators: 2, portsPerNode: 1, maxHops: 1, spof: true };
    if (type === 'ring') return { type: 'ring', nodes: n, links: n, portsPerNode: 2, maxHops: n - 1, bidirMaxHops: Math.floor(n / 2), spof: true };
    if (type === 'dual-ring') return { type: 'dual-ring', nodes: n, links: 2 * n, portsPerNode: 4, maxHops: Math.floor(n / 2), spof: false };
    if (type === 'tree') return { type: 'tree', nodes: n, links: n - 1, portsPerNode: null, maxHops: opts.height ? 2 * opts.height : null, spof: true };
    if (type === 'partial-mesh') {
      var full = n * (n - 1) / 2, rem = Math.max(0, Math.floor(Number(opts.removed || 0)));
      if (rem > full - (n - 1)) throw new Error('Too many links removed to stay connected');
      return { type: 'partial-mesh', nodes: n, links: full - rem, savedLinks: rem, spof: false };
    }
    throw new Error('Unknown topology ' + type);
  };
  E.encap = function (payloadBytes, headers, mss) {
    var payload = Number(payloadBytes);
    if (!(payload >= 0)) throw new Error('Payload must be non-negative');
    var hList = Array.isArray(headers) ? headers : (headers && typeof headers === 'object' ? [headers.app || 0, headers.transport || 0, headers.network || 0, headers.datalink || 0] : [20, 20, 18]);
    var headerPerFrame = hList.reduce(function (a, b) { return a + Number(b || 0); }, 0);
    var frames = mss && mss > 0 ? Math.max(1, Math.ceil(payload / mss)) : 1;
    var totalOverhead = frames * headerPerFrame;
    var totalBytes = payload + totalOverhead;
    return {
      payload: payload,
      frames: frames,
      headerPerFrame: headerPerFrame,
      totalOverhead: totalOverhead,
      totalBytes: totalBytes,
      overheadPct: totalBytes ? cnR(100 * totalOverhead / totalBytes, 2) : 0,
      efficiencyPct: totalBytes ? cnR(100 * payload / totalBytes, 2) : 0
    };
  };
  var OSI_LAYERS = [
    { number: 1, name: 'Physical', pdu: 'Bit', tcpip4: 'Network Access', tcpip5: 'Physical', addressing: 'None (raw signal)', delivery: 'Bit-by-bit over medium' },
    { number: 2, name: 'Data Link', pdu: 'Frame', tcpip4: 'Network Access', tcpip5: 'Data Link', addressing: 'Physical (MAC, 48-bit)', delivery: 'Node-to-node (hop-to-hop)' },
    { number: 3, name: 'Network', pdu: 'Packet', tcpip4: 'Internet', tcpip5: 'Network', addressing: 'Logical (IPv4 32-bit / IPv6 128-bit)', delivery: 'Host-to-host (source to destination)' },
    { number: 4, name: 'Transport', pdu: 'Segment', tcpip4: 'Transport', tcpip5: 'Transport', addressing: 'Port (service-point, 16-bit)', delivery: 'Process-to-process (end-to-end)' },
    { number: 5, name: 'Session', pdu: 'Data', tcpip4: 'Application', tcpip5: 'Application', addressing: 'Session token / ID', delivery: 'Dialog control and synchronisation' },
    { number: 6, name: 'Presentation', pdu: 'Data', tcpip4: 'Application', tcpip5: 'Application', addressing: 'Format / encoding', delivery: 'Translation, encryption, compression' },
    { number: 7, name: 'Application', pdu: 'Data', tcpip4: 'Application', tcpip5: 'Application', addressing: 'Application-specific (URL, email)', delivery: 'User and network services' }
  ];
  E.osiLayer = function (q) {
    if (typeof q === 'number' || /^\d+$/.test(String(q).trim())) {
      var idx = Number(q) - 1;
      if (idx < 0 || idx > 6) throw new Error('OSI layer must be 1 to 7');
      return Object.assign({}, OSI_LAYERS[idx]);
    }
    var s = String(q || '').trim().toLowerCase();
    var hit = OSI_LAYERS.find(function (l) { return l.name.toLowerCase() === s || l.name.toLowerCase().indexOf(s) === 0; });
    if (!hit) throw new Error('Unknown OSI layer ' + q);
    return Object.assign({}, hit);
  };
  E.domains = function (spec) {
    spec = spec || {};
    if (Array.isArray(spec.routerBranches)) {
      var cd = 0, bd = 0;
      spec.routerBranches.forEach(function (b) {
        var t = b.type || 'host', h = Math.max(0, Math.floor(Number(b.hosts || 0))), v = Math.max(1, Math.floor(Number(b.vlans || 1)));
        if (t === 'host' || t === 'hub') { cd += 1; bd += 1; }
        else if (t === 'switch' || t === 'bridge') { cd += h + 1; bd += 1; }
        else if (t === 'vlan-switch') { cd += h + 1; bd += v; }
        else throw new Error('Unknown branch type ' + t);
      });
      return { collisionDomains: cd, broadcastDomains: bd };
    }
    if (Array.isArray(spec.switches)) {
      var totalHosts = spec.switches.reduce(function (a, b) { return a + Math.max(0, Math.floor(Number(b || 0))); }, 0);
      var interLinks = Math.max(0, spec.switches.length - 1);
      return { collisionDomains: totalHosts + interLinks, broadcastDomains: Math.max(1, Math.floor(Number(spec.vlans || 1))) };
    }
    var dev = String(spec.device || '').toLowerCase(), p = Math.max(1, Math.floor(Number(spec.ports || 1)));
    if (dev === 'hub' || dev === 'repeater') return { collisionDomains: 1, broadcastDomains: 1 };
    if (dev === 'bridge' || dev === 'switch') return { collisionDomains: p, broadcastDomains: 1 };
    if (dev === 'vlan-switch') return { collisionDomains: p, broadcastDomains: Math.max(1, Math.floor(Number(spec.vlans || 1))) };
    if (dev === 'router') return { collisionDomains: p, broadcastDomains: p };
    throw new Error('Unknown device ' + dev);
  };
  E.switchTable = function (frames, initialTable) {
    var table = Object.assign({}, initialTable || {}), steps = [], floods = 0, forwards = 0, filters = 0;
    (frames || []).forEach(function (f) {
      var src, dst, port;
      if (typeof f === 'string') {
        var m = f.trim().match(/^([^-\s]+)\s*->\s*([^@\s]+)\s*@\s*(\d+)$/);
        if (!m) throw new Error('Write each frame as SRC->DST@PORT: ' + f);
        src = m[1]; dst = m[2]; port = Number(m[3]);
      } else { src = f.src; dst = f.dst; port = Number(f.port); }
      var learned = table[src] !== port;
      table[src] = port;
      var action, outPort;
      if (dst.toUpperCase() === 'BCAST' || dst.toUpperCase() === 'FF:FF:FF:FF:FF:FF') { action = 'flood'; outPort = 'all-except-' + port; floods++; }
      else if (table[dst] == null) { action = 'flood'; outPort = 'all-except-' + port; floods++; }
      else if (table[dst] === port) { action = 'filter'; outPort = 'drop'; filters++; }
      else { action = 'forward'; outPort = String(table[dst]); forwards++; }
      steps.push({ src: src, dst: dst, inPort: port, learned: learned, action: action, outPort: outPort });
    });
    return { steps: steps, table: table, floods: floods, forwards: forwards, filters: filters };
  };
  var NET_DEVICES = {
    repeater: { name: 'Repeater', layer: 1, addressUsed: 'None', splitsCollision: false, splitsBroadcast: false, translatesProtocol: false },
    hub: { name: 'Hub', layer: 1, addressUsed: 'None', splitsCollision: false, splitsBroadcast: false, translatesProtocol: false },
    bridge: { name: 'Bridge', layer: 2, addressUsed: 'MAC', splitsCollision: true, splitsBroadcast: false, translatesProtocol: false },
    switch: { name: 'Switch (L2)', layer: 2, addressUsed: 'MAC', splitsCollision: true, splitsBroadcast: false, translatesProtocol: false },
    router: { name: 'Router', layer: 3, addressUsed: 'IP', splitsCollision: true, splitsBroadcast: true, translatesProtocol: false },
    gateway: { name: 'Gateway', layer: 7, addressUsed: 'All layers', splitsCollision: true, splitsBroadcast: true, translatesProtocol: true },
    wap: { name: 'Wireless Access Point', layer: 2, addressUsed: 'MAC', splitsCollision: false, splitsBroadcast: false, translatesProtocol: false },
    modem: { name: 'Modem', layer: 1, addressUsed: 'None', splitsCollision: false, splitsBroadcast: false, translatesProtocol: false },
    nic: { name: 'Network Interface Card', layer: 2, addressUsed: 'MAC', splitsCollision: false, splitsBroadcast: false, translatesProtocol: false }
  };
  E.deviceInfo = function (name) {
    var k = String(name || '').trim().toLowerCase();
    if (!NET_DEVICES[k]) throw new Error('Unknown network device ' + name);
    return Object.assign({}, NET_DEVICES[k]);
  };
  /* =============== Test scoring =============== */
  // responses[i]: null/undefined = no response (blank), 'E' = Option E (not attempted), number = chosen option
  E.scoreTest = function (questions, responses, scheme) {
    scheme = scheme || {}; var pos = scheme.pos == null ? 1 : scheme.pos, neg = scheme.neg || 0, blankNeg = scheme.blankNeg || 0;
    var r = { marks: 0, max: 0, correct: 0, wrong: 0, blank: 0, optionE: 0, attempted: 0, sections: {} };
    questions.forEach(function (q, i) {
      var sec = q.section || 'All', S = r.sections[sec] = r.sections[sec] || { marks: 0, max: 0, correct: 0, wrong: 0, blank: 0, total: 0 };
      var a = responses[i], m = 0;
      r.max += pos; S.max += pos; S.total++;
      if (a === 'E') { r.optionE++; S.blank++; }
      else if (a === null || a === undefined) { r.blank++; S.blank++; m = scheme.optionE ? -blankNeg : 0; }
      else if (a === q.answer) { r.correct++; S.correct++; m = pos; }
      else { r.wrong++; S.wrong++; m = -neg; }
      r.marks += m; S.marks += m;
    });
    r.attempted = r.correct + r.wrong;
    r.accuracy = r.attempted ? r.correct / r.attempted : 0;
    r.marks = Math.round(r.marks * 100) / 100;
    Object.keys(r.sections).forEach(function (k) { r.sections[k].marks = Math.round(r.sections[k].marks * 100) / 100; });
    return r;
  };
})();
