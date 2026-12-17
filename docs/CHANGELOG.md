# Changelog

## 17 Dec 2026 — Academy 2.0 Phase 5: DL.4 combinational circuits upgraded to a full chapter (branch academy-v2)
- `content/cs/dl-combinational.js` replaces the DL.4 quick notes (same chapter id, so progress and links stay; the quick notes remain as the summary). 13 sections: combinational vs sequential and the design/analysis procedure; half and full adders (gate counts); half and full subtractors; the ripple-carry adder, its delay and the serial adder; carry look-ahead and the adder-subtractor; the BCD adder; multiplexers, implementing functions with a MUX and MUX trees; decoders, decoder + OR functions, demultiplexers and decoder trees; encoders and priority encoders; magnitude comparators and cascading; code converters (binary/Gray, BCD/Excess-3, 2421); seven-segment decoders and parity generators/checkers; hazards, choosing a block, programmable logic and 74-series chip facts. 6 diagrams, 38 solved examples, 35 practice questions (AI-generated, labelled), 18 flashcards.
- New engines `E.halfAdder`, `E.fullAdder`, `E.halfSub`, `E.fullSub`, `E.rippleAdd`, `E.rippleDelay`, `E.claExpr`, `E.bcdAdd`, `E.muxImplement`, `E.treeCount`, `E.decoder`, `E.priorityEncode`, `E.magCompare`, `E.codeConvert`, `E.sevenSeg`, `E.segmentMinterms`, `E.parity`, `E.parityCheck`. New lab "Combinational circuits lab" (`#/labs/combo`, 10 samples); the ALU lab is also listed on DL.4.
- `tests/tests.html` re-computes every engine-tagged answer in the chapter ("Combinational circuits chapter", 58 items) plus 5 textbook checks: PASS 622/622.

## 17 Dec 2026 — Academy 2.0 Phase 5: DL.3 logic gates and Boolean algebra upgraded to a full chapter (branch academy-v2)
- `content/cs/dl-boolean-algebra.js` replaces the DL.3 quick notes (same chapter id, so progress and links stay; the quick notes remain as the summary). 13 sections: gates and truth tables (with logic families and 74-series chips); universal gates; Boolean postulates and laws; De Morgan's theorems and bubble pushing; duality and complement (with the self-dual majority function); simplification by algebra and the consensus theorem; minterms, maxterms and canonical SOP/POS; conversion between forms; 2-, 3- and 4-variable K-maps (and 5-variable maps); don't-care conditions and POS from the 0s; the Quine–McCluskey method and prime-implicant chart; NAND–NAND and NOR–NOR implementation and gate counts; XOR/XNOR properties, parity and exam facts. 5 diagrams, 35 practice questions (AI-generated, labelled), 18 flashcards.
- New engines `E.boolParse`, `E.boolExpr`, `E.sortedSop`, `E.qmPrimes`, `E.minimizePos`, `E.boolEquiv`, `E.boolComplement`, `E.boolDual`, `E.canonicalConvert`. New lab "Boolean expression lab" (`#/labs/boolean`, 6 samples): truth table, Σm/ΠM, canonical and minimal SOP/POS, complement, dual and an equality check of two expressions.
- `tests/tests.html` re-computes every engine-tagged answer in the chapter ("Boolean algebra chapter", 49 items) plus 5 textbook checks: PASS 558/558.

## 17 Dec 2026 — Academy 2.0 Phase 5: DL.1 number systems upgraded to a full chapter (branch academy-v2)
- `content/cs/dl-number-systems.js` replaces the DL.1 quick notes (same chapter id, so progress and links stay; the quick notes remain as the summary). 12 sections: bases and positional value; any base to decimal (with fractions and nested multiplication); decimal to any base by division and multiplication, non-terminating fractions; grouping between binary, octal and hex; binary addition and multiplication; subtraction with borrow and long division; r's and (r−1)'s complements and subtraction by complement; sign-magnitude, 1's and 2's complement and ranges; 2's complement addition, overflow (sign rule and carry rule) and sign extension; fixed vs floating point, range vs precision, normalisation; IEEE 754 single and double (encode, decode, special values, range, rounding, bias); exam facts. 27 solved examples, 35 practice questions (AI-generated, labelled), 18 flashcards, 5 diagrams.
- New engines `E.subComplement`, `E.signedAdd`, `E.binMul`, `E.binDiv`, `E.ieee754`, `E.ieee754Decode` (IEEE 754 bits come from the browser's own float encoding). New lab "Binary arithmetic and IEEE 754 lab" (`#/labs/ieee754`, 9 samples); the lab route now accepts digits in a lab id.
- `tests/tests.html` re-computes every engine-tagged answer in the chapter ("Number systems chapter", 50 items) plus 5 textbook checks (complement subtraction, signed overflow, multiply/divide, IEEE 754 encode and decode): PASS 503/503.

## 17 Dec 2026 — Academy 2.0 Phase 5: CN.4 network layer upgraded to a full chapter (branch academy-v2)
- `content/cs/cn-network-layer.js` replaces the CN.4 quick notes (same chapter id, so progress and links stay; the quick notes remain as the summary). 15 sections: network-layer role and IP vs MAC; binary octets and AND with the mask; classful addressing and special addresses; public vs private ranges; masks and CIDR; network, broadcast and host range (block-size and binary methods); borrowing bits for subnets or hosts; FLSM lists; VLSM design; route aggregation and exact summaries; IPv6 notation, compression and types, IPv4 vs IPv6, transition; NAT/PAT, ARP, RARP, ICMP and DHCP (DORA); routing tables and longest-prefix match; static, distance vector (Bellman–Ford, count-to-infinity), link state (Dijkstra), RIP/OSPF/BGP; exam facts. 23 solved examples, 35 practice questions (AI-generated, labelled), 18 flashcards, 7 diagrams.
- New engines `E.flsm`, `E.vlsm`, `E.aggregate`, `E.ipv6`, `E.lpm`, `E.dvUpdate`; a new lab "Network layer planner" (`#/labs/iproute`) beside the existing subnet calculator.
- `tests/tests.html` re-computes every engine-tagged answer in the chapter ("Network layer chapter", 40 items) plus 8 textbook checks (host ranges, FLSM, VLSM, aggregation, IPv6, longest-prefix match, distance vector, bits to borrow): PASS 447/447.

## 17 Dec 2026 — Academy 2.0 Phase 5: server-side web tools (branch academy-v2)
- New full chapter `content/cs/web-server-tools.js` (Web technologies, right after WEB.3 and before E-Commerce), filling the five STET unit 10 gaps: Node.js, Git, PHP with MySQL, sessions and cookies with GET vs POST form handling, and XML DOM parsing. 14 sections: request and response with status codes; GET vs POST and form encoding; Node.js (V8, event loop, non-blocking I/O); CommonJS and ES modules and the built-in modules; npm, package.json and semantic-version ranges; a server with the http module and with Express; Git working directory, staging area and commits; branches, fast-forward and three-way merges, conflicts and rebase; remotes, push/pull/fetch and pull requests; PHP form handling with superglobals, validation and htmlspecialchars; PHP with MySQL through mysqli and PDO, prepared statements against SQL injection, and LIMIT/OFFSET paging; cookies (attributes) and PHP sessions (login, check, logout); XML DOM with browser DOMParser and PHP SimpleXML/DOMDocument, well-formedness and DOM vs SAX; exam facts. 19 solved examples, 35 practice questions (AI-generated, labelled), 18 flashcards, 6 diagrams, runnable code in JavaScript, PHP and XML.
- New engines `E.formEncode`, `E.httpForm`, `E.semver`, `E.git`, `E.paginate`, `E.cookieExpiry`, `E.xmlDom`; PHP syntax highlighting in code blocks; a new lab "Web tools calculator" (`#/labs/webtools`).
- `tests/tests.html` re-computes every engine-tagged answer in the chapter ("Web tools chapter", 26 items) plus 8 textbook checks (form encoding including Hindi, GET and POST requests, npm ranges, Git merges, paging, cookie expiry, XML DOM, bad input): PASS 398/398.
- The Syllabus page now shows STET unit 10 (Web-Based Application Development) as covered.

## 17 Dec 2026 — Academy 2.0 Phase 5: Theory of Computation extras (branch academy-v2)
- New full chapter `content/cs/toc-cfg-tm.js` (Theory of Computation, right after TOC.2 "CFG, PDA and TM"), filling the three STET unit 11 gaps: normal forms of CFG, recursive vs recursively enumerable languages, the halting problem and undecidability. 14 sections: CFG recap and ambiguity; simplification (nullable, unit, useless symbols and the order of removal); Chomsky normal form with Sipser's full worked conversion; the CYK algorithm on the Hopcroft–Motwani–Ullman example (baaba); Greibach normal form and left recursion; CFL pumping lemma and closure table; PDA instantaneous descriptions, DPDA vs NPDA; Turing machine design and traces (binary increment, aⁿbⁿ); TM variants, universal TM and the Church–Turing thesis; recursive vs RE languages; the halting problem with the diagonal proof; reductions, Rice's theorem and PCP; a decidability table; exam facts. 25 solved examples, 35 practice questions (AI-generated, labelled), 18 flashcards, 5 diagrams.
- New engines `E.cfgAnalyse`, `E.cfgNormalForm`, `E.cnfSteps`, `E.cyk`, `E.pda` (non-deterministic, breadth-first), `E.tm` (with a configuration trace), `E.pcp`, `E.langClosure` (named so they do not replace the DBMS `E.closure` and `E.normalForm`), and a new lab "Grammar, PDA and Turing machine lab" (`#/labs/toc`).
- `tests/tests.html` re-computes every engine-tagged answer in the chapter ("TOC chapter", 33 items) plus 8 textbook checks (CYK baaba, Sipser CNF, nullable symbols, binary-increment TM, aⁿbⁿ PDA, PCP match, DBMS and TOC engines kept apart, bad input): PASS 363/363. The CNF grammar of Example 3.1 was also compared with the original grammar on every string of length 1 to 5.
- The Syllabus page now shows STET unit 11 (Theory of Computation) as covered.

## 17 Dec 2026 — Academy 2.0 Phase 5: Multimedia (branch academy-v2)
- New full chapter `content/cs/multimedia.js` (Emerging Technologies, right after EMG.3 "Graphics and multimedia"), filling the four STET unit 15 gaps: audio, text and fonts, animation and video, project design and authoring tools. 14 sections: what multimedia is (linear vs interactive, hypermedia, discrete vs continuous media, system parts); text and fonts (typeface vs font, points, kerning, bitmap vs outline fonts, ASCII/ISCII/Unicode/UTF-8); images (colour depth, image size, colour models, raster vs vector, choosing a format); sound (frequency, amplitude, wavelength, decibels and dBFS); digitising audio (sampling, Nyquist, aliasing, quantisation, SNR, PCM size, CD and telephone settings); MIDI vs digital audio, audio formats and psychoacoustic compression; animation (kinds, key frames, tweening, kinematics); video (PAL/NTSC/SECAM, interlaced vs progressive, resolutions, Y′CbCr and chroma subsampling, raw size); video compression (I/P/B frames, GOP, motion compensation, MPEG-1/2, H.264, H.265, VP9, AV1, containers, adaptive streaming); compression methods (RLE, Huffman, LZW, JPEG steps); project design (Vaughan's four stages, storyboard, navigation structures, team, copyright); authoring tools (card/page, icon, time-based) and free tools; trends; exam facts. 5 diagrams, 25 solved examples, 35 practice questions, 18 flashcards. Proxy 99.
- New engines `E.audioSize`, `E.audioQuant`, `E.sampling`, `E.imageSize`, `E.videoSize`, `E.streamSize`, `E.compression`, `E.rle`, `E.tween`, and a new lab "Multimedia size calculator" (`#/labs/multimedia`).
- `tests/tests.html` re-computes every engine-tagged answer in the chapter ("Multimedia chapter", 29 items) plus 6 textbook checks (CD audio, 16-bit SNR, aliasing, RLE, raw 1080p rate, bad input): PASS 321/321.
- The Syllabus page now shows STET unit 15 (Multimedia) as covered.

## 17 Dec 2026 — Academy 2.0 Phase 5: Fundamentals of E-Commerce (branch academy-v2)
- New full chapter `content/cs/ecommerce.js` (Web technologies, right after WEB.3), filling STET unit 14, which had no chapter at all. 14 sections: what e-commerce is (vs e-business, benefits, limits); the Kalakota–Whinston framework (four layers, two pillars); B2B/B2C/C2C/C2B/B2G/G2C, revenue models, inventory vs marketplace (E-Commerce Rules 2020 definitions) and funnel numbers; network and Internet infrastructure, intranet/extranet, three-tier shop; threats, firewall types, DMZ, IDS/IPS, VPN; symmetric vs public-key, hash, digital signature, X.509 and CAs, TLS handshake, SET dual signature, 3-D Secure, PCI DSS; electronic payment types and the card payment chain; NPCI, UPI, RuPay, IMPS, NEFT, RTGS and GST heads; EDI (X12, EDIFACT, VAN, AS2); digital libraries (Dublin Core, Shodhganga, NDLI); data warehouses (Inmon, OLTP vs OLAP, ETL, star/snowflake, OLAP operations, cuboids); association rules and recommendations; IT Act 2000, Consumer Protection Act 2019 and E-Commerce Rules 2020, DPDP Act 2023, m-commerce; exam facts. 6 diagrams, 27 solved examples, 35 practice questions, 18 flashcards. Indian facts read from primary sources (NPCI launch release and profile, the E-Commerce Rules notification, India Code, INFLIBNET); zero MDR on UPI/RuPay is marked as news-reported; fee and GST rates in examples are labelled as assumed.
- New engines `E.ecomFunnel`, `E.mdrSettle`, `E.gstInvoice`, `E.rsaToy`, `E.assocRule`, `E.cuboids`, and a new lab "E-commerce calculator lab" (`#/labs/ecommerce`).
- `tests/tests.html` re-computes every engine-tagged answer in the chapter ("E-Commerce chapter", 24 items) plus 6 textbook checks (Stallings RSA, market basket, Han & Kamber cuboids, GST heads, settlement, bad input): PASS 285/285.
- The Syllabus page now shows STET unit 14 (Fundamentals of E-Commerce) as covered.

## 17 Dec 2026 — Academy 2.0 Phase 5: Artificial Intelligence (branch academy-v2)
- New full chapter `content/cs/ai-search-knowledge.js` (Emerging Technologies, right after EMG.1 "Artificial intelligence and machine learning"), filling the five STET unit 13 gaps: state-space search, knowledge representation and FOL inference, Bayesian networks, planning, expert systems. 13 sections: agents, PEAS and environments; problem formulation and search-tree size; BFS, DFS, DLS, IDDFS, UCS, bidirectional with a comparison table; greedy best-first and A*, admissible vs consistent heuristics, 8-puzzle h1/h2; hill climbing, simulated annealing, 8-queens; minimax and alpha-beta; semantic networks, frames, scripts, production rules; FOL translation, unification, forward/backward chaining, resolution; Bayes' rule and Bayesian networks (burglary network, joint and enumeration); STRIPS planning and the blocks world; decision trees with entropy and information gain; expert systems (architecture, DENDRAL, MYCIN, XCON, PROSPECTOR, certainty factors); exam facts. 5 diagrams, 24 solved examples, 35 practice questions, 18 flashcards. Proxy 100.
- New engines `E.search` (BFS/DFS/UCS/greedy/A* with a step trace), `E.treeNodes`, `E.minimax` (with alpha-beta counts), `E.puzzleH`, `E.queensH`, `E.bayes`, `E.bnJoint`, `E.bnQuery`, `E.forwardChain`, `E.entropy`, `E.infoGain`, `E.cfCombine`, and a new lab "AI search, game-tree and Bayes lab" (`#/labs/ai-search`).
- `tests/tests.html` re-computes every engine-tagged answer in the chapter ("AI chapter", 35 items) plus 6 textbook checks (Russell & Norvig minimax tree, 8-puzzle, burglary network, Horn KB; Mitchell's play-tennis gain): PASS 254/254.
- The Syllabus page now shows STET unit 13 (Artificial Intelligence) as covered.

## 17 Dec 2026 — Academy 2.0 Phase 5: Internet of Things (branch academy-v2)
- New full chapter `content/cs/iot.js` (Emerging Technologies, right after EMG.2 "Cloud, data and IoT"), filling the five STET unit 12 gaps: IoT architecture layers, middleware, protocols, industrial IoT, security and privacy. 11 sections: what IoT is (sensors, actuators, characteristics); three-, four- and five-layer architectures and gateways; middleware functions and types; communication models and MQTT (broker, topics and wildcards, QoS 0/1/2, retained messages, last will); CoAP, AMQP, XMPP, DDS with an MQTT/CoAP/HTTP comparison; IEEE 802.15.4, Zigbee roles and topologies, 6LoWPAN, RPL, BLE, Wi-Fi, LoRaWAN, NB-IoT, RFID and NFC with a comparison table; cloud service models, edge/fog and mobile computing; duty cycling and battery life; industrial IoT and Industry 4.0 (PLC, SCADA, digital twin, predictive maintenance, Modbus, OPC UA); security threats by layer, Mirai, defences, privacy and India's DPDP Act 2023; exam facts. 4 diagrams, 12 solved examples, 35 practice questions, 18 flashcards. Proxy 95.
- New engines `E.iotData`, `E.battery`, `E.mqttPackets`, and a new lab "IoT design calculator" (`#/labs/iot`): data per day, battery life with duty cycling, MQTT packet counts.
- `tests/tests.html` re-computes every engine-tagged answer in the chapter ("IoT chapter", 19 items) plus 5 textbook checks: PASS 212/212. `run-engine-tests.js` can list one group's rows with `GROUP=<name>`.
- The Syllabus page now shows STET unit 12 (Internet of Things) as covered.

## 17 Dec 2026 — Academy 2.0 Phase 5: Protection, Security and Recovery in Operating Systems (branch academy-v2)
- New full chapter `content/cs/os-protection-security.js` (Operating Systems, after OS.5), filling the STET unit 5 gap "protection, security and recovery". 12 sections: goals and least privilege; dual mode, privileged instructions and rings; protection domains and setuid; the access matrix with copy, owner, control and switch rights; ACLs, capability lists, lock-key and revocation; UNIX permissions, special bits and umask (bitwise, not subtraction); DAC, MAC (Bell-LaPadula, Biba) and RBAC; program and system threats and kinds of virus; authentication, salted hashes, OTP, MFA and password-space numericals; defences and the Orange Book classes; recovery (fsck, journaling, snapshots, full/incremental/differential backups); exam facts. 5 diagrams, 15 solved examples, 30 practice questions, 18 flashcards. Proxy 95.
- New engines `E.perm`, `E.umask`, `E.pwSpace`, `E.accessMatrix`, `E.backupRestore`, and a new lab "Protection and security calculator" (`#/labs/protection`).
- `tests/tests.html` re-computes every engine-tagged answer in the chapter ("Protection chapter", 20 items) plus 5 textbook checks: PASS 187/187.
- The Syllabus page now shows STET unit 5 (Operating System) as covered.

## 17 Dec 2026 — Academy 2.0 Phase 5: ALU Design and Microcontrollers (branch academy-v2)
- New full chapter `content/cs/coa-alu-microcontrollers.js` (Computer Organisation, after COA.5), filling the two STET unit 2 gaps: ALU design, and microcontrollers. 10 sections: what the ALU does and where it sits in the instruction cycle; full adder, ripple carry, carry look-ahead (G, P, every carry); adder-subtractor and signed overflow; Mano's 4-bit ALU and its function table; status flags and how compare and conditional jumps use them; shifts, barrel shifter, shift-and-add multiplication; microprocessor vs microcontroller, von Neumann vs Harvard, embedded systems; the 8051 (on-chip resources, family members, ports and pins, internal RAM map, PSW, addressing modes, a first program); 8051 machine cycle, timer initial values and TH1 for a baud rate; exam facts. 4 diagrams, 1 flowchart, 12 solved examples, 30 practice questions, 18 flashcards. Proxy 95.
- New engines `E.cla`, `E.addSub`, `E.alu`, `E.flags8`, `E.timer51`, `E.baud51`, and a new lab "ALU and 8051 calculator" (`#/labs/alu`): the whole function table for your A and B, a carry look-ahead table, flags, timer and baud-rate working.
- `tests/tests.html` re-computes every engine-tagged answer in the chapter ("ALU chapter", 19 items) plus 5 textbook checks: PASS 161/161.
- The Syllabus page now shows STET unit 2 (Computer Organization & Architecture) as covered.

## 17 Dec 2026 — Academy 2.0 Phase 5 starts: Data Converters and Logic Families (branch academy-v2)
- New full chapter `content/cs/dl-converters-families.js` (Digital Logic, after DL.5), filling two STET CS gaps: A/D and D/A conversion, and logic families. 11 sections: DAC step size (both conventions), % resolution, weighted-resistor and R-2R ladder; sampling, Nyquist, quantisation, ADC output code; flash, counter, successive-approximation, dual-slope and sigma-delta ADCs with conversion times; logic-family classification, noise margin, fan-out, propagation delay, speed-power product; TTL outputs and sub-families; ECL, CMOS (P = C V² f) and others; comparison, interfacing, wired logic; exam facts. 5 diagrams, 3 flowcharts/trees, 16 solved examples, 30 practice questions, 18 flashcards. Proxy 98.
- New engines `E.dac`, `E.adc`, `E.sar`, `E.adcTimes`, `E.noiseMargin`, `E.fanOut`, `E.cmosPower`, and a new lab "D/A and A/D converter calculator" (`#/labs/converter`) that shows every working line and a SAR trace.
- `tests/tests.html` re-computes every engine-tagged answer in the chapter ("Converters chapter", 21 items) plus 6 textbook checks: PASS 136/136.
- The Syllabus page now shows STET unit 1 (Digital Logic) as covered.

## 17 Dec 2026 — Academy 2.0 Phase 8 (pulled forward): answer-position bias removed (branch academy-v2)
- `BEA.shuffleQ` (content.js) gives every AI-written MCQ a fixed option order from a hash of its id, used by practice cards and by every test. The right answer was option B in 43% of four-option questions; it is now 21.8%. Across all 2,763 questions the right answer is now A 33%, B 24%, C 22%, D 21% (True/False and fixed-order items keep A a little higher). The same question always shows the same order, and progress is still keyed by question id.
- Not shuffled: real BPSC PYQs (BPSC's order), True/False, options that refer to each other ("Both 1 and 2", "All of the above", "More than one of the above", Assertion–Reason), and questions whose explanation names an option letter. Per-option "why wrong" notes move with their option.
- `scripts/dev/audit2.js` now reports the B share, checks the order is stable, and checks that no correct option text changed.

## 17 Dec 2026 — Academy 2.0 Phase 3 complete: official units on the Syllabus page (branch academy-v2)
- The Syllabus page now opens with the official (or reported) syllabus units for the chosen exam: where each list comes from, whether each unit is covered, partly covered or not covered yet, links to the chapters that teach it, and the gaps that still have no lesson. The line-by-line matrix follows it as before.

## 17 Dec 2026 — Academy 2.0 Phase 3: colour tokens and contrast (branch academy-v2)
- `app/css/app.css`: every remaining literal colour became a token (exam pills, review mark, highlights, text on strong fills). Light `--muted` darkened (#6a7078 → #5f656d) because it measured 4.34:1 on `--surface2`.
- Fixed dark mode: white text sat on light fills (the nav badge, the "Erase" button, warning toasts, answered/marked squares in the test palette). `--on-strong` now gives near-black text there.
- New `scripts/dev/contrast.js`: 66 of 66 colour pairs pass WCAG AA (4.5:1) in both themes.

## 17 Dec 2026 — Academy 2.0 Phase 4 complete: DBMS Normalization review (branch academy-v2)
- `content/cs/dbms-normalization.js`: three new diagrams (one mixed table split into four; dependency diagram of ENROLMENT with partial, transitive and full arrows; normal forms as nested sets), a 1NF analogy and solved example 9.1, a normalize-or-denormalize method and solved example 16.1.
- Accuracy fix: section 2 said the three-table design stores each fact once, but COURSE(Course, Teacher, TPhone) still repeats a teacher's phone for every course (Teacher → TPhone). It now uses four tables, with TEACHER(Teacher, TPhone).
- Proxy 91 → 96. All five benchmark chapters are now done.

## 17 Dec 2026 — Academy 2.0 Phase 4: Fundamental Rights benchmark review (branch academy-v2)
- `content/gs-plus/pol-fr-plus.js`: five new sections — E. Article 14 (two-part classification test, Royappa, reservation amendments and judgments to Janhit Abhiyan 2022); F. Article 19 (grounds in 19(2)–(6), V.G. Row reasonableness, proportionality); G. Articles 20–22 (three shields, growth of Article 21, preventive detention); H. writs and Article 32 vs 226 (writ-chooser SVG); I. the real BPSC FR questions from the PYQ library with key status. Revision list extended (now section J).
- Adds a prereq list, outcomes and summary points, 3 analogy callouts, 7 solved examples, 15 more practice questions (25), a fourth Mains question and model answers for all four, 12 more flashcards; links 4 more PYQs. Proxy 82 → 95.
- PYQ review flags: new `data/pyqs/pyq-review-flags.js` marks 2 questions whose stored key conflicts with the Constitution (60th–62nd Q126, 65th Q7). They stay visible with a "key under review" note but are no longer scored. The imported PYQ file is unchanged. `BEA.loadPyq`, `BEA.pyqFlag`, `BEA.pyqUnscored` in content.js; the PYQ tab, PYQ bank and tests use them.
- `app/js/core.js`: an extension may add `pyqIds` to an imported lesson.

## 17 Dec 2026 — Academy 2.0 Phase 4: Bihar Rivers depth (branch academy-v2)
- `content/bihar/bihar-rivers.js`: every figure that was marked "verify" is now checked at its source and cited: flood-affected area 68,800 of 94,163 km² = 73.06% (Water Resources Department FMIS); Ramsar list updated from 3 to **6 sites** (Gokul Jalashay and Udaipur Jheel designated 13 May 2025; Gogabil, Nov 2025 per Bihar government, certificate 2 Feb 2026); Kosi–Mechi link facts from the PIB release of 28 March 2025.
- Added: three-group overview, south-bank river features (Karmanasa, Sone, Phalgu "antahsalila", Ajay), ahar–pyne explained, Bhabar/Terai/Khadar/Bhangar, Kosi westward shift, makhana GI, India–Nepal Kosi (1954/1966) and Gandak (1959) agreements, barrage vs dam, embankment debate, answer-writing method; 4 solved examples, 10 more practice questions (22), 2 more Mains questions (one with a model answer), 6 more flashcards.
- Proxy score 85 → 96.

## 17 Dec 2026 — Academy 2.0 Phase 4: Mauryan Empire benchmark extension (branch academy-v2)
- New `content/gs-plus/anc-mauryas-plus.js` extends the imported NCERT-based lesson `anc-mauryas` (sections 1–7 unchanged) with sections A–I: rise of Magadha; Chandragupta, Bindusara and Ashoka with foreign contacts; every class of Ashokan inscription (major and minor rock and pillar edicts, Kalinga, cave and bilingual inscriptions); administration from the Arthashastra and Megasthenes (officials, mandala and six-fold policy, city council diagram, taxes); economy and the Sudarshana lake; Bihar's Mauryan sites by district; court and popular art and the Persian-influence debate; the decline debate by historian; real BPSC questions from the PYQ library with their key status.
- Adds 4 solved examples, 21 practice questions (AI-generated, labelled), 3 Mains questions (2 with model answers), 16 flashcards, a city-council SVG, two trees and a dynasty flow. Sources named; facts beyond the NCERT pages are marked "added".
- `app/js/core.js`: an extension may now add `prereq`, `outcomes` and `summaryPoints` to an imported lesson (it fills `prereq` only when the lesson has none).
- Validator: prints scores for extended chapters too, and flags an `intro.prereq` that is not a list. Test reader: Mauryan checks; a chapter that opens without tabs now fails the sweep instead of being skipped silently. New `scripts/dev/tab-count.js` lists every chapter's tabs so two runs can be compared.
- Proxy score for anc-mauryas: 67 → 92.

## 17 Dec 2026 — Academy 2.0 Phase 4: CPU Scheduling benchmark chapter (branch academy-v2)
- New full chapter `content/cs/os-cpu-scheduling.js` "Processes, Threads and CPU Scheduling" (covers OS.2; quick notes stay as the summary): 12 topics from program/process/PCB to MLFQ, 18 solved examples, 3 SVG diagrams, 26 practice questions (AI-generated, labelled), 22 flashcards, formula sheet, Hinglish notes.
- Scheduling engine: HRRN, LJF and LRTF added to `E.schedule`; new `E.mlfq` (multilevel feedback queue). The CPU lab offers the three new algorithms and two new samples.
- New lesson block `gantt`: the Gantt chart and result table are drawn by the engine at render time, so a chart cannot disagree with its numbers.
- `tests/tests.html`: 6 new engine tests (Stallings five-job set, LJF, LRTF, MLFQ) and a "CPU chapter" group that re-checks every Gantt chart and every engine-tagged answer in the chapter (34 items). 109/109 pass.
- `scripts/dev/test-reader.js`: checks the chapter's charts render, topic 7 shows the SRTF answer, and every CPU-lab sample linked from the chapter loads.

## 17 Dec 2026 — Academy 2.0 Phase 3, part 1 (branch academy-v2)
- Menu regrouped into the five learning centres (Study Room, Knowledge Library, Problem Solving Academy, Examination Centre, Revision & Progress); each centre heading opens a hub page (`#/centre/<id>`). Every earlier menu link is kept.
- Lesson reader: tabs renamed to the brief's sections (Learn, Visualize, Methods, Solved examples, Practice, PYQs, Assessment, Revise); new Visualize tab (all diagrams of the chapter + its virtual labs) and Methods tab (formula sheet, method steps, recognise/shortcut/limit/mistake callouts, method table of solved examples); Practice and Assessment tabs hidden when a chapter has no auto-scored questions.
- Reading time per topic and per chapter (about 150 words a minute plus 1 minute per worked example), with minutes left.
- Saved reading position: opening a chapter without a topic resumes the last topic and scroll position (stored as `pos` inside the existing progress entry; v1 data unchanged otherwise).
- ← / → keys move between topics; previous/next chapter links in the side panel and at the end of the last topic.
- Offline code highlighting for C, C++, Java, Python, SQL and JavaScript.
- Design tokens added to app.css (spacing, radius, type sizes, code colours).
- New check: `scripts/dev/test-reader.js` (46/46; 987 lesson tabs opened, none empty).

## 17 Dec 2026 — Academy 2.0 Phase 2 (branch academy-v2)
- New `content/index/official-syllabus.js`: official/reported units for STET CS (15 units, reported 2026 list), STET Part B, TRE, CCE Prelims (7 areas), Mains and Interview, each mapped to chapters with gaps listed. Not loaded by the app yet.
- New `scripts/dev/validate-content.js`: content rules + 100-point rubric proxy + syllabus mapping check; writes CONTENT_VALIDATION_REPORT.md and `docs/curriculum-matrix.json`.
- `content/index/exams.js`: TRE 4.0 pattern, negative marking and CS eligibility now record the conflicting reports; STET 2026 CS unit list added (reported).
- `content/index/stet-syllabus.js`: Theory of Computation marked as in the STET syllabus (unit 11 of the reported 2026 list).
- Docs: rubric added to CONTENT_QUALITY_STANDARD.md; new MASTER_REQUIREMENTS, DEVELOPMENT_ROADMAP, KNOWN_ISSUES, backlog.json; registers updated.

## 17 Dec 2026 — Academy 2.0 Phase 1 (branch academy-v2)
- AUDIT_REPORT.md and dev harness (`scripts/dev/`). No app changes.

## 17 Dec 2026 — published
- Public repository: https://github.com/ARYAN-KUMAR-22/Bihar-Exam-Academy-2027
- Live site (GitHub Pages, `main` branch, root): https://aryan-kumar-22.github.io/Bihar-Exam-Academy-2027/
- Added `.gitattributes` (`* -text`, so files are stored byte-for-byte), `.gitignore` and `.nojekyll`.
- Loader: failed script loads are retried twice before an error is shown. Fixes a one-off "Could not load" on the question bank when the site is used online.

## 17 Dec 2026 — folder restructure, self-contained
- Data moved to `data/`: `data/pyqs/`, `data/questions/`, `data/current-affairs/`.
- Icon moved to `app/assets/icon.svg`. Removed the empty `planner/` folder.
- Added `sources/`: byte-identical copies of every file the imports came from, plus `README.md`/`PROJECT_STATE.md` for provenance. The project no longer needs `D:\bpsc-saral` or `D:\stet-tre-cs-roadmap-2027`.
- `scripts/import-legacy.ps1` now reads from `sources/` by default (paths can be overridden with `-SaralContent` / `-StetSrc`) and writes to `data/`. It reproduces all 117 generated files byte-for-byte.
- Header comments in imported files now point to `sources/…` instead of absolute `D:\` paths.
- DBMS Normalization: added alternative methods (Ex 6.1 complement counting, Ex 7.2 key substitution) and an "Important exceptions" callout.
- Syllabus page: removed an unsupported claim about why the official STET/TRE PDFs were not read.

## 17 Dec 2026 — first build (session 1)
- App shell, router, store, theme; unified library of 175 chapters; lesson reader; 20 labs.
- 150-day planner; spaced revision; question bank; PYQ bank; mock tests; results; answer writing; current affairs; recruitment tracker; syllabus matrix; settings with backup/restore.
- 3 benchmark chapters: DBMS Normalization, Fundamental Rights extension, Bihar Rivers.
- Imported 86 BPSC-Saral chapters, 1,771 + 884 BPSC PYQs and 18 STET-TRE quick-notes files.
- Planner fixes: no day over budget; credit-based scheduling; capacity report.
- Bug fixes:
  - PYQ status filter.
  - Tally data key.
  - Quick-notes button on a standalone full chapter.
- Engine tests 69/69; route sweeps clean.
