/* BENCHMARK CHAPTER 1 — DBMS Normalization.
   Written for Bihar Exam Academy 2027 (original explanations). Every worked example was solved by hand and is re-checked
   automatically against the lab engine in tests/tests.html. Practice questions are AI-generated (labelled). */
(function () {
var FD = function (s) { return '<span style="font-family:var(--mono)">' + s + '</span>'; };
// Dependency diagram for ENROLMENT (section 3) — arrows from determinant to dependent
var fdDiagramSvg = (function () {
  var at = ['Roll', 'SName', 'Course', 'Teacher', 'TPhone', 'Grade'], x = function (i) { return 20 + i * 102; }, W = 92, Y = 120;
  var box = at.map(function (a, i) {
    var key = a === 'Roll' || a === 'Course';
    return '<rect x="' + x(i) + '" y="' + Y + '" width="' + W + '" height="40" rx="6" fill="' + (key ? 'var(--brand-soft)' : 'var(--surface2)') + '" stroke="var(--line)"/>' +
      '<text x="' + (x(i) + W / 2) + '" y="' + (Y + 25) + '" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)"' + (key ? ' text-decoration="underline"' : '') + '>' + a + '</text>';
  }).join('');
  var arc = function (from, to, h, color, label) {
    var x1 = x(from) + W / 2, x2 = x(to) + W / 2, mid = (x1 + x2) / 2;
    return '<path d="M' + x1 + ',' + Y + ' C' + x1 + ',' + (Y - h) + ' ' + x2 + ',' + (Y - h) + ' ' + (x2 - 4) + ',' + (Y - 6) + '" stroke="' + color + '" stroke-width="2.2" fill="none"/>' +
      '<path d="M' + (x2 - 10) + ',' + (Y - 14) + ' L' + (x2 - 3) + ',' + (Y - 2) + ' L' + (x2 + 5) + ',' + (Y - 13) + '" stroke="' + color + '" stroke-width="2.2" fill="none"/>' +
      '<text x="' + mid + '" y="' + (Y - h * 0.78 - 4) + '" text-anchor="middle" font-size="12" fill="' + color + '">' + label + '</text>';
  };
  var full = '<path d="M' + (x(0) + W / 2) + ',' + (Y + 40) + ' L' + (x(0) + W / 2) + ',' + (Y + 70) + ' L' + (x(2) + W / 2) + ',' + (Y + 70) + ' L' + (x(2) + W / 2) + ',' + (Y + 40) + '" stroke="var(--brand)" stroke-width="2.2" fill="none"/>' +
    '<path d="M' + (x(1) + W / 2 + 51) + ',' + (Y + 70) + ' L' + (x(5) + W / 2) + ',' + (Y + 70) + ' L' + (x(5) + W / 2) + ',' + (Y + 46) + '" stroke="var(--brand)" stroke-width="2.2" fill="none"/>' +
    '<path d="M' + (x(5) + W / 2 - 7) + ',' + (Y + 55) + ' L' + (x(5) + W / 2) + ',' + (Y + 44) + ' L' + (x(5) + W / 2 + 7) + ',' + (Y + 55) + '" stroke="var(--brand)" stroke-width="2.2" fill="none"/>' +
    '<text x="' + ((x(2) + x(5)) / 2 + W / 2) + '" y="' + (Y + 88) + '" text-anchor="middle" font-size="12" fill="var(--brand)">{Roll, Course} → Grade: full dependency on the whole key</text>';
  return '<svg viewBox="0 0 640 260" role="img" aria-label="Dependency diagram of ENROLMENT: Roll determines SName and Course determines Teacher (partial dependencies), Teacher determines TPhone (transitive), and Roll with Course determines Grade (full)" style="font-family:var(--sans)">' +
    arc(0, 1, 60, 'var(--warn)', 'partial') + arc(2, 3, 60, 'var(--warn)', 'partial') + arc(3, 4, 95, 'var(--bad)', 'transitive') + box + full +
    '<text x="320" y="248" text-anchor="middle" font-size="11" fill="var(--muted)">Underlined = key attributes. Partial arrows break 2NF; the transitive arrow breaks 3NF.</text></svg>';
})();
// Normal forms as nested sets (section 15)
var nfSetsSvg = (function () {
  var nf = [['1NF', 'atomic values'], ['2NF', 'no partial dependency'], ['3NF', 'no transitive dependency'], ['BCNF', 'every determinant a superkey'], ['4NF', 'no independent multivalued facts'], ['5NF', 'no join-dependency redundancy']];
  return '<svg viewBox="0 0 640 370" role="img" aria-label="Normal forms as nested boxes: 5NF inside 4NF inside BCNF inside 3NF inside 2NF inside 1NF" style="font-family:var(--sans)">' +
    nf.map(function (n, i) {
      var pad = i * 26;
      return '<rect x="' + (10 + pad) + '" y="' + (10 + pad) + '" width="' + (620 - 2 * pad) + '" height="' + (310 - 2 * pad) + '" rx="12" fill="' + (i % 2 ? 'var(--surface2)' : 'var(--surface)') + '" stroke="var(--line)"/>' +
        '<text x="' + (22 + pad) + '" y="' + (29 + pad) + '" font-size="13" font-weight="700" fill="var(--brand)">' + n[0] + '</text><text x="' + (62 + pad + (n[0].length > 3 ? 8 : 0)) + '" y="' + (29 + pad) + '" font-size="12" fill="var(--ink2)">' + n[1] + '</text>';
    }).join('') +
    '<text x="320" y="344" text-anchor="middle" font-size="12" fill="var(--ink)">A relation in an inner box also satisfies every outer box.</text>' +
    '<text x="320" y="362" text-anchor="middle" font-size="11" fill="var(--muted)">So “in BCNF” ⇒ “in 3NF”, but not the other way round.</text></svg>';
})();
// Decomposition of ENROLMENT (section 2)
var decompSvg = (function () {
  var tbl = function (x, y, w, name, cols, key, note) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="82" rx="8" fill="var(--surface2)" stroke="var(--line)"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 20) + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">' + name + '</text>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 39) + '" text-anchor="middle" font-size="12" fill="var(--ink2)">' + cols.join(', ') + '</text>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 56) + '" text-anchor="middle" font-size="12" font-weight="700" fill="var(--brand)">key: ' + key.join(', ') + '</text>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 73) + '" text-anchor="middle" font-size="11" fill="var(--muted)">' + note + '</text>';
  };
  return '<svg viewBox="0 0 640 270" role="img" aria-label="ENROLMENT split into STUDENT, COURSE and ENROL, each describing one thing" style="font-family:var(--sans)">' +
    tbl(110, 10, 420, 'ENROLMENT (one table, three “things”)', ['Roll', 'SName', 'Course', 'Teacher', 'TPhone', 'Grade'], ['Roll', 'Course'], 'redundancy → insertion, deletion and update anomalies') +
    [80, 240, 400, 560].map(function (cx) { return '<path d="M320,92 L' + cx + ',160" stroke="var(--ink2)" stroke-width="1.5" fill="none"/>'; }).join('') +
    tbl(5, 160, 150, 'STUDENT', ['Roll', 'SName'], ['Roll'], 'one row per student') +
    tbl(165, 160, 150, 'ENROL', ['Roll', 'Course', 'Grade'], ['Roll', 'Course'], 'one row per enrolment') +
    tbl(325, 160, 150, 'COURSE', ['Course', 'Teacher'], ['Course'], 'one row per course') +
    tbl(485, 160, 150, 'TEACHER', ['Teacher', 'TPhone'], ['Teacher'], 'one row per teacher') +
    '<text x="320" y="262" text-anchor="middle" font-size="11" fill="var(--muted)">Each table now describes one thing, so each fact is stored once.</text></svg>';
})();
BEA.reg.lesson({
  id: 'cs-dbms-normalization', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 420,
  title: 'Database Normalization: Functional Dependencies, Keys and Normal Forms',
  sources: [
    { label: 'Standard university texts this chapter is aligned with (concepts, not copied text): Silberschatz, Korth & Sudarshan, Database System Concepts, ch. on relational design; Elmasri & Navathe, Fundamentals of Database Systems, chs. on FDs and normalization; Ramakrishnan & Gehrke, ch. on schema refinement' },
    { label: 'NCERT Class 12 Computer Science (2020 onwards), chapters on database concepts and SQL — relational model terms used in Bihar Class 11–12 teaching' },
    { label: 'Exam weighting: past-paper tallies from the STET-TRE CS Roadmap project (STET 2025 Paper II: DBMS 9–10 of 100 CS questions; TRE 1.0–3.0: 5–12 of 80)' }
  ],
  verifiedNote: 'Original explanations written for this platform. Definitions follow the standard textbook forms (2NF/3NF/BCNF as in Silberschatz and Elmasri). All numerical examples were worked by hand and are re-verified by the automatic tests (tests/tests.html → "DBMS"). No verified previous-year question TEXT on normalization is available in this project’s sources, so none is shown as a PYQ; all practice questions are labelled AI-generated.',
  intro: {
    about: 'Normalization is the method of designing relational tables so that each fact is stored once. You will learn it from zero: why badly designed tables cause anomalies, how functional dependencies describe the meaning of data, how to compute attribute closures and find every candidate key, how to decide the normal form of a relation, how to decompose it without losing information, and how to solve every type of exam numerical quickly and correctly.',
    why: 'DBMS is the single most-asked Computer Science subject across STET Paper II and BPSC TRE (about one question in ten), and normalization/keys is its most numerical part. These questions are "sure marks" once you know the algorithm — and costly when you guess, because TRE has negative marking. You will also teach this chapter to Class 12 students.',
    outcomes: [
      'Explain redundancy and the insertion, deletion and update anomalies with your own example',
      'Define and identify trivial, non-trivial, full, partial and transitive functional dependencies',
      'State Armstrong’s axioms and derive union, decomposition and pseudotransitivity',
      'Compute the closure of any attribute set and use it to test superkeys and FD implication',
      'Find ALL candidate keys of a relation, including relations with cyclic dependencies',
      'Count superkeys using the 2^(n−k) rule and inclusion–exclusion',
      'Compute a minimal (canonical) cover',
      'Identify the highest normal form (1NF, 2NF, 3NF, BCNF) and list the violating dependencies',
      'Test a decomposition for lossless join and dependency preservation',
      'Decompose into BCNF and 3NF (synthesis), and explain 4NF, 5NF and denormalization'
    ],
    prereq: ['Relation, tuple, attribute, domain (Relational model chapter)', 'Primary key and foreign key basics', 'Set notation: subset ⊆, union ∪, intersection ∩']
  },
  topics: [
  /* ---------------------------------------------------------------- 1 */
  { id: 'n1', title: '1. Starting from zero: what a relation is and why design matters', level: 1, blocks: [
    { t: 'p', text: 'A **relational database** stores data in **relations** (tables). Each **row** is a *tuple* (one record), each **column** is an *attribute*, and the set of values an attribute may take is its *domain*. The **relation schema** is the design, e.g. STUDENT(Roll, Name, Class); the **relation instance** is the actual data in it at one moment.' },
    { t: 'table', title: 'Basic vocabulary', head: ['Term', 'Meaning', 'Example'], rows: [
      ['Relation', 'A table with a name and fixed columns', 'STUDENT'], ['Tuple', 'One row', '(101, Riya, 12)'], ['Attribute', 'One column', 'Name'],
      ['Domain', 'Allowed values of an attribute', 'Class ∈ {9, 10, 11, 12}'], ['Degree', 'Number of attributes', 'STUDENT has degree 3'],
      ['Cardinality', 'Number of tuples', '40 students → cardinality 40'], ['Schema', 'Structure: name + attributes', 'STUDENT(Roll, Name, Class)']] },
    { t: 'p', text: 'A schema can be *correct* (it can hold all the data) and still be *bad*. Bad design puts facts about different things into one table, so the same fact gets stored again and again. **Normalization** is the systematic process of splitting such a table into smaller, well-structured tables, using rules based on **functional dependencies**.' },
    { t: 'callout', kind: 'analogy', text: 'Think of a school register where the class teacher’s phone number is written next to every student’s name. If the teacher changes the number, someone must correct it on 40 lines. Miss one line and the register now disagrees with itself. Normalization says: write the teacher’s number once, in a separate list of teachers.' },
    { t: 'hinglish', text: 'Normalization ka simple matlab: ek fact ko sirf ek jagah store karo. Agar ek hi baat baar-baar likhi hai, to update karte waqt galti hogi — isi ko anomaly kehte hain.' }
  ] },
  /* ---------------------------------------------------------------- 2 */
  { id: 'n2', title: '2. Redundancy and the three anomalies', level: 1, blocks: [
    { t: 'p', text: 'Consider this single table that a school office might create to record course enrolments:' },
    { t: 'table', title: 'ENROLMENT(Roll, SName, Course, Teacher, TPhone, Grade)', head: ['Roll', 'SName', 'Course', 'Teacher', 'TPhone', 'Grade'], rows: [
      ['101', 'Riya', 'CS', 'Mr. Verma', '98350 11111', 'A'], ['101', 'Riya', 'Maths', 'Ms. Sinha', '98350 22222', 'B'], ['102', 'Aman', 'CS', 'Mr. Verma', '98350 11111', 'A'],
      ['103', 'Neha', 'CS', 'Mr. Verma', '98350 11111', 'C'], ['104', 'Ravi', 'Physics', 'Dr. Jha', '98350 33333', 'B']],
      caption: 'Facts about students, courses and teachers are mixed in one table. Key: (Roll, Course).' },
    { t: 'p', text: '**Redundancy**: "CS is taught by Mr. Verma, phone 98350 11111" is stored three times; "Roll 101 is Riya" twice. Redundancy wastes space, but the real danger is the three **anomalies**:' },
    { t: 'table', head: ['Anomaly', 'What goes wrong', 'In the table above'], rows: [
      ['Insertion anomaly', 'You cannot record one fact without also inventing another, unrelated fact', 'A new course "AI" with teacher Dr. Rai cannot be added until some student enrols — Roll is part of the key and cannot be NULL'],
      ['Deletion anomaly', 'Deleting one fact accidentally destroys another fact', 'If Ravi (104) leaves, deleting his row also deletes the only record that Dr. Jha teaches Physics and his phone number'],
      ['Update (modification) anomaly', 'One fact is stored in many rows; changing some rows but not all leaves the data inconsistent', 'Mr. Verma changes his phone: three rows must change. Updating only two makes the database disagree with itself']] },
    { t: 'callout', kind: 'why', text: 'All three anomalies have one root cause: **a table that describes more than one "thing"** (here: students, courses/teachers and enrolments). Each anomaly is a symptom of a dependency like Course → Teacher that is not "about" the whole key.' },
    { t: 'p', text: 'The normalized design uses four tables: STUDENT(**Roll**, SName), ENROL(**Roll, Course**, Grade), COURSE(**Course**, Teacher) and TEACHER(**Teacher**, TPhone). Now each fact lives in exactly one row, and all three anomalies disappear: a new course can be added without a student, Ravi can leave without losing Dr. Jha’s phone, and Mr. Verma’s phone is changed in one row. (Keeping TPhone inside COURSE would still repeat a teacher’s phone for every course that teacher takes — sections 3 and 11 explain why.) The rest of this chapter teaches the exact rules that lead to this design.' },
    { t: 'svg', title: 'One mixed table → four tables that each describe one thing', svg: decompSvg, caption: 'This split is lossless (section 14): joining the four tables on their common attributes gives back exactly the original rows.' },
    { t: 'hinglish', text: 'Insertion anomaly = naya data daal nahi sakte bina faltu data ke. Deletion anomaly = ek row delete karo to zaroori info bhi chali jaye. Update anomaly = ek fact kai jagah hai, ek jagah update bhool gaye to data inconsistent.' },
    { t: 'callout', kind: 'trap', text: 'Exam options often mix the names. "Deleting the last student of a course also removes the course details" is a **deletion** anomaly (not update). "Cannot add a course until a student joins" is an **insertion** anomaly. "Same data changed in one place but not another" is an **update** anomaly.' },
    { t: 'check', id: 'n2c', q: { type: 'mcq', q: 'In a table HOSTEL(Roll, Room, Warden), the warden of each room is stored in every student’s row. The warden of Room 5 changes and only some rows are corrected. This is:', options: ['Insertion anomaly', 'Deletion anomaly', 'Update anomaly', 'Referential integrity violation'], answer: 2, explain: 'One fact (Room 5 → warden) is stored in many rows and was changed in only some: update anomaly.' } }
  ] },
  /* ---------------------------------------------------------------- 3 */
  { id: 'n3', title: '3. Functional dependencies (FDs)', level: 1, blocks: [
    { t: 'p', text: 'A **functional dependency** X → Y (read "X determines Y" or "Y is functionally dependent on X") holds in relation R when **any two tuples that agree on X must also agree on Y**. X is the *determinant* (left side, LHS); Y is the *dependent* (right side, RHS).' },
    { t: 'formula', html: 'X → Y &nbsp;holds &nbsp;⇔&nbsp; for all tuples t<sub>1</sub>, t<sub>2</sub> : &nbsp;t<sub>1</sub>[X] = t<sub>2</sub>[X] &nbsp;⇒&nbsp; t<sub>1</sub>[Y] = t<sub>2</sub>[Y]', name: 'Definition of a functional dependency',
      vars: [['X, Y', 'sets of attributes of R'], ['t<sub>1</sub>[X]', 'the values of tuple t1 on the attributes in X']] },
    { t: 'p', text: 'In the ENROLMENT table: Roll → SName (one roll number has one name), Course → Teacher, Teacher → TPhone, and {Roll, Course} → Grade. But SName → Roll does **not** have to hold (two students may share a name).' },
    { t: 'svg', title: 'Dependency diagram of ENROLMENT', svg: fdDiagramSvg, caption: 'Draw this diagram for any exam relation: put the attributes in a row, mark the key, and draw one arrow per FD. Arrows that start from part of the key, or from a non-key attribute, show where the anomalies come from.' },
    { t: 'callout', kind: 'trap', title: 'FDs come from meaning, not from one sample of data', text: 'A table instance can only **disprove** an FD (find two rows that agree on X but differ on Y). It can never prove one, because tomorrow’s data may break it. When an exam gives a small table and asks "which FD holds", the intended meaning is "which FD is NOT violated by these rows".' },
    { t: 'example', n: '3.1', level: 1, title: 'Testing FDs against a table instance',
      problem: 'Given rows (A, B, C): (1, x, p), (1, x, q), (2, y, p), (3, x, p). Which of A → B, A → C, B → C, C → B are not violated?',
      recognise: 'A table plus a list of FDs: check each FD by looking for two rows with the same LHS value.',
      method: 'For each FD, group rows by the LHS value; inside each group the RHS value must be the same.',
      steps: ['A → B: A = 1 appears twice, both with B = x. A = 2 and A = 3 appear once. Not violated.', 'A → C: rows (1, x, p) and (1, x, q) agree on A = 1 but have C = p and q. **Violated.**',
        'B → C: B = x appears in rows with C = p, q, p → differ. **Violated.**', 'C → B: C = p appears with B = x, y, x → differ. **Violated.**'],
      answer: 'Only A → B is not violated by this instance.', verify: 'Each violation is shown by a concrete pair of rows, so the conclusion is certain; "not violated" for A → B does not prove it holds in general.' },
    { t: 'h', text: 'Kinds of functional dependency' },
    { t: 'table', head: ['Type', 'Definition', 'Example'], rows: [
      ['Trivial', 'Y ⊆ X — always true, carries no information', 'AB → A, AB → AB'],
      ['Non-trivial', 'Y ⊄ X (at least one attribute of Y is not in X)', 'AB → C, AB → BC'],
      ['Completely non-trivial', 'X ∩ Y = ∅', 'A → C'],
      ['Full functional dependency', 'X → Y holds and no proper subset of X determines Y', '{Roll, Course} → Grade (neither Roll nor Course alone gives Grade)'],
      ['Partial dependency', 'X → Y where a proper subset of X also determines Y; in normalization: a non-prime attribute depending on part of a candidate key', '{Roll, Course} → SName is partial because Roll → SName'],
      ['Transitive dependency', 'X → Y and Y → Z (Y not a superkey, Z not in Y), so X → Z holds "through" Y', 'Course → Teacher → TPhone'],
      ['Multivalued dependency (MVD)', 'X ↠ Y: for each X value there is a set of Y values independent of the other attributes (used in 4NF)', 'Teacher ↠ Subject, Teacher ↠ Hobby']] },
    { t: 'hinglish', text: 'Partial dependency = non-key attribute key ke sirf ek hisse par depend kare. Transitive dependency = A se B, aur B se C — yani C, A par seedha nahi, B ke through depend karta hai.' },
    { t: 'check', id: 'n3c', q: { type: 'mcq', q: 'Which of the following is a trivial functional dependency?', options: ['A → B', 'AB → B', 'AB → C', 'A → BC'], answer: 1, explain: 'AB → B is trivial because B ⊆ AB.' } }
  ] },
  /* ---------------------------------------------------------------- 4 */
  { id: 'n4', title: '4. Armstrong’s axioms and derived rules', level: 2, blocks: [
    { t: 'p', text: 'Given a set F of FDs, other FDs follow logically. The set of all FDs implied by F is the **closure of F**, written F⁺. Armstrong’s axioms are three rules that generate exactly F⁺.' },
    { t: 'table', title: 'Armstrong’s axioms', head: ['Rule', 'Statement', 'Why it is true'], rows: [
      ['Reflexivity', 'If Y ⊆ X then X → Y', 'Two tuples equal on X are equal on any part of X (gives trivial FDs)'],
      ['Augmentation', 'If X → Y then XZ → YZ', 'Tuples equal on XZ are equal on X (so on Y) and on Z'],
      ['Transitivity', 'If X → Y and Y → Z then X → Z', 'Equal on X ⇒ equal on Y ⇒ equal on Z']] },
    { t: 'table', title: 'Derived (secondary) rules — provable from the axioms', head: ['Rule', 'Statement', 'Proof from the axioms'], rows: [
      ['Union (additivity)', 'X → Y and X → Z ⇒ X → YZ', 'Augment X → Y with X: X → XY. Augment X → Z with Y: XY → YZ. Transitivity: X → YZ'],
      ['Decomposition (projectivity)', 'X → YZ ⇒ X → Y and X → Z', 'YZ → Y by reflexivity; transitivity with X → YZ'],
      ['Pseudotransitivity', 'X → Y and WY → Z ⇒ WX → Z', 'Augment X → Y with W: WX → WY; transitivity with WY → Z'],
      ['Composition', 'X → Y and A → B ⇒ XA → YB', 'Augment each and combine with union']] },
    { t: 'p', text: 'Armstrong’s axioms are **sound** (they never produce an FD that does not follow from F) and **complete** (every FD that follows from F can be produced by them).' },
    { t: 'callout', kind: 'trap', text: 'There is **no** rule "XY → Z ⇒ X → Z" (left side cannot be split). Example: {Roll, Course} → Grade, but Roll alone does not determine Grade. Only the **right** side can be split (decomposition).' },
    { t: 'example', n: '4.1', level: 2, title: 'Deriving an FD', problem: 'F = {A → B, B → C, CD → E}. Prove AD → E.',
      steps: ['A → B and B → C give A → C (transitivity).', 'Augment A → C with D: AD → CD (augmentation).', 'AD → CD and CD → E give AD → E (transitivity).'],
      answer: 'AD → E is in F⁺.', verify: 'Closure check: (AD)⁺ = AD → ABD → ABCD → ABCDE contains E. (Section 5 shows this faster method.)', shortcut: 'In exams never write axiom proofs: compute the closure of the left side and see whether the right side is inside it.' },
    { t: 'check', id: 'n4c', q: { type: 'mcq', q: 'From X → Y and WY → Z, the rule that directly gives WX → Z is:', options: ['Union', 'Decomposition', 'Pseudotransitivity', 'Reflexivity'], answer: 2, explain: 'This is exactly the pseudotransitivity rule.' } }
  ] },
  /* ---------------------------------------------------------------- 5 */
  { id: 'n5', title: '5. Attribute closure — the master tool', level: 2, blocks: [
    { t: 'p', text: 'The **closure of an attribute set X** under F, written X⁺, is the set of all attributes that X determines. Almost every normalization question (superkey, candidate key, FD implication, normal form, lossless join, minimal cover) is solved with this one algorithm, so master it first.' },
    { t: 'steps', title: 'Algorithm: computing X⁺', items: ['Start with result = X.', 'Look through the FDs. For every FD L → R whose left side L is completely inside result, add R to result.', 'Repeat step 2 until a full pass adds nothing new.', 'The final result is X⁺.'] },
    { t: 'callout', kind: 'why', text: 'Each addition is justified by the axioms: if L ⊆ result then X → L (reflexivity + what we already derived) and L → R gives X → R (transitivity). The loop stops because R has finitely many attributes, so at most |R| passes are needed.' },
    { t: 'example', n: '5.1', level: 1, title: 'A first closure', problem: 'R(A, B, C, G, H, I), F = {A → B, A → C, CG → H, CG → I, B → H}. Find (AG)⁺. Is AG a superkey?',
      steps: ['result = {A, G}', 'A → B: A ⊆ result → add B → {A, B, G}', 'A → C: add C → {A, B, C, G}', 'CG → H: C and G are in result → add H → {A, B, C, G, H}', 'CG → I: add I → {A, B, C, G, H, I}', 'All attributes reached; stop.'],
      answer: '(AG)⁺ = {A, B, C, G, H, I} = all of R, so AG is a superkey.', verify: 'Is it minimal? A⁺ = {A, B, C, H} (no G, I); G⁺ = {G}. Neither alone is a superkey, so AG is a **candidate key**.' },
    { t: 'example', n: '5.2', level: 2, title: 'Order does not matter, repetition does', problem: 'R(A, B, C, D, E, F), F = {AB → C, BC → AD, D → E, CF → B}. Find (AB)⁺ and (CF)⁺.',
      steps: ['(AB)⁺: start {A, B}. AB → C adds C → {A, B, C}. BC → AD adds D → {A, B, C, D}. D → E adds E → {A, B, C, D, E}. CF → B needs F — not present. No change in the next pass.', '(AB)⁺ = {A, B, C, D, E} — F is missing, so AB is not a superkey.',
        '(CF)⁺: start {C, F}. CF → B adds B → {B, C, F}. BC → AD adds A, D → {A, B, C, D, F}. D → E adds E → {A, B, C, D, E, F}.', '(CF)⁺ = all six attributes.'],
      answer: '(AB)⁺ = ABCDE; (CF)⁺ = ABCDEF, so CF is a superkey.', verify: 'C⁺ = {C} and F⁺ = {F}, so CF is also minimal — a candidate key.' },
    { t: 'h', text: 'Three uses of the closure' },
    { t: 'list', ordered: true, items: [
      '**Superkey test:** X is a superkey of R ⇔ X⁺ contains every attribute of R.',
      '**FD implication test:** F implies X → Y ⇔ Y ⊆ X⁺ (no need to list F⁺).',
      '**Equivalence of FD sets:** F and G are equivalent ⇔ every FD of G is implied by F **and** every FD of F is implied by G (check both directions with closures).'] },
    { t: 'example', n: '5.3', level: 2, title: 'Are two FD sets equivalent?', problem: 'F = {A → B, B → C} and G = {A → B, A → C, B → C}. Are F and G equivalent?',
      steps: ['Does F imply every FD of G? A → B ∈ F. A → C: A⁺ under F = {A, B, C} ∋ C ✓. B → C ∈ F ✓.', 'Does G imply every FD of F? A → B ∈ G ✓, B → C ∈ G ✓.'],
      answer: 'Yes — F ≡ G (G only adds the redundant A → C).', verify: 'Both directions must be checked: "F covers G" alone is not equivalence.' },
    { t: 'callout', kind: 'fact', title: 'F⁺ vs X⁺', text: 'F⁺ (closure of a set of FDs) can be exponentially large — exams sometimes ask how many FDs it contains, but you almost never need to list it. X⁺ (closure of attributes) is small and fast: always work with X⁺.' },
    { t: 'lab', lab: 'fd', name: 'closure & key lab', text: 'Type any relation and FDs; the lab shows the closure step by step, exactly as above.' },
    { t: 'check', id: 'n5c', q: { type: 'mcq', q: 'R(A, B, C, D, E), F = {A → B, B → C, C → D}. What is A⁺?', options: ['{A, B}', '{A, B, C}', '{A, B, C, D}', '{A, B, C, D, E}'], answer: 2, explain: 'A → B, then B → C, then C → D. Nothing gives E. A⁺ = {A, B, C, D}.' } }
  ] },
  /* ---------------------------------------------------------------- 6 */
  { id: 'n6', title: '6. Keys: superkey, candidate, primary, alternate, composite; prime attributes', level: 2, blocks: [
    { t: 'table', head: ['Key', 'Definition', 'Example in STUDENT(Roll, Aadhaar, Name, Phone)'], rows: [
      ['Superkey', 'Any attribute set whose closure is all of R (it uniquely identifies a tuple)', '{Roll}, {Roll, Name}, {Aadhaar, Phone}, …'],
      ['Candidate key', 'A **minimal** superkey: no proper subset is a superkey', '{Roll}, {Aadhaar}'],
      ['Primary key', 'The candidate key chosen by the designer to identify tuples; cannot be NULL (entity integrity)', '{Roll}'],
      ['Alternate key', 'A candidate key not chosen as primary', '{Aadhaar}'],
      ['Composite key', 'A key with two or more attributes', '{Roll, Course} in ENROL'],
      ['Foreign key', 'Attribute(s) referring to the primary key of another (or the same) relation', 'ENROL.Roll → STUDENT.Roll'],
      ['Prime attribute', 'An attribute that belongs to **at least one** candidate key', 'Roll, Aadhaar'],
      ['Non-prime attribute', 'An attribute in no candidate key', 'Name, Phone']] },
    { t: 'callout', kind: 'trap', text: 'Every candidate key is a superkey, but not every superkey is a candidate key. "Prime" means "part of ANY candidate key", not only the primary key — this changes normal-form answers.' },
    { t: 'h', text: 'Counting superkeys' },
    { t: 'formula', html: 'Number of superkeys = 2<sup>n − k</sup>', name: 'R has n attributes and exactly one candidate key of k attributes', vars: [['n', 'number of attributes in R'], ['k', 'number of attributes in the candidate key']] },
    { t: 'p', text: 'Reason: a superkey must contain all k key attributes; each of the other n − k attributes may be present or absent, giving 2^(n−k) choices.' },
    { t: 'formula', html: '|S<sub>1</sub> ∪ S<sub>2</sub>| = 2<sup>n−|K<sub>1</sub>|</sup> + 2<sup>n−|K<sub>2</sub>|</sup> − 2<sup>n−|K<sub>1</sub> ∪ K<sub>2</sub>|</sup>', name: 'Two candidate keys K1 and K2 (inclusion–exclusion)', vars: [['S<sub>i</sub>', 'the superkeys containing K<sub>i</sub>'], ['|K<sub>1</sub> ∪ K<sub>2</sub>|', 'number of distinct attributes in both keys together']] },
    { t: 'example', n: '6.1', level: 2, title: 'Counting superkeys', problem: 'R(A, B, C, D). (a) Only candidate key A. (b) Candidate keys A and B. (c) Candidate keys AB and CD. How many superkeys in each case?',
      steps: ['(a) n = 4, k = 1: 2^(4−1) = 8.', '(b) 2^3 + 2^3 − 2^(4−2) = 8 + 8 − 4 = 12 (subtract the 4 sets containing both A and B).', '(c) 2^(4−2) + 2^(4−2) − 2^(4−4) = 4 + 4 − 1 = 7.'],
      answer: '8, 12 and 7 superkeys.', verify: '(c) by listing: AB, ABC, ABD, ABCD, CD, ACD, BCD → 7 distinct sets ✓.',
      alt: '**Complement counting for (b).** Count the subsets that are NOT superkeys: they must contain neither A nor B, so they are subsets of {C, D}: 2² = 4. Total subsets of 4 attributes = 2⁴ = 16. Superkeys = 16 − 4 = 12 ✓. (Same answer as inclusion–exclusion.)',
      shortcut: 'With three keys extend inclusion–exclusion: add the three singles, subtract the three pairwise unions, add back the triple union.' },
    { t: 'callout', kind: 'fact', text: 'Maximum number of candidate keys of a relation with n attributes = C(n, ⌊n/2⌋) (e.g. 6 for n = 4), reached when every set of ⌊n/2⌋ attributes is a key.' }
  ] },
  /* ---------------------------------------------------------------- 7 */
  { id: 'n7', title: '7. Finding ALL candidate keys — the complete method', level: 2, blocks: [
    { t: 'callout', kind: 'recognise', text: 'The question gives R and a set of FDs and asks: "the candidate key(s)", "number of candidate keys", "which is a key / superkey", "prime attributes", or — indirectly — "highest normal form". All need the full key set.' },
    { t: 'steps', title: 'The method (memorise these five steps)', items: [
      '**Classify every attribute** using only the FDs: (i) **essential** — never appears on any right side → it must be in every candidate key; (ii) **never-key** — appears only on right sides, never on a left side → it is in no candidate key; (iii) **middle** — appears on both sides.',
      '**Test the essential set E.** Compute E⁺. If E⁺ = R, then E is the only candidate key. Stop.',
      '**Grow E with middle attributes in increasing size:** try E + each single middle attribute, then pairs, then triples… For each set compute the closure.',
      '**Keep only minimal sets:** a set whose closure is R is a candidate key unless it contains a key you already found (then it is only a superkey — skip it).',
      '**Verify:** every key must contain E, must not contain a never-key attribute, and no proper subset of it may be a superkey.'] },
    { t: 'callout', kind: 'why', text: 'An attribute that is never on a right side can never be "produced" from other attributes, so every key must include it. An attribute only on right sides never helps to produce anything, so adding it to a set can only create a non-minimal superkey. Trying sizes in increasing order guarantees that the first superkeys found are minimal.' },
    { t: 'example', n: '7.1', level: 1, title: 'One key', problem: 'R(A, B, C, D, E, F), F = {AB → C, C → D, D → E, E → F}. Find all candidate keys.',
      steps: ['Right sides contain C, D, E, F. Essential (never on a right side): A, B. Never-key (only right): F (F is on no left side). Middle: C, D, E.', 'E = {A, B}: (AB)⁺ = AB → ABC → ABCD → ABCDE → ABCDEF = R.'],
      answer: 'Only candidate key: AB.', verify: 'A⁺ = {A}, B⁺ = {B}: AB is minimal ✓. Prime attributes: A, B. Non-prime: C, D, E, F.' },
    { t: 'example', n: '7.2', level: 2, title: 'Three candidate keys', problem: 'R(A, B, C, D, E), F = {A → B, BC → E, ED → A}. Find all candidate keys.',
      steps: ['Right sides: B, E, A. Essential: C, D (never on a right side). Never-key: none (B, E, A each also appear on some left side). Middle: A, B, E.', '(CD)⁺ = {C, D}: no FD fires (A → B needs A, BC → E needs B, ED → A needs E). Not a key.',
        'Add one middle attribute. (ACD)⁺: A → B gives ABCD; BC → E gives ABCDE = R ✓ key.', '(BCD)⁺: BC → E gives BCDE; ED → A gives ABCDE ✓ key.', '(CDE)⁺: ED → A gives ACDE; A → B gives ABCDE ✓ key.',
        'Any set of size 4 containing C, D contains one of ACD, BCD, CDE → not minimal. Stop.'],
      answer: 'Candidate keys: ACD, BCD, CDE. Every attribute is prime.', verify: 'Each key contains the essential set {C, D}. Removing any attribute from a key gives a set whose closure misses something (e.g. (AC)⁺ = {A, B, C, E} misses D) ✓.',
      alt: '**Key-substitution method.** Once you have one key, ACD, look for an FD whose right side is inside the key: ED → A. Replace A by the left side ED: (ACD − A) ∪ ED = CDE. Check CDE is minimal ✓. Repeat on the new key: BC → E has E inside CDE, so CDE − E ∪ BC = BCD ✓. From BCD, A → B gives ACD again (already found). No new keys appear, so the keys are ACD, BCD, CDE. This method is fast in exams, but always confirm each new set with a closure.' },
    { t: 'example', n: '7.3', level: 2, title: 'Cyclic dependencies — no essential attribute', problem: 'R(A, B, C, D), F = {A → B, B → C, C → D, D → A}. Find all candidate keys and the number of superkeys.',
      steps: ['Every attribute appears on some right side, so the essential set is empty; every attribute is middle.', 'Try single attributes: A⁺ = A → AB → ABC → ABCD ✓. Similarly B⁺, C⁺, D⁺ go round the cycle and reach all four ✓.'],
      answer: 'Four candidate keys: A, B, C, D. Superkeys: every non-empty subset of {A, B, C, D} = 2⁴ − 1 = 15.', verify: 'With every single attribute a key, any non-empty set is a superkey; only the empty set is not.',
      shortcut: 'A cycle of single attributes A → B → C → D → A makes every attribute on the cycle a key by itself.' },
    { t: 'example', n: '7.4', level: 3, title: 'Several keys sharing one essential attribute', problem: 'R(A, B, C, D, E), F = {AB → C, C → D, D → B, D → E}. Find all candidate keys, prime and non-prime attributes.',
      steps: ['Right sides: C, D, B, E. Essential: A. Never-key: E (only on a right side). Middle: B, C, D.', 'A⁺ = {A} — not a key.', '(AB)⁺: AB → C, C → D, D → B, D → E → ABCDE ✓.', '(AC)⁺: C → D, D → B, D → E → ABCDE ✓ (AB → C adds nothing new).', '(AD)⁺: D → B, D → E → ABDE; AB → C → ABCDE ✓.', 'Larger sets would contain one of AB, AC, AD → not minimal.'],
      answer: 'Candidate keys: AB, AC, AD. Prime: A, B, C, D. Non-prime: E.', verify: 'E is never in a key ✓ and A is in every key ✓.' },
    { t: 'callout', kind: 'shortcut', title: 'Substitution trick for finding further keys', text: 'Once you have one key K, look for an FD Y → X where X ⊆ K. Then (K − X) ∪ Y is also a superkey; reduce it to a minimal one. In 7.4: key AB and C → … no; but D → B with B ⊆ AB gives AD; and C → D, D → B gives C → B, so AC. This finds keys quickly — then confirm minimality with closures.' },
    { t: 'callout', kind: 'limit', title: 'Limits of the shortcuts', text: 'The substitution trick can miss keys that do not "replace" any attribute of the first key, and the essential/never-key classification only narrows the search. When the exam asks for the NUMBER of keys, finish the systematic size-by-size search.' },
    { t: 'callout', kind: 'mistake', title: 'Common incorrect approaches', text: '1. Taking the left side of the "biggest" FD as the key without computing its closure.\n2. Forgetting attributes that appear in no FD at all — they never appear on a right side, so they are essential and must be in every key.\n3. Stopping after the first key when the question asks for all keys.\n4. Reporting a superkey (e.g. ABD) as a candidate key without checking minimality.' },
    { t: 'example', n: '7.5', level: 2, title: 'Attribute that appears in no FD', problem: 'R(A, B, C, D), F = {A → B, B → C}. Find the candidate key.',
      steps: ['D appears in no FD → it is never on a right side → essential. A is also never on a right side → essential.', '(AD)⁺ = A → AB → ABC, plus D → ABCD ✓.'],
      answer: 'The only candidate key is AD.', verify: 'A student who ignores D answers "A", but A⁺ = ABC does not contain D ✗.' },
    { t: 'lab', lab: 'fd', preset: 'Two keys: R(ABCDE)', name: 'candidate key finder', text: 'Check your manual work: the lab lists every set it tried, its closure and whether it is a key.' }
  ] },
  /* ---------------------------------------------------------------- 8 */
  { id: 'n8', title: '8. Minimal cover (canonical cover)', level: 3, blocks: [
    { t: 'p', text: 'A **minimal cover** of F is a simplest set of FDs equivalent to F. It is needed for 3NF synthesis and is asked directly in exams. A set G is a minimal cover of F when: (1) G ≡ F; (2) every right side is a single attribute; (3) no left side has an **extraneous** attribute; (4) no FD in G is **redundant**.' },
    { t: 'steps', title: 'Algorithm', items: ['**Split right sides:** replace X → AB by X → A and X → B.', '**Remove extraneous left attributes:** in XA → B, A is extraneous if B ∈ X⁺ (computed with the current set). Replace XA → B by X → B.', '**Remove redundant FDs:** X → A is redundant if A ∈ X⁺ computed with all the other FDs (without X → A). Delete it.'] },
    { t: 'callout', kind: 'why', text: 'Step order matters: removing extraneous attributes first can make another FD redundant, so always do step 2 before step 3. Every change keeps the set equivalent to F, because each removed piece is derivable from what remains.' },
    { t: 'example', n: '8.1', level: 2, title: 'Classic minimal cover', problem: 'F = {A → BC, B → C, A → B, AB → C}. Find a minimal cover.',
      steps: ['Split: A → B, A → C, B → C, A → B (duplicate, drop), AB → C.', 'Extraneous in AB → C: is C ∈ B⁺? B⁺ = {B, C} ✓, so A is extraneous: AB → C becomes B → C (already present, drop).', 'Set now: {A → B, A → C, B → C}.', 'Redundant? A → C: A⁺ without it = A → AB → ABC ∋ C → redundant, delete. A → B: A⁺ without it = {A, C} ∌ B → keep. B → C: B⁺ without it = {B} → keep.'],
      answer: 'Minimal cover = {A → B, B → C}.', verify: 'A⁺ under the cover = ABC, so every original FD (A → BC, AB → C) is implied ✓.' },
    { t: 'example', n: '8.2', level: 3, title: 'Minimal covers are not unique', problem: 'F = {A → B, B → C, C → A, A → C, C → B, B → A}. Give two different minimal covers.',
      steps: ['A, B and C all determine each other, so many FDs are redundant.', 'Keep the cycle A → B, B → C, C → A: each of the other three FDs follows by transitivity (e.g. A → B → C gives A → C). None of the three can be removed: without A → B, no other FD has A alone on its left, so A⁺ = {A} and A → B is lost. The same argument holds for B → C and C → A.', 'Alternatively keep the reverse cycle A → C, C → B, B → A.'],
      answer: '{A → B, B → C, C → A} and {A → C, C → B, B → A} are both minimal covers.', verify: 'Both are equivalent to F and have no redundant FD; an exam may accept any one valid cover.' },
    { t: 'callout', kind: 'trap', text: 'Canonical cover (as defined in Silberschatz) allows combined right sides with unique left sides (A → BC); minimal cover (Elmasri) splits them. They contain the same information — read the options carefully.' }
  ] },
  /* ---------------------------------------------------------------- 9 */
  { id: 'n9', title: '9. First Normal Form (1NF)', level: 1, blocks: [
    { t: 'p', text: 'A relation is in **1NF** when every attribute value is **atomic** (indivisible) — no repeating groups, no lists or sets inside a cell, and no nested tables. 1NF is part of the definition of a relation in the relational model.' },
    { t: 'table', title: 'Not in 1NF', head: ['Roll', 'Name', 'Phones'], rows: [['101', 'Riya', '98350 11111, 70040 22222'], ['102', 'Aman', '99310 33333']] },
    { t: 'p', text: 'Fix: give each phone its own row in a separate relation PHONE(Roll, Phone) with key (Roll, Phone), keeping STUDENT(Roll, Name). (Putting each phone in its own row of the same table also gives 1NF but repeats the name — the redundancy that higher normal forms remove.)' },
    { t: 'callout', kind: 'trap', text: '"Atomic" depends on use: a full address stored as one string is atomic if the application never needs the city separately. Exams treat multivalued and composite attributes listed in one cell as violating 1NF.' },
    { t: 'callout', kind: 'analogy', text: 'Think of an attendance register. Each box holds **one** mark for one student on one day. If someone wrote “P, A, P” in one box for three days, you could not count absences by column any more. 1NF is the rule “one value per box”.' },
    { t: 'example', n: '9.1', level: 1, title: 'Convert to 1NF', problem: 'ORDER(OrderNo, Customer, Items) has the row (501, Sita, "Pen ×2, Notebook ×3"). Put the data in 1NF without losing anything.', recognise: 'A cell holds a list (two items with quantities) → repeating group → not in 1NF.', method: 'Move the repeating group into its own relation, carrying the key of the parent; split composite values into separate attributes.', steps: ['Keep ORDER(**OrderNo**, Customer) with the row (501, Sita).', 'Create ORDER_LINE(**OrderNo, Item**, Qty): one row per item.', 'Rows: (501, Pen, 2) and (501, Notebook, 3). Each cell now holds one value.', 'Key of ORDER_LINE: {OrderNo, Item}, because one order has many items and one item appears in many orders.'], answer: 'ORDER(OrderNo, Customer) and ORDER_LINE(OrderNo, Item, Qty), both in 1NF.', verify: 'Join on OrderNo: you get back “Sita ordered 2 pens and 3 notebooks” — nothing lost, nothing added.' },
    { t: 'hinglish', text: '1NF = har cell mein ek hi value. List ya comma se alag values ek cell mein ho to alag table banao (parent ki key saath le jao). “Atomic” ka matlab: application ke liye aur todne ki zarurat nahi.' }
  ] },
  /* ---------------------------------------------------------------- 10 */
  { id: 'n10', title: '10. Second Normal Form (2NF)', level: 2, blocks: [
    { t: 'p', text: 'A relation is in **2NF** if it is in 1NF and **no non-prime attribute is partially dependent on any candidate key** — every non-prime attribute is fully functionally dependent on every candidate key.' },
    { t: 'formula', html: '2NF violation: &nbsp; X → A &nbsp;with&nbsp; X ⊊ K (K a candidate key) &nbsp;and&nbsp; A non-prime', name: 'Partial dependency' },
    { t: 'example', n: '10.1', level: 2, title: 'Detecting and removing a partial dependency', problem: 'ENROL(S, C, N, T, G) with S = student roll, C = course, N = student name, T = teacher of the course, G = grade. F = {S → N, C → T, SC → G}. Highest normal form? Decompose to 2NF.',
      steps: ['Keys: S and C are never on a right side → essential. (SC)⁺ = SCNTG → only key SC. Prime: S, C. Non-prime: N, T, G.', 'S → N: S is a proper part of key SC and N is non-prime → partial dependency → **2NF violated**.', 'C → T: likewise partial.', 'Decompose: move each partial dependency to its own relation with its determinant as key: STUDENT(S, N), COURSE(C, T), ENROL(S, C, G).'],
      answer: 'ENROL is only in 1NF. The decomposition STUDENT(S, N), COURSE(C, T), ENROL(S, C, G) is in 2NF (in fact BCNF).', verify: 'Each new relation has a key that determines every other attribute in it, and the decomposition is lossless (shared attributes S and C are keys of STUDENT and COURSE).' },
    { t: 'callout', kind: 'shortcut', title: 'Instant 2NF results', text: 'If every candidate key has a single attribute, the relation is automatically in 2NF (a single attribute has no proper non-empty subset). If every attribute is prime, it is also automatically in 2NF (and 3NF).' },
    { t: 'callout', kind: 'limit', text: 'The single-attribute-key shortcut says nothing about 3NF or BCNF — you must still check transitive dependencies.' },
    { t: 'hinglish', text: '2NF ka rule: composite key ke kisi ek hisse se non-prime attribute determine nahi hona chahiye. Agar key single attribute hai, to partial dependency ho hi nahi sakti — relation seedha 2NF mein.' }
  ] },
  /* ---------------------------------------------------------------- 11 */
  { id: 'n11', title: '11. Third Normal Form (3NF)', level: 2, blocks: [
    { t: 'p', text: 'A relation is in **3NF** if, for **every non-trivial FD X → A** that holds in it, **at least one** of these is true: (a) X is a superkey, or (b) A is a prime attribute. Equivalently: it is in 2NF and no non-prime attribute is transitively dependent on a candidate key.' },
    { t: 'formula', html: '∀ non-trivial X → A : &nbsp; X is a superkey &nbsp;<b>OR</b>&nbsp; A is prime', name: '3NF test (use this form — it is quicker and covers 2NF too)' },
    { t: 'example', n: '11.1', level: 2, title: 'A transitive dependency', problem: 'EMP(E, D, M): employee, department, manager of the department. F = {E → D, D → M}. Highest normal form? Decompose to 3NF.',
      steps: ['Key: E (E⁺ = EDM). Prime: E. Non-prime: D, M.', '2NF: the key has one attribute → no partial dependency → 2NF ✓.', 'D → M: D is not a superkey (D⁺ = DM) and M is non-prime → **3NF violated** (transitive E → D → M).', 'Decompose: EMP(E, D), DEPT(D, M).'],
      answer: 'EMP is in 2NF but not 3NF. EMP(E, D) and DEPT(D, M) are both in BCNF; the split is lossless (common attribute D is the key of DEPT) and preserves both FDs.' },
    { t: 'example', n: '11.2', level: 2, title: '3NF because the right side is prime', problem: 'R(A, B, C, D, E), F = {A → B, BC → E, ED → A}. Is R in 3NF? In BCNF?',
      steps: ['From Example 7.2 the keys are ACD, BCD, CDE, so every attribute is prime.', 'Every FD has a prime right side → condition (b) holds for all → **3NF ✓**.', 'BCNF needs every left side to be a superkey: A⁺ = AB ≠ R → A → B violates BCNF.'],
      answer: 'R is in 3NF but not in BCNF.', shortcut: 'If all attributes are prime, the relation is at least in 3NF — only BCNF remains to be checked.' },
    { t: 'h', text: '3NF synthesis algorithm (lossless and dependency-preserving)' },
    { t: 'steps', items: ['Find a minimal cover G of F.', 'For each left side X in G, create a relation containing X and all attributes it determines in G (group FDs with the same left side).', 'If no relation contains a candidate key of R, add one relation consisting of a candidate key.', 'Remove any relation whose attributes are a subset of another relation.'] },
    { t: 'example', n: '11.3', level: 3, title: 'Synthesis', problem: 'Decompose R(A, B, C, D, E), F = {A → B, BC → E, ED → A} into 3NF using synthesis.',
      steps: ['Minimal cover: F is already minimal (single right sides; B⁺ = B and C⁺ = C so BC → E has no extraneous attribute; E⁺ = E and D⁺ = D so ED → A has none; no FD is redundant).', 'Relations from the FDs: R1(A, B), R2(B, C, E), R3(A, D, E).', 'Keys of R are ACD, BCD, CDE (Example 7.2). None of R1–R3 contains a key → add R4(A, C, D).'],
      answer: 'R1(A, B), R2(B, C, E), R3(A, D, E), R4(A, C, D) — each in 3NF, lossless, dependency-preserving.' },
    { t: 'hinglish', text: '3NF check: har FD X → A ke liye — ya to X superkey ho, ya A prime ho. Dono mein se ek bhi sahi hai to FD theek hai.' }
  ] },
  /* ---------------------------------------------------------------- 12 */
  { id: 'n12', title: '12. Boyce–Codd Normal Form (BCNF)', level: 2, blocks: [
    { t: 'p', text: 'A relation is in **BCNF** if, for every non-trivial FD X → Y that holds in it, **X is a superkey**. BCNF is stricter than 3NF: it removes the "A is prime" escape clause.' },
    { t: 'example', n: '12.1', level: 2, title: 'The classic 3NF-but-not-BCNF relation', problem: 'TEACH(S, C, T): student, course, teacher. Each teacher teaches one course (T → C); for each student and course there is one teacher (SC → T). Normal form? Decompose to BCNF.',
      steps: ['Keys: S is essential. (SC)⁺ = SCT ✓, (ST)⁺: T → C gives STC ✓. Keys SC and ST. Prime: S, C, T (all).', 'SC → T: SC is a superkey ✓. T → C: T⁺ = TC is not a superkey → **BCNF violated**; C is prime → 3NF satisfied.', 'BCNF decomposition on T → C: R1(T, C) and R2(S, T).'],
      answer: 'TEACH is in 3NF, not BCNF. BCNF decomposition: (T, C) and (S, T).', verify: 'Lossless: common attribute T is the key of (T, C) ✓. But SC → T can no longer be checked inside one table → the decomposition is **not dependency-preserving**.' },
    { t: 'callout', kind: 'exception', title: 'Important exceptions', text: '• **Any relation with only two attributes is always in BCNF.** If the FD is A → B, A is a key; if both A → B and B → A hold, both are keys; if no FD holds, the key is AB. So no non-key determinant can exist.\n• **If every candidate key is a single attribute, the relation is automatically in 2NF** (no "part of a key" exists), though it may still violate 3NF.\n• **If every attribute is prime, the relation is automatically in 3NF** (the "A is prime" clause always holds), though it may still violate BCNF — as TEACH below shows.' },
    { t: 'callout', kind: 'fact', title: 'BCNF vs 3NF', text: 'A BCNF decomposition is always possible and lossless, but it may lose dependencies. A 3NF decomposition can always be both lossless and dependency-preserving. This trade-off is why 3NF is still used in practice.' },
    { t: 'steps', title: 'BCNF decomposition algorithm', items: ['If R is in BCNF, stop.', 'Pick a violating FD X → Y (X not a superkey). Replace R by R1 = X ∪ X⁺∩R (or X ∪ Y) and R2 = R − (Y − X).', 'Repeat on R1 and R2 using the FDs that hold in each (project the FDs with closures).'] },
    { t: 'callout', kind: 'shortcut', text: 'Every relation with exactly two attributes is in BCNF. (Any non-trivial FD is A → B or B → A, and its left side is then a key.)' },
    { t: 'lab', lab: 'fd', preset: '3NF not BCNF', name: 'normal-form lab', text: 'The lab decomposes any relation into BCNF and reports whether the result preserves dependencies.' }
  ] },
  /* ---------------------------------------------------------------- 13 */
  { id: 'n13', title: '13. Identifying the highest normal form — exam method', level: 2, blocks: [
    { t: 'flow', title: 'Decision procedure', nodes: [
      { id: 'a', text: 'Find ALL candidate keys (Section 7)', kind: 'start' }, { id: 'b', text: 'Mark prime and non-prime attributes' },
      { id: 'c', text: 'Split every FD to single right sides; ignore trivial parts' }, { id: 'd', text: 'Every LHS a superkey?', kind: 'decision' },
      { id: 'e', text: 'BCNF', kind: 'end' }, { id: 'f', text: 'For each failing FD, is the RHS prime?', kind: 'decision' }, { id: 'g', text: '3NF', kind: 'end' },
      { id: 'h', text: 'Any failing FD with LHS ⊊ a candidate key and non-prime RHS?', kind: 'decision' }, { id: 'i', text: '2NF', kind: 'end' }, { id: 'j', text: '1NF (partial dependency)', kind: 'end' }],
      edges: [['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'e', 'yes'], ['d', 'f', 'no'], ['f', 'g', 'all prime'], ['f', 'h', 'some non-prime'], ['h', 'j', 'yes'], ['h', 'i', 'no']],
      caption: 'Check BCNF first, then 3NF, then 2NF. Assume 1NF unless the question shows non-atomic values.' },
    { t: 'example', n: '13.1', level: 2, problem: 'R(A, B, C, D, E), F = {AB → C, C → D, D → B, D → E}. Highest normal form?',
      steps: ['Keys (Example 7.4): AB, AC, AD. Prime: A, B, C, D. Non-prime: E.', 'Failing BCNF: C → D, D → B, D → E (C, D are not superkeys).', '3NF: C → D (D prime ✓), D → B (B prime ✓), D → E (E non-prime ✗) → 3NF fails.', '2NF: D is a proper subset of key AD and E is non-prime → partial dependency → 2NF fails.'],
      answer: '1NF only.', verify: 'A partial dependency can be on ANY candidate key, not just the "obvious" one.' },
    { t: 'example', n: '13.2', level: 2, problem: 'R(A, B, C, D), F = {A → B, B → C, C → D, D → A}. Highest normal form?',
      steps: ['Keys: A, B, C, D (Example 7.3).', 'Every left side is a single attribute that is a key → every LHS is a superkey.'], answer: 'BCNF.' },
    { t: 'example', n: '13.3', level: 1, problem: 'R(A, B, C, D, E, F), F = {AB → C, C → D, D → E, E → F}. Highest normal form?',
      steps: ['Only key AB; non-prime C, D, E, F.', 'No FD has a proper part of AB on its left → no partial dependency → 2NF ✓.', 'C → D: C not a superkey, D non-prime → 3NF ✗.'], answer: '2NF.' },
    { t: 'table', title: 'Quick results to remember', head: ['Situation', 'Conclusion'], rows: [
      ['Two-attribute relation', 'BCNF'], ['All candidate keys are single attributes', 'At least 2NF'], ['All attributes are prime', 'At least 3NF'],
      ['Every FD’s left side is a superkey', 'BCNF'], ['Only FDs are from candidate keys', 'BCNF'], ['A non-prime attribute depends on part of a composite key', '1NF (not 2NF)']] }
  ] },
  /* ---------------------------------------------------------------- 14 */
  { id: 'n14', title: '14. Decomposition: lossless join and dependency preservation', level: 2, blocks: [
    { t: 'p', text: 'Normalizing means **decomposing** R into R1, R2, … . A good decomposition must be **lossless** (joining the parts gives back exactly R — no missing and no extra rows) and preferably **dependency-preserving** (every FD can be checked inside a single part).' },
    { t: 'h', text: 'Why a bad split creates spurious tuples' },
    { t: 'table', title: 'EMP(E, D, M) instance', head: ['E', 'D', 'M'], rows: [['e1', 'Sales', 'Ravi'], ['e2', 'HR', 'Ravi']] },
    { t: 'p', text: 'Split into R1(E, M) = {(e1, Ravi), (e2, Ravi)} and R2(D, M) = {(Sales, Ravi), (HR, Ravi)}. Joining on M gives four rows: (e1, Sales), (e1, HR), (e2, Sales), (e2, HR) — two of them are **spurious** (e1 never worked in HR). Information is lost because we can no longer tell which department each employee is in, even though we got *more* rows. "Lossy" means loss of information, not loss of rows.' },
    { t: 'formula', html: 'R = R<sub>1</sub> ∪ R<sub>2</sub> is lossless &nbsp;⇔&nbsp; (R<sub>1</sub> ∩ R<sub>2</sub>) → R<sub>1</sub> &nbsp;or&nbsp; (R<sub>1</sub> ∩ R<sub>2</sub>) → R<sub>2</sub> &nbsp;is in F⁺', name: 'Binary lossless-join test', vars: [['R<sub>1</sub> ∩ R<sub>2</sub>', 'the common attributes — they must be a superkey of at least one part']] },
    { t: 'example', n: '14.1', level: 2, problem: 'R(A, B, C, D), F = {A → B, C → D}. Is the decomposition R1(A, B), R2(C, D) lossless? What about R1(A, B, C), R2(C, D)?',
      steps: ['R1(A, B) ∩ R2(C, D) = ∅ → the join is a Cartesian product → **lossy**.', 'R1(A, B, C) ∩ R2(C, D) = {C}. C⁺ = {C, D} ⊇ R2 → C is a key of R2 → **lossless**.'],
      answer: 'First: lossy. Second: lossless.', verify: 'Common attributes must exist AND be a key of one side; "they share an attribute" alone is not enough.' },
    { t: 'h', text: 'More than two relations: the tableau (chase) test' },
    { t: 'example', n: '14.2', level: 3, title: 'Chase test', problem: 'R(A, B, C, D), F = {A → B, C → D}. Decomposition R1(A, B), R2(A, C), R3(C, D). Lossless?',
      steps: ['Make a table with one row per part and one column per attribute. Put a (distinguished symbol) where the part has the attribute, b (unique) elsewhere:', { t: 'table', head: ['', 'A', 'B', 'C', 'D'], rows: [['R1', 'a', 'a', 'b13', 'b14'], ['R2', 'a', 'b22', 'a', 'b24'], ['R3', 'b31', 'b32', 'a', 'a']] },
        'Apply A → B: rows R1 and R2 agree on A (both a) → make their B equal; one is a, so R2.B becomes a.', 'Apply C → D: rows R2 and R3 agree on C (a) → make D equal; R3.D is a, so R2.D becomes a.', 'Row R2 is now (a, a, a, a) — all distinguished.'],
      answer: 'Lossless: a row of all a’s appeared.', verify: 'If no FD can change the table any more and no all-a row exists, the decomposition is lossy.' },
    { t: 'h', text: 'Dependency preservation' },
    { t: 'p', text: 'Let Fi be the FDs of F⁺ that use only attributes of Ri. The decomposition preserves dependencies when (F1 ∪ F2 ∪ …)⁺ = F⁺. Practical test for each X → Y in F: start Z = X; repeatedly, for each Ri, add ((Z ∩ Ri)⁺ ∩ Ri) to Z; the FD is preserved if Y ⊆ Z at the end.' },
    { t: 'example', n: '14.3', level: 2, problem: 'R(A, B, C), F = {A → B, B → C}. Compare D1 = {(A, B), (A, C)} and D2 = {(A, B), (B, C)}.',
      steps: ['D1: inside (A, B) we can check A → B; inside (A, C) we can check A → C (implied). B → C needs B and C together — no part has both, and the restricted closure test gives Z = {B} ∌ C → **not preserved**. Lossless? common A; A⁺ = ABC ⊇ R1 → lossless.', 'D2: A → B in (A, B), B → C in (B, C) → **all preserved**. Lossless? common B; B⁺ = BC ⊇ R2 → lossless.'],
      answer: 'D2 is lossless and dependency-preserving; D1 is lossless but loses B → C.' },
    { t: 'lab', lab: 'decomp', name: 'decomposition checker', text: 'Test any two-way decomposition for lossless join and dependency preservation.' },
    { t: 'callout', kind: 'trap', text: 'Lossless join is compulsory; dependency preservation is desirable. A decomposition can be lossless and not dependency-preserving (BCNF case) or dependency-preserving and lossy (e.g. splitting off attributes with no common key).' }
  ] },
  /* ---------------------------------------------------------------- 15 */
  { id: 'n15', title: '15. Higher normal forms: 4NF and 5NF', level: 3, blocks: [
    { t: 'p', text: 'BCNF removes redundancy caused by FDs. Redundancy can also come from **multivalued dependencies**. X ↠ Y holds when, for each X value, the set of Y values is independent of the remaining attributes Z.' },
    { t: 'table', title: 'TEACHER(T, Subject, Hobby) — BCNF but redundant', head: ['T', 'Subject', 'Hobby'], rows: [['Verma', 'CS', 'Chess'], ['Verma', 'CS', 'Music'], ['Verma', 'Maths', 'Chess'], ['Verma', 'Maths', 'Music']] },
    { t: 'p', text: 'All three attributes form the only key, so the relation is in BCNF; yet adding a third subject needs two new rows (one per hobby). T ↠ Subject and T ↠ Hobby. **4NF**: for every non-trivial MVD X ↠ Y, X must be a superkey. Fix: (T, Subject) and (T, Hobby).' },
    { t: 'p', text: '**5NF (project-join normal form)**: every non-trivial **join dependency** is implied by the candidate keys — the relation cannot be losslessly split into three or more smaller tables unless that split is based on its keys. It deals with rare cyclic constraints (e.g. supplier–part–project rules) and is asked only as a definition.' },
    { t: 'table', head: ['Normal form', 'Removes', 'Condition'], rows: [['1NF', 'Repeating groups', 'Atomic values'], ['2NF', 'Partial dependencies', 'No non-prime attribute depends on part of a key'], ['3NF', 'Transitive dependencies', 'X → A: X superkey or A prime'], ['BCNF', 'Remaining FD anomalies', 'X → Y: X superkey'], ['4NF', 'Independent multivalued facts', 'X ↠ Y: X superkey'], ['5NF', 'Join-dependency redundancy', 'Every join dependency implied by keys']] },
    { t: 'callout', kind: 'fact', text: 'Each normal form includes the previous ones: 5NF ⊂ 4NF ⊂ BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF (as sets of relations).' },
    { t: 'svg', title: 'Normal forms are nested', svg: nfSetsSvg, caption: 'Each box is the set of relations in that normal form. Moving inwards removes one more kind of redundancy.' }
  ] },
  /* ---------------------------------------------------------------- 16 */
  { id: 'n16', title: '16. Denormalization and design trade-offs', level: 2, blocks: [
    { t: 'p', text: '**Denormalization** deliberately adds controlled redundancy (e.g. storing a pre-computed total, or merging two tables) to speed up frequent read queries by avoiding joins. It is common in reporting systems and data warehouses (star schemas), where data is loaded in batches and rarely updated.' },
    { t: 'table', head: ['Aspect', 'Normalized design', 'Denormalized design'], rows: [['Redundancy', 'Minimal', 'Deliberate, controlled'], ['Anomalies', 'Avoided', 'Must be handled by application/triggers'], ['Writes (insert/update)', 'Fast, simple', 'Slower — several copies to keep in step'], ['Reads with joins', 'More joins', 'Fewer joins, faster'], ['Typical use', 'OLTP: banking, railway reservation', 'OLAP: dashboards, data warehouses']] },
    { t: 'callout', kind: 'exam', text: 'Teaching tip for Class 12: begin with the anomaly table from Section 2, let students discover the problems, then introduce keys and FDs. Students remember "why" before "how".' },
    { t: 'steps', title: 'Decide: normalize or denormalize?', items: ['Normalize first, always (at least 3NF or BCNF). Denormalization starts from a clean design, never from a messy one.', 'Measure: which read query is slow, and how often does it run?', 'Count writes: if the copied data changes often, keeping copies in step costs more than the join saves.', 'Add the smallest redundancy that fixes the slow query (one extra column or one summary table).', 'Protect the copy: update it with a trigger, a scheduled job or one routine, and document it.'] },
    { t: 'example', n: '16.1', level: 2, title: 'A school results dashboard', problem: 'A school stores MARKS(**Roll, Subject**, Marks) for 2,000 students and 6 subjects. The principal’s dashboard shows every student’s total on each page load, about 500 times a day; marks change only twice a year. Should the total be stored?', recognise: 'A frequent read with aggregation, and data that rarely changes → a candidate for controlled redundancy.', method: 'Compare read cost against write cost, then choose the smallest extra copy.', steps: ['Without a stored total, each load adds 6 marks for each of 2,000 students: 12,000 rows read, 500 times a day.', 'Writes are rare (two result periods a year), so keeping a copy up to date is cheap.', 'Add RESULT(**Roll**, Total), recomputed by one routine whenever MARKS changes.', 'The dashboard now reads 2,000 rows from RESULT instead of 12,000 from MARKS.'], answer: 'Yes: store the total in a separate summary table RESULT(Roll, Total), kept in step by one routine. MARKS stays normalized.', verify: 'If marks were edited every day by many teachers, the copy would go stale often; then computing the total in the query (or a view) is the safer choice.' }
  ] },
  /* ---------------------------------------------------------------- 17 */
  { id: 'n17', title: '17. Exam strategy, frequently tested points and traps', level: 2, blocks: [
    { t: 'table', title: 'Question type → method → time target', head: ['Question type', 'Method', 'Target time'], rows: [
      ['Closure of X', 'Closure algorithm', '30 s'], ['Is X a superkey / candidate key?', 'Closure; then check subsets for minimality', '45 s'], ['Number of candidate keys', 'Essential / never / middle, size-by-size search', '90–120 s'],
      ['Number of superkeys', '2^(n−k) or inclusion–exclusion', '45 s'], ['Highest normal form', 'Keys → prime → BCNF → 3NF → 2NF', '90 s'], ['Lossless? (two parts)', 'Common attributes a key of one side?', '30 s'],
      ['Dependency preserving?', 'Can each FD be checked inside one part (or derived)?', '60 s'], ['Minimal cover', 'Split → extraneous → redundant', '120 s'], ['Which anomaly?', 'Insert / delete / update definitions', '15 s']] },
    { t: 'list', title: 'Frequently tested facts', items: ['BCNF ⇒ 3NF ⇒ 2NF ⇒ 1NF (never the reverse).', 'BCNF decomposition: always lossless, may not preserve dependencies; 3NF synthesis: both.', 'Any two-attribute relation is in BCNF.', 'Candidate key = minimal superkey; prime = in any candidate key.', 'Armstrong’s axioms: reflexivity, augmentation, transitivity — sound and complete.', 'Superkeys with one key of k attributes in n: 2^(n−k).'] },
    { t: 'callout', kind: 'mistake', title: 'Top traps', text: '1. Ignoring attributes that appear in no FD.\n2. Checking 2NF only against the primary key instead of every candidate key.\n3. Calling an FD a 3NF violation when its right side is prime.\n4. Splitting the LEFT side of an FD.\n5. Assuming "has a common attribute" means lossless.\n6. Treating a sample table as proof that an FD holds.' }
  ] },
  /* ---------------------------------------------------------------- 18 */
  { id: 'n18', title: '18. Practice numericals (with hints and complete solutions)', level: 2, blocks: [
    { t: 'p', text: 'Solve each on paper first. Open the hint only if stuck, then compare your working with the full solution. You can also check any answer in the closure & key lab.' },
    { t: 'practice', title: 'Set A — closure and keys', items: [
      { difficulty: 'E', q: 'R(A, B, C, D), F = {A → B, B → C, C → D}. Find B⁺ and the candidate key.', hint: 'Which attribute never appears on a right side?', steps: ['B⁺: B → C gives BC; C → D gives BCD.', 'A is never on a right side → essential. A⁺ = ABCD.'], answer: 'B⁺ = {B, C, D}; only key A.' },
      { difficulty: 'E', q: 'R(P, Q, R, S), F = {P → Q, R → S}. Find the candidate key and the number of superkeys.', hint: 'Two attributes are essential.', steps: ['Essential: P, R. (PR)⁺ = PQRS.', 'One key of 2 attributes in 4: 2^(4−2) = 4 superkeys (PR, PQR, PRS, PQRS).'], answer: 'Key PR; 4 superkeys.' },
      { difficulty: 'M', q: 'R(A, B, C, D, E), F = {A → BC, CD → E, B → D, E → A}. Find all candidate keys.', hint: 'Every attribute appears on a right side — start with single attributes.', steps: ['No essential attribute. A⁺: A → BC, B → D, CD → E → ABCDE ✓ key.', 'E⁺: E → A, then as above → ABCDE ✓ key.', 'B⁺ = BD; C⁺ = C; D⁺ = D. Pairs without A or E: BC⁺ = BCD → CD → E → BCDE → E → A ✓ key BC. CD⁺ = CDE → A → ABCDE ✓ key CD. BD⁺ = BD ✗.', 'Larger sets contain one of these keys.'], answer: 'Candidate keys: A, E, BC, CD.' },
      { difficulty: 'M', q: 'R(A, B, C, D, E, F), F = {A → B, B → C, C → A, D → E}. How many candidate keys?', hint: 'D and F are essential; A, B, C form a cycle.', steps: ['Essential: D, F (never on a right side). E is never-key. Middle: A, B, C.', '(DF)⁺ = DEF ✗.', 'ADF⁺ = A → B → C, D → E → ABCDEF ✓; similarly BDF ✓ and CDF ✓.'], answer: '3 candidate keys: ADF, BDF, CDF.' },
      { difficulty: 'H', q: 'R(A, B, C, D, E, H), F = {A → B, AB → E, BH → C, C → D, D → A}. Find all candidate keys.', hint: 'H is essential. Try H with each of A, B, C, D, E.', steps: ['Right sides: B, E, C, D, A. Essential: H. Never-key: E (only on right). Middle: A, B, C, D.', 'H⁺ = H ✗.', 'AH⁺: A → B, AB → E, BH → C, C → D → ABCDEH ✓.', 'BH⁺: BH → C, C → D, D → A, AB → E → all ✓.', 'CH⁺: C → D, D → A, A → B, AB → E, BH → C → all ✓.', 'DH⁺: D → A → B → E, BH → C → all ✓.'], answer: 'Four candidate keys: AH, BH, CH, DH.' }
    ] },
    { t: 'practice', title: 'Set B — normal forms and decomposition', items: [
      { difficulty: 'E', q: 'R(A, B, C), F = {A → B, B → C}. Highest normal form?', steps: ['Key: A. Non-prime B, C.', 'Single-attribute key → 2NF.', 'B → C: B not superkey, C non-prime → not 3NF.'], answer: '2NF.' },
      { difficulty: 'M', q: 'R(A, B, C, D), F = {AB → C, C → D}. Highest normal form? Decompose to BCNF.', hint: 'Key AB; check C → D.', steps: ['Key AB (A, B essential; (AB)⁺ = ABCD).', 'C → D: C not a superkey, D non-prime → 3NF ✗; C is not part of AB → not partial → 2NF ✓.', 'Decompose on C → D: R1(C, D), R2(A, B, C). Both BCNF; common C is key of R1 → lossless; both FDs kept.'], answer: '2NF; BCNF decomposition (C, D) and (A, B, C).' },
      { difficulty: 'M', q: 'R(A, B, C, D), F = {A → B, B → A, A → C, C → D}. Is it in 3NF?', steps: ['Keys: A and B are equivalent (A → B, B → A); A⁺ = ABCD → keys A and B. Prime: A, B. Non-prime: C, D.', 'C → D: C not a superkey, D non-prime → 3NF ✗.'], answer: 'No — 2NF only (single-attribute keys rule out partial dependencies).' },
      { difficulty: 'H', q: 'R(A, B, C, D), F = {AB → C, C → A, D → B}. Find the keys and the highest normal form.', hint: 'D is essential and B can be derived from D.', steps: ['Right sides: C, A, B. Essential: D. Middle: A, B, C.', 'D⁺ = DB ✗. AD⁺ = ADB → AB → C → ABCD ✓. CD⁺ = CDB → C → A → ABCD ✓. BD⁺ = BD ✗.', 'Keys AD, CD. Prime: A, C, D. Non-prime: B.', 'D → B: D is a proper part of key AD, B non-prime → partial dependency.'], answer: 'Keys AD and CD; highest normal form 1NF.' },
      { difficulty: 'M', q: 'R(A, B, C, D, E), F = {A → B, C → D}. Is the decomposition R1(A, B), R2(C, D), R3(A, C, E) lossless?', hint: 'Use the chase table, or split it into two binary steps.', steps: ['Join R1 and R3 first: common A, A → B (A key of R1) → lossless, giving (A, B, C, E).', 'Join that with R2: common C, C → D (C key of R2) → lossless.'], answer: 'Lossless.' },
      { difficulty: 'H', q: 'Find a minimal cover of F = {AB → C, A → B, B → A, C → A}.', steps: ['Right sides already single.', 'AB → C: is C ∈ A⁺? A → B, so A⁺ ⊇ AB, AB → C → yes: B is extraneous → A → C.', 'Set: {A → C, A → B, B → A, C → A}. Redundancy: A → C: A⁺ without it = AB, no rule gives C → keep. A → B: A⁺ without it = A, C, (C → A) → {A, C} ✗ → keep. B → A, C → A: keep (otherwise B⁺ = B, C⁺ = C).'], answer: '{A → B, A → C, B → A, C → A}. Note: removing A (instead of B) from AB → C gives B → C, and then B → A becomes redundant (B → C → A), leading to the smaller cover {A → B, B → C, C → A}. Both are valid minimal covers — minimal covers are not unique and need not even have the same size.' }
    ] }
  ] }
  ],
  exam: {
    prelims: ['Closure, candidate keys, number of superkeys', 'Highest normal form of a relation from its FDs', 'Lossless join / dependency preservation', 'Armstrong’s axioms and inference rules', 'Anomaly identification'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this chapter is available in this project’s verified sources. Past-paper tallies (earlier project) show DBMS as one of the most-asked CS subjects: STET 2025 Paper II 9–10 questions out of 100 CS; TRE 1.0 12, TRE 2.0 10, TRE 3.0 5 out of 80.'
  },
  summary: {
    points: ['Normalization stores each fact once to prevent insertion, deletion and update anomalies.', 'X → Y: equal X values force equal Y values. Trivial if Y ⊆ X.', 'Armstrong: reflexivity, augmentation, transitivity (+ union, decomposition, pseudotransitivity).', 'X⁺ = everything X determines; X is a superkey iff X⁺ = R.', 'Candidate keys: essential attributes in every key, RHS-only attributes in none, search remaining attributes by size, keep minimal sets.', '2NF: no non-prime attribute depends on part of a candidate key.', '3NF: for each X → A, X is a superkey or A is prime.', 'BCNF: for each X → Y, X is a superkey.', 'Lossless (two parts): common attributes are a key of one part.', 'BCNF decomposition: lossless, may lose dependencies; 3NF synthesis: lossless and dependency-preserving.'],
    dates: [['1970', 'E. F. Codd proposes the relational model (1NF)'], ['1971', 'Codd defines 2NF and 3NF'], ['1974', 'Armstrong’s axioms published; BCNF defined by Boyce and Codd'], ['1977', 'Fagin defines 4NF'], ['1979', 'Fagin defines 5NF (PJ/NF)']],
    terms: [['Superkey', 'Attribute set that determines all attributes'], ['Candidate key', 'Minimal superkey'], ['Prime attribute', 'Member of some candidate key'], ['Partial dependency', 'Non-prime attribute depends on part of a key'], ['Transitive dependency', 'X → Y → Z with Y not a key'], ['Minimal cover', 'Simplest equivalent FD set'], ['Lossless join', 'Natural join of the parts gives exactly the original relation'], ['Dependency preservation', 'Every FD checkable inside one part']],
    memory: ['"Every FD must speak about the key, the whole key, and nothing but the key" — 2NF (whole key) and 3NF (nothing but the key).', 'BCNF = "LHS must be a superkey, no excuses"; 3NF = "…or the RHS is prime".', 'Never split the left side.']
  },
  formulaSheet: [['Superkeys, one key (k of n)', '2^(n−k)'], ['Superkeys, two keys', '2^(n−|K1|) + 2^(n−|K2|) − 2^(n−|K1∪K2|)'], ['Max candidate keys', 'C(n, ⌊n/2⌋)'], ['Lossless (binary)', '(R1∩R2) → R1 or (R1∩R2) → R2'], ['3NF', 'X superkey OR A prime'], ['BCNF', 'X superkey']],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which anomaly occurs when deleting the only student enrolled in a course also deletes the course’s fee details?', options: ['Insertion', 'Deletion', 'Update', 'No anomaly'], answer: 1, explain: 'Losing an unrelated fact because of a delete is a deletion anomaly.', why: ['Insertion anomaly is about being unable to add data.', null, 'Update anomaly is about inconsistent copies after a change.', 'There is clearly an anomaly.'], label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'Which of these is NOT one of Armstrong’s axioms?', options: ['Reflexivity', 'Augmentation', 'Transitivity', 'Union'], answer: 3, explain: 'Union is a derived rule, proved from the three axioms.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'A candidate key is best described as:', options: ['Any attribute that is unique', 'A minimal superkey', 'The primary key', 'A foreign key referring to another table'], answer: 1, explain: 'Candidate key = superkey with no proper subset that is a superkey.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'M', q: 'R(A, B, C, D, E), F = {A → B, B → C, D → E}. What is (AD)⁺?', options: ['{A, B, D}', '{A, B, C, D}', '{A, B, C, D, E}', '{A, D, E}'], answer: 2, explain: 'A → B → C and D → E give ABCDE.', label: 'AI-generated practice', steps: ['Start AD', 'A → B: ABD', 'B → C: ABCD', 'D → E: ABCDE'] },
    { id: 'p5', type: 'mcq', difficulty: 'M', q: 'R(A, B, C, D) has the single candidate key AB. How many superkeys does R have?', options: ['2', '4', '8', '16'], answer: 1, explain: '2^(n−k) = 2^(4−2) = 4: AB, ABC, ABD, ABCD.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'M', q: 'R(A, B, C, D), candidate keys A and B. Number of superkeys?', options: ['8', '12', '14', '16'], answer: 1, explain: '2³ + 2³ − 2² = 12.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'R(A, B, C, D, E), F = {A → B, BC → E, ED → A}. The number of candidate keys is:', options: ['1', '2', '3', '4'], answer: 2, explain: 'Keys ACD, BCD, CDE (C and D are essential).', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: 'R(A, B, C), F = {AB → C, C → B}. R is in:', options: ['1NF but not 2NF', '2NF but not 3NF', '3NF but not BCNF', 'BCNF'], answer: 2, explain: 'Keys AB and AC; all attributes prime → 3NF; C → B has a non-superkey LHS → not BCNF.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'Every relation with exactly two attributes is in:', options: ['1NF only', '2NF only', '3NF only', 'BCNF'], answer: 3, explain: 'Any non-trivial FD then has a key as its left side.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'A relation whose every candidate key consists of a single attribute is necessarily in at least:', options: ['1NF', '2NF', '3NF', 'BCNF'], answer: 1, explain: 'Partial dependency needs a composite key, so 2NF is guaranteed; 3NF is not.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'R(A, B, C, D), F = {A → B, C → D}. Decomposition R1(A, B), R2(C, D) is:', options: ['Lossless and dependency-preserving', 'Lossy and dependency-preserving', 'Lossless, not dependency-preserving', 'Lossy, not dependency-preserving'], answer: 1, explain: 'No common attribute → lossy. Both FDs lie inside one part → preserved.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'BCNF decomposition is always:', options: ['Lossless and dependency-preserving', 'Lossless but may not preserve dependencies', 'Dependency-preserving but may be lossy', 'Neither'], answer: 1, explain: 'Standard result; 3NF synthesis gives both properties.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'H', q: 'R(A, B, C, D, E), F = {AB → C, C → D, D → B, D → E}. The highest normal form is:', options: ['1NF', '2NF', '3NF', 'BCNF'], answer: 0, explain: 'Keys AB, AC, AD. D → E: D is part of key AD and E is non-prime → partial dependency.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'M', q: 'Which statement about FDs and a sample table is correct?', options: ['A sample table can prove that an FD holds', 'A sample table can only show that an FD does not hold', 'FDs are found by counting distinct values', 'FDs always go from key to non-key'], answer: 1, explain: 'An instance can disprove an FD (counter-example) but cannot prove it for all future data.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'From A → B and A → C we can conclude A → BC by:', options: ['Decomposition', 'Union', 'Pseudotransitivity', 'Reflexivity'], answer: 1, explain: 'Union combines right sides with the same left side.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'H', q: 'R(A, B, C, D, E, H), F = {A → B, AB → E, BH → C, C → D, D → A}. How many candidate keys?', options: ['1', '2', '3', '4'], answer: 3, explain: 'H is essential; AH, BH, CH, DH are keys.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'In a minimal cover:', options: ['Every left side has one attribute', 'Every right side has one attribute', 'There are no transitive FDs', 'All FDs are trivial'], answer: 1, explain: 'Right sides are single attributes; left sides may be composite (without extraneous attributes).', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'An attribute that is part of at least one candidate key is called:', options: ['Key attribute only if it is in the primary key', 'Prime attribute', 'Non-prime attribute', 'Derived attribute'], answer: 1, explain: 'Prime = member of any candidate key.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'M', q: 'EMP(E, D, M), F = {E → D, D → M}. Highest normal form?', options: ['1NF', '2NF', '3NF', 'BCNF'], answer: 1, explain: 'Key E (single) → 2NF; D → M is transitive with non-prime M → not 3NF.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'H', q: 'R(A, B, C, D), F = {A → B, B → C, C → D, D → A}. Number of superkeys?', options: ['4', '8', '15', '16'], answer: 2, explain: 'Every single attribute is a key, so every non-empty subset is a superkey: 2⁴ − 1 = 15.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'Which normal form deals with multivalued dependencies?', options: ['3NF', 'BCNF', '4NF', '5NF'], answer: 2, explain: '4NF: every non-trivial MVD has a superkey on the left.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'E', q: 'Storing pre-computed totals in a table to make reports faster is an example of:', options: ['Normalization', 'Denormalization', 'Decomposition', 'Indexing'], answer: 1, explain: 'Deliberate, controlled redundancy for read speed.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'M', q: 'R(A, B, C, D), F = {A → B, B → C}. The candidate key is:', options: ['A', 'AB', 'AD', 'ABD'], answer: 2, explain: 'D appears in no FD → essential; (AD)⁺ = ABCD.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'H', q: 'R(A, B, C), F = {A → B, B → C}. Which decomposition is lossless AND dependency-preserving?', options: ['(A, B), (A, C)', '(A, B), (B, C)', '(A, C), (B, C)', '(A), (B), (C)'], answer: 1, explain: 'Common B is key of (B, C) → lossless; A → B and B → C each lie in one part.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'Which property must every decomposition in normalization have?', options: ['Dependency preservation', 'Lossless join', 'Same number of attributes in each part', 'No common attributes'], answer: 1, explain: 'Lossless join is essential; dependency preservation is desirable.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Three anomalies of a badly designed table?', a: 'Insertion, deletion, update (modification).' }, { q: 'When is X → Y trivial?', a: 'When Y ⊆ X.' },
    { q: 'Armstrong’s three axioms?', a: 'Reflexivity, augmentation, transitivity.' }, { q: 'Rule: X → Y and WY → Z give?', a: 'WX → Z (pseudotransitivity).' },
    { q: 'How do you test if X is a superkey?', a: 'Compute X⁺; superkey iff X⁺ = all attributes of R.' }, { q: 'Candidate key?', a: 'A minimal superkey.' },
    { q: 'Prime attribute?', a: 'An attribute that belongs to at least one candidate key.' }, { q: 'Attribute never on any RHS?', a: 'Must be in every candidate key.' },
    { q: 'Attribute only on RHS (never on LHS)?', a: 'In no candidate key.' }, { q: 'Superkeys with one key of k attributes in R of n?', a: '2^(n−k).' },
    { q: '2NF condition?', a: 'No non-prime attribute partially dependent on any candidate key.' }, { q: '3NF condition for X → A?', a: 'X is a superkey OR A is prime.' },
    { q: 'BCNF condition?', a: 'Every non-trivial FD has a superkey on the left.' }, { q: 'Binary lossless-join test?', a: '(R1 ∩ R2) → R1 or (R1 ∩ R2) → R2.' },
    { q: 'Which decomposition can always be lossless + dependency-preserving?', a: '3NF (synthesis algorithm).' }, { q: 'Relation with two attributes is always in?', a: 'BCNF.' },
    { q: 'Minimal cover steps?', a: 'Split RHS → remove extraneous LHS attributes → remove redundant FDs.' }, { q: '4NF is about?', a: 'Multivalued dependencies: X ↠ Y needs X superkey.' },
    { q: 'Spurious tuples indicate?', a: 'A lossy decomposition.' }, { q: 'Denormalization?', a: 'Deliberate redundancy to speed up reads (e.g. data warehouses).' }
  ]
});
})();
