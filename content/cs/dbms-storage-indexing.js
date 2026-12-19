/* FULL CHAPTER — Database storage, indexing and advanced topics: physical storage and file organisation (disk blocks,
   blocking factor bfr = floor(B / R), spanned vs unspanned records, heap, sequential and hash files) with I/O
   numericals; single-level ordered indexes (primary sparse, clustering sparse, secondary dense) with dense vs sparse
   comparison and index-block calculations; multilevel indexing and B-trees (node structure, order p calculation,
   balanced height); B+ trees in DBMS indexing (higher fanout, linked leaves for range queries, internal vs leaf order,
   B-tree vs B+ tree comparison); static vs dynamic hashing (overflow chains, Extendible Hashing with global/local
   depth, Linear Hashing); Distributed Databases (homogeneous vs heterogeneous, horizontal/vertical/hybrid
   fragmentation, replication, transparency, CAP theorem); Data Warehousing and OLAP vs OLTP (Inmon's four properties,
   ETL pipeline, Star vs Snowflake schema, Roll-up/Drill-down/Slice/Dice/Pivot); Data Mining basics (KDD process,
   Classification, Clustering, Association Rules with Apriori support/confidence/lift numericals, Anomaly detection);
   NoSQL databases (BASE vs ACID, Key-Value, Document, Column-Family, Graph) and Big Data (5 Vs, Hadoop HDFS &
   MapReduce); exam facts, traps and revision strategy. Covers syllabus chapter DB.7 (STET Paper II and BPSC TRE CS
   units on Database Management Systems).
   Written for Bihar Exam Academy 2027 (original explanations). All numerical worked examples and MCQ calculations are
   independently verified. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 1.8 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

/* SVG 1: Dense vs Sparse Index Blocks */
var denseSparseSvg = (function () {
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="Comparison of Dense Index and Sparse Index. On the left, a Dense Index has one index entry pointing to every single record across data blocks. On the right, a Sparse Index has only one anchor entry per data block, pointing to the first record of each block." style="' + S + ';max-width:680px;width:100%">';
  // Left panel: Dense Index
  o += rect(10, 10, 320, 240, 'var(--surface)', 8);
  o += t(170, 32, 'Dense Index (1 entry per record)', { anchor: 'middle', size: 13, bold: true });
  o += t(70, 52, 'Index File', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(238, 52, 'Data Blocks (Sorted)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  var dKeys = ['101', '104', '109', '202', '208', '215'];
  dKeys.forEach(function (k, i) {
    var y = 62 + i * 28;
    o += rect(30, y, 80, 24, HI, 3) + t(56, y + 16, k, { anchor: 'middle', size: 11, bold: true, mono: true }) + line(82, y, 82, y + 24);
    var dy = i < 3 ? 62 + i * 26 : 68 + i * 26;
    o += arrow(110, y + 12, 168, dy + 12, ACC);
  });
  // Two data blocks on left
  o += rect(166, 58, 148, 86, DIM, 5) + t(240, 74, 'Block 1', { anchor: 'middle', size: 10, bold: true, fill: 'var(--ink2)' });
  ['101 | Asha', '104 | Bhola', '109 | Chitra'].forEach(function (r, i) {
    var y = 78 + i * 20;
    o += rect(174, y, 132, 18, 'var(--surface)', 2) + t(182, y + 13, r, { size: 10, mono: true });
  });
  o += rect(166, 152, 148, 86, DIM, 5) + t(240, 168, 'Block 2', { anchor: 'middle', size: 10, bold: true, fill: 'var(--ink2)' });
  ['202 | Dev', '208 | Esha', '215 | Farhan'].forEach(function (r, i) {
    var y = 172 + i * 20;
    o += rect(174, y, 132, 18, 'var(--surface)', 2) + t(182, y + 13, r, { size: 10, mono: true });
  });
  // Right panel: Sparse Index
  o += rect(350, 10, 320, 240, 'var(--surface)', 8);
  o += t(510, 32, 'Sparse Index (1 anchor per block)', { anchor: 'middle', size: 13, bold: true });
  o += t(410, 52, 'Index File', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(578, 52, 'Data Blocks (Sorted)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  var sKeys = [['101', 96], ['202', 190]];
  sKeys.forEach(function (pair, i) {
    var y = 84 + i * 44;
    o += rect(370, y, 80, 26, OK, 3) + t(396, y + 17, pair[0], { anchor: 'middle', size: 11, bold: true, mono: true }) + line(422, y, 422, y + 26);
    o += arrow(450, y + 13, 506, pair[1], ACC);
  });
  o += t(410, 194, 'Far fewer entries!', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(410, 212, 'Primary & Clustering', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(410, 226, 'indexes are SPARSE', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += rect(506, 58, 148, 86, DIM, 5) + t(580, 74, 'Block 1 (anchor: 101)', { anchor: 'middle', size: 10, bold: true, fill: 'var(--ink2)' });
  ['101 | Asha', '104 | Bhola', '109 | Chitra'].forEach(function (r, i) {
    var y = 78 + i * 20;
    o += rect(514, y, 132, 18, i === 0 ? OK : 'var(--surface)', 2) + t(522, y + 13, r, { size: 10, mono: true });
  });
  o += rect(506, 152, 148, 86, DIM, 5) + t(580, 168, 'Block 2 (anchor: 202)', { anchor: 'middle', size: 10, bold: true, fill: 'var(--ink2)' });
  ['202 | Dev', '208 | Esha', '215 | Farhan'].forEach(function (r, i) {
    var y = 172 + i * 20;
    o += rect(514, y, 132, 18, i === 0 ? OK : 'var(--surface)', 2) + t(522, y + 13, r, { size: 10, mono: true });
  });
  return o + '</svg>';
})();

/* SVG 2: B-Tree vs B+ Tree with linked leaves */
var btreeBplusSvg = (function () {
  var o = '<svg viewBox="0 0 680 280" role="img" aria-label="Comparison of B-Tree and B+ Tree. Left side shows a B-Tree where both internal and leaf nodes store keys paired with data pointers, and leaves are not linked. Right side shows a B+ Tree where internal nodes store only routing keys and child pointers, while all keys and data pointers reside in leaf nodes linked horizontally for fast range queries." style="' + S + ';max-width:680px;width:100%">';
  // Left: B-Tree
  o += rect(10, 10, 320, 260, 'var(--surface)', 8);
  o += t(170, 32, 'B-Tree (Data Pointers in ALL Nodes)', { anchor: 'middle', size: 12, bold: true });
  // Root
  o += rect(100, 48, 140, 34, HI, 4, ACC) + t(170, 69, '30 (Pr) | 60 (Pr)', { anchor: 'middle', size: 11, bold: true, mono: true });
  o += t(170, 96, 'Lower fanout (Pr eats space)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Arrows to 3 leaves
  o += arrow(118, 82, 62, 144, 'var(--ink2)') + arrow(170, 82, 170, 144, 'var(--ink2)') + arrow(222, 82, 278, 144, 'var(--ink2)');
  // Leaves (not linked)
  o += rect(18, 146, 92, 34, DIM, 4) + t(64, 167, '10* | 20*', { anchor: 'middle', size: 11, mono: true });
  o += rect(124, 146, 92, 34, DIM, 4) + t(170, 167, '40* | 50*', { anchor: 'middle', size: 11, mono: true });
  o += rect(230, 146, 92, 34, DIM, 4) + t(276, 167, '70* | 80*', { anchor: 'middle', size: 11, mono: true });
  o += t(170, 204, 'No leaf sibling links', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(170, 222, 'Range query must backtrack up', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(170, 238, 'to internal nodes (slow scans).', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(170, 256, '* = key paired with record pointer Pr', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  // Right: B+ Tree
  o += rect(350, 10, 320, 260, 'var(--surface)', 8);
  o += t(510, 32, 'B+ Tree (Data Pointers ONLY in Leaves)', { anchor: 'middle', size: 12, bold: true });
  // Root (routing keys only)
  o += rect(450, 48, 120, 34, OK, 4, ACC) + t(510, 69, '30 | 60', { anchor: 'middle', size: 12, bold: true, mono: true });
  o += t(510, 96, 'Higher fanout (keys only → shorter tree)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Arrows to 3 leaves
  o += arrow(466, 82, 404, 144, 'var(--ink2)') + arrow(510, 82, 510, 144, 'var(--ink2)') + arrow(554, 82, 616, 144, 'var(--ink2)');
  // Leaves (with duplicates of 30 and 60, and linked!)
  o += rect(360, 146, 88, 34, HI, 4, ACC) + t(404, 167, '10* | 20*', { anchor: 'middle', size: 10, mono: true });
  o += rect(466, 146, 88, 34, HI, 4, ACC) + t(510, 167, '30*|40*|50*', { anchor: 'middle', size: 10, mono: true });
  o += rect(572, 146, 88, 34, HI, 4, ACC) + t(616, 167, '60*|70*|80*', { anchor: 'middle', size: 10, mono: true });
  // Sibling links!
  o += arrow(448, 163, 466, 163, ACC) + arrow(554, 163, 572, 163, ACC);
  o += t(510, 204, 'Linked Leaf Sequence Set → Fast Range Scans!', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(510, 222, 'Every search ends at a leaf (uniform depth).', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(510, 238, 'Keys 30 & 60 copied in leaves with Pr.', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(510, 256, 'Used by MySQL InnoDB, PostgreSQL, Oracle.', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* SVG 3: Star Schema vs Snowflake Schema */
var starSnowflakeSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Comparison of Star Schema and Snowflake Schema. Left shows a Star Schema with one central Sales Fact table joined directly to four denormalized Dimension tables: Time, Product, Store, and Customer. Right shows a Snowflake Schema where Product splits into Subcategory and Store splits into City, adding extra joins." style="' + S + ';max-width:680px;width:100%">';
  // Left: Star Schema
  o += rect(10, 10, 320, 245, 'var(--surface)', 8);
  o += t(170, 30, 'Star Schema (Denormalised Dimensions)', { anchor: 'middle', size: 12, bold: true });
  o += rect(112, 104, 116, 56, HI, 6, ACC) + t(170, 126, 'SALES_FACT', { anchor: 'middle', size: 11, bold: true }) + t(170, 144, 'FKs + Qty, Amt', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // 4 Dimensions
  o += rect(22, 46, 92, 34, OK, 4) + t(68, 67, 'Dim_Time', { anchor: 'middle', size: 11, bold: true });
  o += rect(226, 46, 92, 34, OK, 4) + t(272, 67, 'Dim_Product', { anchor: 'middle', size: 11, bold: true });
  o += rect(22, 186, 92, 34, OK, 4) + t(68, 207, 'Dim_Store', { anchor: 'middle', size: 11, bold: true });
  o += rect(226, 186, 92, 34, OK, 4) + t(272, 207, 'Dim_Customer', { anchor: 'middle', size: 11, bold: true });
  o += line(92, 80, 130, 104, ACC, 1.8) + line(248, 80, 210, 104, ACC, 1.8) + line(92, 186, 130, 160, ACC, 1.8) + line(248, 186, 210, 160, ACC, 1.8);
  o += t(170, 242, '1-hop joins → Fastest OLAP queries', { anchor: 'middle', size: 11, bold: true, fill: ACC });

  // Right: Snowflake Schema
  o += rect(350, 10, 320, 245, 'var(--surface)', 8);
  o += t(510, 30, 'Snowflake Schema (Normalised Dimensions)', { anchor: 'middle', size: 12, bold: true });
  o += rect(454, 106, 112, 52, HI, 6, ACC) + t(510, 128, 'SALES_FACT', { anchor: 'middle', size: 11, bold: true }) + t(510, 144, 'FKs + Measures', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Normalized dims
  o += rect(362, 48, 76, 30, OK, 4) + t(400, 67, 'Dim_Time', { anchor: 'middle', size: 10, bold: true });
  o += rect(496, 48, 78, 30, OK, 4) + t(535, 67, 'Dim_Prod', { anchor: 'middle', size: 10, bold: true });
  o += rect(590, 48, 72, 30, DIM, 4, ACC) + t(626, 67, 'Category', { anchor: 'middle', size: 10, bold: true });
  o += rect(362, 186, 76, 30, OK, 4) + t(400, 205, 'Dim_Store', { anchor: 'middle', size: 10, bold: true });
  o += rect(452, 186, 70, 30, DIM, 4, ACC) + t(487, 205, 'Dim_City', { anchor: 'middle', size: 10, bold: true });
  o += rect(586, 186, 76, 30, OK, 4) + t(624, 205, 'Dim_Cust', { anchor: 'middle', size: 10, bold: true });
  o += line(418, 78, 472, 106, ACC, 1.6) + line(530, 78, 520, 106, ACC, 1.6) + line(574, 63, 590, 63, ACC, 1.6);
  o += line(412, 186, 472, 158, ACC, 1.6) + line(438, 201, 452, 201, ACC, 1.6) + line(604, 186, 548, 158, ACC, 1.6);
  o += t(510, 242, 'Less redundancy, but MORE joins (slower)', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  return o + '</svg>';
})();

/* SVG 4: OLAP Cube Operations */
var olapCubeSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="3D OLAP Data Cube with Product, Time, and Region axes on the left, paired with the five core OLAP operations on the right: Roll-up aggregates upward, Drill-down goes to finer detail, Slice fixes one dimension, Dice selects a sub-cube, and Pivot rotates axes." style="' + S + ';max-width:680px;width:100%">';
  // Left: 3D Cube
  o += rect(10, 10, 290, 230, 'var(--surface)', 8);
  o += t(155, 32, '3D OLAP Data Cube (Sales)', { anchor: 'middle', size: 13, bold: true });
  // Front face (3x3 grid)
  var fx = 58, fy = 94, sz = 36;
  for (var r = 0; r < 3; r++) {
    for (var c = 0; c < 3; c++) {
      o += rect(fx + c * sz, fy + r * sz, sz, sz, (r === 0 ? HI : 'var(--surface)'), 0, 'var(--ink2)');
    }
  }
  // Top face polygon
  o += '<polygon points="58,94 94,64 202,64 166,94" fill="' + OK + '" stroke="var(--ink2)" stroke-width="1.2"/>';
  o += line(94, 94, 130, 64, 'var(--ink2)', 1) + line(130, 94, 166, 64, 'var(--ink2)', 1);
  o += line(70, 84, 178, 84, 'var(--ink2)', 1) + line(82, 74, 190, 74, 'var(--ink2)', 1);
  // Right face polygon
  o += '<polygon points="166,94 202,64 202,172 166,202" fill="' + DIM + '" stroke="var(--ink2)" stroke-width="1.2"/>';
  o += line(166, 130, 202, 100, 'var(--ink2)', 1) + line(166, 166, 202, 136, 'var(--ink2)', 1);
  o += line(178, 84, 178, 192, 'var(--ink2)', 1) + line(190, 74, 190, 182, 'var(--ink2)', 1);
  // Axis labels
  o += t(112, 222, 'Time (Q1, Q2, Q3) →', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(34, 150, 'Product', { anchor: 'middle', size: 11, bold: true });
  o += t(236, 98, 'Region', { anchor: 'middle', size: 11, bold: true });
  o += t(236, 114, '(Patna,', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(236, 128, 'Gaya,', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(236, 142, 'Bhagalpur)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  // Right: 5 Operations
  o += rect(316, 10, 354, 230, 'var(--surface)', 8);
  o += t(493, 32, 'Five Core OLAP Operations', { anchor: 'middle', size: 13, bold: true });
  var ops = [
    ['Roll-up', 'Aggregate up hierarchy (City → State → Country)', HI],
    ['Drill-down', 'Navigate to finer detail (Year → Quarter → Month)', OK],
    ['Slice', 'Fix 1 dimension (e.g., Time = Q1) → 2D table', DIM],
    ['Dice', 'Filter 2+ dimensions → smaller sub-cube', HI],
    ['Pivot', 'Rotate axes to view alternative cross-tab layout', OK]
  ];
  ops.forEach(function (op, i) {
    var y = 44 + i * 38;
    o += rect(330, y, 82, 30, op[2], 5, ACC) + t(371, y + 19, op[0], { anchor: 'middle', size: 11, bold: true });
    o += t(422, y + 19, op[1], { size: 11 });
  });
  return o + '</svg>';
})();

/* SVG 5: 4 NoSQL Database Models */
var nosqlModelsSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Four NoSQL database models: Key-Value (Redis, DynamoDB) storing key to opaque value pairs; Document (MongoDB, CouchDB) storing nested JSON or BSON documents; Column-Family (Cassandra, HBase) storing rows grouped into column families; and Graph (Neo4j) storing nodes and labelled relationship edges." style="' + S + ';max-width:680px;width:100%">';
  var cols = [
    { name: '1. Key-Value', ex: 'Redis, DynamoDB', fill: HI, lines: ['"u:101" → "Asha"', '"cart:9" → "{...}"'], use: 'Caching, sessions' },
    { name: '2. Document', ex: 'MongoDB, CouchDB', fill: OK, lines: ['{ id: 101,', '  tags: ["CS","DB"] }'], use: 'Catalogues, CMS' },
    { name: '3. Column-Family', ex: 'Cassandra, HBase', fill: DIM, lines: ['RowKey | CF1 | CF2', 'r1 | a:1,b:2 | c:9'], use: 'Logs, IoT, time-series' },
    { name: '4. Graph', ex: 'Neo4j, Amazon Neptune', fill: HI, lines: ['(Asha)-[LIKES]→(DB)', '(Asha)-[KNOWS]→(Dev)'], use: 'Social, fraud, routes' }
  ];
  cols.forEach(function (c, i) {
    var x = 12 + i * 166;
    o += rect(x, 14, 156, 202, 'var(--surface)', 8);
    o += rect(x + 8, 22, 140, 44, c.fill, 6, ACC);
    o += t(x + 78, 41, c.name, { anchor: 'middle', size: 12, bold: true });
    o += t(x + 78, 57, c.ex, { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
    o += rect(x + 10, 78, 136, 74, DIM, 4);
    o += t(x + 78, 108, c.lines[0], { anchor: 'middle', size: 10, mono: true });
    o += t(x + 78, 128, c.lines[1], { anchor: 'middle', size: 10, mono: true });
    o += t(x + 78, 174, 'Best for:', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
    o += t(x + 78, 194, c.use, { anchor: 'middle', size: 11, bold: true, fill: ACC });
  });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-dbms-storage-indexing',
  title: 'Database Storage, Indexing (B/B+ Trees), Data Warehouses, OLAP, NoSQL and Big Data',
  kind: 'full',
  verifiedNote: 'All numerical worked examples (blocking factor, file and index blocks, binary search I/Os, B-tree and B+ tree node orders, hashing, Apriori support/confidence/lift, and HDFS replication) are independently verified. Concepts follow Elmasri & Navathe (Fundamentals of Database Systems, 7th ed.), Silberschatz, Korth & Sudarshan (Database System Concepts, 7th ed.), Han, Kamber & Pei (Data Mining), and Sadalage & Fowler (NoSQL Distilled). Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, textbook-standard chapter covering how relational databases store records on disk blocks, how single-level (primary, clustering, secondary) and multilevel (B-tree and B+ tree) indexes accelerate queries, how static and dynamic hashing work, how distributed databases handle fragmentation, replication and the CAP theorem, how Data Warehouses and OLAP cubes differ from OLTP systems, how Data Mining discovers patterns via Apriori and clustering, and how NoSQL models and Hadoop Big Data systems scale beyond traditional RDBMS limits.',
    why: 'Syllabus chapter DB.7 is a goldmine of both direct conceptual MCQs and high-scoring formula numericals in Bihar STET Paper II (Computer Science) and BPSC TRE Higher Secondary Computer Science. Questions on dense vs sparse indexes, why DBMSs prefer B+ trees over B-trees, B/B+ tree order calculation, CAP theorem trade-offs, Star vs Snowflake schema, OLAP operations, Apriori support/confidence, and the four NoSQL families appear repeatedly across competitive CS examinations.',
    outcomes: [
      'Compute blocking factor (bfr), total file blocks (unspanned vs spanned), and linear vs binary search disk I/Os for heap, sequential and hashed files.',
      'Distinguish primary, clustering and secondary indexes, classify each as sparse or dense, and calculate index blocks and search I/O savings.',
      'Calculate the maximum order p of B-tree nodes and both internal order p and leaf order p_{leaf} of B+ tree nodes, and explain why DBMSs prefer B+ trees.',
      'Contrast static hashing (overflow chains) with dynamic Extendible Hashing (global vs local depth) and Linear Hashing.',
      'Explain distributed database fragmentation, replication, transparency levels, and the CAP theorem trade-offs (CP vs AP).',
      'Design Star vs Snowflake schemas, execute OLAP cube operations (Roll-up, Drill-down, Slice, Dice, Pivot), and contrast OLAP against OLTP.',
      'Trace the KDD pipeline, distinguish supervised vs unsupervised mining, compute Apriori support, confidence and lift, and map real-world workloads to the 4 NoSQL models and Hadoop HDFS/MapReduce.'
    ],
    prereq: [
      'DB.1–DB.3 Relational model, keys (primary, candidate, foreign) and SQL queries',
      'DB.5–DB.6 Normalisation and ACID transaction properties',
      'DS.4 Trees and balanced search trees; basic logarithms (base 2 and base p)'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Physical storage and file organisation: blocks, blocking factor, spanned vs unspanned, heap, sequential and hash files',
      level: 1,
      blocks: [
        { t: 'p', text: 'Every relational table you query in SQL must ultimately live on non-volatile **secondary storage** — magnetic hard disk drives (HDDs) or solid-state drives (SSDs) — because main memory (RAM) is volatile and too expensive to hold terabytes of institutional data. Operating systems and Database Management Systems (DBMS) never transfer a single byte or a single tuple at a time between disk and RAM. Instead, the disk is partitioned into fixed-size units called **disk blocks** or **pages** (typically `512` bytes, `4 KB`, `8 KB`, or `16 KB`). Every read or write transfers one complete block, called a **disk I/O** (block access).' },
        { t: 'p', text: 'Because a magnetic disk takes several milliseconds to seek a track and wait for platter rotation — thousands of times slower than RAM access — the **number of block accesses (disk I/Os)** is the primary performance metric in database storage and indexing. Even on SSDs, reading fewer pages dramatically reduces I/O latency and keeps the DBMS **buffer pool** (main-memory page cache) effective.' },
        { t: 'h', text: 'Records, blocking factor (bfr) and spanned vs unspanned organisation' },
        { t: 'p', text: 'A table is stored as a **file** of **records** (each record corresponds to one tuple/row). Records can be **fixed-length** (every record has the exact same byte size `R`, making offset calculation trivial) or **variable-length** (fields like `VARCHAR` differ in length, requiring delimiters or a slotted-page header array). For fixed-length records of size `R` bytes stored in blocks of size `B` bytes (`B ≥ R`), the number of complete records that fit inside one block is the **blocking factor (`bfr`)**:' },
        { t: 'list', items: [
          '**Blocking factor:** `bfr = floor(B / R)` records per block.',
          '**Total blocks for `r` records (unspanned):** `b = ceil(r / bfr)` blocks.',
          '**Unused (wasted) bytes per block (unspanned):** `B − (bfr × R)` bytes.'
        ] },
        { t: 'p', text: 'Two strategies govern what happens to the leftover bytes at the end of a disk block:' },
        { t: 'list', items: [
          '**Unspanned organisation:** A record is **never** allowed to cross a block boundary. If the remaining space `B − (bfr × R)` is smaller than `R`, it is left unused. Unspanned storage is simpler and faster to read because fetching any record requires at most one block access, and it is standard for fixed-length records when `R ≤ B`.',
          '**Spanned organisation:** Part of a record can be stored at the end of one block and the remainder in the next block, linked by a **block pointer** at the end of the first block. Spanned storage eliminates internal fragmentation and is **mandatory** whenever a single record is larger than a block (`R > B`, such as multimedia or large text rows). Ideal spanned block count is `ceil((r × R) / B)` (or `ceil((r × R) / (B − P))` when reserving `P` bytes per block for the continuation pointer).'
        ] },
        { t: 'callout', kind: 'analogy', title: 'Packing bricks into delivery crates', text: 'Think of each disk block as a **1024-gram crate** (`B = 1024`) and each database record as a **300-gram brick** (`R = 300`). In **unspanned** packing, you never break a brick in half: only `floor(1024 / 300) = 3` whole bricks fit per crate, leaving 124 g of empty space in every crate. In **spanned** packing, you slice the fourth brick and put its remaining piece in the next crate with a sticky note ("continued in Crate 2") — zero wasted space, but reassembling a split brick means opening two crates.' },
        { t: 'h', text: 'Core file organisations: Heap, Sequential (Ordered) and Hash' },
        { t: 'p', text: 'A **file organisation** defines how records are physically placed across disk blocks. Choosing the right organisation trades off insertion speed against search speed:' },
        { t: 'table', title: 'Comparison of Heap, Sequential (Ordered) and Hash file organisations (b blocks)', head: ['Organisation', 'Physical placement', 'Insertion cost', 'Equality search I/Os', 'Range query I/Os'], rows: [
          ['Heap (Unordered / Pile)', 'New record appended to the last block (or any free slot)', 'Very fast: O(1) — read & write last block', 'Linear scan: avg b/2, worst b', 'Full scan: b blocks'],
          ['Sequential (Ordered / Sorted)', 'Records kept sorted on an ordering field (e.g., RollNo)', 'Expensive: locate block + shift records (or overflow file)', 'Binary search on ordering field: ceil(log_{2}(b))', 'Fast on ordering field: binary search + sequential scan'],
          ['Hash (Direct / Random)', 'Hash function h(K) maps search key K directly to bucket address', 'Fast: O(1) — compute h(K) and insert into bucket', 'Fastest on hash key: O(1) (1–2 I/Os without overflow)', 'Poor: full scan of b blocks (ordering destroyed)']
        ] },
        { t: 'p', text: 'Notice a subtle exam favourite about **Heap** files: deletion in a heap file usually sets a **deletion marker** (tombstone bit) rather than immediately shifting all subsequent records, and periodic **file reorganisation** compacts the file to reclaim space. In **Sequential** files, maintaining strict sort order on every insert is costly, so practical DBMSs either use an **overflow (transaction) file** that is periodically merged with the master file, or attach a **B+ tree** index.' },
        { t: 'example', n: '1.1', level: 1, title: 'Blocking factor, total blocks and wasted space (unspanned)', problem: 'A student file has `r = 30,000` fixed-length records of size `R = 100` bytes each. The disk block size is `B = 1024` bytes. Assuming unspanned organisation, find the blocking factor, total number of blocks required, and total unused space across the file.', recognise: 'Fixed-length unspanned records → apply `bfr = floor(B / R)` and `b = ceil(r / bfr)`.', method: 'Compute `bfr` first (always round DOWN), then divide `r` by `bfr` (always round UP).', steps: [
          'Blocking factor: `bfr = floor(1024 / 100) = floor(10.24) = 10` records per block.',
          'Total data blocks: `b = ceil(30,000 / 10) = 3,000` blocks.',
          'Unused space per block: `1024 − (10 × 100) = 24` bytes.',
          'Total wasted space across all blocks: `3,000 × 24 = 72,000` bytes.'
        ], answer: '`bfr = 10` records/block; `b = 3,000` blocks; `72,000` bytes unused.', verify: 'Check capacity: `3,000 blocks × 10 records/block = 30,000` records, and `3,000 × 1024 = 3,072,000` total bytes = `3,000,000` record bytes + `72,000` wasted bytes.' },
        { t: 'example', n: '1.2', level: 2, title: 'Spanned vs unspanned block count comparison', problem: 'A table contains `r = 10,000` records, each `R = 300` bytes long, stored on a disk with block size `B = 1024` bytes. Compare the number of blocks needed under (a) unspanned organisation and (b) spanned organisation (first ideal, then reserving a 4-byte continuation pointer per block).', recognise: 'Large record size (`300` B) leaves noticeable waste per block → spanned saves substantial blocks.', method: 'Compute unspanned `ceil(r / floor(B / R))` versus spanned `ceil(r × R / usable_B)`.', steps: [
          'Unspanned: `bfr = floor(1024 / 300) = 3` records/block (wasting `124` bytes/block).',
          'Unspanned blocks: `b_{unspanned} = ceil(10,000 / 3) = ceil(3333.33) = 3,334` blocks.',
          'Ideal spanned (no pointer overhead): total data = `10,000 × 300 = 3,000,000` bytes; `b_{spanned} = ceil(3,000,000 / 1024) = ceil(2929.69) = 2,930` blocks.',
          'Spanned with 4-byte block pointer (`1020` usable bytes/block): `ceil(3,000,000 / 1020) = ceil(2941.18) = 2,942` blocks.'
        ], answer: 'Unspanned needs `3,334` blocks; spanned needs `2,930` blocks (ideal) or `2,942` blocks (with 4 B pointer) — saving ~392–404 blocks.', verify: '`3,334 − 2,942 = 392` blocks saved (~11.8 % storage reduction).' },
        { t: 'example', n: '1.3', level: 1, title: 'Linear search vs binary search disk I/Os', problem: 'For the 3,000-block file from Example 1.1, compare the number of block accesses needed to locate a record by `RollNo` if the file is (a) a Heap file (unordered) versus (b) a Sequential file sorted on `RollNo`.', recognise: 'Heap uses linear search (`b/2` avg, `b` worst); ordered file uses binary search (`ceil(log_{2}(b))` worst).', method: 'Evaluate both formulas for `b = 3,000`.', steps: [
          'Heap (unordered): on average we scan half the blocks = `3,000 / 2 = 1,500` block accesses; worst case (or record not found) = `3,000` block accesses.',
          'Sequential (sorted on `RollNo`): binary search takes at most `ceil(log_{2}(3,000))` block accesses.',
          'Since `2^{11} = 2,048` and `2^{12} = 4,096`, `log_{2}(3,000) ≈ 11.55`, so `ceil(11.55) = 12` block accesses.'
        ], answer: 'Heap: `1,500` average (`3,000` worst) I/Os; Sequential: at most `12` I/Os (125× faster on average).', verify: 'After 12 binary-search steps, `3000 / 2^{12} < 1`, guaranteeing the single target block is isolated.' },
        { t: 'callout', kind: 'trap', title: 'Rounding direction trap: floor for bfr, ceil for blocks!', text: 'Students frequently invert rounding. You can **never** squeeze a fractional record into an unspanned block, so `bfr = floor(B / R)` always rounds **down**. Conversely, even 1 leftover record still requires a whole extra block, so `b = ceil(r / bfr)` always rounds **up**.' },
        { t: 'hinglish', text: '**Hinglish recap:** DBMS disk se ek-ek row nahi, poora **block (page)** uthata hai — isi ko ek **disk I/O** kehte hain. Ek block mein kitne records aayenge? `bfr = floor(B / R)` (hamesha neeche round karo). Total blocks = `ceil(r / bfr)` (hamesha upar round karo). **Unspanned** mein record toot-ta nahi; **spanned** mein block boundary paar kar sakta hai. Heap file mein search `b/2` (slow), Sequential sorted file mein binary search `ceil(log_{2}(b))` (fast), aur Hash file mein direct `O(1)` lookup milta hai.' }
      ]
    },
    {
      id: 't2',
      title: '2. Single-level ordered indexes: Primary, Clustering and Secondary (Dense vs Sparse)',
      level: 1,
      blocks: [
        { t: 'p', text: 'Even binary search on a 3,000-block sorted file needs 12 disk I/Os, and it works **only** on the single attribute by which the file is physically sorted. If a user searches the `Student` table by `Email` or `Aadhaar` instead of `RollNo`, the database would have to scan all 3,000 blocks! An **index** solves this problem in the exact same way a textbook index works: it is a smaller auxiliary **access structure** storing `(search-key value, pointer)` pairs sorted by the search key.' },
        { t: 'p', text: 'Because an index entry `(V, P)` is much smaller than a full data record `R` (say 15 bytes instead of 100 bytes), the index file occupies far fewer blocks than the data file. Searching the compact index takes fewer disk I/Os, and following the pointer jumps directly to the required data block in **1 extra I/O**.' },
        { t: 'h', text: 'Dense vs Sparse indexes' },
        { t: 'p', text: 'Every ordered index is classified as either **dense** or **sparse** depending on how many index entries it maintains:' },
        { t: 'list', items: [
          '**Dense index:** Contains an index entry for **every search-key value** (or every record) in the data file. It can answer existence checks (`COUNT`, `EXISTS`) from the index alone, works even on **unordered** files, and supports fast lookup, but consumes more disk space and requires updates on every insert/delete.',
          '**Sparse (non-dense) index:** Contains index entries for **only some** of the records — typically **one entry per data block** (using the first record of each block, called the **block anchor**). A sparse index is **only possible when the data file is physically ordered** on the indexed field! To find key `K`, binary-search the sparse index for the largest anchor `≤ K`, fetch that one data block, and scan inside RAM.'
        ] },
        { t: 'svg', svg: denseSparseSvg, title: 'Dense Index vs Sparse Index', caption: 'A dense index stores one pointer per record; a sparse index stores only one block-anchor pointer per sorted data block.' },
        { t: 'h', text: 'The three single-level ordered indexes (Elmasri & Navathe classification)' },
        { t: 'p', text: 'Examiners love testing the exact textbook distinction among **Primary**, **Clustering**, and **Secondary** indexes. Remember that the classification depends on **two binary questions**: (1) Is the data file physically **ordered** on this field? (2) Is the indexed field a **key** (unique values) or **non-key** (duplicate values allowed)?' },
        { t: 'table', title: 'Primary vs Clustering vs Secondary Index — complete exam matrix', head: ['Index type', 'Data file ordered on field?', 'Field unique (Key)?', 'Dense or Sparse?', 'Number of index entries (r_{i})', 'Max per table'], rows: [
          ['Primary Index', 'Yes (ordered)', 'Yes (Key — unique)', 'Sparse (1 entry per data block)', 'r_{i} = b (number of data blocks)', 'At most 1'],
          ['Clustering Index', 'Yes (ordered)', 'No (Non-key — duplicates)', 'Sparse (1 entry per distinct field value)', 'r_{i} = number of distinct values', 'At most 1'],
          ['Secondary Index (on key)', 'No (unordered)', 'Yes (Candidate key)', 'ALWAYS Dense (1 entry per record)', 'r_{i} = r (number of records)', 'Many allowed'],
          ['Secondary Index (on non-key)', 'No (unordered)', 'No (Non-key)', 'ALWAYS Dense (or pointer-bucket indirection)', 'r_{i} = r (or distinct values + buckets)', 'Many allowed']
        ] },
        { t: 'callout', kind: 'recognise', title: 'The Golden Rule of Single-Level Indexes', text: 'Because a physical file can be sorted in only **one** physical order at a time, a table can have **at most ONE** Primary Index OR **at most ONE** Clustering Index (never both at once). However, it can have **any number of Secondary Indexes** — and every Secondary Index MUST be **dense**, because records with nearby secondary-key values are scattered randomly across different disk blocks.' },
        { t: 'p', text: 'In a **Clustering Index** (for example, `Employee` records physically grouped by `Dept_ID`), each distinct `Dept_ID` gets one index entry pointing to the **first block** containing employees of that department. If a department spans multiple blocks, they are chained or stored contiguously. To keep insertions clean, each distinct value can start on a new block (block-level separation), trading a tiny amount of space for easy insertion.' },
        { t: 'example', n: '2.1', level: 2, title: 'Primary index blocks and binary-search disk I/Os', problem: 'Consider the `30,000`-record file from Example 1.1 (`R = 100` B, `B = 1024` B, `bfr = 10`, `b = 3,000` data blocks), ordered by primary key `RollNo`. Build a **Primary Index** where key size `V = 9` bytes and block pointer `P = 6` bytes. Find the index blocking factor, total index blocks, and worst-case disk I/Os to search a record.', recognise: 'Primary index is SPARSE → `r_{i} = b` (one anchor entry per data block, NOT per record!).', method: 'Compute `R_{i} = V + P`, `bfr_{i} = floor(B / R_{i})`, `b_{i} = ceil(b / bfr_{i})`, then `ceil(log_{2}(b_{i})) + 1`.', steps: [
          'Index entry size: `R_{i} = V + P = 9 + 6 = 15` bytes.',
          'Index blocking factor: `bfr_{i} = floor(1024 / 15) = floor(68.26) = 68` entries/block.',
          'Primary index is sparse, so `r_{i} = b = 3,000` index entries.',
          'Number of index blocks: `b_{i} = ceil(3,000 / 68) = ceil(44.12) = 45` blocks.',
          'Worst-case search I/Os: binary search on 45 index blocks + 1 data block fetch = `ceil(log_{2}(45)) + 1 = 6 + 1 = 7` block accesses (since `2^{5} = 32 < 45 ≤ 64 = 2^{6}`).'
        ], answer: '`bfr_{i} = 68`; `b_{i} = 45` index blocks; `7` block accesses (down from `12` without index).', verify: '`45 × 68 = 3,060 ≥ 3,000` entries fit in 45 blocks; 6 binary-search probes narrow 45 blocks to 1 index block, plus 1 I/O for the data block = 7.' },
        { t: 'example', n: '2.2', level: 2, title: 'Secondary index blocks and I/Os on an unordered key', problem: 'On the exact same `30,000`-record file (`B = 1024` B), build a **Secondary Index** on an unordered candidate key `Email_ID` (`V = 9` B, `P = 6` B). Calculate the number of index blocks and worst-case search I/Os, and compare with Example 2.1.', recognise: 'Secondary index is ALWAYS DENSE → `r_{i} = r = 30,000` entries (one per record!).', method: 'Use the same `bfr_{i} = 68`, but divide `r = 30,000` instead of `b = 3,000`.', steps: [
          'Index entry size `R_{i} = 15` B and `bfr_{i} = floor(1024 / 15) = 68` entries/block.',
          'Because a secondary index must be dense, `r_{i} = r = 30,000` entries.',
          'Number of index blocks: `b_{i} = ceil(30,000 / 68) = ceil(441.18) = 442` blocks.',
          'Worst-case search I/Os: `ceil(log_{2}(442)) + 1 = 9 + 1 = 10` block accesses (since `2^{8} = 256 < 442 ≤ 512 = 2^{9}`).'
        ], answer: '`b_{i} = 442` index blocks (almost 10× larger than Primary Index); `10` block accesses (vs `1,500` average without index!).', verify: '`442 × 68 = 30,056 ≥ 30,000`; without this index, searching an unordered field required scanning `1,500` blocks on average — a **150× speedup**.' },
        { t: 'example', n: '2.3', level: 1, title: 'Clustering index block count', problem: 'An `Employee` file of `50,000` records is physically sorted on non-key attribute `Dept_ID`, which has `200` distinct values. Given `B = 1024` B, `Dept_ID` size `V = 6` B, and block pointer `P = 6` B, how many blocks does a clustering index need, and how many I/Os locate the first block of a department?', recognise: 'Clustering index stores 1 entry per distinct value of the ordering non-key field → `r_{i} = 200`.', method: 'Compute `bfr_{i} = floor(1024 / 12)` and `b_{i} = ceil(200 / bfr_{i})`.', steps: [
          'Index entry size: `R_{i} = 6 + 6 = 12` bytes.',
          'Index blocking factor: `bfr_{i} = floor(1024 / 12) = 85` entries/block.',
          'Number of index entries: `r_{i} = 200` (one per distinct `Dept_ID`).',
          'Index blocks: `b_{i} = ceil(200 / 85) = ceil(2.35) = 3` blocks.',
          'I/Os to reach the first data block of a department: `ceil(log_{2}(3)) + 1 = 2 + 1 = 3` block accesses.'
        ], answer: '`3` index blocks; `3` disk I/Os to reach the first matching data block.', verify: '`3 × 85 = 255 ≥ 200`, while `2 × 85 = 170 < 200`, confirming exactly 3 index blocks.' },
        { t: 'callout', kind: 'mistake', title: 'Never forget the "+ 1" data-block I/O!', text: 'When a question asks for total block accesses to **retrieve a record** using a single-level index, `ceil(log_{2}(b_{i}))` only finds the **index entry**. You must add **+ 1** to actually read the data block pointed to by that entry! Only omit `+ 1` if the question explicitly asks for I/Os to search the *index alone*.' },
        { t: 'hinglish', text: '**Hinglish recap:** Single-level index teen tarah ke hote hain: **Primary** (ordered + key → sparse, `b` entries), **Clustering** (ordered + non-key → sparse, distinct values jitni entries), aur **Secondary** (unordered → **hamesha dense**, `r` entries). Ek table mein sirf ek Primary ya ek Clustering index ho sakta hai, par Secondary indexes kitne bhi bana sakte hain. Record dhoondhne ke total I/Os = `ceil(log_{2}(b_{i})) + 1`.' }
      ]
    },
    {
      id: 't3',
      title: '3. Multilevel indexing and B-Trees: fanout, node structure, order p calculation and balanced height',
      level: 2,
      blocks: [
        { t: 'p', text: 'In Example 2.2, our single-level secondary index occupied `442` blocks, so binary search still needed `ceil(log_{2}(442)) = 9` index I/Os because each probe only cuts the remaining search space in **half** (base 2). What if a national database has `100,000` index blocks? Binary search would take `17` I/Os! The breakthrough idea of **multilevel indexing** is remarkably simple: because the first-level index is itself a **sorted file**, we can build a **sparse primary index on top of the first-level index**, then another index on top of that, repeating until the top level fits inside **a single disk block** (the root).' },
        { t: 'p', text: 'Each index block holds `fo = bfr_{i}` entries — called the **fanout** of the index. Instead of cutting the search space by a factor of `2` per disk read, every level cuts the search space by a factor of `fo` (often `50` to `500`!). Thus the number of index levels shrinks from `log_{2}(b_{1})` down to `t = ceil(log_{fo}(b_{1})) + 1` (Wait: let us be precise — if `b_{1} = 1`, `t = 1` level; in general, `b_{k} = ceil(b_{k-1} / fo)` until `b_{t} = 1`, which gives `t = ceil(log_{fo}(b_{1})) + 1` when `b_{1} > 1`? Check: if `b_{1} = 68` and `fo = 68`, then `b_{2} = ceil(68/68) = 1`, so `t = 2` levels, and `ceil(log_{68}(68)) + 1 = 1 + 1 = 2`! Exact!). Total disk I/Os to retrieve a record = `t + 1` (one read per index level, plus one data block read — and if the root block is pinned in RAM, even 1 fewer I/O!).' },
        { t: 'example', n: '3.1', level: 2, title: 'Converting a 442-block secondary index into a multilevel index', problem: 'Convert the 442-block secondary index from Example 2.2 (`fo = bfr_{i} = 68`) into a multilevel index. Find the number of blocks at each level, the total number of levels `t`, and the total disk I/Os to locate a record.', recognise: 'Repeatedly divide by `fo = 68` and round UP (`ceil`) until a level has exactly `1` block.', method: 'Compute `b_{2} = ceil(b_{1} / fo)`, `b_{3} = ceil(b_{2} / fo)`, etc.', steps: [
          'Level 1 (base secondary index): `b_{1} = 442` blocks.',
          'Level 2: `b_{2} = ceil(442 / 68) = ceil(6.5) = 7` blocks.',
          'Level 3 (root): `b_{3} = ceil(7 / 68) = 1` block → stop!',
          'Total index levels `t = 3`. Total index blocks = `442 + 7 + 1 = 450` blocks (only 8 extra blocks!).',
          'Total disk I/Os to retrieve a record = `t + 1 = 3 + 1 = 4` block accesses (down from `10` in single-level binary search!).'
        ], answer: '3 levels (`442`, `7`, `1` blocks); only `4` disk I/Os per search.', verify: 'Check `ceil(log_{68}(442)) + 1`: since `68^{1} = 68 < 442 ≤ 4624 = 68^{2}`, `ceil(log_{68}(442)) = 2`, so `t = 2 + 1 = 3` levels.' },
        { t: 'h', text: 'Why static multilevel indexes fail on updates — enter B-Trees!' },
        { t: 'p', text: 'A static multilevel index is essentially a sorted file on top of another sorted file. As soon as you insert or delete records, blocks overflow and split, ruining the neat hierarchy unless you periodically rebuild the entire index. **B-Trees** (invented by Rudolf Bayer and Edward McCreight in 1972) solve this by leaving **free space inside every node** (keeping every non-root node at least half full) and dynamically **splitting** full nodes on insertion and **merging/borrowing** underfull nodes on deletion — keeping the tree **perfectly height-balanced** at all times.' },
        { t: 'h', text: 'B-Tree structure, properties and order p calculation' },
        { t: 'p', text: 'In DBMS textbooks (Elmasri & Navathe), a **B-tree of order `p`** (where `p` is the **maximum number of tree/child pointers** per node) satisfies these exact invariants:' },
        { t: 'list', items: [
          '**Node format:** `<P_{1}, <K_{1}, P_{r1}>, P_{2}, <K_{2}, P_{r2}>, ..., <K_{q-1}, P_{r(q-1)}>, P_{q}>`, where `P_{i}` is a **tree (child) pointer** (`P` bytes), `K_{i}` is a **search key** (`K` bytes), and `P_{ri}` is a **record/data pointer** (`P_{r}` bytes) pointing directly to the data block or record.',
          '**Sorted keys:** Within each node, `K_{1} < K_{2} < ... < K_{q-1}`, and all keys in subtree `P_{i}` lie strictly between `K_{i-1}` and `K_{i}`.',
          '**Occupancy rules:** Every node has **at most `p` children** (`p − 1` keys). Every **non-root** node has **at least `ceil(p / 2)` children** (`ceil(p / 2) − 1` keys). The **root** has at least `2` children (`1` key) unless it is a leaf.',
          '**Uniform leaf depth:** Every leaf node is at the **exact same level** (same distance from the root), guaranteeing `O(log_{p}(N))` worst-case search, insertion and deletion!',
          '**Order `p` equation (MUST MEMORISE):** A node must fit inside one disk block of size `B` bytes, so: `p × P + (p − 1) × (K + P_{r}) ≤ B`.'
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Fast rearrangement of the B-Tree order formula', text: 'Expand `p × P + (p − 1)(K + P_{r}) ≤ B` into `p(P + K + P_{r}) ≤ B + K + P_{r}`, which gives **`p = floor((B + K + P_{r}) / (P + K + P_{r}))`** in one division! Always verify by plugging `p` back into the original inequality.' },
        { t: 'example', n: '3.2', level: 2, title: 'Calculating B-Tree order p from block and pointer sizes', problem: 'A B-tree index is built on a disk with block size `B = 512` bytes, search key size `K = 9` bytes, tree (block) pointer `P = 6` bytes, and record (data) pointer `P_{r} = 7` bytes. Calculate the maximum order `p` of this B-tree.', recognise: 'B-tree stores BOTH tree pointers `P` and record pointers `P_{r}` inside every node → use `p·P + (p − 1)(K + P_{r}) ≤ B`.', method: 'Substitute `B = 512`, `P = 6`, `K = 9`, `P_{r} = 7` and solve for the largest integer `p`.', steps: [
          'Write the node-size inequality: `p × 6 + (p − 1) × (9 + 7) ≤ 512`.',
          'Simplify: `6p + 16(p − 1) ≤ 512` → `6p + 16p − 16 ≤ 512` → `22p ≤ 528`.',
          'Divide: `p ≤ 528 / 22 = 24`.',
          'Therefore, the maximum B-tree order is `p = 24` (up to `24` child pointers and `23` keys per node).'
        ], answer: 'Maximum B-tree order `p = 24`.', verify: 'Plug `p = 24` back in: `24 × 6 + 23 × 16 = 144 + 368 = 512 ≤ 512` bytes (exact fit!).' },
        { t: 'example', n: '3.3', level: 3, title: 'B-Tree occupancy bounds and maximum keys at height 3', problem: 'For the B-tree of order `p = 24` from Example 3.2, find (a) the minimum and maximum number of children and keys in a non-root internal node, and (b) the maximum number of keys a 3-level B-tree can hold (root at level 1).', recognise: 'Min children = `ceil(p/2)`, max children = `p`; max keys in an `h`-level B-tree = `p^{h} − 1`.', method: 'Sum maximum keys level by level and cross-check with `p^{h} − 1`.', steps: [
          'Non-root node children: minimum = `ceil(24 / 2) = 12`, maximum = `24`.',
          'Non-root node keys: minimum = `12 − 1 = 11`, maximum = `24 − 1 = 23`.',
          'Level 1 (1 root node): max `23` keys.',
          'Level 2 (`24` nodes): max `24 × 23 = 552` keys.',
          'Level 3 (`24^{2} = 576` leaf nodes): max `576 × 23 = 13,248` keys.',
          'Total max keys across 3 levels = `23 + 552 + 13,248 = 13,823` keys.'
        ], answer: 'Non-root: `12–24` children (`11–23` keys); max keys in 3 levels = `13,823`.', verify: 'Closed-form check: `p^{3} − 1 = 24^{3} − 1 = 13,824 − 1 = 13,823`. Exact match!' },
        { t: 'callout', kind: 'trap', title: 'B-Tree "order" convention in exams', text: 'In Elmasri & Navathe (the standard Indian university and GATE/STET/TRE textbook), order `p` is the **maximum number of children (pointers)** per node, so max keys = `p − 1`. A few older texts (Knuth/Cormen) define minimum degree `t` where max children = `2t`. Whenever a problem gives `B`, `K`, `P`, and `P_{r}` and asks for "order `p`", always use the Navathe formula `p·P + (p − 1)(K + P_{r}) ≤ B`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Multilevel index mein har level par search space `2` se nahi, balki **fanout (`fo`)** se divide hota hai — isliye 442 blocks ka index sirf 3 levels (4 I/Os) mein simat jata hai. **B-Tree** isi ko dynamic aur hamesha **balanced** rakhta hai: har non-root node kam se kam aadha bhara (`ceil(p/2)` children) hota hai aur sabhi leaves ek hi level par rehti hain. Order formula yaad rakho: `p·P + (p − 1)(K + P_{r}) ≤ B`.' }
      ]
    },
    {
      id: 't4',
      title: '4. B+ Trees in DBMS indexing: higher fanout, linked leaves, internal vs leaf order and B-Tree vs B+ Tree',
      level: 2,
      blocks: [
        { t: 'p', text: 'Although B-trees are balanced and fast, almost every production relational DBMS — including **MySQL (InnoDB)**, **PostgreSQL**, **Oracle**, **SQL Server**, and **SQLite** — uses **B+ Trees** rather than plain B-trees for disk indexing. Understanding *why* is one of the single most frequently tested concepts in DBMS exams.' },
        { t: 'p', text: 'A **B+ Tree** modifies a B-tree in two transformative ways:' },
        { t: 'list', items: [
          '**Data pointers (`P_{r}`) are stored ONLY in leaf nodes:** Internal (non-leaf) nodes store **only search keys (`K`) and child pointers (`P`)** — they serve purely as a routing directory. Removing `P_{r}` from every internal node frees up substantial space inside each disk block, allowing a much **higher branching factor (order `p`)**, which yields a **shorter tree** and fewer disk I/Os per lookup!',
          '**All leaf nodes are linked horizontally (linked list / sequence set):** Every key in the database appears in a leaf node (even keys copied upward into internal nodes for routing), and each leaf node carries a `P_{next}` sibling pointer to the next leaf in sorted key order. Therefore, **range queries** (such as `WHERE salary BETWEEN 40000 AND 60000` or `ORDER BY roll_no`) locate the first key once at a leaf and then simply walk right along the linked leaves — never climbing back up to internal nodes!'
        ] },
        { t: 'svg', svg: btreeBplusSvg, title: 'B-Tree vs B+ Tree architecture', caption: 'B+ trees drop data pointers from internal nodes to pack more routing keys per block, and link all leaf nodes horizontally for sequential range scans.' },
        { t: 'h', text: 'Two separate order formulas in a B+ Tree: internal (p) vs leaf (p_{leaf})' },
        { t: 'p', text: 'Because internal nodes and leaf nodes store **different** fields in a B+ tree, they have **two different orders** — a classic GATE/STET/TRE numerical!' },
        { t: 'list', items: [
          '**Internal (non-leaf) node order `p`:** Holds `p` child pointers (`P` bytes each) and `p − 1` routing keys (`K` bytes each), with NO record pointers: **`p × P + (p − 1) × K ≤ B`** → shortcut: `p = floor((B + K) / (P + K))`.',
          '**Leaf node order `p_{leaf}`:** Holds `p_{leaf}` pairs of `(key, record pointer)` plus **1 sibling pointer** `P_{next}` (of size `P` bytes) to the next leaf block: **`p_{leaf} × (K + P_{r}) + P ≤ B`** → shortcut: `p_{leaf} = floor((B − P) / (K + P_{r}))`. (If doubly linked with `P_{prev}` and `P_{next}`, subtract `2P` instead of `P`.)'
        ] },
        { t: 'p', text: 'In a B+ tree, **every search** — whether the key was seen as a routing guide in an internal node or not — must continue all the way down to a **leaf node** to fetch its record pointer `P_{r}`. This makes lookup time completely uniform (`h` node reads + 1 data block read). Meanwhile, insertion into a full leaf splits the leaf and **copies** the middle key upward (keeping the key in the leaf too), whereas splitting an internal node **pushes** the middle key upward just like in a B-tree.' },
        { t: 'table', title: 'B-Tree vs B+ Tree — head-to-head exam comparison', head: ['Feature', 'B-Tree', 'B+ Tree'], rows: [
          ['Where are data pointers (P_{r}) stored?', 'Both internal nodes AND leaf nodes', 'ONLY in leaf nodes'],
          ['Duplicate keys between internal & leaf?', 'No — each key appears exactly once in the tree', 'Yes — internal routing keys are duplicated in leaves'],
          ['Internal node order (fanout p)', 'Lower: p·P + (p − 1)(K + P_{r}) ≤ B', 'Higher: p·P + (p − 1)K ≤ B'],
          ['Tree height for same N records', 'Taller (more disk I/Os)', 'Shorter (fewer disk I/Os)'],
          ['Leaf nodes linked horizontally?', 'No', 'Yes (singly or doubly linked list — sequence set)'],
          ['Range queries & full sorted scans', 'Slow (must perform in-order tree traversal)', 'Very fast (find start leaf, follow sibling links)'],
          ['Search path length', 'Variable (can terminate early at root/internal node)', 'Uniform (always terminates at a leaf node)'],
          ['Deletion complexity', 'Harder (deleting internal key requires predecessor/successor swap)', 'Simpler (record always deleted from a leaf; routing key may even stay)']
        ] },
        { t: 'example', n: '4.1', level: 2, title: 'B+ Tree internal order p and leaf order p_{leaf}', problem: 'Using the exact same disk and field sizes as Example 3.2 (`B = 512` B, `K = 9` B, `P = 6` B, `P_{r} = 7` B), calculate (a) the maximum internal-node order `p` and (b) the maximum leaf-node order `p_{leaf}` of a B+ tree (with 1 next-leaf pointer per leaf).', recognise: 'Internal node omits `P_{r}`; leaf node holds `(K + P_{r})` entries plus one `P` sibling pointer.', method: 'Solve `p·P + (p − 1)·K ≤ B` for `p`, and `p_{leaf}·(K + P_{r}) + P ≤ B` for `p_{leaf}`.', steps: [
          'Internal node: `6p + 9(p − 1) ≤ 512` → `15p − 9 ≤ 512` → `15p ≤ 521`.',
          '`p = floor(521 / 15) = floor(34.73) = 34` (34 child pointers, 33 routing keys).',
          'Leaf node: `p_{leaf} × (9 + 7) + 6 ≤ 512` → `16 × p_{leaf} ≤ 506`.',
          '`p_{leaf} = floor(506 / 16) = floor(31.625) = 31` data-pointer entries per leaf.'
        ], answer: 'Internal order `p = 34`; leaf order `p_{leaf} = 31`.', verify: 'Internal: `34 × 6 + 33 × 9 = 204 + 297 = 501 ≤ 512`. Leaf: `31 × 16 + 6 = 496 + 6 = 502 ≤ 512`. Compare `p = 34` here vs `p = 24` in the B-tree of Example 3.2 — a **41.7 % jump in fanout**!' },
        { t: 'example', n: '4.2', level: 3, title: 'B+ Tree maximum record capacity and range-query I/Os', problem: 'For the B+ tree of Example 4.1 (`p = 34`, `p_{leaf} = 31`), find (a) the maximum number of data records indexable in a 3-level B+ tree (root → internal → leaf), and (b) the index block accesses needed for a range query matching 90 consecutive keys (assuming leaves are full).', recognise: 'All data entries live ONLY in leaves → max records = `p^{h-1} × p_{leaf}` for `h` levels.', method: 'Multiply leaf count `p^{2}` by `p_{leaf}`; for range query, traverse `h = 3` levels then follow sibling links.', steps: [
          'Level 1 (root) points to up to `34` internal nodes at Level 2.',
          'Level 2 points to up to `34 × 34 = 1,156` leaf nodes at Level 3.',
          'Each leaf holds up to `31` record pointers, so max records = `1,156 × 31 = 35,836` (more than 2.5× the 13,823 capacity of the 3-level B-tree!).',
          'For 90 consecutive keys: reaching the first leaf takes `3` I/Os (root → internal → leaf). Since 90 keys span `ceil(90 / 31) = 3` leaf blocks, we follow `2` sibling pointers → `3 + 2 = 5` total index I/Os.'
        ], answer: 'Max capacity = `35,836` records; range query takes `5` index block accesses.', verify: 'Check `1,156 × 31 = 35,836`. With `31` keys per leaf, `3` leaves hold up to `93 ≥ 90` keys, needing only 2 horizontal hops after reaching the first leaf.' },
        { t: 'callout', kind: 'exam', title: 'Why DBMSs choose B+ Trees — 3-point exam answer', text: 'Whenever an MCQ asks *"Why are B+ trees preferred over B-trees in database indexing?"*, look for these exact three reasons: (1) **Higher fanout** (internal nodes hold no data pointers → shorter height → fewer disk I/Os), (2) **Fast range queries & sequential access** (linked leaf nodes), and (3) **Uniform search time & simpler deletion** (every lookup ends at a leaf).' },
        { t: 'hinglish', text: '**Hinglish recap:** Asli databases (MySQL, PostgreSQL, Oracle) **B-Tree** nahi, **B+ Tree** use karte hain. Do bade faayde: (1) Internal nodes mein data pointer (`P_{r}`) nahi hota, isliye zyada keys fit hoti hain (**higher fanout → chhoti height → kam disk I/Os**); (2) Saare leaf nodes aapas mein **linked list** ki tarah jude hote hain, toh `BETWEEN` jaise **range queries** bijli ki tezi se chalte hain!' }
      ]
    },
    {
      id: 't5',
      title: '5. Hashing in DBMS: static hashing (overflow chains) vs dynamic hashing (Extendible & Linear)',
      level: 2,
      blocks: [
        { t: 'p', text: 'Tree-based indexes (B and B+ trees) execute searches in `O(log_{p}(N))` disk I/Os — typically 3 or 4 block reads. Can we do even better for **exact-match equality queries** like `WHERE emp_id = 4082`? Yes: **hashing** computes the disk address of a record directly from its search key `K` using a **hash function `h(K)`**, achieving **`O(1)` average lookup** (ideally 1 single disk I/O!).' },
        { t: 'p', text: 'In database terminology, the storage space is divided into `M` **buckets** (each bucket is one or more contiguous disk blocks). A hash function maps the search key `K` to a bucket index in `{0, 1, ..., M − 1}` — most commonly via the division method `h(K) = K mod M` (where `M` is chosen as a prime number to minimise clustering). A **collision** occurs when two distinct keys hash to the same bucket; a **bucket overflow** occurs when a bucket is already full (`bfr` records) and another record hashes to it.' },
        { t: 'h', text: 'Static Hashing and the overflow-chain problem' },
        { t: 'p', text: 'In **Static Hashing**, the number of primary buckets `M` is **fixed** at file creation time. When a bucket overflows, the DBMS handles it using one of three overflow-resolution techniques:' },
        { t: 'list', items: [
          '**Chaining (Overflow buckets — most common in DBMS):** An overflow disk block is allocated and linked via a pointer to the full primary bucket, forming a linked list of overflow buckets.',
          '**Open Addressing (Linear Probing):** Scan sequentially to the next bucket `(h(K) + 1) mod M` until a free slot is found (poor deletion behaviour and primary clustering).',
          '**Multiple Hashing:** Apply a second hash function `h_{2}(K)` if the first bucket is full.'
        ] },
        { t: 'p', text: 'Static hashing has two severe limitations as a database grows or shrinks: (1) if you allocate too few buckets, **long overflow chains** form and search degrades from `O(1)` toward `O(n)`; (2) if you over-allocate buckets for future growth, huge disk space is wasted. Reorganising a static hash file requires locking the table and rehashing **every single record** into a new `M`. Moreover, hashing destroys key order, so it is **useless for range queries** (`<`, `>`, `BETWEEN`).' },
        { t: 'h', text: 'Dynamic Hashing: Extendible Hashing and Linear Hashing' },
        { t: 'p', text: '**Dynamic hashing** allows the number of buckets to grow and shrink gracefully on the fly without rehashing the entire file. Two classic schemes appear in DBMS syllabi:' },
        { t: 'list', items: [
          '**Extendible Hashing (Directory-based):** Uses a **directory** (array of `2^{d}` bucket pointers) indexed by the first (or last) **`d` bits** of the hash value `h(K)`. Here `d` is the **Global Depth** (number of bits used by the directory). Each individual bucket `j` stores its own **Local Depth `d′`** (`d′ ≤ d`), which indicates how many bits all keys inside bucket `j` share. Multiple directory entries can point to the same bucket whenever `d′ < d` (specifically, `2^{d − d′}` directory entries point to that bucket).',
          '**How splitting works in Extendible Hashing:** When a bucket overflows, we check its local depth `d′` against global depth `d`: (a) **Case 1 (`d′ < d`):** Simply split the overflowing bucket into two, increment `d′` by 1, redistribute only that bucket’s keys, and update the directory pointers — **NO directory doubling needed!** (b) **Case 2 (`d′ == d`):** Double the directory size (`d → d + 1`, so directory grows from `2^{d}` to `2^{d+1}` entries), then split ONLY the overflowing bucket and increment its `d′`. Notice: Extendible hashing uses **zero overflow chains** (unless duplicate keys exceed bucket capacity) and guarantees at most **2 disk I/Os** (1 for directory if not in RAM + 1 for data bucket)!',
          '**Linear Hashing (Directory-free):** Avoids the directory altogether! It starts with `M` buckets (`0 .. M − 1`), a **split pointer `next`** (initially `0`), and a level `i`. Buckets are split **in strict linear order** (`0, 1, 2, ...`) whenever an overflow occurs (or load factor exceeds a threshold) — even if the bucket that overflowed is *not* the one currently pointed to by `next`! Temporary overflow chains are allowed until `next` catches up and splits that bucket. When `next` reaches `M`, the file has doubled (`2M` buckets), `i` increments, and `next` resets to `0`.'
        ] },
        { t: 'table', title: 'Static vs Extendible vs Linear Hashing', head: ['Property', 'Static Hashing', 'Extendible Hashing', 'Linear Hashing'], rows: [
          ['Number of buckets', 'Fixed (M)', 'Dynamic (grows/shrinks)', 'Dynamic (grows 1 bucket at a time)'],
          ['Uses a directory?', 'No', 'Yes (2^{d} pointers, doubles when d′ = d)', 'No (uses split pointer next)'],
          ['Overflow chains?', 'Yes (grows long over time)', 'No (except identical hash collisions)', 'Yes (short, temporary until split)'],
          ['Lookup cost', 'O(1) + overflow chain length', 'At most 2 I/Os (1 if directory in RAM)', 'O(1) average (~1.1–1.2 I/Os)'],
          ['Best for range queries?', 'No', 'No', 'No (use B+ tree for ranges!)']
        ] },
        { t: 'example', n: '5.1', level: 1, title: 'Static hashing overflow chain I/O degradation', problem: 'A static hash file uses `h(K) = K mod 7` with `7` primary buckets (`0..6`), each holding `bfr = 2` records. Keys `10, 24, 31, 17, 45` are inserted in that order. Trace bucket placements and find how many block accesses are needed to search for key `45`.', recognise: 'Compute `K mod 7` for each key; whenever a bucket exceeds 2 records, chain an overflow block.', method: 'Insert each key sequentially and count primary + overflow hops to reach `45`.', steps: [
          '`10 mod 7 = 3` → Primary Bucket 3: `[10]`.',
          '`24 mod 7 = 3` → Primary Bucket 3: `[10, 24]` (now FULL).',
          '`31 mod 7 = 3` → Primary Bucket 3 full → allocate Overflow 3a: `[31]`.',
          '`17 mod 7 = 3` → Overflow 3a: `[31, 17]` (now FULL).',
          '`45 mod 7 = 3` → Overflow 3a full → allocate Overflow 3b: `[45]`.',
          'Searching for `45` reads: Primary Bucket 3 → Overflow 3a → Overflow 3b = `3` block accesses.'
        ], answer: 'Key `45` sits in the second overflow block (3b) and requires `3` disk I/Os.', verify: 'All 5 keys satisfy `K ≡ 3 (mod 7)`, so `ceil(5 / 2) = 3` blocks are chained at Bucket 3.' },
        { t: 'example', n: '5.2', level: 2, title: 'Extendible hashing directory doubling and single-bucket split', problem: 'An extendible hash file has Global Depth `d = 2` (`4` directory entries: `00, 01, 10, 11`) and bucket capacity `2`. Bucket A (prefix `00`, Local Depth `d′ = 2`) currently holds keys with hash prefixes `0001` and `0010`. A new key with hash `0011` is inserted. What happens to `d`, the directory size, and Bucket A?', recognise: 'Bucket A overflows AND `d′ == d` (`2 == 2`) → directory MUST double before splitting Bucket A.', method: 'Increment `d` to `3` (`2^{3} = 8` directory entries), split Bucket A on the 3rd bit (`000` vs `001`), and keep all other buckets unsplit.', steps: [
          'Bucket A (`d′ = 2`) already has 2 keys (`0001`, `0010`), so inserting `0011` causes overflow.',
          'Because `d′ = d = 2`, double the directory: Global Depth becomes `d = 3` with `2^{3} = 8` entries (`000` through `111`).',
          'Split ONLY Bucket A into Bucket A1 (`000`, `d′ = 3`) holding `[0001]` and Bucket A2 (`001`, `d′ = 3`) holding `[0010, 0011]`.',
          'All other buckets (`01`, `10`, `11`) keep `d′ = 2`; each is now pointed to by `2^{3 − 2} = 2` directory entries (e.g., `010` and `011` both point to Bucket B).'
        ], answer: 'Global depth becomes `d = 3` (`8` directory entries); only Bucket A splits into `000` (`[0001]`) and `001` (`[0010, 0011]`), both with `d′ = 3`.', verify: 'Notice `2^{3 − 3} = 1` directory pointer each for A1 and A2, and `2^{3 − 2} = 2` pointers each for untouched buckets — zero full-file rehashing!' },
        { t: 'callout', kind: 'trap', title: 'Extendible Hashing vs B+ Tree on range queries', text: 'If an exam question asks *"Which indexing structure is best for exact equality (`=`) lookups?"*, **Hashing** wins (`O(1)`). If it asks *"Which is best for range queries (`BETWEEN`, `<`, `>`) or prefix searches?"*, **B+ Tree** always wins — hashing scatters adjacent keys across random buckets!' },
        { t: 'hinglish', text: '**Hinglish recap:** **Static hashing** mein buckets fixed hote hain, isliye data badhne par **overflow chains** lambi ho jaati hain. **Extendible Hashing** mein **Global Depth (`d`)** aur **Local Depth (`d′`)** hota hai: agar `d′ < d` ho toh sirf bucket split hota hai; `d′ == d` ho toh directory double (`2^{d}`) hoti hai aur sirf ek bucket split hota hai. **Linear Hashing** bina directory ke `next` pointer se kramashah buckets split karta hai.' }
      ]
    },
    {
      id: 't6',
      title: '6. Distributed Databases (DDBMS): architecture, fragmentation, replication, transparency and the CAP theorem',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **Distributed Database (DDB)** is a collection of multiple logically interrelated databases physically distributed across a computer network (sites or nodes). A **Distributed Database Management System (DDBMS)** is the software that manages the distributed database and makes the distribution **transparent** to users — so an application queries it just as if it were a single centralised database.' },
        { t: 'h', text: 'Homogeneous vs Heterogeneous DDBMS' },
        { t: 'list', items: [
          '**Homogeneous DDBMS:** Every site runs the **same DBMS software** (e.g., all branches run PostgreSQL), shares a unified global schema, and cooperates smoothly. Easier to design and administer.',
          '**Heterogeneous (Multidatabase / Federated) DDBMS:** Different sites run **different DBMS products** (e.g., Oracle at headquarters, MySQL at regional offices, MongoDB for mobile logs) with potentially different schemas and data models. Requires **gateways/wrappers** and schema translation middleware, making global query optimisation and distributed transactions much harder.'
        ] },
        { t: 'h', text: 'Data Fragmentation and Data Replication' },
        { t: 'p', text: 'Two core design decisions determine how tables are placed across sites: **Fragmentation** (breaking a table into smaller logical pieces) and **Replication** (storing copies of fragments at multiple sites).' },
        { t: 'list', items: [
          '**Horizontal Fragmentation:** Splits a relation **row-wise** using relational-algebra **Selection (`σ`)** based on a predicate (e.g., Patna branch stores rows where `City = "Patna"`). Reconstructed using **Union (`∪`)**.',
          '**Vertical Fragmentation:** Splits a relation **column-wise** using **Projection (`π`)**. Every vertical fragment **MUST include the Primary Key** (or a tuple ID) so the original table can be losslessly reconstructed using **Natural Join (`⋈`)**.',
          '**Hybrid (Mixed) Fragmentation:** Applies horizontal fragmentation followed by vertical fragmentation (or vice versa) to a relation. Reconstructed using a combination of `∪` and `⋈`.',
          '**Three correctness rules of fragmentation:** (1) **Completeness** (every data item in the original relation appears in at least one fragment), (2) **Reconstruction** (the original relation can be rebuilt exactly using `∪` or `⋈`), and (3) **Disjointness** (for horizontal fragments, no row appears in two fragments; for vertical fragments, non-key attributes are disjoint).'
        ] },
        { t: 'p', text: '**Replication** stores redundant copies of data across sites: **Full replication** (entire database copied at every site — fastest local reads, slowest writes due to synchronising all replicas), **Partial replication** (only frequently accessed fragments are replicated), and **No replication** (partitioned/sharded — each fragment stored at exactly one site). Replication improves **availability** and **read locality**, at the cost of write overhead and consistency maintenance (often using **Two-Phase Commit, 2PC**, for atomic distributed commits).' },
        { t: 'h', text: 'Distribution Transparency' },
        { t: 'p', text: 'Transparency hides internal distributed complexity from users and programmers. Three levels are heavily tested:' },
        { t: 'list', items: [
          '**Location Transparency:** Users do not need to know *which physical site* stores a table or fragment.',
          '**Fragmentation Transparency:** Users query the global table name (`SELECT * FROM Student`) without knowing the table is split horizontally or vertically across sites.',
          '**Replication Transparency:** Users do not know how many copies exist or which replica serves their read; the DDBMS keeps replicas synchronised automatically.'
        ] },
        { t: 'h', text: 'The CAP Theorem (Brewer’s Theorem)' },
        { t: 'p', text: 'Formulated by Eric Brewer (2000) and formally proved by Gilbert & Lynch (2002), the **CAP Theorem** states that any networked distributed data store can simultaneously guarantee **at most TWO** of the following three properties:' },
        { t: 'table', title: 'The three CAP properties and real-world trade-offs', head: ['Property', 'Meaning', 'If sacrificed during a network partition'], rows: [
          ['C — Consistency', 'Every read receives the most recent write (all nodes see the same data at the same instant)', 'Nodes may return stale data temporarily (eventual consistency)'],
          ['A — Availability', 'Every request received by a non-failing node returns a non-error response', 'Some nodes must reject writes/reads (return an error) until healed'],
          ['P — Partition Tolerance', 'The system continues operating despite arbitrary message loss or network splits between nodes', 'Impossible to guarantee on real WANs — network partitions WILL happen!']
        ] },
        { t: 'callout', kind: 'recognise', title: 'CAP in real networks: always choose CP or AP!', text: 'Because network cables get cut and routers drop packets, **Partition Tolerance (P) is non-negotiable** in any real distributed system. Thus when a partition occurs, designers must choose between **CP** (Consistency + Partition Tolerance — reject requests rather than serve stale data, e.g., **HBase, MongoDB, ZooKeeper, banking ledgers**) and **AP** (Availability + Partition Tolerance — stay online and reconcile later, e.g., **Cassandra, DynamoDB, CouchDB, shopping carts**). Pure **CA** exists only on a single-node (non-partitioned) RDBMS.' },
        { t: 'example', n: '6.1', level: 1, title: 'Horizontal vs vertical fragmentation and lossless reconstruction', problem: 'Given `Student(RollNo, Name, District, Marks, Phone)` with `RollNo` as primary key, write valid (a) horizontal fragments by `District` and (b) vertical fragments separating personal details from academic marks, and state the exact reconstruction operator for each.', recognise: 'Horizontal = row split (`σ`), rebuild with `∪`; Vertical = column split (`π`) WITH primary key repeated, rebuild with `⋈`.', method: 'Verify Completeness, Reconstruction, and Disjointness.', steps: [
          'Horizontal fragments: `H_{1} = σ_{District="Patna"}(Student)`, `H_{2} = σ_{District="Gaya"}(Student)`, `H_{3} = σ_{District NOT IN ("Patna","Gaya")}(Student)`.',
          'Horizontal reconstruction: `Student = H_{1} ∪ H_{2} ∪ H_{3}` (complete, disjoint, lossless).',
          'Vertical fragments: `V_{1} = π_{RollNo, Name, District, Phone}(Student)` and `V_{2} = π_{RollNo, Marks}(Student)`. Notice `RollNo` is kept in BOTH fragments.',
          'Vertical reconstruction: `Student = V_{1} ⋈ V_{2}` (Natural Join on `RollNo`).'
        ], answer: 'Horizontal uses `σ` and reconstructs via `∪`; Vertical uses `π` (keeping PK `RollNo` in every fragment) and reconstructs via `⋈`.', verify: 'If `RollNo` were omitted from `V_{2}`, joining `V_{1}` and `V_{2}` would be impossible — violating the Reconstruction rule.' },
        { t: 'hinglish', text: '**Hinglish recap:** Distributed DB mein data ko todna **Fragmentation** kehlata hai — row-wise **Horizontal (`σ`, join by `∪`)** aur column-wise **Vertical (`π`, har tukde mein PK rakho, join by `⋈`)**. **CAP Theorem** kehta hai ki network partition (`P`) aane par aap ek saath teeno (`C, A, P`) nahi paa sakte: ya toh **CP** chuno (MongoDB, HBase — galat data mat do, chahe request fail ho) ya **AP** chuno (Cassandra, DynamoDB — hamesha jawab do, baad mein sync kar lena).' }
      ]
    },
    {
      id: 't7',
      title: '7. Data Warehousing and OLAP vs OLTP: properties, ETL, Star vs Snowflake schema and OLAP operations',
      level: 2,
      blocks: [
        { t: 'p', text: 'Operational databases (like an airline booking system or bank ATM ledger) are optimised for thousands of short, concurrent reads and writes per second — called **OLTP (Online Transaction Processing)**. If a Chief Executive runs a massive query asking *"Compare district-wise quarterly sales growth over the past 10 years"* directly on the live OLTP database, it would lock tables and freeze customer checkouts! To separate day-to-day operations from strategic decision-making, organisations build a **Data Warehouse (DW)**.' },
        { t: 'h', text: 'Bill Inmon’s four defining characteristics of a Data Warehouse' },
        { t: 'p', text: 'Bill Inmon (the father of Data Warehousing) defined a Data Warehouse as a collection of data that is **Subject-Oriented, Integrated, Time-Variant, and Non-Volatile** (memorise the acronym **SITN**!):' },
        { t: 'list', items: [
          '**Subject-Oriented:** Organised around major business subjects (e.g., *Sales, Customers, Inventory, Students*) rather than day-to-day operational applications (*Order Entry, Fee Receipt*).',
          '**Integrated:** Combines heterogeneous data sources (RDBMS, CSVs, ERP, legacy files) into consistent naming conventions, units, and encoding (e.g., standardising `M/F`, `Male/Female`, `1/0` into one format).',
          '**Time-Variant:** Stores **historical data** spanning 5–10+ years, where every record is explicitly timestamped for trend analysis (whereas OLTP focuses on *current* state).',
          '**Non-Volatile:** Once data enters the warehouse, it is **read-only** — it is **never updated or deleted** in place; new historical snapshots are simply loaded periodically.'
        ] },
        { t: 'h', text: 'The ETL pipeline and Data Marts' },
        { t: 'p', text: 'Data flows from operational OLTP sources into the warehouse through an **ETL** pipeline: **Extract** (pull raw data from diverse operational databases and flat files), **Transform** (clean nulls, deduplicate, standardise formats/currencies, compute derived aggregates), and **Load** (bulk-insert the cleaned data into the warehouse on a scheduled batch window, e.g., nightly). A **Data Mart** is a smaller, department-focused subset of a Data Warehouse (e.g., a *Finance Data Mart* or *Marketing Data Mart*) designed for faster team-level analytics.' },
        { t: 'h', text: 'Multidimensional modelling: Star Schema vs Snowflake Schema' },
        { t: 'p', text: 'Data warehouses use **dimensional modelling** built around two table types: a large central **Fact Table** (storing quantitative **measures** like `Revenue`, `Units_Sold`, plus **Foreign Keys** to each dimension) and smaller surrounding **Dimension Tables** (storing descriptive **context** like `Time`, `Product`, `Store`, `Customer` used for filtering and grouping).' },
        { t: 'svg', svg: starSnowflakeSvg, title: 'Star Schema vs Snowflake Schema', caption: 'Star Schema keeps dimensions denormalised for fast 1-hop joins; Snowflake Schema normalises dimensions into sub-tables, saving space at the cost of extra joins.' },
        { t: 'list', items: [
          '**Star Schema:** One central Fact table surrounded by **denormalised** Dimension tables (looking like a star). Because each dimension is a single flat table, queries need **minimal joins (1 hop)** and run very fast — making Star Schema the default choice for OLAP.',
          '**Snowflake Schema:** An extension of Star Schema where Dimension tables are **normalised** (split into sub-dimension hierarchies, e.g., `Dim_Product → Dim_Subcategory → Dim_Category`). Saves disk space and reduces redundancy, but requires **more joins**, slowing down analytical queries.',
          '**Fact Constellation (Galaxy Schema):** Contains **multiple Fact tables** (e.g., `Sales_Fact` and `Shipping_Fact`) sharing **conformed Dimension tables** (`Dim_Time`, `Dim_Product`).'
        ] },
        { t: 'h', text: 'OLAP (Online Analytical Processing) and the 5 Cube Operations' },
        { t: 'p', text: '**OLAP** tools let analysts interactively explore warehouse data modelled as a multidimensional **Data Cube** (also implemented via **ROLAP** on relational tables, **MOLAP** on multidimensional arrays, or **HOLAP** combining both). Exams test the five standard OLAP operations directly:' },
        { t: 'svg', svg: olapCubeSvg, title: '3D OLAP Data Cube and the five core operations', caption: 'Roll-up and Drill-down move vertically along concept hierarchies; Slice and Dice filter dimensions; Pivot rotates the view.' },
        { t: 'table', title: 'OLTP vs OLAP — high-frequency exam comparison', head: ['Dimension', 'OLTP (Operational DB)', 'OLAP (Data Warehouse)'], rows: [
          ['Primary purpose', 'Day-to-day transactions (banking, tickets, billing)', 'Strategic analysis, reporting, decision support'],
          ['Data nature', 'Current, up-to-date operational data', 'Historical, summarised, multi-year data'],
          ['Workload pattern', 'Many short reads, inserts, updates, deletes', 'Complex read-only aggregations (GROUP BY, SUM, AVG)'],
          ['Database design', 'Highly normalised (3NF / BCNF) to prevent update anomalies', 'Denormalised Star / Snowflake schema for fast reads'],
          ['Typical query scope', 'Touches a few rows (indexed PK lookup)', 'Scans millions of rows across fact tables'],
          ['Users & concurrency', 'Thousands of clerks/customers simultaneously', 'Dozens/hundreds of analysts and executives'],
          ['Size', 'MBs to GBs', 'TBs to PBs']
        ] },
        { t: 'example', n: '7.1', level: 2, title: 'Star vs Snowflake join count and fact-table cardinality', problem: 'A retail warehouse has `Sales_Fact` linked to `Dim_Time` (365 days), `Dim_Product` (500 items), `Dim_Store` (20 branches), and `Dim_Customer` (10,000 buyers). (a) How many joins are needed to compute total sales by `District` and `Quarter` for `"Electronics"` in a Star Schema versus a Snowflake Schema where `Dim_Product → Dim_Subcategory → Dim_Category` and `Dim_Store → Dim_City → Dim_District`? (b) What is the maximum number of daily store-product aggregate rows per year?', recognise: 'Star Schema needs 1 join per referenced dimension; Snowflake adds 1 extra join per normalised parent table.', method: 'Count distinct tables joined to `Sales_Fact`, then multiply dimension cardinalities.', steps: [
          'Star Schema: `Sales_Fact` joins `Dim_Time`, `Dim_Store`, and `Dim_Product` = `3` joins.',
          'Snowflake Schema: adds `Dim_Subcategory` and `Dim_Category` (+2 joins) plus `Dim_City` and `Dim_District` (+2 joins) = `3 + 4 = 7` joins.',
          'Maximum daily store-product aggregate rows = `365 days × 500 products × 20 stores = 3,650,000` rows/year.'
        ], answer: 'Star needs `3` joins vs `7` joins in Snowflake; max daily store-product rows = `3,650,000`.', verify: '`365 × 500 = 182,500`; `182,500 × 20 = 3,650,000`. Fewer joins in Star Schema directly translate to faster OLAP execution.' },
        { t: 'callout', kind: 'trap', title: 'Slice vs Dice — never mix them up!', text: '**Slice** fixes **EXACTLY ONE** dimension to a single value (e.g., `Year = 2026`), reducing a 3D cube to a **2D slice** (like slicing one piece of bread). **Dice** selects a range/subset on **TWO OR MORE** dimensions (e.g., `Year IN (2025, 2026) AND Region IN (Patna, Gaya)`), producing a smaller **3D sub-cube**.' },
        { t: 'hinglish', text: '**Hinglish recap:** **OLTP** rozmarra ke transactions (3NF, read+write, current data) ke liye hai; **OLAP / Data Warehouse** analysis (Star/Snowflake, read-only, historical data) ke liye hai. Inmon ke 4 gun yaad rakho (**SITN**): Subject-oriented, Integrated, Time-variant, Non-volatile. **Star Schema** mein dimensions denormalised (kam joins, tez); **Snowflake** mein normalised (zyada joins, kam space). **Roll-up** = upar jodna (City → State), **Drill-down** = neeche detail mein jaana (Year → Month).' }
      ]
    },
    {
      id: 't8',
      title: '8. Data Mining basics: KDD process, Classification, Clustering, Association Rules (Apriori) and Anomaly Detection',
      level: 3,
      blocks: [
        { t: 'p', text: 'While OLAP lets an analyst test hypotheses they *already* have in mind ("Did sales drop in Gaya in Q3?"), **Data Mining** automatically discovers hidden, non-trivial, and potentially useful patterns from massive datasets without being told what to look for. Data Mining is the core analytical step inside the broader **KDD (Knowledge Discovery in Databases)** process.' },
        { t: 'h', text: 'The 7-step KDD Process' },
        { t: 'p', text: 'According to Han, Kamber & Pei, the KDD pipeline transforms raw operational data into actionable knowledge through seven ordered stages:' },
        { t: 'list', items: [
          '**1. Data Cleaning:** Remove noise, fix typos, and handle missing values or outliers.',
          '**2. Data Integration:** Combine multiple data sources (databases, logs, files) into a unified store.',
          '**3. Data Selection:** Retrieve only the attributes and records relevant to the analysis task.',
          '**4. Data Transformation:** Normalise, aggregate, or discretise data into forms suitable for mining.',
          '**5. Data Mining:** Apply intelligent algorithms (classification, clustering, association rules) to extract patterns.',
          '**6. Pattern Evaluation:** Identify truly interesting patterns using objective metrics (such as support, confidence, lift, or accuracy).',
          '**7. Knowledge Presentation:** Visualise and present discovered knowledge to users via dashboards, trees, or reports.'
        ] },
        { t: 'h', text: 'Four core Data Mining tasks' },
        { t: 'table', title: 'Core Data Mining tasks — supervised vs unsupervised', head: ['Task', 'Learning type', 'Goal', 'Classic algorithms & examples'], rows: [
          ['Classification', 'Supervised (labelled training data)', 'Predict a discrete class label for unseen records', 'Decision Trees (ID3/C4.5), Naive Bayes, k-NN, SVM; e.g., Spam vs Ham, Loan Default (Yes/No)'],
          ['Clustering', 'Unsupervised (NO class labels)', 'Group objects so intra-cluster similarity is HIGH and inter-cluster similarity is LOW', 'k-Means, Hierarchical, DBSCAN; e.g., Customer segmentation'],
          ['Association Rule Mining', 'Unsupervised (Market Basket)', 'Find frequent co-occurrence rules X → Y in transaction baskets', 'Apriori, FP-Growth; e.g., {Bread, Milk} → {Butter}'],
          ['Anomaly (Outlier) Detection', 'Unsupervised / Semi-supervised', 'Identify rare records that deviate sharply from normal behaviour', 'Isolation Forest, Z-score, LOF; e.g., Credit-card fraud, network intrusion']
        ] },
        { t: 'h', text: 'Association Rules and the Apriori Algorithm' },
        { t: 'p', text: 'Given a set of `N` market-basket transactions, an **association rule** has the form `X → Y`, where `X` (antecedent) and `Y` (consequent) are disjoint itemsets (`X ∩ Y = ∅`). Three numerical metrics evaluate every rule:' },
        { t: 'list', items: [
          '**Support(`X → Y`)** = `Support(X ∪ Y)` = `(Transactions containing both X and Y) / (Total transactions N)`. Measures how **frequently** the combination appears overall.',
          '**Confidence(`X → Y`)** = `Support(X ∪ Y) / Support(X)` = `Count(X ∪ Y) / Count(X)`. Measures the conditional probability `P(Y | X)` — how **reliable** the rule is.',
          '**Lift(`X → Y`)** = `Confidence(X → Y) / Support(Y)` = `Support(X ∪ Y) / (Support(X) × Support(Y))`. If `Lift > 1`, `X` and `Y` are **positively correlated**; `Lift = 1` means independent; `Lift < 1` means negatively correlated.'
        ] },
        { t: 'p', text: 'A rule is called a **strong association rule** if it satisfies both user-defined thresholds: `Support ≥ min_sup` AND `Confidence ≥ min_conf`. To avoid checking all `2^{m} − 1` possible itemsets, the **Apriori Algorithm** relies on the **Apriori Property (Downward Closure / Anti-Monotonicity)**: *every non-empty subset of a frequent itemset MUST also be frequent* (equivalently, if an itemset is **infrequent**, none of its supersets can ever be frequent, so they are immediately **pruned**!).' },
        { t: 'example', n: '8.1', level: 2, title: 'Computing Support and Confidence for an Association Rule', problem: 'A grocery store records 5 transactions: T1 `{Milk, Bread, Butter}`, T2 `{Milk, Bread}`, T3 `{Milk, Eggs}`, T4 `{Bread, Butter}`, T5 `{Milk, Bread, Butter, Eggs}`. For the rule `{Milk, Bread} → {Butter}`, calculate Support and Confidence. Is it a strong rule if `min_sup = 40 %` and `min_conf = 60 %`?', recognise: 'Count transactions containing `{Milk, Bread, Butter}` and transactions containing `{Milk, Bread}` out of `N = 5`.', method: '`Support = Count(X ∪ Y) / N`; `Confidence = Count(X ∪ Y) / Count(X)`.', steps: [
          'Transactions containing `{Milk, Bread, Butter}`: T1 and T5 → `Count(X ∪ Y) = 2`.',
          'Transactions containing `{Milk, Bread}`: T1, T2, and T5 → `Count(X) = 3`.',
          'Support = `2 / 5 = 0.40 = 40 %` (`≥ 40 %`, passes!).',
          'Confidence = `2 / 3 = 0.6667 = 66.67 %` (`≥ 60 %`, passes!).'
        ], answer: 'Support = `40 %`, Confidence = `66.67 %`; YES, it is a strong association rule.', verify: 'Check numerator and denominator: `2 / 5 = 40 %` and `2 / 3 ≈ 66.67 %`. Note that the reverse rule `{Butter} → {Milk, Bread}` has the SAME support (`40 %`) but the same/different confidence depending on `Count(Butter)` — here `Count(Butter) = 3` (T1, T4, T5), also `66.67 %`.' },
        { t: 'example', n: '8.2', level: 3, title: 'Apriori pruning step and Lift calculation', problem: 'Using the same 5 transactions from Example 8.1 with `min_sup = 60 %` (minimum count = `3`), (a) trace Apriori to show why `{Milk, Bread, Butter}` is pruned without counting it, and (b) compute the **Lift** of `{Bread} → {Butter}`.', recognise: 'Downward closure prunes any candidate `k`-itemset that has an infrequent `(k − 1)`-subset.', method: 'Find `L_{1}`, generate `C_{2}` → `L_{2}`, check subsets of `{Milk, Bread, Butter}`, then compute `Lift = Conf / Sup(Y)`.', steps: [
          '1-itemset counts: `Milk: 4`, `Bread: 4`, `Butter: 3`, `Eggs: 2`. Since `2 < 3`, prune `Eggs`. Thus `L_{1} = {Milk, Bread, Butter}`.',
          'Candidate 2-itemsets `C_{2}`: `{Milk, Bread}: 3` (T1, T2, T5), `{Milk, Butter}: 2` (T1, T5 — PRUNED!), `{Bread, Butter}: 3` (T1, T4, T5).',
          'Thus `L_{2} = {{Milk, Bread}, {Bread, Butter}}`. Candidate `{Milk, Bread, Butter}` has subset `{Milk, Butter} ∉ L_{2}`, so Apriori prunes it immediately!',
          'For `{Bread} → {Butter}`: `Support(Bread) = 4/5 = 0.80`, `Support(Butter) = 3/5 = 0.60`, `Support(Bread ∪ Butter) = 3/5 = 0.60`.',
          '`Confidence = 3 / 4 = 0.75`; `Lift = 0.75 / 0.60 = 1.25` (`> 1` → positive correlation!).'
        ], answer: '`{Milk, Bread, Butter}` is pruned because `{Milk, Butter}` is infrequent (`2 < 3`); `Lift({Bread} → {Butter}) = 1.25`.', verify: 'Check Lift alternative formula: `0.60 / (0.80 × 0.60) = 1 / 0.80 = 1.25`. Exact match!' },
        { t: 'callout', kind: 'exam', title: 'Classification vs Clustering — 1-second exam discriminator', text: '**Classification** is **Supervised** (you already know the class labels like *Pass/Fail* or *Spam/Not-Spam*). **Clustering** is **Unsupervised** (no predefined labels — the algorithm discovers natural groups on its own, like *k-Means*).' },
        { t: 'hinglish', text: '**Hinglish recap:** **KDD** ka sabse ahem kadam **Data Mining** hai. **Classification** supervised (labels pehle se pata) hai, **Clustering** unsupervised (k-Means jaise group khud bante hain). **Apriori** ka golden rule: agar koi chhota itemset infrequent hai, toh uska koi bhi bada superset frequent nahi ho sakta (pruning!). `Support = Count(X ∪ Y) / N`, `Confidence = Count(X ∪ Y) / Count(X)`, aur `Lift > 1` matlab positive sambandh.' }
      ]
    },
    {
      id: 't9',
      title: '9. NoSQL Databases and Big Data: BASE vs ACID, 4 NoSQL models, 5 Vs and Hadoop HDFS & MapReduce',
      level: 3,
      blocks: [
        { t: 'p', text: 'Traditional relational databases (RDBMS) excel at structured tabular data and strict **ACID** transactions on a single vertical server (scaling up by buying bigger CPU/RAM). However, modern web-scale applications — social networks, e-commerce catalogues, IoT sensor streams, and real-time logs — generate petabytes of **semi-structured and unstructured data** across thousands of commodity servers (**horizontal scaling / scale-out**). **NoSQL ("Not Only SQL")** databases emerged to solve this exact scalability and schema-flexibility challenge.' },
        { t: 'h', text: 'ACID vs BASE consistency models' },
        { t: 'p', text: 'Whereas relational databases prioritise strict **ACID** (Atomicity, Consistency, Isolation, Durability), many distributed NoSQL systems adopt **BASE** (a chemistry pun opposite to Acid!) to maximise availability and horizontal throughput:' },
        { t: 'list', items: [
          '**BA — Basically Available:** The system guarantees availability (in the CAP sense) — even during partial node failures, it still responds rather than halting.',
          '**S — Soft State:** The state of the system may change over time even without new input, as background replication synchronises nodes.',
          '**E — Eventual Consistency:** Once writes stop, all replicas will *eventually* converge to the exact same value (typically within milliseconds), rather than blocking every write until every replica agrees.'
        ] },
        { t: 'h', text: 'The four NoSQL data models (MUST MEMORISE WITH EXAMPLES)' },
        { t: 'svg', svg: nosqlModelsSvg, title: 'The four NoSQL database families', caption: 'Each NoSQL family optimises a distinct access pattern: fast lookup (Key-Value), nested objects (Document), wide sparse writes (Column-Family), and connected traversals (Graph).' },
        { t: 'table', title: 'Four NoSQL models, flagship engines and ideal use cases', head: ['NoSQL model', 'Data structure', 'Flagship databases', 'Best use cases'], rows: [
          ['Key-Value Store', 'Simple hash map: unique key → opaque value (string, blob, JSON)', 'Redis, Amazon DynamoDB, Riak, Memcached', 'Session stores, caching, shopping carts, leaderboards'],
          ['Document Store', 'Self-describing JSON / BSON / XML documents grouped in collections (schema-less)', 'MongoDB, CouchDB, Firebase Firestore', 'Product catalogues, content management (CMS), user profiles'],
          ['Column-Family (Wide-Column)', 'Rows identified by RowKey, containing dynamic column families stored contiguously', 'Apache Cassandra, Apache HBase, Google Bigtable', 'Time-series metrics, IoT telemetry, write-heavy logs, messaging'],
          ['Graph Database', 'Nodes (entities), directed Edges (relationships), and key-value Properties', 'Neo4j, Amazon Neptune, JanusGraph', 'Social networks, fraud rings, recommendation engines, route planning']
        ] },
        { t: 'h', text: 'Big Data: The 5 Vs and the Hadoop Ecosystem (HDFS + MapReduce)' },
        { t: 'p', text: '**Big Data** refers to datasets whose size, speed, or structural diversity exceeds the storage and processing capacity of traditional single-machine relational databases. It is characterised by the **5 Vs**:' },
        { t: 'list', items: [
          '**Volume:** Massive scale of data (terabytes, petabytes, exabytes — e.g., daily UPI transactions or YouTube uploads).',
          '**Velocity:** High speed at which data arrives and must be processed (real-time stock feeds, live GPS telemetry, fraud alerts).',
          '**Variety:** Diverse data formats — **structured** (SQL tables), **semi-structured** (JSON, XML, server logs), and **unstructured** (video, audio, images, social-media posts).',
          '**Veracity:** Trustworthiness, accuracy, and uncertainty of data (noise, duplicates, fake reviews, sensor glitches).',
          '**Value:** The ultimate business or societal insight extracted from the data (turning raw logs into actionable decisions).'
        ] },
        { t: 'p', text: '**Apache Hadoop** is the foundational open-source framework for distributed Big Data storage and batch processing across clusters of commodity machines. Its two core pillars are:' },
        { t: 'list', items: [
          '**HDFS (Hadoop Distributed File System):** A master-slave distributed file system optimised for streaming large files (write-once, read-many). It splits huge files into large blocks (default **`128 MB`** in Hadoop 2/3, previously `64 MB`) and replicates each block across multiple machines (default **Replication Factor `RF = 3`**) for fault tolerance. The **NameNode** (master) stores only metadata (file-to-block mapping, permissions); the **DataNodes** (workers) store the actual data blocks.',
          '**MapReduce:** A parallel batch-processing programming model that **moves computation to the data** (data locality) instead of moving petabytes across the network. It works in two main phases: **Map** (transforms input splits into intermediate `(key, value)` pairs, e.g., `("bihar", 1)`), followed by **Shuffle & Sort** (groups all values sharing the same key together), and **Reduce** (aggregates each key’s list of values into final output, e.g., `("bihar", 42)`). **YARN** (Yet Another Resource Negotiator) manages cluster CPU/memory scheduling.'
        ] },
        { t: 'example', n: '9.1', level: 1, title: 'HDFS block count and replicated cluster storage', problem: 'A `640 MB` web-server log file is uploaded to an Apache Hadoop HDFS cluster configured with the default block size (`128 MB`) and default replication factor (`RF = 3`). How many logical HDFS blocks are created, how many physical block replicas are stored across DataNodes, and how much total cluster disk space is consumed?', recognise: 'Blocks = `ceil(FileSize / BlockSize)`; physical replicas = `Blocks × RF`; total disk = `FileSize × RF`.', method: 'Divide `640 MB` by `128 MB`, then multiply by `3`.', steps: [
          'Logical HDFS blocks = `ceil(640 / 128) = 5` blocks.',
          'Physical block replicas across DataNodes = `5 × 3 = 15` block replicas.',
          'Total disk space consumed = `640 MB × 3 = 1,920 MB` (`1.875 GiB` binary or `1.92 GB` decimal).'
        ], answer: '`5` logical blocks, `15` physical replicas, `1,920 MB` total cluster storage.', verify: 'Each of the 5 blocks is stored on 3 distinct DataNodes (rack-aware placement), so the file survives up to 2 simultaneous DataNode failures!' },
        { t: 'callout', kind: 'analogy', title: 'Library catalogue vs warehouse shelves for NameNode & DataNodes', text: 'In HDFS, the **NameNode** is like the head librarian’s card catalogue — it never holds the actual books, only the exact shelf locations of every chapter. The **DataNodes** are the physical bookshelves holding three photocopies of every chapter across different rooms so a fire in one room never loses a book.' },
        { t: 'hinglish', text: '**Hinglish recap:** **NoSQL** vertical nahi, **horizontal scaling (scale-out)** aur **BASE** (Basically Available, Soft state, Eventual consistency) par chalta hai. 4 models pakke yaad rakho: **Key-Value = Redis**, **Document = MongoDB**, **Column-Family = Cassandra/HBase**, **Graph = Neo4j**. Big Data ke **5 Vs**: Volume, Velocity, Variety, Veracity, Value. Hadoop mein **HDFS** (`128 MB` block, `RF = 3`, NameNode = metadata, DataNode = actual data) aur **MapReduce** (`Map → Shuffle/Sort → Reduce`) hota hai.' }
      ]
    },
    {
      id: 't10',
      title: '10. Exam facts, DBMS indexing and NoSQL traps, and revision strategy',
      level: 3,
      blocks: [
        { t: 'p', text: 'Chapter DB.7 spans both classical disk-level DBMS theory (blocking factors, B/B+ trees, hashing) and modern data-engineering topics (DDBMS, Data Warehouses, OLAP, Data Mining, NoSQL, Big Data). In Bihar STET Paper II and BPSC TRE Higher Secondary CS papers, questions from this unit are remarkably predictable: if you avoid the 10 classic traps below and keep the core formulas at your fingertips, DB.7 becomes one of the highest-accuracy chapters in the entire syllabus.' },
        { t: 'h', text: 'Top 10 exam traps in DB.7 (and how to beat every one)' },
        { t: 'table', title: 'Classic DB.7 exam traps vs the exact truth', head: ['Common exam trap', 'Exact textbook truth'], rows: [
          ['"Secondary index can be sparse."', 'FALSE — a secondary index is built on an unordered field, so it is ALWAYS dense (1 entry per record).'],
          ['"A table can have both a Primary Index and a Clustering Index."', 'FALSE — physical records can be sorted in only ONE order, so at most one Primary OR one Clustering index.'],
          ['"B+ tree internal nodes hold data pointers."', 'FALSE — data pointers (P_{r}) exist ONLY in leaf nodes of a B+ tree (internal nodes hold only routing keys + child pointers).'],
          ['"B-tree is better than B+ tree for range queries."', 'FALSE — B+ tree leaves are linked horizontally, making range queries far faster than B-tree traversal.'],
          ['"Forgetting +1 when computing indexed search I/Os."', 'Always add +1 to index I/Os to count the final data-block fetch!'],
          ['"Hashing is great for range queries."', 'FALSE — hashing destroys key order; use hashing for equality (=) and B+ trees for ranges (BETWEEN, <, >).'],
          ['"CAP lets a distributed DB guarantee C, A and P together."', 'FALSE — during a network partition (P), you must choose either CP (Consistency) or AP (Availability).'],
          ['"Snowflake schema has faster queries than Star schema."', 'FALSE — Star schema is denormalised with fewer joins → faster OLAP queries; Snowflake saves space but adds joins.'],
          ['"Clustering is supervised learning."', 'FALSE — Classification is supervised (labelled); Clustering (k-Means) is unsupervised (no labels).'],
          ['"MongoDB is a Key-Value store / Cassandra is a Document store."', 'FALSE — Redis = Key-Value, MongoDB = Document, Cassandra/HBase = Column-Family, Neo4j = Graph.']
        ] },
        { t: 'h', text: 'High-yield rapid-fire exam facts' },
        { t: 'list', items: [
          '**Blocking factor & blocks:** `bfr = floor(B / R)`; `b = ceil(r / bfr)`; linear scan avg = `b / 2`; binary search worst = `ceil(log_{2}(b))`.',
          '**Single-level index entries:** Primary = `b` (sparse); Clustering = distinct values (sparse); Secondary = `r` (dense).',
          '**B-tree vs B+ tree order:** B-tree `p·P + (p − 1)(K + P_{r}) ≤ B`; B+ tree internal `p·P + (p − 1)K ≤ B`; B+ tree leaf `p_{leaf}(K + P_{r}) + P ≤ B`.',
          '**Extendible hashing:** Directory size = `2^{d}`; bucket split doubles directory ONLY when `d′ == d`.',
          '**Fragmentation reconstruction:** Horizontal (`σ`) → Union (`∪`); Vertical (`π`, with PK in every fragment) → Natural Join (`⋈`).',
          '**Data Warehouse (Inmon):** Subject-oriented, Integrated, Time-variant, Non-volatile (**SITN**). ETL = Extract, Transform, Load.',
          '**OLAP 5 operations:** Roll-up (summarise up), Drill-down (finer detail), Slice (fix 1 dim), Dice (sub-cube on 2+ dims), Pivot (rotate axes).',
          '**Apriori:** `Support(X → Y) = Count(X ∪ Y) / N`; `Confidence(X → Y) = Count(X ∪ Y) / Count(X)`; `Lift = Conf / Support(Y)`. Every subset of a frequent itemset is frequent.',
          '**Hadoop HDFS defaults:** Block size = `128 MB`, Replication Factor = `3`, NameNode = metadata master, DataNode = block worker.'
        ] },
        { t: 'h', text: '3-step revision strategy before the exam' },
        { t: 'list', items: [
          '**Step 1 (10 minutes — Numericals):** Practise 1 blocking-factor problem, 1 primary vs secondary index-block problem, 1 B-tree vs B+ tree order `p` calculation, and 1 Apriori support/confidence numerical without looking at the formulas.',
          '**Step 2 (5 minutes — Visual matrices):** Mentally redraw the 3-way index table (Primary/Clustering/Secondary), B-tree vs B+ tree comparison, OLTP vs OLAP table, and the 4 NoSQL models with their flagship databases.',
          '**Step 3 (5 minutes — Flashcards & MCQs):** Drill all 18 flashcards and the Hard (`H`) MCQs below, paying close attention to rounding (`floor` vs `ceil`) and "+ 1 data-block I/O" steps.'
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Memory mnemonics for DB.7', text: '**SITN** = Data Warehouse properties (Subject-oriented, Integrated, Time-variant, Non-volatile). **KD-CG** = 4 NoSQL models (**K**ey-Value Redis, **D**ocument MongoDB, **C**olumn-Family Cassandra, **G**raph Neo4j). **5 Vs** = Volume, Velocity, Variety, Veracity, Value.' },
        { t: 'hinglish', text: '**Hinglish recap:** Exam se pehle DB.7 ke 4 pakke numericals (bfr/blocks, primary vs secondary index, B/B+ tree order `p`, aur Apriori support/confidence) haath se ek baar solve kar lo. Saath mein **SITN**, **CAP (CP vs AP)**, **Star vs Snowflake**, **OLAP ke 5 operations**, aur **4 NoSQL models (Redis, MongoDB, Cassandra, Neo4j)** bilkul rat lo — pure marks pakke!' }
      ]
    }
  ],
  summary: {
    points: [
      'Disk storage transfers whole blocks of size B: blocking factor bfr = floor(B / R), unspanned blocks b = ceil(r / bfr). Spanned records cross block boundaries and are mandatory when R > B.',
      'Primary index (ordered on key) and Clustering index (ordered on non-key) are sparse (at most one per table); Secondary index (unordered field) is ALWAYS dense (r entries) and multiple secondary indexes are allowed.',
      'Multilevel indexing reduces search cost from log_{2}(b) to log_{fo}(b) + 1. B-trees maintain dynamic height balance with order p·P + (p − 1)(K + P_{r}) ≤ B.',
      'DBMSs prefer B+ trees over B-trees because internal nodes omit data pointers (higher fanout → shorter tree) and leaf nodes form a linked list (fast range queries).',
      'Static hashing suffers from overflow chains; Extendible Hashing uses a 2^{d} directory (doubling only when d′ = d) and Linear Hashing grows one bucket at a time without a directory.',
      'Distributed DBs use horizontal (σ, Union) and vertical (π with PK, Natural Join) fragmentation, replication, transparency, and obey the CAP theorem (during Partition P, choose CP or AP).',
      'Data Warehouses are Subject-oriented, Integrated, Time-variant, and Non-volatile (SITN), fed by ETL, modelled via Star (fast, denormalised) or Snowflake (normalised, more joins) schemas, and queried via OLAP (Roll-up, Drill-down, Slice, Dice, Pivot).',
      'Data Mining (inside KDD) covers Classification (supervised), Clustering (unsupervised), Association Rules (Apriori support/confidence/lift and downward closure), and Anomaly Detection.',
      'NoSQL systems favour horizontal scaling and BASE (Eventual Consistency) across 4 models: Key-Value (Redis), Document (MongoDB), Column-Family (Cassandra/HBase), and Graph (Neo4j); Big Data spans 5 Vs and Hadoop HDFS (128 MB blocks, RF = 3) + MapReduce.'
    ],
    terms: [
      ['Blocking factor (bfr)', 'Number of complete fixed-length records fitting in one disk block: floor(B / R).'],
      ['Dense vs Sparse index', 'Dense has 1 entry per record; Sparse has 1 anchor entry per data block (requires ordered file).'],
      ['B+ Tree', 'Height-balanced multilevel index storing data pointers only in horizontally linked leaf nodes.'],
      ['Extendible Hashing', 'Dynamic directory-based hashing using Global Depth d and bucket Local Depth d′.'],
      ['CAP Theorem', 'A distributed system can guarantee at most two of Consistency, Availability, and Partition Tolerance.'],
      ['Star vs Snowflake Schema', 'Dimensional warehouse schemas: Star has denormalised dimensions (fewer joins); Snowflake normalises dimensions.'],
      ['Apriori Property', 'Every subset of a frequent itemset must be frequent; supersets of infrequent itemsets are pruned.'],
      ['BASE', 'Basically Available, Soft state, Eventual consistency — common NoSQL alternative to ACID.']
    ],
    mistakes: [
      'Using ceil instead of floor for bfr, or floor instead of ceil for block counts.',
      'Treating a Secondary Index as sparse (it MUST be dense with r entries).',
      'Including record pointer P_{r} in the B+ tree INTERNAL node order formula.',
      'Forgetting the +1 data-block fetch when counting total disk I/Os for an indexed lookup.',
      'Confusing Slice (1 dimension fixed) with Dice (2+ dimensions filtered) or Classification (supervised) with Clustering (unsupervised).'
    ]
  },
  formulaSheet: [
    ['Blocking factor (unspanned)', 'bfr = floor(B / R)'],
    ['Total data blocks (unspanned)', 'b = ceil(r / bfr)'],
    ['Linear vs Binary search I/Os', 'Heap avg = b / 2 (worst b); Ordered worst = ceil(log_{2}(b))'],
    ['Single-level index blocks & I/Os', 'bfr_{i} = floor(B / (V + P)); b_{i} = ceil(r_{i} / bfr_{i}); Search = ceil(log_{2}(b_{i})) + 1'],
    ['B-Tree node order p', 'p·P + (p − 1)(K + P_{r}) ≤ B   →   p = floor((B + K + P_{r}) / (P + K + P_{r}))'],
    ['B+ Tree internal node order p', 'p·P + (p − 1)·K ≤ B   →   p = floor((B + K) / (P + K))'],
    ['B+ Tree leaf node order p_{leaf}', 'p_{leaf}·(K + P_{r}) + P ≤ B   →   p_{leaf} = floor((B − P) / (K + P_{r}))'],
    ['B-Tree / B+ Tree min children (non-root)', 'ceil(p / 2) children; min keys = ceil(p / 2) − 1'],
    ['Extendible hashing directory size', '2^{d} entries (pointers to bucket j = 2^{d − d′})'],
    ['Apriori Support, Confidence & Lift', 'Sup = Count(X ∪ Y) / N; Conf = Count(X ∪ Y) / Count(X); Lift = Conf / Sup(Y)'],
    ['HDFS blocks & total storage', 'Blocks = ceil(FileSize / 128 MB); Replicas = Blocks × RF (default RF = 3)']
  ],
  exam: {
    focus: [
      'Blocking factor, unspanned vs spanned blocks, and primary vs secondary index-block numericals.',
      'Dense vs sparse classification of Primary, Clustering, and Secondary indexes.',
      'B-tree vs B+ tree order p calculations and why DBMSs prefer B+ trees (fanout + linked leaves).',
      'Extendible hashing global/local depth splits and hashing vs B+ tree for equality vs range queries.',
      'CAP theorem (CP vs AP), DDBMS fragmentation operators (σ/∪ vs π/⋈), Star vs Snowflake, OLAP vs OLTP, OLAP operations, Apriori support/confidence, 4 NoSQL models, and Hadoop HDFS/MapReduce.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'Ramez Elmasri & Shamkant B. Navathe, Fundamentals of Database Systems, 7th ed. (Chapters 16–17, 23–25, 28–29)' },
    { label: 'Abraham Silberschatz, Henry F. Korth & S. Sudarshan, Database System Concepts, 7th ed. (Chapters 13–14, 21–22)' },
    { label: 'Jiawei Han, Micheline Kamber & Jian Pei, Data Mining: Concepts and Techniques, 3rd ed. (Chapters 1, 4, 6)' },
    { label: 'Pramod J. Sadalage & Martin Fowler, NoSQL Distilled (Chapters 1, 8–11)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'A file has fixed-length records of size 200 bytes stored in 1024-byte disk blocks using unspanned organisation. What is the blocking factor (bfr)?', options: ['4', '5', '6', '5.12'], answer: 1, explain: 'bfr = floor(B / R) = floor(1024 / 200) = floor(5.12) = 5 records per block.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'In which situation is spanned record organisation strictly mandatory?', options: ['When records are fixed-length and small', 'When a single record is larger than the disk block size (R > B)', 'When the file is sorted on a primary key', 'When a secondary index is created'], answer: 1, explain: 'If R > B, no single block can hold the entire record, so spanning across blocks is mandatory.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'M', q: 'A table has 25,000 records of 120 bytes each on a disk with 1024-byte blocks (unspanned). How many data blocks are needed?', options: ['2,930', '3,000', '3,125', '3,126'], answer: 2, explain: 'bfr = floor(1024 / 120) = 8 records/block; b = ceil(25,000 / 8) = 3,125 blocks.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'M', q: 'A sorted file occupies 4,096 disk blocks. What is the worst-case number of block accesses for binary search on the ordering key?', options: ['11', '12', '13', '2,048'], answer: 1, explain: 'ceil(log_{2}(4096)) = 12 block accesses (since 2^{12} = 4096).', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'Which file organisation gives O(1) average lookup for equality queries on the search key but performs poorly on range queries?', options: ['Heap file', 'Sequential file', 'Hash file', 'Clustered file'], answer: 2, explain: 'Hashing computes bucket addresses directly in O(1) for equality, but destroys key order needed for range queries.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'Which single-level index is built on a physically unordered field and MUST always be dense?', options: ['Primary index', 'Clustering index', 'Secondary index', 'Multilevel root index'], answer: 2, explain: 'A secondary index indexes an unordered field, so it requires one entry per record (always dense).', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'E', q: 'A primary index is built on an ordering key field and contains one entry per:', options: ['Record in the file', 'Data block in the file', 'Attribute in the table', 'Distinct non-key value'], answer: 1, explain: 'A primary index is sparse and stores one block-anchor entry per data block.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: 'How many Primary, Clustering, and Secondary indexes can a single relational table physically have at the same time?', options: ['Many primary, one clustering, one secondary', 'At most one primary OR one clustering, and many secondary', 'One primary AND one clustering, plus one secondary', 'Unlimited primary, clustering, and secondary'], answer: 1, explain: 'A table can be physically sorted in only one order (at most one primary OR one clustering index), while any number of secondary indexes may exist.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: 'A sorted file has 2,000 data blocks and block size B = 1024 B. A primary index has 10-byte keys and 6-byte block pointers. How many index blocks are needed?', options: ['31', '32', '64', '125'], answer: 1, explain: 'R_{i} = 16 B, bfr_{i} = floor(1024 / 16) = 64; sparse primary index has r_{i} = 2,000 entries → b_{i} = ceil(2000 / 64) = 32 blocks.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'H', q: 'For the 32-block primary index in the previous question, what is the worst-case number of disk I/Os to retrieve a matching data record?', options: ['5', '6', '7', '11'], answer: 1, explain: 'Binary search on 32 index blocks takes ceil(log_{2}(32)) = 5 I/Os, plus 1 I/O to fetch the data block = 6 block accesses.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'A clustering index is built on a non-key ordering field `City` having 340 distinct values across 80,000 records. If bfr_{i} = 80, how many clustering index blocks are needed?', options: ['4', '5', '100', '1,000'], answer: 1, explain: 'A clustering index has one entry per distinct value: r_{i} = 340 → ceil(340 / 80) = 5 blocks.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'A multilevel index has 1,000 first-level blocks and fanout fo = 50. How many index levels exist, and how many total disk I/Os retrieve a record?', options: ['2 levels, 3 I/Os', '3 levels, 4 I/Os', '4 levels, 5 I/Os', '10 levels, 11 I/Os'], answer: 1, explain: 'L1 = 1000, L2 = ceil(1000/50) = 20, L3 = ceil(20/50) = 1 → 3 index levels + 1 data block = 4 disk I/Os.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'E', q: 'In a B-tree of order p, every non-root internal node must have at least how many children?', options: ['floor(p / 2)', 'ceil(p / 2)', 'p − 1', '2'], answer: 1, explain: 'Every non-root node in a B-tree of order p has at least ceil(p / 2) children and at least ceil(p / 2) − 1 keys.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'H', q: 'A B-tree node fits in a 1024-byte block. Search key K = 12 B, tree pointer P = 8 B, record pointer P_{r} = 8 B. What is the maximum order p of the B-tree?', options: ['36', '37', '51', '52'], answer: 1, explain: '8p + (p − 1)(12 + 8) ≤ 1024 → 28p − 20 ≤ 1024 → 28p ≤ 1044 → p = floor(1044 / 28) = 37.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'H', q: 'Using the exact same parameters (B = 1024 B, K = 12 B, P = 8 B, P_{r} = 8 B), what is the maximum INTERNAL node order p of a B+ tree?', options: ['37', '50', '51', '52'], answer: 2, explain: 'B+ tree internal nodes omit P_{r}: 8p + 12(p − 1) ≤ 1024 → 20p ≤ 1036 → p = floor(1036 / 20) = 51.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'H', q: 'With B = 1024 B, K = 12 B, P = 8 B, P_{r} = 8 B and one next-leaf pointer (P = 8 B), what is the maximum LEAF order p_{leaf} of the B+ tree?', options: ['37', '50', '51', '64'], answer: 1, explain: 'p_{leaf}(12 + 8) + 8 ≤ 1024 → 20·p_{leaf} ≤ 1016 → p_{leaf} = floor(1016 / 20) = 50.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'E', q: 'Why do relational DBMSs prefer B+ trees over B-trees for disk-based indexing?', options: ['B+ trees do not require balanced leaf depths', 'B+ tree internal nodes omit data pointers (higher fanout) and leaves are linked for fast range queries', 'B+ trees allow unsorted keys inside nodes', 'B+ trees never split nodes on insertion'], answer: 1, explain: 'Removing data pointers from internal nodes increases fanout (shorter tree), and horizontal leaf links make range queries fast.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'M', q: 'In a B+ tree, where are data/record pointers (P_{r}) stored?', options: ['Only in the root node', 'In both internal and leaf nodes', 'Only in leaf nodes', 'Only in internal nodes'], answer: 2, explain: 'B+ trees store all record pointers exclusively in leaf nodes; internal nodes store only routing keys and child pointers.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'M', q: 'In Extendible Hashing with Global Depth d = 3, how many entries are in the directory, and how many entries point to a bucket with Local Depth d′ = 1?', options: ['8 directory entries; 4 pointers to that bucket', '8 directory entries; 2 pointers to that bucket', '6 directory entries; 3 pointers to that bucket', '16 directory entries; 4 pointers to that bucket'], answer: 0, explain: 'Directory size = 2^{d} = 2^{3} = 8; pointers sharing a bucket = 2^{d − d′} = 2^{3 − 1} = 4.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'M', q: 'In Extendible Hashing, when an overflowing bucket has Local Depth d′ strictly LESS than Global Depth d (d′ < d), what happens?', options: ['The entire file is rehashed', 'The directory doubles in size', 'Only that bucket splits and d′ increases by 1; the directory does NOT double', 'An overflow chain is permanently appended'], answer: 2, explain: 'When d′ < d, multiple directory slots already point to the bucket, so splitting it only updates those pointers without doubling the directory.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'Which dynamic hashing scheme avoids maintaining a directory by splitting buckets in strict sequential order (0, 1, 2, ...)?', options: ['Static hashing', 'Extendible hashing', 'Linear hashing', 'Double hashing'], answer: 2, explain: 'Linear hashing uses a split pointer `next` to split buckets sequentially without any directory.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'E', q: 'In a Distributed DBMS, vertical fragmentation splits a table column-wise using Projection (π). Which attribute MUST appear in every vertical fragment for lossless reconstruction?', options: ['Any foreign key', 'The Primary Key (or tuple ID)', 'The largest VARCHAR column', 'A timestamp column'], answer: 1, explain: 'Including the primary key in every vertical fragment enables lossless reconstruction via Natural Join (⋈).', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'E', q: 'Which relational algebra operator reconstructs a table from its horizontal fragments?', options: ['Natural Join (⋈)', 'Cartesian Product (×)', 'Union (∪)', 'Intersection (∩)'], answer: 2, explain: 'Horizontal fragments partition rows via Selection (σ) and are recombined via Union (∪).', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'Which DDBMS transparency hides the exact physical server or site where a table is stored?', options: ['Location transparency', 'Concurrency transparency', 'Failure transparency', 'Schema transparency'], answer: 0, explain: 'Location transparency lets users reference data without knowing which physical network site stores it.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'E', q: 'According to the CAP theorem, when a network partition (P) occurs in a distributed database, the system must choose between:', options: ['Atomicity and Durability', 'Consistency (C) and Availability (A)', 'Indexing and Hashing', 'Normalization and Replication'], answer: 1, explain: 'Under a network partition (P), a distributed store can guarantee either Consistency (CP) or Availability (AP), not both.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'E', q: 'Which of the following is NOT one of Bill Inmon’s four defining characteristics of a Data Warehouse?', options: ['Subject-oriented', 'Integrated', 'Time-variant', 'Volatile'], answer: 3, explain: 'A Data Warehouse is NON-volatile (read-only historical snapshots), never volatile.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'E', q: 'In a Star Schema, quantitative metrics such as `Revenue` and `Quantity_Sold` are stored in the:', options: ['Dimension table', 'Fact table', 'Lookup index', 'Staging table'], answer: 1, explain: 'The central Fact table holds numeric measures and foreign keys to the surrounding Dimension tables.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'M', q: 'How does a Snowflake Schema differ from a Star Schema?', options: ['Snowflake has no fact table', 'Snowflake normalises dimension tables into sub-dimensions, reducing redundancy but adding joins', 'Snowflake is always faster for OLAP queries than Star', 'Snowflake is used only in OLTP systems'], answer: 1, explain: 'Snowflake normalises dimensions into hierarchies — saving storage space at the cost of extra joins during queries.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'E', q: 'In OLAP, moving from monthly sales totals to quarterly and yearly totals is called:', options: ['Drill-down', 'Roll-up', 'Slice', 'Pivot'], answer: 1, explain: 'Roll-up aggregates data upward along a concept hierarchy (Month → Quarter → Year).', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'Fixing a single dimension of a 3D OLAP cube (e.g., `Region = "Patna"`) to obtain a 2D table is called:', options: ['Dice', 'Slice', 'Drill-down', 'Roll-up'], answer: 1, explain: 'Slice fixes exactly one dimension; Dice filters two or more dimensions to form a sub-cube.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'E', q: 'Which Data Mining task is UNSUPERVISED (requires no predefined class labels)?', options: ['Decision Tree classification', 'Naive Bayes classification', 'k-Means clustering', 'Linear regression'], answer: 2, explain: 'k-Means clustering groups unlabelled data by similarity and is unsupervised.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'H', q: 'Out of 10 transactions, 6 contain `{Tea}`, 5 contain `{Biscuit}`, and 3 contain `{Tea, Biscuit}`. What are the Support and Confidence of `{Tea} → {Biscuit}`?', options: ['Support = 30 %, Confidence = 50 %', 'Support = 30 %, Confidence = 60 %', 'Support = 50 %, Confidence = 30 %', 'Support = 60 %, Confidence = 50 %'], answer: 0, explain: 'Support = 3 / 10 = 30 %; Confidence = Count(Tea ∪ Biscuit) / Count(Tea) = 3 / 6 = 50 %.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'M', q: 'In the Apriori algorithm, if the 2-itemset `{A, B}` is found to be infrequent, what can be concluded about `{A, B, C}`?', options: ['It might still be frequent if C is very frequent', 'It MUST also be infrequent and can be pruned immediately', 'Its confidence is guaranteed to be 100 %', 'It must be scanned twice in the database'], answer: 1, explain: 'By the Apriori downward-closure property, no superset of an infrequent itemset can ever be frequent.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'E', q: 'Which pairing correctly matches each NoSQL model to its flagship database?', options: ['Key-Value: Neo4j; Document: Redis', 'Key-Value: Redis; Document: MongoDB; Column-Family: Cassandra; Graph: Neo4j', 'Column-Family: MongoDB; Graph: HBase', 'Document: Cassandra; Key-Value: Neo4j'], answer: 1, explain: 'Redis = Key-Value, MongoDB = Document, Cassandra/HBase = Column-Family, Neo4j = Graph.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'E', q: 'In the BASE consistency model used by many NoSQL databases, what does the letter E stand for?', options: ['Exclusive Locking', 'Eventual Consistency', 'Exact Isolation', 'Entity Integrity'], answer: 1, explain: 'BASE stands for Basically Available, Soft state, Eventual consistency.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'M', q: 'A 512 MB dataset is stored in Hadoop HDFS with default block size 128 MB and replication factor 3. How many physical block replicas are stored across DataNodes?', options: ['4', '8', '12', '16'], answer: 2, explain: 'Logical blocks = 512 / 128 = 4; physical replicas = 4 × 3 = 12 blocks.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Formulas for blocking factor (bfr) and unspanned file blocks (b)?', a: 'bfr = floor(B / R); b = ceil(r / bfr).' },
    { q: 'When is spanned record organisation mandatory?', a: 'Whenever a single record is larger than the disk block size (R > B).' },
    { q: 'Which single-level indexes are sparse and which is ALWAYS dense?', a: 'Primary (ordered key) and Clustering (ordered non-key) are SPARSE; Secondary (unordered field) is ALWAYS DENSE.' },
    { q: 'How many Primary, Clustering, and Secondary indexes can one table have?', a: 'At most ONE Primary OR ONE Clustering index, and ANY number of Secondary indexes.' },
    { q: 'Why does multilevel indexing beat single-level binary search?', a: 'Each disk read divides the search space by fanout (fo) instead of 2, cutting I/Os from log_{2}(b) to log_{fo}(b) + 1.' },
    { q: 'B-Tree order p inequality (Navathe)?', a: 'p·P + (p − 1)(K + P_{r}) ≤ B.' },
    { q: 'B+ Tree internal order p vs leaf order p_{leaf} inequalities?', a: 'Internal: p·P + (p − 1)K ≤ B; Leaf: p_{leaf}(K + P_{r}) + P ≤ B.' },
    { q: 'Two main reasons DBMSs prefer B+ trees over B-trees?', a: '1) Internal nodes omit P_{r} → higher fanout → shorter tree; 2) Linked leaf nodes → fast range queries.' },
    { q: 'When does Extendible Hashing double its directory?', a: 'Only when an overflowing bucket has Local Depth d′ equal to Global Depth d (d′ == d).' },
    { q: 'How are horizontal vs vertical DDBMS fragments reconstructed?', a: 'Horizontal (σ) via Union (∪); Vertical (π, including PK) via Natural Join (⋈).' },
    { q: 'State the CAP theorem in one sentence.', a: 'A distributed data store can simultaneously guarantee at most two of Consistency, Availability, and Partition Tolerance (so under P, choose CP or AP).' },
    { q: 'Bill Inmon’s four Data Warehouse characteristics (SITN)?', a: 'Subject-oriented, Integrated, Time-variant, Non-volatile.' },
    { q: 'Star Schema vs Snowflake Schema trade-off?', a: 'Star has denormalised dimensions → fewer joins (faster queries); Snowflake normalises dimensions → less space but more joins.' },
    { q: 'Distinguish Roll-up, Drill-down, Slice, Dice, and Pivot.', a: 'Roll-up = aggregate up; Drill-down = finer detail; Slice = fix 1 dim; Dice = sub-cube on 2+ dims; Pivot = rotate axes.' },
    { q: 'Apriori Support, Confidence and Lift formulas for X → Y?', a: 'Sup = Count(X ∪ Y)/N; Conf = Count(X ∪ Y)/Count(X); Lift = Conf / Sup(Y).' },
    { q: 'Four NoSQL models with one flagship example each?', a: 'Key-Value (Redis), Document (MongoDB), Column-Family (Cassandra), Graph (Neo4j).' },
    { q: 'What does BASE stand for in NoSQL?', a: 'Basically Available, Soft state, Eventual consistency.' },
    { q: 'Big Data 5 Vs and Hadoop HDFS NameNode vs DataNode?', a: 'Volume, Velocity, Variety, Veracity, Value. NameNode stores metadata; DataNodes store replicated data blocks (128 MB, RF = 3).' }
  ]
});
})();
