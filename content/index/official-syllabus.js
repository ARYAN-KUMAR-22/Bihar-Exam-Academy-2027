/* Official syllabus register (machine-readable).
   One entry per exam paper/section. Each unit lists the official (or reported) syllabus areas,
   the chapters/topics of this platform that teach them, and the gaps that still have no lesson.

   status of the SOURCE (where the unit list comes from):
     documented – read from an official document (by this project or the earlier BPSC-Saral project)
     reported   – from an exam-prep site that says it reproduces the official syllabus; official PDF not read here
     unknown    – no syllabus available
   coverage of a UNIT (checked by scripts/dev/validate-content.js against the live catalogue):
     covered – every listed area has a topic or chapter here
     partial – some listed areas have no lesson yet (see gaps)
     missing – no chapter teaches this unit yet
   Subtopic wording is condensed in our own words, not copied.
   Research date: 17 Dec 2026. */
BEA.reg.data('official-syllabus', {
  researched: '2026-12-17',
  papers: [
    {
      id: 'STET-CS', exam: 'STET', name: 'Bihar STET Paper II — Computer Science (Part A: subject, 100 marks)',
      status: 'reported',
      source: 'Adda247 "Bihar STET Computer Science Syllabus" page, which says BSEB released it for STET 2026 (read 17 Dec 2026). bsebstet.org had no syllabus PDF on 17 Dec 2026.',
      units: [
        { n: 1, name: 'Digital Logic', areas: 'Number systems and codes; binary arithmetic; Boolean algebra; gates and K-maps; combinational circuits; memory types; sequential circuits and flip-flops; A/D and D/A conversion; logic families',
          maps: ['DL.1', 'DL.2', 'DL.3', 'DL.4', 'DL.5', 'FUN.3.1'], coverage: 'partial',
          gaps: ['A/D and D/A conversion (resolution, step size, successive approximation, R-2R ladder)', 'Logic families (TTL, CMOS, ECL; fan-in, fan-out, noise margin, propagation delay)'] },
        { n: 2, name: 'Computer Organization & Architecture', areas: 'Number systems; error detection and correction codes; character and BCD codes; CPU and addressing modes; memory types; microprocessors and microcontrollers; gates and ALU design',
          maps: ['COA.1', 'COA.2', 'COA.3', 'COA.4', 'COA.5', 'DL.2'], coverage: 'partial',
          gaps: ['Microcontrollers (8051 overview, microprocessor vs microcontroller)', 'ALU design (arithmetic and logic unit built from adders and multiplexers)'] },
        { n: 3, name: 'Programming & Data Structures', areas: 'Data types and ADTs; algorithm design; arrays; recursion and backtracking; linked lists; stacks; queues; searching; sorting; trees; graphs',
          maps: ['C', 'DS', 'ALG.2', 'ALG.3.4', 'PY'], coverage: 'covered', gaps: [] },
        { n: 4, name: 'Algorithms', areas: 'Complexity analysis; divide and conquer; dynamic programming; graph algorithms; NP-completeness',
          maps: ['ALG'], coverage: 'covered', gaps: [] },
        { n: 5, name: 'Operating System', areas: 'Functions and types; processes and scheduling; synchronization and deadlock; memory management; file systems and I/O; protection, security and recovery',
          maps: ['OS'], coverage: 'partial',
          gaps: ['OS protection (domains, access matrix, access control lists, capability lists) and OS-level security and recovery'] },
        { n: 6, name: 'Database Management System', areas: 'DBMS vs file system; architecture; relational and ER models; normalization; transactions and concurrency control',
          maps: ['DB'], coverage: 'covered', gaps: [] },
        { n: 7, name: 'Computer Networks', areas: 'Topologies and models; data transmission; data link layer; network layer; transport and application protocols',
          maps: ['CN'], coverage: 'covered', gaps: [] },
        { n: 8, name: 'Software Engineering', areas: 'Process models; project estimation; requirements and design; testing; quality and maintenance',
          maps: ['SE'], coverage: 'covered', gaps: [] },
        { n: 9, name: 'Object-Oriented Programming', areas: 'Classes and objects; encapsulation; inheritance; polymorphism; constructors and destructors; abstract classes; exception handling',
          maps: ['OOP'], coverage: 'covered', gaps: [] },
        { n: 10, name: 'Web-Based Application Development', areas: 'Internet basics; front-end technologies; Node.js; Git; PHP; MySQL; DOM; XML; sessions; HTTP forms',
          maps: ['WEB', 'DB.4'], coverage: 'partial',
          gaps: ['Node.js beyond a one-line overview (modules, npm, a simple server)', 'Git (repository, commit, branch, merge, remote)', 'PHP with MySQL (connect, query, form handling)', 'Sessions and cookies, GET vs POST form handling', 'XML DOM parsing'] },
        { n: 11, name: 'Theory of Computation', areas: 'Finite automata; regular expressions; minimization; context-free grammars; normal forms; PDA; Turing machines; recursive languages; halting problem',
          maps: ['TOC'], coverage: 'partial',
          gaps: ['Normal forms of CFG (Chomsky and Greibach)', 'Recursive vs recursively enumerable languages', 'Halting problem and undecidability (more than an idea)'] },
        { n: 12, name: 'Internet of Things (IoT)', areas: 'Architecture; middleware; protocols; cloud and mobile computing; industrial IoT; security and privacy',
          maps: ['EMG.2'], coverage: 'partial',
          gaps: ['IoT architecture layers', 'IoT middleware', 'IoT protocols (MQTT, CoAP, Zigbee, 6LoWPAN, RFID, NFC)', 'Industrial IoT', 'IoT security and privacy'] },
        { n: 13, name: 'Artificial Intelligence', areas: 'Problem solving and search; knowledge representation; inference; Bayesian networks; planning; machine learning; expert systems',
          maps: ['EMG.1', 'DM.2'], coverage: 'partial',
          gaps: ['State-space search: BFS, DFS, uniform cost, heuristic search, A*, hill climbing, minimax', 'Knowledge representation (semantic nets, frames, rules) and first-order logic inference', 'Bayesian networks and probabilistic reasoning', 'Planning', 'Expert systems'] },
        { n: 14, name: 'Fundamentals of E-Commerce', areas: 'Framework; internet infrastructure; firewalls and network security; payment systems; EDI; digital libraries; data warehouses',
          maps: ['WEB.1', 'SEC.2', 'SEC.3', 'DB.7'], coverage: 'missing',
          gaps: ['No E-Commerce chapter: framework and models (B2B, B2C, C2C, C2B, G2C), electronic payment systems, EDI, digital libraries, e-commerce security'] },
        { n: 15, name: 'Multimedia', areas: 'Basics and applications; audio; graphics; text; animation; video; project design; tools; trends',
          maps: ['EMG.3'], coverage: 'partial',
          gaps: ['Audio (sampling, bit depth, MIDI, file size numericals)', 'Text and fonts in multimedia', 'Animation and video (frame rate, codecs, video file size numericals)', 'Multimedia project design and authoring tools'] }
      ],
      notInOfficialList: ['CD (Compiler Design) and DM (Discrete Mathematics) are not units of the reported 2026 list; they stay as optional support chapters.']
    },
    {
      id: 'STET-PED', exam: 'STET', name: 'Bihar STET Paper II — Part B (50 marks)',
      status: 'reported',
      source: 'Adda247 reports "Teaching Art & Skills 50"; another report splits Part B as Art of Teaching 30 + GK 5 + Environment 5 + Maths 5 + Reasoning 5. Official bulletin not read.',
      units: [
        { n: 1, name: 'Teaching art and skills (pedagogy)', areas: 'Child development, learning theories, teaching methods, planning, assessment, inclusion',
          maps: ['PED'], coverage: 'partial', gaps: ['Only quick notes exist; no full pedagogy chapter yet'] },
        { n: 2, name: 'General awareness, environment, maths, reasoning (one reported version only)', areas: 'Reported in one version of the split',
          maps: ['GS', 'QA', 'RE', 'env-ecology'], coverage: 'partial', gaps: ['Light coverage only; depends on which split the next bulletin confirms'] }
      ]
    },
    {
      id: 'TRE-CS', exam: 'TRE', name: 'BPSC TRE — Classes 11–12 Computer Science',
      status: 'unknown',
      source: 'Official TRE 4.0 subject syllabus not read: bpsc.bihar.gov.in advertisement and syllabus tables load dynamically and showed no PDF; the copy of the advertisement read on Testbook was in a legacy Hindi font and mostly unreadable. The STET Computer Science units are used as the best available guide.',
      units: [
        { n: 1, name: 'Computer Science (subject part)', areas: 'Assumed to follow graduation-level CS and NCERT Class 11–12 CS, as in TRE 1.0–3.0 papers',
          maps: ['FUN', 'DL', 'COA', 'C', 'OOP', 'PY', 'DS', 'ALG', 'OS', 'DB', 'CN', 'WEB', 'SE', 'SEC', 'EMG'], coverage: 'partial', gaps: ['Official list unknown; re-check when the PDF can be read'] },
        { n: 2, name: 'General Studies part', areas: 'Bihar and India GS as in TRE papers', maps: ['GS', 'bihar', 'polity', 'history-modern', 'geography', 'science'], coverage: 'covered', gaps: [] },
        { n: 3, name: 'Language part (qualifying)', areas: 'Hindi/English and other languages, qualifying', maps: ['LANG'], coverage: 'partial', gaps: ['Only one quick-notes chapter'] }
      ]
    },
    {
      id: 'CCE-PRE', exam: 'CCE', name: 'BPSC CCE Preliminary — General Studies',
      status: 'documented',
      source: 'Seven syllabus areas from the BPSC notification, recorded by the earlier BPSC-Saral project (sources/bpsc-saral/PROJECT_STATE.md, session 45).',
      units: [
        { n: 1, name: 'General Science', areas: 'Physics, chemistry, biology, health and everyday science', maps: ['science'], coverage: 'covered', gaps: [] },
        { n: 2, name: 'Current events of national and international importance', areas: 'News of the last 12–18 months', maps: ['current-affairs'], coverage: 'partial', gaps: ['No verified current-affairs entries shipped; 2 weekly roundups are unverified'] },
        { n: 3, name: 'History of India and salient features of the history of Bihar', areas: 'Ancient, medieval, modern; Bihar history', maps: ['history-ancient', 'history-medieval', 'history-modern', 'bih-history', 'culture'], coverage: 'covered', gaps: [] },
        { n: 4, name: 'General geography and geography of Bihar', areas: 'Physical, Indian and Bihar geography; rivers', maps: ['geography', 'bih-geography', 'bih-rivers'], coverage: 'covered', gaps: [] },
        { n: 5, name: 'Indian polity and economy, and Bihar economy', areas: 'Constitution, governance, Indian and Bihar economy', maps: ['polity', 'economy', 'bih-economy', 'bih-polity', 'bih-schemes'], coverage: 'covered', gaps: [] },
        { n: 6, name: 'Indian national movement and the part played by Bihar', areas: '1857 to 1947 and Bihar\'s role', maps: ['history-modern', 'bih-history'], coverage: 'covered', gaps: [] },
        { n: 7, name: 'General mental ability', areas: 'Reasoning, arithmetic, data interpretation', maps: ['gma'], coverage: 'covered', gaps: [] }
      ]
    },
    {
      id: 'CCE-MAINS', exam: 'CCE', name: 'BPSC CCE Mains (72nd scheme)',
      status: 'documented',
      source: '72nd advertisement as read by the BPSC-Saral project; GS paper sub-areas follow the official syllabus PDF p. 56 used there.',
      units: [
        { n: 1, name: 'General Hindi (qualifying, 100)', areas: 'Essay, grammar, sentence structure, précis', maps: ['mains-hindi'], coverage: 'covered', gaps: [] },
        { n: 2, name: 'GS Paper I (300)', areas: 'Modern history and culture of India and Bihar; current events; statistical analysis, graphs and diagrams', maps: ['history-modern', 'culture', 'bih-history', 'bih-culture', 'gma-di', 'mains-answer'], coverage: 'covered', gaps: [] },
        { n: 3, name: 'GS Paper II (300)', areas: 'Indian polity; Indian economy and geography; role and impact of science and technology in the development of India and Bihar', maps: ['polity', 'economy', 'geography', 'science', 'bihar', 'mains-answer'], coverage: 'covered', gaps: [] },
        { n: 4, name: 'Essay (300)', areas: 'Three essays', maps: ['mains-essay'], coverage: 'covered', gaps: [] },
        { n: 5, name: 'Optional subject (qualifying, 100 MCQ)', areas: 'Chosen subject', maps: [], coverage: 'missing', gaps: ['No optional-subject content; outside this project unless Aryan names one'] }
      ]
    },
    {
      id: 'CCE-INT', exam: 'CCE', name: 'BPSC CCE Interview (120)',
      status: 'documented', source: '72nd advertisement as read by the BPSC-Saral project.',
      units: [ { n: 1, name: 'Personality test', areas: 'Bio-data, Bihar, current affairs, subject of study, situational questions', maps: ['exam-pattern'], coverage: 'missing', gaps: ['No interview-preparation chapter yet (Phase 7)'] } ]
    }
  ]
});
