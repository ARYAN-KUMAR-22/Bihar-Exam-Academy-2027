/* New full chapters written for this platform (textbook standard, see docs/CONTENT_QUALITY_STANDARD.md).
   covers: syllabus chapter ids this chapter fully teaches (the quick notes stay available as a summary).
   A chapter that "covers" an imported GS chapter is an extension (adds topics/practice to it). */
BEA.reg.data('new-chapters', [
  {id:'cce-interview',file:'content/gs-plus/cce-interview.js',title:'Bihar CCE interview practice',subject:'S-interview',subjectName:'Interview preparation',academy:'mains',exams:['CCE'],est:75,topics:["Introduce yourself","Prepare a Bihar district brief","Discuss a current event","Explain a technical project","Handle pressure fairly"]},
  { id: 'cs-dbms-normalization', file: 'content/cs/dbms-normalization.js', title: 'Database Normalization: Functional Dependencies, Keys and Normal Forms',
    covers: ['DB.5'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true, benchmark: true },
  { id: 'cs-os-cpu-scheduling', file: 'content/cs/os-cpu-scheduling.js', title: 'Processes, Threads and CPU Scheduling',
    covers: ['OS.2'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true, benchmark: true },
  { id: 'cs-cn-network-layer', file: 'content/cs/cn-network-layer.js', title: 'The Network Layer: IPv4 Addressing, Subnetting, CIDR, VLSM, IPv6 and Routing',
    covers: ['CN.4'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-dl-number-systems', file: 'content/cs/dl-number-systems.js', title: 'Number Systems: Conversions, Binary Arithmetic, Complements, Signed Numbers and IEEE 754',
    covers: ['DL.1'], academy: 'cs', exams: ['STET', 'TRE'], est: 400, numerical: true },
  { id: 'cs-dl-boolean-algebra', file: 'content/cs/dl-boolean-algebra.js', title: 'Logic Gates and Boolean Algebra: Laws, De Morgan, Canonical Forms, K-maps and NAND/NOR Circuits',
    covers: ['DL.3'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-dl-combinational', file: 'content/cs/dl-combinational.js', title: 'Combinational Circuits: Adders, Subtractors, MUX, DEMUX, Decoders, Encoders, Comparators and Code Converters',
    covers: ['DL.4'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-os-synchronization-deadlock', file: 'content/cs/os-synchronization-deadlock.js', title: 'Process Synchronization and Deadlock: Critical Sections, Semaphores, Monitors, Classic Problems and the Banker’s Algorithm',
    covers: ['OS.3'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-os-memory-management', file: 'content/cs/os-memory-management.js', title: 'Memory Management and Virtual Memory: Allocation, Paging, TLB, Segmentation, Demand Paging and Page Replacement',
    covers: ['OS.4'], academy: 'cs', exams: ['STET', 'TRE'], est: 450, numerical: true },
  { id: 'cs-cn-data-link-layer', file: 'content/cs/cn-data-link-layer.js', title: 'The Data Link Layer: Framing, Error Detection and Correction, Flow Control, ARQ and Medium Access (ALOHA, CSMA/CD, Ethernet, Wi-Fi)',
    covers: ['CN.3'], academy: 'cs', exams: ['STET', 'TRE'], est: 450, numerical: true },
  { id: 'cs-coa-memory-organization', file: 'content/cs/coa-memory-organization.js', title: 'Memory Organization: Hierarchy, RAM and ROM, Chips, Interleaving, Cache Memory (Mapping, Replacement, Write Policies) and Virtual Memory',
    covers: ['COA.3'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-coa-pipelining-parallel', file: 'content/cs/coa-pipelining-parallel.js', title: 'Pipelining and Parallel Processing: Pipeline Timing, Hazards, Branch Prediction, Flynn’s Classification, Multicore, Amdahl’s Law and the 8085/8086',
    covers: ['COA.5'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-alg-analysis', file: 'content/cs/alg-analysis.js', title: 'Analysis of Algorithms: Counting Steps, Growth of Functions, Big-O, Omega and Theta, Best and Worst Case, Recurrences and the Master Theorem',
    covers: ['ALG.1'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-alg-search-sort', file: 'content/cs/alg-search-sort.js', title: 'Searching and Sorting: Linear, Binary and Interpolation Search; Bubble, Selection, Insertion, Shell, Merge, Quick, Heap, Counting, Radix and Bucket Sort',
    covers: ['ALG.2'], academy: 'cs', exams: ['STET', 'TRE'], est: 480, numerical: true },
  { id: 'cs-ds-trees', file: 'content/cs/ds-trees.js', title: 'Trees: Binary Trees, Traversals, Expression Trees, Binary Search Trees, AVL Trees, B-Trees, Heaps and Huffman Coding',
    covers: ['DS.4'], academy: 'cs', exams: ['STET', 'TRE'], est: 480, numerical: true },
  { id: 'cs-ds-arrays', file: 'content/cs/ds-arrays.js', title: 'Data Structure Basics and Arrays: Classification, ADTs, Address Calculation, Special and Sparse Matrices, Complexity',
    covers: ['DS.1'], academy: 'cs', exams: ['STET', 'TRE'], est: 360, numerical: true },
  { id: 'cs-ds-linked-lists', file: 'content/cs/ds-linked-lists.js', title: 'Linked Lists: Singly, Doubly and Circular Lists, Insertion, Deletion, Reversal, Searching and Applications',
    covers: ['DS.2'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-lang-hindi-english', file: 'content/cs/lang-hindi-english.js', title: 'BPSC TRE Language Paper: Hindi Vyakaran and English Grammar Mastery', covers: ['LANG.1'], academy: 'lang', exams: ['TRE'], est: 360, numerical: false },
  { id: 'cs-qa-maths-aptitude', file: 'content/cs/qa-maths-aptitude.js', title: 'Quantitative Aptitude: Number System, Arithmetic, Commercial Maths and Data Interpretation', covers: ['QA.1', 'QA.2'], academy: 'math', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-re-reasoning-aptitude', file: 'content/cs/re-reasoning-aptitude.js', title: 'Logical & Analytical Reasoning: Verbal, Non-Verbal, Puzzles, Calendar and Clock', covers: ['RE.1', 'RE.2'], academy: 'math', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-gs-stet-tre-core', file: 'content/cs/gs-stet-tre-core.js', title: 'General Studies & Bihar Special (STET & TRE): History, Geography, Polity, Economy, Science and Environment', covers: ['GS.1', 'GS.2'], academy: 'gs', exams: ['STET', 'TRE'], est: 450, numerical: false },
  { id: 'cs-fun-software-problem-solving', file: 'content/cs/fun-software-problem-solving.js', title: 'Software, Office Tools, Digital India IT Applications and Computational Thinking', covers: ['FUN.4', 'FUN.5', 'FUN.6'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-toc-compiler', file: 'content/cs/toc-compiler.js', title: 'Automata, Regular Languages, Context-Free Grammars and Compiler Design', covers: ['TOC.1', 'TOC.2', 'CD.1'], academy: 'cs', exams: ['STET', 'TRE'], est: 450, numerical: true },
  { id: 'cs-dm-discrete-math', file: 'content/cs/dm-discrete-math.js', title: 'Discrete Mathematics: Sets, Relations, Functions, Logic, Combinatorics and Graph Theory', covers: ['DM.1', 'DM.2', 'DM.3'], academy: 'cs', exams: ['STET', 'TRE'], est: 450, numerical: true },
  { id: 'cs-emg-emerging-graphics', file: 'content/cs/emg-emerging-graphics.js', title: 'Emerging Technologies (AI/ML, Cloud, Big Data, Blockchain) and Computer Graphics', covers: ['EMG.1', 'EMG.2', 'EMG.3'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-ped-teaching-aptitude', file: 'content/cs/ped-teaching-aptitude.js', title: 'Teaching Aptitude & Pedagogy: Child Development, Learning Theories, Lesson Planning, Assessment and NEP 2020', covers: ['PED.1', 'PED.2', 'PED.3'], academy: 'ped', exams: ['STET', 'TRE'], est: 420, numerical: false },
  { id: 'cs-coa-cpu-io', file: 'content/cs/coa-cpu-io.js', title: 'CPU Architecture, Instruction Formats, Addressing Modes and I/O Organization', covers: ['COA.1', 'COA.2', 'COA.4'], academy: 'cs', exams: ['STET', 'TRE'], est: 450, numerical: true },
  { id: 'cs-web-fundamentals', file: 'content/cs/web-fundamentals.js', title: 'Internet Basics, HTML5, CSS3, JavaScript, XML, JSON, AJAX and Web APIs', covers: ['WEB.1', 'WEB.2', 'WEB.3'], academy: 'cs', exams: ['STET', 'TRE'], est: 450, numerical: true },
  { id: 'cs-se-process-design', file: 'content/cs/se-process-design.js', title: 'Software Engineering: SDLC Process Models, Requirements, UML and Software Design', covers: ['SE.1', 'SE.2', 'SE.3'], starts: [0, 3, 6], count: 10, academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-se-testing-management', file: 'content/cs/se-testing-management.js', title: 'Software Testing, Maintenance, Estimation (FP, COCOMO), PERT/CPM and Quality Standards', covers: ['SE.4', 'SE.5'], starts: [0, 5], count: 10, academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-fun-hardware-memory', file: 'content/cs/fun-hardware-memory.js', title: 'Computer Fundamentals: Generations, Hardware, Peripherals, Memory Hierarchy and Storage', covers: ['FUN.1', 'FUN.2', 'FUN.3'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-ds-graphs-hashing', file: 'content/cs/ds-graphs-hashing.js', title: 'Graphs and Hashing: Representations, BFS/DFS, Topological Sort, Hash Functions and Collision Resolution', covers: ['DS.5', 'DS.6'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-alg-design-graphs', file: 'content/cs/alg-design-graphs.js', title: 'Algorithm Design Paradigms, Graph Algorithms and Complexity Classes (P, NP, NP-Complete)', covers: ['ALG.3', 'ALG.4'], academy: 'cs', exams: ['STET', 'TRE'], est: 450, numerical: true },
  { id: 'cs-os-intro-storage', file: 'content/cs/os-intro-storage.js', title: 'Operating System Fundamentals, File Systems, Disk Scheduling, RAID and Linux Basics', covers: ['OS.1', 'OS.5'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-dbms-storage-indexing', file: 'content/cs/dbms-storage-indexing.js', title: 'Database Storage, Indexing (B/B+ Trees), Data Warehouses, OLAP, NoSQL and Big Data', covers: ['DB.7'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-dl-codes-sequential', file: 'content/cs/dl-codes-sequential.js', title: 'Binary Codes, Error Detection/Correction and Sequential Circuits (Flip-Flops, Registers, Counters)', covers: ['DL.2', 'DL.5'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-c-pointers-files', file: 'content/cs/c-pointers-files.js', title: 'Pointers, Dynamic Memory, Structures, Unions and File Handling in C', covers: ['C.5', 'C.6'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-py-basics-collections', file: 'content/cs/py-basics-collections.js', title: 'Python Fundamentals, Control Flow and Core Collections (Strings, Lists, Tuples, Sets, Dicts)', covers: ['PY.1', 'PY.2'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-py-functions-data-sql', file: 'content/cs/py-functions-data-sql.js', title: 'Python Functions, Files, Exceptions, Data Handling (NumPy, pandas, matplotlib) and SQL', covers: ['PY.3', 'PY.4', 'PY.5'], academy: 'cs', exams: ['STET', 'TRE'], est: 450, numerical: true },
  { id: 'cs-oop-cpp', file: 'content/cs/oop-cpp.js', title: 'Object-Oriented Programming Concepts and C++ Essentials', covers: ['OOP.1', 'OOP.2'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-oop-java', file: 'content/cs/oop-java.js', title: 'Java Programming: Core OOP, Exceptions, Multithreading, Collections and JDBC', covers: ['OOP.3', 'OOP.4'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-cn-transport-application', file: 'content/cs/cn-transport-application.js', title: 'Transport and Application Layers: TCP, UDP, Ports, Protocols, Sockets and Wireless', covers: ['CN.5'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-sec-basics-crypto', file: 'content/cs/sec-basics-crypto.js', title: 'Cyber Security Basics, Threats and Cryptography', covers: ['SEC.1', 'SEC.2'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-sec-network-law', file: 'content/cs/sec-network-law.js', title: 'Network Security, Cyber Law, IPR and Digital Ethics', covers: ['SEC.3', 'SEC.4'], academy: 'cs', exams: ['STET', 'TRE'], est: 390, numerical: true },
  { id: 'cs-c-basics-control', file: 'content/cs/c-basics-control.js', title: 'Programming in C: Fundamentals, Operators and Control Structures', covers: ['C.1', 'C.2'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-c-functions-arrays', file: 'content/cs/c-functions-arrays.js', title: 'Functions, Storage Classes, Preprocessor, Arrays and Strings in C', covers: ['C.3', 'C.4'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-cn-network-models', file: 'content/cs/cn-network-models.js', title: 'Network Basics, Topologies, OSI & TCP/IP Models and Network Devices', covers: ['CN.2'], academy: 'cs', exams: ['STET', 'TRE'], est: 390, numerical: true },
  { id: 'cs-cn-data-communication', file: 'content/cs/cn-data-communication.js', title: 'Data Communication and the Physical Layer: Signals, Data Rate Limits, Performance, Line Coding, PCM, Modulation, Multiplexing, Media and Switching', covers: ['CN.1'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-dbms-transactions', file: 'content/cs/dbms-transactions.js', title: 'Transactions, Concurrency Control and Recovery: ACID, Schedules, Serializability, Recoverability, Locking, Deadlocks, Timestamps, Isolation Levels and Log-Based Recovery', covers: ['DB.6'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-dbms-sql', file: 'content/cs/dbms-sql.js', title: 'SQL: DDL, DML, Constraints, SELECT, NULL, GROUP BY, Joins, Subqueries, Set Operations, Views, DCL, Transactions, Triggers and Procedures', covers: ['DB.4'], academy: 'cs', exams: ['STET', 'TRE'], est: 480, numerical: true },
  { id: 'cs-dbms-relational-model', file: 'content/cs/dbms-relational-model.js', title: 'The Relational Model: Relations, Keys, Integrity Constraints, Relational Algebra and Relational Calculus', covers: ['DB.3'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-dbms-intro-er', file: 'content/cs/dbms-intro-er.js', title: 'Introduction to DBMS and the ER Model: File System vs DBMS, Users, Three-Schema Architecture, Languages, Data Models, ER and EER Diagrams, and ER-to-Table Mapping',
    covers: ['DB.1', 'DB.2'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-ds-stacks-queues', file: 'content/cs/ds-stacks-queues.js', title: 'Stacks and Queues: Array and Linked Stacks, Expression Conversion and Evaluation, Recursion, Circular Queues, Deques and Priority Queues',
    covers: ['DS.3'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true },
  { id: 'cs-ai-search', file: 'content/cs/ai-search-knowledge.js', title: 'Artificial Intelligence: Search, Game Playing, Knowledge, Reasoning, Planning and Expert Systems', subject: 'L-EMG', after: 'EMG.1',
    academy: 'cs', exams: ['STET', 'TRE'], est: 360, numerical: true,
    topics: ['Intelligent agents and environments', 'Problem solving as search: state spaces', 'Uninformed (blind) search: BFS, DFS, IDDFS, UCS', 'Informed (heuristic) search: greedy best-first and A*', 'Local search: hill climbing and its relatives', 'Game playing: minimax and alpha-beta pruning', 'Knowledge representation: semantic networks, frames and rules', 'Logic and inference: FOL, unification, chaining and resolution', 'Reasoning under uncertainty: Bayes’ rule and Bayesian networks', 'Planning', 'Learning: decision trees, entropy and information gain', 'Expert systems', 'Exam facts, traps and revision'] },
  { id: 'cs-ecommerce', file: 'content/cs/ecommerce.js', title: 'Fundamentals of E-Commerce: Framework, Infrastructure, Security, Payments, EDI, Digital Libraries and Data Warehouses', subject: 'L-WEB', after: 'WEB.3',
    academy: 'cs', exams: ['STET', 'TRE'], est: 330, numerical: true,
    topics: ['What e-commerce is', 'The e-commerce framework: layers and pillars', 'Business models, revenue models and shop numbers', 'Network and Internet infrastructure for e-commerce', 'Threats and firewalls', 'Encryption, digital signatures, certificates, SSL/TLS and SET', 'Electronic payment systems', 'Digital payments in India and GST on online sales', 'Electronic Data Interchange (EDI)', 'Digital libraries', 'Data warehouses and OLAP', 'Data mining for e-commerce: market baskets and recommendations', 'Law, policy and m-commerce in India', 'Exam facts, traps and method summary'] },
  { id: 'cs-web-server-tools', file: 'content/cs/web-server-tools.js', title: 'Server-Side Web Development: Forms, Node.js, npm, Git, PHP with MySQL, Sessions and XML DOM', subject: 'L-WEB', after: 'WEB.3',
    academy: 'cs', exams: ['STET', 'TRE'], est: 360, numerical: true,
    topics: ['How a web application works: request and response', 'HTML forms: GET vs POST and form encoding', 'Node.js: JavaScript on the server', 'Node.js modules: require, import and the built-in modules', 'npm: packages, package.json and version ranges', 'A simple web server: the http module and Express', 'Git basics: repository, staging area and commits', 'Git branches and merging', 'Remotes and teamwork: clone, push, pull, pull requests', 'PHP basics for forms', 'PHP with MySQL: connect, query, prepared statements and paging', 'Cookies and sessions', 'XML DOM parsing', 'Exam facts, traps and method summary'] },
  { id: 'cs-multimedia', file: 'content/cs/multimedia.js', title: 'Multimedia: Text, Audio, Images, Animation, Video, Project Design and Authoring Tools', subject: 'L-EMG', after: 'EMG.3',
    academy: 'cs', exams: ['STET', 'TRE'], est: 330, numerical: true,
    topics: ['What multimedia is', 'Text and fonts', 'Images and graphics in multimedia', 'Sound: what it is and how we hear it', 'Digitising audio: sampling, bit depth and file size', 'MIDI, audio formats and audio compression', 'Animation', 'Video: standards, resolution and colour sampling', 'Video compression, codecs, containers and streaming', 'Compression methods: lossless and lossy', 'Designing a multimedia project', 'Authoring tools and multimedia software', 'Trends in multimedia', 'Exam facts, traps and method summary'] },
  { id: 'cs-toc-cfg-tm', file: 'content/cs/toc-cfg-tm.js', title: 'Grammars, Normal Forms, Pushdown Automata, Turing Machines and Undecidability', subject: 'L-TOC', after: 'TOC.2',
    academy: 'cs', exams: ['STET', 'TRE'], est: 360, numerical: true,
    topics: ['Context-free grammars: a careful recap', 'Simplifying a grammar: ε, unit and useless productions', 'Chomsky normal form (CNF)', 'The CYK membership algorithm', 'Greibach normal form (GNF) and left recursion', 'Pumping lemma and closure properties of CFLs', 'Pushdown automata in detail', 'Turing machines: definition, design and traces', 'Variants of Turing machines and the Church–Turing thesis', 'Recursive vs recursively enumerable languages', 'The halting problem', 'Reductions, Rice’s theorem and the Post correspondence problem', 'What can be decided: a summary table', 'Exam facts, traps and method summary'] },
  { id: 'cs-iot', file: 'content/cs/iot.js', title: 'Internet of Things: Architecture, Protocols, Industrial IoT and Security', subject: 'L-EMG', after: 'EMG.2',
    academy: 'cs', exams: ['STET', 'TRE'], est: 300, numerical: true,
    topics: ['What the Internet of Things is', 'IoT architecture: the layers', 'IoT middleware', 'How IoT devices communicate: models and MQTT', 'CoAP and other application protocols', 'Network and radio technologies', 'Cloud, edge (fog) and mobile computing for IoT', 'Designing a battery-powered node: duty cycling', 'Industrial IoT (IIoT) and Industry 4.0', 'IoT security and privacy', 'Exam facts, traps and revision'] },
  { id: 'cs-os-protection', file: 'content/cs/os-protection-security.js', title: 'Protection, Security and Recovery in Operating Systems', subject: 'L-OS', after: 'OS.5',
    academy: 'cs', exams: ['STET', 'TRE'], est: 300, numerical: true,
    topics: ['Protection and security: the goals', 'Hardware support: dual mode, privileged instructions and rings', 'Protection domains and domain switching', 'The access matrix', 'Implementing the matrix: ACLs, capability lists and more', 'UNIX permissions, chmod and umask', 'Access control models: DAC, MAC and RBAC', 'Security threats', 'User authentication and passwords', 'Defences and security evaluation', 'Recovery: consistency, journaling and backups', 'Exam facts, traps and revision'] },
  { id: 'cs-coa-alu-mcu', file: 'content/cs/coa-alu-microcontrollers.js', title: 'ALU Design and Microcontrollers (8051)', subject: 'L-COA', after: 'COA.5',
    academy: 'cs', exams: ['STET', 'TRE'], est: 300, numerical: true,
    topics: ['What the ALU does', 'Adders: ripple carry and carry look-ahead', 'Subtraction with the adder: the adder-subtractor and overflow', 'Designing a 4-bit ALU: arithmetic, logic and the function table', 'Status flags', 'Shifts and shift-and-add multiplication', 'Microprocessor vs microcontroller', 'The 8051 microcontroller: architecture', '8051 numericals: machine cycle, timer values and baud rate', 'Exam facts, traps and revision'] },
  { id: 'cs-dl-converters', file: 'content/cs/dl-converters-families.js', title: 'Data Converters (D/A, A/D) and Logic Families', subject: 'L-DL', after: 'DL.5',
    academy: 'cs', exams: ['STET', 'TRE'], est: 300, numerical: true,
    topics: ['Analog and digital: why we need converters', 'D/A converter: resolution, step size and output', 'DAC circuits: weighted-resistor and R-2R ladder', 'A/D conversion: sampling, quantisation, output code', 'Types of ADC and conversion time', 'What a logic family is', 'Noise margin, fan-out, delay and power', 'TTL in detail', 'ECL, CMOS and the other families', 'Comparing families, interfacing, wired logic', 'Exam facts, traps and revision'] },
  { id: 'pol-fr-plus', file: 'content/gs-plus/pol-fr-plus.js', title: 'Fundamental Rights — article explorer, judgments and Mains answer writing',
    covers: ['pol-fr'], academy: 'gs', exams: ['CCE', 'TRE'], est: 120, benchmark: true },
  { id: 'anc-mauryas-plus', file: 'content/gs-plus/anc-mauryas-plus.js', title: 'Maurya Empire — Magadha, inscriptions, administration, Bihar sites, decline debate and Mains answer writing',
    covers: ['anc-mauryas'], academy: 'gs', exams: ['CCE', 'TRE'], est: 180, benchmark: true },
  { id: 'bih-rivers', file: 'content/bihar/bihar-rivers.js', title: 'Bihar Geography: Rivers and Drainage System', subject: 'S-bihar', after: 'bih-geography',
    academy: 'bihar', exams: ['CCE', 'TRE', 'STET'], est: 240, benchmark: true,
    topics: ['Why Bihar’s rivers matter', 'The Ganga: Bihar’s central axis', 'North Bihar rivers (Himalayan system)', 'South Bihar rivers (peninsular system)', 'Drainage patterns, landforms and wetlands', 'Floods: causes, history and management', 'Barrages, canals and river-linking projects', 'Exam facts, traps and comparisons', 'Mains: analytical questions'] }
]);

// Full lesson boundaries in syllabus order. Topic indexes remain stable for saved links.
BEA.reg.data("lesson-map", {
  "cs-dbms-normalization": {
    "starts": [
      0
    ],
    "titles": [
      "Starting from zero: what a relation is and why design matters",
      "Redundancy and the three anomalies",
      "Functional dependencies (FDs)",
      "Armstrong’s axioms and derived rules",
      "Attribute closure — the master tool",
      "Keys: superkey, candidate, primary, alternate, composite; prime attributes",
      "Finding ALL candidate keys — the complete method",
      "Minimal cover (canonical cover)",
      "First Normal Form (1NF)",
      "Second Normal Form (2NF)",
      "Third Normal Form (3NF)",
      "Boyce–Codd Normal Form (BCNF)",
      "Identifying the highest normal form — exam method",
      "Decomposition: lossless join and dependency preservation",
      "Higher normal forms: 4NF and 5NF",
      "Denormalization and design trade-offs",
      "Exam strategy, frequently tested points and traps",
      "Practice numericals (with hints and complete solutions)"
    ]
  },
  "cs-os-cpu-scheduling": {
    "starts": [
      0
    ],
    "titles": [
      "Starting from zero: program, process and the PCB",
      "Process states, queues and the CPU–I/O burst cycle",
      "Threads and multithreading models",
      "Schedulers, the dispatcher, context switches and pre-emption",
      "Measuring a schedule: the formulas and the solving method",
      "First-Come, First-Served (FCFS)",
      "Shortest Job First (SJF) and Shortest Remaining Time First (SRTF)",
      "Priority scheduling, starvation and aging",
      "Round Robin (RR) and the time quantum",
      "HRRN, LJF and LRTF",
      "Multilevel queue, multilevel feedback queue and real systems",
      "Comparing the algorithms, exam traps and the final method"
    ]
  },
  "cs-cn-network-layer": {
    "starts": [
      0
    ],
    "titles": [
      "What the network layer does and why addresses are hierarchical",
      "Binary prerequisites: octets, place values and the AND operation",
      "Classful addressing and special addresses",
      "Public and private addresses",
      "Subnet masks and CIDR notation",
      "Network address, broadcast address and host range",
      "How many subnets and how many hosts: borrowing bits",
      "Fixed-length subnet masking (FLSM): listing the subnets",
      "Variable-length subnet masking (VLSM)",
      "Route aggregation (supernetting)",
      "IPv6: addresses, short forms and types",
      "NAT, ARP, RARP, ICMP and DHCP",
      "Forwarding: routing tables and longest-prefix match",
      "Routing algorithms and protocols: static, distance vector, link state, BGP",
      "Exam facts, shortcuts, traps and method summary"
    ]
  },
  "cs-dl-number-systems": {
    "starts": [
      0
    ],
    "titles": [
      "Number systems, base and positional value",
      "Any base to decimal (including fractions)",
      "Decimal to any base: repeated division and repeated multiplication",
      "Binary, octal and hex by grouping bits",
      "Binary addition and multiplication",
      "Binary subtraction (borrow) and division",
      "Complements and subtraction by addition",
      "Signed numbers: sign-magnitude, 1’s and 2’s complement",
      "2’s complement addition, overflow and sign extension",
      "Fixed point, floating point and normalisation",
      "IEEE 754 single and double precision",
      "Exam facts, shortcuts and traps"
    ]
  },
  "cs-dl-boolean-algebra": {
    "starts": [
      0
    ],
    "titles": [
      "Logic levels and the basic gates AND, OR, NOT",
      "NAND, NOR, XOR, XNOR and universal gates",
      "Laws of Boolean algebra and proof by truth table",
      "Theorems for simplification: redundant literal, consensus and De Morgan",
      "Duality, complement of a function",
      "Minterms, maxterms and canonical SOP and POS",
      "Karnaugh maps: layout and grouping rules",
      "Minimising with K-maps (3 and 4 variables)",
      "Don’t-care conditions, prime and essential prime implicants",
      "Minimal product of sums (group the 0s)",
      "The Quine–McCluskey (tabular) method",
      "NAND–NAND and NOR–NOR realisation",
      "Exam facts, shortcuts and traps"
    ]
  },
  "cs-dl-combinational": {
    "starts": [
      0
    ],
    "titles": [
      "Combinational circuits and the design procedure",
      "Half adder and full adder",
      "Half subtractor and full subtractor",
      "The ripple-carry adder and its delay",
      "Carry look-ahead adder and the adder-subtractor",
      "The BCD adder",
      "Multiplexers and implementing functions with a MUX",
      "Decoders and demultiplexers",
      "Encoders and priority encoders",
      "Magnitude comparators",
      "Code converters: Gray, BCD, Excess-3 and 2421",
      "Seven-segment decoders and parity generators",
      "Hazards, choosing a block, and exam facts"
    ]
  },
  "cs-os-synchronization-deadlock": {
    "starts": [
      0
    ],
    "titles": [
      "Cooperating processes and the race condition",
      "The critical-section problem",
      "Peterson’s solution and hardware support",
      "Semaphores",
      "Mutex locks, monitors and condition variables",
      "The bounded-buffer (producer-consumer) problem",
      "Readers-writers and dining philosophers",
      "Deadlock and the four necessary conditions",
      "Resource-allocation and wait-for graphs",
      "Deadlock prevention and the minimum-resources formula",
      "Deadlock avoidance: safe states and the Banker’s safety algorithm",
      "The resource-request algorithm and deadlock detection",
      "Recovery, the ostrich approach and choosing a method"
    ]
  },
  "cs-os-memory-management": {
    "starts": [
      0
    ],
    "titles": [
      "Addresses, binding and the memory-management unit",
      "Swapping and contiguous allocation",
      "First fit, best fit, worst fit and next fit",
      "Fragmentation and compaction",
      "Paging and address translation",
      "Sizes in a paging system",
      "The TLB and effective access time",
      "Page-table structures, protection and sharing",
      "Segmentation",
      "Virtual memory, demand paging and page faults",
      "Page replacement: FIFO, OPT and LRU",
      "Belady’s anomaly and frame allocation",
      "Thrashing and the working-set model"
    ]
  },
  "cs-cn-data-link-layer": {
    "starts": [
      0
    ],
    "titles": [
      "What the data link layer does",
      "Framing: character count, byte stuffing and bit stuffing",
      "Errors, redundancy and Hamming distance",
      "Parity: single and two-dimensional",
      "The checksum",
      "Cyclic redundancy check (CRC)",
      "Error correction with Hamming code",
      "Delays and link efficiency",
      "Stop-and-wait ARQ",
      "Sliding window: Go-Back-N and selective repeat",
      "Random access: pure and slotted ALOHA",
      "CSMA, CSMA/CD and Ethernet",
      "CSMA/CA, Wi-Fi, controlled access and channelization"
    ]
  },
  "cs-coa-memory-organization": {
    "starts": [
      0
    ],
    "titles": [
      "The memory hierarchy",
      "RAM and ROM",
      "Memory chips: address and data lines",
      "Building a larger memory from chips",
      "Memory interleaving",
      "Locality of reference and cache basics",
      "Average access time",
      "Multilevel caches",
      "Direct mapping",
      "Fully associative and set-associative mapping",
      "Replacement policies and tracing a cache",
      "Write policies and cache coherence",
      "Virtual memory, associative memory and the full picture"
    ]
  },
  "cs-coa-pipelining-parallel": {
    "starts": [
      0
    ],
    "titles": [
      "What pipelining is",
      "Timing a pipeline",
      "Unequal stages and latch delay",
      "Hazards and structural hazards",
      "Data hazards: RAW, WAR and WAW",
      "Handling data hazards: stalls, forwarding and scheduling",
      "Control hazards and branch prediction",
      "Pipeline performance with stalls",
      "Superscalar, superpipelined and VLIW processors",
      "Flynn’s classification",
      "Multiprocessors, multicore and Amdahl’s law",
      "The Intel 8085 microprocessor",
      "The Intel 8086 and the physical address"
    ]
  },
  "cs-alg-analysis": {
    "starts": [
      0
    ],
    "titles": [
      "What an algorithm is and why we analyse it",
      "Counting how many times loops run",
      "Growth of functions and their order",
      "Big-O notation: the upper bound",
      "Omega, Theta, little-o and little-omega",
      "Best, worst and average case",
      "Space complexity and amortized analysis",
      "Recurrence relations and the substitution method",
      "The recursion tree method",
      "The Master theorem",
      "Recurrences outside the Master theorem",
      "Complexity in practice: time, input size and crossover"
    ]
  },
  "cs-alg-search-sort": {
    "starts": [
      0
    ],
    "titles": [
      "Searching and linear search",
      "Binary search",
      "Interpolation, jump and exponential search",
      "Sorting: the vocabulary",
      "Bubble sort",
      "Selection sort",
      "Insertion sort",
      "Shell sort",
      "Merge sort",
      "Quick sort",
      "Heap sort",
      "The Ω(n log n) lower bound and counting sort",
      "Radix sort, bucket sort and choosing a sort"
    ]
  },
  "cs-ds-trees": {
    "starts": [
      0
    ],
    "titles": [
      "Tree terminology",
      "Binary trees and their properties",
      "Counting binary trees and storing them in memory",
      "Tree traversals",
      "Rebuilding a tree from two traversals",
      "Expression trees",
      "Binary search trees: search and insert",
      "Deleting from a binary search tree",
      "AVL trees and the four rotations",
      "AVL height bounds",
      "B-trees",
      "B+ trees and multiway search trees",
      "Heaps and priority queues",
      "Huffman coding"
    ]
  },
  "cs-ds-arrays": {
    "starts": [
      0
    ],
    "titles": [
      "What a data structure is and how data structures are classified",
      "Abstract data types and the standard operations",
      "One-dimensional arrays and address calculation",
      "Two-dimensional arrays: row-major and column-major order",
      "Multi-dimensional arrays and reverse address problems",
      "Traversal, insertion and deletion in arrays",
      "Special matrices: triangular, diagonal, tridiagonal and symmetric",
      "Sparse matrices: triplet form, transpose and linked representation",
      "Introduction to complexity for array operations",
      "Arrays in C, Java and Python"
    ]
  },
  "cs-ds-linked-lists": {
    "starts": [
      0
    ],
    "titles": [
      "Nodes, pointers and dynamic memory",
      "Creating, traversing, counting and searching a singly linked list",
      "Insertion: at the beginning, the end, a position and in sorted order",
      "Deletion: first, last, a position or a value",
      "Reversing a linked list",
      "Pointer tricks: middle node, k-th from the end and loop detection",
      "Doubly linked lists",
      "Circular linked lists and the Josephus problem",
      "Header nodes, and stacks and queues built from lists",
      "Applications: polynomials, sparse matrices and graphs",
      "Arrays versus linked lists, and lists in C, Java and Python"
    ]
  },
  "cs-lang-hindi-english": {
    "starts": [
      0
    ],
    "titles": [
      "Hindi Sandhi (संधि): Swar, Vyanjan and Visarga Sandhi",
      "Hindi Samas (समास): Six Types, Vigrah and Karmadharaya vs Bahuvrihi",
      "Hindi Vocabulary: Paryayvachi, Vilom, One-Word Substitutions & Tadbhav-Tatsam",
      "Hindi Muhavare, Lokoktiyan, Upsarg–Pratyay, Karak, Ling–Vachan & Shuddh-Ashuddh",
      "English Parts of Speech, Articles (a / an / the) & Determiners",
      "English Tenses (All 12 Forms) & Subject–Verb Agreement (SVA)",
      "Active–Passive Voice & Direct–Indirect Narration",
      "Prepositions, Phrasal Verbs & Systematic Error Spotting",
      "English Vocabulary (Synonyms, Antonyms, OWS, Idioms) & Reading Comprehension",
      "BPSC TRE Qualifying Language Paper Strategy (30% Threshold, Time Plan & Traps)"
    ]
  },
  "cs-qa-maths-aptitude": {
    "starts": [
      0,
      4
    ],
    "titles": [
      "Simplification, BODMAS and Number System Basics",
      "Highest Common Factor (HCF) and Least Common Multiple (LCM)",
      "Percentages: Conversions, Successive Change, Population and Exams",
      "Ratio, Proportion, Partnership and Averages",
      "Profit, Loss and Discount",
      "Simple Interest (SI) and Compound Interest (CI)",
      "Time and Work, Chain Rule, and Pipes and Cisterns",
      "Time, Speed and Distance: Average Speed, Trains, and Boats & Streams",
      "Number Series and Data Interpretation (Tables, Bar Charts, Pie Charts)",
      "Exam Facts, Quantitative Aptitude Shortcuts, Traps and Revision Strategy"
    ]
  },
  "cs-re-reasoning-aptitude": {
    "starts": [
      0,
      5
    ],
    "titles": [
      "Coding–Decoding: EJOTY, opposite pairs, letter-shift, number and substitution coding",
      "Blood Relations: family-tree notation, pointing problems and coded relations",
      "Direction Sense & Shadow Problems: 8-direction compass, turns and Pythagoras",
      "Order & Ranking, Alphabet/Number Series, Analogy and Odd One Out",
      "Syllogism & Statement–Conclusion: Venn diagrams, Either–Or and assumptions",
      "Mirror Images & Water Images: symmetric letters, words and clock shortcuts",
      "Figure Series & Counting Figures: rotation rules and exact grid formulas",
      "Seating Arrangement & Analytical Puzzles: linear, circular and floor puzzles",
      "Calendar & Clock: leap years, odd days, day of week and clock angles",
      "Exam facts, high-frequency reasoning traps and revision strategy"
    ]
  },
  "cs-gs-stet-tre-core": {
    "starts": [
      0,
      3
    ],
    "titles": [
      "Bihar History: Ancient Magadha, Nalanda & Vikramshila, Sher Shah Suri, 1857 and the Freedom Struggle",
      "Bihar Geography & Administration: 38 Districts, 9 Divisions, Rivers, Soils, Minerals and Wildlife",
      "Bihar Economy, Demographics (Census 2011) and Flagship Welfare Schemes",
      "Indian Polity: Constitution, Preamble, Rights, DPSP, Duties, Parliament, Judiciary & Panchayati Raj",
      "Indian History & the National Movement: Indus Valley to Independence (1947)",
      "Indian & World Geography Basics: Physiography, Rivers, Monsoon, Soils, Crops, IST and Atmosphere",
      "Indian Economy Basics: GDP/GNP, Sectors, RBI Monetary Policy, Union Budget, GST, NITI Aayog & Unemployment",
      "General Science — Physics & Chemistry (School Level): Motion, Optics, Electricity, Acids, Alloys & Salts",
      "General Science — Biology & Environment/Ecology: Cells, Human Body, Vitamins, Ecosystems & Environmental Acts",
      "Current Affairs Strategy & High-Yield STET/TRE Revision: 12-Month Tracker, GS Traps & Exam-Hall Playbook"
    ]
  },
  "cs-fun-software-problem-solving": {
    "starts": [
      0,
      3,
      7
    ],
    "titles": [
      "Software taxonomy: System software, Application software, Utilities and Middleware",
      "Language Translators, Linker, Loader and 5 Generations of Programming Languages",
      "Software Licensing and Distribution Models (FOSS, Proprietary, Freeware, Shareware, GPL, MIT, Apache)",
      "Word Processing and Presentation Tools: Formatting, Mail Merge, Macros and Shortcuts",
      "Spreadsheets (Excel / Calc) Mastery: Cell References, Formulas, Functions, Charts and Pivot Tables",
      "IT in Governance and Daily Life in India: E-Governance Models and Digital India Platforms",
      "Master Computer Abbreviations and Full Forms (Exam Quick-Reference Compendium)",
      "Computational Thinking and Problem Solving (NCERT Class 11 Foundation)",
      "Algorithms, Flowcharts, Pseudocode, Dry-Run Trace Tables and Algorithm Efficiency",
      "Types of Programming Errors, Debugging Techniques and High-Yield Exam Strategy"
    ]
  },
  "cs-toc-compiler": {
    "starts": [
      0,
      4,
      6
    ],
    "titles": [
      "Alphabets, strings, languages and the Chomsky hierarchy",
      "Deterministic Finite Automata (DFA): formal model, tables and state-count design",
      "NFA, ε-NFA, subset construction and DFA minimisation",
      "Regular expressions, Arden’s theorem, closure properties and the Pumping Lemma",
      "Context-Free Grammars (CFG), derivations, parse trees and ambiguity",
      "Pushdown Automata (PDA), Turing Machines and decidability",
      "Compiler architecture and the six phases of a compiler",
      "Lexical analysis: tokens, lexemes, patterns and Lex/Flex",
      "Syntax analysis (parsing): LL(1), FIRST/FOLLOW and the LR parser hierarchy",
      "Intermediate code generation (AST, TAC) and code optimization",
      "Exam facts, TOC & Compiler Design traps and revision strategy"
    ]
  },
  "cs-dm-discrete-math": {
    "starts": [
      0,
      3,
      8
    ],
    "titles": [
      "Sets, Venn Diagrams, Power Set & Inclusion–Exclusion",
      "Relations & Their Properties",
      "Functions & Pigeonhole Principle",
      "Propositional Logic & Truth Tables",
      "Logical Equivalence, Normal Forms & Rules of Inference",
      "Predicates & Quantifiers",
      "Counting: Permutations & Combinations",
      "Recurrence Relations",
      "Graph Theory Fundamentals",
      "Euler & Hamiltonian Paths/Cycles, Planar Graphs & Trees",
      "Exam Facts, Discrete Math Traps & Revision Strategy"
    ]
  },
  "cs-emg-emerging-graphics": {
    "starts": [
      0,
      3,
      6
    ],
    "titles": [
      "Artificial Intelligence overview: Narrow vs General vs Super AI, Turing Test and applications",
      "Machine Learning paradigms: Supervised, Unsupervised and Reinforcement Learning",
      "Deep Learning, NLP, Computer Vision and Generative AI (LLMs)",
      "Cloud Computing: NIST characteristics, IaaS/PaaS/SaaS, deployment models and Virtualization",
      "Big Data (5 Vs), Data Science lifecycle, IoT and Edge/Fog Computing",
      "Blockchain, Cryptocurrency and CBDC (Digital Rupee / e₹)",
      "Computer Graphics basics: Raster vs Vector, Resolution, Frame Buffer and Colour Models",
      "Line-Drawing Algorithms: DDA vs Bresenham’s Line Algorithm (with pixel traces)",
      "2D Geometric Transformations (3×3 Homogeneous Matrices) and Multimedia Formats",
      "Exam facts, Emerging Tech & Graphics traps and revision strategy"
    ]
  },
  "cs-ped-teaching-aptitude": {
    "starts": [
      0,
      4,
      7
    ],
    "titles": [
      "Growth vs development, principles of development and adolescence (Class 11–12 learners)",
      "Behaviourist learning theories: Pavlov, Skinner and Thorndike",
      "Cognitivist and constructivist theories: Piaget, Vygotsky and Bruner",
      "Intelligence (Gardner), motivation (Maslow) and individual differences",
      "Teaching methods and maxims of teaching (teacher-centred vs learner-centred)",
      "Lesson planning (Herbart's 5 steps) and Bloom's Taxonomy (Original & Revised)",
      "Teaching-learning material (TLM), ICT in education (SWAYAM, DIKSHA) and teaching Computer Science",
      "Classroom management, communication barriers and evolving teacher roles",
      "Evaluation, assessment (Formative, Summative, Diagnostic), CCE, rubrics and test qualities",
      "Inclusive education, CWSN, RPwD Act 2016, RTE Act 2009 and NEP 2020",
      "Exam facts, Bihar STET pedagogy traps and 3-pass revision strategy"
    ]
  },
  "cs-coa-cpu-io": {
    "starts": [
      0,
      5,
      8
    ],
    "titles": [
      "Von Neumann vs Harvard Architecture",
      "CPU Registers and the Status/Flag Register",
      "The Instruction Cycle and Micro-Operations",
      "Control Unit Design — Hardwired vs Microprogrammed",
      "RISC vs CISC Architectures",
      "Instruction Formats and Expanding Opcodes",
      "Addressing Modes and Effective Address (EA) Calculations",
      "Instruction Types and Stack Organization",
      "I/O Transfer Modes — Programmed I/O, Interrupt-Driven I/O and DMA",
      "Interrupts, I/O Processors, System Bus and Bus Arbitration",
      "Exam Facts, Classic COA Traps and Revision Strategy"
    ]
  },
  "cs-web-fundamentals": {
    "starts": [
      0,
      2,
      6
    ],
    "titles": [
      "History of the Internet & WWW, Browsers vs Servers, URL Anatomy, ISP and DNS",
      "Everyday Internet Services: Email, Search Engines, E-Commerce, Social Media & Browser Storage",
      "HTML Document Structure & Core Tags: Text, Links, Images, Lists and Tables",
      "HTML Forms (GET vs POST) and HTML5 Semantic, Media, Canvas & SVG Tags",
      "CSS Fundamentals, Integration Methods, Selectors, Combinators & Specificity Math",
      "CSS Box Model, Positioning, Flexbox and Responsive Design (Media Queries)",
      "JavaScript Basics: var/let/const, Data Types, == vs ===, Functions, Arrays & Objects",
      "DOM Manipulation, Events, Event Propagation (Bubbling vs Capturing) & Form Validation",
      "Client-Side vs Server-Side Scripting (PHP, ASP.NET, JSP, Node.js)",
      "XML, DTD, JSON, AJAX and Web Services (REST vs SOAP & HTTP Status Codes)",
      "Exam Facts, High-Frequency Web Traps and Revision Strategy"
    ]
  },
  "cs-se-process-design": {
    "starts": [
      0,
      3,
      6
    ],
    "titles": [
      "Software Characteristics, the Software Crisis and the Six SDLC Phases",
      "Classical Process Models: Waterfall, Prototyping, Iterative, Spiral, RAD and V-Model",
      "Agile Methodology, Scrum and Extreme Programming (XP)",
      "Feasibility Study, Requirements Engineering and IEEE 830 SRS",
      "Structured Analysis Tools: DFDs, Data Dictionary, Decision Tables and Decision Trees",
      "Unified Modeling Language (UML) Diagrams",
      "Modularity, Information Hiding and Coupling (All 6 Levels)",
      "Cohesion: Measuring Intra-Module Strength (All 7 Levels)",
      "Function-Oriented Design (Structure Charts) vs Object-Oriented Design (SOLID)",
      "Exam Facts, Classic SE Traps and Revision Strategy"
    ]
  },
  "cs-se-testing-management": {
    "starts": [
      0,
      5
    ],
    "titles": [
      "Verification vs Validation & Levels of Software Testing (Unit, Integration, System, Acceptance)",
      "White-Box (Structural) Testing & McCabe’s Cyclomatic Complexity",
      "Black-Box (Functional) Testing: Equivalence Partitioning, BVA, Decision Tables & Cause-Effect Graphing",
      "Special Testing Types: Alpha vs Beta, Regression, Smoke vs Sanity & Non-Functional Testing",
      "Software Maintenance, Reliability Metrics (MTBF, Availability) & Configuration Management (SCM)",
      "Software Size Estimation: LOC vs Function Points (FP)",
      "Cost & Effort Estimation: Boehm’s COCOMO Model & COCOMO II",
      "Project Scheduling: WBS, Gantt Chart, PERT & CPM (Critical Path Method)",
      "Risk Management & Software Quality Standards (ISO 9001 vs SEI CMM / CMMI)",
      "Exam Facts, High-Frequency SE.4 & SE.5 Traps and Revision Strategy"
    ]
  },
  "cs-fun-hardware-memory": {
    "starts": [
      0,
      3,
      6
    ],
    "titles": [
      "Definition, Characteristics, Limitations & Data Processing Cycle (IPO)",
      "Five Generations of Computers: Vacuum Tubes to ULSI & AI",
      "Classification of Computers & Von Neumann Block Diagram",
      "Input Devices: Keyboard, Pointing, OMR, OCR, MICR, Barcode & Biometrics",
      "Output Devices: Monitors, Printers (Impact vs Non-Impact), Plotters & Audio",
      "Ports, Connectors & System Bus Architecture (with 2^k Memory Numericals)",
      "Units of Storage & Binary (IEC) vs Decimal (SI) Prefixes",
      "Primary Memory (SRAM, DRAM, ROM Types) & the Memory Hierarchy Pyramid",
      "Secondary Storage (HDD Geometry & Math, SSD, Optical, Flash) & Cloud Storage",
      "Exam Facts, Computer Fundamentals Traps & Revision Strategy"
    ]
  },
  "cs-ds-graphs-hashing": {
    "starts": [
      0,
      5
    ],
    "titles": [
      "Graph terminology, degrees, handshaking lemma and special graph classes",
      "Graph representations: Adjacency Matrix, Adjacency List and Incidence Matrix",
      "Breadth-First Search (BFS): queue traversal, shortest paths and bipartiteness",
      "Depth-First Search (DFS): recursion/stack, timestamps, edge types and cycle detection",
      "Spanning trees, Cayley’s formula and Topological Sorting on DAGs",
      "Hashing fundamentals: Direct-Address Tables vs Hash Tables and Hash Functions",
      "Load factor, Pigeonhole Principle, collisions and Separate Chaining",
      "Open Addressing (Closed Hashing): Linear Probing, Quadratic Probing and Double Hashing",
      "Deletion in Open Addressing (Tombstones), Rehashing and Hashing Applications",
      "Exam facts, graph/hashing traps and revision strategy"
    ]
  },
  "cs-alg-design-graphs": {
    "starts": [
      0,
      5
    ],
    "titles": [
      "Divide and Conquer: template, sorting, Min-Max, Karatsuba and Strassen",
      "Greedy Method: Activity Selection, Fractional Knapsack, Job Sequencing and Huffman Coding",
      "Dynamic Programming fundamentals: Memoisation vs Tabulation and 0/1 Knapsack",
      "Classic DP problems: Longest Common Subsequence (LCS) and Matrix Chain Multiplication (MCM)",
      "Backtracking and Branch & Bound: N-Queens, Sum of Subsets, Graph Colouring and TSP",
      "Minimum Spanning Tree (MST): Cut Property, Kruskal’s and Prim’s Algorithms",
      "Single-Source Shortest Paths: Dijkstra’s Algorithm vs Bellman-Ford",
      "All-Pairs Shortest Paths: Floyd-Warshall Algorithm",
      "Complexity Classes: P, NP, NP-Hard, NP-Complete, Cook–Levin Theorem and Reductions",
      "Master Paradigm & Graph-Algorithm Comparison, Exam Traps and Revision Strategy"
    ]
  },
  "cs-os-intro-storage": {
    "starts": [
      0,
      3
    ],
    "titles": [
      "What an OS is, functions, services, Kernel vs Shell, and System Calls",
      "Types of Operating Systems: Batch, Spooling, Multiprogramming, Time-sharing, RTOS and more",
      "OS Structures (Monolithic, Microkernel, Layered, Hybrid) and the Booting Sequence",
      "File Concepts, Access Methods and Directory Structures (Hard vs Symbolic Links)",
      "File Allocation Methods: Contiguous, Linked (FAT), Indexed and Unix Inodes",
      "Free-Space Management: Bit Vector (Bitmap), Linked Free List, Grouping and Counting",
      "Magnetic Disk Structure, Access Time and Disk Scheduling Algorithms",
      "RAID Levels (0, 1, 2, 3, 4, 5, 6 and 10): Striping, Mirroring, Parity and Capacity",
      "Linux & Windows Basics, Directory Hierarchy, Permissions and Essential Commands",
      "Exam facts, OS intro & storage traps and interactive disk scheduling lab"
    ]
  },
  "cs-dbms-storage-indexing": {
    "starts": [
      0
    ],
    "titles": [
      "Physical storage and file organisation: blocks, blocking factor, spanned vs unspanned, heap, sequential and hash files",
      "Single-level ordered indexes: Primary, Clustering and Secondary (Dense vs Sparse)",
      "Multilevel indexing and B-Trees: fanout, node structure, order p calculation and balanced height",
      "B+ Trees in DBMS indexing: higher fanout, linked leaves, internal vs leaf order and B-Tree vs B+ Tree",
      "Hashing in DBMS: static hashing (overflow chains) vs dynamic hashing (Extendible & Linear)",
      "Distributed Databases (DDBMS): architecture, fragmentation, replication, transparency and the CAP theorem",
      "Data Warehousing and OLAP vs OLTP: properties, ETL, Star vs Snowflake schema and OLAP operations",
      "Data Mining basics: KDD process, Classification, Clustering, Association Rules (Apriori) and Anomaly Detection",
      "NoSQL Databases and Big Data: BASE vs ACID, 4 NoSQL models, 5 Vs and Hadoop HDFS & MapReduce",
      "Exam facts, DBMS indexing and NoSQL traps, and revision strategy"
    ]
  },
  "cs-dl-codes-sequential": {
    "starts": [
      0,
      3
    ],
    "titles": [
      "Weighted and non-weighted binary codes: BCD (8421), Excess-3 and Gray code",
      "Alphanumeric and character codes: ASCII, Extended ASCII, EBCDIC, ISCII and Unicode",
      "Error detection and correction codes: parity, Hamming distance and Hamming(7,4)",
      "Combinational vs sequential circuits, latches vs flip-flops and SR latch/flip-flop",
      "JK, D and T flip-flops: truth tables, characteristic equations, excitation tables and Preset/Clear",
      "Race-around condition and the Master-Slave JK flip-flop",
      "Registers, shift registers (SISO, SIPO, PISO, PIPO, universal) and Ring/Johnson counters",
      "Asynchronous (ripple) counters: up/down counting, propagation delay and decoding glitches",
      "Synchronous counters, Mod-N counters, frequency division, cascading and decade (BCD) counters",
      "Exam facts, codes & sequential circuit traps and revision strategy"
    ]
  },
  "cs-c-pointers-files": {
    "starts": [
      0,
      4
    ],
    "titles": [
      "Pointer Fundamentals and Pointer Arithmetic",
      "Pointers, 1D/2D Arrays and Pointer-to-Pointer",
      "Special Pointers: NULL, void *, const, Function, Wild and Dangling",
      "Dynamic Memory Allocation (<stdlib.h>)",
      "Structures (struct), Memory Alignment and Struct Pointers",
      "Unions vs Structures, enum, typedef and Bit Fields",
      "Text and Binary File Handling (<stdio.h>)",
      "Binary I/O (fread/fwrite) and Random File Access (fseek/ftell/rewind)",
      "Command-Line Arguments (argc and argv)",
      "Exam Facts, Classic C Traps and Revision Strategy"
    ]
  },
  "cs-py-basics-collections": {
    "starts": [
      0,
      4
    ],
    "titles": [
      "Features of Python, execution modes and Python tokens",
      "Data types, mutable vs immutable objects, id(), type() and type conversion",
      "Operators, expressions, precedence, input() and print()",
      "Flow of control: if/elif/else, for/range(), while, break/continue/pass and for...else",
      "Strings in Python: immutability, indexing, slicing and essential string methods",
      "Lists: mutability, shallow vs deep copy, list methods and list comprehensions",
      "Tuples: immutability, single-element trap, packing/unpacking and hashability",
      "Sets: uniqueness, hashable elements, set() vs {} and set algebra",
      "Dictionaries: key-value pairs, safe lookup, methods, iteration and nested dicts",
      "Exam facts, NCERT output-prediction traps and revision strategy"
    ]
  },
  "cs-py-functions-data-sql": {
    "starts": [
      0,
      5,
      9
    ],
    "titles": [
      "Functions in Python: definitions, arguments, return values, lambda, and LEGB scope",
      "Standard library modules: import styles, math, random, and statistics",
      "Exception handling: syntax vs runtime errors, built-in exceptions, try-except-else-finally, raise and assert",
      "Text file handling: open modes, context manager (with), read/write methods, seek() and tell()",
      "Binary files (pickle) and CSV files (csv): serialization, EOFError loop, reader and writer",
      "NumPy arrays basics: ndarray attributes, creation helpers, vectorization, broadcasting and slicing",
      "pandas Series: creation, custom index, label vs positional indexing, loc vs iloc, and NaN alignment",
      "pandas DataFrame: creation, loc vs iloc, adding/dropping rows & columns, boolean filtering, head/tail/info/describe",
      "pandas CSV I/O, descriptive statistics, groupby, missing values & matplotlib plotting",
      "Python data structures (Stack & Queue with lists) and Python–MySQL connectivity (mysql.connector)",
      "Exam facts, NCERT output-prediction traps and revision strategy"
    ]
  },
  "cs-oop-cpp": {
    "starts": [
      0,
      2
    ],
    "titles": [
      "Procedural vs Object-Oriented Programming: paradigms, classes, objects and binding",
      "The Four Pillars of OOP: Encapsulation, Abstraction, Inheritance and Polymorphism",
      "C++ Classes, Access Specifiers, this Pointer and static Members",
      "Constructors & Destructors: types, shallow vs deep copy, initializer lists and call order",
      "friend Functions & Classes, inline Functions, Default Arguments and Function Overloading",
      "Operator Overloading: syntax, member vs friend, non-overloadable operators and examples",
      "Inheritance in C++: 5 types, visibility modes, Diamond Problem and virtual base classes",
      "Run-time Polymorphism: virtual functions, vtable/vptr, abstract classes and virtual destructors",
      "Templates, Exception Handling and Standard Template Library (STL) Overview",
      "Exam Facts, C++ Output-Prediction Traps and Revision Strategy"
    ]
  },
  "cs-oop-java": {
    "starts": [
      0,
      5
    ],
    "titles": [
      "Java platform architecture: WORA, JDK vs JRE vs JVM, bytecode pipeline and Java vs C++",
      "Data types, operators, control flow, arrays and String vs StringBuilder vs StringBuffer",
      "Classes, objects, constructors, this, super, static and packages / access modifiers",
      "Inheritance, method overriding, final keyword, dynamic method dispatch and Object class",
      "Abstract classes vs Interfaces: Java 8+ default/static methods and multiple inheritance",
      "Exception handling in Java: Throwable hierarchy, Checked vs Unchecked, try-catch-finally and try-with-resources",
      "Multithreading: Thread vs Runnable, start() vs run(), Thread lifecycle, synchronized and deadlock",
      "Java Collections Framework: List, Set, Map hierarchies, time complexities, generics and Iterator",
      "JDBC basics, Automatic Garbage Collection and Legacy Applet lifecycle",
      "High-yield exam facts, Java traps and revision strategy"
    ]
  },
  "cs-cn-transport-application": {
    "starts": [
      0
    ],
    "titles": [
      "Transport Layer Role, Process-to-Process Delivery, 16-Bit Ports and Multiplexing",
      "UDP (User Datagram Protocol): 8-Byte Header, Checksum and Real-Time Use Cases",
      "TCP (Transmission Control Protocol): 20-Byte Header, Flags and Byte-Stream Reliability",
      "TCP Connection Management: 3-Way Handshake, 4-Way Teardown and TIME_WAIT",
      "TCP Flow Control (Sliding Window) and Congestion Control (Slow Start, AIMD, Fast Recovery)",
      "Application Layer Models (Client-Server vs P2P) and Socket Programming Basics",
      "Web and File Transfer Protocols: HTTP, HTTPS and FTP",
      "Email Protocols (SMTP, POP3, IMAP, MIME) and DNS (Hierarchy, Resolution and Records)",
      "Remote Access, Network Management (Telnet, SSH, SNMP, DHCP) and Master Port Table",
      "Wireless Networks (Bluetooth, Wi-Fi), Cellular Evolution (1G to 5G) and VPN",
      "Exam Facts, Common Traps and Rapid Revision Strategy (CN.5)"
    ]
  },
  "cs-sec-basics-crypto": {
    "starts": [
      0,
      4
    ],
    "titles": [
      "The CIA Triad, AAA Framework and Non-Repudiation",
      "Malware Taxonomy, Behaviour and Defences",
      "Active vs Passive Attacks and Network Threats",
      "Web and Application Attacks: SQLi, XSS, CSRF and Session Hijacking",
      "Cryptography Fundamentals and Classical Ciphers",
      "Symmetric-Key Cryptography: Stream vs Block, Feistel, DES, 3DES and AES",
      "Asymmetric-Key Cryptography: Diffie–Hellman and RSA",
      "Cryptographic Hash Functions, HMAC and Password Salting",
      "Digital Signatures, X.509 Digital Certificates and PKI",
      "Transport Security: SSL, TLS Handshake, HTTPS and Hybrid Encryption",
      "Exam Facts, Common Traps and Revision Strategy"
    ]
  },
  "cs-sec-network-law": {
    "starts": [
      0,
      4
    ],
    "titles": [
      "Firewalls and DMZ architecture: packet-filtering, stateful, proxy, circuit-level and NGFW",
      "Intrusion Detection Systems (IDS) vs Intrusion Prevention Systems (IPS)",
      "VPN (Virtual Private Network) and Proxy servers",
      "Authentication, MFA, CAPTCHA, password hygiene and Zero Trust",
      "IT Act 2000 & IT (Amendment) Act 2008 (India): legal framework and key sections",
      "Cyber crime categories and reporting mechanisms in India",
      "Intellectual Property Rights (IPR), Plagiarism, Fair Use and Software Licences",
      "Digital footprint, cookies, netiquette and online safety",
      "E-waste management and health concerns of technology",
      "Data Privacy, India’s DPDP Act 2023, exam traps and revision strategy"
    ]
  },
  "cs-c-basics-control": {
    "starts": [
      0,
      6
    ],
    "titles": [
      "History, features, program structure and the 4 stages of C compilation",
      "C tokens: keywords (32 in ANSI C89), identifiers, constants, escape sequences and punctuators",
      "Data types, modifiers, signed/unsigned ranges, sizeof, overflow and type conversion",
      "Operators in C: arithmetic, relational, logical (short-circuit), bitwise, assignment, ternary and comma",
      "Operator precedence, associativity, ++/-- and sequence-point undefined behaviour",
      "Formatted and unformatted I/O: printf, scanf, format specifiers, return values, getchar and putchar",
      "Branching statements: if, if-else, nested if, else-if ladder, dangling-else and switch-case",
      "Loops in C: for, while (entry-controlled) vs do-while (exit-controlled), infinite loops and nested loops",
      "Jump statements (break, continue, goto, return) and systematic dry-run output-prediction tracing",
      "Exam facts, classic C pitfalls and STET / BPSC TRE revision strategy"
    ]
  },
  "cs-c-functions-arrays": {
    "starts": [
      0,
      5
    ],
    "titles": [
      "Functions in C: prototypes, definitions, calls, parameters and return types",
      "Parameter passing: call by value, call by reference via pointers, and array decay",
      "Recursion and the call stack: activation records, traces, GCD and Tower of Hanoi",
      "Storage classes in C (auto, register, static, extern): scope, lifetime, linkage and output traces",
      "C preprocessor directives and macros: #include, #define, conditional compilation and pitfalls",
      "1-D arrays in C: declaration, partial initialization, contiguous memory and address calculation",
      "2-D arrays and multidimensional storage: row-major vs column-major order numericals",
      "Strings in C: null-terminated char arrays, literals vs arrays, sizeof vs strlen and safe input",
      "Standard <string.h> functions and classic C array/string programs",
      "Exam facts, common traps and high-yield revision strategy for C.3 and C.4"
    ]
  },
  "cs-cn-network-models": {
    "starts": [
      0
    ],
    "titles": [
      "Computer networks: goals, criteria and classification by scale (PAN, LAN, CAN, MAN, WAN)",
      "Network topologies: physical vs logical, types, and link/port calculations",
      "Layered architecture, protocols, encapsulation and PDU overhead",
      "The OSI Reference Model — Lower Layers (1 Physical, 2 Data Link, 3 Network)",
      "The OSI Reference Model — Upper Layers (4 Transport, 5 Session, 6 Presentation, 7 Application)",
      "The TCP/IP Protocol Suite and OSI vs TCP/IP comparison",
      "Addressing across layers and hop-by-hop vs end-to-end delivery",
      "Physical & Data Link layer devices: NIC, Repeater, Hub, Bridge, Switch and Modem",
      "Network & Upper-layer devices: Router, L3 Switch, Gateway, Access Point and Firewall",
      "Collision domains, broadcast domains and VLANs",
      "Exam facts, common traps and interactive practice lab"
    ]
  },
  "cs-cn-data-communication": {
    "starts": [
      0
    ],
    "titles": [
      "Data communication: components, data flow, protocols and standards",
      "Signals: analog and digital, periodic signals, phase, wavelength and bandwidth",
      "Digital signals: bit rate, bit length, baud rate and signal levels",
      "Transmission impairments, decibels and the signal-to-noise ratio",
      "Data rate limits: the Nyquist and Shannon formulas",
      "Performance: bandwidth, throughput, latency, bandwidth-delay product and jitter",
      "Line coding: turning bits into a digital signal",
      "Block coding and scrambling",
      "Analog to digital: PCM, the sampling theorem, quantisation and delta modulation",
      "Digital to analog: ASK, FSK, PSK and QAM",
      "Analog modulation and multiplexing: AM, FM, PM, FDM, TDM, WDM and spread spectrum",
      "Transmission media and switching"
    ]
  },
  "cs-dbms-transactions": {
    "starts": [
      0
    ],
    "titles": [
      "The transaction and the ACID properties",
      "Transaction states, commit and abort",
      "What goes wrong without control: the concurrency problems",
      "Schedules: serial, concurrent and how many there are",
      "Conflict serializability and the precedence graph",
      "View serializability and blind writes",
      "Recoverability: recoverable, cascadeless and strict schedules",
      "Lock-based concurrency control and two-phase locking",
      "Deadlocks: detection, prevention and starvation",
      "Timestamp ordering, Thomas’ write rule, validation and multiversion",
      "SQL isolation levels",
      "Recovery: failures, the log, deferred and immediate update, checkpoints, shadow paging"
    ]
  },
  "cs-dbms-sql": {
    "starts": [
      0
    ],
    "titles": [
      "What SQL is: sub-languages, data types and the running database",
      "DDL: CREATE, ALTER, DROP, TRUNCATE and constraints",
      "DML: INSERT, UPDATE and DELETE, and referential actions",
      "SELECT: columns, expressions, aliases, DISTINCT, ORDER BY and LIMIT",
      "WHERE: comparisons, BETWEEN, IN, LIKE, NULL and three-valued logic",
      "Aggregate functions, GROUP BY, HAVING and the order of evaluation",
      "Joins in SQL: inner, outer, natural, cross and self joins",
      "Subqueries: single-row, IN, ANY/ALL, EXISTS and correlated",
      "Set operations, views and indexes",
      "DCL and TCL: GRANT, REVOKE, COMMIT, ROLLBACK and SAVEPOINT",
      "Stored procedures, functions, triggers and cursors",
      "SQL and relational algebra, and a method for writing any query"
    ]
  },
  "cs-dbms-relational-model": {
    "starts": [
      0
    ],
    "titles": [
      "Relations, tuples, attributes and domains",
      "Keys: super, candidate, primary, alternate, composite and foreign",
      "Integrity constraints: domain, key, entity and referential",
      "Relational algebra I: selection (σ) and projection (π)",
      "Relational algebra II: union, intersection and difference",
      "Relational algebra III: Cartesian product and rename",
      "Joins: theta, equi, natural and outer joins",
      "Division: answering “for all” questions",
      "Writing queries in relational algebra, and query trees",
      "Relational calculus: tuple (TRC) and domain (DRC)",
      "Extended operators, NULLs and result-size bounds"
    ]
  },
  "cs-dbms-intro-er": {
    "starts": [
      0,
      5
    ],
    "titles": [
      "Data, databases and the DBMS; why files were not enough",
      "People around a database: users, designers and the DBA",
      "Data abstraction, the three-schema architecture and data independence",
      "Database languages: DDL, DML, DQL, DCL and TCL",
      "Inside a DBMS: components and 1-, 2- and 3-tier architecture",
      "Data models: hierarchical, network, relational, object-based and ER",
      "The ER model: entities, entity sets and attributes",
      "Relationships: degree, roles, cardinality and participation",
      "Weak entities and identifying relationships",
      "Extended ER: specialisation, generalisation, inheritance and aggregation",
      "From ER diagram to tables, and the minimum number of tables"
    ]
  },
  "cs-ds-stacks-queues": {
    "starts": [
      0
    ],
    "titles": [
      "The stack: last in, first out",
      "Array implementation: top, overflow and two stacks in one array",
      "Linked implementation of a stack",
      "Infix, prefix and postfix notation",
      "Infix to postfix with a stack",
      "Infix to prefix, and converting back",
      "Evaluating postfix and prefix expressions",
      "More stack applications: brackets, recursion, Tower of Hanoi, output orders",
      "The queue and the linear array queue",
      "Circular queue",
      "Deques, priority queues and a queue from two stacks"
    ]
  },
  "cs-ai-search": {
    "starts": [
      0
    ],
    "titles": [
      "Intelligent agents and environments",
      "Problem solving as search: state spaces",
      "Uninformed (blind) search: BFS, DFS, IDDFS, UCS",
      "Informed (heuristic) search: greedy best-first and A*",
      "Local search: hill climbing and its relatives",
      "Game playing: minimax and alpha-beta pruning",
      "Knowledge representation: semantic networks, frames and rules",
      "Logic and inference: FOL, unification, chaining and resolution",
      "Reasoning under uncertainty: Bayes’ rule and Bayesian networks",
      "Planning",
      "Learning: decision trees, entropy and information gain",
      "Expert systems",
      "Exam facts, traps and revision"
    ]
  },
  "cs-ecommerce": {
    "starts": [
      0
    ],
    "titles": [
      "What e-commerce is",
      "The e-commerce framework: layers and pillars",
      "Business models, revenue models and shop numbers",
      "Network and Internet infrastructure for e-commerce",
      "Threats and firewalls",
      "Encryption, digital signatures, certificates, SSL/TLS and SET",
      "Electronic payment systems",
      "Digital payments in India and GST on online sales",
      "Electronic Data Interchange (EDI)",
      "Digital libraries",
      "Data warehouses and OLAP",
      "Data mining for e-commerce: market baskets and recommendations",
      "Law, policy and m-commerce in India",
      "Exam facts, traps and method summary"
    ]
  },
  "cs-web-server-tools": {
    "starts": [
      0
    ],
    "titles": [
      "How a web application works: request and response",
      "HTML forms: GET vs POST and form encoding",
      "Node.js: JavaScript on the server",
      "Node.js modules: require, import and the built-in modules",
      "npm: packages, package.json and version ranges",
      "A simple web server: the http module and Express",
      "Git basics: repository, staging area and commits",
      "Git branches and merging",
      "Remotes and teamwork: clone, push, pull, pull requests",
      "PHP basics for forms",
      "PHP with MySQL: connect, query, prepared statements and paging",
      "Cookies and sessions",
      "XML DOM parsing",
      "Exam facts, traps and method summary"
    ]
  },
  "cs-multimedia": {
    "starts": [
      0
    ],
    "titles": [
      "What multimedia is",
      "Text and fonts",
      "Images and graphics in multimedia",
      "Sound: what it is and how we hear it",
      "Digitising audio: sampling, bit depth and file size",
      "MIDI, audio formats and audio compression",
      "Animation",
      "Video: standards, resolution and colour sampling",
      "Video compression, codecs, containers and streaming",
      "Compression methods: lossless and lossy",
      "Designing a multimedia project",
      "Authoring tools and multimedia software",
      "Trends in multimedia",
      "Exam facts, traps and method summary"
    ]
  },
  "cs-toc-cfg-tm": {
    "starts": [
      0
    ],
    "titles": [
      "Context-free grammars: a careful recap",
      "Simplifying a grammar: ε, unit and useless productions",
      "Chomsky normal form (CNF)",
      "The CYK membership algorithm",
      "Greibach normal form (GNF) and left recursion",
      "Pumping lemma and closure properties of CFLs",
      "Pushdown automata in detail",
      "Turing machines: definition, design and traces",
      "Variants of Turing machines and the Church–Turing thesis",
      "Recursive vs recursively enumerable languages",
      "The halting problem",
      "Reductions, Rice’s theorem and the Post correspondence problem",
      "What can be decided: a summary table",
      "Exam facts, traps and method summary"
    ]
  },
  "cs-iot": {
    "starts": [
      0
    ],
    "titles": [
      "What the Internet of Things is",
      "IoT architecture: the layers",
      "IoT middleware",
      "How IoT devices communicate: models and MQTT",
      "CoAP and other application protocols",
      "Network and radio technologies: 802.15.4, Zigbee, 6LoWPAN, BLE, LPWAN, RFID and NFC",
      "Cloud, edge (fog) and mobile computing for IoT",
      "Designing a battery-powered node: duty cycling",
      "Industrial IoT (IIoT) and Industry 4.0",
      "IoT security and privacy",
      "Exam facts, traps and revision"
    ]
  },
  "cs-os-protection": {
    "starts": [
      0
    ],
    "titles": [
      "Protection and security: the goals",
      "Hardware support: dual mode, privileged instructions and rings",
      "Protection domains and domain switching",
      "The access matrix",
      "Implementing the matrix: ACLs, capability lists and more",
      "UNIX permissions, chmod and umask",
      "Access control models: DAC, MAC and RBAC",
      "Security threats",
      "User authentication and passwords",
      "Defences and security evaluation",
      "Recovery: consistency, journaling and backups",
      "Exam facts, traps and revision"
    ]
  },
  "cs-coa-alu-mcu": {
    "starts": [
      0
    ],
    "titles": [
      "What the ALU does",
      "Adders: ripple carry and carry look-ahead",
      "Subtraction with the adder: the adder-subtractor and overflow",
      "Designing a 4-bit ALU: arithmetic, logic and the function table",
      "Status flags",
      "Shifts and shift-and-add multiplication",
      "Microprocessor vs microcontroller",
      "The 8051 microcontroller: architecture",
      "8051 numericals: machine cycle, timer values and baud rate",
      "Exam facts, traps and revision"
    ]
  },
  "cs-dl-converters": {
    "starts": [
      0
    ],
    "titles": [
      "Analog and digital: why we need converters",
      "D/A converter: resolution, step size and output voltage",
      "DAC circuits: weighted-resistor and R-2R ladder",
      "A/D conversion: sampling, quantisation and the digital output",
      "Types of ADC and conversion time",
      "What a logic family is, and the families you must know",
      "Parameters: levels, noise margin, fan-out, delay and power",
      "TTL in detail",
      "ECL, CMOS and the other families",
      "Comparing families, interfacing and wired logic",
      "Exam facts, traps and revision"
    ]
  }
});
