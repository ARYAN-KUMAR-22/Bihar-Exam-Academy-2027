/* New full chapters written for this platform (textbook standard, see docs/CONTENT_QUALITY_STANDARD.md).
   covers: syllabus chapter ids this chapter fully teaches (the quick notes stay available as a summary).
   A chapter that "covers" an imported GS chapter is an extension (adds topics/practice to it). */
BEA.reg.data('new-chapters', [
  { id: 'cs-dbms-normalization', file: 'content/cs/dbms-normalization.js', title: 'Database Normalization: Functional Dependencies, Keys and Normal Forms',
    covers: ['DB.5'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true, benchmark: true },
  { id: 'cs-os-cpu-scheduling', file: 'content/cs/os-cpu-scheduling.js', title: 'Processes, Threads and CPU Scheduling',
    covers: ['OS.2'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true, benchmark: true },
  { id: 'cs-ai-search', file: 'content/cs/ai-search-knowledge.js', title: 'Artificial Intelligence: Search, Game Playing, Knowledge, Reasoning, Planning and Expert Systems', subject: 'L-EMG', after: 'EMG.1',
    academy: 'cs', exams: ['STET', 'TRE'], est: 360, numerical: true,
    topics: ['Intelligent agents and environments', 'Problem solving as search: state spaces', 'Uninformed (blind) search: BFS, DFS, IDDFS, UCS', 'Informed (heuristic) search: greedy best-first and A*', 'Local search: hill climbing and its relatives', 'Game playing: minimax and alpha-beta pruning', 'Knowledge representation: semantic networks, frames and rules', 'Logic and inference: FOL, unification, chaining and resolution', 'Reasoning under uncertainty: Bayes’ rule and Bayesian networks', 'Planning', 'Learning: decision trees, entropy and information gain', 'Expert systems', 'Exam facts, traps and revision'] },
  { id: 'cs-ecommerce', file: 'content/cs/ecommerce.js', title: 'Fundamentals of E-Commerce: Framework, Infrastructure, Security, Payments, EDI, Digital Libraries and Data Warehouses', subject: 'L-WEB', after: 'WEB.3',
    academy: 'cs', exams: ['STET', 'TRE'], est: 330, numerical: true,
    topics: ['What e-commerce is', 'The e-commerce framework: layers and pillars', 'Business models, revenue models and shop numbers', 'Network and Internet infrastructure for e-commerce', 'Threats and firewalls', 'Encryption, digital signatures, certificates, SSL/TLS and SET', 'Electronic payment systems', 'Digital payments in India and GST on online sales', 'Electronic Data Interchange (EDI)', 'Digital libraries', 'Data warehouses and OLAP', 'Data mining for e-commerce: market baskets and recommendations', 'Law, policy and m-commerce in India', 'Exam facts, traps and method summary'] },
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
