/* FULL CHAPTER — The relational model: relations, tuples, attributes, domains, degree and cardinality; schema and
   instance; properties of relations; super, candidate, primary, alternate, composite and foreign keys and counting
   super keys; domain, key, entity and referential integrity constraints and referential actions; relational algebra
   (selection, projection, union, intersection, difference, Cartesian product, rename, theta, equi, natural and outer
   joins, division), query trees and result-size bounds; tuple and domain relational calculus, safe expressions and
   relational completeness. Covers syllabus chapter DB.3 (STET Paper II and BPSC TRE CS units on DBMS: relational
   model, keys, integrity constraints, relational algebra and relational calculus).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("DBMS relational model chapter") with app/js/engines.js. Practice questions are AI-generated (labelled). */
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

function tbl(x, y, cols, rows, w, o) { o = o || {}; var s = '', h = 24; cols.forEach(function (c, j) { s += cell(x + j * w, y, w, h, c, o.headFill || DIM, { bold: true, size: 12 }); }); rows.forEach(function (r, i) { r.forEach(function (v, j) { var f = (o.rowFill && o.rowFill(i, j)) || 'var(--surface)'; s += cell(x + j * w, y + h * (i + 1), w, h, v, f, { size: 12 }); }); }); return s; }

/* 1. Anatomy of a relation */
var relSvg = (function () {
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="A relation named Student drawn as a table with three columns roll, name and dept, and four rows. The heading row is the schema. Each column is an attribute, each row is a tuple. The degree is the number of attributes, 3, and the cardinality is the number of tuples, 4. The domain of dept is the set of allowed values such as CS, EE and ME." style="' + S + '">';
  o += t(240, 22, 'Relation Student(roll, name, dept)', { anchor: 'middle', bold: true, size: 14 });
  o += tbl(120, 40, ['roll', 'name', 'dept'], [['1', 'Asha', 'CS'], ['2', 'Ravi', 'EE'], ['3', 'Meena', 'CS'], ['4', 'Kunal', 'ME']], 80, { rowFill: function (i) { return i === 1 ? HI : null; } });
  o += rect(280, 36, 84, 152, 'none', 4, ACC).replace('fill="none"', 'fill="none" stroke-width="2" stroke-dasharray="5 4"');
  o += arrow(110, 52, 122, 52) + t(104, 46, 'heading =', { anchor: 'end', size: 12 }) + t(104, 61, 'schema', { anchor: 'end', size: 12, bold: true });
  o += arrow(104, 100, 120, 100, ACC) + t(98, 96, 'one row =', { anchor: 'end', size: 12 }) + t(98, 111, 'tuple', { anchor: 'end', size: 12, bold: true });
  o += line(320, 188, 320, 214, ACC) + t(320, 230, 'one column = attribute', { anchor: 'middle', size: 12, bold: true });
  o += rect(400, 44, 260, 140, DIM, 6);
  o += t(414, 68, 'degree (arity) = number of attributes', { size: 12 }) + t(414, 86, '= 3', { size: 13, bold: true, fill: ACC });
  o += t(414, 112, 'cardinality = number of tuples', { size: 12 }) + t(414, 130, '= 4', { size: 13, bold: true, fill: ACC });
  o += t(414, 156, 'domain of dept = allowed values,', { size: 12 }) + t(414, 172, 'e.g. {CS, EE, ME, CE}', { size: 12, mono: true });
  o += t(340, 258, 'Rows have no order, columns are reached by name, and no two rows are identical.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 2. Keys as nested sets */
var keySvg = (function () {
  var o = '<svg viewBox="0 0 680 300" role="img" aria-label="Nested boxes for relation Student(roll, email, name, phone) where roll and email are each unique. The outer box holds every set of attributes. Inside it, super keys are the sets that identify a row, such as roll, roll+name and email+phone. Inside that, candidate keys are the minimal super keys: roll and email. Inside that, the primary key is the one candidate chosen: roll. The candidate key not chosen, email, is the alternate key." style="' + S + '">';
  o += t(340, 20, 'Student(roll, email, name, phone): roll and email are each unique', { anchor: 'middle', bold: true, size: 13 });
  o += rect(20, 32, 640, 256, 'var(--surface)', 10) + t(34, 52, 'All 15 non-empty attribute sets', { size: 12, bold: true }) + t(646, 52, '{name}, {phone}, {name, phone} identify nothing', { size: 11, anchor: 'end' });
  o += rect(44, 64, 592, 212, DIM, 10) + t(58, 84, 'Super keys (12): any set that contains roll or email', { size: 12, bold: true }) + t(622, 84, 'e.g. {roll, name}, {email, phone}', { size: 11, anchor: 'end', mono: true });
  o += rect(70, 98, 540, 166, OK, 10) + t(84, 118, 'Candidate keys: minimal super keys', { size: 12, bold: true });
  o += rect(100, 134, 200, 110, HI, 10, ACC) + t(200, 158, 'Primary key', { anchor: 'middle', size: 12, bold: true }) + t(200, 186, '{roll}', { anchor: 'middle', size: 16, bold: true, mono: true }) + t(200, 212, 'chosen by the designer', { anchor: 'middle', size: 11 }) + t(200, 228, 'unique and NOT NULL', { anchor: 'middle', size: 11 });
  o += rect(340, 134, 240, 110, 'var(--surface)', 10) + t(460, 158, 'Alternate key', { anchor: 'middle', size: 12, bold: true }) + t(460, 186, '{email}', { anchor: 'middle', size: 16, bold: true, mono: true }) + t(460, 212, 'a candidate key that was', { anchor: 'middle', size: 11 }) + t(460, 228, 'not chosen (can be UNIQUE)', { anchor: 'middle', size: 11 });
  return o + '</svg>';
})();

/* 3. Foreign key and referential integrity */
var fkSvg = (function () {
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="Two tables. Dept has primary key did with values 10, 20 and 30. Emp has eid, name and a foreign key did. Arrows go from Emp rows with did 10, 20 and 10 to the matching Dept rows. One Emp row has did NULL, which is allowed if the column is not NOT NULL. One Emp row has did 40, which matches no Dept row and breaks referential integrity, so the DBMS rejects it." style="' + S + '">';
  o += t(150, 20, 'Emp (referencing table)', { anchor: 'middle', bold: true, size: 13 }) + t(560, 20, 'Dept (referenced table)', { anchor: 'middle', bold: true, size: 13 });
  var rows = [['101', 'Asha', '10'], ['102', 'Ravi', '20'], ['103', 'Meena', '10'], ['104', 'Kunal', 'NULL'], ['105', 'Sita', '40']];
  o += tbl(30, 34, ['eid', 'name', 'did (FK)'], rows, 80, { rowFill: function (i, j) { return i === 4 ? HI : (j === 2 ? OK : null); } });
  o += tbl(480, 58, ['did (PK)', 'dname'], [['10', 'CS'], ['20', 'Maths'], ['30', 'Physics']], 80, { rowFill: function (i, j) { return j === 0 ? OK : null; } });
  var dy = { '10': 94, '20': 118 };
  [0, 1, 2].forEach(function (i) { var y = 70 + i * 24; o += curve('M270,' + y + ' C380,' + y + ' 380,' + dy[rows[i][2]] + ' 478,' + dy[rows[i][2]], 470, dy[rows[i][2]], 478, dy[rows[i][2]], 'var(--ok, #15803d)'); });
  o += t(282, 142, 'NULL: allowed unless', { size: 11 }) + t(282, 156, 'did is declared NOT NULL', { size: 11 });
  o += t(282, 178, '40: no Dept row has did 40', { size: 11, bold: true, fill: ACC }) + t(282, 194, '→ INSERT rejected', { size: 11, bold: true, fill: ACC });
  o += t(340, 226, 'Referential integrity: every non-NULL foreign key value must appear as a key value in the referenced table.', { anchor: 'middle', size: 12 });
  o += t(340, 246, 'Deleting Dept 10 must CASCADE, SET NULL or be RESTRICTed, because rows 101 and 103 point to it.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 4. Selection cuts rows, projection cuts columns */
var spSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Left: selection sigma dept = CS keeps the whole rows where dept is CS, rows 1 and 3, a horizontal cut. Right: projection pi dept keeps only the dept column and removes the duplicate CS, giving CS, EE, ME, a vertical cut." style="' + S + '">';
  var rows = [['1', 'Asha', 'CS'], ['2', 'Ravi', 'EE'], ['3', 'Meena', 'CS'], ['4', 'Kunal', 'ME']];
  o += t(165, 20, 'σ dept = ‘CS’ (Student): picks rows', { anchor: 'middle', bold: true, size: 13 });
  o += tbl(45, 34, ['roll', 'name', 'dept'], rows, 80, { rowFill: function (i) { return rows[i][2] === 'CS' ? OK : DIM; } });
  o += t(165, 182, 'kept: rows 1 and 3, all 3 columns', { anchor: 'middle', size: 12 }) + t(165, 200, 'degree stays 3; 0 ≤ rows ≤ 4', { anchor: 'middle', size: 12 });
  o += line(340, 30, 340, 240, 'var(--line)', 1, true);
  o += t(510, 20, 'π dept (Student): picks columns', { anchor: 'middle', bold: true, size: 13 });
  o += tbl(370, 34, ['roll', 'name', 'dept'], rows, 70, { rowFill: function (i, j) { return j === 2 ? OK : DIM; } });
  o += arrow(584, 94, 610, 94);
  o += tbl(614, 58, ['dept'], [['CS'], ['EE'], ['ME']], 50);
  o += t(510, 182, '4 values → 3 rows: the repeated CS', { anchor: 'middle', size: 12 }) + t(510, 200, 'is removed (sets have no duplicates)', { anchor: 'middle', size: 12 });
  o += t(340, 232, 'Selection is a horizontal cut, projection is a vertical cut.', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  return o + '</svg>';
})();

/* 5. Inner and outer joins */
var joinSvg = (function () {
  var o = '<svg viewBox="0 0 680 210" role="img" aria-label="Four pairs of overlapping circles R and S. Inner join keeps only the overlap, matching rows. Left outer join keeps the overlap and the rest of R, padding S columns with NULL. Right outer join keeps the overlap and the rest of S. Full outer join keeps everything from both sides." style="' + S + '">';
  var names = [['R ⋈ S', 'inner (natural) join', 'matching pairs only'], ['R ⟕ S', 'left outer join', '+ unmatched R rows'], ['R ⟖ S', 'right outer join', '+ unmatched S rows'], ['R ⟗ S', 'full outer join', '+ unmatched of both']];
  names.forEach(function (n, i) {
    var cx = 85 + i * 170, L = i === 1 || i === 3, Rr = i === 2 || i === 3, id = 'jc' + i;
    o += '<defs><clipPath id="' + id + '"><circle cx="' + (cx - 18) + '" cy="80" r="40"/></clipPath></defs>';
    o += '<circle cx="' + (cx - 18) + '" cy="80" r="40" fill="' + (L ? OK : 'var(--surface)') + '" stroke="var(--ink2)"/>';
    o += '<circle cx="' + (cx + 18) + '" cy="80" r="40" fill="' + (Rr ? OK : 'var(--surface)') + '" stroke="var(--ink2)"/>';
    o += '<circle cx="' + (cx + 18) + '" cy="80" r="40" fill="' + ACC + '" fill-opacity="0.55" clip-path="url(#' + id + ')"/>';
    o += '<circle cx="' + (cx - 18) + '" cy="80" r="40" fill="none" stroke="var(--ink2)"/>';
    o += t(cx - 42, 84, 'R', { anchor: 'middle', bold: true }) + t(cx + 42, 84, 'S', { anchor: 'middle', bold: true });
    o += t(cx, 146, n[0], { anchor: 'middle', bold: true, size: 14 }) + t(cx, 166, n[1], { anchor: 'middle', size: 12 }) + t(cx, 184, n[2], { anchor: 'middle', size: 11 });
  });
  o += t(340, 204, 'Shaded = rows in the result. Unmatched rows are padded with NULL in the other side’s columns.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 6. Division */
var divSvg = (function () {
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="Enrol(roll, cid) divided by CScourse(cid) with C1 and C2. Roll 1 has C1 and C2, roll 3 has C1 and C2, roll 2 has only E1, roll 4 has only C1. The answer is the rolls that are paired with every course in CScourse: 1 and 3." style="' + S + '">';
  o += t(340, 20, 'Enrol(roll, cid) ÷ CScourse(cid): students enrolled in every CS course', { anchor: 'middle', bold: true, size: 13 });
  var rows = [['1', 'C1'], ['1', 'C2'], ['2', 'E1'], ['3', 'C1'], ['3', 'C2'], ['4', 'C1']];
  o += tbl(40, 36, ['roll', 'cid'], rows, 70, { rowFill: function (i) { return rows[i][0] === '1' || rows[i][0] === '3' ? OK : DIM; } });
  o += t(220, 120, '÷', { anchor: 'middle', size: 34, bold: true });
  o += tbl(250, 84, ['cid'], [['C1'], ['C2']], 70);
  o += t(350, 120, '=', { anchor: 'middle', size: 30, bold: true });
  o += tbl(380, 84, ['roll'], [['1'], ['3']], 70, { rowFill: function () { return HI; } });
  o += rect(480, 50, 186, 150, DIM, 6);
  o += t(492, 72, 'roll 1: C1, C2 → all ✓', { size: 12 }) + t(492, 96, 'roll 2: E1 → no C1 ✗', { size: 12 }) + t(492, 120, 'roll 3: C1, C2 → all ✓', { size: 12 }) + t(492, 144, 'roll 4: C1 only ✗', { size: 12 });
  o += t(492, 172, 'Key words: “all”, “every”', { size: 12, bold: true, fill: ACC });
  o += t(340, 230, 'Degree of R ÷ S = degree(R) − degree(S). Here 2 − 1 = 1 column (roll).', { anchor: 'middle', size: 12 });
  o += t(340, 250, 'Built from basics: π roll(R) − π roll( (π roll(R) × S) − R ).', { anchor: 'middle', size: 12, mono: true });
  return o + '</svg>';
})();

/* 7. Query tree */
var treeSvg = (function () {
  var o = '<svg viewBox="0 0 680 290" role="img" aria-label="Query tree for pi name, title of the natural join of sigma dept = CS of Student, Enrol and Course. Leaves are the three relations at the bottom. Selection sits just above Student. The two joins combine the results, and projection is at the root. The DBMS evaluates from the leaves up. Pushing the selection down before the join keeps intermediate results small." style="' + S + '">';
  function node(x, y, s, f) { return rect(x - 70, y - 16, 140, 30, f || 'var(--surface)', 15, 'var(--ink2)') + t(x, y + 4, s, { anchor: 'middle', size: 13, bold: true }); }
  o += line(250, 46, 250, 84) + line(250, 114, 170, 150) + line(250, 114, 410, 220) + line(170, 180, 110, 220) + line(170, 180, 250, 220) + line(110, 250, 110, 254);
  o += node(250, 34, 'π name, title', HI) + node(250, 100, '⋈ (on cid)') + node(170, 166, '⋈ (on roll)') + node(110, 236, 'σ dept=‘CS’', OK) + node(250, 236, 'Enrol', DIM) + node(410, 236, 'Course', DIM);
  o += line(110, 252, 110, 266) + t(110, 284, 'Student', { anchor: 'middle', bold: true, size: 13 });
  o += rect(494, 40, 176, 196, DIM, 6);
  o += t(504, 64, 'Read the tree bottom-up:', { size: 12, bold: true });
  o += t(504, 88, '1. σ keeps CS students', { size: 12 }) + t(504, 110, '2. join with Enrol on roll', { size: 12 }) + t(504, 132, '3. join with Course on cid', { size: 12 }) + t(504, 154, '4. π keeps name and title', { size: 12 });
  o += t(504, 186, 'Selection pushed down', { size: 12, bold: true, fill: ACC }) + t(504, 204, 'before the join = smaller', { size: 12 }) + t(504, 222, 'intermediate tables.', { size: 12 });
  return o + '</svg>';
})();
var DB = 'Student(roll, name, dept)\n1, Asha, CS\n2, Ravi, EE\n3, Meena, CS\n4, Kunal, ME\n5, Neha, CS\n\nCourse(cid, title, dept)\nC1, DBMS, CS\nC2, OS, CS\nE1, Circuits, EE\nM1, Thermo, ME\n\nEnrol(roll, cid)\n1, C1\n1, C2\n2, E1\n3, C1\n3, C2\n4, C1';
var EMP = [[1, null], [2, 1], [3, 1], [4, 2], [5, 4], [6, 3]];
BEA.reg.lesson({
  id: 'cs-dbms-relational-model', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 420,
  title: 'The Relational Model: Relations, Keys, Integrity Constraints, Relational Algebra (Selection to Division, Joins and Query Trees) and Relational Calculus',
  sources: [{ label: 'Silberschatz, Korth & Sudarshan, Database System Concepts (introduction to the relational model: structure, schema, keys, schema diagrams, relational query languages, the relational algebra; formal relational query languages: tuple and domain relational calculus)' }, { label: 'Elmasri & Navathe, Fundamentals of Database Systems (the relational data model and relational database constraints; the relational algebra and relational calculus)' }, { label: 'Ramakrishnan & Gehrke, Database Management Systems (the relational model, integrity constraints, relational algebra and calculus)' }, { label: 'NCERT Computer Science, Class 12, Database Concepts chapter (relational data model, keys)' }, { label: 'E. F. Codd, “A Relational Model of Data for Large Shared Data Banks”, Communications of the ACM, 1970; E. F. Codd, “Relational Completeness of Data Base Sublanguages”, 1972' }],
  verifiedNote: 'Standard textbook material. Every relational-algebra result in this chapter is computed by the app’s relational algebra engine on the small Student–Course–Enrol database shown in section 1, and every super-key count, size bound, referential action and key check marked with an engine is recomputed by the tests. The engine uses set semantics (no duplicate rows), as the relational algebra does; SQL keeps duplicates unless DISTINCT is used, and the chapter says so where it matters. No previous-year questions are quoted; practice questions are AI-generated and labelled.',
  intro: {
    about: 'This chapter is the mathematical heart of databases. It explains what a relation really is (a set of tuples, not just a table), the exact meaning of degree, cardinality and domain, and every kind of key, with the counting method for super keys that examiners love. It then covers the integrity constraints a DBMS enforces, including what happens on delete with CASCADE, SET NULL and RESTRICT. The largest part teaches relational algebra operator by operator: selection, projection, the set operations, Cartesian product, rename, every join (theta, equi, natural, left, right and full outer) and division, with the result of every query worked out row by row on one small database. It ends with tuple and domain relational calculus and with the size bounds of each operator.',
    why: 'STET and TRE ask direct questions on the terms of the relational model, on keys (including “how many super keys?”), on referential integrity and its actions, on which operators are basic and which are derived, on union compatibility, on the number of rows and columns of a product or join, on division and on relational calculus. Every SQL query in the next chapter is relational algebra underneath, so this chapter also makes SQL easy.',
    outcomes: ['Define relation, tuple, attribute, domain, degree and cardinality, and tell a relation schema from a relation instance', 'State the properties of a relation and why a table with duplicate rows is not a relation', 'Identify super, candidate, primary, alternate, composite and foreign keys, and count super keys with the 2^(n−k) method and inclusion–exclusion', 'Explain domain, key, entity and referential integrity, and trace CASCADE, SET NULL and RESTRICT on delete', 'Evaluate selection, projection, union, intersection, difference, Cartesian product and rename on a database', 'Evaluate theta, equi, natural and outer joins, and spot the natural-join trap of an unintended common attribute', 'Use division for “for all” questions and rewrite it with basic operators', 'Write relational algebra for English questions and draw the query tree', 'Read tuple and domain relational calculus and translate it to algebra; explain safe expressions and relational completeness', 'Give the minimum and maximum number of rows and the degree of the result of each operator'],
    prereq: ['Introduction to DBMS and the ER model (DB.1, DB.2): tables, entities and keys at an everyday level', 'Sets: union, intersection, difference and the Cartesian product A × B (Class 11 mathematics)', 'Basic logic: AND, OR, NOT; “there exists” and “for all”', 'Counting subsets: a set of n items has 2^n subsets']
  },
  topics: [
  { id: 's1', title: '1. Relations, tuples, attributes and domains', level: 1, blocks: [
    { t: 'p', text: 'In 1970 **E. F. Codd** proposed that all data in a database be kept in one simple shape: the **relation**. Informally a relation is a table with named columns. Formally it is a **set of tuples**, and this exact meaning explains many rules that look strange at first, such as “no two rows may be identical” and “rows have no order”.' },
    { t: 'p', text: 'The words come in pairs, one formal and one informal. Learn both, because exam questions mix them:' },
    { t: 'table', title: 'Relational terms and their everyday names', head: ['Formal term', 'Informal name', 'Meaning'], rows: [
      ['Relation', 'table', 'a set of tuples that share the same attributes'],
      ['Tuple', 'row, record', 'one fact, for example one student'],
      ['Attribute', 'column, field', 'a named property, for example dept'],
      ['Domain', 'data type with its allowed values', 'the set of atomic values an attribute may take'],
      ['Degree (arity)', 'number of columns', 'how many attributes the relation has'],
      ['Cardinality', 'number of rows', 'how many tuples the relation holds now'],
      ['Relation schema', 'table definition', 'name and attribute list, e.g. Student(roll, name, dept)'],
      ['Relation instance (state)', 'table contents', 'the set of tuples at one moment']] },
    { t: 'svg', title: 'Anatomy of a relation', svg: relSvg, caption: 'The heading is the schema; each row is a tuple; each column is an attribute. Degree counts columns, cardinality counts rows.' },
    { t: 'p', text: 'A **domain** D is a set of **atomic** (indivisible) values: the domain of roll might be the whole numbers 1 to 60, the domain of dept the codes {CS, EE, ME, CE}. If a relation schema is R(A_{1}, A_{2}, …, A_{n}) with domains D_{1}, …, D_{n}, then every relation r on R is a **subset of the Cartesian product** D_{1} × D_{2} × … × D_{n}. This one sentence is the formal definition of a relation, and it tells you the largest number of different tuples that could ever exist: the product of the domain sizes.' },
    { t: 'hinglish', text: 'Relation = table, tuple = row, attribute = column, domain = column mein allowed values ka set. Degree = columns ki ginti, cardinality = rows ki ginti. Schema design hai (kabhi-kabhi badalta hai), instance us samay ka data hai (roz badalta hai).' },
    { t: 'p', text: 'Throughout this chapter we use one small college database. Read it once now; every relational algebra answer later is worked out on these exact rows.' },
    { t: 'table', title: 'The running example: Student, Course and Enrol', head: ['Relation', 'Schema', 'Tuples'], rows: [
      ['Student', 'Student(roll, name, dept)', '(1, Asha, CS), (2, Ravi, EE), (3, Meena, CS), (4, Kunal, ME), (5, Neha, CS)'],
      ['Course', 'Course(cid, title, dept)', '(C1, DBMS, CS), (C2, OS, CS), (E1, Circuits, EE), (M1, Thermo, ME)'],
      ['Enrol', 'Enrol(roll, cid)', '(1, C1), (1, C2), (2, E1), (3, C1), (3, C2), (4, C1)']] },
    { t: 'p', text: 'Notice three things in this database. Neha (roll 5) has no enrolment. The ME course Thermo (M1) has no students. And both Student and Course have an attribute called **dept**, which will matter a great deal when we meet the natural join.' },
    { t: 'p', text: '**Properties of a relation.** Because a relation is a set of tuples, the following are true by definition, and exams ask them as “which of these is true of a relation?”:' },
    { t: 'list', items: ['**No duplicate tuples.** A set cannot contain the same element twice. (An SQL table can hold duplicate rows unless a key forbids it; that is one way SQL differs from the pure model.)', '**Tuples are unordered.** Row 1 and row 5 can swap places and it is the same relation. Any order you see is only how it happens to be displayed or stored.', '**Attributes are unordered** in the formal definition, because each value is reached by the attribute’s name, not its position. (Many textbooks treat a tuple as an ordered list for convenience; either way, names are what matter.)', '**Values are atomic.** Each cell holds a single value from the domain, not a list or a nested table. This is exactly the first normal form (1NF) rule.', '**Each attribute has a distinct name** within the relation.', '**NULL** is a special marker for “unknown” or “not applicable”. It is not zero and not an empty string, and two NULLs are not equal to each other.'] },
    { t: 'callout', kind: 'analogy', text: 'Think of a relation as a bag of index cards, one per student, each card with the same printed headings. Shuffling the bag does not change what is in it (tuples are unordered). Two identical cards would say the same fact twice, so a set keeps only one (no duplicates).' },
    { t: 'p', text: '**Schema and instance.** The schema Student(roll, name, dept) is the design; it changes rarely, perhaps when a column is added. The instance is the five tuples above; it changes every time a student joins or leaves. The schema is also called the **intension** and the instance the **extension**. A **relational database schema** is the set of all relation schemas plus the integrity constraints; a **database instance** is the set of all current relation instances.' },
    { t: 'p', text: '**Degree and cardinality change in different ways.** Inserting or deleting rows changes cardinality but never degree. Only a change of schema (ALTER TABLE ADD or DROP COLUMN) changes degree. A relation with degree 1 is unary, degree 2 binary, degree 3 ternary and degree n n-ary. A relation can have cardinality 0 (an empty table is still a relation), but a relation schema must have at least one attribute in practice.' },
    { t: 'callout', kind: 'warn', text: 'Do not mix up the ER model’s “cardinality ratio” (1:1, 1:N, M:N) with a relation’s “cardinality” (number of tuples). Same word, two meanings. Also, “degree” of a relationship (number of entity sets) is different from “degree” of a relation (number of attributes).' },
    { t: 'formula', name: 'Degree, cardinality and the largest possible relation', html: 'degree(R) = number of attributes &nbsp;&nbsp; cardinality(r) = |r| = number of tuples<br>r ⊆ D<sub>1</sub> × D<sub>2</sub> × … × D<sub>n</sub>, so |r| ≤ |D<sub>1</sub>| × |D<sub>2</sub>| × … × |D<sub>n</sub>|<br>if attribute K is a key, |r| ≤ |D<sub>K</sub>|', vars: [['|D<sub>i</sub>|', 'number of values in the domain of attribute i'], ['K', 'a key attribute: no two tuples may share its value']] },
    { t: 'example', n: '1.1', level: 1, title: 'Degree and cardinality of the running example',
      engine: { fn: 'relAlg', args: ['Student', DB], expect: { degree: 3, cardinality: 5 } },
      problem: 'Find the degree and the cardinality of Student, Course and Enrol in the running example. What happens to each if a sixth student joins, and if a column phone is added to Student?',
      steps: ['Student(roll, name, dept): 3 attributes, so degree 3; 5 tuples, so cardinality 5.', 'Course(cid, title, dept): degree 3; 4 tuples, cardinality 4.', 'Enrol(roll, cid): degree 2; 6 tuples, cardinality 6.', 'A sixth student is one more tuple: Student’s cardinality becomes 6, degree stays 3.', 'Adding phone changes the schema: Student’s degree becomes 4, cardinality stays the same.'],
      answer: 'Student 3 and 5; Course 3 and 4; Enrol 2 and 6. A new row changes only cardinality; a new column changes only degree.', verify: 'The engine evaluates the query “Student” and reports degree 3, cardinality 5 ✓.' },
    { t: 'example', n: '1.2', level: 2, title: 'How many different tuples could exist?',
      problem: 'Hostel(room, wing, floor) has domains room ∈ {1, …, 40}, wing ∈ {A, B, C}, floor ∈ {G, 1, 2, 3}. (a) What is the largest possible number of tuples? (b) If room alone is declared the key, what is the largest possible cardinality now?',
      steps: ['The relation is a subset of D_{room} × D_{wing} × D_{floor}.', '(a) |D| product = 40 × 3 × 4 = 480 different tuples, and a set cannot repeat any of them, so at most 480.', '(b) A key value cannot repeat, and room has only 40 values.', 'So at most 40 tuples, one per room number, whatever the other columns hold.'],
      answer: '(a) 480 tuples; (b) 40 tuples.', verify: 'A key can never allow more tuples than its own domain has values: 40 ≤ 480 ✓.' },
    { t: 'example', n: '1.3', level: 1, title: 'Degree and cardinality of Enrol',
      engine: { fn: 'relAlg', args: ['Enrol', DB], expect: { degree: 2, cardinality: 6 } },
      problem: 'Enrol(roll, cid) links students to courses. What are its degree and cardinality, and why can Enrol never hold the tuple (1, C1) twice?',
      steps: ['Two attributes, roll and cid: degree 2.', 'Count the rows: (1, C1), (1, C2), (2, E1), (3, C1), (3, C2), (4, C1): cardinality 6.', 'A relation is a set, so a repeated tuple would be the same element twice and is not allowed.', 'In practice the primary key (roll, cid) also forbids it.'],
      answer: 'Degree 2, cardinality 6; duplicates are impossible in a set, and the key (roll, cid) enforces it.', verify: 'Engine: degree 2, cardinality 6 ✓.' },
    { t: 'check', id: 's1c', q: { type: 'mcq', q: 'A relation has 6 attributes and 40 tuples. After 5 rows are deleted and one column is dropped, its degree and cardinality are:', options: ['6 and 35', '5 and 35', '5 and 40', '35 and 5'], answer: 1, explain: 'Dropping a column lowers degree to 5; deleting rows lowers cardinality to 35.' } }
  ] },
  { id: 's2', title: '2. Keys: super, candidate, primary, alternate, composite and foreign', level: 2, blocks: [
    { t: 'p', text: 'Because a relation has no duplicate tuples, some set of attributes always tells the tuples apart (at worst, all the attributes together). Keys are about finding the smallest such sets and choosing one of them. The definitions build on each other, so learn them in this order.' },
    { t: 'list', items: ['**Super key:** any set of attributes whose values are different in every tuple, so it identifies one tuple. Adding more attributes to a super key gives another super key. The set of all attributes is always a super key.', '**Candidate key:** a **minimal** super key: remove any attribute and it stops being a super key. A relation may have several candidate keys.', '**Primary key:** the one candidate key the designer chooses as the main identifier. It must be unique and **NOT NULL**. A relation has exactly one primary key (it may be composite).', '**Alternate (secondary) key:** every candidate key that was not chosen as the primary key. It is usually declared UNIQUE.', '**Composite (compound) key:** any key made of two or more attributes, such as (roll, cid) in Enrol.', '**Prime attribute:** an attribute that belongs to at least one candidate key; the others are **non-prime** (used in normalisation, DB.5).', '**Foreign key:** an attribute (or set) in one relation whose values must match the primary key (or a candidate key) of another relation, or the same relation. Section 3 covers it fully.'] },
    { t: 'svg', title: 'Keys as nested sets', svg: keySvg, caption: 'Every primary key is a candidate key, and every candidate key is a super key, but not the other way round.' },
    { t: 'callout', kind: 'analogy', text: 'In a class, “roll number + name” always identifies a student (a super key), but the name adds nothing: roll alone is enough (a candidate key). If the Aadhaar number is also unique, that is a second candidate key. The school picks roll as the primary key; Aadhaar becomes the alternate key.' },
    { t: 'p', text: '**A key is a rule about every possible instance, not a fact about today’s rows.** Looking at five rows where every name is different does not make name a key; tomorrow two students called Asha may join. Keys come from the meaning of the data (the business rules) or, formally, from functional dependencies (DB.5). What the current instance **can** do is disprove a key: if two rows already share a value, that attribute cannot be a key.' },
    { t: 'hinglish', text: 'Super key = jo bhi attributes milkar har row ko alag pehchaan dein. Candidate key = sabse chhota super key (ek bhi attribute hatao to kaam nahi karega). Primary key = candidate keys mein se chuna hua ek, jo NULL nahi ho sakta. Baaki candidate keys = alternate keys.' },
    { t: 'p', text: '**Counting super keys** is a favourite numerical question. A super key is any set that **contains** a candidate key. Suppose the relation has n attributes.' },
    { t: 'list', items: ['**One candidate key of size k:** the k key attributes must be in the set; each of the other n − k attributes may be in or out. So there are **2^{n−k}** super keys. With a single-attribute key (k = 1) this is the textbook 2^{n−1}.', '**Two candidate keys K_{1} and K_{2}:** count the sets containing K_{1}, add those containing K_{2}, and subtract those counted twice, which contain both, that is K_{1} ∪ K_{2}: **2^{n−|K₁|} + 2^{n−|K₂|} − 2^{n−|K₁ ∪ K₂|}**.', '**Three candidate keys:** extend inclusion–exclusion: add the three singles, subtract the three pairwise unions, add back the union of all three.', 'If the question gives functional dependencies instead of keys, first find all candidate keys (the closure method of DB.5), then count.'] },
    { t: 'formula', name: 'Number of super keys', html: 'one key K: &nbsp; 2<sup>n − |K|</sup><br>two keys: &nbsp; 2<sup>n−|K₁|</sup> + 2<sup>n−|K₂|</sup> − 2<sup>n−|K₁∪K₂|</sup><br>three keys: &nbsp; Σ singles − Σ pairs + 2<sup>n−|K₁∪K₂∪K₃|</sup>', vars: [['n', 'number of attributes in the relation'], ['|K|', 'number of attributes in candidate key K'], ['K₁ ∪ K₂', 'all attributes that appear in either key']] },
    { t: 'example', n: '2.1', level: 1, title: 'One single-attribute key',
      engine: { fn: 'superKeys', args: ['ABCD', ['A']], expect: { count: 8 } },
      problem: 'R(A, B, C, D) has exactly one candidate key, A. How many super keys does R have? List them.',
      steps: ['A must be in every super key; B, C and D are each free (in or out).', 'Number = 2^{4−1} = 2³ = 8.', 'List: A, AB, AC, AD, ABC, ABD, ACD, ABCD.'],
      answer: '8 super keys.', verify: 'Out of the 2⁴ − 1 = 15 non-empty subsets, exactly half of the 16 subsets contain A: 8 ✓.' },
    { t: 'example', n: '2.2', level: 2, title: 'Two single-attribute keys',
      engine: { fn: 'superKeys', args: ['ABCD', ['A', 'B']], expect: { count: 12 } },
      problem: 'R(A, B, C, D) has candidate keys A and B (for example roll and email). How many super keys are there?',
      steps: ['Sets containing A: 2^{4−1} = 8.', 'Sets containing B: 2^{4−1} = 8.', 'Sets containing both A and B (counted twice): 2^{4−2} = 4.', 'Total = 8 + 8 − 4 = 12.'],
      answer: '12 super keys.', verify: 'Only the subsets with neither A nor B fail: those are subsets of {C, D}, 3 non-empty ones; 15 − 3 = 12 ✓.' },
    { t: 'example', n: '2.3', level: 2, title: 'Two composite keys that do not overlap',
      engine: { fn: 'superKeys', args: ['ABCD', ['AB', 'CD']], expect: { count: 7 } },
      problem: 'R(A, B, C, D) has candidate keys AB and CD. Count the super keys.',
      steps: ['Containing AB: 2^{4−2} = 4.', 'Containing CD: 2^{4−2} = 4.', 'Containing both: AB ∪ CD = ABCD, so 2^{4−4} = 1.', 'Total = 4 + 4 − 1 = 7.'],
      answer: '7 super keys: AB, ABC, ABD, ABCD, CD, ACD, BCD.', verify: 'The list has 7 sets and ABCD appears only once ✓.' },
    { t: 'example', n: '2.4', level: 3, title: 'Super keys from functional dependencies',
      engine: { fn: 'superKeys', args: ['ABCD', 'AB->C, C->D, D->A'], expect: { keys: ['AB', 'BC', 'BD'], count: 7 } },
      problem: 'R(A, B, C, D) with FDs AB → C, C → D, D → A. Find the candidate keys and the number of super keys.',
      steps: ['B is on no right side, so B is in every key.', 'B alone: B⁺ = B, not a key.', 'AB⁺ = ABCD, BC⁺ = BCDA, BD⁺ = BDAC: all keys; each has 2 attributes and neither part alone works, so all three are minimal.', 'Super keys: sets containing AB (4) + BC (4) + BD (4) = 12.', 'Pairs: AB ∪ BC = ABC (2), AB ∪ BD = ABD (2), BC ∪ BD = BCD (2): subtract 6.', 'All three: ABCD (1): add 1. Total = 12 − 6 + 1 = 7.'],
      answer: 'Candidate keys AB, BC, BD; 7 super keys.', verify: 'Directly: every super key contains B and at least one of A, C, D: 2³ − 1 = 7 ✓.' },
    { t: 'p', text: 'The verify line of Example 2.4 shows a quick shortcut: when every key is “B plus one of A, C, D”, a super key is B plus any non-empty subset of {A, C, D}, so 2³ − 1 = 7. Look for such patterns before using inclusion–exclusion.' },
    { t: 'example', n: '2.5', level: 2, title: 'Can today’s data rule out a key?',
      engine: { fn: 'keyHolds', args: ['Emp(eid, name, phone)\n1, Asha, 98\n2, Ravi, 97\n3, Meena, 98', 'phone'], expect: { possible: false, clashes: [[1, 3]] } },
      problem: 'Emp(eid, name, phone) currently holds (1, Asha, 98), (2, Ravi, 97), (3, Meena, 98). Can phone be a candidate key? Can name?',
      steps: ['phone: rows 1 and 3 both have 98. A key value cannot repeat, so phone is **not** a key. One clash is enough to disprove it.', 'name: all three names differ today, so the data does not rule it out.', 'But names repeat in real life, so the business rule says name is not a key. The instance can disprove a key, never prove one.'],
      answer: 'phone is ruled out by rows 1 and 3; name is not ruled out by the data but is not a key by meaning.', verify: 'The engine finds the clash between rows 1 and 3 for phone ✓.' },
    { t: 'check', id: 's2c', q: { type: 'mcq', q: 'R has 5 attributes and one candidate key made of 2 attributes. How many super keys does R have?', options: ['4', '8', '16', '32'], answer: 1, explain: '2^(5−2) = 8.' } }
  ] },
  { id: 's3', title: '3. Integrity constraints: domain, key, entity and referential', level: 2, blocks: [
    { t: 'p', text: 'An **integrity constraint** is a rule that every valid database state must obey. The DBMS checks it on every INSERT, UPDATE and DELETE and refuses any change that would break it. Constraints are declared once in the schema (with DDL), so they no longer depend on every program remembering them, which was one of the big problems of file systems.' },
    { t: 'table', title: 'The four main relational constraints', head: ['Constraint', 'Rule', 'SQL that declares it', 'Example of a violation'], rows: [
      ['Domain constraint', 'every value is atomic and comes from the attribute’s domain', 'data type, CHECK, NOT NULL, DEFAULT', 'marks = 140 when CHECK (marks BETWEEN 0 AND 100)'],
      ['Key constraint', 'no two tuples have the same value of a candidate key', 'PRIMARY KEY, UNIQUE', 'two students with roll 7'],
      ['Entity integrity', 'no part of the primary key may be NULL', 'PRIMARY KEY (implies NOT NULL)', 'inserting a student with roll NULL'],
      ['Referential integrity', 'a foreign key value must match an existing key value in the referenced relation, or be NULL', 'FOREIGN KEY … REFERENCES', 'Enrol row (9, C1) when no student has roll 9']] },
    { t: 'p', text: '**Why entity integrity?** The primary key is how we tell tuples apart and how other tables point to them. If roll could be NULL, two students with unknown rolls could not be told apart, and no Enrol row could refer to them. So the primary key must always have a value. Alternate keys declared UNIQUE may usually be NULL (most DBMSs let several rows hold NULL in a UNIQUE column, because NULL is not equal to NULL).' },
    { t: 'p', text: '**Foreign keys and referential integrity.** A foreign key (FK) in the **referencing** (child) relation points to the primary key of the **referenced** (parent) relation. Enrol.roll references Student.roll, and Enrol.cid references Course.cid. The rule: every non-NULL FK value must appear in the parent. The FK and the key it references must have the same domain, but the names may differ (for example Emp.mgr referencing Emp.eid).' },
    { t: 'svg', title: 'Foreign key and referential integrity', svg: fkSvg, caption: 'Each foreign key value points to an existing key value. NULL means “no department yet”; 40 points to nothing and is rejected.' },
    { t: 'list', items: ['An FK may refer to its **own** relation: Emp(eid, name, mgr) with mgr referencing eid. This is a **self-referencing** or **recursive** foreign key.', 'An FK may be **NULL** unless declared NOT NULL; NULL means the link is unknown or does not apply.', 'An FK may be part of the primary key, as in Enrol(roll, cid), where both attributes are foreign keys and together the primary key. Then it cannot be NULL (entity integrity).', 'A relation may have **several** foreign keys, and FK values may **repeat** (many enrolments for one student). A foreign key is not unique, unlike a key.'] },
    { t: 'p', text: '**Which operations can break referential integrity?** Inserting a child row with an unknown FK value; updating a child’s FK to an unknown value; deleting a parent row that still has children; updating a parent’s key value that children use. Inserting a parent or deleting a child can never break it. For the dangerous parent changes, SQL lets the designer choose a **referential action**:' },
    { t: 'table', title: 'Referential actions on deleting (or updating) a parent row', head: ['Action', 'What happens to the child rows', 'Use when'], rows: [
      ['RESTRICT / NO ACTION', 'the delete is rejected while any child row refers to the parent (the SQL default)', 'children must never lose their parent, e.g. a fee paid by a student'],
      ['CASCADE', 'child rows are deleted too, and their own children in turn', 'children mean nothing without the parent, e.g. order lines of a cancelled order'],
      ['SET NULL', 'child FK values are set to NULL', 'the link is optional, e.g. employees of a closed department'],
      ['SET DEFAULT', 'child FK values are set to the column’s default', 'a fallback parent exists, e.g. a “general” department']] },
    { t: 'callout', kind: 'warn', text: 'CASCADE can delete far more than one row, because it follows chains: deleting a manager deletes their staff, then the staff of those staff, and so on. Always trace the whole chain in “how many rows are deleted?” questions.' },
    { t: 'example', n: '3.1', level: 2, title: 'ON DELETE CASCADE on a self-referencing table',
      engine: { fn: 'cascadeDelete', args: [EMP, 2, 'cascade'], expect: { deleted: [2, 4, 5], count: 3 } },
      problem: 'Emp(eid, mgr) with mgr REFERENCES Emp(eid) ON DELETE CASCADE holds (1, NULL), (2, 1), (3, 1), (4, 2), (5, 4), (6, 3). Employee 2 is deleted. Which rows are deleted in total?',
      steps: ['Delete 2.', 'Rows whose mgr is 2: employee 4. Delete 4 (cascade).', 'Rows whose mgr is 4: employee 5. Delete 5.', 'Rows whose mgr is 5: none. Stop.', 'Remaining: 1, 3, 6.'],
      answer: 'Rows 2, 4 and 5 are deleted (3 rows); 1, 3 and 6 remain.', verify: 'Every remaining mgr (NULL, 1, 3) still exists, so referential integrity holds ✓.' },
    { t: 'example', n: '3.2', level: 2, title: 'SET NULL and RESTRICT on the same data',
      engine: { fn: 'cascadeDelete', args: [EMP, 1, 'set null'], expect: { deleted: [1], setNull: [2, 3] } },
      problem: 'Same Emp table. (a) With ON DELETE SET NULL, employee 1 is deleted. What changes? (b) With RESTRICT, can employee 4 be deleted? Can employee 6?',
      steps: ['(a) Delete 1. Its direct reports are 2 and 3: their mgr becomes NULL. Rows 4, 5, 6 are untouched because their managers still exist.', '(b) Employee 4 manages employee 5, so RESTRICT rejects the delete.', 'Employee 6 manages nobody, so it is deleted normally.'],
      answer: '(a) Row 1 deleted, rows 2 and 3 get mgr = NULL. (b) 4 cannot be deleted (5 refers to it); 6 can.', verify: 'SET NULL touches only the direct children, never grandchildren ✓.' },
    { t: 'example', n: '3.3', level: 1, title: 'Entity integrity and key checks on a table',
      engine: { fn: 'keyHolds', args: ['Emp(eid, name, phone)\n1, Asha, 98\nNULL, Ravi, 97\n3, Meena, 98', 'eid'], expect: { possible: true, nullRows: [2], primaryOk: false } },
      problem: 'Emp holds (1, Asha, 98), (NULL, Ravi, 97), (3, Meena, 98). Can eid be the primary key of this data? Could it be a UNIQUE alternate key?',
      steps: ['Uniqueness: the non-NULL eids 1 and 3 differ, so there is no clash.', 'Entity integrity: row 2 has eid NULL, and a primary key may not be NULL.', 'So eid cannot be the primary key of this data; Ravi needs an eid first.', 'As a UNIQUE key it is acceptable, since UNIQUE normally allows NULL.'],
      answer: 'Not as primary key (row 2 breaks entity integrity); acceptable as UNIQUE.', verify: 'Engine: no clashes, NULL in row 2, primary key not OK ✓.' },
    { t: 'p', text: 'Besides these four, a DBMS supports **general constraints**: CHECK conditions on one row (age ≥ 18), **assertions** across tables (rarely implemented), and **triggers** (DB.4) for rules too complex for declarations. Functional dependencies (DB.5) are also constraints, and they are what normalisation is built on.' },
    { t: 'check', id: 's3c', q: { type: 'mcq', q: 'Which operation can never violate referential integrity?', options: ['Inserting a child row', 'Deleting a parent row', 'Deleting a child row', 'Updating a parent’s key'], answer: 2, explain: 'Removing a child row removes a reference; nothing is left pointing nowhere.' } }
  ] },
  { id: 's4', title: '4. Relational algebra I: selection (σ) and projection (π)', level: 1, blocks: [
    { t: 'p', text: '**Relational algebra** is a set of operators that take one or two relations as input and produce a new relation as output. Because the output is again a relation, operators can be nested like arithmetic: π(σ(R)). This property is called **closure**. Relational algebra is **procedural**: an expression says which operations to apply in which order. It is the internal language of every relational DBMS, because the query optimiser turns each SQL query into an algebra expression (a query tree) and then rearranges it to run fast.' },
    { t: 'table', title: 'The operators at a glance', head: ['Operator', 'Symbol', 'Inputs', 'Basic or derived'], rows: [
      ['Selection', 'σ (sigma)', 'one relation', 'basic'],
      ['Projection', 'π (pi)', 'one relation', 'basic'],
      ['Union', '∪', 'two, union-compatible', 'basic'],
      ['Set difference', '−', 'two, union-compatible', 'basic'],
      ['Cartesian product', '×', 'two', 'basic'],
      ['Rename', 'ρ (rho)', 'one relation', 'basic'],
      ['Intersection', '∩', 'two, union-compatible', 'derived: R − (R − S)'],
      ['Joins (theta, equi, natural)', '⋈', 'two', 'derived: σ over ×, then π'],
      ['Outer joins', '⟕ ⟖ ⟗', 'two', 'extended (need NULL)'],
      ['Division', '÷', 'two', 'derived from π, ×, −'],
      ['Assignment', '←', 'one expression', 'notation for naming a temporary result']] },
    { t: 'p', text: 'The six basic operators {σ, π, ∪, −, ×, ρ} form a **complete set**: every other operator of the algebra can be written with them. (Some books list five, leaving out ρ because it only renames.) Unary operators work on one relation: σ, π, ρ. Binary operators work on two: ∪, −, ×, ∩, joins, ÷.' },
    { t: 'p', text: '**Selection σ_{condition}(R)** keeps the tuples of R that satisfy the condition and drops the rest. The condition compares attributes with constants or with each other using =, ≠, <, ≤, >, ≥, and combines comparisons with ∧ (and), ∨ (or) and ¬ (not). Selection keeps **all the columns**, so the degree of the result equals the degree of R, and the number of rows can be anything from 0 to |R|. Think of selection as a **horizontal** cut through the table.' },
    { t: 'p', text: '**Projection π_{attribute list}(R)** keeps only the listed columns, in the listed order, and then **removes duplicate rows**, because the result must be a set. Its degree is the length of the list. Its cardinality is at most |R|, and exactly |R| if the list contains a key (a key never repeats, so nothing collapses). Think of projection as a **vertical** cut.' },
    { t: 'svg', title: 'σ cuts rows, π cuts columns', svg: spSvg, caption: 'Projection on dept turns four values into three rows, because the repeated CS collapses into one tuple.' },
    { t: 'hinglish', text: 'σ (selection) = rows chhaanto (WHERE jaisa). π (projection) = columns chhaanto (SELECT column list jaisa), aur duplicate rows apne aap hat jaati hain. SQL mein duplicates hatane ke liye DISTINCT likhna padta hai.' },
    { t: 'callout', kind: 'warn', text: 'Names clash between SQL and algebra: the algebra’s **selection σ** is SQL’s **WHERE** clause, while SQL’s **SELECT** list is the algebra’s **projection π**. Also, π removes duplicates but SQL’s SELECT keeps them unless you write SELECT DISTINCT.' },
    { t: 'p', text: '**Useful laws** (the optimiser uses them, and exams ask them): selection is **commutative**, σ_{c1}(σ_{c2}(R)) = σ_{c2}(σ_{c1}(R)); a chain of selections can be **cascaded** into one, σ_{c1}(σ_{c2}(R)) = σ_{c1 ∧ c2}(R); a chain of projections keeps only the last (outermost) list, π_{L1}(π_{L2}(R)) = π_{L1}(R) when L1 ⊆ L2; and projection is **not** commutative in general. Selection and projection can swap only when the projection list still contains every attribute the condition uses: π_{name}(σ_{dept=CS}(Student)) is fine, but σ_{dept=CS}(π_{name}(Student)) is an error, because dept is gone after the projection.' },
    { t: 'example', n: '4.1', level: 1, title: 'Names of CS students',
      engine: { fn: 'relAlg', args: ['π[name](σ[dept = \'CS\'](Student))', DB], expect: { text: ['Asha', 'Meena', 'Neha'], degree: 1, cardinality: 3 } },
      problem: 'Write and evaluate the algebra for “names of students in the CS department”.',
      steps: ['Pick the rows first: σ_{dept = ‘CS’}(Student) keeps (1, Asha, CS), (3, Meena, CS), (5, Neha, CS).', 'Then keep only the name column: π_{name}(…).', 'Expression: π_{name}(σ_{dept = ‘CS’}(Student)).', 'Result: Asha, Meena, Neha.'],
      answer: '{Asha, Meena, Neha}: degree 1, cardinality 3.', verify: 'SQL: SELECT name FROM Student WHERE dept = ‘CS’ gives the same three names ✓.' },
    { t: 'example', n: '4.2', level: 1, title: 'A compound condition',
      engine: { fn: 'relAlg', args: ['σ[dept = \'CS\' and roll > 1](Student)', DB], expect: { text: ['3, Meena, CS', '5, Neha, CS'], cardinality: 2 } },
      problem: 'Evaluate σ_{dept = ‘CS’ ∧ roll > 1}(Student).',
      steps: ['Test each tuple against both parts of the condition.', '(1, Asha, CS): CS yes, roll > 1 no → dropped.', '(2, Ravi, EE): not CS → dropped. (4, Kunal, ME): not CS → dropped.', '(3, Meena, CS) and (5, Neha, CS): both parts true → kept.'],
      answer: '{(3, Meena, CS), (5, Neha, CS)}; all three columns are kept.', verify: 'The same as σ_{roll > 1}(σ_{dept = ‘CS’}(Student)), by cascading ✓.' },
    { t: 'example', n: '4.3', level: 1, title: 'Projection removes duplicates',
      engine: { fn: 'relAlg', args: ['π[cid](Enrol)', DB], expect: { text: ['C1', 'C2', 'E1'], cardinality: 3 } },
      problem: 'Enrol has 6 tuples. How many tuples does π_{cid}(Enrol) have, and why not 6?',
      steps: ['The cid column holds C1, C2, E1, C1, C2, C1.', 'A relation is a set, so equal values collapse: C1, C2, E1.', 'cid alone is not a key of Enrol, which is why values repeat.'],
      answer: '3 tuples: C1, C2 and E1.', verify: 'π on a list containing the key (roll, cid) would keep all 6 rows ✓.' },
    { t: 'example', n: '4.4', level: 2, title: 'Bounds for selection and projection',
      engine: { fn: 'raBounds', args: ['select', 200, 0, 5], expect: { degree: 5, min: 0, max: 200 } },
      problem: 'R has 200 tuples and 5 attributes. Give the degree and the smallest and largest cardinality of (a) σ_{c}(R); (b) π_{A,B}(R) where {A, B} is not a key; (c) π_{K,A}(R) where K is the key.',
      steps: ['(a) Selection keeps every column: degree 5. The condition might match nothing or everything: 0 to 200 rows.', '(b) Degree 2. At least 1 row (all tuples could share one (A, B) value) and at most 200 (all different).', '(c) Degree 2. The list contains the key, so no two rows collapse: exactly 200.'],
      answer: '(a) degree 5, 0–200; (b) degree 2, 1–200; (c) degree 2, exactly 200.', verify: 'Projection can never produce more rows than its input ✓.' },
    { t: 'check', id: 's4c', q: { type: 'mcq', q: 'Which operator corresponds to the WHERE clause of SQL?', options: ['π', 'σ', 'ρ', '×'], answer: 1, explain: 'Selection σ filters rows, like WHERE; SELECT’s column list is π.' } }
  ] },
  { id: 's5', title: '5. Relational algebra II: union, intersection and difference', level: 2, blocks: [
    { t: 'p', text: 'The set operations come straight from school mathematics, with one extra condition. R ∪ S, R ∩ S and R − S are allowed only when R and S are **union-compatible** (also called type-compatible): they have the **same degree**, and the i-th attribute of R has the **same domain** as the i-th attribute of S, for every i. The attribute names may differ; by convention the result takes R’s names.' },
    { t: 'list', items: ['**Union R ∪ S:** tuples in R, or in S, or in both; duplicates appear once.', '**Intersection R ∩ S:** tuples in both R and S.', '**Set difference R − S** (also written R \\ S or MINUS): tuples in R that are not in S.'] },
    { t: 'p', text: 'Student ∪ Enrol is not allowed: degrees 3 and 2. π_{roll}(Student) ∪ π_{cid}(Enrol) has degree 1 on both sides, but roll numbers and course codes come from different domains, so it is not meaningful either. Typical correct use: project both sides onto the same kind of column first, then combine.' },
    { t: 'table', title: 'Properties of the set operations', head: ['Property', '∪', '∩', '−'], rows: [
      ['Commutative?', 'yes: R ∪ S = S ∪ R', 'yes', 'no: R − S ≠ S − R'],
      ['Associative?', 'yes', 'yes', 'no'],
      ['Basic or derived?', 'basic', 'derived: R ∩ S = R − (R − S)', 'basic'],
      ['Degree of result', 'degree of R', 'degree of R', 'degree of R'],
      ['Rows (r = |R|, s = |S|)', 'max(r, s) to r + s', '0 to min(r, s)', 'r − s (if r > s, else 0) to r']] },
    { t: 'p', text: '**Why is intersection derived?** Take R and remove from it everything that is not in S: what is left is exactly what is in both. In symbols R ∩ S = R − (R − S). Union cannot be written with the other basic operators, and neither can difference, which is why both are basic. The identity also works the other way: R ∩ S = S − (S − R).' },
    { t: 'callout', kind: 'analogy', text: 'Two class lists: the Science Club and the Maths Club. Union is everyone who is in at least one club (each name once). Intersection is everyone in both clubs. Science − Maths is the Science members who are not in the Maths Club; Maths − Science is a different list.' },
    { t: 'p', text: '**Difference answers “not” and “never” questions.** “Students who have not enrolled in anything” is all students minus enrolled students: π_{roll}(Student) − π_{roll}(Enrol). There is no “not exists” operator in the basic algebra; difference does that job. Make sure both sides are projected onto the same columns first; subtracting relations of different shapes is not allowed.' },
    { t: 'example', n: '5.1', level: 1, title: 'Union of two projections',
      engine: { fn: 'relAlg', args: ['π[title](σ[dept = \'CS\'](Course)) ∪ π[title](σ[cid = \'E1\'](Course))', DB], expect: { text: ['DBMS', 'OS', 'Circuits'], cardinality: 3 } },
      problem: 'Find the titles of courses that are CS courses or have code E1.',
      steps: ['Left: CS courses → DBMS, OS.', 'Right: cid = E1 → Circuits.', 'Both sides have one attribute (title) from the same domain: union-compatible.', 'Union: DBMS, OS, Circuits.'],
      answer: '{DBMS, OS, Circuits}.', verify: 'The same as π_{title}(σ_{dept = ‘CS’ ∨ cid = ‘E1’}(Course)) ✓.' },
    { t: 'example', n: '5.2', level: 2, title: 'Intersection: enrolled in both C1 and C2',
      engine: { fn: 'relAlg', args: ['π[roll](σ[cid = \'C1\'](Enrol)) ∩ π[roll](σ[cid = \'C2\'](Enrol))', DB], expect: { text: ['1', '3'], cardinality: 2 } },
      problem: 'Find the rolls of students enrolled in both C1 and C2. Why is σ_{cid = ‘C1’ ∧ cid = ‘C2’}(Enrol) wrong?',
      steps: ['Rolls in C1: 1, 3, 4. Rolls in C2: 1, 3.', 'Intersection: 1 and 3.', 'The single selection tests one tuple at a time; no tuple has cid equal to both C1 and C2 at once, so it returns the empty set.'],
      answer: 'Rolls 1 and 3. The single σ with ∧ always gives the empty relation.', verify: 'R − (R − S): {1, 3, 4} − {4} = {1, 3} ✓.' },
    { t: 'example', n: '5.3', level: 1, title: 'Difference: students with no enrolment',
      engine: { fn: 'relAlg', args: ['π[roll](Student) − π[roll](Enrol)', DB], expect: { text: ['5'], cardinality: 1 } },
      problem: 'Find the roll numbers of students who are not enrolled in any course.',
      steps: ['All rolls: π_{roll}(Student) = {1, 2, 3, 4, 5}.', 'Enrolled rolls: π_{roll}(Enrol) = {1, 2, 3, 4}.', 'Difference: {5}.', 'To get the name, join back: π_{name}((π_{roll}(Student) − π_{roll}(Enrol)) ⋈ Student) gives Neha.'],
      answer: 'Roll 5 (Neha).', verify: 'π_{roll}(Enrol) − π_{roll}(Student) is empty, because every enrolled roll is a student (referential integrity) ✓.' },
    { t: 'example', n: '5.4', level: 2, title: 'C1 but not C2',
      engine: { fn: 'relAlg', args: ['π[roll](σ[cid = \'C1\'](Enrol)) − π[roll](σ[cid = \'C2\'](Enrol))', DB], expect: { text: ['4'] } },
      problem: 'Which students take C1 but not C2?',
      steps: ['Rolls in C1: {1, 3, 4}.', 'Rolls in C2: {1, 3}.', '{1, 3, 4} − {1, 3} = {4}.'],
      answer: 'Roll 4 (Kunal).', verify: 'Reversing the order, {1, 3} − {1, 3, 4} = ∅, which shows difference is not commutative ✓.' },
    { t: 'example', n: '5.5', level: 2, title: 'Size bounds of the set operations',
      engine: { fn: 'raBounds', args: ['union', 10, 4, 3, 3], expect: { min: 10, max: 14 } },
      problem: 'R and S are union-compatible with 10 and 4 tuples. Give the smallest and largest cardinality of R ∪ S, R ∩ S and R − S.',
      steps: ['R ∪ S: smallest when S ⊆ R, so 10 = max(10, 4); largest when they share nothing, 10 + 4 = 14.', 'R ∩ S: from 0 (nothing shared) to 4 = min(10, 4) (S inside R).', 'R − S: smallest when all of S is in R, 10 − 4 = 6; largest when nothing is shared, 10.'],
      answer: '∪: 10 to 14; ∩: 0 to 4; −: 6 to 10.', verify: '|R ∪ S| = |R| + |S| − |R ∩ S|: 14 − 0 = 14 and 14 − 4 = 10 ✓.' },
    { t: 'check', id: 's5c', q: { type: 'mcq', q: 'Which pair is always union-compatible?', options: ['Student and Enrol', 'π_{roll}(Student) and π_{roll}(Enrol)', 'π_{name}(Student) and π_{cid}(Enrol)', 'Student and Course × Enrol'], answer: 1, explain: 'Same degree (1) and the same domain (roll numbers).' } }
  ] },
  { id: 's6', title: '6. Relational algebra III: Cartesian product and rename', level: 2, blocks: [
    { t: 'p', text: '**Cartesian product R × S** (also called cross product or cross join) pairs **every** tuple of R with **every** tuple of S. If R has degree m and cardinality r, and S has degree n and cardinality s, then R × S has **degree m + n** and **cardinality r × s**. The two relations need not be union-compatible. If both have an attribute with the same name, the result keeps both, qualified by the relation name: Student.dept and Course.dept.' },
    { t: 'p', text: 'On its own, × rarely answers a question: Student × Course pairs Asha with Thermo just as happily as with DBMS. Its real job is to be the first step of a join: **put everything side by side, then select the pairs that belong together**. σ_{Student.roll = Enrol.roll}(Student × Enrol) keeps only the pairs where the student and the enrolment are about the same roll, which is exactly the join of section 7.' },
    { t: 'formula', name: 'Size of a Cartesian product', html: 'degree(R × S) = m + n<br>|R × S| = r × s<br>|R × S × T| = r × s × t', vars: [['m, n', 'degrees of R and S'], ['r, s, t', 'cardinalities of R, S and T']] },
    { t: 'p', text: '**Rename ρ.** ρ_{T}(R) gives the result the name T; ρ_{T(B1, …, Bn)}(R) also renames the attributes. Rename is needed in two situations: (1) when a relation must be used **twice** in one query, as when comparing students with other students, because Student × Student would have two attributes called roll and no way to say which is which; (2) to make attribute names match, for example before a natural join or a union. The assignment arrow ← is related notation: Temp ← σ_{dept = ‘CS’}(Student) stores a partial result under a name, so long queries can be written step by step.' },
    { t: 'hinglish', text: 'R × S mein R ki har row S ki har row ke saath judti hai: columns jud jaate hain (m + n) aur rows guna ho jaati hain (r × s). ρ (rename) se table ya column ka naya naam rakhte hain, khaas kar jab ek hi table ko query mein do baar use karna ho (self-join).' },
    { t: 'example', n: '6.1', level: 1, title: 'Size of Student × Course',
      engine: { fn: 'relAlg', args: ['Student × Course', DB], expect: { degree: 6, cardinality: 20 } },
      problem: 'How many columns and rows does Student × Course have? Name the columns.',
      steps: ['Degree: 3 + 3 = 6.', 'Cardinality: 5 × 4 = 20.', 'Both have dept, so the columns are roll, name, Student.dept, cid, title, Course.dept.'],
      answer: '6 columns and 20 rows.', verify: 'Every one of the 5 students appears with each of the 4 courses: 5 × 4 = 20 ✓.' },
    { t: 'example', n: '6.2', level: 2, title: 'Selection over a product is a join',
      engine: { fn: 'relAlg', args: ['σ[Student.roll = Enrol.roll](Student × Enrol)', DB], expect: { degree: 5, cardinality: 6 } },
      problem: 'Evaluate σ_{Student.roll = Enrol.roll}(Student × Enrol): how many rows are built first, and how many survive?',
      steps: ['Product: 5 × 6 = 30 rows, 3 + 2 = 5 columns.', 'Keep a pair only when both roll values agree.', 'Each Enrol row matches exactly one student (roll is Student’s key and Enrol.roll is a foreign key), so 6 pairs survive.', 'The result still has both roll columns: degree 5.'],
      answer: '30 rows are built and 6 survive, with 5 columns.', verify: 'This is the equi-join Student ⋈_{Student.roll = Enrol.roll} Enrol ✓.' },
    { t: 'example', n: '6.3', level: 3, title: 'Rename for a self-join: pairs in the same department',
      engine: { fn: 'relAlg', args: ['π[A.name, B.name](σ[A.dept = B.dept and A.roll < B.roll](ρ[A](Student) × ρ[B](Student)))', DB], expect: { text: ['Asha, Meena', 'Asha, Neha', 'Meena, Neha'], cardinality: 3 } },
      problem: 'List every pair of different students in the same department, each pair once.',
      steps: ['Use Student twice, renamed A and B: ρ_{A}(Student) × ρ_{B}(Student) has 5 × 5 = 25 rows.', 'Same department: A.dept = B.dept.', 'Different students, each pair once: A.roll < B.roll (this drops (Asha, Asha) and keeps only one of (Asha, Meena) and (Meena, Asha)).', 'Only CS has more than one student: rolls 1, 3, 5, giving 3 pairs.', 'Project: π_{A.name, B.name}.'],
      answer: '(Asha, Meena), (Asha, Neha), (Meena, Neha).', verify: '3 CS students give C(3, 2) = 3 pairs; EE and ME have one student each, so 0 pairs ✓.' },
    { t: 'example', n: '6.4', level: 1, title: 'Sizes of a three-way product',
      engine: { fn: 'raBounds', args: ['cross', 30, 8, 4, 3], expect: { degree: 7, min: 240, max: 240 } },
      problem: 'R has 4 attributes and 30 tuples, S has 3 attributes and 8 tuples, T has 2 attributes and 5 tuples. Find the degree and cardinality of R × S and of R × S × T.',
      steps: ['R × S: degree 4 + 3 = 7; cardinality 30 × 8 = 240.', 'R × S × T: degree 7 + 2 = 9; cardinality 240 × 5 = 1,200.'],
      answer: 'R × S: 7 and 240. R × S × T: 9 and 1,200.', verify: 'A product never removes rows: exact sizes, not ranges ✓.' },
    { t: 'callout', kind: 'tip', text: 'If either relation is empty, R × S is empty (r × 0 = 0). This is why a join with an empty table gives nothing, a classic trick question.' },
    { t: 'check', id: 's6c', q: { type: 'mcq', q: 'R(A, B, C) has 12 tuples and S(D, E) has 5. The degree and cardinality of R × S are:', options: ['5 and 17', '5 and 60', '6 and 60', '3 and 17'], answer: 1, explain: '3 + 2 = 5 columns; 12 × 5 = 60 rows.' } }
  ] },
  { id: 's7', title: '7. Joins: theta, equi, natural and outer joins', level: 3, blocks: [
    { t: 'p', text: 'A **join** combines related tuples from two relations. It is the most used and the most asked operator. All joins are built from × followed by σ (and, for the natural join, π), but they get their own symbol ⋈ because they are so common and because a DBMS can compute them far faster than by building the whole product.' },
    { t: 'table', title: 'The kinds of join', head: ['Join', 'Notation', 'Definition', 'Columns in the result'], rows: [
      ['Theta join', 'R ⋈_{θ} S', 'σ_{θ}(R × S), θ any condition with =, <, >, ≤, ≥, ≠', 'all columns of both'],
      ['Equi-join', 'R ⋈_{R.A = S.B} S', 'a theta join whose condition uses only =', 'all columns of both (the equal pair appears twice)'],
      ['Natural join', 'R ⋈ S', 'equi-join on **all** attributes with the same name, then keep one copy of each', 'common columns once'],
      ['Left outer join', 'R ⟕ S', 'natural (or theta) join plus unmatched R tuples padded with NULL', 'as for the join'],
      ['Right outer join', 'R ⟖ S', 'join plus unmatched S tuples padded with NULL', 'as for the join'],
      ['Full outer join', 'R ⟗ S', 'join plus unmatched tuples of both sides', 'as for the join'],
      ['Semi-join', 'R ⋉ S', 'tuples of R that match some tuple of S (only R’s columns)', 'R’s columns']] },
    { t: 'p', text: '**Natural join step by step.** (1) Find the attributes with the same name in both relations. (2) Form R × S. (3) Keep the pairs that agree on all those common attributes. (4) Remove the duplicate copies of the common columns. If R and S have **no** common attribute, the natural join is just R × S. If they have **all** attributes in common, it is R ∩ S. Degree of R ⋈ S = m + n − (number of common attributes).' },
    { t: 'example', n: '7.1', level: 1, title: 'Natural join of Student and Enrol',
      engine: { fn: 'relAlg', args: ['Student ⋈ Enrol', DB], expect: { degree: 4, cardinality: 6, text: ['1, Asha, CS, C1', '1, Asha, CS, C2', '2, Ravi, EE, E1', '3, Meena, CS, C1', '3, Meena, CS, C2', '4, Kunal, ME, C1'] } },
      problem: 'Evaluate Student ⋈ Enrol.',
      steps: ['Common attribute: roll only.', 'Match each Enrol tuple with the student of the same roll.', '(1, C1) and (1, C2) both match Asha; (2, E1) matches Ravi; (3, C1) and (3, C2) match Meena; (4, C1) matches Kunal.', 'Neha (roll 5) matches nothing and disappears.', 'Columns: roll (once), name, dept, cid: degree 3 + 2 − 1 = 4.'],
      answer: '6 tuples with columns roll, name, dept, cid; Neha is not in the result.', verify: 'Each Enrol row has exactly one matching student, so |result| = |Enrol| = 6 ✓.' },
    { t: 'example', n: '7.2', level: 2, title: 'A theta join with an extra condition',
      engine: { fn: 'relAlg', args: ['Student ⋈[Student.roll = Enrol.roll and Enrol.cid = \'C1\'] Enrol', DB], expect: { degree: 5, cardinality: 3 } },
      problem: 'Evaluate Student ⋈_{Student.roll = Enrol.roll ∧ Enrol.cid = ‘C1’} Enrol. How does it differ from the natural join?',
      steps: ['The condition keeps pairs with the same roll and course C1.', 'Enrolments in C1: rolls 1, 3, 4 → Asha, Meena, Kunal.', 'A theta join keeps both roll columns: degree 3 + 2 = 5.'],
      answer: '3 tuples (Asha, Meena, Kunal with C1) and 5 columns, because Student.roll and Enrol.roll are both kept.', verify: 'Natural join followed by σ_{cid = ‘C1’} gives the same 3 students but only 4 columns ✓.' },
    { t: 'p', text: '**The natural-join trap.** The natural join matches **every** pair of same-named attributes, whether or not you meant it. Student and Course both have dept. So Student ⋈ Enrol ⋈ Course matches on roll, on cid **and on dept**. A student who takes a course of another department, such as Kunal (ME) in C1 (CS), silently disappears. The cure is to project away (or rename) the unwanted common attribute before joining, or to use an explicit equi-join condition.' },
    { t: 'example', n: '7.3', level: 3, title: 'The unintended common attribute',
      engine: { fn: 'relAlg', args: ['π[name, title](Student ⋈ Enrol ⋈ Course)', DB], expect: { cardinality: 5 } },
      problem: 'A student wants “each student’s name with the title of each course they take” and writes π_{name, title}(Student ⋈ Enrol ⋈ Course). How many rows come back, which one is missing, and how is it fixed?',
      steps: ['Student ⋈ Enrol gives 6 rows with columns roll, name, dept, cid.', 'Joining with Course(cid, title, dept) matches on cid **and** dept.', 'Kunal’s row has dept ME but course C1 has dept CS, so it fails the dept test and is dropped.', 'Result: 5 rows; (Kunal, DBMS) is missing.', 'Fix: join with π_{cid, title}(Course) instead, so dept is not a common attribute.'],
      answer: '5 rows; (Kunal, DBMS) is lost. Writing π_{name, title}(Student ⋈ Enrol ⋈ π_{cid, title}(Course)) gives all 6.', verify: 'Example 7.4 checks the fixed query ✓.' },
    { t: 'example', n: '7.4', level: 2, title: 'The fixed query',
      engine: { fn: 'relAlg', args: ['π[name, title](Student ⋈ Enrol ⋈ π[cid, title](Course))', DB], expect: { cardinality: 6, text: ['Asha, DBMS', 'Asha, OS', 'Ravi, Circuits', 'Meena, DBMS', 'Meena, OS', 'Kunal, DBMS'] } },
      problem: 'Evaluate π_{name, title}(Student ⋈ Enrol ⋈ π_{cid, title}(Course)).',
      steps: ['Student ⋈ Enrol: 6 rows (Example 7.1).', 'Join with π_{cid, title}(Course) on cid only.', 'Each enrolment gets its course title: C1 → DBMS, C2 → OS, E1 → Circuits.', 'Project name and title.'],
      answer: '(Asha, DBMS), (Asha, OS), (Ravi, Circuits), (Meena, DBMS), (Meena, OS), (Kunal, DBMS).', verify: 'One row per enrolment, 6 in all, matching |Enrol| = 6 ✓.' },
    { t: 'p', text: '**Outer joins keep the unmatched rows.** In an inner join a tuple with no partner disappears, as Neha did. Often we want it kept: “list every student with their courses, including students with none”. The **left outer join** R ⟕ S keeps every tuple of R; where it has no partner, S’s columns are filled with **NULL**. The **right outer join** keeps every tuple of S. The **full outer join** keeps both. Outer joins are not part of Codd’s original algebra; they are an **extension** that needs NULL.' },
    { t: 'svg', title: 'Inner and outer joins', svg: joinSvg, caption: 'R ⟕ S ⊇ R ⋈ S, and R ⟗ S contains both one-sided outer joins.' },
    { t: 'example', n: '7.5', level: 2, title: 'Left outer join keeps Neha',
      engine: { fn: 'relAlg', args: ['π[name, cid](Student ⟕ Enrol)', DB], expect: { cardinality: 7, text: ['Asha, C1', 'Asha, C2', 'Ravi, E1', 'Meena, C1', 'Meena, C2', 'Kunal, C1', 'Neha, NULL'] } },
      problem: 'Evaluate π_{name, cid}(Student ⟕ Enrol).',
      steps: ['The inner join gives the 6 matched rows of Example 7.1.', 'Neha has no partner in Enrol; the left outer join keeps her with cid = NULL.', 'Project name and cid: 7 rows.'],
      answer: '7 rows: the 6 enrolments plus (Neha, NULL).', verify: '|R ⟕ S| = |R ⋈ S| + unmatched R rows = 6 + 1 = 7 ✓.' },
    { t: 'example', n: '7.6', level: 3, title: 'Full outer join keeps both kinds of orphan',
      engine: { fn: 'relAlg', args: ['π[name, title]((π[roll, name](Student) ⟗ Enrol) ⟗ π[cid, title](Course))', DB], expect: { cardinality: 8 } },
      problem: 'Evaluate π_{name, title}((π_{roll, name}(Student) ⟗ Enrol) ⟗ π_{cid, title}(Course)). Which rows have NULLs?',
      steps: ['First ⟗ on roll: 6 matched rows + Neha with cid NULL = 7.', 'Second ⟗ on cid: the 6 enrolments get their titles; Neha’s NULL cid matches no course and stays with title NULL.', 'Thermo (M1) has no enrolment; the full outer join keeps it with roll and name NULL.', 'Total: 6 + 1 + 1 = 8 rows.'],
      answer: '8 rows; (Neha, NULL) and (NULL, Thermo) carry NULLs.', verify: 'A left outer join would lose Thermo and a right outer join would lose Neha; only ⟗ keeps both ✓.' },
    { t: 'example', n: '7.7', level: 2, title: 'How many rows can a join produce?',
      engine: { fn: 'raBounds', args: ['join-fk', 600, 40, 4, 3, 1], expect: { min: 600, max: 600, degree: 6 } },
      problem: 'Emp (600 tuples, 4 attributes) has a NOT NULL foreign key did referencing Dept (40 tuples, 3 attributes) whose key is did. Find the degree and the number of rows of Emp ⋈ Dept. What if did in Emp were allowed to be NULL?',
      steps: ['Common attribute: did, so degree = 4 + 3 − 1 = 6.', 'did is Dept’s key, so each Emp row matches at most one Dept row.', 'did is a NOT NULL foreign key, so each Emp row matches at least one.', 'So exactly 600 rows.', 'If did could be NULL, rows with NULL match nothing: anywhere from 0 to 600 rows.'],
      answer: 'Degree 6, exactly 600 rows; with NULLs allowed, 0 to 600.', verify: 'Without any key information the range would be 0 to 600 × 40 = 24,000 ✓.' },
    { t: 'check', id: 's7c', q: { type: 'mcq', q: 'R(A, B, C) and S(B, C, D) have two common attributes. The degree of R ⋈ S is:', options: ['6', '5', '4', '2'], answer: 2, explain: '3 + 3 − 2 = 4: A, B, C, D.' } }
  ] },
  { id: 's8', title: '8. Division: answering “for all” questions', level: 3, blocks: [
    { t: 'p', text: 'Some questions contain the words **all** or **every**: “students enrolled in **every** CS course”, “suppliers who supply **all** red parts”. None of σ, π or ⋈ answers them directly, because each looks at one combination at a time. The **division** operator ÷ does.' },
    { t: 'p', text: '**Definition.** Let R have attributes X ∪ Y and S have attributes Y (S’s attributes are a subset of R’s). Then **R ÷ S** is the set of tuples x over the attributes X such that **for every** tuple y in S, the combined tuple (x, y) is in R. In words: keep an x only if it is paired in R with **all** of S. The result has the attributes of R that are **not** in S, so its degree is degree(R) − degree(S).' },
    { t: 'svg', title: 'Division step by step', svg: divSvg, caption: 'Rolls 1 and 3 are paired with both C1 and C2; roll 4 has only C1 and roll 2 has neither, so they are not in the answer.' },
    { t: 'callout', kind: 'analogy', text: 'A teacher has a checklist of required assignments (S) and a register of who submitted what (R). R ÷ S is the list of students who ticked **every** box on the checklist. Submitting extra work does not hurt; missing even one item removes you.' },
    { t: 'p', text: '**Division from the basic operators.** Division is derived; with the six basic operators it is written in three steps. Think of it as “all candidates minus the ones that miss something”:' },
    { t: 'steps', title: 'R(X, Y) ÷ S(Y) with basic operators', items: ['Candidates: T1 ← π_{X}(R) (every x that appears at all).', 'Every pairing that would be needed: T1 × S.', 'Pairings that are missing from R: (T1 × S) − R.', 'Candidates that miss at least one: T2 ← π_{X}((T1 × S) − R).', 'Answer: T1 − T2.'] },
    { t: 'formula', name: 'Division', html: 'R ÷ S = π<sub>X</sub>(R) − π<sub>X</sub>( (π<sub>X</sub>(R) × S) − R )<br>degree(R ÷ S) = degree(R) − degree(S)<br>|R ÷ S| ≤ ⌊|R| ÷ |S|⌋ &nbsp; (S not empty)', vars: [['X', 'attributes of R that are not in S'], ['Y', 'attributes of S (also in R)']] },
    { t: 'p', text: 'Why at most ⌊|R| ÷ |S|⌋ answers? Each x in the answer needs |S| different tuples of R (one for each y), and these tuples are different for different x. So the number of answers times |S| cannot exceed |R|. Division also satisfies (R ÷ S) × S ⊆ R, which is a good way to check an answer, in the same way that quotient × divisor ≤ dividend in arithmetic.' },
    { t: 'example', n: '8.1', level: 2, title: 'Students enrolled in every CS course',
      engine: { fn: 'relAlg', args: ['Enrol ÷ π[cid](σ[dept = \'CS\'](Course))', DB], expect: { text: ['1', '3'], degree: 1 } },
      problem: 'Find the rolls of students who are enrolled in every CS course.',
      steps: ['Divisor: π_{cid}(σ_{dept = ‘CS’}(Course)) = {C1, C2}.', 'Dividend: Enrol(roll, cid); the answer has the attribute roll.', 'Roll 1: C1 ✓, C2 ✓ → keep. Roll 2: neither → drop.', 'Roll 3: C1 ✓, C2 ✓ → keep. Roll 4: C1 only → drop.'],
      answer: 'Rolls 1 and 3 (Asha and Meena).', verify: '(R ÷ S) × S = {(1, C1), (1, C2), (3, C1), (3, C2)}, all four are in Enrol ✓.' },
    { t: 'example', n: '8.2', level: 3, title: 'The same answer with basic operators only',
      engine: { fn: 'relAlg', args: ['π[roll](Enrol) − π[roll]((π[roll](Enrol) × π[cid](σ[dept = \'CS\'](Course))) − Enrol)', DB], expect: { text: ['1', '3'] } },
      problem: 'Compute Example 8.1 again without ÷.',
      steps: ['T1 = π_{roll}(Enrol) = {1, 2, 3, 4}.', 'T1 × {C1, C2} = 8 pairs: (1, C1), (1, C2), (2, C1), (2, C2), (3, C1), (3, C2), (4, C1), (4, C2).', 'Remove the pairs that are in Enrol: left with (2, C1), (2, C2), (4, C2), the missing pairings.', 'T2 = π_{roll} of those = {2, 4}: the students who miss something.', 'T1 − T2 = {1, 3}.'],
      answer: '{1, 3}, the same as with ÷.', verify: 'Both forms give the same relation, which shows ÷ adds no new power to the algebra ✓.' },
    { t: 'example', n: '8.3', level: 2, title: 'Names, and dividing by all courses',
      engine: { fn: 'relAlg', args: ['Enrol ÷ π[cid](Course)', DB], expect: { cardinality: 0 } },
      problem: '(a) Write the names of students enrolled in every CS course. (b) Who is enrolled in every course of the college?',
      steps: ['(a) Join the rolls from Example 8.1 with Student and project the name: π_{name}((Enrol ÷ π_{cid}(σ_{dept = ‘CS’}(Course))) ⋈ Student) = {Asha, Meena}.', '(b) Divisor π_{cid}(Course) = {C1, C2, E1, M1}.', 'Nobody has 4 enrolments; the most is 2 (rolls 1 and 3).', 'So nobody qualifies: the result is empty.'],
      answer: '(a) Asha and Meena. (b) Nobody: Enrol ÷ π_{cid}(Course) is the empty relation.', verify: 'Thermo (M1) has no enrolment at all, so no student can be paired with it ✓.' },
    { t: 'example', n: '8.4', level: 2, title: 'Size of a quotient',
      engine: { fn: 'raBounds', args: ['divide', 100, 5, 2, 1], expect: { degree: 1, min: 0, max: 20 } },
      problem: 'R(A, B) has 100 tuples and S(B) has 5 tuples. What are the degree and the largest possible cardinality of R ÷ S?',
      steps: ['Degree = 2 − 1 = 1 (attribute A).', 'Each answer value of A needs 5 tuples of R, one for each B in S.', '100 ÷ 5 = 20 answers at most.', 'At least 0 (no A is paired with all five).'],
      answer: 'Degree 1; between 0 and 20 tuples.', verify: '20 answers × 5 = 100 tuples, exactly all of R, so 20 is reachable ✓.' },
    { t: 'callout', kind: 'warn', text: 'Division questions often hide behind words like “has taken all”, “supplies every”, “visited each”. If the English says “at least one”, use a join; if it says “all”, use division; if it says “none”, use difference.' },
    { t: 'check', id: 's8c', q: { type: 'mcq', q: 'R(A, B, C, D) ÷ S(C, D) has which attributes?', options: ['C, D', 'A, B', 'A, B, C, D', 'A only'], answer: 1, explain: 'The result keeps the attributes of R that are not in S.' } }
  ] },
  { id: 's9', title: '9. Writing queries in relational algebra, and query trees', level: 3, blocks: [
    { t: 'p', text: 'Writing algebra for an English question is a skill, like solving word problems in mathematics. A fixed method works for nearly every exam question.' },
    { t: 'steps', title: 'Method for writing a relational algebra query', items: ['Underline what must be **output** (the final π list) and the **conditions** (the σ conditions).', 'List the relations that hold those attributes, and the relations that **link** them (for example Enrol links Student and Course).', 'Join them, checking every common attribute name (watch for the natural-join trap of section 7).', 'Apply selections, as early as possible.', 'Look for the key words: **all/every** → ÷; **not/never/no** → −; **both** → ∩ or a self-join; **at least two** → self-join with ρ; **only** → “all of them minus those with something else”.', 'Project the output attributes last.', 'Check the answer on a tiny instance, the way every example in this chapter does.'] },
    { t: 'p', text: 'A **query tree** draws the expression with the base relations as leaves and the operators as inner nodes. The DBMS evaluates it from the leaves up. Two different trees that always give the same result are **equivalent**, and the **query optimiser** chooses the cheapest one. Its main rules of thumb (heuristics): push selections down as far as possible; push projections down to drop unneeded columns early; replace σ over × with a join; perform the most selective join first.' },
    { t: 'svg', title: 'A query tree', svg: treeSvg, caption: 'π_{name, title}((σ_{dept = ‘CS’}(Student) ⋈ Enrol) ⋈ π_{cid, title}(Course)), evaluated from the leaves to the root.' },
    { t: 'example', n: '9.1', level: 2, title: 'Names of students who take DBMS',
      engine: { fn: 'relAlg', args: ['π[name](Student ⋈ Enrol ⋈ σ[title = \'DBMS\'](π[cid, title](Course)))', DB], expect: { text: ['Asha', 'Meena', 'Kunal'] } },
      problem: 'Write and evaluate: names of students enrolled in the course titled DBMS.',
      steps: ['Output: name (Student). Condition: title = ‘DBMS’ (Course). Link: Enrol.', 'Select early: σ_{title = ‘DBMS’}(π_{cid, title}(Course)) = {(C1, DBMS)} (dept projected away to avoid the trap).', 'Join with Enrol on cid: rolls 1, 3, 4.', 'Join with Student on roll and project name.'],
      answer: 'π_{name}(Student ⋈ Enrol ⋈ σ_{title = ‘DBMS’}(π_{cid, title}(Course))) = {Asha, Meena, Kunal}.', verify: 'Kunal is included because the dept trap was avoided ✓.' },
    { t: 'example', n: '9.2', level: 2, title: 'Courses that nobody takes',
      engine: { fn: 'relAlg', args: ['π[title](π[cid, title](Course) ⋈ (π[cid](Course) − π[cid](Enrol)))', DB], expect: { text: ['Thermo'] } },
      problem: 'Find the titles of courses with no enrolment.',
      steps: ['“No enrolment” is a “not” question → difference.', 'All course codes − enrolled codes: {C1, C2, E1, M1} − {C1, C2, E1} = {M1}.', 'Join back to Course to get the title, without dept: π_{title}(π_{cid, title}(Course) ⋈ {M1}).'],
      answer: '{Thermo}.', verify: 'Thermo appears with NULL students in the full outer join of Example 7.6 ✓.' },
    { t: 'example', n: '9.3', level: 3, title: 'Students who take only C1',
      engine: { fn: 'relAlg', args: ['π[name](Student ⋈ (π[roll](Enrol) − π[roll](σ[cid <> \'C1\'](Enrol))))', DB], expect: { text: ['Kunal'] } },
      problem: 'Find the names of students whose only course is C1.',
      steps: ['“Only C1” = enrolled in something, and in nothing other than C1.', 'Students with some course other than C1: π_{roll}(σ_{cid ≠ ‘C1’}(Enrol)) = {1, 2, 3}.', 'All enrolled students minus those: {1, 2, 3, 4} − {1, 2, 3} = {4}.', 'Join with Student for the name.'],
      answer: '{Kunal}.', verify: 'Kunal’s only Enrol row is (4, C1) ✓. Neha takes nothing, so she is correctly excluded by starting from π_{roll}(Enrol), not π_{roll}(Student).' },
    { t: 'example', n: '9.4', level: 3, title: 'At least two courses, with a self-join',
      engine: { fn: 'relAlg', args: ['π[A.roll](σ[A.roll = B.roll and A.cid <> B.cid](ρ[A](Enrol) × ρ[B](Enrol)))', DB], expect: { text: ['1', '3'] } },
      problem: 'Without counting (the basic algebra has no COUNT), find the rolls of students enrolled in at least two different courses.',
      steps: ['Pair each enrolment with every enrolment: ρ_{A}(Enrol) × ρ_{B}(Enrol).', 'Keep pairs of the same student with different courses: A.roll = B.roll ∧ A.cid ≠ B.cid.', 'Rolls 1 (C1, C2) and 3 (C1, C2) survive; rolls 2 and 4 have one course each and never pass A.cid ≠ B.cid.', 'Project A.roll.'],
      answer: 'Rolls 1 and 3.', verify: '“At least three” needs three copies with three ≠ conditions, which shows why SQL’s COUNT is so useful ✓.' },
    { t: 'p', text: '**Equivalent expressions.** Example 9.1 could also be written π_{name}(σ_{title = ‘DBMS’}(Student ⋈ Enrol ⋈ π_{cid, title}(Course))), with the selection at the top. The answer is the same, but this tree first builds all 6 joined rows and then throws away 3. On a real college with 20,000 enrolments the early selection saves most of the work. This is why “push selections down” is the optimiser’s first rule.' },
    { t: 'lab', lab: 'relalg', name: 'Relational algebra lab', text: 'Type any relational algebra query (σ, π, ρ, ∪, ∩, −, ×, ⋈, ⟕, ⟖, ⟗, ÷, or the words select, project, join, divide) on the Student–Course–Enrol database, or on your own tables, and the lab shows the result with its degree, cardinality and every step. It also counts super keys, gives result-size bounds and traces CASCADE, SET NULL and RESTRICT.' },
    { t: 'check', id: 's9c', q: { type: 'mcq', q: 'Which optimisation rule is applied first by most query optimisers?', options: ['Do Cartesian products first', 'Push selections down towards the leaves', 'Project all columns at the end', 'Replace joins with products'], answer: 1, explain: 'Filtering early keeps intermediate results small.' } }
  ] },
  { id: 's10', title: '10. Relational calculus: tuple (TRC) and domain (DRC)', level: 3, blocks: [
    { t: 'p', text: 'Relational algebra says **how** to get the answer, step by step: it is **procedural**. **Relational calculus** says only **what** the answer must satisfy, using predicate logic, and leaves the “how” to the DBMS: it is **non-procedural** (declarative). SQL feels like calculus: you describe the rows you want, not the order of operations. Calculus comes in two forms, depending on what its variables stand for.' },
    { t: 'p', text: '**Tuple relational calculus (TRC).** Variables range over **tuples**. A query has the form **{ t | P(t) }**: “the set of all tuples t for which the formula P(t) is true”. Inside P we may write t ∈ R (t is a tuple of R), t.A (the A value of t), comparisons, ∧, ∨, ¬, ⇒, and the quantifiers **∃** (there exists) and **∀** (for all). Examples on our database:' },
    { t: 'list', items: ['CS students: { t | t ∈ Student ∧ t.dept = ‘CS’ }. (This is σ.)', 'Their names only: { t.name | t ∈ Student ∧ t.dept = ‘CS’ }, or formally { t | ∃s ∈ Student (s.dept = ‘CS’ ∧ t.name = s.name) }. (This is π σ.)', 'Names of students enrolled in some course: { t.name | t ∈ Student ∧ ∃e ∈ Enrol (e.roll = t.roll) }. (∃ = a join.)', 'Students with no enrolment: { t | t ∈ Student ∧ ¬∃e ∈ Enrol (e.roll = t.roll) }. (¬∃ = a difference.)', 'Students in every CS course: { t | t ∈ Student ∧ ∀c ∈ Course (c.dept = ‘CS’ ⇒ ∃e ∈ Enrol (e.roll = t.roll ∧ e.cid = c.cid)) }. (∀ = division.)'] },
    { t: 'p', text: '**Free and bound variables.** In { t | … }, t is **free**: it is the variable whose values form the answer. A variable introduced by ∃ or ∀, such as e above, is **bound**: it exists only inside its quantifier. The only free variable in a TRC query must be the one on the left of the bar.' },
    { t: 'p', text: '**Domain relational calculus (DRC).** Variables range over **attribute values** (domain elements), one variable per column. A query has the form **{ ⟨x₁, x₂, …, xₙ⟩ | P(x₁, …, xₙ) }**. CS students: { ⟨r, n, d⟩ | ⟨r, n, d⟩ ∈ Student ∧ d = ‘CS’ }. Names of students in C1: { ⟨n⟩ | ∃r ∃d (⟨r, n, d⟩ ∈ Student ∧ ⟨r, ‘C1’⟩ ∈ Enrol) }. The shared variable r does the work of the join condition. **QBE** (Query By Example, IBM, 1970s; the grid in MS Access) is built on DRC: you fill example values into column cells.' },
    { t: 'hinglish', text: 'Algebra batata hai kaise (pehle σ, phir ⋈, phir π). Calculus sirf batata hai kya chahiye (“aise saare t jinke liye ye shart sach ho”). TRC mein variable poori row hoti hai, DRC mein har column ka alag variable. ∃ = join, ¬∃ = difference, ∀ = division.' },
    { t: 'p', text: '**Safe expressions.** Calculus can write queries with infinite answers. { t | ¬(t ∈ Student) } means “every tuple that is not a student”, which includes every possible combination of every possible value: an infinite set. Such a query is **unsafe**. A calculus expression is **safe** if every value in its answer comes from the **active domain** of the expression: the constants written in it and the values present in the relations it mentions. Only safe expressions are allowed.' },
    { t: 'p', text: '**Relational completeness (Codd’s theorem, 1972).** Relational algebra, **safe** tuple relational calculus and **safe** domain relational calculus have exactly the **same expressive power**: any query in one can be written in the others. A query language that can express every query of relational algebra is called **relationally complete**. SQL is relationally complete, and goes further with aggregates, grouping, ordering and (in modern SQL) recursion. Neither pure algebra nor calculus can compute a **transitive closure**, for example “all bosses above an employee at any level”, because that needs repetition of unknown length.' },
    { t: 'table', title: 'Algebra and calculus compared', head: ['Feature', 'Relational algebra', 'Tuple calculus', 'Domain calculus'], rows: [
      ['Style', 'procedural (how)', 'non-procedural (what)', 'non-procedural (what)'],
      ['Variables range over', '(no variables; operators on relations)', 'tuples', 'attribute values'],
      ['Query form', 'expression of operators', '{ t | P(t) }', '{ ⟨x₁, …, xₙ⟩ | P }'],
      ['Language built on it', 'internal query plans; SQL partly', 'SQL, QUEL (Ingres)', 'QBE (MS Access grid)'],
      ['Expressive power', 'equal (Codd’s theorem)', 'equal, when safe', 'equal, when safe']] },
    { t: 'example', n: '10.1', level: 2, title: 'From TRC with ∃ to algebra',
      engine: { fn: 'relAlg', args: ['π[name](σ[dept = \'CS\'](Student) ⋈ Enrol)', DB], expect: { text: ['Asha', 'Meena'] } },
      problem: 'Translate and evaluate { t.name | t ∈ Student ∧ t.dept = ‘CS’ ∧ ∃e ∈ Enrol (e.roll = t.roll) }.',
      steps: ['t ∈ Student ∧ t.dept = ‘CS’ → σ_{dept = ‘CS’}(Student) = Asha, Meena, Neha.', '∃e ∈ Enrol (e.roll = t.roll) → keep only students who have a matching Enrol tuple: a join on roll.', 'Neha has no enrolment and drops out.', 't.name → π_{name}.'],
      answer: 'π_{name}(σ_{dept = ‘CS’}(Student) ⋈ Enrol) = {Asha, Meena}.', verify: 'Asha and Meena each have Enrol rows; Neha has none ✓.' },
    { t: 'example', n: '10.2', level: 2, title: 'From ¬∃ to difference',
      engine: { fn: 'relAlg', args: ['π[name](Student) − π[name](Student ⋈ Enrol)', DB], expect: { text: ['Neha'] } },
      problem: 'Translate and evaluate { t.name | t ∈ Student ∧ ¬∃e ∈ Enrol (e.roll = t.roll) }.',
      steps: ['All student names: π_{name}(Student).', 'Names of students with some enrolment (the ∃ part): π_{name}(Student ⋈ Enrol) = Asha, Ravi, Meena, Kunal.', '¬∃ → subtract: {Asha, Ravi, Meena, Kunal, Neha} − {Asha, Ravi, Meena, Kunal} = {Neha}.'],
      answer: '{Neha}.', verify: 'Safer to subtract on roll (names may repeat); here names are distinct, so both give Neha ✓.' },
    { t: 'example', n: '10.3', level: 3, title: 'From ∀ to division',
      engine: { fn: 'relAlg', args: ['π[name](Enrol ÷ π[cid](σ[dept = \'CS\'](Course)) ⋈ Student)', DB], expect: { text: ['Asha', 'Meena'] } },
      problem: 'Translate and evaluate { t.name | t ∈ Student ∧ ∀c ∈ Course (c.dept = ‘CS’ ⇒ ∃e ∈ Enrol (e.roll = t.roll ∧ e.cid = c.cid)) }.',
      steps: ['“For every CS course c, t has an enrolment in c” is the definition of division by the CS courses.', 'Enrol ÷ π_{cid}(σ_{dept = ‘CS’}(Course)) = {1, 3} (Example 8.1).', 'Join with Student and project name.'],
      answer: '{Asha, Meena}.', verify: 'P ⇒ Q is the same as ¬P ∨ Q, so non-CS courses are automatically satisfied; only C1 and C2 matter ✓.' },
    { t: 'callout', kind: 'tip', text: 'In ∀ queries always write the condition with ⇒ (“if the course is CS then …”), never with ∧. ∀c (c.dept = ‘CS’ ∧ …) would demand that **every** course be a CS course, which is false, so the answer would be empty.' },
    { t: 'check', id: 's10c', q: { type: 'mcq', q: 'QBE (Query By Example) is based on:', options: ['relational algebra', 'tuple relational calculus', 'domain relational calculus', 'the network model'], answer: 2, explain: 'QBE fills example values into columns, as DRC uses one variable per column.' } }
  ] },
  { id: 's11', title: '11. Extended operators, NULLs and result-size bounds', level: 2, blocks: [
    { t: 'p', text: 'Codd’s algebra was extended so that it can express everything SQL does. The extensions are not needed for “basic operator” questions, but you should recognise them.' },
    { t: 'list', items: ['**Generalised projection** π_{F1, F2, …}(R): the list may contain arithmetic, e.g. π_{name, salary × 12}(Emp).', '**Aggregation** written _{G}γ_{F(A)}(R) (also 𝒢): group by the attributes G and apply aggregate functions F = SUM, AVG, COUNT, MIN, MAX. Example: _{dept}γ_{COUNT(roll)}(Student) gives (CS, 3), (EE, 1), (ME, 1). This is SQL’s GROUP BY.', '**Outer joins** ⟕ ⟖ ⟗ (section 7), which need NULL.', '**Assignment** ←, to name intermediate results.', '**Bag (multiset) operators**: SQL works with bags, so duplicates are kept by SELECT, UNION ALL and so on; set semantics is the pure algebra’s.'] },
    { t: 'p', text: '**NULL in the algebra.** A comparison involving NULL is neither true nor false but **unknown**. Selection keeps only tuples whose condition is **true**, so σ_{dept = ‘CS’} and σ_{dept ≠ ‘CS’} together do not return a tuple whose dept is NULL. NULL never matches anything in a join, not even another NULL. This is why the outer joins of Example 7.6 left Neha’s NULL cid unmatched.' },
    { t: 'p', text: '**Result-size bounds.** Exams like “minimum and maximum number of tuples” questions. Use r = |R|, s = |S|, m and n for the degrees and c for the number of common attributes. Every row of the table below is a simple consequence of the definitions in sections 4 to 8.' },
    { t: 'table', title: 'Degree and cardinality of each operator', head: ['Expression', 'Degree', 'Fewest tuples', 'Most tuples'], rows: [
      ['σ_{c}(R)', 'm', '0', 'r'],
      ['π_{L}(R), L not containing a key', '|L|', '1 (0 if R is empty)', 'r'],
      ['π_{L}(R), L containing a key', '|L|', 'r', 'r'],
      ['R ∪ S', 'm (= n)', 'max(r, s)', 'r + s'],
      ['R ∩ S', 'm', '0', 'min(r, s)'],
      ['R − S', 'm', 'max(0, r − s)', 'r'],
      ['R × S', 'm + n', 'r × s', 'r × s'],
      ['R ⋈ S (natural)', 'm + n − c', '0', 'r × s'],
      ['R ⋈ S, common attributes a key of S', 'm + n − c', '0', 'r'],
      ['R ⋈ S, NOT NULL foreign key of R to S’s key', 'm + n − c', 'r', 'r'],
      ['R ⟕ S', 'm + n − c', 'r', 'r × s'],
      ['R ⟗ S', 'm + n − c', 'max(r, s)', 'r × s (when both non-empty)'],
      ['R ÷ S', 'm − n', '0', '⌊r ÷ s⌋']] },
    { t: 'example', n: '11.1', level: 2, title: 'Join on a key of the other side',
      engine: { fn: 'raBounds', args: ['join-key', 600, 40, 4, 3, 1], expect: { degree: 6, min: 0, max: 600 } },
      problem: 'Emp(600 tuples, 4 attributes) ⋈ Dept(40 tuples, 3 attributes) on did, where did is Dept’s key but Emp.did has no foreign key constraint. Give the degree and the bounds.',
      steps: ['Degree: 4 + 3 − 1 = 6.', 'Each Emp row matches at most one Dept row (did is Dept’s key): at most 600.', 'Without a foreign key, Emp.did values might all be unknown departments: at least 0.'],
      answer: 'Degree 6; 0 to 600 tuples.', verify: 'Adding a NOT NULL foreign key turns this into exactly 600 (Example 7.7) ✓.' },
    { t: 'example', n: '11.2', level: 3, title: 'Left outer join bounds',
      engine: { fn: 'raBounds', args: ['ljoin', 600, 40, 4, 3, 1], expect: { min: 600, max: 24000 } },
      problem: 'With no key information at all, what are the bounds of Emp ⟕ Dept (600 and 40 tuples, one common attribute)?',
      steps: ['Every Emp row appears at least once (matched, or padded with NULL): at least 600.', 'At most, every Emp row matches every Dept row (all have the same did): 600 × 40 = 24,000.'],
      answer: '600 to 24,000 tuples.', verify: 'The inner join could be 0, but the left outer join can never drop an Emp row ✓.' },
    { t: 'example', n: '11.3', level: 2, title: 'Projection that contains the key',
      engine: { fn: 'raBounds', args: ['project-key', 50, 0, 4], expect: { min: 50, max: 50 } },
      problem: 'Student has 50 tuples with key roll. How many tuples are in π_{roll, dept}(Student) and in π_{dept}(Student) if there are 4 departments with at least one student each?',
      steps: ['π_{roll, dept}: the list contains the key roll, so no two rows collapse: exactly 50.', 'π_{dept}: one row per distinct dept value: 4.'],
      answer: '50 and 4.', verify: 'Projection never adds rows, and with a key it never loses them ✓.' },
    { t: 'example', n: '11.4', level: 2, title: 'Full outer join with both sides known',
      engine: { fn: 'raBounds', args: ['fjoin', 10, 4, 3, 3, 1], expect: { min: 10, max: 40, degree: 5 } },
      problem: 'R(A, B, C) has 10 tuples and S(C, D, E) has 4. Give the degree and the bounds of R ⟗ S.',
      steps: ['Degree: 3 + 3 − 1 = 5.', 'Fewest: if every S tuple matches some R tuple and each R tuple matches at most one S tuple, the result has one row per R tuple: 10 = max(10, 4).', 'Most: all 10 × 4 = 40 pairs match.'],
      answer: 'Degree 5; 10 to 40 tuples.', verify: 'The result always contains R ⟕ S (at least 10) and R ⟖ S (at least 4), so at least max(10, 4) ✓.' },
    { t: 'callout', kind: 'tip', text: 'For any “how many tuples” question ask three things in order: does a key stop rows from repeating? does a foreign key guarantee a match? can NULL stop a match? The answers turn a wide range like 0 to r × s into an exact number.' },
    { t: 'check', id: 's11c', q: { type: 'mcq', q: 'R has 8 tuples and S has 5. What is the largest possible cardinality of R ∩ S (R, S union-compatible)?', options: ['13', '8', '5', '40'], answer: 2, explain: 'The intersection can be no bigger than the smaller relation: 5.' } }
  ] }
  ],
  exam: {
    prelims: ['Relation, tuple, attribute, domain; degree (arity) and cardinality; schema vs instance', 'Properties of a relation: no duplicate tuples, unordered tuples, atomic values', 'Super, candidate, primary, alternate, composite, foreign keys; prime attributes', 'Counting super keys: 2^(n−k) and inclusion–exclusion for two or three keys', 'Domain, key, entity and referential integrity; which operations can violate each', 'ON DELETE CASCADE, SET NULL, RESTRICT (NO ACTION), SET DEFAULT; self-referencing foreign keys', 'Basic operators {σ, π, ∪, −, ×, ρ}; derived ∩, joins and division', 'Union compatibility; commutativity and associativity of the set operations', 'Degree and cardinality of ×, joins and other operators; minimum and maximum tuples', 'Theta, equi, natural and outer joins; natural join on unintended common attributes', 'Division for “all/every” queries and its form with basic operators', 'Query trees and heuristic optimisation (push selections down)', 'Tuple and domain relational calculus, free and bound variables, ∃ and ∀', 'Safe expressions, relational completeness (Codd), QBE based on DRC, SQL on TRC'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this topic is available in this project’s verified sources, so none is shown as a PYQ. The relational model (relations, keys, integrity constraints), relational algebra and relational calculus are listed under DBMS in the STET and TRE Computer Science syllabi (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['A relation is a set of tuples over a schema R(A₁, …, Aₙ), a subset of D₁ × … × Dₙ; degree = number of attributes, cardinality = number of tuples.', 'A relation has no duplicate tuples, no order of tuples, atomic values and distinctly named attributes; NULL means unknown.', 'Super key identifies a tuple; candidate key is a minimal super key; primary key is the chosen candidate (NOT NULL); the others are alternate keys.', 'Super keys: 2^(n−k) for one key of k attributes; for two keys 2^(n−|K₁|) + 2^(n−|K₂|) − 2^(n−|K₁∪K₂|).', 'Domain, key, entity (no NULL in the primary key) and referential (FK value exists in the parent or is NULL) integrity are enforced by the DBMS.', 'Deleting a parent: RESTRICT rejects, CASCADE deletes children (recursively), SET NULL clears their FK.', 'Basic operators: σ, π, ∪, −, ×, ρ; ∩ = R − (R − S); joins = σ over ×; division from π, × and −.', 'σ keeps columns and filters rows (0 to r); π keeps columns and removes duplicates (exactly r if the list has a key).', '∪, ∩, − need union-compatible relations; ∪ and ∩ are commutative, − is not.', 'R × S has m + n columns and r × s rows; ρ renames, needed for self-joins.', 'Natural join matches all same-named attributes (beware an unintended common attribute); outer joins keep unmatched rows with NULLs.', 'R ÷ S keeps x paired with every tuple of S: “all/every” queries; degree m − n; at most ⌊r ÷ s⌋ tuples.', 'Calculus is declarative: TRC variables are tuples, DRC variables are values; ∃ ↔ join, ¬∃ ↔ difference, ∀ ↔ division.', 'Algebra, safe TRC and safe DRC have equal power (relational completeness); QBE is based on DRC, SQL mainly on TRC.'],
    dates: [['1970', 'E. F. Codd proposes the relational model'], ['1972', 'Codd defines relational completeness and relational calculus'], ['1977', 'Zloof publishes Query By Example (QBE) at IBM']],
    terms: [['relation', 'set of tuples sharing one schema (a table)'], ['tuple', 'one row of a relation'], ['domain', 'set of allowed atomic values of an attribute'], ['degree / cardinality', 'number of attributes / number of tuples'], ['super key', 'attribute set that identifies a tuple'], ['candidate key', 'minimal super key'], ['alternate key', 'candidate key not chosen as primary'], ['foreign key', 'attributes whose values must match a key in another (or the same) relation'], ['entity integrity', 'no primary key attribute may be NULL'], ['referential integrity', 'every non-NULL FK value exists in the referenced relation'], ['union compatible', 'same degree and matching domains'], ['natural join', 'equi-join on all common attributes, keeping one copy'], ['outer join', 'join that keeps unmatched tuples, padding with NULL'], ['division', 'tuples related to all tuples of the divisor'], ['safe expression', 'calculus query whose answer comes from the active domain']],
    memory: ['σ = rows (WHERE), π = columns (SELECT list).', 'Six basics: σ π ∪ − × ρ.', 'All → ÷, not → −, some → ⋈.', '× : add columns, multiply rows.', 'Primary key: unique and NOT NULL.', 'One key of k attributes: 2^(n−k) super keys.']
  },
  formulaSheet: [
    ['Relation as a subset', 'r ⊆ D₁ × … × Dₙ, so |r| ≤ |D₁| × … × |Dₙ|; with key K, |r| ≤ |D_K|'],
    ['Super keys, one key', '2^(n − |K|)'],
    ['Super keys, two keys', '2^(n−|K₁|) + 2^(n−|K₂|) − 2^(n−|K₁ ∪ K₂|)'],
    ['Intersection', 'R ∩ S = R − (R − S)'],
    ['Join', 'R ⋈_θ S = σ_θ(R × S); natural join degree m + n − c'],
    ['Cartesian product', 'degree m + n, cardinality r × s'],
    ['Union bounds', 'max(r, s) ≤ |R ∪ S| ≤ r + s'],
    ['Difference bounds', 'max(0, r − s) ≤ |R − S| ≤ r'],
    ['Division', 'R ÷ S = π_X(R) − π_X((π_X(R) × S) − R); degree m − n; at most ⌊r ÷ s⌋'],
    ['Calculus to algebra', '∃ → join; ¬∃ → difference; ∀ … ⇒ → division']
  ],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'In the relational model a row of a table is called a:', options: ['domain', 'tuple', 'attribute', 'schema'], answer: 1, explain: 'Row = tuple; column = attribute.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'The number of attributes of a relation is its:', options: ['cardinality', 'degree', 'domain', 'instance'], answer: 1, explain: 'Degree (arity) counts attributes; cardinality counts tuples.', label: 'AI-generated practice' },
    { id: 'q3', type: 'mcq', difficulty: 'E', q: 'Which is NOT a property of a relation?', options: ['No two tuples are identical', 'Tuples are unordered', 'Each cell holds a single atomic value', 'Tuples must be stored sorted by the primary key'], answer: 3, explain: 'A relation is a set; it has no order at all.', label: 'AI-generated practice' },
    { id: 'q4', type: 'mcq', difficulty: 'E', q: 'A minimal super key is called a:', options: ['primary key', 'candidate key', 'foreign key', 'composite key'], answer: 1, explain: 'Candidate key = super key with no extra attribute.', label: 'AI-generated practice' },
    { id: 'q5', type: 'mcq', difficulty: 'E', q: 'Entity integrity says that:', options: ['foreign keys must match', 'no primary key attribute may be NULL', 'values come from the domain', 'every relation has a foreign key'], answer: 1, explain: 'The primary key must always have a value.', label: 'AI-generated practice' },
    { id: 'q6', type: 'mcq', difficulty: 'E', q: 'Which relational algebra operator selects columns?', options: ['σ', 'π', 'ρ', '÷'], answer: 1, explain: 'Projection π keeps the listed columns.', label: 'AI-generated practice' },
    { id: 'q7', type: 'mcq', difficulty: 'E', q: 'Which operator is NOT one of the basic (primitive) operators?', options: ['∪', '−', '×', '∩'], answer: 3, explain: '∩ = R − (R − S), so it is derived.', label: 'AI-generated practice' },
    { id: 'q8', type: 'mcq', difficulty: 'E', q: 'Relational calculus is:', options: ['procedural', 'non-procedural (declarative)', 'a storage structure', 'a hardware model'], answer: 1, explain: 'It states what is wanted, not how to compute it.', label: 'AI-generated practice' },
    { id: 'q9', type: 'mcq', difficulty: 'E', q: 'R has 6 tuples and S has 7 tuples. |R × S| is:', options: ['13', '42', '6', '7'], answer: 1, explain: '6 × 7 = 42.', label: 'AI-generated practice', engine: { fn: 'raBounds', args: ['cross', 6, 7, 2, 2], expect: { min: 42, max: 42 } } },
    { id: 'q10', type: 'mcq', difficulty: 'E', q: 'In the running example, how many tuples does π_{dept}(Student) have?', options: ['5', '3', '2', '1'], answer: 1, explain: 'CS, EE, ME: duplicates of CS collapse.', label: 'AI-generated practice', engine: { fn: 'relAlg', args: ['π[dept](Student)', DB], expect: { cardinality: 3 } } },
    { id: 'q11', type: 'mcq', difficulty: 'M', q: 'R(A, B, C, D, E) has the single candidate key A. How many super keys?', options: ['5', '16', '31', '32'], answer: 1, explain: '2^(5−1) = 16.', label: 'AI-generated practice', engine: { fn: 'superKeys', args: ['ABCDE', ['A']], expect: { count: 16 } } },
    { id: 'q12', type: 'mcq', difficulty: 'M', q: 'R(A, B, C) has candidate keys A and BC. How many super keys?', options: ['4', '5', '6', '7'], answer: 1, explain: '2² + 2¹ − 2⁰ = 4 + 2 − 1 = 5: A, AB, AC, ABC, BC.', label: 'AI-generated practice', engine: { fn: 'superKeys', args: ['ABC', ['A', 'BC']], expect: { count: 5 } } },
    { id: 'q13', type: 'mcq', difficulty: 'M', q: 'Emp(eid, mgr) with ON DELETE CASCADE holds (1, NULL), (2, 1), (3, 1), (4, 2), (5, 4), (6, 3). Deleting employee 1 deletes how many rows in total?', options: ['1', '3', '5', '6'], answer: 3, explain: 'Every employee reports to 1 through some chain: all 6 go.', label: 'AI-generated practice', engine: { fn: 'cascadeDelete', args: [EMP, 1, 'cascade'], expect: { count: 6 } } },
    { id: 'q14', type: 'mcq', difficulty: 'M', q: 'With ON DELETE SET NULL on the same Emp table, deleting employee 2 changes which row?', options: ['Row 4: mgr becomes NULL', 'Rows 4 and 5: mgr becomes NULL', 'Row 5 is deleted', 'Nothing; the delete is rejected'], answer: 0, explain: 'Only direct children are set to NULL; 5 still reports to 4.', label: 'AI-generated practice', engine: { fn: 'cascadeDelete', args: [EMP, 2, 'set null'], expect: { setNull: [4] } } },
    { id: 'q15', type: 'mcq', difficulty: 'M', q: 'R(A, B, C) and S(C, D) share attribute C. The degree of R ⋈ S (natural) is:', options: ['5', '4', '3', '6'], answer: 1, explain: '3 + 2 − 1 = 4.', label: 'AI-generated practice' },
    { id: 'q16', type: 'mcq', difficulty: 'M', q: 'Which pair of relations can be combined with ∪?', options: ['R(A, B) and S(A, B, C)', 'R(roll, name) and S(roll, name)', 'R(roll) and S(cid)', 'any two relations'], answer: 1, explain: 'Same degree and the same domains: union-compatible.', label: 'AI-generated practice' },
    { id: 'q17', type: 'mcq', difficulty: 'M', q: 'In the running example, π_{roll}(Student) − π_{roll}(Enrol) returns:', options: ['{1, 2, 3, 4}', '{5}', '∅', '{1, 3}'], answer: 1, explain: 'Only Neha (5) has no enrolment.', label: 'AI-generated practice', engine: { fn: 'relAlg', args: ['π[roll](Student) − π[roll](Enrol)', DB], expect: { text: ['5'] } } },
    { id: 'q18', type: 'mcq', difficulty: 'M', q: 'How many tuples does Student ⋈ Enrol have in the running example?', options: ['5', '6', '11', '30'], answer: 1, explain: 'Each of the 6 enrolments matches exactly one student.', label: 'AI-generated practice', engine: { fn: 'relAlg', args: ['Student ⋈ Enrol', DB], expect: { cardinality: 6 } } },
    { id: 'q19', type: 'mcq', difficulty: 'M', q: 'How many tuples does Student ⟕ Enrol have in the running example?', options: ['5', '6', '7', '30'], answer: 2, explain: '6 matched + Neha padded with NULL = 7.', label: 'AI-generated practice', engine: { fn: 'relAlg', args: ['Student ⟕ Enrol', DB], expect: { cardinality: 7 } } },
    { id: 'q20', type: 'mcq', difficulty: 'M', q: 'Which English phrase usually needs the division operator?', options: ['“at least one”', '“enrolled in every”', '“not enrolled”', '“sorted by”'], answer: 1, explain: '“All/every” → ÷.', label: 'AI-generated practice' },
    { id: 'q21', type: 'mcq', difficulty: 'M', q: 'Which statement about NULL is true in the relational model?', options: ['NULL = NULL is true', 'NULL is the same as 0', 'A comparison with NULL is unknown', 'NULL is allowed in a primary key'], answer: 2, explain: 'Comparisons with NULL are unknown, so σ does not keep them.', label: 'AI-generated practice' },
    { id: 'q22', type: 'mcq', difficulty: 'M', q: 'QBE and SQL are based mainly on, respectively:', options: ['TRC and DRC', 'DRC and TRC', 'algebra and DRC', 'DRC and the network model'], answer: 1, explain: 'QBE uses domain variables in a grid; SQL is closest to tuple calculus.', label: 'AI-generated practice' },
    { id: 'q23', type: 'mcq', difficulty: 'H', q: 'R(A, B, C, D) has FDs AB → C, C → D, D → A. How many super keys does it have?', options: ['3', '6', '7', '8'], answer: 2, explain: 'Keys AB, BC, BD; every super key is B plus a non-empty subset of {A, C, D}: 2³ − 1 = 7.', label: 'AI-generated practice', engine: { fn: 'superKeys', args: ['ABCD', 'AB->C, C->D, D->A'], expect: { count: 7 } } },
    { id: 'q24', type: 'mcq', difficulty: 'H', q: 'R(A, B, C, D, E) has candidate keys AB and CD. Number of super keys?', options: ['14', '15', '16', '12'], answer: 0, explain: '2³ + 2³ − 2¹ = 8 + 8 − 2 = 14.', label: 'AI-generated practice', engine: { fn: 'superKeys', args: ['ABCDE', ['AB', 'CD']], expect: { count: 14 } } },
    { id: 'q25', type: 'mcq', difficulty: 'H', q: 'R(A, B) has 60 tuples and S(B) has 7. The largest possible |R ÷ S| is:', options: ['7', '8', '9', '60'], answer: 1, explain: '⌊60 ÷ 7⌋ = 8; each answer needs 7 tuples of R.', label: 'AI-generated practice', engine: { fn: 'raBounds', args: ['divide', 60, 7, 2, 1], expect: { max: 8 } } },
    { id: 'q26', type: 'mcq', difficulty: 'H', q: 'In the running example π_{name, title}(Student ⋈ Enrol ⋈ Course) returns 5 rows instead of 6. Why?', options: ['Enrol has a duplicate', 'The join also matches on dept, so Kunal (ME) with C1 (CS) is lost', 'Neha is not enrolled', 'Projection removed a duplicate (name, title)'], answer: 1, explain: 'Student and Course share the attribute dept, so the natural join compares it too.', label: 'AI-generated practice', engine: { fn: 'relAlg', args: ['π[name, title](Student ⋈ Enrol ⋈ Course)', DB], expect: { cardinality: 5 } } },
    { id: 'q27', type: 'mcq', difficulty: 'H', q: 'In the running example Enrol ÷ π_{cid}(σ_{dept = ‘CS’}(Course)) gives:', options: ['{1, 3, 4}', '{1, 3}', '{4}', '∅'], answer: 1, explain: 'Rolls 1 and 3 have both C1 and C2.', label: 'AI-generated practice', engine: { fn: 'relAlg', args: ['Enrol ÷ π[cid](σ[dept = \'CS\'](Course))', DB], expect: { text: ['1', '3'] } } },
    { id: 'q28', type: 'mcq', difficulty: 'H', q: 'Emp (500 tuples) has a NOT NULL foreign key did referencing the key of Dept (25 tuples). |Emp ⋈ Dept| is:', options: ['between 0 and 500', 'exactly 500', 'exactly 25', 'exactly 12,500'], answer: 1, explain: 'Each Emp row matches exactly one Dept row.', label: 'AI-generated practice', engine: { fn: 'raBounds', args: ['join-fk', 500, 25, 4, 3, 1], expect: { min: 500, max: 500 } } },
    { id: 'q29', type: 'mcq', difficulty: 'H', q: 'Which TRC expression is unsafe?', options: ['{ t | t ∈ Student ∧ t.dept = ‘CS’ }', '{ t | ¬(t ∈ Student) }', '{ t | t ∈ Student ∧ ¬∃e ∈ Enrol (e.roll = t.roll) }', '{ t.name | t ∈ Student }'], answer: 1, explain: 'Every tuple that is not a student is an infinite set.', label: 'AI-generated practice' },
    { id: 'q30', type: 'mcq', difficulty: 'H', q: 'Which identity is FALSE in general?', options: ['R ∪ S = S ∪ R', 'R ∩ S = R − (R − S)', 'R − S = S − R', 'σ_{a}(σ_{b}(R)) = σ_{b}(σ_{a}(R))'], answer: 2, explain: 'Difference is not commutative.', label: 'AI-generated practice' },
    { id: 'q31', type: 'mcq', difficulty: 'H', q: 'R and S are union-compatible with 12 and 9 tuples. The smallest possible |R ∪ S| is:', options: ['3', '9', '12', '21'], answer: 2, explain: 'When S ⊆ R the union is just R: 12 = max(12, 9).', label: 'AI-generated practice', engine: { fn: 'raBounds', args: ['union', 12, 9, 2, 2], expect: { min: 12, max: 21 } } },
    { id: 'q32', type: 'mcq', difficulty: 'H', q: 'In the running example, the self-join π_{A.roll}(σ_{A.roll = B.roll ∧ A.cid ≠ B.cid}(ρ_{A}(Enrol) × ρ_{B}(Enrol))) returns:', options: ['{1, 2, 3, 4}', '{1, 3}', '{2, 4}', '∅'], answer: 1, explain: 'Students with two different courses: rolls 1 and 3.', label: 'AI-generated practice', engine: { fn: 'relAlg', args: ['π[A.roll](σ[A.roll = B.roll and A.cid <> B.cid](ρ[A](Enrol) × ρ[B](Enrol)))', DB], expect: { text: ['1', '3'] } } }
  ],
  flashcards: [
    { q: 'Relation, tuple, attribute, domain?', a: 'Table (set of tuples), row, column, set of allowed atomic values.' },
    { q: 'Degree vs cardinality?', a: 'Degree = number of attributes (columns); cardinality = number of tuples (rows).' },
    { q: 'Why no duplicate tuples in a relation?', a: 'A relation is a set, and a set cannot contain an element twice.' },
    { q: 'Super vs candidate vs primary key?', a: 'Super: identifies a tuple. Candidate: minimal super key. Primary: the chosen candidate, NOT NULL.' },
    { q: 'Number of super keys with one key of k attributes out of n?', a: '2^(n − k).' },
    { q: 'Super keys with two keys K₁, K₂?', a: '2^(n−|K₁|) + 2^(n−|K₂|) − 2^(n−|K₁ ∪ K₂|).' },
    { q: 'Entity vs referential integrity?', a: 'Entity: primary key never NULL. Referential: every non-NULL foreign key value exists in the referenced key.' },
    { q: 'CASCADE vs SET NULL vs RESTRICT?', a: 'Delete children too (recursively) / set their FK to NULL / reject the parent delete.' },
    { q: 'The six basic operators?', a: 'σ, π, ∪, −, ×, ρ.' },
    { q: 'Union compatibility?', a: 'Same degree and matching domains, column by column.' },
    { q: 'Size of R × S?', a: 'Degree m + n, cardinality r × s.' },
    { q: 'Natural join steps?', a: 'Product, keep pairs equal on all same-named attributes, keep one copy of each.' },
    { q: 'Left outer join?', a: 'Join plus every unmatched R tuple, with NULL in S’s columns.' },
    { q: 'Division R ÷ S with basic operators?', a: 'π_X(R) − π_X((π_X(R) × S) − R).' },
    { q: 'Which word signals each operator?', a: 'some/at least one → join; not/none → difference; all/every → division.' },
    { q: 'TRC vs DRC?', a: 'TRC variables range over tuples, { t | P(t) }; DRC variables range over values, { ⟨x₁, …⟩ | P }.' },
    { q: 'Relational completeness?', a: 'Algebra, safe TRC and safe DRC have equal power (Codd); a language matching them is relationally complete.' }
  ]
});
})();
