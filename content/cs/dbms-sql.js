/* FULL CHAPTER — SQL: the sub-languages (DDL, DML, DQL, DCL, TCL) and data types; CREATE, ALTER, DROP, TRUNCATE and
   constraints (NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY with ON DELETE actions, CHECK, DEFAULT); INSERT, UPDATE and
   DELETE; SELECT with WHERE, DISTINCT, aliases, computed columns, ORDER BY and LIMIT; comparison, BETWEEN, IN, LIKE and
   NULL with three-valued logic; aggregate functions, GROUP BY, HAVING and the logical order of evaluation; inner, outer,
   natural, cross and self joins; subqueries (single-row, IN, ANY/ALL, EXISTS, correlated, in FROM) including the
   N-th highest salary; UNION, INTERSECT, EXCEPT; views and indexes; GRANT and REVOKE; transactions with COMMIT,
   ROLLBACK and SAVEPOINT; stored procedures, functions, triggers and cursors; translating between SQL and relational
   algebra. Covers syllabus chapter DB.4 (STET Paper II and BPSC TRE CS units on DBMS: SQL).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("DBMS SQL chapter") with the SQL engine in app/js/engines.js. Practice questions are AI-generated
   (labelled). */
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
function tbl(x, y, cols, rows, w, o) { o = o || {}; var s = '', h = o.h || 24; cols.forEach(function (c, j) { s += cell(x + j * w, y, w, h, c, o.headFill || DIM, { bold: true, size: 12 }); }); rows.forEach(function (r, i) { r.forEach(function (v, j) { var f = (o.rowFill && o.rowFill(i, j)) || 'var(--surface)'; s += cell(x + j * w, y + h * (i + 1), w, h, v, f, { size: 12 }); }); }); return s; }

/* 1. The five sub-languages of SQL */
var langSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="A tree with SQL at the top and five branches. DDL, data definition, holds CREATE, ALTER, DROP, TRUNCATE and RENAME and works on structure. DML, data manipulation, holds INSERT, UPDATE and DELETE and works on rows. DQL, data query, holds SELECT. DCL, data control, holds GRANT and REVOKE and works on permissions. TCL, transaction control, holds COMMIT, ROLLBACK and SAVEPOINT." style="' + S + '">';
  o += rect(290, 10, 100, 34, HI, 6) + t(340, 32, 'SQL', { anchor: 'middle', bold: true, size: 15 });
  var B = [['DDL', 'definition', ['CREATE', 'ALTER', 'DROP', 'TRUNCATE', 'RENAME'], 'structure'], ['DML', 'manipulation', ['INSERT', 'UPDATE', 'DELETE'], 'rows'], ['DQL', 'query', ['SELECT'], 'reading'], ['DCL', 'control', ['GRANT', 'REVOKE'], 'permissions'], ['TCL', 'transaction control', ['COMMIT', 'ROLLBACK', 'SAVEPOINT'], 'transactions']];
  B.forEach(function (b, i) {
    var x = 14 + i * 133, cx = x + 60;
    o += line(340, 44, cx, 70);
    o += rect(x, 70, 120, 44, i === 2 ? OK : DIM, 6) + t(cx, 89, b[0], { anchor: 'middle', bold: true, size: 14 }) + t(cx, 106, b[1], { anchor: 'middle', size: 11 });
    b[2].forEach(function (c, j) { o += t(cx, 136 + j * 17, c, { anchor: 'middle', mono: true, size: 12 }); });
    o += t(cx, 238, 'acts on ' + b[3], { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  });
  return o + '</svg>';
})();

/* 2. Written order versus logical order of a SELECT */
var orderSvg = (function () {
  var o = '<svg viewBox="0 0 680 320" role="img" aria-label="Two columns. On the left, the order in which a SELECT statement is written: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT. On the right, the logical order in which the database evaluates it: 1 FROM and JOIN, 2 WHERE, 3 GROUP BY, 4 HAVING, 5 SELECT, 6 DISTINCT, 7 ORDER BY, 8 LIMIT. Arrows join each clause to its place. So WHERE runs before grouping and cannot use aggregates, and ORDER BY runs after SELECT and can use column aliases." style="' + S + '">';
  o += t(150, 22, 'Written order', { anchor: 'middle', bold: true, size: 14 }) + t(520, 22, 'Logical (evaluation) order', { anchor: 'middle', bold: true, size: 14 });
  var W = ['SELECT [DISTINCT]', 'FROM … JOIN', 'WHERE', 'GROUP BY', 'HAVING', 'ORDER BY', 'LIMIT'];
  var L = ['1 FROM … JOIN', '2 WHERE', '3 GROUP BY', '4 HAVING', '5 SELECT', '6 DISTINCT', '7 ORDER BY', '8 LIMIT'];
  var map = [4, 0, 1, 2, 3, 6, 7];
  W.forEach(function (w, i) { o += rect(70, 36 + i * 34, 160, 26, i === 0 ? HI : 'var(--surface)', 4) + t(150, 54 + i * 34, w, { anchor: 'middle', mono: true, size: 12 }); });
  L.forEach(function (w, i) { o += rect(440, 36 + i * 32, 160, 26, i === 4 || i === 5 ? HI : 'var(--surface)', 4) + t(520, 54 + i * 32, w, { anchor: 'middle', mono: true, size: 12 }); });
  map.forEach(function (j, i) { o += arrow(232, 49 + i * 34, 438, 49 + j * 32, i === 0 ? ACC : null); });
  o += t(340, 312, 'WHERE runs before GROUP BY, so it cannot use COUNT( ) or AVG( ); HAVING runs after.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 3. GROUP BY and HAVING step by step */
var groupSvg = (function () {
  var o = '<svg viewBox="0 0 680 310" role="img" aria-label="SELECT dept, COUNT(*), AVG(marks) FROM Student GROUP BY dept HAVING AVG(marks) &gt; 70, shown in three steps. Step 1: the seven Student rows. Step 2: the rows sorted into three groups by dept: CS with 82, 91 and 74; EE with 67 and 58; ME with NULL and 88. Step 3: one row per group: CS count 3 average 82.33; EE count 2 average 62.5; ME count 2 average 88, because AVG ignores the NULL. HAVING removes EE, whose average is not above 70." style="' + S + '">';
  o += t(340, 18, 'SELECT dept, COUNT(*), AVG(marks) … GROUP BY dept HAVING AVG(marks) > 70', { anchor: 'middle', size: 12, mono: true, bold: true });
  o += t(90, 42, '1. rows', { anchor: 'middle', bold: true, size: 12 });
  var rows = [['Asha', 'CS', '82'], ['Ravi', 'EE', '67'], ['Meena', 'CS', '91'], ['Kunal', 'ME', 'NULL'], ['Neha', 'CS', '74'], ['Imran', 'EE', '58'], ['Pooja', 'ME', '88']];
  o += tbl(10, 50, ['name', 'dept', 'marks'], rows, 54, { h: 26 });
  var G = [['CS', ['82', '91', '74'], OK], ['EE', ['67', '58'], DIM], ['ME', ['NULL', '88'], OK]];
  o += t(330, 42, '2. groups by dept', { anchor: 'middle', bold: true, size: 12 });
  var y = 52;
  G.forEach(function (g) { var h = 20 + g[1].length * 18; o += rect(262, y, 136, h, g[2], 6) + t(276, y + 16, g[0], { bold: true, size: 13 }); g[1].forEach(function (v, k) { o += t(330, y + 18 + k * 18, 'marks ' + v, { size: 12, mono: true }); }); y += h + 10; });
  o += arrow(176, 150, 258, 150);
  o += t(560, 42, '3. one row per group', { anchor: 'middle', bold: true, size: 12 });
  o += tbl(440, 52, ['dept', 'COUNT(*)', 'AVG'], [['CS', '3', '82.33'], ['EE', '2', '62.5'], ['ME', '2', '88']], 76, { rowFill: function (i) { return i === 1 ? DIM : OK; } });
  o += arrow(400, 120, 436, 120);
  o += line(446, 112, 662, 112, ACC, 2);
  o += t(550, 172, 'HAVING AVG > 70 drops EE', { anchor: 'middle', size: 12, fill: ACC, bold: true });
  o += t(550, 196, 'ME: AVG = 88 ÷ 1 value = 88', { anchor: 'middle', size: 12 });
  o += t(550, 214, '(the NULL is ignored, COUNT(*) = 2', { anchor: 'middle', size: 12 });
  o += t(550, 232, 'but COUNT(marks) = 1)', { anchor: 'middle', size: 12 });
  o += t(340, 300, 'Result: CS 3 82.33 and ME 2 88. WHERE filters rows before step 2; HAVING filters groups after step 3.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 4. Inner, left, right and full joins counted */
var joinSvg = (function () {
  var o = '<svg viewBox="0 0 680 300" role="img" aria-label="Student has 7 rows and Course has 6. Joined on dept, CS students meet 3 CS courses, EE students meet 1 EE course and ME students meet 1 ME course, giving 3 times 3 plus 2 times 1 plus 2 times 1, which is 13 matched pairs. No student is unmatched, so the left join also has 13 rows. Course X1 Ethics of department HS has no student, so the right join adds 1 row with NULL student columns, 14 rows, and the full join also has 14 rows." style="' + S + '">';
  o += t(340, 20, 'Student ⋈ Course ON s.dept = c.dept', { anchor: 'middle', bold: true, size: 14, mono: true });
  var SD = [['CS', 3], ['EE', 2], ['ME', 2]], CD = [['CS', 3, 'C1 C2 C3'], ['EE', 1, 'E1'], ['ME', 1, 'M1'], ['HS', 1, 'X1']];
  o += t(110, 46, 'Student (7 rows)', { anchor: 'middle', bold: true, size: 12 });
  SD.forEach(function (d, i) { o += rect(40, 56 + i * 46, 140, 36, OK, 6) + t(110, 79 + i * 46, d[0] + ': ' + d[1] + ' students', { anchor: 'middle', size: 12 }); });
  o += t(570, 46, 'Course (6 rows)', { anchor: 'middle', bold: true, size: 12 });
  CD.forEach(function (d, i) { o += rect(490, 56 + i * 46, 160, 36, i === 3 ? HI : OK, 6) + t(570, 79 + i * 46, d[0] + ': ' + d[2], { anchor: 'middle', size: 12 }); });
  SD.forEach(function (d, i) { o += line(182, 74 + i * 46, 488, 74 + i * 46, 'var(--ink2)', 1.4); o += t(335, 70 + i * 46, d[1] + ' × ' + CD[i][1] + ' = ' + d[1] * CD[i][1] + ' pairs', { anchor: 'middle', size: 12 }); });
  o += t(400, 216, 'no student', { anchor: 'middle', size: 12, fill: ACC }) + arrow(440, 212, 488, 212, ACC);
  o += tbl(110, 234, ['INNER', 'LEFT', 'RIGHT', 'FULL'], [['9 + 2 + 2 = 13', '13 + 0 = 13', '13 + 1 = 14', '13 + 0 + 1 = 14']], 115);
  return o + '</svg>';
})();

/* 5. Three-valued logic */
var nullSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Truth tables of SQL three-valued logic with TRUE, FALSE and UNKNOWN. AND: TRUE AND UNKNOWN is UNKNOWN, FALSE AND UNKNOWN is FALSE, UNKNOWN AND UNKNOWN is UNKNOWN. OR: TRUE OR UNKNOWN is TRUE, FALSE OR UNKNOWN is UNKNOWN. NOT UNKNOWN is UNKNOWN. Any comparison with NULL, even NULL = NULL, is UNKNOWN. WHERE keeps a row only when the condition is TRUE." style="' + S + '">';
  var V = ['T', 'F', 'U'];
  function grid(x, title, f) {
    var s = t(x + 80, 22, title, { anchor: 'middle', bold: true, size: 13 }), w = 40;
    s += cell(x, 32, w, 26, '', DIM);
    V.forEach(function (v, j) { s += cell(x + w * (j + 1), 32, w, 26, v, DIM, { bold: true }); s += cell(x, 32 + 26 * (j + 1), w, 26, v, DIM, { bold: true }); });
    V.forEach(function (a, i) { V.forEach(function (b, j) { var r = f(a, b); s += cell(x + w * (j + 1), 32 + 26 * (i + 1), w, 26, r, r === 'U' ? HI : 'var(--surface)'); }); });
    return s;
  }
  function and(a, b) { return a === 'F' || b === 'F' ? 'F' : a === 'U' || b === 'U' ? 'U' : 'T'; }
  function or(a, b) { return a === 'T' || b === 'T' ? 'T' : a === 'U' || b === 'U' ? 'U' : 'F'; }
  o += grid(20, 'AND', and) + grid(230, 'OR', or);
  o += t(520, 22, 'NOT', { anchor: 'middle', bold: true, size: 13 });
  [['T', 'F'], ['F', 'T'], ['U', 'U']].forEach(function (p, i) { o += cell(480, 32 + 26 * i, 40, 26, p[0], DIM, { bold: true }) + cell(520, 32 + 26 * i, 40, 26, p[1], p[1] === 'U' ? HI : 'var(--surface)'); });
  o += t(340, 166, 'T = TRUE, F = FALSE, U = UNKNOWN. marks = NULL, marks &lt;&gt; NULL and even NULL = NULL are all U.', { anchor: 'middle', size: 12 });
  o += t(340, 188, 'WHERE and HAVING keep a row only when the condition is T; U behaves like F there.', { anchor: 'middle', size: 12, bold: true });
  o += t(340, 210, 'Test for NULL with IS NULL / IS NOT NULL, which are always T or F.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 6. A transaction with a savepoint */
var txnSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="A timeline of a transaction on table A. START TRANSACTION. INSERT 1, so A holds 1. SAVEPOINT s1. INSERT 2, so A holds 1 and 2. ROLLBACK TO s1 undoes only the second insert, so A holds 1 and the transaction is still open. INSERT 3, so A holds 1 and 3. COMMIT makes 1 and 3 permanent. A later ROLLBACK cannot undo committed work." style="' + S + '">';
  var ev = [['START', '{ }'], ['INSERT 1', '{1}'], ['SAVEPOINT s1', '{1}'], ['INSERT 2', '{1, 2}'], ['ROLLBACK TO s1', '{1}'], ['INSERT 3', '{1, 3}'], ['COMMIT', '{1, 3} saved']];
  o += line(30, 90, 660, 90, 'var(--ink2)', 2) + head(30, 90, 666, 90);
  ev.forEach(function (e, i) {
    var x = 50 + i * 95, hot = i === 4 || i === 6;
    o += '<circle cx="' + x + '" cy="90" r="6" fill="' + (hot ? ACC : 'var(--ink2)') + '"/>';
    o += t(x, i % 2 ? 66 : 50, e[0], { anchor: 'middle', size: 11, mono: true, bold: hot });
    o += rect(x - 40, 106, 80, 26, i === 6 ? OK : 'var(--surface)', 4) + t(x, 124, e[1], { anchor: 'middle', size: 12, mono: true });
  });
  o += curve('M430,136 Q335,184 240,136', 300, 168, 240, 136, ACC);
  o += t(335, 186, 'ROLLBACK TO s1 undoes INSERT 2 only', { anchor: 'middle', size: 12, fill: ACC });
  o += t(340, 216, 'Until COMMIT the changes can be undone; after COMMIT a ROLLBACK has nothing to undo.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();
var DB = 'Student(roll, name, dept, city, marks)\n1, Asha, CS, Patna, 82\n2, Ravi, EE, Gaya, 67\n3, Meena, CS, Patna, 91\n4, Kunal, ME, Muzaffarpur, NULL\n5, Neha, CS, Bhagalpur, 74\n6, Imran, EE, Patna, 58\n7, Pooja, ME, Gaya, 88\n\nCourse(cid, title, dept, credits)\nC1, DBMS, CS, 4\nC2, OS, CS, 4\nC3, Python, CS, 3\nE1, Circuits, EE, 4\nM1, Thermo, ME, 3\nX1, Ethics, HS, 2\n\nEnrol(roll, cid, grade)\n1, C1, A\n1, C2, B\n2, E1, B\n3, C1, A\n3, C2, A\n3, C3, B\n5, C1, C\n6, E1, NULL\n7, M1, A';
var EMP = 'Emp(eid, ename, salary, mgr)\n1, Rakesh, 90000, NULL\n2, Sunita, 60000, 1\n3, Vikas, 55000, 1\n4, Anil, 40000, 2\n5, Priya, 42000, 2\n6, Mohan, 30000, 3\n7, Geeta, 55000, 3';
var MK = "CREATE TABLE Dept (did INT PRIMARY KEY, dname VARCHAR(20) NOT NULL UNIQUE);\nCREATE TABLE Staff (sid INT PRIMARY KEY, sname VARCHAR(30) NOT NULL, salary INT CHECK (salary >= 10000), did INT REFERENCES Dept(did), city VARCHAR(20) DEFAULT 'Patna');\nINSERT INTO Dept VALUES (10, 'Accounts'), (20, 'IT'), (30, 'Library');\n";
BEA.reg.lesson({
  id: 'cs-dbms-sql', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 480,
  title: 'SQL: DDL, DML and Constraints, SELECT with WHERE, NULL and Three-Valued Logic, GROUP BY and HAVING, Joins, Subqueries, Set Operations, Views, Indexes, DCL, Transactions, Triggers and Procedures',
  sources: [{ label: 'Silberschatz, Korth & Sudarshan, Database System Concepts (introduction to SQL: data definition, basic query structure, set operations, null values, aggregate functions, nested subqueries, modification of the database; intermediate SQL: joins, views, transactions, integrity constraints, authorization; advanced SQL: functions, procedures, triggers)' }, { label: 'Elmasri & Navathe, Fundamentals of Database Systems (basic SQL; more SQL: complex queries, triggers, views and schema modification)' }, { label: 'Ramakrishnan & Gehrke, Database Management Systems (SQL: queries, constraints, triggers)' }, { label: 'NCERT Computer Science, Class 12, chapter on Structured Query Language (SQL) with MySQL' }, { label: 'ISO/IEC 9075 SQL standard as described in the textbooks above; MySQL Reference Manual for MySQL-specific behaviour (LIMIT, auto-commit, NULL ordering)' }],
  verifiedNote: 'Standard textbook material. Every query result in this chapter is computed by the app’s SQL engine on the small Student–Course–Enrol and Emp databases shown in section 1, and every example and practice question marked with an engine is recomputed by the tests. Where database products differ (string case, NULL ordering in ORDER BY, LIMIT versus TOP versus FETCH FIRST, MINUS versus EXCEPT), the chapter says so and follows MySQL, the product used in NCERT. No previous-year questions are quoted; practice questions are AI-generated and labelled.',
  intro: {
    about: 'SQL (Structured Query Language) is the language every relational database speaks. This chapter teaches it from the first CREATE TABLE to correlated subqueries, always on one small college database so that you can check every answer row by row. It covers the five sub-languages, data types, every common constraint, INSERT, UPDATE and DELETE (with what happens when a constraint is broken), the full SELECT statement with WHERE, DISTINCT, ORDER BY and LIMIT, NULL and three-valued logic, aggregate functions with GROUP BY and HAVING, every kind of join, subqueries including the famous “second highest salary”, UNION, INTERSECT and EXCEPT, views, indexes, GRANT and REVOKE, transactions with savepoints, and stored procedures, functions, triggers and cursors.',
    why: 'SQL is the most heavily tested part of DBMS in STET and TRE. Questions ask you to predict the output or the number of rows of a query, to pick the correct query for an English request, to tell DELETE from TRUNCATE from DROP, WHERE from HAVING, COUNT(*) from COUNT(column), and to spot the NULL traps. The habit this chapter builds, evaluating a query clause by clause in the database’s own order, answers all of them.',
    outcomes: ['Classify any SQL command as DDL, DML, DQL, DCL or TCL and choose suitable data types', 'Write CREATE TABLE with NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK and DEFAULT, and predict which INSERT, UPDATE or DELETE a constraint rejects', 'Tell DELETE, TRUNCATE and DROP apart', 'Write and evaluate SELECT queries with WHERE, DISTINCT, aliases, expressions, ORDER BY and LIMIT', 'Use BETWEEN, IN, LIKE and IS NULL correctly, and apply three-valued logic to NULL', 'Use COUNT, SUM, AVG, MIN and MAX with GROUP BY and HAVING, and explain the logical order of evaluation', 'Write and count the rows of inner, left, right, full, natural, cross and self joins', 'Write single-row, multi-row, EXISTS and correlated subqueries, and find the N-th highest value', 'Use UNION, UNION ALL, INTERSECT and EXCEPT, create views and indexes, and grant and revoke privileges', 'Control transactions with COMMIT, ROLLBACK and SAVEPOINT, and describe procedures, functions, triggers and cursors'],
    prereq: ['The relational model (DB.3): relations, keys, integrity constraints, selection, projection and joins', 'Introduction to DBMS (DB.1): what DDL and DML mean', 'Basic logic: AND, OR, NOT', 'Averages and totals (Class 8 arithmetic)']
  },
  topics: [
  { id: 's1', title: '1. What SQL is: sub-languages, data types and the running database', level: 1, blocks: [
    { t: 'p', text: '**SQL** (Structured Query Language, often read “sequel”) was developed at IBM in the 1970s as SEQUEL for the System R research project, and became an ANSI standard in 1986 and an ISO standard in 1987. Every relational DBMS uses it: MySQL, Oracle, PostgreSQL, SQL Server, SQLite. Each product adds its own extras, but the core taught here is the same everywhere.' },
    { t: 'p', text: 'SQL is a **declarative** (non-procedural) language: you state **what** rows you want, and the DBMS decides **how** to find them. Underneath, every query is turned into relational algebra (DB.3) and optimised. SQL is based mainly on **tuple relational calculus** and relational algebra, with extra features such as aggregates, ordering and NULL.' },
    { t: 'callout', kind: 'analogy', text: 'Think of SQL as ordering in a restaurant. You tell the waiter **what** you want (“two veg thalis, no onion”), not how the kitchen should cook it. A SELECT does the same: it describes the rows you want, and the DBMS’s optimiser, the kitchen, decides the steps, which indexes to use and in what order to join the tables.' },
    { t: 'p', text: 'SQL statements fall into five groups, called **sub-languages**. Exam questions ask which group a command belongs to, so learn the table below by heart:' },
    { t: 'table', title: 'The five sub-languages of SQL', head: ['Group', 'Full name', 'Commands', 'Works on'], rows: [
      ['DDL', 'Data Definition Language', 'CREATE, ALTER, DROP, TRUNCATE, RENAME', 'structure (schema): tables, views, indexes'],
      ['DML', 'Data Manipulation Language', 'INSERT, UPDATE, DELETE (many books add SELECT)', 'the rows inside tables'],
      ['DQL', 'Data Query Language', 'SELECT', 'reading rows'],
      ['DCL', 'Data Control Language', 'GRANT, REVOKE', 'user privileges'],
      ['TCL', 'Transaction Control Language', 'COMMIT, ROLLBACK, SAVEPOINT', 'groups of changes']] },
    { t: 'svg', title: 'SQL and its five sub-languages', svg: langSvg, caption: 'TRUNCATE is DDL even though it removes rows, because it resets the table rather than deleting row by row.' },
    { t: 'callout', kind: 'warn', text: 'Two classic traps. **TRUNCATE is DDL**, not DML, although it empties a table. **SELECT** is put in DML by many textbooks and in DQL by others; if an option says “SELECT is DML” and another says “SELECT is DQL”, read the question for which classification it uses. NCERT treats SELECT as a DML command.' },
    { t: 'p', text: '**Writing rules.** Keywords are not case-sensitive (`select` = `SELECT`); by custom they are written in capitals. A statement ends with a semicolon `;`. Text values go in **single quotes**: `\'Patna\'`. Numbers have no quotes. A comment starts with `--` and runs to the end of the line. Whether a text comparison is case-sensitive depends on the product: MySQL’s usual setting treats `\'patna\'` and `\'Patna\'` as equal; Oracle and PostgreSQL do not. This chapter treats text as case-sensitive.' },
    { t: 'p', text: '**Data types.** Every column has a type, which is its domain (DB.3). The ones the syllabus uses:' },
    { t: 'table', title: 'Common SQL data types', head: ['Type', 'Holds', 'Note'], rows: [
      ['INT / INTEGER, SMALLINT, BIGINT', 'whole numbers', 'INT usually takes 4 bytes'],
      ['DECIMAL(p, s) / NUMERIC(p, s)', 'exact numbers with p digits in all, s after the point', 'DECIMAL(7, 2) holds up to 99999.99'],
      ['FLOAT, REAL, DOUBLE', 'approximate numbers', 'not for money'],
      ['CHAR(n)', 'fixed-length text of exactly n characters', 'short values are padded with spaces'],
      ['VARCHAR(n)', 'variable-length text of up to n characters', 'stores only what is typed (plus a small length byte)'],
      ['DATE, TIME, DATETIME / TIMESTAMP', 'dates and times', 'MySQL writes dates as \'YYYY-MM-DD\''],
      ['BOOLEAN', 'TRUE / FALSE', 'MySQL stores it as TINYINT(1)'],
      ['BLOB, TEXT / CLOB', 'large binary or character data', 'images, long documents']] },
    { t: 'formula', name: 'Size of CHAR, VARCHAR and DECIMAL', html: 'CHAR(n): always n characters &nbsp;&nbsp; VARCHAR(n): length of the value (+1 length byte), at most n<br>DECIMAL(p, s): p − s digits before the point, s after; largest value = 10<sup>p−s</sup> − 10<sup>−s</sup>', vars: [['n', 'declared length in characters'], ['p', 'precision: total number of digits'], ['s', 'scale: digits after the decimal point']] },
    { t: 'example', n: '1.1', level: 1, title: 'CHAR versus VARCHAR storage',
      problem: 'A column is declared CHAR(10) in one table and VARCHAR(10) in another. How many characters are stored for the value ‘Gaya’ in each? Assume one byte per character and one length byte for VARCHAR.',
      steps: ['CHAR(10) is fixed length: ‘Gaya’ is padded with 6 spaces to 10 characters, so 10 bytes.', 'VARCHAR(10) stores only the 4 characters typed, plus 1 byte that records the length: 5 bytes.', 'For 1,000 such values: CHAR uses 10,000 bytes, VARCHAR 5,000.'],
      answer: 'CHAR(10): 10 bytes; VARCHAR(10): 4 + 1 = 5 bytes.', verify: 'CHAR suits values of always the same length (state codes like ‘BR’), VARCHAR suits names ✓.' },
    { t: 'example', n: '1.2', level: 1, title: 'Range of a DECIMAL column',
      problem: 'A salary column is DECIMAL(7, 2). What is the largest value it can hold, and can it hold 123456.5?',
      steps: ['p = 7 digits in all, s = 2 after the point, so p − s = 5 digits before the point.', 'Largest: 99999.99 (that is 10⁵ − 10⁻² = 100000 − 0.01).', '123456.5 needs 6 digits before the point, more than 5.'],
      answer: 'Largest 99999.99; 123456.5 does not fit (out of range).', verify: '5 nines before the point and 2 after: 99999.99 ✓.' },
    { t: 'p', text: '**The running database.** Every query in this chapter is run on the tables below (and on an Emp table introduced in section 7). Read them once now; you will come back to them in every section. Kunal’s marks are unknown (NULL), Kunal is in no course, course X1 Ethics (department HS) has no students, and one enrolment has no grade yet. These gaps are deliberate: they are where NULL, outer joins and NOT EXISTS make a difference.' },
    { t: 'table', title: 'Student(roll, name, dept, city, marks): primary key roll', head: ['roll', 'name', 'dept', 'city', 'marks'], rows: [['1', 'Asha', 'CS', 'Patna', '82'], ['2', 'Ravi', 'EE', 'Gaya', '67'], ['3', 'Meena', 'CS', 'Patna', '91'], ['4', 'Kunal', 'ME', 'Muzaffarpur', 'NULL'], ['5', 'Neha', 'CS', 'Bhagalpur', '74'], ['6', 'Imran', 'EE', 'Patna', '58'], ['7', 'Pooja', 'ME', 'Gaya', '88']] },
    { t: 'table', title: 'Course(cid, title, dept, credits): primary key cid', head: ['cid', 'title', 'dept', 'credits'], rows: [['C1', 'DBMS', 'CS', '4'], ['C2', 'OS', 'CS', '4'], ['C3', 'Python', 'CS', '3'], ['E1', 'Circuits', 'EE', '4'], ['M1', 'Thermo', 'ME', '3'], ['X1', 'Ethics', 'HS', '2']] },
    { t: 'table', title: 'Enrol(roll, cid, grade): primary key (roll, cid); roll → Student, cid → Course', head: ['roll', 'cid', 'grade'], rows: [['1', 'C1', 'A'], ['1', 'C2', 'B'], ['2', 'E1', 'B'], ['3', 'C1', 'A'], ['3', 'C2', 'A'], ['3', 'C3', 'B'], ['5', 'C1', 'C'], ['6', 'E1', 'NULL'], ['7', 'M1', 'A']] },
    { t: 'example', n: '1.3', level: 1, title: 'The simplest query',
      engine: { fn: 'sql', args: ["SELECT name, marks FROM Student WHERE dept = 'CS'", DB], expect: { text: ['Asha, 82', 'Meena, 91', 'Neha, 74'], count: 3 } },
      problem: "Run SELECT name, marks FROM Student WHERE dept = 'CS'; and give the output.",
      steps: ['FROM Student: start with all 7 rows.', "WHERE dept = 'CS': keep rolls 1, 3 and 5.", 'SELECT name, marks: keep only these two columns.'],
      answer: '(Asha, 82), (Meena, 91), (Neha, 74): 3 rows.', verify: 'In relational algebra this is π_{name, marks}(σ_{dept = ‘CS’}(Student)) ✓.' },
    { t: 'hinglish', text: 'SQL ek declarative language hai: aap batate ho kya chahiye, kaise nikalna hai woh DBMS khud tay karta hai. Paanch hisse yaad rakho: DDL (CREATE, ALTER, DROP, TRUNCATE) structure banata hai, DML (INSERT, UPDATE, DELETE) rows badalta hai, DQL (SELECT) padhta hai, DCL (GRANT, REVOKE) permission deta hai, TCL (COMMIT, ROLLBACK, SAVEPOINT) transaction sambhalta hai.' },
    { t: 'check', id: 's1c', q: { type: 'mcq', q: 'TRUNCATE TABLE belongs to which group of SQL commands?', options: ['DML', 'DDL', 'DCL', 'TCL'], answer: 1, explain: 'TRUNCATE resets the table’s storage; it is DDL, even though rows disappear.' } }
  ] },
  { id: 's2', title: '2. DDL: CREATE, ALTER, DROP, TRUNCATE and constraints', level: 1, blocks: [
    { t: 'p', text: '**CREATE TABLE** defines a new table: its name, its columns with their types, and its **constraints**, the rules the DBMS will enforce on every later change. A constraint written after a column applies to that column (**column-level**); a constraint written as a separate item applies to the table and is needed when it involves several columns (**table-level**), such as a composite primary key.' },
    { t: 'code', lang: 'sql', title: 'Two tables with every common constraint', code: "CREATE TABLE Dept (\n  did    INT PRIMARY KEY,                  -- unique and never NULL\n  dname  VARCHAR(20) NOT NULL UNIQUE       -- required, no repeats\n);\n\nCREATE TABLE Staff (\n  sid    INT PRIMARY KEY,\n  sname  VARCHAR(30) NOT NULL,\n  salary INT CHECK (salary >= 10000),      -- a rule on the value\n  did    INT REFERENCES Dept(did),         -- foreign key\n  city   VARCHAR(20) DEFAULT 'Patna'       -- used when no value is given\n);\n\n-- table-level forms\nCREATE TABLE Enrol (\n  roll  INT,\n  cid   CHAR(2),\n  grade CHAR(1),\n  PRIMARY KEY (roll, cid),                 -- composite key\n  FOREIGN KEY (roll) REFERENCES Student(roll) ON DELETE CASCADE,\n  FOREIGN KEY (cid)  REFERENCES Course(cid)\n);" },
    { t: 'table', title: 'The six constraints', head: ['Constraint', 'Rule', 'NULL allowed?'], rows: [
      ['NOT NULL', 'the column must have a value', 'no'],
      ['UNIQUE', 'no two rows may have the same value', 'yes; NULLs do not clash with each other'],
      ['PRIMARY KEY', 'UNIQUE + NOT NULL; at most one per table', 'no (entity integrity)'],
      ['FOREIGN KEY … REFERENCES', 'value must exist in the referenced key (or be NULL)', 'yes, unless also NOT NULL'],
      ['CHECK (condition)', 'the condition must not be FALSE', 'a NULL makes the condition UNKNOWN, which passes'],
      ['DEFAULT value', 'value used when INSERT gives none', 'not a rule; it fills a gap']] },
    { t: 'p', text: 'A table can have **many UNIQUE constraints but only one PRIMARY KEY**. A UNIQUE column can hold several NULLs in most products (NULL is not equal to NULL, so two NULLs are not duplicates); SQL Server is an exception that allows only one. A **CHECK** passes when the condition is TRUE or UNKNOWN; only FALSE is rejected. So `CHECK (salary >= 10000)` accepts a NULL salary.' },
    { t: 'p', text: '**ALTER TABLE** changes the structure of an existing table: `ALTER TABLE Staff ADD phone VARCHAR(10);` adds a column (existing rows get NULL, or the DEFAULT if one is given); `ALTER TABLE Staff DROP COLUMN city;` removes one; `ALTER TABLE Staff MODIFY salary DECIMAL(9, 2);` (MySQL; ALTER COLUMN in SQL Server) changes a type; `ALTER TABLE Staff ADD CONSTRAINT … ;` adds a constraint; `ALTER TABLE Staff RENAME TO Employee;` or `RENAME TABLE Staff TO Employee;` renames.' },
    { t: 'p', text: '**DROP TABLE** removes the table completely: its rows, its structure, its constraints and its indexes. **TRUNCATE TABLE** removes all the rows but keeps the empty table. **DELETE FROM** without WHERE also removes every row, but row by row, as ordinary DML. The differences are a favourite exam question:' },
    { t: 'table', title: 'DELETE versus TRUNCATE versus DROP', head: ['', 'DELETE FROM t', 'TRUNCATE TABLE t', 'DROP TABLE t'], rows: [
      ['Group', 'DML', 'DDL', 'DDL'],
      ['Removes', 'chosen rows (all without WHERE)', 'all rows', 'rows and the table itself'],
      ['WHERE allowed', 'yes', 'no', 'no'],
      ['Structure after', 'kept', 'kept', 'gone'],
      ['Rollback', 'yes, inside a transaction', 'usually no (auto-commits)', 'usually no (auto-commits)'],
      ['Triggers fire', 'yes, per row', 'no', 'no'],
      ['Speed on a big table', 'slow (logs each row)', 'fast (deallocates pages)', 'fast'],
      ['Auto-increment counter', 'continues', 'reset', 'gone']] },
    { t: 'example', n: '2.1', level: 2, title: 'Which INSERT statements are rejected?',
      engine: { fn: 'sql', args: [MK + "INSERT INTO Staff VALUES (1, 'Amit', 25000, 10, 'Gaya');\nINSERT INTO Staff (sid, sname, salary, did) VALUES (2, 'Bela', 32000, 20);\nINSERT INTO Staff VALUES (3, 'Chetan', 9000, 20, 'Arrah');\nINSERT INTO Staff VALUES (1, 'Disha', 18000, 30, 'Patna');\nINSERT INTO Staff VALUES (4, 'Esha', 21000, 40, 'Patna');\nINSERT INTO Staff VALUES (5, NULL, 15000, 10, 'Gaya');\nINSERT INTO Staff (sid, sname, salary) VALUES (6, 'Farhan', 12000);\nSELECT * FROM Staff;", ''], expect: { failed: [6, 7, 8, 9], text: ['1, Amit, 25000, 10, Gaya', '2, Bela, 32000, 20, Patna', '6, Farhan, 12000, NULL, Patna'] } },
      problem: 'After creating Dept (rows 10 Accounts, 20 IT, 30 Library) and Staff as in the code above, these inserts run one after another: (a) (1, Amit, 25000, 10, Gaya); (b) sid 2, Bela, 32000, did 20, city not given; (c) (3, Chetan, 9000, 20, Arrah); (d) (1, Disha, 18000, 30, Patna); (e) (4, Esha, 21000, 40, Patna); (f) (5, NULL, 15000, 10, Gaya); (g) sid 6, Farhan, 12000, did and city not given. Which are rejected, and what does Staff hold at the end?',
      steps: ['(a) Every rule holds: accepted.', '(b) city is missing, so DEFAULT ‘Patna’ is used: accepted.', '(c) CHECK (salary >= 10000) is FALSE for 9000: rejected.', '(d) sid 1 already exists: PRIMARY KEY violated, rejected.', '(e) did 40 is not in Dept: FOREIGN KEY violated, rejected.', '(f) sname is NOT NULL: rejected.', '(g) did is missing, so it is NULL; a NULL foreign key is allowed. city gets the default: accepted.'],
      answer: 'Rejected: (c) CHECK, (d) primary key, (e) foreign key, (f) NOT NULL. Staff holds (1, Amit, 25000, 10, Gaya), (2, Bela, 32000, 20, Patna), (6, Farhan, 12000, NULL, Patna).', verify: 'Each rejected INSERT changes nothing, so the later inserts are judged against the same three accepted rows ✓.' },
    { t: 'example', n: '2.2', level: 2, title: 'UNIQUE, NOT NULL and the primary key on Dept',
      engine: { fn: 'sql', args: [MK + "INSERT INTO Dept VALUES (40, 'IT');\nINSERT INTO Dept VALUES (NULL, 'Sports');\nINSERT INTO Dept (did) VALUES (50);\nSELECT COUNT(*) FROM Dept;", ''], expect: { failed: [4, 5, 6], text: ['3'] } },
      problem: "Dept holds (10, Accounts), (20, IT), (30, Library). Which of these succeed: INSERT INTO Dept VALUES (40, 'IT'); INSERT INTO Dept VALUES (NULL, 'Sports'); INSERT INTO Dept (did) VALUES (50); ? How many rows does Dept have after them?",
      steps: ['(40, ‘IT’): dname is UNIQUE and ‘IT’ already exists: rejected.', '(NULL, ‘Sports’): did is the primary key, which can never be NULL: rejected.', '(50) with no dname: dname is NOT NULL and has no default, so it would be NULL: rejected.'],
      answer: 'All three fail; Dept still has 3 rows.', verify: 'UNIQUE alone would have allowed a NULL dname; it is NOT NULL that stops the third insert ✓.' },
    { t: 'example', n: '2.3', level: 1, title: 'DELETE, TRUNCATE and DROP in sequence',
      engine: { fn: 'sql', args: ['CREATE TABLE T (x INT);\nINSERT INTO T VALUES (1), (2), (3);\nDELETE FROM T;\nSELECT COUNT(*) FROM T;\nINSERT INTO T VALUES (9);\nTRUNCATE TABLE T;\nSELECT COUNT(*) FROM T;\nDROP TABLE T;\nSELECT COUNT(*) FROM T;', ''], expect: { failed: [9] } },
      problem: 'A table T(x) gets three rows. Then: DELETE FROM T; SELECT COUNT(*) FROM T; INSERT one row; TRUNCATE TABLE T; SELECT COUNT(*) FROM T; DROP TABLE T; SELECT COUNT(*) FROM T. What does each SELECT give?',
      steps: ['DELETE without WHERE removes all 3 rows; the table remains: COUNT(*) = 0.', 'One row is inserted, then TRUNCATE removes it; the table remains: COUNT(*) = 0.', 'DROP removes the table itself, so the last SELECT fails with “no table T”.'],
      answer: '0, then 0, then an error (the table no longer exists).', verify: 'Only DROP makes later statements on T fail ✓.' },
    { t: 'example', n: '2.4', level: 1, title: 'Adding a column to a full table',
      engine: { fn: 'sql', args: ['ALTER TABLE Student ADD COLUMN phone VARCHAR(10);\nSELECT COUNT(phone), COUNT(*) FROM Student;', DB], expect: { text: ['0, 7'] } },
      problem: 'ALTER TABLE Student ADD COLUMN phone VARCHAR(10); then SELECT COUNT(phone), COUNT(*) FROM Student; What is printed?',
      steps: ['The 7 existing rows get NULL in the new column, because no DEFAULT was given.', 'COUNT(phone) counts non-NULL values: 0.', 'COUNT(*) counts rows: 7.'],
      answer: '0 and 7.', verify: 'With DEFAULT ‘NA’ the new column would be filled and COUNT(phone) would be 7 ✓.' },
    { t: 'callout', kind: 'tip', text: 'To add a NOT NULL column to a table that already has rows, give it a DEFAULT; otherwise the existing rows would get NULL and break the rule, and the DBMS refuses.' },
    { t: 'hinglish', text: 'PRIMARY KEY = UNIQUE + NOT NULL, aur ek table mein ek hi. UNIQUE kai ho sakte hain aur unmein NULL chalta hai. CHECK sirf FALSE ko rokta hai, NULL (UNKNOWN) pass ho jaata hai. DELETE (DML) rows hatata hai aur rollback ho sakta hai; TRUNCATE (DDL) saari rows hatata hai par table bachta hai; DROP (DDL) table hi khatam.' },
    { t: 'check', id: 's2c', q: { type: 'mcq', q: 'A column is declared salary INT CHECK (salary > 0). Which INSERT value is accepted?', options: ['−5', '0', 'NULL', 'none of these'], answer: 2, explain: 'NULL > 0 is UNKNOWN, and CHECK rejects only FALSE.' } }
  ] },
  { id: 's3', title: '3. DML: INSERT, UPDATE and DELETE, and referential actions', level: 1, blocks: [
    { t: 'p', text: '**INSERT** adds rows. Three forms: `INSERT INTO t VALUES (…);` gives a value for every column in the table’s order; `INSERT INTO t (c1, c2) VALUES (…);` names the columns and leaves the rest to their DEFAULT or NULL; and `INSERT INTO t SELECT …;` copies the rows produced by a query. Several rows can go in one statement: `VALUES (…), (…), (…)`. If any row breaks a constraint, the whole statement fails and nothing is inserted.' },
    { t: 'p', text: '**UPDATE** changes values in existing rows: `UPDATE t SET col = expression, col2 = expression WHERE condition;`. The expression may use the old value, as in `salary = salary * 1.10`. Every row for which the WHERE condition is TRUE is changed; **without WHERE, every row is changed**. All right-hand sides are computed from the old row before any column is changed.' },
    { t: 'p', text: '**DELETE** removes rows: `DELETE FROM t WHERE condition;`. Without WHERE it removes every row (the table stays). DELETE removes whole rows; to blank one value, use UPDATE … SET col = NULL.' },
    { t: 'callout', kind: 'warn', text: 'A WHERE that compares with NULL using = matches nothing: `DELETE FROM Enrol WHERE grade = NULL;` deletes **0 rows**, because grade = NULL is UNKNOWN for every row. Write `WHERE grade IS NULL`.' },
    { t: 'p', text: '**Referential actions.** When a parent row is deleted or its key changed, rows that refer to it need a decision. The foreign key declares it: **ON DELETE RESTRICT** (or NO ACTION, the default) rejects the delete while children exist; **ON DELETE CASCADE** deletes the children too (and their children, and so on); **ON DELETE SET NULL** keeps the children but sets their foreign key to NULL; **ON DELETE SET DEFAULT** sets it to the column default. ON UPDATE has the same four choices for a change of the parent’s key.' },
    { t: 'example', n: '3.1', level: 1, title: 'UPDATE with and without WHERE',
      engine: { fn: 'sql', args: ["UPDATE Student SET marks = marks + 5;\nSELECT name, marks FROM Student WHERE dept = 'ME';", DB], expect: { text: ['Kunal, NULL', 'Pooja, 93'] } },
      problem: 'Grace marks: UPDATE Student SET marks = marks + 5; How many rows change, and what are the ME students’ marks afterwards?',
      steps: ['No WHERE, so all 7 rows are updated.', 'Pooja: 88 + 5 = 93.', 'Kunal: NULL + 5 = NULL; arithmetic with NULL gives NULL.'],
      answer: '7 rows updated; Kunal NULL, Pooja 93.', verify: 'To give Kunal 5 marks you would need COALESCE(marks, 0) + 5 ✓.' },
    { t: 'example', n: '3.2', level: 1, title: 'Counting after an UPDATE',
      engine: { fn: 'sql', args: ["UPDATE Student SET city = 'Patna' WHERE city = 'Gaya';\nSELECT COUNT(*) FROM Student WHERE city = 'Patna';", DB], expect: { text: ['5'] } },
      problem: "UPDATE Student SET city = 'Patna' WHERE city = 'Gaya'; then count the students in Patna.",
      steps: ['Gaya students: Ravi and Pooja, so 2 rows change.', 'Patna before: Asha, Meena, Imran = 3.', 'After: 3 + 2 = 5.'],
      answer: '5.', verify: 'Muzaffarpur and Bhagalpur are untouched: 5 + 1 + 1 = 7 students in all ✓.' },
    { t: 'example', n: '3.3', level: 1, title: 'DELETE with a condition',
      engine: { fn: 'sql', args: ['DELETE FROM Student WHERE marks < 70;\nSELECT COUNT(*) FROM Student;', DB], expect: { text: ['5'] } },
      problem: 'DELETE FROM Student WHERE marks < 70; How many students remain? Is Kunal deleted?',
      steps: ['marks < 70 is TRUE for Ravi (67) and Imran (58): 2 rows deleted.', 'For Kunal, NULL < 70 is UNKNOWN, so his row is not deleted.', '7 − 2 = 5 rows remain.'],
      answer: '5 rows remain; Kunal stays.', verify: 'Only rows whose condition is TRUE are deleted ✓.' },
    { t: 'example', n: '3.4', level: 2, title: 'The = NULL trap in DELETE',
      engine: { fn: 'sql', args: ['DELETE FROM Enrol WHERE grade = NULL;\nSELECT COUNT(*) FROM Enrol;\nDELETE FROM Enrol WHERE grade IS NULL;\nSELECT COUNT(*) FROM Enrol;', DB], expect: { text: ['8'] } },
      problem: 'Enrol has 9 rows, one with grade NULL. Compare DELETE FROM Enrol WHERE grade = NULL; with DELETE FROM Enrol WHERE grade IS NULL;',
      steps: ['grade = NULL is UNKNOWN for every row (even the NULL one), so the first DELETE removes 0 rows: 9 remain.', 'grade IS NULL is TRUE for (6, E1, NULL), so the second removes 1 row.'],
      answer: 'First: 0 rows deleted (9 remain). Second: 1 row deleted (8 remain).', verify: 'IS NULL is the only test that is TRUE for a NULL ✓.' },
    { t: 'example', n: '3.5', level: 2, title: 'INSERT … SELECT',
      engine: { fn: 'sql', args: ['CREATE TABLE Topper (roll INT, name VARCHAR(20));\nINSERT INTO Topper SELECT roll, name FROM Student WHERE marks >= 85;\nSELECT * FROM Topper;', DB], expect: { text: ['3, Meena', '7, Pooja'] } },
      problem: 'Create Topper(roll, name) and fill it with students who scored 85 or more in one statement.',
      steps: ['CREATE TABLE Topper (roll INT, name VARCHAR(20));', 'INSERT INTO Topper SELECT roll, name FROM Student WHERE marks >= 85;', 'The SELECT returns Meena (91) and Pooja (88); both rows are inserted.'],
      answer: 'Topper holds (3, Meena) and (7, Pooja).', verify: 'The SELECT’s two columns match Topper’s two columns in order ✓.' },
    { t: 'example', n: '3.6', level: 3, title: 'RESTRICT stops a parent delete',
      engine: { fn: 'sql', args: [MK + "INSERT INTO Staff VALUES (1, 'Amit', 25000, 10, 'Gaya'), (2, 'Bela', 32000, 20, 'Patna'), (3, 'Chetan', 19000, 20, 'Arrah');\nUPDATE Staff SET salary = salary + 2000 WHERE did = 20;\nUPDATE Staff SET salary = salary - 10000 WHERE sid = 3;\nDELETE FROM Dept WHERE did = 20;\nDELETE FROM Dept WHERE did = 30;\nSELECT sid, salary FROM Staff;", ''], expect: { failed: [7], text: ['1, 25000', '2, 34000', '3, 11000'] } },
      problem: 'Staff (did references Dept with the default action) holds Amit 25000 in 10, Bela 32000 in 20, Chetan 19000 in 20. Run: raise department 20 by 2000; cut Chetan by 10000; delete department 20; delete department 30. Which statement fails, and what are the salaries at the end?',
      steps: ['Raise: Bela 34000, Chetan 21000 (2 rows).', 'Cut: Chetan 21000 − 10000 = 11000, which is still ≥ 10000, so CHECK passes.', 'Delete Dept 20: two Staff rows refer to it and the action is RESTRICT: rejected.', 'Delete Dept 30: nobody refers to it: deleted.'],
      answer: 'Only DELETE FROM Dept WHERE did = 20 fails. Salaries: 25000, 34000, 11000.', verify: 'Had the cut been 12000, Chetan would have 9000 and the CHECK would reject that UPDATE ✓.' },
    { t: 'example', n: '3.7', level: 3, title: 'CASCADE versus SET NULL',
      engine: { fn: 'sql', args: ["CREATE TABLE Dept (did INT PRIMARY KEY, dname VARCHAR(20));\nCREATE TABLE Staff (sid INT PRIMARY KEY, did INT REFERENCES Dept(did) ON DELETE SET NULL);\nINSERT INTO Dept VALUES (10, 'A'), (20, 'B');\nINSERT INTO Staff VALUES (1, 10), (2, 20), (3, 20), (4, NULL);\nDELETE FROM Dept WHERE did = 20;\nSELECT * FROM Staff;", ''], expect: { text: ['1, 10', '2, NULL', '3, NULL', '4, NULL'] } },
      problem: 'Staff rows (sid, did): (1, 10), (2, 20), (3, 20), (4, NULL). Department 20 is deleted. What is left in Staff if the foreign key says (a) ON DELETE CASCADE; (b) ON DELETE SET NULL?',
      steps: ['Rows referring to 20: sids 2 and 3. sid 4 refers to nothing.', '(a) CASCADE deletes sids 2 and 3: Staff keeps (1, 10) and (4, NULL), 2 rows.', '(b) SET NULL keeps all 4 rows and sets did to NULL for sids 2 and 3.'],
      answer: '(a) 2 rows: (1, 10), (4, NULL). (b) 4 rows: (1, 10), (2, NULL), (3, NULL), (4, NULL).', verify: 'Neither action touches sid 1, whose department still exists ✓.' },
    { t: 'p', text: 'Every DML statement is **atomic**: it either changes all the rows it should or, if any row breaks a rule, none of them. This is why, in Example 2.1, a rejected INSERT leaves the table exactly as it was. Transactions (section 11) extend the same idea to a group of statements.' },
    { t: 'hinglish', text: 'UPDATE aur DELETE mein WHERE bhool gaye to poori table badal jaati hai. NULL se = karke kuch nahi milta, IS NULL likho. Parent row delete karne par: RESTRICT mana kar deta hai, CASCADE bachchon ko bhi uda deta hai, SET NULL bachchon ka foreign key NULL kar deta hai.' },
    { t: 'check', id: 's3c', q: { type: 'mcq', q: 'Enrol’s roll references Student with ON DELETE CASCADE. Deleting student 3 (who has 3 enrolments) removes how many rows in all?', options: ['1', '3', '4', 'none; it is rejected'], answer: 2, explain: '1 Student row plus its 3 Enrol rows.' } }
  ] },
  { id: 's4', title: '4. SELECT: columns, expressions, aliases, DISTINCT, ORDER BY and LIMIT', level: 1, blocks: [
    { t: 'p', text: 'The **SELECT** statement reads data. Its full shape is below; only SELECT is always needed (and FROM whenever a table is read). The clauses must be written in this order:' },
    { t: 'code', lang: 'sql', title: 'The shape of a query', code: 'SELECT   [DISTINCT] column or expression [AS alias], …\nFROM     table [alias] [JOIN other ON condition] …\nWHERE    condition on rows\nGROUP BY columns\nHAVING   condition on groups\nORDER BY column [ASC | DESC], …\nLIMIT    n [OFFSET m];     -- MySQL/PostgreSQL; others: TOP n or FETCH FIRST n ROWS ONLY' },
    { t: 'p', text: '**SELECT \\*** returns every column in the table’s order. Naming columns returns only those, in the order named. An item can be an **expression**: `marks + 5`, `salary * 12`, `UPPER(name)`. An **alias** names a result column: `marks + 5 AS revised` (the word AS is optional; an alias with spaces needs quotes). A table alias, as in `FROM Student s`, lets you write `s.name`.' },
    { t: 'p', text: 'Unlike relational algebra, SQL keeps **duplicate rows** in its results, because removing them costs time. `SELECT city FROM Student` gives 7 rows with Patna three times. **SELECT DISTINCT** removes duplicate result rows. DISTINCT applies to the whole row: `SELECT DISTINCT dept, city` removes a row only if both values repeat. `SELECT ALL` (the default) keeps them.' },
    { t: 'p', text: '**ORDER BY** sorts the result: ascending (ASC) by default, DESC for descending. With several keys, the second breaks ties in the first, and so on. You may sort by a column, an alias, an expression, or a column **position** (`ORDER BY 2`). Where NULLs go is product-dependent: MySQL and SQL Server put NULL **first** in ascending order (last in descending); Oracle and PostgreSQL put NULL **last** in ascending order. This chapter follows MySQL. Without ORDER BY, the order of rows is not guaranteed at all.' },
    { t: 'p', text: '**LIMIT n** keeps the first n rows of the (sorted) result, and **OFFSET m** skips m rows first; `LIMIT m, n` is MySQL’s short form. SQL Server writes `SELECT TOP n …`, and Oracle 12c and the SQL standard write `FETCH FIRST n ROWS ONLY`. LIMIT is meaningful only with ORDER BY.' },
    { t: 'example', n: '4.1', level: 1, title: 'A computed column with an alias',
      engine: { fn: 'sql', args: ["SELECT name, marks + 5 AS revised FROM Student WHERE city = 'Patna'", DB], expect: { text: ['Asha, 87', 'Meena, 96', 'Imran, 63'] } },
      problem: "SELECT name, marks + 5 AS revised FROM Student WHERE city = 'Patna'; Give the column names and the rows.",
      steps: ['Patna students: Asha 82, Meena 91, Imran 58.', 'Each gets marks + 5 in a column called revised: 87, 96, 63.', 'The table itself is not changed; SELECT only reads.'],
      answer: 'Columns name, revised; rows (Asha, 87), (Meena, 96), (Imran, 63).', verify: 'An UPDATE would change the stored marks; this query does not ✓.' },
    { t: 'example', n: '4.2', level: 1, title: 'DISTINCT removes repeated rows',
      engine: { fn: 'sql', args: ['SELECT DISTINCT city FROM Student', DB], expect: { count: 4 } },
      problem: 'How many rows do SELECT city FROM Student and SELECT DISTINCT city FROM Student return?',
      steps: ['Without DISTINCT: one row per student, 7 rows (Patna, Gaya, Patna, Muzaffarpur, Bhagalpur, Patna, Gaya).', 'With DISTINCT: each city once: Patna, Gaya, Muzaffarpur, Bhagalpur.'],
      answer: '7 and 4.', verify: 'COUNT(DISTINCT city) would also give 4 ✓.' },
    { t: 'example', n: '4.3', level: 1, title: 'Sorting with NULL',
      engine: { fn: 'sql', args: ['SELECT name, marks FROM Student ORDER BY marks DESC', DB], expect: { text: ['Meena, 91', 'Pooja, 88', 'Asha, 82', 'Neha, 74', 'Ravi, 67', 'Imran, 58', 'Kunal, NULL'] } },
      problem: 'List students by marks, highest first. Where does Kunal (NULL) appear in MySQL?',
      steps: ['DESC sorts 91, 88, 82, 74, 67, 58.', 'MySQL treats NULL as smaller than every value, so it comes first in ASC and last in DESC.'],
      answer: 'Meena 91, Pooja 88, Asha 82, Neha 74, Ravi 67, Imran 58, Kunal NULL.', verify: 'In Oracle the default for DESC is NULLS FIRST, so Kunal would come first there ✓.' },
    { t: 'example', n: '4.4', level: 2, title: 'Two sort keys',
      engine: { fn: 'sql', args: ['SELECT name, dept, marks FROM Student ORDER BY dept, marks DESC', DB], expect: { text: ['Meena, CS, 91', 'Asha, CS, 82', 'Neha, CS, 74', 'Ravi, EE, 67', 'Imran, EE, 58', 'Pooja, ME, 88', 'Kunal, ME, NULL'] } },
      problem: 'ORDER BY dept, marks DESC: give the order of names.',
      steps: ['First by dept ascending: CS, then EE, then ME.', 'Within CS by marks descending: Meena 91, Asha 82, Neha 74.', 'Within EE: Ravi 67, Imran 58. Within ME: Pooja 88, then Kunal (NULL last in DESC).'],
      answer: 'Meena, Asha, Neha, Ravi, Imran, Pooja, Kunal.', verify: 'DESC applies only to marks; dept is still ascending ✓.' },
    { t: 'example', n: '4.5', level: 2, title: 'Top two with LIMIT',
      engine: { fn: 'sql', args: ["SELECT name FROM Student WHERE city LIKE 'P%' AND marks IS NOT NULL ORDER BY marks LIMIT 2", DB], expect: { text: ['Imran', 'Asha'] } },
      problem: "SELECT name FROM Student WHERE city LIKE 'P%' AND marks IS NOT NULL ORDER BY marks LIMIT 2;",
      steps: ['Cities starting with P: Patna students Asha 82, Meena 91, Imran 58.', 'Sorted ascending by marks: Imran 58, Asha 82, Meena 91.', 'LIMIT 2 keeps the first two.'],
      answer: 'Imran, Asha (the two lowest scorers from Patna).', verify: 'With ORDER BY marks DESC the answer would be Meena, Asha ✓.' },
    { t: 'callout', kind: 'tip', text: 'An alias defined in SELECT can be used in ORDER BY, but **not in WHERE** in standard SQL, because WHERE is evaluated before SELECT (section 6). `SELECT marks * 2 AS d FROM Student WHERE d > 100` is an error; repeat the expression instead.' },
    { t: 'hinglish', text: 'SQL duplicates nahi hatata, DISTINCT likhna padta hai. ORDER BY default ASC hai; DESC ulta. MySQL mein NULL ASC mein sabse pehle aata hai. LIMIT n sirf pehli n rows deta hai, isliye pehle ORDER BY lagao.' },
    { t: 'check', id: 's4c', q: { type: 'mcq', q: 'SELECT DISTINCT dept, city FROM Student returns how many rows?', options: ['3', '4', '6', '7'], answer: 2, explain: 'Pairs: (CS, Patna), (EE, Gaya), (ME, Muzaffarpur), (CS, Bhagalpur), (EE, Patna), (ME, Gaya); (CS, Patna) appears twice. 6 distinct pairs.', engine: { fn: 'sql', args: ['SELECT DISTINCT dept, city FROM Student', DB], expect: { count: 6 } } } }
  ] },
  { id: 's5', title: '5. WHERE: comparisons, BETWEEN, IN, LIKE, NULL and three-valued logic', level: 2, blocks: [
    { t: 'p', text: 'The **WHERE** clause keeps the rows for which its condition is **TRUE**. A condition is built from comparisons and special predicates, joined by AND, OR and NOT.' },
    { t: 'table', title: 'What can go in WHERE', head: ['Operator', 'Example', 'Meaning'], rows: [
      ['= <> (or !=) < > <= >=', 'marks >= 80', 'comparison'],
      ['AND, OR, NOT', 'dept = \'CS\' AND marks > 80', 'combine conditions; NOT before AND before OR'],
      ['BETWEEN a AND b', 'marks BETWEEN 67 AND 82', 'a ≤ value ≤ b, **both ends included**'],
      ['IN (list)', 'city IN (\'Gaya\', \'Bhagalpur\')', 'equal to any value in the list'],
      ['LIKE pattern', 'name LIKE \'_e%\'', '% = any run of characters (even none), _ = exactly one'],
      ['IS NULL, IS NOT NULL', 'marks IS NULL', 'the only correct test for NULL'],
      ['NOT BETWEEN, NOT IN, NOT LIKE', 'city NOT IN (\'Patna\')', 'negations']] },
    { t: 'p', text: '**Precedence.** NOT is applied first, then AND, then OR, just as × comes before + in arithmetic. So `a AND b OR c` means `(a AND b) OR c`. Use brackets whenever you mix AND and OR; most wrong answers in exams come from forgetting this.' },
    { t: 'example', n: '5.1', level: 2, title: 'AND before OR',
      engine: { fn: 'sql', args: ["SELECT name FROM Student WHERE marks > 70 AND dept = 'CS' OR dept = 'ME'", DB], expect: { text: ['Asha', 'Meena', 'Kunal', 'Neha', 'Pooja'] } },
      problem: "Compare WHERE marks > 70 AND dept = 'CS' OR dept = 'ME' with WHERE marks > 70 AND (dept = 'CS' OR dept = 'ME').",
      steps: ['First query reads as (marks > 70 AND CS) OR ME.', 'CS students above 70: Asha, Meena, Neha. Every ME student: Kunal, Pooja. Total 5 names, Kunal included although his marks are unknown.', 'Second query needs marks > 70 for everyone: Asha, Meena, Neha, Pooja. Kunal’s NULL > 70 is UNKNOWN, so he is dropped: 4 names.'],
      answer: 'First: Asha, Meena, Kunal, Neha, Pooja (5). Second: Asha, Meena, Neha, Pooja (4).', verify: 'The brackets changed the answer by one row, Kunal ✓.' },
    { t: 'example', n: '5.2', level: 1, title: 'BETWEEN includes both ends',
      engine: { fn: 'sql', args: ['SELECT name FROM Student WHERE marks BETWEEN 67 AND 82', DB], expect: { text: ['Asha', 'Ravi', 'Neha'] } },
      problem: 'SELECT name FROM Student WHERE marks BETWEEN 67 AND 82;',
      steps: ['BETWEEN 67 AND 82 means marks >= 67 AND marks <= 82.', 'Asha 82 (end included), Ravi 67 (end included), Neha 74.', 'Kunal: NULL, so UNKNOWN, dropped.'],
      answer: 'Asha, Ravi, Neha.', verify: 'BETWEEN 82 AND 67 (wrong order) would return nothing, because no value is ≥ 82 and ≤ 67 ✓.' },
    { t: 'example', n: '5.3', level: 1, title: 'LIKE with % and _',
      engine: { fn: 'sql', args: ["SELECT name FROM Student WHERE name LIKE '_e%'", DB], expect: { text: ['Meena', 'Neha'] } },
      problem: "Which names match (a) LIKE '%a'; (b) LIKE '_e%'; (c) LIKE '____' (four underscores)?",
      steps: ['(a) ending in a: Asha, Meena, Neha, Pooja.', '(b) any one letter, then e, then anything: Meena, Neha. (Ravi has a second letter a.)', '(c) exactly four characters: Asha, Ravi, Neha.'],
      answer: '(a) Asha, Meena, Neha, Pooja; (b) Meena, Neha; (c) Asha, Ravi, Neha.', verify: 'Kunal and Imran have five letters, Meena and Pooja five, so none of them match (c) ✓.' },
    { t: 'p', text: '**NULL** means a value is missing or unknown. It is not zero and not an empty string. Any comparison with NULL, even `NULL = NULL`, gives a third truth value, **UNKNOWN**. Arithmetic with NULL gives NULL. SQL therefore uses **three-valued logic** (TRUE, FALSE, UNKNOWN), and WHERE keeps only rows whose condition is TRUE.' },
    { t: 'svg', title: 'Three-valued logic', svg: nullSvg, caption: 'FALSE AND anything is FALSE, TRUE OR anything is TRUE; otherwise UNKNOWN spreads.' },
    { t: 'example', n: '5.4', level: 2, title: 'Truth values with NULL',
      engine: { fn: 'sqlTruth', args: ['NOT (NULL AND FALSE)'], expect: 'TRUE' },
      problem: 'Evaluate: (a) NULL = NULL; (b) NULL IS NULL; (c) TRUE OR NULL; (d) NULL AND TRUE; (e) NOT (NULL AND FALSE).',
      steps: ['(a) A comparison with NULL: UNKNOWN.', '(b) IS NULL is never UNKNOWN: TRUE.', '(c) TRUE OR anything = TRUE.', '(d) UNKNOWN AND TRUE = UNKNOWN.', '(e) NULL AND FALSE = FALSE (FALSE wins in AND), and NOT FALSE = TRUE.'],
      answer: '(a) UNKNOWN, (b) TRUE, (c) TRUE, (d) UNKNOWN, (e) TRUE.', verify: 'Read UNKNOWN as “could be either”: if one value settles the answer whatever the other is, the result is known ✓.' },
    { t: 'example', n: '5.5', level: 2, title: 'Not every row is in A or not-A',
      engine: { fn: 'sql', args: ['SELECT COUNT(*) FROM Student WHERE marks > 60 OR marks <= 60', DB], expect: { text: ['6'] } },
      problem: 'SELECT COUNT(*) FROM Student WHERE marks > 60 OR marks <= 60; In ordinary logic this condition is always true. What does SQL return?',
      steps: ['For the 6 students with marks, exactly one side is TRUE, so the OR is TRUE.', 'For Kunal both sides are UNKNOWN, and UNKNOWN OR UNKNOWN is UNKNOWN.'],
      answer: '6, not 7.', verify: 'Adding OR marks IS NULL would bring the count to 7 ✓.' },
    { t: 'example', n: '5.6', level: 2, title: 'Negation does not catch NULL',
      engine: { fn: 'sql', args: ['SELECT name FROM Student WHERE NOT (marks > 80)', DB], expect: { text: ['Ravi', 'Neha', 'Imran'] } },
      problem: 'SELECT name FROM Student WHERE marks > 80; returns Asha, Meena, Pooja. Does WHERE NOT (marks > 80) return the other four?',
      steps: ['NOT (marks > 80) is TRUE for Ravi 67, Neha 74, Imran 58.', 'For Kunal, marks > 80 is UNKNOWN, and NOT UNKNOWN is UNKNOWN, so he is in neither result.'],
      answer: 'No. It returns Ravi, Neha, Imran (3); Kunal appears in neither query.', verify: '3 + 3 = 6 ≠ 7; the missing row is the NULL ✓.' },
    { t: 'example', n: '5.7', level: 3, title: 'NOT IN with a NULL in the list',
      engine: { fn: 'sql', args: ['SELECT name FROM Student WHERE marks NOT IN (82, NULL)', DB], expect: { count: 0 } },
      problem: 'How many rows does SELECT name FROM Student WHERE marks NOT IN (82, NULL); return?',
      steps: ['x NOT IN (82, NULL) means x <> 82 AND x <> NULL.', 'x <> NULL is always UNKNOWN, so the AND is at best UNKNOWN (and FALSE for Asha).', 'No row gets TRUE.'],
      answer: '0 rows.', verify: 'This is why NOT IN over a subquery that may return NULL is dangerous (section 8) ✓.' },
    { t: 'p', text: 'Functions that handle NULL: **COALESCE(a, b, …)** returns the first non-NULL argument (`COALESCE(marks, 0)`); MySQL’s **IFNULL(a, b)** and Oracle’s **NVL(a, b)** do the same for two arguments; **NULLIF(a, b)** returns NULL when a = b. Other common single-row functions: UPPER, LOWER, LENGTH, SUBSTR(s, start, length), TRIM, CONCAT (MySQL) or `||` (standard and Oracle), ROUND(x, d), ABS, MOD.' },
    { t: 'example', n: '5.8', level: 2, title: 'Single-row functions',
      engine: { fn: 'sql', args: ['SELECT UPPER(name), LENGTH(city), SUBSTR(city, 1, 3), ROUND(marks / 3, 1) FROM Student WHERE roll <= 2', DB], expect: { text: ['ASHA, 5, Pat, 27.3', 'RAVI, 4, Gay, 22.3'] } },
      problem: 'SELECT UPPER(name), LENGTH(city), SUBSTR(city, 1, 3), ROUND(marks / 3, 1) FROM Student WHERE roll <= 2;',
      steps: ['Asha: ASHA; Patna has 5 letters; first 3 letters Pat; 82 ÷ 3 = 27.33… → 27.3.', 'Ravi: RAVI; Gaya has 4; Gay; 67 ÷ 3 = 22.33… → 22.3.'],
      answer: '(ASHA, 5, Pat, 27.3) and (RAVI, 4, Gay, 22.3).', verify: 'SUBSTR counts from 1, not 0 ✓.' },
    { t: 'hinglish', text: 'NULL ka matlab "pata nahi". NULL se koi bhi comparison UNKNOWN deta hai, NULL = NULL bhi. WHERE sirf TRUE wali rows rakhta hai. AND mein FALSE jeet-ta hai, OR mein TRUE. NULL check karne ka ek hi tareeka: IS NULL. NOT IN ki list mein NULL ho to result khaali.' },
    { t: 'check', id: 's5c', q: { type: 'mcq', q: 'For a row where x is NULL, the condition x = 5 OR x <> 5 is:', options: ['TRUE', 'FALSE', 'UNKNOWN', 'an error'], answer: 2, explain: 'Both sides are UNKNOWN, and UNKNOWN OR UNKNOWN is UNKNOWN.' } }
  ] },
  { id: 's6', title: '6. Aggregate functions, GROUP BY, HAVING and the order of evaluation', level: 2, blocks: [
    { t: 'p', text: 'An **aggregate function** turns many values into one: **COUNT, SUM, AVG, MIN, MAX**. Without GROUP BY, the whole table (after WHERE) is one group and the result is one row, even when no row matched. The NULL rules are exact and examined often:' },
    { t: 'list', items: ['**COUNT(\\*)** counts rows, NULLs and all.', '**COUNT(column)** counts the non-NULL values in that column.', '**COUNT(DISTINCT column)** counts different non-NULL values.', '**SUM, AVG, MIN, MAX** ignore NULLs. AVG = SUM ÷ (number of non-NULL values), not ÷ COUNT(\\*).', 'On an empty set: COUNT gives 0, while SUM, AVG, MIN and MAX give NULL.', 'MIN and MAX also work on text (alphabetical) and dates.'] },
    { t: 'example', n: '6.1', level: 2, title: 'All five aggregates and the NULL',
      engine: { fn: 'sql', args: ['SELECT COUNT(*), COUNT(marks), SUM(marks), AVG(marks), MAX(marks), MIN(marks) FROM Student', DB], expect: { text: ['7, 6, 460, 76.6667, 91, 58'] } },
      problem: 'Compute COUNT(*), COUNT(marks), SUM(marks), AVG(marks), MAX(marks) and MIN(marks) over Student.',
      steps: ['COUNT(*) = 7 rows.', 'COUNT(marks) = 6, because Kunal’s NULL is not counted.', 'SUM = 82 + 67 + 91 + 74 + 58 + 88 = 460.', 'AVG = 460 ÷ 6 = 76.67 (divided by the 6 known values, not by 7).', 'MAX = 91, MIN = 58.'],
      answer: '7, 6, 460, 76.67, 91, 58.', verify: 'AVG(COALESCE(marks, 0)) = 460 ÷ 7 = 65.71, a different number ✓.' },
    { t: 'example', n: '6.2', level: 2, title: 'AVG is not SUM ÷ COUNT(*)',
      engine: { fn: 'sql', args: ['SELECT AVG(marks), AVG(COALESCE(marks, 0)), SUM(marks) / COUNT(*) FROM Student', DB], expect: { text: ['76.6667, 65.7143, 65.7143'] } },
      problem: 'Give AVG(marks), AVG(COALESCE(marks, 0)) and SUM(marks) / COUNT(*).',
      steps: ['AVG(marks) = 460 ÷ 6 = 76.67.', 'COALESCE turns Kunal’s NULL into 0, so 460 ÷ 7 = 65.71.', 'SUM ÷ COUNT(*) = 460 ÷ 7 = 65.71.'],
      answer: '76.67, 65.71, 65.71.', verify: 'AVG(x) = SUM(x) ÷ COUNT(x), never ÷ COUNT(*) when x has NULLs ✓.' },
    { t: 'example', n: '6.3', level: 1, title: 'COUNT DISTINCT',
      engine: { fn: 'sql', args: ['SELECT COUNT(DISTINCT city), COUNT(city) FROM Student', DB], expect: { text: ['4, 7'] } },
      problem: 'SELECT COUNT(DISTINCT city), COUNT(city) FROM Student;',
      steps: ['COUNT(city): 7 non-NULL values.', 'Different values: Patna, Gaya, Muzaffarpur, Bhagalpur = 4.'],
      answer: '4 and 7.', verify: 'Same as the row count of SELECT DISTINCT city (Example 4.2) ✓.' },
    { t: 'p', text: '**GROUP BY** splits the rows into groups that share the same value of the grouping columns, and the aggregates are computed once per group. The result has **one row per group**. Every column in the SELECT list must then be either a grouping column or inside an aggregate, because any other column could have several different values in one group. (Older MySQL settings allowed this and returned an arbitrary value; the standard and modern MySQL reject it.) NULLs in a grouping column form one group of their own.' },
    { t: 'p', text: '**HAVING** filters groups, as WHERE filters rows. WHERE runs before grouping, so it cannot contain an aggregate; HAVING runs after grouping, so it usually does. A condition on a plain column can go in either place, but putting it in WHERE is faster because fewer rows are grouped.' },
    { t: 'svg', title: 'Written order and evaluation order', svg: orderSvg, caption: 'Evaluate any query in the right-hand order and the output follows.' },
    { t: 'steps', title: 'Logical order of evaluation of a SELECT', items: ['**FROM** (and the joins): build the working table.', '**WHERE**: keep the rows whose condition is TRUE.', '**GROUP BY**: form the groups.', '**HAVING**: keep the groups whose condition is TRUE.', '**SELECT**: compute the output columns and aggregates; aliases are born here.', '**DISTINCT**: remove duplicate output rows.', '**ORDER BY**: sort (aliases may be used).', '**LIMIT / OFFSET**: cut the result.'] },
    { t: 'svg', title: 'GROUP BY and HAVING on the running example', svg: groupSvg, caption: 'Three groups are formed and HAVING keeps two of them.' },
    { t: 'example', n: '6.4', level: 2, title: 'Count and average per department',
      engine: { fn: 'sql', args: ['SELECT dept, COUNT(*) AS n, AVG(marks) AS avg_marks FROM Student GROUP BY dept', DB], expect: { text: ['CS, 3, 82.3333', 'EE, 2, 62.5', 'ME, 2, 88'] } },
      problem: 'SELECT dept, COUNT(*) AS n, AVG(marks) AS avg_marks FROM Student GROUP BY dept;',
      steps: ['Groups: CS {82, 91, 74}, EE {67, 58}, ME {NULL, 88}.', 'CS: n = 3, AVG = 247 ÷ 3 = 82.33.', 'EE: n = 2, AVG = 125 ÷ 2 = 62.5.', 'ME: n = 2 (COUNT(*) counts Kunal), AVG = 88 ÷ 1 = 88.'],
      answer: '(CS, 3, 82.33), (EE, 2, 62.5), (ME, 2, 88).', verify: 'The n column adds up to 7, the number of students ✓.' },
    { t: 'example', n: '6.5', level: 2, title: 'HAVING on an aggregate',
      engine: { fn: 'sql', args: ['SELECT dept, AVG(marks) FROM Student GROUP BY dept HAVING AVG(marks) > 70', DB], expect: { text: ['CS, 82.3333', 'ME, 88'] } },
      problem: 'Departments whose average marks exceed 70.',
      steps: ['Group as in 6.4: averages 82.33, 62.5, 88.', 'HAVING AVG(marks) > 70 keeps CS and ME.'],
      answer: '(CS, 82.33) and (ME, 88).', verify: 'WHERE AVG(marks) > 70 would be an error: aggregates are not allowed in WHERE ✓.' },
    { t: 'example', n: '6.6', level: 3, title: 'WHERE and HAVING in one query',
      engine: { fn: 'sql', args: ["SELECT dept, MAX(marks) FROM Student WHERE city <> 'Patna' GROUP BY dept", DB], expect: { text: ['EE, 67', 'ME, 88', 'CS, 74'] } },
      problem: "SELECT dept, MAX(marks) FROM Student WHERE city <> 'Patna' GROUP BY dept; Why is CS’s maximum not 91?",
      steps: ['WHERE first removes the Patna students: Asha, Meena, Imran.', 'Left: Ravi (EE 67), Kunal (ME NULL), Neha (CS 74), Pooja (ME 88).', 'Groups: EE {67}, ME {NULL, 88}, CS {74}. MAX: 67, 88, 74.'],
      answer: '(EE, 67), (ME, 88), (CS, 74). Meena’s 91 was removed by WHERE before grouping.', verify: 'Rows appear in order of first group seen; add ORDER BY dept to fix the order ✓.' },
    { t: 'example', n: '6.7', level: 2, title: 'Grouping on a column with NULL',
      engine: { fn: 'sql', args: ['SELECT grade, COUNT(*), COUNT(grade) FROM Enrol GROUP BY grade ORDER BY grade', DB], expect: { text: ['NULL, 1, 0', 'A, 4, 4', 'B, 3, 3', 'C, 1, 1'] } },
      problem: 'SELECT grade, COUNT(*), COUNT(grade) FROM Enrol GROUP BY grade ORDER BY grade;',
      steps: ['Grades: A four times, B three times, C once, NULL once.', 'All NULLs go into one group.', 'In that group COUNT(*) = 1 but COUNT(grade) = 0.', 'ORDER BY puts NULL first (MySQL).'],
      answer: '(NULL, 1, 0), (A, 4, 4), (B, 3, 3), (C, 1, 1).', verify: '1 + 4 + 3 + 1 = 9 rows of Enrol ✓.' },
    { t: 'example', n: '6.8', level: 3, title: 'An aggregate of an empty set',
      engine: { fn: 'sql', args: ["SELECT COUNT(*), SUM(marks) FROM Student WHERE dept = 'XX'", DB], expect: { text: ['0, NULL'] } },
      problem: "SELECT COUNT(*), SUM(marks) FROM Student WHERE dept = 'XX'; How many rows, and what values?",
      steps: ['No row has dept XX, so the single group is empty.', 'Without GROUP BY, an aggregate query still returns one row.', 'COUNT of nothing is 0; SUM of nothing is NULL.'],
      answer: 'One row: (0, NULL).', verify: 'With GROUP BY dept the same query would return no rows at all, because there would be no groups ✓.' },
    { t: 'example', n: '6.9', level: 2, title: 'An illegal SELECT list',
      engine: { fn: 'sql', args: ['SELECT name, dept FROM Student GROUP BY dept', DB], expect: { failed: [1] } },
      problem: 'Why is SELECT name, dept FROM Student GROUP BY dept; rejected by standard SQL?',
      steps: ['The CS group holds three names: Asha, Meena, Neha.', 'The query asks for one name per group, but there is no single name to show.', 'name is neither a grouping column nor inside an aggregate.'],
      answer: 'It is an error: name must appear in GROUP BY or inside an aggregate such as MAX(name).', verify: 'SELECT dept, COUNT(name) FROM Student GROUP BY dept is legal ✓.' },
    { t: 'example', n: '6.10', level: 3, title: 'Counting with CASE inside SUM',
      engine: { fn: 'sql', args: ['SELECT dept, SUM(CASE WHEN marks >= 75 THEN 1 ELSE 0 END) AS good FROM Student GROUP BY dept', DB], expect: { text: ['CS, 2', 'EE, 0', 'ME, 1'] } },
      problem: 'For each department, count the students scoring 75 or more, including departments with none.',
      steps: ['CASE gives 1 for marks ≥ 75 and 0 otherwise (and 0 for NULL, since NULL >= 75 is not TRUE, so ELSE applies).', 'CS: 82 → 1, 91 → 1, 74 → 0: total 2. EE: 0. ME: Kunal 0, Pooja 1: total 1.', 'A WHERE marks >= 75 would have removed EE entirely.'],
      answer: '(CS, 2), (EE, 0), (ME, 1).', verify: 'The counts add to 3 = the number of students with 75 or more ✓.' },
    { t: 'hinglish', text: 'COUNT(*) sab rows ginta hai, COUNT(column) sirf non-NULL. SUM, AVG, MIN, MAX NULL ko chhod dete hain. GROUP BY ke baad har group ki ek row banti hai; SELECT mein sirf group wale column ya aggregate. WHERE rows chhanta hai grouping se pehle, HAVING groups chhanta hai grouping ke baad. Order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.' },
    { t: 'check', id: 's6c', q: { type: 'mcq', q: 'A column x holds 10, NULL, 20, NULL. What is AVG(x)?', options: ['7.5', '10', '15', 'NULL'], answer: 2, explain: '(10 + 20) ÷ 2 = 15; the NULLs are ignored.' } }
  ] },
  { id: 's7', title: '7. Joins in SQL: inner, outer, natural, cross and self joins', level: 2, blocks: [
    { t: 'p', text: 'A **join** combines rows of two tables that are related, usually through a foreign key. SQL offers two ways to write one. The old way lists tables with commas and puts the condition in WHERE: `FROM Student s, Enrol e WHERE s.roll = e.roll`. The modern (SQL-92) way names the join: `FROM Student s JOIN Enrol e ON s.roll = e.roll`. Both give the same inner join, but only the second form can express outer joins, and it keeps join conditions apart from filters.' },
    { t: 'table', title: 'Kinds of join', head: ['Join', 'Written', 'Result'], rows: [
      ['Cross join (Cartesian product)', 'A CROSS JOIN B, or FROM A, B with no condition', 'every row of A with every row of B: |A| × |B| rows'],
      ['Inner join (theta join)', 'A JOIN B ON condition', 'only the pairs for which the condition is TRUE'],
      ['Equi join', 'A JOIN B ON A.x = B.x', 'inner join whose condition is equality; both x columns are shown'],
      ['Natural join', 'A NATURAL JOIN B', 'equi join on all same-named columns, each shown once'],
      ['Join with USING', 'A JOIN B USING (x)', 'equi join on the named column(s) only, shown once'],
      ['Left outer join', 'A LEFT JOIN B ON …', 'inner join + unmatched rows of A, with NULLs for B'],
      ['Right outer join', 'A RIGHT JOIN B ON …', 'inner join + unmatched rows of B, with NULLs for A'],
      ['Full outer join', 'A FULL JOIN B ON …', 'inner join + unmatched rows of both (MySQL has none: UNION a left and a right join)'],
      ['Self join', 'A x JOIN A y ON …', 'a table joined with itself through two aliases']] },
    { t: 'callout', kind: 'analogy', text: 'A join is like matching two registers in school. The admission register lists every student; the library register lists books issued against roll numbers. An inner join lists only the students who have issued a book; a left join lists every student, with a blank where no book was issued.' },
    { t: 'p', text: 'When both tables have a column with the same name, write it with the table or its alias: `s.roll`, `e.roll`. An unqualified `roll` would be **ambiguous** and the DBMS refuses the query. NATURAL JOIN and USING merge the common column into one, so there it is written without a prefix.' },
    { t: 'formula', name: 'How many rows does a join return?', html: '|A CROSS JOIN B| = |A| × |B|<br>inner join on a key–foreign-key pair (FK NOT NULL) = |child|<br>|A LEFT JOIN B| = |A JOIN B| + (rows of A with no match)<br>|A FULL JOIN B| = |A JOIN B| + (unmatched A) + (unmatched B)<br>equi join on a non-key column x = Σ over each value v of (rows of A with v) × (rows of B with v)', vars: [['|A|', 'number of rows of A'], ['unmatched', 'rows for which no row of the other table satisfies the condition']] },
    { t: 'example', n: '7.1', level: 1, title: 'Cross join and inner join sizes',
      engine: { fn: 'sql', args: ['SELECT COUNT(*) FROM Student s JOIN Enrol e ON s.roll = e.roll', DB], expect: { text: ['9'] } },
      problem: 'How many rows do (a) SELECT * FROM Student, Enrol and (b) SELECT * FROM Student s JOIN Enrol e ON s.roll = e.roll return?',
      steps: ['(a) No condition: 7 × 9 = 63 rows.', '(b) Every Enrol row has a roll that exists in Student (it is a foreign key, and none is NULL), so each Enrol row matches exactly one Student row: 9 rows.'],
      answer: '(a) 63; (b) 9.', verify: 'Of the 63 pairs, only the 9 with equal rolls survive the ON condition ✓.' },
    { t: 'example', n: '7.2', level: 2, title: 'A three-table join',
      engine: { fn: 'sql', args: ['SELECT name, title FROM Student s JOIN Enrol e ON s.roll = e.roll JOIN Course c ON e.cid = c.cid WHERE s.roll = 3', DB], expect: { text: ['Meena, DBMS', 'Meena, OS', 'Meena, Python'] } },
      problem: 'List the course titles taken by roll 3.',
      steps: ['Join Student to Enrol on roll, and Enrol to Course on cid.', 'WHERE s.roll = 3 keeps Meena’s three enrolments: C1, C2, C3.', 'Course gives their titles.'],
      answer: '(Meena, DBMS), (Meena, OS), (Meena, Python).', verify: 'Enrol is the link (bridge) table between Student and Course; a many-to-many relationship always needs two joins ✓.' },
    { t: 'example', n: '7.3', level: 2, title: 'Left join to find the missing',
      engine: { fn: 'sql', args: ['SELECT s.name, e.cid FROM Student s LEFT JOIN Enrol e ON s.roll = e.roll WHERE e.cid IS NULL', DB], expect: { text: ['Kunal, NULL'] } },
      problem: 'How many rows does Student LEFT JOIN Enrol have, and how do you use it to find students in no course?',
      steps: ['Inner join: 9 rows. Kunal (roll 4) matches no Enrol row.', 'LEFT JOIN keeps Kunal once with NULL in Enrol’s columns: 9 + 1 = 10 rows.', 'WHERE e.cid IS NULL keeps only the padded rows.'],
      answer: '10 rows; the anti-join pattern returns Kunal.', verify: 'NOT EXISTS (section 8) and NOT IN give the same Kunal ✓.' },
    { t: 'example', n: '7.4', level: 3, title: 'COUNT(*) versus COUNT(column) after a left join',
      engine: { fn: 'sql', args: ['SELECT c.title, COUNT(e.roll) FROM Course c LEFT JOIN Enrol e ON c.cid = e.cid GROUP BY c.title ORDER BY c.title', DB], expect: { text: ['Circuits, 2', 'DBMS, 3', 'Ethics, 0', 'OS, 2', 'Python, 1', 'Thermo, 1'] } },
      problem: 'Number of students in every course, including courses nobody takes. Why must you write COUNT(e.roll) and not COUNT(*)?',
      steps: ['Course LEFT JOIN Enrol keeps Ethics (X1) once, with e.roll = NULL.', 'COUNT(e.roll) ignores that NULL: Ethics 0.', 'COUNT(*) counts the padded row itself: Ethics 1, which is wrong.'],
      answer: 'Circuits 2, DBMS 3, Ethics 0, OS 2, Python 1, Thermo 1.', verify: 'The counts add to 9 = number of enrolments ✓.' },
    { t: 'svg', title: 'Counting the four joins of Student and Course on dept', svg: joinSvg, caption: 'dept is not a key of either table, so the inner join multiplies within each department.' },
    { t: 'example', n: '7.5', level: 3, title: 'Joining on a non-key column',
      engine: { fn: 'sql', args: ['SELECT COUNT(*) FROM Student s RIGHT JOIN Course c ON s.dept = c.dept', DB], expect: { text: ['14'] } },
      problem: 'Count the rows of Student JOIN Course ON s.dept = c.dept, and of the LEFT, RIGHT and FULL versions.',
      steps: ['CS: 3 students × 3 courses = 9; EE: 2 × 1 = 2; ME: 2 × 1 = 2. Inner join = 13.', 'Every student’s dept has a course: LEFT = 13.', 'Course X1 (HS) has no student: RIGHT = 13 + 1 = 14.', 'FULL = 13 + 0 + 1 = 14.'],
      answer: 'Inner 13, left 13, right 14, full 14.', verify: 'Student NATURAL JOIN Course also joins on dept (the only common column) and gives 13 ✓.' },
    { t: 'callout', kind: 'warn', text: 'NATURAL JOIN joins on **every** column with the same name. Student and Course share `dept`, so Student NATURAL JOIN Course pairs each student with all the courses of their own department (13 rows), not with the courses they take. Join through Enrol, and prefer ON or USING so that you see the join column.' },
    { t: 'p', text: 'A **self join** relates rows of one table to other rows of the same table, such as an employee and their manager. Give the table two aliases and treat them as two tables. The running Emp table is below; mgr is a foreign key to eid of the same table.' },
    { t: 'table', title: 'Emp(eid, ename, salary, mgr): mgr references Emp(eid)', head: ['eid', 'ename', 'salary', 'mgr'], rows: [['1', 'Rakesh', '90000', 'NULL'], ['2', 'Sunita', '60000', '1'], ['3', 'Vikas', '55000', '1'], ['4', 'Anil', '40000', '2'], ['5', 'Priya', '42000', '2'], ['6', 'Mohan', '30000', '3'], ['7', 'Geeta', '55000', '3']] },
    { t: 'example', n: '7.6', level: 2, title: 'Employee and manager',
      engine: { fn: 'sql', args: ['SELECT e.ename, m.ename AS manager FROM Emp e LEFT JOIN Emp m ON e.mgr = m.eid ORDER BY e.eid', EMP], expect: { text: ['Rakesh, NULL', 'Sunita, Rakesh', 'Vikas, Rakesh', 'Anil, Sunita', 'Priya, Sunita', 'Mohan, Vikas', 'Geeta, Vikas'] } },
      problem: 'List each employee with their manager’s name, keeping the employee who has no manager.',
      steps: ['Alias e is the employee, m is the manager; join e.mgr = m.eid.', 'An inner join drops Rakesh (mgr NULL), giving 6 rows.', 'LEFT JOIN keeps him with manager NULL: 7 rows.'],
      answer: 'Rakesh–NULL, Sunita–Rakesh, Vikas–Rakesh, Anil–Sunita, Priya–Sunita, Mohan–Vikas, Geeta–Vikas.', verify: 'Each employee appears once because eid is the key of m ✓.' },
    { t: 'example', n: '7.7', level: 3, title: 'Pairs from one table',
      engine: { fn: 'sql', args: ['SELECT a.name, b.name FROM Student a JOIN Student b ON a.city = b.city AND a.roll < b.roll ORDER BY a.roll, b.roll', DB], expect: { text: ['Asha, Meena', 'Asha, Imran', 'Ravi, Pooja', 'Meena, Imran'] } },
      problem: 'List pairs of students from the same city, each pair once.',
      steps: ['Patna: Asha (1), Meena (3), Imran (6) → 3 pairs. Gaya: Ravi (2), Pooja (7) → 1 pair.', 'a.city = b.city alone would also pair each student with themself and list each pair twice.', 'a.roll < b.roll removes both problems.'],
      answer: '(Asha, Meena), (Asha, Imran), (Ravi, Pooja), (Meena, Imran).', verify: 'C(3, 2) + C(2, 2) = 3 + 1 = 4 pairs ✓.' },
    { t: 'hinglish', text: 'INNER JOIN sirf matching rows deta hai. LEFT JOIN left table ki har row rakhta hai, match na mile to NULL. RIGHT ulta, FULL dono. CROSS JOIN = har row × har row. Self join mein ek hi table ke do alias. NATURAL JOIN saare same-naam wale columns par jodta hai, isliye dhyan se.' },
    { t: 'check', id: 's7c', q: { type: 'mcq', q: 'Student LEFT JOIN Enrol ON roll returns how many rows in the running example?', options: ['7', '9', '10', '63'], answer: 2, explain: '9 matched rows plus Kunal, who has no enrolment.', engine: { fn: 'sql', args: ['SELECT COUNT(*) FROM Student s LEFT JOIN Enrol e ON s.roll = e.roll', DB], expect: { text: ['10'] } } } }
  ] },
  { id: 's8', title: '8. Subqueries: single-row, IN, ANY/ALL, EXISTS and correlated', level: 3, blocks: [
    { t: 'p', text: 'A **subquery** (nested query) is a SELECT inside another statement, in brackets. It can stand where a value is expected, where a list is expected (after IN, ANY or ALL), after EXISTS, or in FROM as a temporary table. An **uncorrelated** subquery does not mention the outer query, so it can be run once and its result reused. A **correlated** subquery uses a column of the outer query, so logically it runs again for every outer row.' },
    { t: 'table', title: 'Where a subquery can go', head: ['Form', 'Example', 'The subquery must return'], rows: [
      ['scalar (single-row)', 'marks > (SELECT AVG(marks) FROM Student)', 'one row, one column (or no row, read as NULL)'],
      ['IN / NOT IN', 'roll IN (SELECT roll FROM Enrol)', 'one column, any number of rows'],
      ['op ANY / SOME', 'marks > ANY (SELECT …)', 'one column; TRUE if the comparison holds for at least one value'],
      ['op ALL', 'marks > ALL (SELECT …)', 'one column; TRUE if it holds for every value (TRUE when the list is empty)'],
      ['EXISTS / NOT EXISTS', 'EXISTS (SELECT * FROM Enrol e WHERE e.roll = s.roll)', 'anything; only “any row?” matters'],
      ['in FROM (derived table)', 'FROM (SELECT dept, AVG(marks) a FROM Student GROUP BY dept) d', 'a table; it needs an alias']] },
    { t: 'p', text: 'Useful equivalences: `= ANY` is the same as `IN`; `<> ALL` is the same as `NOT IN`; `> ALL (list)` means “greater than the maximum”; `> ANY (list)` means “greater than the minimum”. A scalar subquery that returns more than one row is a run-time **error**.' },
    { t: 'example', n: '8.1', level: 1, title: 'Above the overall average',
      engine: { fn: 'sql', args: ['SELECT name FROM Student WHERE marks > (SELECT AVG(marks) FROM Student)', DB], expect: { text: ['Asha', 'Meena', 'Pooja'] } },
      problem: 'Students who scored more than the class average.',
      steps: ['The subquery runs once: AVG(marks) = 76.67 (Example 6.1).', 'Outer query: marks > 76.67 → Asha 82, Meena 91, Pooja 88.', 'Kunal: NULL > 76.67 is UNKNOWN.'],
      answer: 'Asha, Meena, Pooja.', verify: 'WHERE marks > AVG(marks) without the subquery is an error (aggregate in WHERE) ✓.' },
    { t: 'example', n: '8.2', level: 1, title: 'IN with a subquery',
      engine: { fn: 'sql', args: ["SELECT name FROM Student WHERE roll IN (SELECT roll FROM Enrol WHERE cid = 'C1')", DB], expect: { text: ['Asha', 'Meena', 'Neha'] } },
      problem: 'Names of students enrolled in C1, using IN.',
      steps: ['Subquery: rolls in C1 = {1, 3, 5}.', 'Outer: students with roll in {1, 3, 5}.'],
      answer: 'Asha, Meena, Neha.', verify: 'The join version needs DISTINCT only if a student could appear twice; here (roll, cid) is a key, so it cannot ✓.' },
    { t: 'example', n: '8.3', level: 2, title: 'ALL and ANY',
      engine: { fn: 'sql', args: ["SELECT name FROM Student WHERE marks > ALL (SELECT marks FROM Student WHERE dept = 'EE')", DB], expect: { text: ['Asha', 'Meena', 'Neha', 'Pooja'] } },
      problem: "Evaluate (a) marks > ALL (EE marks) and (b) marks > ANY (ME marks).",
      steps: ['(a) EE marks = {67, 58}. > ALL means > 67: Asha 82, Meena 91, Neha 74, Pooja 88.', '(b) ME marks = {NULL, 88}. > ANY needs at least one TRUE comparison: only 91 > 88, so Meena.', 'For Asha (82) in (b): 82 > 88 is FALSE and 82 > NULL is UNKNOWN, so the ANY is UNKNOWN and Asha is dropped.'],
      answer: '(a) Asha, Meena, Neha, Pooja. (b) Meena.', verify: '(a) equals marks > (SELECT MAX(marks) … EE) = 67 ✓.' },
    { t: 'example', n: '8.4', level: 3, title: 'ALL and a NULL in the list',
      engine: { fn: 'sql', args: ['SELECT name FROM Student WHERE marks >= ALL (SELECT marks FROM Student)', DB], expect: { count: 0 } },
      problem: 'SELECT name FROM Student WHERE marks >= ALL (SELECT marks FROM Student); is meant to find the topper. What does it return?',
      steps: ['The list contains Kunal’s NULL.', 'For Meena (91): 91 >= every number is TRUE, but 91 >= NULL is UNKNOWN, so the ALL is UNKNOWN.', 'No row gets TRUE.'],
      answer: 'No rows. Adding WHERE marks IS NOT NULL inside the subquery makes it return Meena.', verify: 'MAX ignores NULL, so marks = (SELECT MAX(marks) FROM Student) works directly ✓.' },
    { t: 'example', n: '8.5', level: 3, title: 'The NOT IN trap with a self-referencing table',
      engine: { fn: 'sql', args: ['SELECT ename FROM Emp WHERE eid NOT IN (SELECT mgr FROM Emp)', EMP], expect: { count: 0 } },
      problem: 'Employees who manage nobody: compare WHERE eid NOT IN (SELECT mgr FROM Emp) with NOT EXISTS (SELECT * FROM Emp x WHERE x.mgr = e.eid).',
      steps: ['SELECT mgr FROM Emp returns {NULL, 1, 1, 2, 2, 3, 3}: it contains Rakesh’s NULL.', 'eid NOT IN (… NULL …) is never TRUE (Example 5.7), so the first query returns nothing.', 'NOT EXISTS only asks whether a row exists, so NULL does no harm: Anil, Priya, Mohan, Geeta.'],
      answer: 'NOT IN: 0 rows. NOT EXISTS: Anil, Priya, Mohan, Geeta.', verify: 'Filtering WHERE mgr IS NOT NULL inside the NOT IN subquery also gives the four names ✓.' },
    { t: 'p', text: '**Correlated subqueries.** In `WHERE marks > (SELECT AVG(marks) FROM Student t WHERE t.dept = s.dept)` the inner query mentions `s.dept` from the outer row, so the average is recomputed for each student’s own department. **EXISTS** subqueries are nearly always correlated: `EXISTS (SELECT * FROM Enrol e WHERE e.roll = s.roll)` asks “does this student have an enrolment?”. EXISTS is TRUE or FALSE, never UNKNOWN, and SELECT \\* inside it costs nothing extra because no columns are returned.' },
    { t: 'example', n: '8.6', level: 3, title: 'Above their own department’s average',
      engine: { fn: 'sql', args: ['SELECT name, dept, marks FROM Student s WHERE marks > (SELECT AVG(marks) FROM Student t WHERE t.dept = s.dept)', DB], expect: { text: ['Ravi, EE, 67', 'Meena, CS, 91'] } },
      problem: 'Students who scored above the average of their own department.',
      steps: ['Department averages: CS 82.33, EE 62.5, ME 88.', 'Asha 82 < 82.33 ✗; Meena 91 ✓; Neha 74 ✗.', 'Ravi 67 > 62.5 ✓; Imran 58 ✗.', 'Pooja 88 is not > 88 ✗; Kunal NULL ✗.'],
      answer: 'Ravi (EE, 67) and Meena (CS, 91).', verify: 'Ravi is below the overall average (76.67) but above his own department’s, which is exactly what correlation captures ✓.' },
    { t: 'example', n: '8.7', level: 3, title: 'Division with NOT EXISTS: all CS courses',
      engine: { fn: 'sql', args: ["SELECT name FROM Student s WHERE NOT EXISTS (SELECT * FROM Course c WHERE c.dept = 'CS' AND NOT EXISTS (SELECT * FROM Enrol e WHERE e.roll = s.roll AND e.cid = c.cid))", DB], expect: { text: ['Meena'] } },
      problem: 'Students enrolled in every CS course (C1, C2, C3). SQL has no ÷ operator; write it with a double NOT EXISTS.',
      steps: ['Read it as: there is no CS course that this student is not enrolled in.', 'Asha: C3 is a CS course she is not in, so the inner part finds a row and she fails.', 'Meena: she has C1, C2 and C3, so no such course exists: she passes.', 'Everyone else misses at least one CS course.'],
      answer: 'Meena.', verify: 'GROUP BY roll HAVING COUNT(*) = (SELECT COUNT(*) FROM Course WHERE dept = ‘CS’) over the CS enrolments also gives roll 3 ✓.' },
    { t: 'example', n: '8.8', level: 2, title: 'A subquery in FROM',
      engine: { fn: 'sql', args: ['SELECT dept, avg_m FROM (SELECT dept, AVG(marks) AS avg_m FROM Student GROUP BY dept) d WHERE avg_m > 70', DB], expect: { text: ['CS, 82.3333', 'ME, 88'] } },
      problem: 'Use a derived table to list departments with average above 70.',
      steps: ['The inner query makes a table d(dept, avg_m) with three rows.', 'The outer WHERE can now filter on avg_m, because for the outer query it is an ordinary column.'],
      answer: '(CS, 82.33), (ME, 88): the same as the HAVING version in Example 6.5.', verify: 'A derived table must be given an alias (d here) ✓.' },
    { t: 'p', text: '**The N-th highest value** is the most asked SQL question. There are three standard methods; decide first whether equal values count once (“distinct”) or not.' },
    { t: 'code', lang: 'sql', title: 'Three ways to the second highest salary', code: '-- 1. nested MAX (second highest only)\nSELECT MAX(salary) FROM Emp\nWHERE salary < (SELECT MAX(salary) FROM Emp);\n\n-- 2. sort, skip, take (any N; MySQL / PostgreSQL)\nSELECT DISTINCT salary FROM Emp\nORDER BY salary DESC LIMIT 1 OFFSET 1;   -- OFFSET N-1\n\n-- 3. correlated count (any N, standard SQL)\nSELECT DISTINCT salary FROM Emp e1\nWHERE 2 = (SELECT COUNT(DISTINCT salary) FROM Emp e2\n           WHERE e2.salary >= e1.salary);   -- 2 = N' },
    { t: 'example', n: '8.9', level: 3, title: 'Second and third highest salaries',
      engine: { fn: 'sql', args: ['SELECT DISTINCT salary FROM Emp e1 WHERE 3 = (SELECT COUNT(DISTINCT salary) FROM Emp e2 WHERE e2.salary >= e1.salary)', EMP], expect: { text: ['55000'] } },
      problem: 'In Emp, find the second and the third highest distinct salaries.',
      steps: ['Distinct salaries in descending order: 90000, 60000, 55000 (Vikas and Geeta share it), 42000, 40000, 30000.', 'Second: MAX of salaries below 90000 = 60000.', 'Third with the correlated count: for 55000, the distinct salaries ≥ 55000 are {90000, 60000, 55000}, count 3 ✓.'],
      answer: 'Second highest 60000; third highest 55000.', verify: 'LIMIT 1 OFFSET 2 on the DISTINCT list also gives 55000 ✓.' },
    { t: 'example', n: '8.10', level: 3, title: 'Why DISTINCT matters for the N-th highest',
      engine: { fn: 'sql', args: ['SELECT DISTINCT salary FROM Emp ORDER BY salary DESC LIMIT 1 OFFSET 3', EMP], expect: { text: ['42000'] } },
      problem: 'Compare SELECT salary FROM Emp ORDER BY salary DESC LIMIT 1 OFFSET 3 with the same query using SELECT DISTINCT.',
      steps: ['Without DISTINCT the sorted list is 90000, 60000, 55000, 55000, 42000, …; skipping 3 gives 55000 again.', 'With DISTINCT it is 90000, 60000, 55000, 42000, …; skipping 3 gives 42000.'],
      answer: 'Without DISTINCT: 55000. With DISTINCT: 42000, the true fourth highest distinct salary.', verify: 'Ties are exactly where the two methods disagree ✓.' },
    { t: 'hinglish', text: 'Subquery = query ke andar query. Ek value chahiye to scalar subquery, list chahiye to IN / ANY / ALL, sirf "koi row hai?" chahiye to EXISTS. Correlated subquery bahar ki row ka column use karti hai, isliye har row ke liye dobara chalti hai. NOT IN ki list mein NULL aaya to result khaali, NOT EXISTS safe hai. Second highest: MAX(salary) WHERE salary < MAX.' },
    { t: 'check', id: 's8c', q: { type: 'mcq', q: 'x > ALL (SELECT y FROM T) when T is empty is:', options: ['TRUE', 'FALSE', 'UNKNOWN', 'an error'], answer: 0, explain: 'A condition that must hold for every member of an empty set holds trivially.' } }
  ] },
  { id: 's9', title: '9. Set operations, views and indexes', level: 2, blocks: [
    { t: 'p', text: '**UNION, INTERSECT and EXCEPT** combine the results of two queries, like ∪, ∩ and − in relational algebra. The two queries must be **union compatible**: the same number of columns, with compatible types in the same positions. The result takes its column names from the first query, and one ORDER BY at the very end sorts the combined result.' },
    { t: 'list', items: ['**UNION** removes duplicate rows; **UNION ALL** keeps them and is faster.', '**INTERSECT** returns the rows that appear in both results.', '**EXCEPT** (standard, PostgreSQL, SQL Server) returns rows of the first that are not in the second; Oracle calls it **MINUS**. MySQL added INTERSECT and EXCEPT only in version 8.0.31; earlier MySQL needed IN or NOT IN instead.', 'For set operations, two NULLs count as equal (unlike in WHERE).'] },
    { t: 'example', n: '9.1', level: 2, title: 'The four set operations on cities',
      engine: { fn: 'sql', args: ["SELECT city FROM Student WHERE dept = 'CS' UNION ALL SELECT city FROM Student WHERE dept = 'EE'", DB], expect: { count: 5 } },
      problem: 'A = cities of CS students = (Patna, Patna, Bhagalpur); B = cities of EE students = (Gaya, Patna). Find A UNION B, A UNION ALL B, A INTERSECT B and A EXCEPT B.',
      steps: ['UNION: Patna, Bhagalpur, Gaya (3 rows; duplicates removed).', 'UNION ALL: all 3 + 2 = 5 rows, Patna three times.', 'INTERSECT: Patna.', 'EXCEPT: Bhagalpur (Patna is in B).'],
      answer: 'UNION 3 rows, UNION ALL 5 rows, INTERSECT {Patna}, EXCEPT {Bhagalpur}.', verify: '|A ∪ B| = |A| + |B| − |A ∩ B| on distinct values: 2 + 2 − 1 = 3 ✓.' },
    { t: 'example', n: '9.2', level: 2, title: 'A department with no students',
      engine: { fn: 'sql', args: ['SELECT dept FROM Course EXCEPT SELECT dept FROM Student', DB], expect: { text: ['HS'] } },
      problem: 'Which departments offer courses but have no students?',
      steps: ['Course departments: CS, EE, ME, HS.', 'Student departments: CS, EE, ME.', 'Difference: HS.'],
      answer: 'HS.', verify: 'SELECT DISTINCT dept FROM Course WHERE dept NOT IN (SELECT dept FROM Student) gives the same; Student.dept has no NULLs, so NOT IN is safe here ✓.' },
    { t: 'example', n: '9.3', level: 1, title: 'Union compatibility',
      engine: { fn: 'sql', args: ['SELECT roll, cid FROM Enrol UNION SELECT roll FROM Student', DB], expect: { failed: [1] } },
      problem: 'Is SELECT roll, cid FROM Enrol UNION SELECT roll FROM Student valid?',
      steps: ['The first query has 2 columns, the second has 1.', 'Set operations need the same number of columns.'],
      answer: 'No; it is an error.', verify: 'SELECT roll FROM Enrol UNION SELECT roll FROM Student is valid and returns rolls 1 to 7 ✓.' },
    { t: 'p', text: 'A **view** is a named query stored in the database: `CREATE VIEW v AS SELECT …;`. It holds **no rows of its own** (it is a virtual table); each time the view is used, its query runs on the current base tables, so a view is always up to date. Views simplify long queries, give each user only the columns and rows they need (security), and keep old programs working when tables change (logical data independence). `DROP VIEW v;` removes only the view.' },
    { t: 'p', text: '**Updating through a view.** A view can be updated (INSERT, UPDATE, DELETE pass through to the base table) only if each view row maps to exactly one base row: one table, no DISTINCT, no GROUP BY or aggregates, no set operations, and every NOT NULL base column without a default included. `WITH CHECK OPTION` stops changes through the view that would make the row disappear from the view. A **materialised view** (Oracle, PostgreSQL) does store its rows and must be refreshed.' },
    { t: 'example', n: '9.4', level: 2, title: 'A view follows its base table',
      engine: { fn: 'sql', args: ["CREATE VIEW CSView AS SELECT roll, name, marks FROM Student WHERE dept = 'CS';\nSELECT name FROM CSView WHERE marks > 80;\nUPDATE Student SET marks = 95 WHERE roll = 5;\nSELECT name FROM CSView WHERE marks > 80;", DB], expect: { text: ['Asha', 'Meena', 'Neha'] } },
      problem: 'CSView is defined as the CS students. Query it for marks > 80, then raise Neha’s marks in Student to 95, then query the view again.',
      steps: ['First query: Asha 82, Meena 91.', 'The UPDATE changes the base table Student, not the view.', 'The view’s query runs again: Neha now has 95 and appears.'],
      answer: 'First Asha, Meena; then Asha, Meena, Neha.', verify: 'A view stores the query, not a copy of the rows ✓.' },
    { t: 'example', n: '9.5', level: 2, title: 'A view with GROUP BY',
      engine: { fn: 'sql', args: ['CREATE VIEW DeptStat AS SELECT dept, COUNT(*) AS n, AVG(marks) AS avg_m FROM Student GROUP BY dept;\nSELECT * FROM DeptStat WHERE n >= 2 ORDER BY avg_m DESC;', DB], expect: { text: ['ME, 2, 88', 'CS, 3, 82.3333', 'EE, 2, 62.5'] } },
      problem: 'Create DeptStat(dept, n, avg_m) and list departments with at least 2 students, best average first. Can you UPDATE DeptStat SET n = 5?',
      steps: ['The view gives (CS, 3, 82.33), (EE, 2, 62.5), (ME, 2, 88).', 'All have n ≥ 2; sorted by avg_m descending: ME, CS, EE.', 'n is a COUNT over many rows; there is no single base row to change.'],
      answer: 'ME 88, CS 82.33, EE 62.5. The view is not updatable because it uses GROUP BY.', verify: 'A view is updatable only when each of its rows comes from one base row ✓.' },
    { t: 'p', text: 'An **index** is an extra structure, usually a B+ tree (DB.5), that lets the DBMS find rows by a column’s value without reading the whole table, like the index at the back of a book. `CREATE INDEX idx_city ON Student(city);` and `DROP INDEX idx_city;` (syntax varies). A PRIMARY KEY or UNIQUE constraint creates an index automatically. An index never changes a query’s result, only its speed.' },
    { t: 'table', title: 'When an index helps and when it hurts', head: ['Helps', 'Costs'], rows: [['WHERE col = value, ranges, joins on col, ORDER BY col', 'extra disk space'], ['columns with many different values (roll, email)', 'every INSERT, UPDATE and DELETE must also update the index'], ['large tables read far more often than written', 'little gain on small tables or on columns with few values (gender)']] },
    { t: 'hinglish', text: 'UNION duplicates hatata hai, UNION ALL nahi. INTERSECT = dono mein, EXCEPT (Oracle mein MINUS) = pehle mein par doosre mein nahi; columns ki ginti same honi chahiye. View ek saved query hai, data nahi rakhta, isliye hamesha taaza. Index search tez karta hai par INSERT/UPDATE/DELETE dheema aur jagah zyada.' },
    { t: 'check', id: 's9c', q: { type: 'mcq', q: 'Which statement about a (non-materialised) view is true?', options: ['It stores a copy of the rows when created', 'It is always updatable', 'It runs its query on the base tables each time it is used', 'Dropping it drops the base tables'], answer: 2, explain: 'A view is a stored query, evaluated every time it is used.' } }
  ] },
  { id: 's10', title: '10. DCL and TCL: GRANT, REVOKE, COMMIT, ROLLBACK and SAVEPOINT', level: 2, blocks: [
    { t: 'p', text: '**DCL (data control language)** decides who may do what. A database has many users: the administrator (DBA), application programs, clerks, students reading results. Each object (table, view, procedure) has an **owner**, normally the user who created it, and the owner holds every privilege on it. Other users get privileges only when someone grants them.' },
    { t: 'code', lang: 'sql', title: 'GRANT and REVOKE', code: "GRANT SELECT, INSERT ON Student TO ravi;\nGRANT UPDATE (marks) ON Student TO clerk;          -- one column only\nGRANT SELECT ON CSView TO PUBLIC;                   -- every user\nGRANT SELECT ON Course TO asha WITH GRANT OPTION;   -- asha may pass it on\n\nREVOKE INSERT ON Student FROM ravi;\nREVOKE SELECT ON Course FROM asha CASCADE;          -- also from whoever asha granted" },
    { t: 'table', title: 'Privileges you will meet', head: ['Privilege', 'Allows'], rows: [['SELECT', 'reading rows (can be limited to columns through a view)'], ['INSERT, UPDATE, DELETE', 'changing rows (INSERT and UPDATE can be limited to listed columns)'], ['REFERENCES', 'creating a foreign key that refers to the table'], ['ALTER, INDEX, DROP', 'changing the structure (product-specific)'], ['EXECUTE', 'running a stored procedure or function'], ['ALL PRIVILEGES', 'all of the above on that object']] },
    { t: 'p', text: '**WITH GRANT OPTION** lets the receiver grant the same privilege to others. This creates a chain of grants, often drawn as an **authorization graph** with the DBA at the root. When a privilege is revoked with **CASCADE**, every grant that depended on it is revoked too, unless the user also received the privilege by another path. With **RESTRICT**, the REVOKE fails if dependent grants exist. A **role** is a named bundle of privileges (`CREATE ROLE teacher; GRANT SELECT, UPDATE ON Student TO teacher; GRANT teacher TO ravi;`), which makes it easy to give many users the same rights. Views combined with GRANT give row-level and column-level security: grant SELECT on CSView, not on Student, and the user sees only CS students.' },
    { t: 'example', n: '10.1', level: 2, title: 'Revoking along a grant chain',
      problem: 'The DBA grants SELECT on Course to Asha WITH GRANT OPTION. Asha grants it to Ravi WITH GRANT OPTION, and Ravi grants it to Neha. Separately the DBA also grants SELECT on Course directly to Neha. Now the DBA executes REVOKE SELECT ON Course FROM asha CASCADE. Who still has the privilege?',
      steps: ['Draw the graph: DBA → Asha → Ravi → Neha, and DBA → Neha.', 'Remove the edge DBA → Asha. Asha has no other source: she loses it.', 'Ravi’s only source was Asha: he loses it, and his edge to Neha disappears.', 'Neha still has the edge from the DBA, so she keeps it.'],
      answer: 'Only Neha (besides the DBA, who owns or administers the table).', verify: 'A user keeps a privilege exactly when some path from the DBA still reaches them ✓.' },
    { t: 'p', text: '**TCL (transaction control language)** groups statements into a **transaction**: a unit of work that must happen completely or not at all, such as moving money from one account to another. Transactions have the **ACID** properties: Atomicity (all or nothing), Consistency (constraints hold before and after), Isolation (concurrent transactions do not see each other’s half-done work) and Durability (after COMMIT the change survives a crash). DB.6 studies how the DBMS achieves them; here we use the commands.' },
    { t: 'table', title: 'TCL commands', head: ['Command', 'Effect'], rows: [['START TRANSACTION (or BEGIN)', 'starts a transaction; in MySQL it switches auto-commit off until it ends'], ['COMMIT', 'makes every change since the start permanent and ends the transaction'], ['ROLLBACK', 'undoes every change since the start and ends the transaction'], ['SAVEPOINT s', 'marks a point inside the transaction'], ['ROLLBACK TO s', 'undoes the changes made after s; the transaction stays open, s stays, and savepoints set after s are removed'], ['RELEASE SAVEPOINT s', 'forgets the savepoint without undoing anything']] },
    { t: 'callout', kind: 'info', text: '**Auto-commit.** MySQL, by default, commits every single statement as soon as it succeeds, so a ROLLBACK after it has nothing to undo. Oracle does not auto-commit DML; changes wait for COMMIT. In MySQL and Oracle, a **DDL** statement (CREATE, ALTER, DROP, TRUNCATE) causes an **implicit commit**: it commits the open transaction, and the DDL itself cannot be rolled back. (PostgreSQL is an exception: it can roll back most DDL.) This is why TRUNCATE cannot be rolled back in MySQL while DELETE can.' },
    { t: 'svg', title: 'A transaction with savepoints', svg: txnSvg, caption: 'ROLLBACK TO p undoes everything after savepoint p, but the transaction continues until COMMIT or ROLLBACK.' },
    { t: 'example', n: '10.2', level: 2, title: 'Tracing savepoints',
      engine: { fn: 'sql', args: ["CREATE TABLE A (x INT);\nINSERT INTO A VALUES (10);\nSTART TRANSACTION;\nINSERT INTO A VALUES (20);\nSAVEPOINT p;\nUPDATE A SET x = x * 2;\nSAVEPOINT q;\nDELETE FROM A WHERE x = 20;\nROLLBACK TO p;\nINSERT INTO A VALUES (30);\nCOMMIT;\nSELECT x FROM A;", ''], expect: { text: ['10', '20', '30'] } },
      problem: 'In MySQL, after CREATE TABLE A (x INT); INSERT INTO A VALUES (10); run: START TRANSACTION; INSERT 20; SAVEPOINT p; UPDATE A SET x = x * 2; SAVEPOINT q; DELETE FROM A WHERE x = 20; ROLLBACK TO p; INSERT 30; COMMIT. What does A hold?',
      steps: ['10 was committed by auto-commit before the transaction.', 'Inside: {10, 20} at savepoint p.', 'UPDATE doubles: {20, 40}. DELETE x = 20 removes the first: {40}.', 'ROLLBACK TO p returns to {10, 20}; savepoint q is gone.', 'INSERT 30: {10, 20, 30}. COMMIT makes it permanent.'],
      answer: '10, 20, 30.', verify: 'A ROLLBACK TO a savepoint does not end the transaction, so the later INSERT and COMMIT still count ✓.' },
    { t: 'example', n: '10.3', level: 3, title: 'A savepoint that no longer exists',
      engine: { fn: 'sql', args: ["CREATE TABLE A (x INT);\nSTART TRANSACTION;\nINSERT INTO A VALUES (1);\nINSERT INTO A VALUES (2);\nSAVEPOINT s1;\nINSERT INTO A VALUES (3);\nSAVEPOINT s2;\nINSERT INTO A VALUES (4);\nROLLBACK TO s1;\nINSERT INTO A VALUES (5);\nROLLBACK TO s2;\nCOMMIT;\nSELECT x FROM A;", ''], expect: { failed: [11], text: ['1', '2', '5'] } },
      problem: 'START; INSERT 1; INSERT 2; SAVEPOINT s1; INSERT 3; SAVEPOINT s2; INSERT 4; ROLLBACK TO s1; INSERT 5; ROLLBACK TO s2; COMMIT. What is committed?',
      steps: ['ROLLBACK TO s1 leaves {1, 2} and removes s2, which was set after s1.', 'INSERT 5: {1, 2, 5}.', 'ROLLBACK TO s2 is an error: there is no savepoint s2. The error does not end the transaction.', 'COMMIT: {1, 2, 5}.'],
      answer: '1, 2, 5 (and an error for ROLLBACK TO s2).', verify: 'Savepoints form a stack: going back to one removes all later ones ✓.' },
    { t: 'example', n: '10.4', level: 2, title: 'Money transfer: commit or roll back',
      engine: { fn: 'sql', args: ["CREATE TABLE Acc (id INT PRIMARY KEY, bal INT CHECK (bal >= 0));\nINSERT INTO Acc VALUES (1, 5000), (2, 1000);\nSTART TRANSACTION;\nUPDATE Acc SET bal = bal + 7000 WHERE id = 2;\nUPDATE Acc SET bal = bal - 7000 WHERE id = 1;\nROLLBACK;\nSELECT id, bal FROM Acc;", ''], expect: { failed: [5], text: ['1, 5000', '2, 1000'] } },
      problem: 'Acc(id, bal CHECK (bal >= 0)) has (1, 5000), (2, 1000). A program tries to move 7000 from account 1 to 2: it credits account 2 first, then debits account 1, and on any error issues ROLLBACK. What are the balances afterwards? What if the amount had been 3000 and the program issued COMMIT?',
      steps: ['Credit: account 2 becomes 8000 (inside the transaction).', 'Debit: 5000 − 7000 = −2000 breaks the CHECK, so that UPDATE fails and changes nothing.', 'ROLLBACK undoes the credit too: balances are back to 5000 and 1000. Without the transaction, account 2 would keep 8000 and money would be created.', 'With 3000: 2000 and 4000, made permanent by COMMIT.'],
      answer: '7000: (1, 5000), (2, 1000). 3000: (1, 2000), (2, 4000).', verify: 'The total 6000 is the same before and after in both cases: consistency ✓.' },
    { t: 'example', n: '10.5', level: 2, title: 'DDL inside a transaction',
      engine: { fn: 'sql', args: ["CREATE TABLE A (x INT);\nINSERT INTO A VALUES (1);\nSTART TRANSACTION;\nINSERT INTO A VALUES (2);\nTRUNCATE TABLE A;\nROLLBACK;\nSELECT COUNT(*) FROM A;", ''], expect: { text: ['0'] } },
      problem: 'In MySQL: A holds 1. START TRANSACTION; INSERT 2; TRUNCATE TABLE A; ROLLBACK. How many rows does A have?',
      steps: ['TRUNCATE is DDL: it first commits the open transaction (so INSERT 2 becomes permanent), then empties the table and commits again.', 'ROLLBACK finds nothing to undo.'],
      answer: '0 rows. With DELETE FROM A in place of TRUNCATE, the ROLLBACK would restore 1 row.', verify: 'This is the standard “DELETE can be rolled back, TRUNCATE cannot” question ✓.' },
    { t: 'hinglish', text: 'GRANT se permission do, REVOKE se wapas lo. WITH GRANT OPTION ho to wo user aage bhi de sakta hai, aur CASCADE revoke poori chain se hata deta hai. Transaction = sab ya kuch nahi. COMMIT pakka karta hai, ROLLBACK sab undo, ROLLBACK TO savepoint sirf us point ke baad ka undo karta hai aur transaction chalu rehta hai. MySQL mein har statement auto-commit hota hai, aur DDL (CREATE, DROP, TRUNCATE) khud commit kar deta hai.' },
    { t: 'check', id: 's10c', q: { type: 'mcq', q: 'Which statement cannot be undone by ROLLBACK in MySQL?', options: ['DELETE FROM T', 'UPDATE T SET x = 0', 'TRUNCATE TABLE T', 'INSERT INTO T VALUES (1)'], answer: 2, explain: 'TRUNCATE is DDL; it commits implicitly.' } }
  ] },
  { id: 's11', title: '11. Stored procedures, functions, triggers and cursors', level: 3, blocks: [
    { t: 'p', text: 'Plain SQL works on whole sets of rows and has no variables, IF or loops. Products add a **procedural extension** that does: **PL/SQL** in Oracle, **T-SQL** in SQL Server, **PL/pgSQL** in PostgreSQL, and MySQL’s stored-program language. With it you can store code inside the database itself, as procedures, functions and triggers. The syntax below is MySQL’s; Oracle’s PL/SQL has the same ideas with slightly different words (for example `IS ... BEGIN ... END;` and `:NEW.col`).' },
    { t: 'p', text: 'A **stored procedure** is a named block of SQL statements stored in the database and run with `CALL name(arguments)`. Parameters are **IN** (input, the default), **OUT** (returns a value to the caller) or **INOUT** (both). Benefits: the code is compiled and stored once and reused by every application; one call replaces many round trips over the network; users can be given EXECUTE on the procedure without any privilege on the tables (security); and business rules live in one place.' },
    { t: 'code', lang: 'sql', title: 'A procedure with IN and OUT parameters (MySQL)', code: "DELIMITER //\nCREATE PROCEDURE raise_pay(IN p_did INT, IN pct INT, OUT n INT)\nBEGIN\n  UPDATE Staff SET salary = salary + salary * pct / 100\n  WHERE did = p_did;\n  SET n = ROW_COUNT();          -- rows changed\nEND //\nDELIMITER ;\n\nCALL raise_pay(20, 10, @changed);\nSELECT @changed;" },
    { t: 'p', text: 'DELIMITER changes the statement terminator for the MySQL client, so that the semicolons inside the body do not end the CREATE statement early. A **stored function** is like a procedure but **returns one value** with RETURN and is used inside expressions, for example in a SELECT list. A function has only IN parameters and (in most products) must not change the database. The difference is a favourite question: a procedure is called on its own with CALL and may return zero or more values through OUT parameters; a function returns exactly one value and is used in SQL statements.' },
    { t: 'code', lang: 'sql', title: 'A stored function', code: "DELIMITER //\nCREATE FUNCTION division(m INT) RETURNS VARCHAR(12) DETERMINISTIC\nBEGIN\n  IF m IS NULL THEN RETURN 'Absent';\n  ELSEIF m >= 85 THEN RETURN 'Distinction';\n  ELSEIF m >= 60 THEN RETURN 'First';\n  ELSE RETURN 'Second';\n  END IF;\nEND //\nDELIMITER ;\n\nSELECT name, division(marks) FROM Student;" },
    { t: 'example', n: '11.1', level: 2, title: 'What CALL raise_pay(20, 10, @n) does',
      engine: { fn: 'sql', args: [MK + "INSERT INTO Staff VALUES (1, 'Amit', 25000, 10, 'Gaya'), (2, 'Bela', 32000, 20, 'Patna'), (3, 'Chetan', 19000, 20, 'Arrah');\nUPDATE Staff SET salary = salary + salary * 10 / 100 WHERE did = 20;\nSELECT sid, salary FROM Staff;", ''], expect: { text: ['1, 25000', '2, 35200', '3, 20900'] } },
      problem: 'Staff has (1, Amit, 25000, did 10), (2, Bela, 32000, did 20), (3, Chetan, 19000, did 20). Trace CALL raise_pay(20, 10, @n).',
      steps: ['Inside the procedure p_did = 20 and pct = 10, so it runs UPDATE Staff SET salary = salary + salary × 10 / 100 WHERE did = 20.', 'Bela: 32000 + 3200 = 35200. Chetan: 19000 + 1900 = 20900. Amit is in did 10 and is unchanged.', 'ROW_COUNT() = 2, so the OUT parameter @n = 2.'],
      answer: 'Salaries 25000, 35200, 20900, and @n = 2.', verify: 'The engine runs the procedure’s UPDATE body directly and gets the same salaries ✓.' },
    { t: 'example', n: '11.2', level: 2, title: 'Using the function in a query',
      engine: { fn: 'sql', args: ["SELECT name, CASE WHEN marks IS NULL THEN 'Absent' WHEN marks >= 85 THEN 'Distinction' WHEN marks >= 60 THEN 'First' ELSE 'Second' END FROM Student", DB], expect: { text: ['Asha, First', 'Ravi, First', 'Meena, Distinction', 'Kunal, Absent', 'Neha, First', 'Imran, Second', 'Pooja, Distinction'] } },
      problem: 'What does SELECT name, division(marks) FROM Student return?',
      steps: ['The function is called once per row with that row’s marks.', 'Kunal: NULL → Absent (the IS NULL test must come first, because NULL >= 85 is UNKNOWN, not FALSE).', 'Meena 91 and Pooja 88 → Distinction; Asha 82, Ravi 67, Neha 74 → First; Imran 58 → Second.'],
      answer: 'Asha First, Ravi First, Meena Distinction, Kunal Absent, Neha First, Imran Second, Pooja Distinction.', verify: 'The same CASE expression written inline (Example 4.5) gives identical labels ✓.' },
    { t: 'p', text: 'A **trigger** is code that the DBMS runs **automatically** when an event happens on a table. It follows the **ECA** model: **Event** (INSERT, UPDATE or DELETE on a table), **Condition** (optional WHEN test) and **Action** (the statements to run). You never call a trigger; the event fires it. Triggers are used for audit logs, derived values (keeping a total up to date), complex rules that CHECK cannot express, and enforcing rules across tables.' },
    { t: 'table', title: 'Kinds of trigger', head: ['Choice', 'Options', 'Meaning'], rows: [['timing', 'BEFORE / AFTER (INSTEAD OF on views in Oracle and SQL Server)', 'BEFORE can still change or reject the new row; AFTER sees the finished change'], ['event', 'INSERT / UPDATE / DELETE', 'the statement that fires it'], ['granularity', 'FOR EACH ROW (row-level) / statement-level', 'row-level runs once per affected row; statement-level once per statement, even if 0 rows change (MySQL has only row-level)'], ['row values', 'NEW.col, OLD.col (Oracle :NEW, :OLD)', 'INSERT has only NEW, DELETE only OLD, UPDATE both']] },
    { t: 'code', lang: 'sql', title: 'Two triggers (MySQL)', code: "-- 1. BEFORE INSERT: raise low salaries to the minimum\nCREATE TRIGGER min_pay BEFORE INSERT ON Staff\nFOR EACH ROW\n  SET NEW.salary = GREATEST(NEW.salary, 10000);\n\n-- 2. AFTER UPDATE: keep an audit trail of salary changes\nCREATE TRIGGER pay_log AFTER UPDATE ON Staff\nFOR EACH ROW\n  INSERT INTO PayLog(sid, old_sal, new_sal)\n  VALUES (OLD.sid, OLD.salary, NEW.salary);" },
    { t: 'example', n: '11.3', level: 3, title: 'Counting trigger firings',
      problem: 'Staff has 3 rows (sid 1, 2, 3), two of them in did 20, and the row-level trigger pay_log above. PayLog is empty. Run: UPDATE Staff SET salary = salary + 1000 WHERE did = 20; then UPDATE Staff SET salary = salary + 1000 WHERE did = 99; How many rows does PayLog have? What would a statement-level AFTER UPDATE trigger have done?',
      steps: ['First UPDATE changes 2 rows: the row-level trigger fires twice, adding 2 log rows with each row’s OLD and NEW salary.', 'Second UPDATE matches no row: a row-level trigger fires 0 times.', 'A statement-level trigger fires once per UPDATE statement, whatever the row count: 2 times in total.'],
      answer: 'PayLog has 2 rows. A statement-level trigger would have fired 2 times (once per statement).', verify: 'Row-level count = rows affected; statement-level count = statements executed ✓.' },
    { t: 'example', n: '11.4', level: 2, title: 'NEW and OLD',
      problem: 'With the BEFORE INSERT trigger min_pay, what is stored by INSERT INTO Staff (sid, sname, salary) VALUES (8, \'Hari\', 9000)? Can an AFTER INSERT trigger do the same job? Which of NEW and OLD exist in a DELETE trigger?',
      steps: ['BEFORE INSERT runs before the row is written: NEW.salary = GREATEST(9000, 10000) = 10000, so the stored salary is 10000 (and the CHECK salary >= 10000 is then satisfied).', 'In an AFTER trigger the row is already written; NEW cannot be changed there (MySQL reports an error).', 'DELETE has only OLD, because there is no new row.'],
      answer: '10000; no, it must be BEFORE; only OLD.', verify: 'Changing the incoming row is the classic use of BEFORE triggers ✓.' },
    { t: 'p', text: 'A **cursor** lets procedural code process a query result **one row at a time**, which plain SQL cannot. Steps: **DECLARE** the cursor for a SELECT, **OPEN** it (the query runs), **FETCH** rows into variables in a loop until no row is left (a NOT FOUND handler sets a flag), then **CLOSE** it. Oracle also has **implicit cursors** for single statements, with attributes such as SQL%ROWCOUNT, SQL%FOUND and SQL%NOTFOUND, and explicit cursors with cur%ISOPEN. Use cursors only when the logic really is row by row; a single set-based UPDATE is far faster than a cursor loop doing the same work.' },
    { t: 'code', lang: 'sql', title: 'A cursor loop (MySQL)', code: "CREATE PROCEDURE total_cs(OUT t INT)\nBEGIN\n  DECLARE done INT DEFAULT 0;\n  DECLARE m INT;\n  DECLARE c CURSOR FOR SELECT marks FROM Student WHERE dept = 'CS';\n  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;\n  SET t = 0;\n  OPEN c;\n  read_loop: LOOP\n    FETCH c INTO m;\n    IF done THEN LEAVE read_loop; END IF;\n    SET t = t + m;\n  END LOOP;\n  CLOSE c;\nEND" },
    { t: 'example', n: '11.5', level: 2, title: 'Tracing the cursor',
      engine: { fn: 'sql', args: ["SELECT SUM(marks) FROM Student WHERE dept = 'CS'", DB], expect: { text: ['247'] } },
      problem: 'Trace CALL total_cs(@t) on the running Student table. How many FETCH statements run?',
      steps: ['The cursor’s query returns the CS marks 82, 91, 74.', 'Fetches 1 to 3 add them: t = 82, 173, 247.', 'Fetch 4 finds no row: the handler sets done = 1 and the loop leaves.'],
      answer: '@t = 247, after 4 FETCH statements.', verify: 'SELECT SUM(marks) … WHERE dept = ‘CS’ gives 247 in one set-based statement ✓.' },
    { t: 'hinglish', text: 'Procedure = database mein save kiya hua code, CALL se chalta hai, IN/OUT/INOUT parameters. Function ek hi value RETURN karta hai aur SELECT ke andar use hota hai. Trigger khud chalta hai jab INSERT/UPDATE/DELETE hota hai: BEFORE ya AFTER, row-level har row par, statement-level ek baar. INSERT mein NEW, DELETE mein OLD, UPDATE mein dono. Cursor result ko ek-ek row karke padhta hai: DECLARE, OPEN, FETCH, CLOSE.' },
    { t: 'check', id: 's11c', q: { type: 'mcq', q: 'A row-level AFTER DELETE trigger on T, and DELETE FROM T WHERE … removes 5 rows. How many times does the trigger run?', options: ['0', '1', '5', 'depends on COMMIT'], answer: 2, explain: 'A row-level trigger fires once for each affected row.' } }
  ] },
  { id: 's12', title: '12. SQL and relational algebra, and a method for writing any query', level: 2, blocks: [
    { t: 'p', text: 'Every SELECT can be translated into relational algebra (DB.3), and the DBMS does exactly that before optimising the query (DB.7). Knowing the mapping helps with the many questions that give a query in one language and ask for the other.' },
    { t: 'table', title: 'SQL and relational algebra', head: ['Relational algebra', 'SQL'], rows: [
      ['σ_{condition}(R)', 'SELECT * FROM R WHERE condition'],
      ['π_{a,b}(R)', 'SELECT DISTINCT a, b FROM R (plain SELECT keeps duplicates)'],
      ['R × S', 'SELECT * FROM R CROSS JOIN S (or FROM R, S)'],
      ['R ⋈_{θ} S', 'SELECT * FROM R JOIN S ON θ'],
      ['R ⋈ S (natural)', 'SELECT * FROM R NATURAL JOIN S'],
      ['R ⟕ S, R ⟖ S, R ⟗ S', 'LEFT, RIGHT, FULL OUTER JOIN'],
      ['R ∪ S, R ∩ S, R − S', 'UNION, INTERSECT, EXCEPT (MINUS)'],
      ['ρ_{T}(R)', 'R AS T (table alias); column renaming: expr AS name'],
      ['γ_{dept; COUNT(*)}(R) (grouping)', 'SELECT dept, COUNT(*) FROM R GROUP BY dept'],
      ['R ÷ S', 'double NOT EXISTS (Example 8.7) or GROUP BY … HAVING COUNT = …']] },
    { t: 'formula', name: 'The basic SELECT as algebra', html: 'SELECT DISTINCT A<sub>1</sub>, …, A<sub>n</sub> FROM R<sub>1</sub>, …, R<sub>m</sub> WHERE P<br>= π<sub>A<sub>1</sub>, …, A<sub>n</sub></sub>( σ<sub>P</sub>( R<sub>1</sub> × … × R<sub>m</sub> ) )', vars: [['×', 'the FROM list is a Cartesian product'], ['σ', 'WHERE is a selection'], ['π', 'the SELECT list is a projection (with DISTINCT)']] },
    { t: 'p', text: 'Two differences matter. First, relational algebra works on **sets** (no duplicates), while SQL works on **multisets** (bags): SELECT keeps duplicate rows unless you write DISTINCT, and UNION ALL keeps them too. Second, SQL has NULL and three-valued logic, which classical algebra does not. ORDER BY has no algebra equivalent at all, since a relation has no row order.' },
    { t: 'example', n: '12.1', level: 2, title: 'Algebra to SQL',
      engine: { fn: 'sql', args: ["SELECT DISTINCT s.name FROM Student s JOIN Enrol e ON s.roll = e.roll JOIN Course c ON e.cid = c.cid WHERE c.credits = 4 AND s.city = 'Patna'", DB], expect: { text: ['Asha', 'Meena', 'Imran'] } },
      problem: 'Write in SQL and evaluate: π_{name}(σ_{credits = 4 ∧ city = ‘Patna’}(Student ⋈ Enrol ⋈ Course)).',
      steps: ['Careful: Student ⋈ Course would also join on dept, which is not intended. Write the joins explicitly with ON: s.roll = e.roll and e.cid = c.cid.', 'WHERE c.credits = 4 AND s.city = ‘Patna’.', 'π removes duplicates, so write SELECT DISTINCT s.name.', 'Patna students: Asha (C1, C2: both 4 credits), Meena (C1, C2 are 4 credits), Imran (E1, 4 credits).'],
      answer: 'Asha, Meena, Imran.', verify: 'Without DISTINCT, Asha and Meena would appear twice each (two 4-credit courses each) ✓.' },
    { t: 'example', n: '12.2', level: 2, title: 'SQL to algebra',
      problem: 'Write in relational algebra: SELECT name FROM Student WHERE roll NOT IN (SELECT roll FROM Enrol).',
      steps: ['The rolls with no enrolment: π_{roll}(Student) − π_{roll}(Enrol).', 'Join back to get names: π_{name}( Student ⋈ (π_{roll}(Student) − π_{roll}(Enrol)) ).'],
      answer: 'π_{name}( Student ⋈ ( π_{roll}(Student) − π_{roll}(Enrol) ) ), which gives Kunal.', verify: 'NOT IN is set difference; it is safe here because Enrol.roll has no NULLs ✓.' },
    { t: 'p', text: 'Now a **method for writing any query**, the skill that “choose the correct query” questions test. Work in the database’s own order, not the order the words appear in the question.' },
    { t: 'steps', title: 'Six steps from English to SQL', items: ['**Output:** what columns does the answer show, and one row per what? (per student, per department, per pair…)', '**Tables:** which tables hold those columns and the conditions? Write FROM with the joins along the foreign keys (a many-to-many needs the bridge table).', '**Row conditions:** conditions on single rows go in WHERE. Watch for NULL: use IS NULL, not = NULL.', '**Groups:** “per”, “each”, “for every” or an aggregate in the output means GROUP BY on the “per” column(s); conditions on aggregates go in HAVING.', '**Comparisons with a computed value** (above average, highest, more than all) need a subquery; “in every” needs division; “not in any” needs NOT EXISTS or a LEFT JOIN … IS NULL.', '**Finish:** DISTINCT if a row can repeat because of a join; ORDER BY and LIMIT if asked; then test the query on two or three rows by hand.'] },
    { t: 'example', n: '12.3', level: 3, title: 'Topper of each department',
      engine: { fn: 'sql', args: ['SELECT s.name, s.dept, s.marks FROM Student s WHERE s.marks = (SELECT MAX(t.marks) FROM Student t WHERE t.dept = s.dept)', DB], expect: { text: ['Ravi, EE, 67', 'Meena, CS, 91', 'Pooja, ME, 88'] } },
      problem: 'Show the name, department and marks of the highest scorer in each department.',
      steps: ['Output: name, dept, marks, one row per department topper.', 'The tempting SELECT name, dept, MAX(marks) FROM Student GROUP BY dept is invalid: name is neither grouped nor aggregated.', 'Compare each student with the maximum of their own department: a correlated subquery.', 'CS max 91 → Meena; EE max 67 → Ravi; ME max 88 → Pooja (MAX ignores Kunal’s NULL).'],
      answer: 'Ravi (EE, 67), Meena (CS, 91), Pooja (ME, 88).', verify: 'If two students tied for a department’s top marks, both would be listed, which is usually what is wanted ✓.' },
    { t: 'example', n: '12.4', level: 2, title: 'Cities with at least two students',
      engine: { fn: 'sql', args: ['SELECT city, COUNT(*) FROM Student GROUP BY city HAVING COUNT(*) >= 2 ORDER BY COUNT(*) DESC', DB], expect: { text: ['Patna, 3', 'Gaya, 2'] } },
      problem: 'List each city that has at least two students, with its count, largest first.',
      steps: ['Output: city and a count, one row per city → GROUP BY city.', 'Condition on the count → HAVING COUNT(*) >= 2 (not WHERE).', 'Patna 3, Gaya 2, Bhagalpur 1, Muzaffarpur 1.', 'Sort by the count descending.'],
      answer: 'Patna 3, Gaya 2.', verify: 'The four city counts add to 7 students ✓.' },
    { t: 'example', n: '12.5', level: 2, title: 'A grade distribution with NULL',
      engine: { fn: 'sql', args: ['SELECT grade, COUNT(*) FROM Enrol GROUP BY grade ORDER BY grade', DB], expect: { text: ['NULL, 1', 'A, 4', 'B, 3', 'C, 1'] } },
      problem: 'Count enrolments by grade, including the ungraded one, in grade order.',
      steps: ['GROUP BY grade puts all NULL grades into one group (unlike WHERE, grouping treats NULLs as equal).', 'COUNT(*) counts rows, so the NULL group counts 1; COUNT(grade) would give it 0.', 'In MySQL, ORDER BY puts NULL first in ascending order.'],
      answer: 'NULL 1, A 4, B 3, C 1.', verify: '1 + 4 + 3 + 1 = 9 enrolments ✓.' },
    { t: 'table', title: 'The commonest SQL errors', head: ['Wrong', 'Right', 'Why'], rows: [
      ['WHERE marks = NULL', 'WHERE marks IS NULL', 'any comparison with NULL is UNKNOWN'],
      ['WHERE AVG(marks) > 70', 'HAVING AVG(marks) > 70', 'aggregates do not exist yet when WHERE runs'],
      ['SELECT name, MAX(marks) … GROUP BY dept', 'a correlated subquery (Example 12.3)', 'name is not grouped'],
      ['NOT IN (subquery that can return NULL)', 'NOT EXISTS', 'NOT IN with a NULL in the list is never TRUE'],
      ['COUNT(*) after a LEFT JOIN to count matches', 'COUNT(child column)', 'COUNT(*) counts the padded row'],
      ['WHERE name LIKE "A%" in a portable answer', "WHERE name LIKE 'A%'", 'standard SQL strings use single quotes'],
      ['SELECT * FROM A NATURAL JOIN B without checking columns', 'JOIN … ON or USING', 'natural join uses every same-named column']] },
    { t: 'lab', lab: 'sql', name: 'SQL lab', text: 'Type any SQL script, one statement per semicolon, on the Student–Course–Enrol or Emp database, or on tables you create yourself. The lab runs every statement in order and shows each result table, every constraint error, and what COMMIT, ROLLBACK and SAVEPOINT did. Try the examples of this chapter, then change them and predict the result before you run.' },
    { t: 'hinglish', text: 'Har SELECT ko algebra mein likh sakte hain: FROM = ×, WHERE = σ, SELECT DISTINCT = π. Farq yeh hai ki SQL duplicates rakhta hai (bag) aur NULL wala 3-valued logic hai. Query likhne ka tareeka: pehle output aur "har kisi ke liye" socho, phir tables aur joins, phir WHERE, phir GROUP BY/HAVING, phir subquery, aakhir mein DISTINCT aur ORDER BY, aur do-teen rows par haath se test karo.' },
    { t: 'check', id: 's12c', q: { type: 'mcq', q: 'π_{dept}(Student) corresponds exactly to:', options: ['SELECT dept FROM Student', 'SELECT DISTINCT dept FROM Student', 'SELECT dept FROM Student GROUP BY dept ORDER BY dept', 'SELECT COUNT(dept) FROM Student'], answer: 1, explain: 'Projection returns a set, so duplicates must be removed with DISTINCT.', engine: { fn: 'sql', args: ['SELECT DISTINCT dept FROM Student', DB], expect: { count: 3 } } } }
  ] }
],
  exam: {
    prelims: ['DDL, DML, DQL, DCL and TCL commands; DELETE vs TRUNCATE vs DROP', 'Constraints: NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY with ON DELETE / ON UPDATE actions, CHECK, DEFAULT', 'Output and number of rows of SELECT queries with WHERE, DISTINCT, ORDER BY, LIMIT', 'NULL and three-valued logic; IS NULL; COUNT(*) vs COUNT(column); aggregates ignore NULL', 'GROUP BY and HAVING; WHERE vs HAVING; logical order of evaluation', 'Inner, outer, natural, cross and self joins and their row counts', 'Subqueries: IN, ANY, ALL, EXISTS, correlated; N-th highest salary; NOT IN with NULL', 'UNION, UNION ALL, INTERSECT, EXCEPT / MINUS; union compatibility', 'Views (virtual tables, updatability), indexes', 'GRANT / REVOKE, WITH GRANT OPTION; COMMIT, ROLLBACK, SAVEPOINT, auto-commit', 'Stored procedures vs functions, triggers (BEFORE / AFTER, row / statement, NEW / OLD), cursors', 'SQL ↔ relational algebra'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on SQL is available in this project’s verified sources, so none is shown as a PYQ. SQL and the DBMS topics around it are listed under DBMS in the STET and TRE Computer Science syllabi (as reported; see the Official syllabus register). The practice questions below are AI-generated and checked by the app’s SQL engine.'
  },
  summary: {
    points: ['SQL has five parts: DDL (CREATE, ALTER, DROP, TRUNCATE, RENAME), DML (INSERT, UPDATE, DELETE), DQL (SELECT), DCL (GRANT, REVOKE) and TCL (COMMIT, ROLLBACK, SAVEPOINT).', 'Constraints: NOT NULL, UNIQUE, PRIMARY KEY (= UNIQUE + NOT NULL, one per table), FOREIGN KEY (value must exist in the parent or be NULL), CHECK (rejects only FALSE), DEFAULT.', 'A foreign key’s default action is RESTRICT / NO ACTION: deleting a referenced parent fails. CASCADE deletes or updates the children; SET NULL sets their foreign key to NULL.', 'DELETE removes chosen rows and can be rolled back; TRUNCATE removes all rows, keeps the table and (being DDL) commits; DROP removes the table itself.', 'A SELECT is evaluated FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT. So WHERE cannot use aggregates or SELECT aliases; ORDER BY can.', 'Any comparison with NULL is UNKNOWN; WHERE keeps only TRUE rows. Test with IS NULL / IS NOT NULL.', 'Aggregates ignore NULL; COUNT(*) counts rows; on an empty set COUNT gives 0 and SUM, AVG, MAX, MIN give NULL.', 'With GROUP BY, every selected column must be grouped or aggregated. HAVING filters groups; WHERE filters rows before grouping.', 'Inner join keeps matching pairs; LEFT, RIGHT and FULL outer joins also keep unmatched rows, padded with NULL; CROSS JOIN gives |A| × |B| rows; NATURAL JOIN uses every same-named column.', 'Subqueries: scalar, IN, ANY, ALL, EXISTS, in FROM; a correlated subquery uses the outer row. NOT IN with a NULL in the list is never TRUE; NOT EXISTS is safe.', 'Second highest: MAX(x) WHERE x < (SELECT MAX(x)); N-th highest: DISTINCT … ORDER BY x DESC LIMIT 1 OFFSET N−1.', 'UNION removes duplicates, UNION ALL keeps them; INTERSECT and EXCEPT (MINUS) need union-compatible queries.', 'A view is a stored query (virtual table); it is updatable only if each row comes from one base row. An index speeds lookups and slows writes.', 'GRANT … WITH GRANT OPTION lets the receiver pass the privilege on; REVOKE … CASCADE removes the dependent grants.', 'A transaction is all-or-nothing (ACID). ROLLBACK TO a savepoint keeps the transaction open. MySQL auto-commits each statement and DDL commits implicitly.', 'Procedures are CALLed and use IN / OUT / INOUT parameters; functions RETURN one value and are used in queries; triggers fire automatically on INSERT / UPDATE / DELETE; cursors process rows one at a time.'],
    dates: [['1970', 'E. F. Codd proposes the relational model'], ['1974', 'Chamberlin and Boyce describe SEQUEL at IBM, later renamed SQL'], ['1986', 'ANSI publishes the first SQL standard (SQL-86), adopted by ISO in 1987'], ['1992', 'SQL-92 standard: explicit JOIN syntax, outer joins'], ['1999', 'SQL:1999 standard adds triggers and recursive queries']],
    terms: [['DDL / DML / DCL / TCL', 'definition, manipulation, control and transaction-control commands'], ['constraint', 'rule the DBMS enforces on every change'], ['referential action', 'what happens to children when a parent key is deleted or updated'], ['three-valued logic', 'TRUE, FALSE, UNKNOWN; UNKNOWN comes from NULL'], ['aggregate', 'function computing one value from many rows: COUNT, SUM, AVG, MAX, MIN'], ['outer join', 'join that also keeps unmatched rows, padded with NULL'], ['self join', 'a table joined with itself through two aliases'], ['correlated subquery', 'subquery that uses a column of the outer query'], ['union compatible', 'same number of columns with compatible types'], ['view', 'named stored query; a virtual table'], ['index', 'structure for fast lookup by a column, usually a B+ tree'], ['savepoint', 'marked point inside a transaction for partial rollback'], ['trigger', 'code run automatically on an event (ECA)'], ['cursor', 'pointer for reading a result one row at a time'], ['stored procedure', 'named SQL program stored in the database, run with CALL']],
    memory: ['Written: SELECT FROM WHERE GROUP HAVING ORDER. Run: FROM WHERE GROUP HAVING SELECT ORDER.', 'NULL = NULL is UNKNOWN: always IS NULL.', 'COUNT(*) counts rows, COUNT(col) skips NULL.', 'WHERE for rows, HAVING for groups.', 'NOT IN + NULL = nothing; use NOT EXISTS.', 'DELETE undoable, TRUNCATE not, DROP gone.', 'INSERT has NEW, DELETE has OLD, UPDATE has both.']
  },
  formulaSheet: [
    ['Logical order of SELECT', 'FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT'],
    ['Cross join size', '|A × B| = |A| × |B|'],
    ['Outer join sizes', 'LEFT = inner + unmatched left; RIGHT = inner + unmatched right; FULL = inner + both unmatched'],
    ['Equi join on non-key x', 'Σ over values v of (rows of A with v) × (rows of B with v)'],
    ['Aggregates and NULL', 'COUNT(*) counts rows; COUNT, SUM, AVG, MAX, MIN skip NULL; AVG = SUM ÷ COUNT(col)'],
    ['Empty input', 'COUNT = 0; SUM, AVG, MAX, MIN = NULL'],
    ['AND / OR with UNKNOWN', 'F AND U = F; T AND U = U; T OR U = T; F OR U = U; NOT U = U'],
    ['ANY / ALL', 'x > ALL(S) ⇔ x > MAX(S) (if no NULL); x > ANY(S) ⇔ x > MIN(S); = ANY ⇔ IN; <> ALL ⇔ NOT IN; ALL over empty S is TRUE'],
    ['Second highest', 'SELECT MAX(x) FROM T WHERE x < (SELECT MAX(x) FROM T)'],
    ['N-th highest (distinct)', 'SELECT DISTINCT x FROM T ORDER BY x DESC LIMIT 1 OFFSET N−1'],
    ['Set sizes (distinct)', '|A ∪ B| = |A| + |B| − |A ∩ B|; UNION ALL size = |A| + |B| with duplicates'],
    ['SELECT as algebra', 'SELECT DISTINCT L FROM R₁, …, Rₘ WHERE P = π_L(σ_P(R₁ × … × Rₘ))']
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which of these is a DDL command?', options: ['INSERT', 'ALTER', 'GRANT', 'COMMIT'], answer: 1, explain: 'ALTER changes a table’s structure (DDL). INSERT is DML, GRANT is DCL and COMMIT is TCL.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'Which command removes all rows but keeps the table, takes no WHERE clause and cannot be rolled back in MySQL?', options: ['DELETE', 'DROP', 'TRUNCATE', 'REVOKE'], answer: 2, explain: 'TRUNCATE is DDL: it empties the table and commits implicitly. DELETE can be rolled back; DROP removes the table itself.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'On the running Student table (Kunal’s marks are NULL), what does SELECT COUNT(marks) FROM Student return?', options: ['7', '6', '5', 'NULL'], answer: 1, explain: 'COUNT(column) skips NULL: 7 rows − 1 NULL = 6.', engine: { fn: 'sql', args: ['SELECT COUNT(marks) FROM Student', DB], expect: { text: ['6'] } }, label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'SELECT COUNT(DISTINCT city) FROM Student returns:', options: ['3', '4', '5', '7'], answer: 1, explain: 'The cities are Patna, Gaya, Muzaffarpur and Bhagalpur.', engine: { fn: 'sql', args: ['SELECT COUNT(DISTINCT city) FROM Student', DB], expect: { text: ['4'] } }, label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'M', q: 'SELECT AVG(marks) FROM Student returns (to 2 decimals):', options: ['65.71', '76.67', '460.00', 'NULL'], answer: 1, explain: 'AVG ignores the NULL: 460 ÷ 6 = 76.67. Dividing by 7 (65.71) is the common mistake.', engine: { fn: 'sql', args: ['SELECT AVG(marks) FROM Student', DB], expect: { text: ['76.6667'] } }, label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'M', q: 'How many rows does SELECT * FROM Student WHERE marks <> 82 return?', options: ['4', '5', '6', '7'], answer: 1, explain: 'Asha (82) fails and Kunal’s NULL <> 82 is UNKNOWN, so 7 − 2 = 5 rows.', engine: { fn: 'sql', args: ['SELECT * FROM Student WHERE marks <> 82', DB], expect: { count: 5 } }, label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: "How many rows does SELECT name FROM Student WHERE city = 'Patna' OR marks > 80 return?", options: ['3', '4', '5', '6'], answer: 1, explain: 'Patna: Asha, Meena, Imran; marks > 80 adds Pooja (88, Gaya). Asha and Meena are counted once.', engine: { fn: 'sql', args: ["SELECT name FROM Student WHERE city = 'Patna' OR marks > 80", DB], expect: { count: 4 } }, label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: "SELECT name FROM Student WHERE name LIKE '_e%' returns:", options: ['Meena, Neha', 'Neha only', 'Meena, Neha, Pooja', 'no rows'], answer: 0, explain: '_ is exactly one character, so the second letter must be e: Meena and Neha.', engine: { fn: 'sql', args: ["SELECT name FROM Student WHERE name LIKE '_e%'", DB], expect: { text: ['Meena', 'Neha'] } }, label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: 'How many students have marks BETWEEN 67 AND 82?', options: ['1', '2', '3', '4'], answer: 2, explain: 'BETWEEN includes both ends: Asha 82, Ravi 67 and Neha 74.', engine: { fn: 'sql', args: ['SELECT name FROM Student WHERE marks BETWEEN 67 AND 82', DB], expect: { count: 3 } }, label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'SELECT dept FROM Student GROUP BY dept HAVING COUNT(*) > 2 returns:', options: ['CS', 'CS, EE, ME', 'EE, ME', 'no rows'], answer: 0, explain: 'Only CS has 3 students; EE and ME have 2 each.', engine: { fn: 'sql', args: ['SELECT dept FROM Student GROUP BY dept HAVING COUNT(*) > 2', DB], expect: { text: ['CS'] } }, label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'H', q: 'Which query is invalid in standard SQL?', options: ['SELECT dept, COUNT(*) FROM Student GROUP BY dept', 'SELECT name, dept FROM Student GROUP BY dept', 'SELECT dept FROM Student GROUP BY dept HAVING AVG(marks) > 70', 'SELECT COUNT(*) FROM Student WHERE marks > 70'], answer: 1, explain: 'name is neither in GROUP BY nor inside an aggregate, so one group would need several names.', engine: { fn: 'sql', args: ['SELECT name, dept FROM Student GROUP BY dept', DB], expect: { failed: [1] } }, label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'E', q: 'SELECT * FROM Student, Course (Student 7 rows, Course 6 rows) returns how many rows?', options: ['13', '42', '7', '6'], answer: 1, explain: 'No condition gives the Cartesian product: 7 × 6 = 42.', engine: { fn: 'sql', args: ['SELECT COUNT(*) FROM Student, Course', DB], expect: { text: ['42'] } }, label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'M', q: 'Student NATURAL JOIN Enrol returns how many rows?', options: ['7', '9', '10', '63'], answer: 1, explain: 'The only common column is roll, and every enrolment matches one student: 9 rows.', engine: { fn: 'sql', args: ['SELECT COUNT(*) FROM Student NATURAL JOIN Enrol', DB], expect: { text: ['9'] } }, label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'H', q: 'Student NATURAL JOIN Course returns how many rows?', options: ['0', '9', '13', '42'], answer: 2, explain: 'They share dept, so each student is paired with every course of their department: 3×3 + 2×1 + 2×1 = 13.', engine: { fn: 'sql', args: ['SELECT COUNT(*) FROM Student NATURAL JOIN Course', DB], expect: { text: ['13'] } }, label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'Course c LEFT JOIN Enrol e ON c.cid = e.cid returns how many rows?', options: ['6', '9', '10', '54'], answer: 2, explain: '9 enrolments match their course, and Ethics (X1) has none, so it is kept once with NULLs: 10.', engine: { fn: 'sql', args: ['SELECT COUNT(*) FROM Course c LEFT JOIN Enrol e ON c.cid = e.cid', DB], expect: { text: ['10'] } }, label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'H', q: "How many rows: SELECT * FROM Student s LEFT JOIN Enrol e ON s.roll = e.roll AND e.grade = 'A'?", options: ['4', '7', '8', '10'], answer: 2, explain: 'The grade test is part of ON. Asha 1 A-row, Meena 2, Pooja 1; the other 4 students have no A and are kept once each with NULLs: 1 + 2 + 1 + 4 = 8. In WHERE, the same test would leave only 4 rows.', engine: { fn: 'sql', args: ["SELECT COUNT(*) FROM Student s LEFT JOIN Enrol e ON s.roll = e.roll AND e.grade = 'A'", DB], expect: { text: ['8'] } }, label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'On the Emp table, SELECT MAX(salary) FROM Emp WHERE salary < (SELECT MAX(salary) FROM Emp) returns:', options: ['90000', '60000', '55000', '42000'], answer: 1, explain: 'The highest is 90000; the largest salary below it is 60000.', engine: { fn: 'sql', args: ['SELECT MAX(salary) FROM Emp WHERE salary < (SELECT MAX(salary) FROM Emp)', EMP], expect: { text: ['60000'] } }, label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'H', q: 'SELECT ename FROM Emp WHERE salary > ALL (SELECT salary FROM Emp WHERE mgr = 1) returns:', options: ['Rakesh', 'Rakesh, Sunita', 'no rows', 'all 7'], answer: 0, explain: 'Rakesh’s reports earn 60000 and 55000; > ALL means more than 60000: only Rakesh (90000).', engine: { fn: 'sql', args: ['SELECT ename FROM Emp WHERE salary > ALL (SELECT salary FROM Emp WHERE mgr = 1)', EMP], expect: { text: ['Rakesh'] } }, label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'H', q: 'How many rows: SELECT * FROM Emp WHERE mgr NOT IN (SELECT eid FROM Emp WHERE salary < 50000)?', options: ['0', '6', '7', '4'], answer: 1, explain: 'The list is {4, 5, 6} with no NULL, so the usual NOT IN works for mgr values 1, 2, 3 (6 rows). Rakesh’s mgr is NULL, so NULL NOT IN (…) is UNKNOWN and he is dropped.', engine: { fn: 'sql', args: ['SELECT * FROM Emp WHERE mgr NOT IN (SELECT eid FROM Emp WHERE salary < 50000)', EMP], expect: { count: 6 } }, label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'H', q: 'SELECT ename FROM Emp e WHERE salary > (SELECT AVG(salary) FROM Emp x WHERE x.mgr = e.mgr) returns:', options: ['Sunita, Priya, Geeta', 'Rakesh, Sunita', 'Sunita, Vikas, Geeta', 'no rows'], answer: 0, explain: 'Average among colleagues with the same manager: mgr 1 → 57500 (Sunita above), mgr 2 → 41000 (Priya), mgr 3 → 42500 (Geeta). For Rakesh, x.mgr = NULL matches nothing, the AVG is NULL and he is dropped.', engine: { fn: 'sql', args: ['SELECT ename FROM Emp e WHERE salary > (SELECT AVG(salary) FROM Emp x WHERE x.mgr = e.mgr)', EMP], expect: { text: ['Sunita', 'Priya', 'Geeta'] } }, label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'SELECT city FROM Student UNION SELECT city FROM Student returns how many rows?', options: ['4', '7', '14', '0'], answer: 0, explain: 'UNION removes duplicates, leaving the 4 distinct cities. UNION ALL would give 14.', engine: { fn: 'sql', args: ['SELECT city FROM Student UNION SELECT city FROM Student', DB], expect: { count: 4 } }, label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'M', q: 'SELECT dept FROM Course INTERSECT SELECT dept FROM Student returns how many rows?', options: ['3', '4', '6', '7'], answer: 0, explain: 'Course departments {CS, EE, ME, HS} ∩ Student departments {CS, EE, ME} = 3.', engine: { fn: 'sql', args: ['SELECT dept FROM Course INTERSECT SELECT dept FROM Student', DB], expect: { count: 3 } }, label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'H', q: 'How many rows: SELECT * FROM Student WHERE NOT (marks > 70)?', options: ['1', '2', '3', '4'], answer: 1, explain: 'Ravi 67 and Imran 58 give NOT FALSE = TRUE. Kunal: NOT UNKNOWN = UNKNOWN, so he is not returned.', engine: { fn: 'sql', args: ['SELECT * FROM Student WHERE NOT (marks > 70)', DB], expect: { count: 2 } }, label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'E', q: 'Which constraint forbids duplicate values but (in most products) allows NULL?', options: ['PRIMARY KEY', 'UNIQUE', 'NOT NULL', 'CHECK'], answer: 1, explain: 'UNIQUE rejects duplicates; NULLs are allowed. PRIMARY KEY is UNIQUE plus NOT NULL.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'A foreign key is declared with no ON DELETE clause. What happens when you delete a parent row that has children?', options: ['The children are deleted', 'The children’s key becomes NULL', 'The DELETE is rejected with an error', 'The parent is deleted and the children are left dangling'], answer: 2, explain: 'The default is RESTRICT / NO ACTION: referential integrity would break, so the statement fails.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'M', q: 'A view CSView is created on Student. Later a CS student’s marks are changed in Student. SELECT * FROM CSView then shows:', options: ['the old marks, until the view is recreated', 'the new marks', 'an error', 'nothing until COMMIT'], answer: 1, explain: 'A view stores only its query, which runs on the current base table each time.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'M', q: 'GRANT SELECT ON Course TO asha WITH GRANT OPTION means:', options: ['asha can read Course and grant SELECT on it to others', 'asha can change Course', 'asha becomes the owner of Course', 'asha can read every table'], answer: 0, explain: 'WITH GRANT OPTION lets the receiver pass the same privilege on.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'H', q: 'T holds one row (0), committed. Then: START TRANSACTION; INSERT 1; SAVEPOINT a; INSERT 2; ROLLBACK TO a; INSERT 3; ROLLBACK; What does T hold?', options: ['0', '0, 1', '0, 1, 3', '0, 1, 2, 3'], answer: 0, explain: 'ROLLBACK TO a removes 2, but the final full ROLLBACK undoes everything since START TRANSACTION, so only the committed 0 is left.', engine: { fn: 'sql', args: ['CREATE TABLE T (x INT);\nINSERT INTO T VALUES (0);\nSTART TRANSACTION;\nINSERT INTO T VALUES (1);\nSAVEPOINT a;\nINSERT INTO T VALUES (2);\nROLLBACK TO a;\nINSERT INTO T VALUES (3);\nROLLBACK;\nSELECT x FROM T;', ''], expect: { text: ['0'] } }, label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'E', q: 'Which database object runs automatically when a row is inserted, updated or deleted?', options: ['Stored procedure', 'Trigger', 'Cursor', 'View'], answer: 1, explain: 'A trigger is fired by an event; procedures must be CALLed.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'Which is true of a stored function but not of a stored procedure?', options: ['It is stored in the database', 'It can take parameters', 'It returns exactly one value and can be used inside a SELECT', 'It is run with CALL'], answer: 2, explain: 'Both are stored and take parameters; a procedure is run with CALL, while a function returns one value used in expressions.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'H', q: 'In MySQL, SELECT name FROM Student ORDER BY marks DESC LIMIT 2 returns:', options: ['Meena, Pooja', 'Kunal, Meena', 'Pooja, Meena', 'Asha, Meena'], answer: 0, explain: 'MySQL sorts NULL as the smallest value, so it comes last in descending order. The top two are Meena 91 and Pooja 88.', engine: { fn: 'sql', args: ['SELECT name FROM Student ORDER BY marks DESC LIMIT 2', DB], expect: { text: ['Meena', 'Pooja'] } }, label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'H', q: 'SELECT COUNT(*), COUNT(grade), COUNT(DISTINCT grade) FROM Enrol returns:', options: ['9, 9, 4', '9, 8, 3', '9, 8, 4', '8, 8, 3'], answer: 1, explain: '9 rows; one grade is NULL, so 8 grades; the distinct non-NULL grades are A, B, C.', engine: { fn: 'sql', args: ['SELECT COUNT(*), COUNT(grade), COUNT(DISTINCT grade) FROM Enrol', DB], expect: { text: ['9, 8, 3'] } }, label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'E', q: "SELECT SUM(credits) FROM Course WHERE dept = 'CS' returns:", options: ['3', '8', '11', '20'], answer: 2, explain: 'C1 4 + C2 4 + C3 3 = 11.', engine: { fn: 'sql', args: ["SELECT SUM(credits) FROM Course WHERE dept = 'CS'", DB], expect: { text: ['11'] } }, label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'H', q: 'After UPDATE Student SET marks = marks + 5 WHERE marks < 70; what is SELECT SUM(marks) FROM Student?', options: ['460', '465', '470', '495'], answer: 2, explain: 'Only Ravi (67) and Imran (58) are below 70; Kunal’s NULL < 70 is UNKNOWN. The sum 460 rises by 2 × 5 = 470.', engine: { fn: 'sql', args: ['UPDATE Student SET marks = marks + 5 WHERE marks < 70;\nSELECT SUM(marks) FROM Student;', DB], expect: { text: ['470'] } }, label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'H', q: 'Which students are enrolled in every course that Asha (roll 1) takes?', options: ['Asha only', 'Asha, Meena', 'Asha, Meena, Neha', 'Meena only'], answer: 1, explain: 'Asha takes C1 and C2. Meena has both; Neha has only C1. This is division, written with a double NOT EXISTS.', engine: { fn: 'sql', args: ['SELECT name FROM Student s WHERE NOT EXISTS (SELECT * FROM Enrol a WHERE a.roll = 1 AND NOT EXISTS (SELECT * FROM Enrol e WHERE e.roll = s.roll AND e.cid = a.cid))', DB], expect: { text: ['Asha', 'Meena'] } }, label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'SELECT MAX(salary) FROM Emp WHERE salary < (SELECT MAX(salary) FROM Emp WHERE salary < (SELECT MAX(salary) FROM Emp)) returns:', options: ['60000', '55000', '42000', '30000'], answer: 1, explain: 'Innermost 90000; next 60000; the largest salary below 60000 is 55000, the third highest distinct salary.', engine: { fn: 'sql', args: ['SELECT MAX(salary) FROM Emp WHERE salary < (SELECT MAX(salary) FROM Emp WHERE salary < (SELECT MAX(salary) FROM Emp))', EMP], expect: { text: ['55000'] } }, label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'M', q: 'A row-level BEFORE UPDATE trigger on Staff runs how many times for UPDATE Staff SET city = \'Patna\' WHERE did = 99, if no staff member is in did 99?', options: ['0', '1', 'once per row of Staff', 'it is an error'], answer: 0, explain: 'A row-level trigger fires once per affected row, and no row is affected.', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'M', q: 'Which SQL query corresponds to π_{name}(σ_{dept = ‘CS’}(Student))?', options: ["SELECT name FROM Student WHERE dept = 'CS'", "SELECT DISTINCT name FROM Student WHERE dept = 'CS'", "SELECT * FROM Student WHERE dept = 'CS'", "SELECT DISTINCT dept FROM Student WHERE name = 'CS'"], answer: 1, explain: 'σ becomes WHERE, π becomes the SELECT list, and because algebra returns a set, DISTINCT is needed for an exact match.', engine: { fn: 'sql', args: ["SELECT DISTINCT name FROM Student WHERE dept = 'CS'", DB], expect: { text: ['Asha', 'Meena', 'Neha'] } }, label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Five sub-languages of SQL?', a: 'DDL (CREATE, ALTER, DROP, TRUNCATE), DML (INSERT, UPDATE, DELETE), DQL (SELECT), DCL (GRANT, REVOKE), TCL (COMMIT, ROLLBACK, SAVEPOINT).' },
    { q: 'DELETE vs TRUNCATE vs DROP?', a: 'DELETE: chosen rows, WHERE allowed, can be rolled back. TRUNCATE: all rows, table stays, DDL, commits. DROP: removes the table and its structure.' },
    { q: 'PRIMARY KEY vs UNIQUE?', a: 'PRIMARY KEY = UNIQUE + NOT NULL, one per table. UNIQUE allows NULL and can appear many times.' },
    { q: 'Default foreign key action on deleting a parent?', a: 'RESTRICT / NO ACTION: the delete fails if children exist. Alternatives: CASCADE, SET NULL.' },
    { q: 'Logical order of evaluating SELECT?', a: 'FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.' },
    { q: 'What is NULL = NULL?', a: 'UNKNOWN. Use IS NULL. WHERE keeps only rows where the condition is TRUE.' },
    { q: 'COUNT(*) vs COUNT(col) vs COUNT(DISTINCT col)?', a: 'All rows; non-NULL values; distinct non-NULL values.' },
    { q: 'WHERE vs HAVING?', a: 'WHERE filters rows before grouping and cannot use aggregates; HAVING filters groups after GROUP BY.' },
    { q: 'Rows of a LEFT JOIN?', a: 'Matching pairs plus every unmatched left row once, with NULLs for the right table.' },
    { q: 'Why is NOT IN dangerous?', a: 'If the subquery returns a NULL, x NOT IN (…) is never TRUE, so the result is empty. NOT EXISTS is safe.' },
    { q: 'Second highest salary?', a: 'SELECT MAX(salary) FROM Emp WHERE salary < (SELECT MAX(salary) FROM Emp).' },
    { q: 'Correlated subquery?', a: 'A subquery that uses a column of the outer query; logically re-run for each outer row.' },
    { q: 'UNION vs UNION ALL?', a: 'UNION removes duplicates; UNION ALL keeps them. Both need union-compatible queries.' },
    { q: 'What does a view store?', a: 'Only its query. It is a virtual table, evaluated on the base tables each time it is used.' },
    { q: 'ROLLBACK TO savepoint?', a: 'Undoes changes after the savepoint, removes later savepoints, and keeps the transaction open.' },
    { q: 'Procedure vs function?', a: 'Procedure: CALLed, IN / OUT / INOUT parameters, zero or more outputs. Function: RETURNs one value, used inside SQL expressions.' },
    { q: 'Row-level vs statement-level trigger?', a: 'Row-level fires once per affected row (with NEW / OLD); statement-level fires once per statement.' },
    { q: 'Four steps of using a cursor?', a: 'DECLARE, OPEN, FETCH (in a loop until NOT FOUND), CLOSE.' }
  ]
});
})();
