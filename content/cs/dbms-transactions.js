/* FULL CHAPTER — Transactions, concurrency control and recovery: the transaction concept and ACID; transaction states;
   the problems of concurrent execution (lost update, dirty read, unrepeatable read, incorrect summary, phantom);
   schedules and counting them; conflict serializability with the precedence graph; view serializability and blind
   writes; recoverable, cascadeless and strict schedules; lock-based concurrency control (shared and exclusive locks,
   two-phase locking and its strict and rigorous forms, lock conversion); deadlock handling (wait-for graph, wait-die,
   wound-wait, timeouts); timestamp ordering and Thomas' write rule, with validation and multiversion schemes; SQL
   isolation levels; and recovery (failure types, the log, write-ahead logging, deferred and immediate update, undo and
   redo, checkpoints, shadow paging). Covers syllabus chapter DB.6 (STET Paper II and BPSC TRE CS units on DBMS:
   transaction processing, concurrency control and recovery).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("DBMS transactions chapter") with the transaction engines in app/js/engines.js. Practice questions
   are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';
function cell(x, y, w, h, s, fill, o) { o = o || {}; return rect(x, y, w, h, fill || 'var(--surface)', 2) + t(x + w / 2, y + h / 2 + 4, s, { anchor: 'middle', size: o.size || 12, bold: o.bold, mono: o.mono }); }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
function curve(d, x1, y1, x2, y2, col, dash) { return '<path d="' + d + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (col ? 2 : 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>' + head(x1, y1, x2, y2, col); }
var stateSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Transaction state diagram. A transaction starts Active. When its last statement has run it becomes Partially committed. If the changes are safely recorded it becomes Committed. From Active or Partially committed an error or a failure makes it Failed. A failed transaction is rolled back and becomes Aborted; it may then be restarted as a new transaction or killed. Committed and Aborted both lead to Terminated." style="' + S + '">';
  var B = { act: [30, 100, 'Active'], pc: [220, 30, 'Partially committed'], com: [440, 30, 'Committed'], fail: [220, 170, 'Failed'], ab: [440, 170, 'Aborted'], term: [600, 100, 'Terminated'] };
  function box(k, fill) { var b = B[k], w = k === 'pc' ? 160 : k === 'term' ? 72 : 120; return rect(b[0], b[1], w, 44, fill || 'var(--surface)', 8) + t(b[0] + w / 2, b[1] + 27, b[2], { anchor: 'middle', size: k === 'term' ? 11 : 13, bold: true }); }
  o += box('act', HI) + box('pc') + box('com', OK) + box('fail', DIM) + box('ab', DIM) + box('term');
  o += arrow(150, 112, 220, 62) + t(40, 70, 'last statement', { size: 11 }) + t(40, 84, 'executed', { size: 11 });
  o += arrow(380, 52, 440, 52) + t(410, 24, 'output written', { anchor: 'middle', size: 11 });
  o += arrow(150, 132, 220, 182) + t(132, 176, 'error', { size: 11 });
  o += arrow(300, 74, 300, 170) + t(306, 128, 'failure before', { size: 11 }) + t(306, 142, 'commit record', { size: 11 });
  o += arrow(340, 192, 440, 192) + t(390, 186, 'roll back', { anchor: 'middle', size: 11 });
  o += arrow(560, 52, 610, 100) + arrow(560, 192, 610, 144);
  o += t(500, 236, 'restart (as a new transaction) or kill', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();
var precSvg = (function () {
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="Precedence graph of the schedule R2(A) R1(B) W2(A) R3(A) W1(B) W3(B) W2(B). Nodes T1, T2 and T3. Edges: T1 to T2 because R1(B) comes before W2(B); T1 to T3 because R1(B) comes before W3(B); T2 to T3 because W2(A) comes before R3(A); T3 to T2 because W3(B) comes before W2(B). T2 and T3 form a cycle, so the schedule is not conflict serializable." style="' + S + '">';
  o += t(340, 22, 'R2(A)  R1(B)  W2(A)  R3(A)  W1(B)  W3(B)  W2(B)', { anchor: 'middle', size: 13, mono: true, bold: true });
  var N = { 1: [90, 150], 2: [340, 80], 3: [340, 220] };
  function node(k, hot) { return '<circle cx="' + N[k][0] + '" cy="' + N[k][1] + '" r="26" fill="' + (hot ? HI : 'var(--surface)') + '" stroke="var(--ink2)"/>' + t(N[k][0], N[k][1] + 5, 'T' + k, { anchor: 'middle', size: 14, bold: true }); }
  o += arrow(114, 140, 315, 88) + t(170, 100, 'R1(B) → W2(B)', { size: 11, mono: true });
  o += arrow(114, 160, 315, 212) + t(160, 214, 'R1(B) → W3(B)', { size: 11, mono: true });
  o += curve('M358,104 Q392,150 358,196', 380, 168, 358, 196, ACC) + t(384, 154, 'W2(A) → R3(A)', { size: 11, mono: true, fill: ACC });
  o += curve('M322,196 Q288,150 322,104', 300, 132, 322, 104, ACC) + t(292, 154, 'W3(B) → W2(B)', { anchor: 'end', size: 11, mono: true, fill: ACC });
  o += node(1) + node(2, 1) + node(3, 1);
  o += rect(500, 110, 168, 80, 'var(--surface)', 6) + t(584, 134, 'Cycle T2 → T3 → T2', { anchor: 'middle', size: 12, bold: true, fill: ACC }) + t(584, 154, 'not conflict', { anchor: 'middle', size: 12 }) + t(584, 172, 'serializable', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();
var classSvg = (function () {
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="Two families of schedules drawn as nested boxes. Left, by serializability: all schedules contain view serializable schedules, which contain conflict serializable schedules, which contain serial schedules. A schedule that is view but not conflict serializable always has a blind write. Right, by recoverability: all schedules contain recoverable schedules, which contain cascadeless schedules, which contain strict schedules; a serial schedule in which every transaction commits is strict." style="' + S + '">';
  function nest(x, title, labels) {
    var s = t(x + 155, 22, title, { anchor: 'middle', size: 13, bold: true });
    labels.forEach(function (l, i) { var p = i * 26; s += rect(x + p, 36 + p, 310 - 2 * p, 220 - 2 * p, i === labels.length - 1 ? OK : i === 0 ? 'var(--surface)' : DIM, 8) + t(x + 155, 56 + p, l, { anchor: 'middle', size: 12, bold: i === labels.length - 1 }); });
    return s;
  }
  o += nest(12, 'Serializability', ['All schedules', 'View serializable', 'Conflict serializable', 'Serial']);
  o += nest(356, 'Recoverability', ['All schedules', 'Recoverable', 'Cascadeless (ACA)', 'Strict']);
  o += t(167, 200, 'view − conflict ⇒ blind writes', { anchor: 'middle', size: 11, fill: ACC });
  o += t(511, 200, 'serial + commits ⇒ strict', { anchor: 'middle', size: 11, fill: ACC });
  return o + '</svg>';
})();
var tplSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Number of locks held by a transaction against time under two-phase locking. In the growing phase the count only rises as locks are acquired. The peak is the lock point, when the last lock is acquired. In the shrinking phase the count only falls. Under basic 2PL locks may be released before commit. Under strict 2PL the exclusive locks are all held until commit and released together; under rigorous 2PL every lock is held until commit." style="' + S + '">';
  o += line(60, 200, 640, 200, 'var(--ink2)', 1.6) + head(60, 200, 646, 200) + line(60, 200, 60, 30, 'var(--ink2)', 1.6) + head(60, 200, 60, 24);
  o += t(650, 218, 'time', { anchor: 'end', size: 11 }) + t(66, 26, 'locks held', { size: 11 });
  o += '<path d="M60,200 L110,200 L110,170 L170,170 L170,130 L230,130 L230,90 L290,90 L290,60 L340,60 L340,100 L400,100 L400,140 L460,140 L460,200" stroke="' + ACC + '" stroke-width="2.4" fill="none"/>';
  o += '<path d="M340,60 L560,60 L560,200" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="6 4" fill="none"/>';
  o += '<circle cx="315" cy="60" r="5" fill="' + ACC + '"/>' + t(315, 48, 'lock point', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(190, 222, 'growing phase: acquire only', { anchor: 'middle', size: 12 }) + t(400, 222, 'shrinking: release only', { anchor: 'middle', size: 12 });
  o += line(560, 200, 560, 236, 'var(--ink2)') + t(560, 246, 'commit', { anchor: 'middle', size: 11, bold: true });
  o += t(470, 52, 'strict / rigorous 2PL: hold until commit', { size: 11 });
  return o + '</svg>';
})();
var waitSvg = (function () {
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="Deadlock prevention with timestamps, where a smaller timestamp means an older transaction. When an older transaction requests an item held by a younger one: under wait-die the older one waits; under wound-wait the older one wounds the younger, which is rolled back. When a younger transaction requests an item held by an older one: under wait-die the younger one dies, that is, it is rolled back and restarted with the same timestamp; under wound-wait the younger one waits. In both schemes only one direction of waiting is allowed, so no cycle can form. On the right, a wait-for graph with T1 waiting for T2, T2 for T3 and T3 for T1 has a cycle, which means deadlock." style="' + S + '">';
  o += cell(10, 30, 190, 40, 'Requester asks holder', DIM, { bold: true }) + cell(200, 30, 120, 40, 'wait-die', DIM, { bold: true }) + cell(320, 30, 120, 40, 'wound-wait', DIM, { bold: true });
  o += cell(10, 70, 190, 50, 'older asks younger') + cell(200, 70, 120, 50, 'older waits', OK) + cell(320, 70, 120, 50, 'younger rolled back', HI, { size: 11 });
  o += cell(10, 120, 190, 50, 'younger asks older') + cell(200, 120, 120, 50, 'younger dies', HI) + cell(320, 120, 120, 50, 'younger waits', OK);
  o += t(225, 200, 'Only one direction of waiting is ever allowed,', { anchor: 'middle', size: 12 }) + t(225, 218, 'so no cycle of waits can form. A restarted', { anchor: 'middle', size: 12 }) + t(225, 236, 'transaction keeps its old timestamp: no starvation.', { anchor: 'middle', size: 12 });
  var P = { 1: [520, 70], 2: [640, 150], 3: [520, 210] };
  o += t(580, 26, 'Wait-for graph', { anchor: 'middle', size: 13, bold: true });
  o += arrow(544, 80, 616, 138, ACC) + arrow(616, 162, 544, 202, ACC) + arrow(520, 186, 520, 96, ACC);
  [1, 2, 3].forEach(function (k) { o += '<circle cx="' + P[k][0] + '" cy="' + P[k][1] + '" r="22" fill="var(--surface)" stroke="var(--ink2)"/>' + t(P[k][0], P[k][1] + 5, 'T' + k, { anchor: 'middle', size: 13, bold: true }); });
  o += t(482, 150, 'cycle =', { anchor: 'middle', size: 12, fill: ACC }) + t(482, 166, 'deadlock', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  return o + '</svg>';
})();
var logSvg = (function () {
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="Recovery with a checkpoint. A time line runs left to right with a checkpoint at time Tc and a crash at time Tf. T1 starts and commits before the checkpoint, so it needs nothing. T2 starts before the checkpoint and commits after it but before the crash, so it is redone. T3 starts before the checkpoint and is still running at the crash, so it is undone. T4 starts and commits after the checkpoint, so it is redone. T5 starts after the checkpoint and is still running at the crash, so it is undone." style="' + S + '">';
  var ck = 300, cr = 600;
  o += line(40, 228, 650, 228, 'var(--ink2)', 1.6) + head(40, 228, 656, 228);
  o += line(ck, 20, ck, 236, 'var(--ink2)', 1.6, true) + t(ck, 252, 'checkpoint', { anchor: 'middle', size: 12, bold: true });
  o += line(cr, 20, cr, 236, ACC, 2) + t(cr, 252, 'crash', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  var T = [['T1', 60, 230, true, 'nothing'], ['T2', 120, 470, true, 'redo'], ['T3', 200, cr, false, 'undo'], ['T4', 360, 540, true, 'redo'], ['T5', 420, cr, false, 'undo']];
  T.forEach(function (r, i) {
    var y = 40 + i * 38;
    o += t(30, y + 5, r[0], { size: 13, bold: true });
    o += line(r[1], y, r[2], y, r[3] ? 'var(--ink)' : 'var(--ink2)', 3, !r[3]);
    o += '<circle cx="' + r[1] + '" cy="' + y + '" r="4" fill="var(--ink)"/>';
    if (r[3]) o += rect(r[2] - 5, y - 6, 10, 12, OK, 2);
    o += t(640, y + 5, r[4], { anchor: 'end', size: 12, bold: r[4] !== 'nothing', fill: r[4] === 'undo' ? ACC : 'var(--ink)' });
  });
  o += t(470, 22, '■ = commit record in the log', { anchor: 'middle', size: 11 });
  return o + '</svg>';
})();
BEA.reg.lesson({
  id: 'cs-dbms-transactions', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 420,
  title: 'Transactions, Concurrency Control and Recovery: ACID, Schedules, Serializability, Recoverability, Locking, Deadlocks, Timestamps, Isolation Levels and Log-Based Recovery',
  sources: [{ label: 'Silberschatz, Korth & Sudarshan, Database System Concepts (transactions; concurrency control; recovery system)' }, { label: 'Elmasri & Navathe, Fundamentals of Database Systems (introduction to transaction processing; concurrency control techniques; database recovery techniques)' }, { label: 'Ramakrishnan & Gehrke, Database Management Systems (overview of transaction management; concurrency control; crash recovery)' }, { label: 'ISO/IEC 9075 SQL standard isolation levels as described in the textbooks above; MySQL Reference Manual (InnoDB default isolation level)' }],
  verifiedNote: 'Standard textbook material. Every serializability, recoverability, locking, timestamp, schedule-count and recovery answer marked with an engine is computed by the app’s transaction engines and recomputed by the tests. Where textbooks use different words for the same idea (cascadeless = avoids cascading aborts, ACA; deferred = NO-UNDO/REDO; immediate = UNDO/REDO) both are given. No previous-year questions are quoted; practice questions are AI-generated and labelled.',
  intro: {
    about: 'A database is used by many people at once and must survive power cuts and crashes. This chapter explains how a DBMS keeps data correct in both situations. It starts with the transaction, the unit of work that must happen completely or not at all, and its ACID properties. It then shows what goes wrong when transactions run at the same time without control, defines schedules and the tests that decide whether a schedule is safe (conflict and view serializability, recoverability), and explains the two main families of concurrency control: locking with two-phase locking, and timestamp ordering. Deadlocks, SQL isolation levels and log-based recovery with undo, redo and checkpoints complete the picture.',
    why: 'Exam questions on this chapter are mostly numerical in disguise: draw the precedence graph and decide serializability, find an equivalent serial order, classify a schedule as recoverable, cascadeless or strict, check whether a transaction follows two-phase locking, decide wait-die or wound-wait, trace timestamp ordering, or list which transactions are redone and undone after a crash. Each has a short, mechanical method, and this chapter drills each one with checked examples.',
    outcomes: ['State the ACID properties and which DBMS component ensures each.', 'Draw the transaction state diagram and trace a transaction through it.', 'Recognise lost update, dirty read, unrepeatable read, incorrect summary and phantom in a schedule.', 'Count serial and total schedules of given transactions.', 'Decide conflict serializability with a precedence graph and list every equivalent serial order.', 'Decide view serializability and explain the role of blind writes.', 'Classify schedules as recoverable, cascadeless or strict, and explain cascading rollback.', 'Check basic, strict and rigorous two-phase locking and find the lock point.', 'Apply wait-die and wound-wait, and detect deadlock with a wait-for graph.', 'Trace basic timestamp ordering with and without Thomas’ write rule.', 'Match SQL isolation levels to the anomalies they allow.', 'Recover from a crash with an undo/redo log and a checkpoint.'],
    prereq: ['DB.4 SQL: COMMIT, ROLLBACK and SAVEPOINT', 'Directed graphs and cycles (DS.5), used for precedence and wait-for graphs', 'Deadlock in operating systems (OS.3), which is closely related']
  },
  topics: [
  { id: 's1', title: '1. The transaction and the ACID properties', level: 1, blocks: [
    { t: 'p', text: 'A **transaction** is a sequence of database operations that together do one logical job and must be treated as a single unit. Moving ₹500 from account A to account B is one transaction, although it needs two updates. Booking a railway seat is one transaction: it checks availability, marks the seat taken and records the passenger. In SQL a transaction begins with START TRANSACTION (or implicitly with the first statement) and ends with COMMIT (keep everything) or ROLLBACK (undo everything).' },
    { t: 'p', text: 'To reason about transactions we look only at how they touch data. **read(X)** copies item X from the database into a local variable of the transaction; **write(X)** copies the local value back to the database. Everything else (adding, comparing) happens in local variables and is invisible to other transactions. We write R1(A) for “transaction T1 reads A” and W2(B) for “T2 writes B”, and C1 or A1 for T1’s commit or abort. This short notation is used in every exam question on schedules.' },
    { t: 'code', lang: 'text', title: 'T1: transfer ₹500 from A to B', code: 'read(A)\nA := A − 500\nwrite(A)\nread(B)\nB := B + 500\nwrite(B)\ncommit' },
    { t: 'p', text: 'A correct DBMS guarantees four properties for every transaction, remembered as **ACID**:' },
    { t: 'table', title: 'The ACID properties', head: ['Property', 'Meaning', 'Who ensures it'], rows: [
      ['**Atomicity**', 'all operations of the transaction happen, or none of them do; there is no half-done transaction', 'recovery manager (undo using the log)'],
      ['**Consistency**', 'a transaction that starts in a consistent state (all rules hold) ends in a consistent state, if it runs alone', 'the application programmer, helped by integrity constraints'],
      ['**Isolation**', 'although transactions run at the same time, each behaves as if it ran alone; others never see its half-done state', 'concurrency-control manager (locks, timestamps)'],
      ['**Durability**', 'once a transaction commits, its changes survive any later failure, even a crash a moment later', 'recovery manager (redo using the log on stable storage)']] },
    { t: 'callout', kind: 'analogy', text: 'Think of an ATM withdrawal. Atomicity: you never lose money from your account without getting the cash. Consistency: the bank’s books still balance afterwards. Isolation: your spouse withdrawing at another ATM at the same moment cannot make the balance go wrong. Durability: once the slip says “done”, a power cut at the bank does not bring the money back.' },
    { t: 'example', n: '1.1', level: 1, title: 'What each property protects in a transfer',
      problem: 'A = ₹2000 and B = ₹3000. T1 transfers ₹500 from A to B as above. (a) The system crashes after write(A) but before write(B). What do the accounts show, and which property is broken? (b) Which property is checked by “A + B is the same before and after”?',
      steps: ['(a) write(A) stored 1500; write(B) never happened, so B is still 3000.', 'A + B = 4500 instead of 5000: ₹500 has vanished. The transaction is half done, which breaks **atomicity**.', 'On restart, the recovery manager undoes write(A) using the old value 2000 kept in the log.', '(b) “A + B stays 5000” is the consistency rule of this transaction. If T1 runs completely and alone, it holds: 1500 + 3500 = 5000.'],
      answer: '(a) A = 1500, B = 3000: atomicity is broken until recovery restores A = 2000. (b) Consistency.', verify: 'After either outcome (undo or full completion) A + B = 5000 ✓.' },
    { t: 'example', n: '1.2', level: 1, title: 'Naming the property',
      problem: 'Which ACID property is at stake in each case? (a) A report reads A after T1’s write(A) but before its write(B) and shows a total of ₹4500. (b) T1 commits, the screen shows “Transfer successful”, and a power cut follows one second later. (c) A programmer’s transfer code subtracts ₹500 from A but adds ₹50 to B.',
      steps: ['(a) Another transaction saw T1’s half-done state: **isolation**.', '(b) A committed change must survive the power cut: **durability** (the log is forced to disk before “successful” is shown).', '(c) The transaction itself is wrong; even run alone it breaks A + B = constant: **consistency**, the programmer’s responsibility.'],
      answer: '(a) Isolation, (b) Durability, (c) Consistency.', verify: 'Atomicity and durability belong to recovery, isolation to concurrency control, consistency to the programmer ✓.' },
    { t: 'p', text: 'Why allow transactions to run at the same time at all? Because a serial, one-at-a-time system would waste the machine. While one transaction waits for a disk read, the CPU could serve another; a short balance enquiry should not wait behind a long monthly report. Concurrent execution gives **higher throughput** (more transactions per second) and **lower average response time**. The price is the risk of interference, which the rest of the chapter controls.' },
    { t: 'hinglish', text: 'Transaction = ek kaam jo poora ho ya bilkul na ho, jaise A se B mein paise bhejna. ACID: Atomicity (sab ya kuch nahi, recovery sambhalta hai), Consistency (rules toot-te nahi, programmer ki zimmedari), Isolation (saath chalne par bhi ek-doosre ka adha kaam na dikhe, concurrency control), Durability (commit ke baad crash ho tab bhi data bacha rahe, log se redo).' },
    { t: 'check', id: 's1c', q: { type: 'mcq', q: 'Which DBMS component is mainly responsible for isolation?', options: ['Recovery manager', 'Concurrency-control manager', 'Query optimiser', 'Application programmer'], answer: 1, explain: 'Isolation is achieved by locking or timestamp ordering in the concurrency-control manager.' } }
  ] },
  { id: 's2', title: '2. Transaction states, commit and abort', level: 1, blocks: [
    { t: 'p', text: 'During its life a transaction passes through a small number of **states**. The state diagram is a favourite question, so learn the arrows as well as the names.' },
    { t: 'svg', title: 'Transaction state diagram', svg: stateSvg, caption: 'Partially committed is not yet committed: a failure there still leads to Failed and Aborted.' },
    { t: 'table', title: 'The states', head: ['State', 'What it means'], rows: [
      ['Active', 'the initial state; the transaction is executing its reads and writes'],
      ['Partially committed', 'its last statement has executed, but its changes may still be only in main-memory buffers'],
      ['Committed', 'enough information (the commit record in the log) is on stable storage that the changes can never be lost'],
      ['Failed', 'normal execution cannot continue: a logical error, a deadlock victim choice, a constraint violation or a system failure'],
      ['Aborted', 'the transaction has been rolled back and the database restored to its state before the transaction began'],
      ['Terminated', 'the transaction has left the system, either committed or aborted']] },
    { t: 'p', text: 'After a transaction is aborted, the system has two choices. It can **restart** it as a new transaction, which makes sense when the failure was not the transaction’s fault (a hardware problem, or being chosen as a deadlock victim). Or it can **kill** it, when the failure was an internal logical error (bad input, a missing record) that would simply happen again.' },
    { t: 'p', text: 'Two more terms. A **committed** transaction cannot be undone by a rollback; if its effect was wrong, the only remedy is a new **compensating transaction** (for a wrong transfer, a reverse transfer). And a transaction may perform **observable external writes**, such as printing a ticket or dispensing cash, which no rollback can take back. Systems therefore delay such external actions until after the commit.' },
    { t: 'example', n: '2.1', level: 1, title: 'Tracing the states',
      problem: 'Give the sequence of states for: (a) a transfer that completes normally; (b) a transfer whose last statement executes, after which the power fails before the commit record reaches the disk; (c) a booking that finds no seat free and is rolled back by the program.',
      steps: ['(a) Active → Partially committed → Committed → Terminated.', '(b) Active → Partially committed → Failed → Aborted → Terminated. Partially committed changes are still undone.', '(c) Active → Failed (logical error) → Aborted → Terminated; it should be killed, not restarted, since a restart would fail again.'],
      answer: 'As listed in the steps.', verify: 'Only Committed and Aborted lead to Terminated ✓.' },
    { t: 'example', n: '2.2', level: 2, title: 'Commit is a point in time',
      problem: 'A transaction updates 1000 rows. Its changes are in buffers in main memory. When exactly does it become committed, and why does the DBMS not write all 1000 changed pages to disk at that moment?',
      steps: ['It becomes committed when its **commit record** is written to the log on stable storage (after all its log records).', 'The changed data pages may be written to disk later, at the buffer manager’s convenience.', 'If the system crashes before that, the log has the new values, and recovery **redoes** them. Writing one log record is much faster than writing 1000 scattered pages.'],
      answer: 'At the moment its commit log record reaches stable storage; the pages can follow later because the log allows redo.', verify: 'This is the write-ahead logging idea of section 12 ✓.' },
    { t: 'hinglish', text: 'States: Active (chal raha), Partially committed (aakhri statement ho gaya par abhi pakka nahi), Committed (commit record log mein disk par), Failed (error aaya), Aborted (rollback ho gaya), Terminated (system se bahar). Aborted ke baad restart ya kill. Commit ke baad galti sudharni ho to compensating transaction chahiye, rollback nahi.' },
    { t: 'check', id: 's2c', q: { type: 'mcq', q: 'A transaction whose last statement has executed but whose commit record is not yet on disk is in which state?', options: ['Active', 'Partially committed', 'Committed', 'Terminated'], answer: 1, explain: 'It becomes committed only when the commit record is on stable storage.' } }
  ] },
  { id: 's3', title: '3. What goes wrong without control: the concurrency problems', level: 1, blocks: [
    { t: 'p', text: 'When the operations of two transactions are interleaved without any control, five classic problems appear. Each can be shown with a tiny schedule. In every exam you should be able to name the problem from the schedule.' },
    { t: 'table', title: 'The five problems', head: ['Problem', 'Also called', 'Pattern', 'What goes wrong'], rows: [
      ['Lost update', 'write–write conflict', 'R1(A) R2(A) W1(A) W2(A)', 'T2 overwrites T1’s update with a value computed from the old A'],
      ['Dirty read', 'temporary update, write–read conflict', 'W1(A) R2(A) … A1', 'T2 uses a value written by T1, which then aborts; the value never officially existed'],
      ['Unrepeatable read', 'read–write conflict', 'R1(A) W2(A) C2 R1(A)', 'T1 reads A twice and gets two different values'],
      ['Incorrect summary', 'inconsistent analysis', 'T1 sums accounts while T2 transfers between them', 'the sum counts some accounts before and some after the transfer'],
      ['Phantom', '—', 'T1 reads rows WHERE cond; T2 inserts a new matching row; T1 reads again', 'a new row appears (a “phantom”) in the second read']] },
    { t: 'example', n: '3.1', level: 1, title: 'Lost update',
      engine: { fn: 'conflictSerial', args: ['R1(A) R2(A) W1(A) W2(A)'], expect: { serializable: false } },
      problem: 'A = 100. T1 subtracts 10 from A; T2 adds 20 to A. They run as R1(A) R2(A) W1(A) W2(A). What is the final A, and what should it be? Is the schedule conflict serializable?',
      steps: ['R1(A): T1’s local copy = 100. R2(A): T2’s local copy = 100.', 'W1(A): writes 100 − 10 = 90.', 'W2(A): writes 100 + 20 = 120, computed from the old 100.', 'Any serial order gives 100 − 10 + 20 = 110. T1’s update is lost.', 'Precedence graph: R1(A) before W2(A) gives T1 → T2; R2(A) before W1(A) gives T2 → T1. A cycle: not serializable.'],
      answer: 'Final A = 120 instead of 110; the schedule is not conflict serializable.', verify: 'Both serial orders give 110 ✓.' },
    { t: 'example', n: '3.2', level: 1, title: 'Dirty read',
      problem: 'A = 100. T1 sets A = A − 50 and writes it, then T2 reads A and adds 10 % interest to its own copy, then T1 fails and is rolled back. What did T2 read, and what is wrong?',
      steps: ['W1(A) writes 50 (uncommitted).', 'R2(A) reads 50: a dirty value.', 'T1 aborts: A is restored to 100.', 'T2 computed interest on 50, a value that never existed in any committed state.'],
      answer: 'T2 read 50, an uncommitted (dirty) value; its result is wrong and, if it already committed, cannot be fixed by rolling back T1 alone.', verify: 'Section 7 shows that schedules which forbid this are called cascadeless ✓.' },
    { t: 'example', n: '3.3', level: 2, title: 'Incorrect summary',
      problem: 'Accounts A = 500, B = 300, C = 200 (total 1000). T1 computes the total, reading A, B, C in that order. T2 transfers 100 from A to C. The order is: R1(A) [T2: A = 400, C = 300, commit] R1(B) R1(C). What total does T1 report?',
      steps: ['T1 reads A = 500 (before the transfer).', 'T2 runs completely: A = 400, C = 300.', 'T1 reads B = 300 and C = 300 (after the transfer).', 'T1’s total = 500 + 300 + 300 = 1100.'],
      answer: '1100, although the true total was 1000 both before and after the transfer.', verify: 'The ₹100 was counted twice: in A before and in C after ✓.' },
    { t: 'example', n: '3.4', level: 2, title: 'Unrepeatable read and phantom',
      problem: 'T1 runs SELECT COUNT(*) FROM Student WHERE dept = ‘CS’ twice. Between the two, T2 (a) changes Neha’s marks and commits, or (b) inserts a new CS student and commits. Which problem does each cause for T1?',
      steps: ['(a) If T1 reads Neha’s row twice and gets different marks, that is an **unrepeatable read**: an existing row changed.', '(b) The second COUNT sees one more row: a **phantom**. No existing row changed; a new row appeared that matches T1’s condition.', 'Locking only the rows T1 read stops (a) but not (b), because the new row did not exist to be locked. Preventing phantoms needs locks on the condition or index range (predicate or range locks).'],
      answer: '(a) Unrepeatable read; (b) phantom.', verify: 'This is why the SQL isolation levels in section 11 list phantoms separately ✓.' },
    { t: 'hinglish', text: 'Bina control ke paanch dikkatein: Lost update (ek ka update doosra mita deta hai), Dirty read (abort hone wale ka value padh liya), Unrepeatable read (ek hi row do baar padhi, alag value), Incorrect summary (aadha purana aadha naya joda), Phantom (doosri baar nayi row aa gayi). Lost update ka pattern yaad rakho: R1 R2 W1 W2.' },
    { t: 'check', id: 's3c', q: { type: 'mcq', q: 'T2 reads a value written by T1, and T1 later aborts. This is a:', options: ['Lost update', 'Dirty read', 'Phantom', 'Unrepeatable read'], answer: 1, explain: 'Reading uncommitted data that is later rolled back is a dirty read.' } }
  ] },
  { id: 's4', title: '4. Schedules: serial, concurrent and how many there are', level: 2, blocks: [
    { t: 'p', text: 'A **schedule** (or history) is the order in which the operations of a set of transactions are executed. It must contain every operation of each transaction, and it must keep the order of operations **within** each transaction; only the interleaving **between** transactions is free.' },
    { t: 'list', items: ['A **serial schedule** runs one transaction completely, then the next, with no interleaving. With n transactions there are **n!** serial schedules. Every serial schedule is correct, because each transaction runs alone and preserves consistency.', 'A **concurrent** (non-serial, interleaved) schedule mixes operations of different transactions.', 'A schedule is **serializable** if its effect is the same as that of **some** serial schedule. Serializable schedules are the correct concurrent schedules: they keep the speed of interleaving and the correctness of serial execution.', 'A **complete** schedule ends every transaction with commit or abort.'] },
    { t: 'formula', name: 'Counting schedules', html: 'serial schedules of n transactions = n!<br>all schedules of transactions with k<sub>1</sub>, k<sub>2</sub>, …, k<sub>n</sub> operations = (k<sub>1</sub> + k<sub>2</sub> + … + k<sub>n</sub>)! ÷ (k<sub>1</sub>! × k<sub>2</sub>! × … × k<sub>n</sub>!)<br>non-serial schedules = all − serial', vars: [['k<sub>i</sub>', 'number of operations of transaction i'], ['n!', 'number of orders of whole transactions']] },
    { t: 'p', text: 'Why that formula? Choose which of the k₁ + k₂ + … positions belong to T1, which to T2, and so on; inside each transaction the order is fixed, so dividing by each kᵢ! removes the orders we are not allowed to change. For two transactions it is just the binomial coefficient C(k₁ + k₂, k₁).' },
    { t: 'example', n: '4.1', level: 1, title: 'Two small transactions',
      engine: { fn: 'scheduleCount', args: ['2, 2'], expect: { serial: 2, total: 6, concurrentNonSerial: 4 } },
      problem: 'T1 = R1(A) W1(A) and T2 = R2(A) W2(A). How many schedules are there, how many are serial, and list the non-serial ones.',
      steps: ['Total = 4! ÷ (2! × 2!) = 24 ÷ 4 = 6.', 'Serial = 2! = 2: T1T2 and T2T1.', 'Non-serial = 4: R1 R2 W1 W2; R1 R2 W2 W1; R2 R1 W1 W2; R2 R1 W2 W1.'],
      answer: '6 schedules, 2 serial, 4 non-serial.', verify: 'C(4, 2) = 6 ✓.' },
    { t: 'example', n: '4.2', level: 2, title: 'Unequal lengths',
      engine: { fn: 'scheduleCount', args: ['3, 4'], expect: { serial: 2, total: 35 } },
      problem: 'T1 has 3 operations and T2 has 4. How many schedules are possible? How many are serial?',
      steps: ['Total = 7! ÷ (3! × 4!) = 5040 ÷ (6 × 24) = 35.', 'Serial = 2! = 2.'],
      answer: '35 schedules, of which 2 are serial and 33 are concurrent.', verify: 'C(7, 3) = 35 ✓.' },
    { t: 'example', n: '4.3', level: 2, title: 'Three transactions',
      engine: { fn: 'scheduleCount', args: ['3, 3, 3'], expect: { serial: 6, total: 1680 } },
      problem: 'Three transactions with 3 operations each. Count all schedules and the serial ones.',
      steps: ['Total = 9! ÷ (3! × 3! × 3!) = 362880 ÷ 216 = 1680.', 'Serial = 3! = 6.'],
      answer: '1680 schedules, 6 serial.', verify: 'Even tiny transactions give many schedules, which is why we need a test, not a list ✓.' },
    { t: 'p', text: 'Checking a schedule by computing the final values for every serial order would be slow and depends on the actual numbers (a + 10 followed by × 2 differs from × 2 followed by + 10, but + 10 and + 20 commute). So the DBMS uses tests based only on the **order of reads and writes**, which work for any program: **conflict serializability** (section 5) and **view serializability** (section 6). A schedule that passes is guaranteed to be equivalent to a serial one whatever the transactions compute.' },
    { t: 'hinglish', text: 'Schedule = operations ka order; har transaction ke andar ka order nahi badal sakte. Serial = ek ke baad ek, n! tarike. Kul schedules = (k1 + k2 + …)! ÷ (k1! × k2! × …). Serializable = kisi serial schedule jaisa hi result. Sahi concurrent schedule wahi hai jo serializable ho.' },
    { t: 'check', id: 's4c', q: { type: 'mcq', q: 'How many schedules are possible for T1 with 2 operations and T2 with 3 operations?', options: ['2', '5', '10', '120'], answer: 2, explain: '5! ÷ (2! × 3!) = 120 ÷ 12 = 10.', engine: { fn: 'scheduleCount', args: ['2, 3'], expect: { total: 10 } } } }
  ] },
  { id: 's5', title: '5. Conflict serializability and the precedence graph', level: 2, blocks: [
    { t: 'p', text: 'Two operations in a schedule **conflict** when all three of these hold: they belong to **different transactions**, they act on the **same data item**, and **at least one of them is a write**. Swapping two conflicting operations can change the result, so their order matters. Swapping two non-conflicting adjacent operations never changes the result.' },
    { t: 'table', title: 'Which pairs conflict (same item, different transactions)', head: ['First', 'Second', 'Conflict?', 'Why'], rows: [
      ['Ri(X)', 'Rj(X)', 'No', 'two reads see the same value in either order'],
      ['Ri(X)', 'Wj(X)', 'Yes (read–write)', 'Ti sees the value before or after Tj’s write'],
      ['Wi(X)', 'Rj(X)', 'Yes (write–read)', 'Tj sees Ti’s value or the older one'],
      ['Wi(X)', 'Wj(X)', 'Yes (write–write)', 'the final value of X depends on which write is last']] },
    { t: 'p', text: 'Two schedules are **conflict equivalent** if one can be turned into the other by repeatedly swapping adjacent non-conflicting operations, which is the same as saying that every pair of conflicting operations appears in the same order in both. A schedule is **conflict serializable** if it is conflict equivalent to some serial schedule.' },
    { t: 'p', text: 'Swapping by hand is slow. The standard test is the **precedence graph** (also called the serializability or conflict graph):' },
    { t: 'steps', title: 'Precedence-graph test', items: ['Draw one node for each committed transaction.', 'For every pair of conflicting operations where Ti’s operation comes **before** Tj’s, draw an edge Ti → Tj (once is enough).', 'If the graph has a **cycle**, the schedule is **not** conflict serializable.', 'If it has **no cycle**, it is conflict serializable, and every **topological order** of the graph is an equivalent serial schedule.'] },
    { t: 'svg', title: 'Precedence graph with a cycle', svg: precSvg, caption: 'Schedule R2(A) R1(B) W2(A) R3(A) W1(B) W3(B) W2(B): the edges T2 → T3 and T3 → T2 form a cycle.' },
    { t: 'callout', kind: 'analogy', text: 'An edge Ti → Tj means “Ti must come before Tj in any equivalent serial order”. A cycle T2 → T3 → T2 says T2 must be before T3 and T3 must be before T2, which is impossible, just as two people cannot each stand ahead of the other in a queue.' },
    { t: 'example', n: '5.1', level: 1, title: 'A serializable schedule',
      engine: { fn: 'conflictSerial', args: ['R1(A) W1(A) R2(A) W2(A) R1(B) W1(B) R2(B) W2(B)'], expect: { serializable: true, order: 'T1 → T2' } },
      problem: 'Is S = R1(A) W1(A) R2(A) W2(A) R1(B) W1(B) R2(B) W2(B) conflict serializable? If so, give the serial order.',
      steps: ['On A: R1(A), W1(A) come before W2(A) and R2(A): edges T1 → T2.', 'On B: R1(B), W1(B) come before R2(B), W2(B): again T1 → T2.', 'No conflict puts T2 before T1, so there is no edge T2 → T1 and no cycle.'],
      answer: 'Conflict serializable, equivalent to the serial schedule T1 → T2.', verify: 'Swap R1(B) W1(B) leftwards past W2(A) and R2(A) (different items, no conflict) to get T1 then T2 ✓.' },
    { t: 'example', n: '5.2', level: 2, title: 'The same operations, one swap later',
      engine: { fn: 'conflictSerial', args: ['R1(A) W1(A) R2(A) W2(A) R2(B) W2(B) R1(B) W1(B)'], expect: { serializable: false } },
      problem: 'S = R1(A) W1(A) R2(A) W2(A) R2(B) W2(B) R1(B) W1(B). Conflict serializable?',
      steps: ['On A: T1’s operations come first: T1 → T2.', 'On B: W2(B) comes before R1(B) and W1(B): T2 → T1.', 'Edges T1 → T2 and T2 → T1 form a cycle.'],
      answer: 'Not conflict serializable.', verify: 'T1 must precede T2 for A but follow it for B: impossible ✓.' },
    { t: 'example', n: '5.3', level: 2, title: 'Three transactions',
      engine: { fn: 'conflictSerial', args: ['R1(X) R2(Y) R3(X) W1(Y) W2(Z) R3(Z) W3(X)'], expect: { serializable: true, order: 'T2 → T1 → T3', conflictCount: 3 } },
      problem: 'S = R1(X) R2(Y) R3(X) W1(Y) W2(Z) R3(Z) W3(X). Draw the precedence graph and give the serial order.',
      steps: ['List the conflicting pairs, scanning each later write against earlier operations on the same item:', 'R1(X) before W3(X): T1 → T3. (R3(X) and W3(X) are the same transaction.)', 'R2(Y) before W1(Y): T2 → T1.', 'W2(Z) before R3(Z): T2 → T3.', 'Edges T2 → T1, T2 → T3, T1 → T3: no cycle. T2 has no incoming edge, then T1, then T3.'],
      answer: 'Conflict serializable; the only equivalent serial order is T2 → T1 → T3 (3 conflicting pairs).', verify: 'Every edge points forward in T2, T1, T3 ✓.' },
    { t: 'example', n: '5.4', level: 2, title: 'More than one serial order',
      engine: { fn: 'conflictSerial', args: ['R1(A) W1(A) R2(B) W2(B) R3(A)'], expect: { serializable: true, orders: ['T1 → T2 → T3', 'T1 → T3 → T2', 'T2 → T1 → T3'] } },
      problem: 'S = R1(A) W1(A) R2(B) W2(B) R3(A). How many equivalent serial schedules are there?',
      steps: ['W1(A) before R3(A): T1 → T3. T2 touches only B, which nobody else uses, so T2 has no edges.', 'Topological orders must keep T1 before T3; T2 can go anywhere.', 'Orders: T2 T1 T3, T1 T2 T3, T1 T3 T2.'],
      answer: '3 equivalent serial schedules: T1 → T2 → T3, T1 → T3 → T2 and T2 → T1 → T3.', verify: '3! = 6 orders, half of which have T1 before T3 ✓.' },
    { t: 'example', n: '5.5', level: 3, title: 'A longer exam-style schedule',
      engine: { fn: 'conflictSerial', args: ['R3(Y) R3(Z) R1(X) W1(X) W3(Y) W3(Z) R2(Z) R1(Y) W1(Y) R2(Y) W2(Y) R2(X) W2(X)'], expect: { serializable: true, order: 'T3 → T1 → T2', conflictCount: 13 } },
      problem: 'S = R3(Y) R3(Z) R1(X) W1(X) W3(Y) W3(Z) R2(Z) R1(Y) W1(Y) R2(Y) W2(Y) R2(X) W2(X). Is it conflict serializable?',
      steps: ['Item X: R1(X), W1(X) come before R2(X), W2(X): T1 → T2.', 'Item Y: R3(Y), W3(Y) come before R1(Y), W1(Y): T3 → T1; T3’s and T1’s Y operations come before R2(Y), W2(Y): T3 → T2 and T1 → T2.', 'Item Z: W3(Z) before R2(Z): T3 → T2.', 'Edges: T3 → T1, T3 → T2, T1 → T2. No edge enters T3; no cycle.'],
      answer: 'Conflict serializable, equivalent to T3 → T1 → T2.', verify: 'The engine counts 13 conflicting pairs, all consistent with T3, T1, T2 ✓.' },
    { t: 'lab', lab: 'txn', name: 'Transactions lab', text: 'Type any schedule such as R1(A) W2(A) W1(A) C1 C2. The lab lists every precedence-graph edge with the conflict that caused it, finds a cycle or every equivalent serial order, and also gives the view-serializability verdict, the blind writes and the recoverability class. Try the examples of this section, change one operation, and predict the answer before you run.' },
    { t: 'p', text: '**Exam shortcut.** You do not need to list every conflicting pair. For each item, look at each **write** and draw edges from every earlier operation of other transactions on that item to the writer, and from the writer to every later operation of others on that item. Stop as soon as you find a cycle. Remember that two reads never make an edge.' },
    { t: 'hinglish', text: 'Conflict tab jab: alag transaction, same item, kam se kam ek write. Precedence graph banao: Ti ka conflicting operation pehle aaye to Ti → Tj. Cycle hai to conflict serializable nahi; cycle nahi to hai, aur topological order hi serial order hai. Do read kabhi edge nahi banate.' },
    { t: 'check', id: 's5c', q: { type: 'mcq', q: 'Is R1(A) W2(A) W1(A) conflict serializable?', options: ['Yes, T1 → T2', 'Yes, T2 → T1', 'No, the graph has a cycle', 'Cannot be decided'], answer: 2, explain: 'R1(A) before W2(A) gives T1 → T2; W2(A) before W1(A) gives T2 → T1: a cycle.', engine: { fn: 'conflictSerial', args: ['R1(A) W2(A) W1(A)'], expect: { serializable: false } } } }
  ] },
  { id: 's6', title: '6. View serializability and blind writes', level: 3, blocks: [
    { t: 'p', text: 'Conflict serializability is a **sufficient** test, not a necessary one: some schedules give the same result as a serial schedule even though their precedence graph has a cycle. **View serializability** is a weaker (more permissive) condition that catches some of these.' },
    { t: 'p', text: 'Two schedules S and S′ over the same transactions are **view equivalent** if, for every data item X, three conditions hold:' },
    { t: 'list', ordered: true, items: ['**Initial read:** if Ti reads the initial value of X in S, it also reads the initial value of X in S′.', '**Reads-from (updated read):** if Ti reads the value of X written by Tj in S, it reads the value written by Tj in S′ too.', '**Final write:** the transaction that performs the last write on X in S also performs the last write on X in S′.'] },
    { t: 'p', text: 'A schedule is **view serializable** if it is view equivalent to some serial schedule. The idea: each transaction “views” the same input values, and the database ends with the same final values, so the result must be the same.' },
    { t: 'svg', title: 'How the schedule classes nest', svg: classSvg, caption: 'Every serial schedule is conflict serializable; every conflict serializable schedule is view serializable; the reverse is not true.' },
    { t: 'p', text: 'A **blind write** is a write on an item that the transaction never read first, such as W2(A) with no R2(A). The key fact for exams: **every view serializable schedule that is not conflict serializable contains a blind write**. So if a schedule is not conflict serializable and has no blind writes, you can say at once that it is not view serializable either.' },
    { t: 'steps', title: 'Exam method for view serializability', items: ['Test conflict serializability first. If it is, it is also view serializable: done.', 'If it is not, look for blind writes. None means not view serializable: done.', 'Otherwise note, for each item, who reads the initial value, who reads from whom, and who writes last.', 'Try serial orders that respect these facts: initial readers must come before any writer of that item, a reader must come after the writer it reads from (with no other writer of that item between), and the final writer must come last among writers of that item.', 'If some order satisfies all three conditions, the schedule is view serializable.'] },
    { t: 'example', n: '6.1', level: 2, title: 'View serializable but not conflict serializable',
      engine: { fn: 'viewSerial', args: ['R1(A) W2(A) W1(A) W3(A)'], expect: { serializable: true, order: 'T1 → T2 → T3', conflictSerializable: false } },
      problem: 'S = R1(A) W2(A) W1(A) W3(A). Is it conflict serializable? View serializable?',
      steps: ['Conflict test: R1(A) before W2(A) gives T1 → T2; W2(A) before W1(A) gives T2 → T1: cycle, so not conflict serializable.', 'Blind writes: W2(A) and W3(A) (T2 and T3 never read A). So view serializability is possible.', 'Facts in S: T1 reads the initial A; the final write on A is by T3.', 'Try T1 → T2 → T3: T1 reads the initial A ✓; nobody else reads; final writer T3 ✓.'],
      answer: 'Not conflict serializable, but view serializable, equivalent to T1 → T2 → T3.', verify: 'The writes W2(A) and W1(A) are overwritten by W3(A), so their order does not matter ✓.' },
    { t: 'example', n: '6.2', level: 2, title: 'No blind write, so no',
      engine: { fn: 'viewSerial', args: ['R1(A) R2(A) W1(A) W2(A)'], expect: { serializable: false } },
      problem: 'Is the lost-update schedule R1(A) R2(A) W1(A) W2(A) view serializable?',
      steps: ['It is not conflict serializable (section 3).', 'Each write is preceded by a read by the same transaction: no blind writes.', 'So it cannot be view serializable. Check directly: both T1 and T2 read the initial A, so in a serial order both must come before any write of A, which is impossible as each writes A.'],
      answer: 'Not view serializable.', verify: 'Agrees with the blind-write rule ✓.' },
    { t: 'example', n: '6.3', level: 3, title: 'Finding the order from the three conditions',
      engine: { fn: 'viewSerial', args: ['R2(A) W1(A) W2(A) W3(A)'], expect: { serializable: true, order: 'T2 → T1 → T3' } },
      problem: 'S = R2(A) W1(A) W2(A) W3(A). Find a view-equivalent serial schedule if one exists.',
      steps: ['Initial read: T2 reads the initial A, so T2 must come before T1 and T3 (both write A).', 'Final write: T3, so T3 is last.', 'Order T2 → T1 → T3. T2 reads the initial value ✓; T3 writes last ✓.', 'W1(A) is a blind write; that is what allows this order even though W1(A) came before W2(A) in S.'],
      answer: 'View serializable, equivalent to T2 → T1 → T3.', verify: 'Conflict test gives T2 → T1 (R2 before W1) and T1 → T2 (W1 before W2): a cycle, so not conflict serializable ✓.' },
    { t: 'example', n: '6.4', level: 3, title: 'Blind writes are not enough',
      engine: { fn: 'viewSerial', args: ['W1(A) R2(A) W3(A) W2(A) R1(A)'], expect: { serializable: false } },
      problem: 'S = W1(A) R2(A) W3(A) W2(A) R1(A). There are blind writes. Is S view serializable?',
      steps: ['Reads-from: T2 reads A from T1; T1 reads A from T3 (W3(A) is the last write before R1(A)).', 'Final write: T2.', 'T2 reads from T1, so T1 is before T2. T1 reads from T3, so T3 is before T1. Order T3 → T1 → T2.', 'But in that order T1 reads A after W3(A) and after its own W1(A); it would read its own value, not T3’s. No serial order gives T1 the value of T3 while T1 also wrote A first.'],
      answer: 'Not view serializable.', verify: 'Checking all 6 serial orders against the three conditions fails each time ✓.' },
    { t: 'p', text: 'Why do real systems use conflict serializability rather than view serializability? Testing view serializability is **NP-complete** (no fast general method is known), while the precedence-graph test is quick. Also, the extra schedules allowed by view serializability rely on blind writes, which are rare in practice. Locking protocols (section 8) guarantee conflict serializability directly.' },
    { t: 'hinglish', text: 'View equivalent ke teen niyam: initial read wahi, kaun kisse padhta hai wahi, final write wahi. Conflict serializable hai to view serializable bhi. Conflict serializable nahi aur blind write bhi nahi, to view serializable bhi nahi. Blind write = bina padhe likhna. View test NP-complete hai isliye DBMS conflict wala use karta hai.' },
    { t: 'check', id: 's6c', q: { type: 'mcq', q: 'A schedule is view serializable but not conflict serializable. Which must it contain?', options: ['A dirty read', 'A blind write', 'A deadlock', 'A phantom'], answer: 1, explain: 'Every view-but-not-conflict serializable schedule has at least one blind write.' } }
  ] },
  { id: 's7', title: '7. Recoverability: recoverable, cascadeless and strict schedules', level: 2, blocks: [
    { t: 'p', text: 'Serializability assumes that every transaction commits. Real transactions sometimes abort, and then we need to undo their effects. Some schedules make that impossible or very costly. Recoverability classifies schedules by how safely aborts can be handled. The key relation is **reads-from**: Tj reads X from Ti if Tj reads X after Ti wrote it and no other transaction wrote X in between.' },
    { t: 'table', title: 'The recoverability classes', head: ['Class', 'Rule', 'What it prevents'], rows: [
      ['**Recoverable**', 'if Tj reads from Ti, then Ti commits before Tj commits', 'a committed transaction that used data of an aborted one (impossible to fix)'],
      ['**Cascadeless** (avoids cascading aborts, ACA)', 'a transaction reads only values written by committed transactions', 'cascading rollback: one abort forcing others to abort'],
      ['**Strict**', 'no transaction reads **or writes** X until the last transaction that wrote X has committed or aborted', 'also makes undo simple: restore the before-image'],
      ['(Rigorous)', 'strict, and also no write on X while another uncommitted transaction has read X', 'produced by rigorous 2PL']] },
    { t: 'p', text: 'The classes nest: **strict ⊂ cascadeless ⊂ recoverable**. Every strict schedule is cascadeless, every cascadeless schedule is recoverable, and a schedule that is not recoverable is unacceptable in any DBMS. Note that recoverability and serializability are independent questions: a schedule can be serializable but not recoverable, and the other way round.' },
    { t: 'callout', kind: 'analogy', text: 'A recoverable schedule is like a rule that you may not pay a bill with a cheque from a friend until the friend’s cheque has cleared. A cascadeless schedule goes further: you may not even look at the friend’s cheque until it has cleared, so if it bounces nobody else is affected.' },
    { t: 'example', n: '7.1', level: 1, title: 'Not recoverable',
      engine: { fn: 'recoverability', args: ['R1(A) W1(A) R2(A) C2 C1'], expect: { classification: 'not recoverable' } },
      problem: 'S = R1(A) W1(A) R2(A) C2 C1. Classify it. What happens if T1 aborts instead of committing?',
      steps: ['T2 reads A from T1 (R2(A) after W1(A)).', 'T2 commits (C2) before T1 commits (C1). This breaks the recoverable rule.', 'If T1 aborted after C2, T2 would have committed using a value that never officially existed, and a committed transaction cannot be rolled back.'],
      answer: 'Not recoverable.', verify: 'Swapping to C1 C2 would make it recoverable (next example) ✓.' },
    { t: 'example', n: '7.2', level: 2, title: 'Recoverable but not cascadeless',
      engine: { fn: 'recoverability', args: ['R1(A) W1(A) R2(A) C1 C2'], expect: { recoverable: true, cascadeless: false, classification: 'recoverable but not cascadeless' } },
      problem: 'S = R1(A) W1(A) R2(A) C1 C2. Classify it.',
      steps: ['T2 reads from T1, and T1 commits before T2: recoverable.', 'But T2 read A while T1 was still uncommitted: a dirty read, so not cascadeless.'],
      answer: 'Recoverable but not cascadeless.', verify: 'If T1 had aborted before C1, T2 would have to abort too ✓.' },
    { t: 'example', n: '7.3', level: 2, title: 'A cascading rollback',
      engine: { fn: 'recoverability', args: ['W1(A) R2(A) W2(B) R3(B) A1'], expect: { classification: 'recoverable but not cascadeless' } },
      problem: 'S = W1(A) R2(A) W2(B) R3(B) A1. T1 aborts at the end. Which transactions must be rolled back?',
      steps: ['T2 read A from T1, so T2 depends on T1.', 'T3 read B from T2, so T3 depends on T2.', 'When T1 aborts, T2 must abort (it used T1’s value), and then T3 must abort (it used T2’s value).', 'No one has committed yet, so it is still recoverable, but one abort caused three.'],
      answer: 'T1, T2 and T3 must all be rolled back: a cascading rollback. The schedule is recoverable but not cascadeless.', verify: 'A cascadeless schedule would never have let R2(A) run before T1 ended ✓.' },
    { t: 'example', n: '7.4', level: 2, title: 'Cascadeless but not strict',
      engine: { fn: 'recoverability', args: ['W1(A) W2(A) C1 C2'], expect: { cascadeless: true, strict: false } },
      problem: 'S = W1(A) W2(A) C1 C2. Classify it.',
      steps: ['There are no reads at all, so nobody reads uncommitted data: cascadeless (and recoverable).', 'But W2(A) overwrites A while T1, the last writer, is uncommitted: not strict.', 'Why strictness matters: if T1 now aborts, restoring A to T1’s before-image would wipe out T2’s write.'],
      answer: 'Cascadeless but not strict.', verify: 'Strictness forbids writes too, not only reads ✓.' },
    { t: 'example', n: '7.5', level: 1, title: 'Strict',
      engine: { fn: 'recoverability', args: ['W1(A) C1 R2(A) W2(A) C2'], expect: { strict: true, classification: 'strict' } },
      problem: 'S = W1(A) C1 R2(A) W2(A) C2. Classify it.',
      steps: ['T2 reads and writes A only after T1 has committed.', 'So it is strict, hence also cascadeless and recoverable.'],
      answer: 'Strict.', verify: 'This is what strict 2PL produces ✓.' },
    { t: 'hinglish', text: 'Recoverable: jisse padha, wo pehle commit kare. Cascadeless: sirf committed data padho, taaki ek abort se chain mein sab abort na hon. Strict: jab tak pichla writer commit ya abort na kare, na padho na likho. Strict ⊂ Cascadeless ⊂ Recoverable. Not recoverable schedule kabhi allowed nahi.' },
    { t: 'check', id: 's7c', q: { type: 'mcq', q: 'Classify R1(A) W1(A) R2(A) W2(A) C1 C2.', options: ['Not recoverable', 'Recoverable but not cascadeless', 'Cascadeless but not strict', 'Strict'], answer: 1, explain: 'T2 reads A from uncommitted T1 (not cascadeless) but T1 commits first (recoverable).', engine: { fn: 'recoverability', args: ['R1(A) W1(A) R2(A) W2(A) C1 C2'], expect: { classification: 'recoverable but not cascadeless' } } } }
  ] },
  { id: 's8', title: '8. Lock-based concurrency control and two-phase locking', level: 2, blocks: [
    { t: 'p', text: 'The most common way to make schedules serializable is **locking**. Before a transaction uses a data item it must obtain a lock on it from the **lock manager**, and it releases the lock later. There are two basic modes:' },
    { t: 'list', items: ['**Shared lock (S, read lock):** lock-S(X) lets the transaction read X. Many transactions can hold S locks on X at the same time.', '**Exclusive lock (X, write lock):** lock-X(X) lets the transaction read and write X. Only one transaction can hold it, and no other lock on X can be held at the same time.'] },
    { t: 'table', title: 'Lock compatibility matrix', head: ['Requested ↓ / Held →', 'S', 'X', 'none'], rows: [['S', 'grant', 'wait', 'grant'], ['X', 'wait', 'wait', 'grant']] },
    { t: 'p', text: 'Locks alone do not guarantee serializability. If T1 locks A, updates it, unlocks it, and only then locks B, another transaction can slip in between and see A updated but B not. The fix is a rule about **when** locks may be released: **two-phase locking (2PL)**.' },
    { t: 'p', text: 'Under 2PL each transaction has two phases. In the **growing phase** it may obtain locks but may not release any. In the **shrinking phase** it may release locks but may not obtain any. The moment it obtains its final lock is called its **lock point**. **Theorem:** if every transaction follows 2PL, every schedule produced is conflict serializable, and the transactions are equivalent to the serial order of their lock points.' },
    { t: 'svg', title: 'The two phases of 2PL', svg: tplSvg, caption: 'Number of locks held rises to a peak at the lock point, then falls. A lock requested after any unlock breaks 2PL.' },
    { t: 'table', title: 'Variants of two-phase locking', head: ['Variant', 'Extra rule', 'Gives', 'Deadlock-free?'], rows: [
      ['Basic 2PL', 'growing then shrinking', 'conflict serializability', 'no'],
      ['Conservative (static) 2PL', 'obtain all locks before starting', 'serializability, no deadlock', 'yes'],
      ['Strict 2PL', 'hold all **exclusive** locks until commit or abort', 'strict (hence cascadeless) schedules', 'no'],
      ['Rigorous 2PL', 'hold **all** locks until commit or abort', 'strict schedules; serial order = commit order', 'no']] },
    { t: 'p', text: '**Lock conversion.** A transaction may **upgrade** an S lock to an X lock (only in the growing phase) and **downgrade** an X lock to an S lock (only in the shrinking phase). Upgrading lets a transaction read first and lock for writing only when it is sure it needs to write, which increases concurrency.' },
    { t: 'callout', kind: 'analogy', text: 'Two-phase locking is like a library rule: you may keep borrowing books until the moment you return your first one; after that you may only return books. That single moment, your last borrow, fixes your place in the queue of readers.' },
    { t: 'example', n: '8.1', level: 1, title: 'Does it follow 2PL?',
      engine: { fn: 'twoPL', args: ['LS(A) R(A) LX(B) R(B) W(B) U(A) U(B) C'], expect: { twoPhase: true, lockPoint: 'LX(B)', strict: false } },
      problem: 'T: lock-S(A) read(A) lock-X(B) read(B) write(B) unlock(A) unlock(B) commit. Is it 2PL? Strict? What is its lock point?',
      steps: ['Locks: LS(A), LX(B). Unlocks: U(A), U(B). Both locks come before the first unlock: 2PL ✓.', 'Lock point = the last lock, LX(B).', 'The X lock on B is released before commit: not strict (and so not rigorous).'],
      answer: 'Basic 2PL with lock point LX(B); neither strict nor rigorous.', verify: 'Moving U(B) after C would make it strict ✓.' },
    { t: 'example', n: '8.2', level: 1, title: 'A violation',
      engine: { fn: 'twoPL', args: ['LS(A) R(A) U(A) LX(B) W(B) U(B)'], expect: { twoPhase: false } },
      problem: 'T: lock-S(A) read(A) unlock(A) lock-X(B) write(B) unlock(B). Is it 2PL?',
      steps: ['U(A) is an unlock; after it comes LX(B), a new lock.', 'A lock after an unlock is forbidden.'],
      answer: 'Not 2PL.', verify: 'Between U(A) and LX(B) another transaction could write A and read B, breaking serializability ✓.' },
    { t: 'example', n: '8.3', level: 2, title: 'Strict but not rigorous',
      engine: { fn: 'twoPL', args: ['LS(A) LX(B) R(A) W(B) U(A) C U(B)'], expect: { twoPhase: true, strict: true, rigorous: false } },
      problem: 'T: LS(A) LX(B) R(A) W(B) U(A) C U(B). Classify.',
      steps: ['All locks before any unlock: 2PL.', 'The exclusive lock on B is released after commit: strict.', 'The shared lock on A is released before commit: not rigorous.'],
      answer: 'Strict 2PL, not rigorous.', verify: 'Rigorous needs every lock, S included, held to the end ✓.' },
    { t: 'example', n: '8.4', level: 2, title: 'Rigorous',
      engine: { fn: 'twoPL', args: ['LS(A) LX(B) R(A) W(B) C U(A) U(B)'], expect: { rigorous: true } },
      problem: 'T: LS(A) LX(B) R(A) W(B) C U(A) U(B). Classify.',
      steps: ['2PL ✓; every lock, shared and exclusive, is held until after the commit.'],
      answer: 'Rigorous 2PL (and therefore strict).', verify: 'Most commercial systems use strict or rigorous 2PL ✓.' },
    { t: 'example', n: '8.5', level: 2, title: 'Upgrade inside the growing phase',
      engine: { fn: 'twoPL', args: ['LS(A) R(A) LX(A) W(A) U(A)'], expect: { twoPhase: true, lockPoint: 'LX(A)' } },
      problem: 'T: LS(A) R(A) LX(A) W(A) U(A). The LX(A) upgrades the shared lock. Is it 2PL?',
      steps: ['The upgrade happens before any unlock, so it is part of the growing phase.', 'The lock point is the upgrade LX(A).'],
      answer: '2PL, lock point LX(A).', verify: 'An upgrade after an unlock would break 2PL ✓.' },
    { t: 'p', text: '2PL has two weaknesses. It does **not** prevent **deadlock** (T1 holds A and wants B while T2 holds B and wants A), and basic 2PL does not prevent **cascading rollback**, because exclusive locks can be released before commit. Strict 2PL fixes the second; section 9 deals with the first. Also, 2PL does not produce every conflict serializable schedule: some serializable schedules cannot be generated by any 2PL locking.' },
    { t: 'hinglish', text: 'Shared lock = padhne ke liye, kai log saath le sakte hain; Exclusive = likhne ke liye, sirf ek. 2PL: pehle sirf lock lo (growing), phir sirf chhodo (shrinking). Aakhri lock = lock point. 2PL se conflict serializability milti hai par deadlock nahi rukta. Strict 2PL: X lock commit tak. Rigorous: saare lock commit tak.' },
    { t: 'check', id: 's8c', q: { type: 'mcq', q: 'Which 2PL variant is free from deadlock?', options: ['Basic 2PL', 'Strict 2PL', 'Rigorous 2PL', 'Conservative 2PL'], answer: 3, explain: 'Conservative 2PL obtains every lock before starting, so a transaction never waits while holding locks.' } }
  ] },
  { id: 's9', title: '9. Deadlocks: detection, prevention and starvation', level: 2, blocks: [
    { t: 'p', text: 'A **deadlock** is a situation in which each transaction of a set waits for a lock held by another transaction of the same set, so none can ever proceed. The simplest case: T1 holds an X lock on A and requests B; T2 holds an X lock on B and requests A. Locking protocols such as basic, strict and rigorous 2PL can all deadlock. The four Coffman conditions from operating systems apply here too: mutual exclusion (X locks), hold and wait, no preemption, and circular wait.' },
    { t: 'p', text: 'A DBMS handles deadlocks in one of three ways: **prevent** them by a rule that makes a cycle impossible, **detect** them after they happen and break them, or use **timeouts** as a rough approximation.' },
    { t: 'h', text: 'Detection with the wait-for graph' },
    { t: 'p', text: 'The **wait-for graph** has a node for each active transaction and an edge Ti → Tj when Ti is waiting for a lock held by Tj. A deadlock exists **if and only if** the graph has a cycle. The system checks the graph periodically. To break a cycle it chooses a **victim** (usually the transaction that has done the least work, holds the fewest locks, or has the least left to do), rolls it back fully or to a savepoint (**partial rollback**), and releases its locks.' },
    { t: 'svg', title: 'Deadlock prevention schemes and a wait-for cycle', svg: waitSvg, caption: 'Older means smaller timestamp. Both schemes only ever roll back the younger transaction.' },
    { t: 'h', text: 'Prevention with timestamps: wait-die and wound-wait' },
    { t: 'p', text: 'Each transaction gets a **timestamp** when it first starts; a smaller timestamp means an **older** transaction. When Ti requests a lock that Tj holds:' },
    { t: 'table', title: 'The two timestamp schemes', head: ['Scheme', 'If requester Ti is older than holder Tj', 'If requester Ti is younger', 'Type'], rows: [
      ['**Wait-die**', 'Ti **waits**', 'Ti **dies** (rolls back, restarts later with the same timestamp)', 'non-preemptive'],
      ['**Wound-wait**', 'Ti **wounds** Tj (Tj is rolled back)', 'Ti **waits**', 'preemptive']] },
    { t: 'callout', kind: 'analogy', text: 'Memory hook: in both schemes the **older** transaction is the one that gets its way or is allowed to wait. In wait-die the old wait and the young die. In wound-wait the old wound and the young wait. Read the name from the older transaction’s point of view: “wait-die” = older waits, younger dies; “wound-wait” = older wounds, younger waits.' },
    { t: 'example', n: '9.1', level: 1, title: 'Wait-die',
      engine: { fn: 'deadlockPrevent', args: ['wait-die', 5, 10], expect: { action: 'wait' } },
      problem: 'Wait-die. T5 (timestamp 5) requests an item held by T10 (timestamp 10). What happens? What if T15 requests an item held by T10?',
      steps: ['T5 is older than T10 (5 < 10), so under wait-die it waits.', 'T15 is younger than T10 (15 > 10), so it dies: it is rolled back and restarted later, keeping timestamp 15.'],
      answer: 'T5 waits; T15 dies.', verify: 'Waits only go from older to younger, so a cycle of waits is impossible ✓.' },
    { t: 'example', n: '9.2', level: 1, title: 'Wound-wait',
      engine: { fn: 'deadlockPrevent', args: ['wound-wait', 5, 10], expect: { action: 'wound' } },
      problem: 'Wound-wait. T5 requests an item held by T10. Then T15 requests an item held by T10. What happens?',
      steps: ['T5 is older, so it wounds T10: T10 is rolled back and T5 gets the lock.', 'T15 is younger, so it waits for T10.'],
      answer: 'T5 wounds (aborts) T10; T15 waits.', verify: 'Waits only go from younger to older, again making a cycle impossible ✓.' },
    { t: 'example', n: '9.3', level: 2, title: 'Finding the deadlock',
      problem: 'T1 waits for T2, T2 waits for T3, T3 waits for T4 and T4 waits for T2. T5 waits for T1. Is there a deadlock, and which transactions are in it?',
      steps: ['Edges: T1 → T2, T2 → T3, T3 → T4, T4 → T2, T5 → T1.', 'Follow from T2: T2 → T3 → T4 → T2, a cycle.', 'T1 and T5 wait on the cycle but are not part of it; they will run once the cycle is broken.'],
      answer: 'Yes: T2, T3 and T4 are deadlocked. Rolling back one of them (say the one with least work) frees the others; T1 and T5 then proceed.', verify: 'A deadlock exists exactly when the wait-for graph has a cycle ✓.' },
    { t: 'p', text: '**Starvation** happens when the same transaction is chosen as victim again and again, or keeps waiting while others overtake it. In wait-die and wound-wait a rolled-back transaction **restarts with its original timestamp**, so it eventually becomes the oldest and can no longer be rolled back: neither scheme starves. In victim selection, systems count how many times a transaction has been rolled back and include that in the cost.' },
    { t: 'table', title: 'Comparing the approaches', head: ['Approach', 'How', 'Cost'], rows: [
      ['Conservative 2PL', 'lock everything at the start', 'low concurrency; must know all items in advance'],
      ['Lock ordering', 'all transactions lock items in one fixed order', 'circular wait impossible'],
      ['Wait-die / wound-wait', 'timestamps decide who waits', 'some needless rollbacks; wait-die causes more, wound-wait fewer'],
      ['Wait-for graph detection', 'look for cycles, roll back a victim', 'graph maintenance; good when deadlocks are rare'],
      ['Timeout', 'roll back a transaction that waits too long', 'simple, but may abort when there is no deadlock']] },
    { t: 'hinglish', text: 'Deadlock = sab ek-doosre ka intezaar, koi aage nahi. Wait-for graph mein cycle = deadlock; victim chun kar rollback. Wait-die: purana ruke, naya mare. Wound-wait: purana naye ko maare (wound), naya ruke. Dono mein restart par purana timestamp rehta hai, isliye starvation nahi.' },
    { t: 'check', id: 's9c', q: { type: 'mcq', q: 'In wound-wait, a younger transaction requests a lock held by an older one. It:', options: ['Waits', 'Dies', 'Wounds the older one', 'Is granted the lock'], answer: 0, explain: 'In wound-wait the younger requester waits; only an older requester wounds.', engine: { fn: 'deadlockPrevent', args: ['wound-wait', 15, 10], expect: { action: 'wait' } } } }
  ] },
  { id: 's10', title: '10. Timestamp ordering, Thomas’ write rule, validation and multiversion', level: 3, blocks: [
    { t: 'p', text: 'Timestamp-based protocols avoid locks altogether. Each transaction Ti gets a unique timestamp TS(Ti) when it starts, and the protocol makes sure that the schedule is equivalent to the **serial order of timestamps**. For every data item X the system keeps two values: **R-TS(X)**, the largest timestamp of any transaction that has read X, and **W-TS(X)**, the largest timestamp of any transaction that has written X.' },
    { t: 'table', title: 'Basic timestamp-ordering rules', head: ['Operation by Ti', 'Reject (roll back Ti) if', 'Otherwise'], rows: [
      ['read(X)', 'TS(Ti) < W-TS(X): a younger transaction already overwrote X', 'allow; R-TS(X) = max(R-TS(X), TS(Ti))'],
      ['write(X)', 'TS(Ti) < R-TS(X): a younger transaction already read the old X', 'check the next rule'],
      ['write(X)', 'TS(Ti) < W-TS(X): a younger transaction already wrote X', 'allow; W-TS(X) = TS(Ti)']] },
    { t: 'p', text: 'A rolled-back transaction restarts with a **new, larger** timestamp. The protocol guarantees conflict serializability and is **deadlock-free** (nobody waits), but it can cause starvation of long transactions and cascading rollbacks unless extra rules are added.' },
    { t: 'p', text: '**Thomas’ write rule** relaxes the last rule: if Ti wants to write X and TS(Ti) < W-TS(X) (but TS(Ti) ≥ R-TS(X)), the write is **obsolete**: a younger transaction has already written X, and in the timestamp order Ti’s value would be overwritten immediately. So Ti’s write is simply **ignored** instead of rolling Ti back. Schedules allowed by Thomas’ rule are view serializable but may not be conflict serializable, because they contain these ignored blind writes.' },
    { t: 'callout', kind: 'analogy', text: 'Timestamp ordering is like a queue token at a bank counter. If token 10 tries to use the counter after token 20 has already changed the record, token 10 is sent back for a new token. Thomas’ rule says: if token 10 only wanted to write something token 20 has already overwritten, just tear up token 10’s slip, because nobody would ever see it.' },
    { t: 'example', n: '10.1', level: 2, title: 'Basic timestamp ordering',
      engine: { fn: 'tsOrder', args: ['R1(A) W2(A) W1(A) R2(A)', '', false], expect: { rolledBack: ['T1'] } },
      problem: 'TS(T1) = 1, TS(T2) = 2, initially R-TS(A) = W-TS(A) = 0. Trace R1(A) W2(A) W1(A) R2(A) under basic timestamp ordering.',
      steps: ['R1(A): TS 1 ≥ W-TS 0, allowed; R-TS(A) = 1.', 'W2(A): TS 2 ≥ R-TS 1 and ≥ W-TS 0, allowed; W-TS(A) = 2.', 'W1(A): TS 1 < W-TS 2, so T1 is rolled back.', 'R2(A): TS 2 ≥ W-TS 2, allowed; R-TS(A) = 2.'],
      answer: 'T1 is rolled back at W1(A); finally R-TS(A) = 2, W-TS(A) = 2.', verify: 'T1 is older, so its write should have come before T2’s write in timestamp order ✓.' },
    { t: 'example', n: '10.2', level: 2, title: 'The same schedule with Thomas’ write rule',
      engine: { fn: 'tsOrder', args: ['R1(A) W2(A) W1(A) R2(A)', '', true], expect: { rolledBack: [] } },
      problem: 'Repeat 10.1 with Thomas’ write rule.',
      steps: ['R1(A) and W2(A) as before.', 'W1(A): TS 1 < W-TS 2, but TS 1 ≥ R-TS 1, so the write is obsolete and is ignored. T1 continues.', 'R2(A): allowed.'],
      answer: 'No transaction is rolled back; W1(A) is ignored.', verify: 'In the serial order T1, T2, T1’s write of A is overwritten by T2 anyway ✓.' },
    { t: 'example', n: '10.3', level: 3, title: 'Thomas’ rule does not save a late write after a read',
      engine: { fn: 'tsOrder', args: ['R2(A) W1(A) W2(A)', '', true], expect: { rolledBack: ['T1'] } },
      problem: 'TS(T1) = 1, TS(T2) = 2. Trace R2(A) W1(A) W2(A) with Thomas’ write rule.',
      steps: ['R2(A): allowed; R-TS(A) = 2.', 'W1(A): TS 1 < R-TS 2: the younger T2 has already read the old value, which T1’s write should have changed. This is a real conflict, not an obsolete write.', 'T1 is rolled back even with Thomas’ rule. W2(A) is then allowed.'],
      answer: 'T1 is rolled back.', verify: 'Thomas’ rule only skips writes that lose to a younger write; it never overrides the R-TS check ✓.' },
    { t: 'example', n: '10.4', level: 3, title: 'Three transactions with given timestamps',
      engine: { fn: 'tsOrder', args: ['R1(X) R2(X) W3(X) R1(Y) W2(X)', 'T1=10, T2=20, T3=30', false], expect: { rolledBack: ['T2'] } },
      problem: 'TS(T1) = 10, TS(T2) = 20, TS(T3) = 30. Trace R1(X) R2(X) W3(X) R1(Y) W2(X). Give the final timestamps of X and Y.',
      steps: ['R1(X): allowed; R-TS(X) = 10.', 'R2(X): allowed; R-TS(X) = 20.', 'W3(X): 30 ≥ R-TS 20 and ≥ W-TS 0: allowed; W-TS(X) = 30.', 'R1(Y): allowed; R-TS(Y) = 10.', 'W2(X): 20 ≥ R-TS 20 but 20 < W-TS 30: T2 is rolled back (basic rule).'],
      answer: 'T2 is rolled back. X: R-TS 20, W-TS 30. Y: R-TS 10, W-TS 0.', verify: 'With Thomas’ rule W2(X) would be ignored instead, since 20 ≥ R-TS 20 ✓.' },
    { t: 'p', text: '**Validation (optimistic) concurrency control** assumes conflicts are rare. Each transaction runs in three phases: a **read phase**, in which it reads from the database and writes only to private copies; a **validation phase**, in which the system checks whether its reads and writes conflict with transactions that validated earlier; and a **write phase**, in which, if validation succeeded, the private copies are written to the database. If validation fails the transaction is restarted. It suits read-mostly workloads, because no locks are held and readers never wait.' },
    { t: 'p', text: '**Multiversion concurrency control (MVCC)** keeps several versions of each item, each tagged with the timestamp of the transaction that wrote it. A reader is given the newest version that is older than itself, so **reads never wait and are never rejected**. PostgreSQL, Oracle and MySQL InnoDB all use MVCC so that a long report does not block updates. Writers may still be rolled back when they would invalidate a read already made by a younger transaction.' },
    { t: 'hinglish', text: 'Timestamp ordering: har transaction ko start par timestamp, result timestamp ke serial order jaisa. Read reject jab TS < W-TS; write reject jab TS < R-TS ya TS < W-TS. Rollback par naya timestamp. Thomas rule: TS < W-TS wala purana write bas ignore karo (par TS < R-TS ho to rollback hi). Deadlock nahi hota. Optimistic: read, validate, write. MVCC: kai versions, reader kabhi nahi rukta.' },
    { t: 'check', id: 's10c', q: { type: 'mcq', q: 'Under basic timestamp ordering, Ti issues read(X). Ti is rolled back if:', options: ['TS(Ti) < R-TS(X)', 'TS(Ti) < W-TS(X)', 'TS(Ti) > W-TS(X)', 'R-TS(X) = 0'], answer: 1, explain: 'A younger transaction has already overwritten X, so Ti would read a value from its future.' } }
  ] },
  { id: 's11', title: '11. SQL isolation levels', level: 2, blocks: [
    { t: 'p', text: 'Full serializability costs concurrency. SQL therefore lets the programmer choose a weaker **isolation level** per transaction with SET TRANSACTION ISOLATION LEVEL …. Each level is defined by which anomalies it **allows**. Higher levels allow fewer anomalies but run with less concurrency.' },
    { t: 'table', title: 'The four SQL isolation levels', head: ['Isolation level', 'Dirty read', 'Unrepeatable read', 'Phantom'], rows: [
      ['READ UNCOMMITTED', 'possible', 'possible', 'possible'],
      ['READ COMMITTED', 'not possible', 'possible', 'possible'],
      ['REPEATABLE READ', 'not possible', 'not possible', 'possible'],
      ['SERIALIZABLE', 'not possible', 'not possible', 'not possible']] },
    { t: 'p', text: 'Memory trick: each step up the table removes one more anomaly, in the order dirty → unrepeatable → phantom. Lost updates are prevented at every level in standard locking implementations, because writes always take exclusive locks held to the end of the transaction.' },
    { t: 'table', title: 'How a locking DBMS implements each level (typical)', head: ['Level', 'Read locks', 'Write locks'], rows: [
      ['READ UNCOMMITTED', 'none taken', 'X locks held to commit'],
      ['READ COMMITTED', 'S lock released right after each read', 'X locks held to commit'],
      ['REPEATABLE READ', 'S locks on rows read, held to commit', 'X locks held to commit'],
      ['SERIALIZABLE', 'S locks held to commit, plus range or predicate locks to stop phantoms', 'X locks held to commit']] },
    { t: 'p', text: 'Defaults differ between products, and this is a common confusion. The SQL standard’s default is SERIALIZABLE. In practice, **MySQL’s InnoDB defaults to REPEATABLE READ**, while **Oracle, PostgreSQL and SQL Server default to READ COMMITTED**. Systems that use MVCC implement these levels with snapshots rather than read locks, and their exact behaviour can be stricter than the table (PostgreSQL’s REPEATABLE READ, for example, also prevents phantoms).' },
    { t: 'callout', kind: 'analogy', text: 'Picture the levels as how carefully you read a shared whiteboard. Read uncommitted: you copy whatever is half-written. Read committed: you copy only finished lines, but they may change before you look again. Repeatable read: the lines you copied are frozen for you, but new lines may appear below. Serializable: the whole board is yours until you finish.' },
    { t: 'example', n: '11.1', level: 1, title: 'Choosing a level',
      problem: 'For each task, choose the lowest isolation level that is safe: (a) an approximate dashboard count of today’s orders; (b) a report that reads each account once; (c) a process that reads a seat’s status twice and must see the same value; (d) a check that no two exams are scheduled in the same room at the same time before inserting a new one.',
      steps: ['(a) Small errors are acceptable, and speed matters: READ UNCOMMITTED.', '(b) Must not see uncommitted (possibly rolled back) values, but reads each row once: READ COMMITTED.', '(c) Must not see a row change between its two reads: REPEATABLE READ.', '(d) Must not let a new conflicting row appear between the check and the insert (a phantom): SERIALIZABLE.'],
      answer: '(a) READ UNCOMMITTED, (b) READ COMMITTED, (c) REPEATABLE READ, (d) SERIALIZABLE.', verify: 'Each answer is the first level that removes the anomaly at stake ✓.' },
    { t: 'example', n: '11.2', level: 2, title: 'What can T1 see?',
      problem: 'T1 reads Neha’s marks (60). T2 changes them to 75 and commits. T1 reads Neha’s marks again. What does T1’s second read return under READ COMMITTED and under REPEATABLE READ?',
      steps: ['READ COMMITTED: T1’s first S lock was released right after the read, so T2 could update and commit. The second read sees the committed 75: an unrepeatable read.', 'REPEATABLE READ (locking): T1 still holds its S lock, so T2’s update waits until T1 commits. T1 sees 60 again.', 'REPEATABLE READ (MVCC): T2’s update proceeds, but T1 keeps reading its snapshot and sees 60.'],
      answer: 'READ COMMITTED: 75. REPEATABLE READ: 60.', verify: 'Unrepeatable reads are allowed only at READ COMMITTED and below ✓.' },
    { t: 'code', lang: 'sql', title: 'Setting the level in SQL', code: "SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;\nSTART TRANSACTION;\nSELECT COUNT(*) FROM ExamRoom WHERE room = 'R12' AND slot = '10:00';\nINSERT INTO ExamRoom VALUES ('R12', '10:00', 'CS-101');\nCOMMIT;" },
    { t: 'hinglish', text: 'Isolation levels: READ UNCOMMITTED (sab galti possible), READ COMMITTED (dirty read band), REPEATABLE READ (unrepeatable read bhi band), SERIALIZABLE (phantom bhi band). Upar jao to ek-ek dikkat hat-ti hai. MySQL InnoDB ka default REPEATABLE READ; Oracle, PostgreSQL, SQL Server ka READ COMMITTED.' },
    { t: 'check', id: 's11c', q: { type: 'mcq', q: 'Which is the lowest SQL isolation level that prevents unrepeatable reads?', options: ['READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ', 'SERIALIZABLE'], answer: 2, explain: 'REPEATABLE READ prevents dirty and unrepeatable reads; phantoms need SERIALIZABLE.' } }
  ] },
  { id: 's12', title: '12. Recovery: failures, the log, deferred and immediate update, checkpoints, shadow paging', level: 3, blocks: [
    { t: 'p', text: 'The **recovery manager** guarantees atomicity and durability despite failures. Failures come in three kinds: a **transaction failure** (a logical error or a deadlock victim), a **system crash** (power or software failure: main memory is lost, the disk survives), and a **disk failure** (the disk itself is damaged; recovery needs backups or replicas). Storage is classified as **volatile** (main memory, lost on crash), **non-volatile** (disk) and **stable** (an idealised storage that never loses data, approximated by keeping copies on several disks).' },
    { t: 'p', text: 'The main tool is the **log**, a sequence of records written to stable storage describing every change. The usual records are:' },
    { t: 'table', title: 'Log records', head: ['Record', 'Meaning'], rows: [
      ['<Ti start>', 'Ti has begun'],
      ['<Ti, X, V1, V2>', 'Ti wrote X: old value V1 (for undo), new value V2 (for redo)'],
      ['<Ti, X, V2>', 'in deferred update only the new value is logged'],
      ['<Ti commit>', 'Ti has committed'],
      ['<Ti abort>', 'Ti has aborted'],
      ['<checkpoint L>', 'a checkpoint, with L the list of transactions active at that moment']] },
    { t: 'p', text: '**Write-ahead logging (WAL):** a log record must reach stable storage **before** the data page it describes is written to disk, and all of a transaction’s log records, including <Ti commit>, must be on stable storage before the transaction is reported committed. WAL is what makes undo and redo always possible.' },
    { t: 'table', title: 'Deferred versus immediate update', head: ['', 'Deferred update (NO-UNDO / REDO)', 'Immediate update (UNDO / REDO)'], rows: [
      ['When the database is changed', 'only after the transaction commits', 'any time, even before commit'],
      ['Log records', '<Ti, X, new>', '<Ti, X, old, new>'],
      ['After a crash: committed Ti', 'redo', 'redo'],
      ['After a crash: uncommitted Ti', 'nothing to do; its log records are discarded', 'undo, in reverse log order'],
      ['Order of recovery', 'redo forwards', 'undo backwards and redo forwards (textbooks differ on which pass runs first; the result is the same)']] },
    { t: 'p', text: '**Undo and redo are idempotent**: doing them once or ten times gives the same result, because they set an item to a logged value rather than adding to it. This matters because the system might crash again during recovery.' },
    { t: 'p', text: 'Without checkpoints, recovery would have to scan the whole log and redo every committed transaction since the beginning. A **checkpoint** forces all modified buffers and log records to disk and writes <checkpoint L>. After a crash, transactions that **committed before the checkpoint** need no action at all: their changes are already on disk.' },
    { t: 'svg', title: 'Checkpoint and crash: what happens to each transaction', svg: logSvg, caption: 'T1 committed before the checkpoint: nothing. T2 and T4 committed after it: redo. T3 and T5 had not committed at the crash: undo.' },
    { t: 'steps', title: 'Recovery with a checkpoint (immediate update)', items: ['Find the last <checkpoint L> record.', 'Undo list: start with L; redo list: empty.', 'Scan forward from the checkpoint: on <Ti start> add Ti to the undo list; on <Ti commit> move Ti from the undo list to the redo list.', 'Undo every transaction in the undo list, scanning the log backwards and restoring old values.', 'Redo every transaction in the redo list, scanning forwards and setting new values.', 'Transactions that committed before the checkpoint are ignored.'] },
    { t: 'example', n: '12.1', level: 1, title: 'Simple immediate-update recovery',
      engine: { fn: 'logRecover', args: ['<T1 start><T1,A,100,50><T1 commit><T2 start><T2,B,200,300>', 'immediate'], expect: { redo: ['T1'], undo: ['T2'], values: ['A = 50', 'B = 200'] } },
      problem: 'The log at the crash is <T1 start> <T1, A, 100, 50> <T1 commit> <T2 start> <T2, B, 200, 300>. Which transactions are redone and undone? Final A and B?',
      steps: ['T1 has a commit record: redo, setting A = 50.', 'T2 has no commit record: undo, setting B back to 200.'],
      answer: 'Redo T1, undo T2; A = 50, B = 200.', verify: 'T2’s change must vanish (atomicity) and T1’s must stay (durability) ✓.' },
    { t: 'example', n: '12.2', level: 2, title: 'With a checkpoint',
      engine: { fn: 'logRecover', args: ['<T1 start> <T1, A, 1000, 950> <T1, B, 2000, 2050> <T1 commit> <checkpoint T2> <T2 start> <T2, C, 700, 600> <T3 start> <T3, A, 950, 900> <T3 commit>', 'immediate'], expect: { redo: ['T3'], undo: ['T2'], ignored: ['T1'], values: ['A = 900', 'C = 700'] } },
      problem: 'Log: <T1 start> <T1, A, 1000, 950> <T1, B, 2000, 2050> <T1 commit> <checkpoint T2> <T2 start> <T2, C, 700, 600> <T3 start> <T3, A, 950, 900> <T3 commit>, then a crash. (Treat the checkpoint as listing T2.) What is done?',
      steps: ['T1 committed before the checkpoint: ignore (A = 950 and B = 2050 are already on disk).', 'T2 has no commit: undo C = 700.', 'T3 committed after the checkpoint: redo A = 900.'],
      answer: 'Ignore T1, undo T2, redo T3; A = 900, B = 2050, C = 700.', verify: 'The engine lists only the items it changes: A = 900, C = 700 ✓.' },
    { t: 'example', n: '12.3', level: 3, title: 'Four transactions',
      engine: { fn: 'logRecover', args: ['<T1 start> <T1, A, 50, 80> <T2 start> <T2, B, 100, 90> <T1 commit> <checkpoint T2> <T3 start> <T3, C, 30, 40> <T2, A, 80, 60> <T3 commit> <T4 start> <T4, B, 90, 70>', 'immediate'], expect: { redo: ['T3'], undo: ['T2', 'T4'], ignored: ['T1'], values: ['A = 80', 'B = 100', 'C = 40'] } },
      problem: 'Log: <T1 start> <T1, A, 50, 80> <T2 start> <T2, B, 100, 90> <T1 commit> <checkpoint T2> <T3 start> <T3, C, 30, 40> <T2, A, 80, 60> <T3 commit> <T4 start> <T4, B, 90, 70>, then a crash. Give the redo and undo lists and the final values.',
      steps: ['Undo list starts as {T2} from the checkpoint.', 'Scanning forward: T3 starts (undo list {T2, T3}), T3 commits (move to redo), T4 starts (undo list {T2, T4}).', 'Undo backwards: T4’s B = 90; T2’s A = 80; T2’s B = 100.', 'Redo forwards: T3’s C = 40.', 'T1 committed before the checkpoint: ignored.'],
      answer: 'Undo T2 and T4, redo T3, ignore T1; A = 80, B = 100, C = 40.', verify: 'Undoing backwards restores B first to 90, then to its original 100 ✓.' },
    { t: 'example', n: '12.4', level: 2, title: 'Deferred update',
      engine: { fn: 'logRecover', args: ['<T1 start> <T1, A, 500> <T1, B, 700> <T1 commit> <T2 start> <T2, C, 300> <T3 start> <T3, A, 450> <T3 commit>', 'deferred'], expect: { redo: ['T1', 'T3'], discarded: ['T2'], values: ['A = 450', 'B = 700'] } },
      problem: 'Deferred-update log: <T1 start> <T1, A, 500> <T1, B, 700> <T1 commit> <T2 start> <T2, C, 300> <T3 start> <T3, A, 450> <T3 commit>, then a crash. What happens?',
      steps: ['T1 and T3 committed: redo in log order: A = 500, B = 700, then A = 450.', 'T2 never committed, so it never touched the database: just discard its records. No undo is ever needed.'],
      answer: 'Redo T1 and T3, discard T2; A = 450, B = 700, C unchanged.', verify: 'Deferred update needs only new values, hence <Ti, X, new> records ✓.' },
    { t: 'lab', lab: 'txn', name: 'Transactions lab', text: 'Paste a log with start, update, commit and checkpoint records, choose immediate or deferred update, and the lab lists which transactions are redone, undone, discarded or ignored, every undo and redo step in order, and the final values. The same lab also traces timestamp ordering, checks two-phase locking and counts schedules.' },
    { t: 'p', text: '**Shadow paging** is a recovery method without a log. The database is accessed through a **page table**. When a transaction starts, the current page table is copied as the **shadow page table** and kept unchanged on disk. Every page the transaction modifies is written to a **new** location and the current page table is updated to point there. To commit, the system atomically switches the database root pointer to the current page table. To abort (or after a crash) it simply keeps the shadow table. Advantages: no undo or redo is needed. Disadvantages: copying page tables is costly, data becomes scattered on disk (fragmentation), old pages need garbage collection, and concurrent transactions are hard to support.' },
    { t: 'p', text: '**ARIES**, used by IBM DB2 and SQL Server among others, is the industrial recovery algorithm built on these ideas. It uses log sequence numbers, a three-pass restart (**analysis, redo, undo**), “repeating history” during redo, and compensation log records so that undo itself is logged. For exams you need only the pass names and the WAL principle.' },
    { t: 'hinglish', text: 'Recovery manager atomicity aur durability deta hai. Log mein <Ti, X, old, new>. WAL: pehle log disk par, phir data. Immediate update: committed ka redo, uncommitted ka undo. Deferred update: sirf redo, uncommitted ko bas chhod do. Checkpoint se pehle commit hue ko kuch nahi karna. Shadow paging: purani page table bachao, commit par pointer badlo, log nahi chahiye.' },
    { t: 'check', id: 's12c', q: { type: 'mcq', q: 'In deferred-update recovery, what is done for a transaction that has <Ti start> but no <Ti commit> in the log?', options: ['Undo', 'Redo', 'Undo then redo', 'Nothing; its records are ignored'], answer: 3, explain: 'In deferred update the database is changed only after commit, so an uncommitted transaction changed nothing.' } }
  ] }
  ],
  exam: {
    prelims: ['ACID properties and which component ensures each', 'Transaction state diagram', 'Lost update, dirty read, unrepeatable read, incorrect summary, phantom', 'Number of serial and total schedules', 'Conflicting operations; precedence graph; equivalent serial order', 'View serializability, blind writes', 'Recoverable, cascadeless and strict schedules; cascading rollback', 'Shared and exclusive locks; compatibility matrix', 'Basic, conservative, strict and rigorous 2PL; lock point', 'Deadlock: wait-for graph, wait-die, wound-wait, starvation', 'Timestamp ordering and Thomas’ write rule', 'SQL isolation levels and the anomalies they allow', 'Log records, WAL, deferred and immediate update, checkpoints, shadow paging'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on transactions is available in this project’s verified sources, so none is shown as a PYQ. Transactions, concurrency control and recovery are listed under DBMS in the STET and TRE Computer Science syllabi (as reported; see the Official syllabus register). The practice questions below are AI-generated and labelled, and every numerical answer is checked by the transaction engines.'
  },
  summary: {
    points: ['A transaction is one logical unit of work; it ends with COMMIT or ROLLBACK.', 'ACID: atomicity and durability by the recovery manager, isolation by concurrency control, consistency by the programmer with constraints.', 'States: active → partially committed → committed, or → failed → aborted; both end terminated.', 'Problems without control: lost update (R1 R2 W1 W2), dirty read, unrepeatable read, incorrect summary, phantom.', 'n transactions have n! serial schedules; total schedules = (Σkᵢ)! ÷ Πkᵢ!.', 'Conflict = different transactions, same item, at least one write. Precedence graph acyclic ⇔ conflict serializable; topological orders give the serial orders.', 'View equivalence: same initial reads, same reads-from, same final writes. Conflict serializable ⇒ view serializable. View-but-not-conflict needs a blind write. Testing view serializability is NP-complete.', 'Recoverable: a reader commits after the writer it read from. Cascadeless: read only committed data. Strict: no read or write of X until its last writer ends. Strict ⊂ cascadeless ⊂ recoverable.', 'S locks are shared, X locks exclusive. 2PL: growing then shrinking; ensures conflict serializability; serial order = order of lock points.', 'Strict 2PL holds X locks to commit (strict schedules); rigorous holds all locks; conservative takes all locks first (no deadlock).', 'Deadlock ⇔ cycle in the wait-for graph. Wait-die: old waits, young dies. Wound-wait: old wounds, young waits. Restart with the old timestamp: no starvation.', 'Timestamp ordering: read rejected if TS < W-TS; write rejected if TS < R-TS or TS < W-TS. No deadlock. Thomas’ rule ignores a write with TS < W-TS (but not TS < R-TS).', 'Isolation levels remove anomalies one by one: READ UNCOMMITTED, READ COMMITTED (no dirty read), REPEATABLE READ (no unrepeatable read), SERIALIZABLE (no phantom).', 'Recovery: WAL; immediate update = undo uncommitted + redo committed; deferred update = redo committed only; transactions committed before the last checkpoint are ignored; shadow paging needs no log.'],
    dates: [['1976', 'Eswaran, Gray, Lorie and Traiger publish the theory of serializability and two-phase locking'], ['1979', 'R. H. Thomas describes the write rule now named after him'], ['1983', 'Härder and Reuter coin the term ACID'], ['1992', 'Mohan and colleagues at IBM publish the ARIES recovery algorithm']],
    terms: [['transaction', 'a unit of work that is done completely or not at all'], ['schedule', 'an interleaving of the operations of transactions that keeps each one’s own order'], ['conflict', 'two operations of different transactions on the same item, at least one a write'], ['precedence graph', 'edge Ti → Tj when an operation of Ti conflicts with a later one of Tj'], ['blind write', 'a write on an item the transaction did not read first'], ['cascading rollback', 'one abort forcing others that read its data to abort'], ['lock point', 'the moment a 2PL transaction obtains its last lock'], ['wait-for graph', 'edge Ti → Tj when Ti waits for a lock held by Tj'], ['Thomas’ write rule', 'ignore an obsolete write instead of rolling back'], ['WAL', 'write the log record before the data page'], ['checkpoint', 'point after which earlier committed work is known to be on disk'], ['shadow paging', 'keep the old page table; switch pointers on commit']],
    memory: ['Atomicity + Durability = recovery; Isolation = concurrency control; Consistency = programmer.', 'Lost update pattern: R1 R2 W1 W2.', 'Two reads never conflict.', 'Cycle = not conflict serializable.', 'Not conflict serializable + no blind write = not view serializable.', 'Strict ⊂ Cascadeless ⊂ Recoverable.', '2PL: no lock after the first unlock.', 'Wait-die: old waits, young dies. Wound-wait: old wounds, young waits.', 'Thomas skips an obsolete write, never a late write after a younger read.', 'Levels: dirty → unrepeatable → phantom, removed one per step up.', 'Committed before the checkpoint: do nothing. After: redo. Uncommitted: undo.']
  },
  formulaSheet: [
    ['Serial schedules', 'n transactions → n!'],
    ['All schedules', '(k₁ + k₂ + … + kₙ)! ÷ (k₁! × k₂! × … × kₙ!)'],
    ['Conflict', 'different transactions + same item + at least one write'],
    ['Conflict serializable', 'precedence graph has no cycle; serial orders = topological orders'],
    ['View equivalent', 'same initial reads, same reads-from, same final writes'],
    ['Recoverable', 'Tj reads from Ti ⇒ Ti commits before Tj commits'],
    ['Cascadeless', 'read only committed values'],
    ['Strict', 'no read or write of X until the last writer of X has committed or aborted'],
    ['Lock compatibility', 'S–S grant; S–X, X–S, X–X wait'],
    ['2PL', 'all lock operations before the first unlock; order = lock points'],
    ['Wait-die / wound-wait', 'older requester: wait / wound; younger requester: die / wait'],
    ['Timestamp read', 'reject if TS(Ti) < W-TS(X); else R-TS(X) = max(R-TS(X), TS(Ti))'],
    ['Timestamp write', 'reject if TS(Ti) < R-TS(X) or TS(Ti) < W-TS(X); Thomas: ignore if only TS(Ti) < W-TS(X)'],
    ['Immediate update recovery', 'undo uncommitted (backwards, old values), redo committed (forwards, new values)'],
    ['Deferred update recovery', 'redo committed only; discard uncommitted']
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which ACID property ensures that a committed transfer survives a power failure?', options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'], answer: 3, explain: 'Durability: committed changes persist, using the log on stable storage.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'Who is mainly responsible for the consistency property?', options: ['Recovery manager', 'Lock manager', 'Application programmer', 'Buffer manager'], answer: 2, explain: 'Consistency depends on the transaction’s own logic, helped by integrity constraints.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'From which state can a transaction move directly to Committed?', options: ['Active', 'Partially committed', 'Failed', 'Aborted'], answer: 1, explain: 'Active → Partially committed → Committed.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'Which pair of operations does NOT conflict?', options: ['R1(A), W2(A)', 'W1(A), R2(A)', 'R1(A), R2(A)', 'W1(A), W2(A)'], answer: 2, explain: 'Two reads of the same item never conflict.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'How many serial schedules are possible for 4 transactions?', options: ['4', '8', '16', '24'], answer: 3, explain: '4! = 24.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'M', q: 'How many schedules are possible for two transactions with 2 operations each and a third with 2 operations?', options: ['6', '24', '90', '720'], answer: 2, explain: '6! ÷ (2! × 2! × 2!) = 720 ÷ 8 = 90.', engine: { fn: 'scheduleCount', args: ['2, 2, 2'], expect: { total: 90, serial: 6 } }, label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'A = 100. T1: A = A − 10, T2: A = A + 20, run as R1(A) R2(A) W1(A) W2(A). Final A?', options: ['90', '110', '120', '130'], answer: 2, explain: 'W2 writes 100 + 20 = 120 from the stale read, overwriting T1’s 90: a lost update.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'E', q: 'T1 counts rows with dept = ‘CS’, T2 inserts a CS row and commits, T1 counts again and gets one more. This is a:', options: ['Dirty read', 'Lost update', 'Phantom', 'Deadlock'], answer: 2, explain: 'A new row matching the condition appeared: a phantom.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: 'Is R1(A) W1(A) R2(A) W2(A) R1(B) W1(B) R2(B) W2(B) conflict serializable?', options: ['Yes, T1 → T2', 'Yes, T2 → T1', 'No', 'Only view serializable'], answer: 0, explain: 'Every conflict goes from T1 to T2.', engine: { fn: 'conflictSerial', args: ['R1(A) W1(A) R2(A) W2(A) R1(B) W1(B) R2(B) W2(B)'], expect: { serializable: true, order: 'T1 → T2' } }, label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'The equivalent serial order of R1(A) R2(A) W1(B) W2(B) R3(B) W3(A) is:', options: ['T1 → T2 → T3', 'T2 → T1 → T3', 'T3 → T2 → T1', 'Not serializable'], answer: 0, explain: 'W1(B) before W2(B): T1 → T2; W1(B), W2(B) before R3(B): T1 → T3, T2 → T3; R1(A), R2(A) before W3(A): T1 → T3, T2 → T3.', engine: { fn: 'conflictSerial', args: ['R1(A) R2(A) W1(B) W2(B) R3(B) W3(A)'], expect: { serializable: true, order: 'T1 → T2 → T3' } }, label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'H', q: 'For R2(A) R1(B) W2(A) R3(A) W1(B) W3(B) W2(B), the precedence graph:', options: ['has no cycle', 'has the cycle T2 → T3 → T2', 'has the cycle T1 → T2 → T1', 'has no edges'], answer: 1, explain: 'W2(A) before R3(A): T2 → T3; W3(B) before W2(B): T3 → T2.', engine: { fn: 'conflictSerial', args: ['R2(A) R1(B) W2(A) R3(A) W1(B) W3(B) W2(B)'], expect: { serializable: false, cycle: [3, 2, 3] } }, label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'How many serial schedules are conflict equivalent to R1(A) W1(A) R2(B) W2(B) R3(A)?', options: ['1', '2', '3', '6'], answer: 2, explain: 'Only T1 → T3 is required; T2 is free: 3 orders.', engine: { fn: 'conflictSerial', args: ['R1(A) W1(A) R2(B) W2(B) R3(A)'], expect: { orders: ['T1 → T2 → T3', 'T1 → T3 → T2', 'T2 → T1 → T3'] } }, label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'H', q: 'R1(A) W2(A) W1(A) W3(A) is:', options: ['conflict serializable', 'view serializable but not conflict serializable', 'neither', 'not a valid schedule'], answer: 1, explain: 'The conflict graph has a cycle, but with blind writes W2, W3 it is view equivalent to T1 → T2 → T3.', engine: { fn: 'viewSerial', args: ['R1(A) W2(A) W1(A) W3(A)'], expect: { serializable: true, conflictSerializable: false } }, label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'M', q: 'Which statement is true?', options: ['Every view serializable schedule is conflict serializable', 'Every conflict serializable schedule is view serializable', 'View serializability is tested with a precedence graph in linear time', 'Blind writes make a schedule non-serializable'], answer: 1, explain: 'Conflict serializability implies view serializability; the converse needs blind writes and testing it is NP-complete.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'H', q: 'Is R2(A) W1(A) W2(A) W3(A) view serializable?', options: ['No', 'Yes, T1 → T2 → T3', 'Yes, T2 → T1 → T3', 'Yes, T3 → T2 → T1'], answer: 2, explain: 'T2 reads the initial A, so it is first; T3 writes last.', engine: { fn: 'viewSerial', args: ['R2(A) W1(A) W2(A) W3(A)'], expect: { serializable: true, order: 'T2 → T1 → T3' } }, label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'Classify R1(A) W1(A) R2(A) C2 C1.', options: ['Strict', 'Cascadeless', 'Recoverable but not cascadeless', 'Not recoverable'], answer: 3, explain: 'T2 read from T1 but committed first.', engine: { fn: 'recoverability', args: ['R1(A) W1(A) R2(A) C2 C1'], expect: { classification: 'not recoverable' } }, label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'Classify W1(A) W2(A) C1 C2.', options: ['Not recoverable', 'Recoverable but not cascadeless', 'Cascadeless but not strict', 'Strict'], answer: 2, explain: 'No reads, so cascadeless; but T2 overwrites uncommitted T1’s A, so not strict.', engine: { fn: 'recoverability', args: ['W1(A) W2(A) C1 C2'], expect: { classification: 'cascadeless but not strict' } }, label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'Classify R1(A) W1(A) C1 R2(A) W2(A) C2.', options: ['Not recoverable', 'Recoverable only', 'Cascadeless only', 'Strict'], answer: 3, explain: 'T2 touches A only after T1 commits.', engine: { fn: 'recoverability', args: ['R1(A) W1(A) C1 R2(A) W2(A) C2'], expect: { classification: 'strict' } }, label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'M', q: 'In W1(A) R2(A) W2(B) R3(B) A1, how many transactions must be rolled back?', options: ['1', '2', '3', '0'], answer: 2, explain: 'T1 aborts; T2 read from T1; T3 read from T2: a cascading rollback of all three.', engine: { fn: 'recoverability', args: ['W1(A) R2(A) W2(B) R3(B) A1'], expect: { cascadeless: false } }, label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'E', q: 'T1 holds a shared lock on A. T2 requests an exclusive lock on A. T2:', options: ['gets the lock', 'waits', 'wounds T1', 'converts T1’s lock'], answer: 1, explain: 'S and X are incompatible.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'Which sequence violates two-phase locking?', options: ['LS(A) LX(B) U(A) U(B)', 'LS(A) R(A) U(A) LX(B) W(B) U(B)', 'LX(A) LX(B) W(A) W(B) C U(A) U(B)', 'LS(A) LX(A) W(A) U(A)'], answer: 1, explain: 'LX(B) comes after U(A).', engine: { fn: 'twoPL', args: ['LS(A) R(A) U(A) LX(B) W(B) U(B)'], expect: { twoPhase: false } }, label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'M', q: 'LS(A) LX(B) R(A) W(B) U(A) C U(B) follows:', options: ['basic 2PL only', 'strict 2PL but not rigorous', 'rigorous 2PL', 'no 2PL'], answer: 1, explain: 'X lock held to commit (strict) but S lock released before it (not rigorous).', engine: { fn: 'twoPL', args: ['LS(A) LX(B) R(A) W(B) U(A) C U(B)'], expect: { strict: true, rigorous: false } }, label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'E', q: 'Under 2PL, the equivalent serial order is the order of the transactions’:', options: ['start times', 'lock points', 'commit times always', 'first unlocks'], answer: 1, explain: 'For basic 2PL the serialization order is the order of lock points (for rigorous 2PL this equals commit order).', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'Strict 2PL guarantees schedules that are:', options: ['deadlock-free', 'strict and conflict serializable', 'view serializable only', 'not recoverable'], answer: 1, explain: 'Holding X locks to commit gives strict schedules; 2PL gives conflict serializability. Deadlocks remain possible.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'Wait-die: T15 (timestamp 15) requests an item held by T10. T15:', options: ['waits', 'dies', 'wounds T10', 'gets the item'], answer: 1, explain: 'The younger requester dies.', engine: { fn: 'deadlockPrevent', args: ['wait-die', 15, 10], expect: { action: 'die' } }, label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'M', q: 'Wound-wait: T5 requests an item held by T10. What happens?', options: ['T5 waits', 'T5 dies', 'T10 is rolled back', 'Both wait'], answer: 2, explain: 'The older requester wounds the younger holder.', engine: { fn: 'deadlockPrevent', args: ['wound-wait', 5, 10], expect: { action: 'wound' } }, label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'E', q: 'A deadlock exists exactly when the wait-for graph:', options: ['has a node with no edges', 'has a cycle', 'is a tree', 'has more than 3 nodes'], answer: 1, explain: 'A cycle in the wait-for graph means a deadlock.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'H', q: 'TS(T1)=1, TS(T2)=2. Under basic timestamp ordering, R1(A) W2(A) W1(A) R2(A):', options: ['T1 is rolled back', 'T2 is rolled back', 'both commit', 'deadlock occurs'], answer: 0, explain: 'W1(A) has TS 1 < W-TS(A) = 2.', engine: { fn: 'tsOrder', args: ['R1(A) W2(A) W1(A) R2(A)', '', false], expect: { rolledBack: ['T1'] } }, label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'H', q: 'The same schedule R1(A) W2(A) W1(A) R2(A) with Thomas’ write rule:', options: ['T1 is rolled back', 'W1(A) is ignored and nobody is rolled back', 'T2 is rolled back', 'R2(A) is ignored'], answer: 1, explain: 'TS 1 < W-TS 2 but ≥ R-TS 1: an obsolete write, ignored.', engine: { fn: 'tsOrder', args: ['R1(A) W2(A) W1(A) R2(A)', '', true], expect: { rolledBack: [] } }, label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'H', q: 'TS(T1)=1, TS(T2)=2. W2(A) R1(A) W1(A) under basic timestamp ordering:', options: ['T1 is rolled back at R1(A)', 'T1 is rolled back at W1(A)', 'T2 is rolled back', 'all allowed'], answer: 0, explain: 'R1(A): TS 1 < W-TS(A) = 2, so T1 is rolled back before it writes.', engine: { fn: 'tsOrder', args: ['W2(A) R1(A) W1(A)', '', false], expect: { rolledBack: ['T1'], skipped: ['W1(A)'] } }, label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'E', q: 'Which isolation level allows dirty reads?', options: ['READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ', 'SERIALIZABLE'], answer: 0, explain: 'Only READ UNCOMMITTED allows dirty reads.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'M', q: 'At REPEATABLE READ, which anomaly is still possible in the SQL standard?', options: ['Dirty read', 'Unrepeatable read', 'Phantom', 'None'], answer: 2, explain: 'Phantoms are removed only at SERIALIZABLE.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'M', q: 'The default isolation level of MySQL’s InnoDB engine is:', options: ['READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ', 'SERIALIZABLE'], answer: 2, explain: 'InnoDB defaults to REPEATABLE READ; Oracle and PostgreSQL default to READ COMMITTED.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'E', q: 'Write-ahead logging requires that:', options: ['data pages are written before log records', 'log records are written before the data pages they describe', 'no log is kept', 'logs are kept only in memory'], answer: 1, explain: 'The log record must reach stable storage first.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'Log: <T1 start><T1, A, 100, 50><T1 commit><T2 start><T2, B, 200, 300>, crash (immediate update). Final B?', options: ['200', '300', '500', '50'], answer: 0, explain: 'T2 is uncommitted, so it is undone: B = 200.', engine: { fn: 'logRecover', args: ['<T1 start><T1,A,100,50><T1 commit><T2 start><T2,B,200,300>', 'immediate'], expect: { values: ['A = 50', 'B = 200'] } }, label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'Log: <T1 start> <T1, A, 50, 80> <T2 start> <T2, B, 100, 90> <T1 commit> <checkpoint T2> <T3 start> <T3, C, 30, 40> <T2, A, 80, 60> <T3 commit> <T4 start> <T4, B, 90, 70>, crash. Which are undone?', options: ['T2 only', 'T4 only', 'T2 and T4', 'T1, T2 and T4'], answer: 2, explain: 'T2 and T4 never committed; T3 is redone; T1 committed before the checkpoint.', engine: { fn: 'logRecover', args: ['<T1 start> <T1, A, 50, 80> <T2 start> <T2, B, 100, 90> <T1 commit> <checkpoint T2> <T3 start> <T3, C, 30, 40> <T2, A, 80, 60> <T3 commit> <T4 start> <T4, B, 90, 70>', 'immediate'], expect: { undo: ['T2', 'T4'], redo: ['T3'] } }, label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'M', q: 'Deferred update: <T0 start> <T0, A, 950> <T0, B, 2050> <T0 commit> <T1 start> <T1, C, 600>, crash. What is done?', options: ['Redo T0, undo T1', 'Redo T0, T1 discarded', 'Undo both', 'Redo both'], answer: 1, explain: 'Deferred update never needs undo; T1’s records are ignored.', engine: { fn: 'logRecover', args: ['<T0 start> <T0, A, 950> <T0, B, 2050> <T0 commit> <T1 start> <T1, C, 600>', 'deferred'], expect: { redo: ['T0'], discarded: ['T1'] } }, label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'E', q: 'Which recovery technique needs no log?', options: ['Deferred update', 'Immediate update', 'Shadow paging', 'ARIES'], answer: 2, explain: 'Shadow paging keeps the old page table and switches pointers on commit.', label: 'AI-generated practice' },
    { id: 'p39', type: 'mcq', difficulty: 'M', q: 'Which protocol is deadlock-free because no transaction ever waits?', options: ['Strict 2PL', 'Basic timestamp ordering', 'Rigorous 2PL', 'Basic 2PL'], answer: 1, explain: 'Timestamp ordering rolls back instead of waiting.', label: 'AI-generated practice' },
    { id: 'p40', type: 'mcq', difficulty: 'H', q: 'Is W1(A) R2(A) W3(A) W2(A) R1(A) view serializable?', options: ['Yes, T3 → T1 → T2', 'Yes, T1 → T2 → T3', 'No', 'Yes, T2 → T3 → T1'], answer: 2, explain: 'T1 must read A from T3 yet T1 writes A itself before that read; no serial order satisfies all three view conditions.', engine: { fn: 'viewSerial', args: ['W1(A) R2(A) W3(A) W2(A) R1(A)'], expect: { serializable: false } }, label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'What does ACID stand for?', a: 'Atomicity, Consistency, Isolation, Durability.' },
    { q: 'Which component ensures atomicity and durability?', a: 'The recovery manager, using the log.' },
    { q: 'Transaction states?', a: 'Active, partially committed, committed, failed, aborted, terminated.' },
    { q: 'Pattern of a lost update?', a: 'R1(A) R2(A) W1(A) W2(A): T2 overwrites T1’s write.' },
    { q: 'When do two operations conflict?', a: 'Different transactions, same item, at least one is a write.' },
    { q: 'Test for conflict serializability?', a: 'Precedence graph has no cycle; serial orders are its topological orders.' },
    { q: 'Three conditions of view equivalence?', a: 'Same initial reads, same reads-from, same final writes.' },
    { q: 'What must a view-but-not-conflict serializable schedule contain?', a: 'At least one blind write.' },
    { q: 'Rule for a recoverable schedule?', a: 'If Tj reads from Ti, Ti commits before Tj commits.' },
    { q: 'Cascadeless schedule?', a: 'Transactions read only committed data, so aborts never cascade.' },
    { q: 'Order of the recoverability classes?', a: 'Strict ⊂ cascadeless ⊂ recoverable.' },
    { q: 'Two-phase locking rule?', a: 'No lock may be obtained after the first unlock.' },
    { q: 'Strict versus rigorous 2PL?', a: 'Strict holds exclusive locks to commit; rigorous holds all locks to commit.' },
    { q: 'Wait-die versus wound-wait?', a: 'Wait-die: older waits, younger dies. Wound-wait: older wounds the younger, younger waits.' },
    { q: 'Thomas’ write rule?', a: 'If TS(Ti) < W-TS(X) (and not < R-TS(X)), ignore Ti’s write instead of rolling Ti back.' },
    { q: 'Isolation level that prevents phantoms?', a: 'SERIALIZABLE.' },
    { q: 'What is WAL?', a: 'Write-ahead logging: log records reach stable storage before the data pages they describe.' },
    { q: 'Immediate-update recovery after a crash?', a: 'Undo uncommitted transactions, redo committed ones since the last checkpoint.' }
  ]
});
})();
