# Test report

## Academy 2.0 checks (branch academy-v2, 17 Dec 2026, jsdom)
| Check | Result |
|---|---|
| Engine tests (`scripts/dev/run-engine-tests.js`) | PASS 1705/1705 (69 earlier + 6 scheduling + 34 CPU-chapter answers + 6 converter/logic-family textbook values + 21 Converters-chapter answers + 5 ALU/8051 textbook values + 20 ALU-chapter checks + 5 protection textbook values + 21 Protection-chapter checks + 5 IoT textbook values + 20 IoT-chapter checks + 6 AI textbook values + 36 AI-chapter checks + 6 E-Commerce textbook values + 25 E-Commerce-chapter checks + 6 Multimedia textbook values + 30 Multimedia-chapter checks + 8 TOC textbook values + 34 TOC-chapter checks + 8 web tools textbook values + 27 web-tools-chapter checks + 8 network-layer textbook values + 41 network-layer-chapter checks + 5 number-systems textbook values + 51 number-systems-chapter checks + 5 Boolean-algebra textbook values + 50 Boolean-algebra-chapter checks + 5 combinational-circuit textbook values + 59 combinational-circuits-chapter checks + 4 synchronization/deadlock textbook groups + 45 synchronization-and-deadlock-chapter checks + 5 memory-management textbook groups + 64 memory-management-chapter checks + 6 data-link textbook groups + 67 data-link-chapter checks + 6 memory-organization textbook groups + 62 memory-organization-chapter checks + 6 pipelining textbook groups + 47 pipelining-chapter checks + 6 algorithm-analysis textbook groups + 71 algorithm-analysis-chapter checks + 6 searching-and-sorting textbook groups + 68 searching-and-sorting-chapter checks + 6 trees textbook groups + 78 trees-chapter checks + 5 arrays textbook groups + 56 arrays-chapter checks + 4 linked-lists textbook groups + 50 linked-lists-chapter checks + 5 stacks-and-queues textbook groups + 66 stacks-and-queues-chapter checks + 4 DBMS-basics-and-ER textbook groups + 31 DBMS-introduction-and-ER-chapter checks + 5 relational-model textbook groups + 63 relational-model-chapter checks + 3 SQL textbook groups + 101 SQL-chapter checks + 4 transaction textbook groups + 60 transactions-chapter checks + 4 data communication textbook groups + 75 data-communication-chapter checks re-computed) |
| Content validator (`scripts/dev/validate-content.js`) | 185 chapters, 0 rule errors, 0 warnings; Converters 98, ALU and Microcontrollers 95, OS Protection 95, IoT 95, AI 100, E-Commerce 100, Multimedia 99, TOC extras 99, Web tools 99, CN.4 network layer 97, DL.1 number systems 95, DL.3 Boolean algebra 95, DL.4 combinational circuits 97, OS.3 synchronization and deadlock 97, OS.4 memory management 97, CN.3 data link layer 96, COA.3 memory organization 100, COA.5 pipelining and parallel processing 100, ALG.1 analysis of algorithms 100, ALG.2 searching and sorting 100, DS.4 trees 100, DS.1 basics and arrays 100, DS.2 linked lists 100, DS.3 stacks and queues 100, DB.1 and DB.2 introduction to DBMS and ER 100, DB.3 relational model 100, DB.4 SQL 100, DB.6 transactions 100, CN.1 data communication 100; CPU Scheduling proxy 100/100; Mauryan Empire (imported + extension) 92 (automated structure checks, not a human review) |
| Colour contrast (`scripts/dev/contrast.js`) | PASS 66/66 text/background pairs at 4.5:1 or better, light and dark |
| Reader and navigation (`scripts/dev/test-reader.js`) | PASS 229/229 full run with 1,137 lesson tabs opened across all 185 chapters, none empty (Phase 5 chapters, their labs and Syllabus-page gaps included), and every chapter opens with its tab bar; CPU chapter Gantt charts and lab samples; Mauryan extension (sections A–I, diagrams, real BPSC questions with key status, Mains tab, revision points); Bihar Rivers (six Ramsar sites, PIB Kosi–Mechi figures, no unchecked "verify" left); Syllabus page official units (STET and CCE); DBMS review (three new diagrams, four-table design, 1NF and denormalization examples); Fundamental Rights (sections E–I, writ SVG, real BPSC questions with key status; flagged PYQs not scored and shown with the review note in the chapter PYQ tab and the PYQ bank); Visualize/Methods; reading time; resume at saved topic; arrow keys; chapter prev/next; code highlighter; 5 centre pages; every menu link renders without errors |
| Real browser | Not available in this environment; layout and scroll restore still need a look in Edge or Chrome |

Answer-position check (`scripts/dev/audit2.js`): right answer in position B in 21.8% of four-option questions (was 43%); option order stable between runs; no correct option text changed; 311 questions keep their order on purpose (PYQs, True/False, "Both 1 and 2"-type options).

Date: 17 Dec 2026.

Setup:
- Microsoft Edge (Claude browser pane), served by `scripts/serve.ps1` on http://localhost:5190.
- `file://` mode checked with headless Edge.
- The browser started with empty storage. All test data was removed afterwards, so the student starts fresh.

## 1. Engine tests — `tests/tests.html`
**Result: 69 passed, 0 failed.**

| Group | Tests | Reference answers |
|---|---|---|
| Number systems | 7 | (156)₁₀ = 10011100₂; 10.625 = 1010.101; 3AF₁₆ = 943; 745₈ = 1E5₁₆; 0.1 non-terminating; −5 → 11111010 / 11111011; 1011 + 0110 = 10001 |
| K-map | 3 | Σm(1,3,5,7) = C; Σm(0,1,2,5,6,7,8,9,10,14): 3 terms (B′C′ + CD′ + A′BD); don't-care case: 2 terms |
| CPU scheduling | 5 | Galvin: FCFS 17, RR(q = 4) 5.67, SJF 7, SRTF 6.5, priority 8.2 |
| Paging | 4 | Galvin string: FIFO 15, LRU 12, OPT 9; Belady 9 → 10 |
| Banker | 4 | Galvin: safe <P1, P3, P4, P0, P2>; Need(P0) = 7,4,3; P1 (1,0,2) granted; P4 (3,3,0) refused |
| Disk | 5 | Galvin queue, head 53: FCFS 640, SSTF 236, SCAN↓ 236, LOOK↑ 299, C-SCAN↑ 382 |
| DBMS | 13 | Every key/NF example of the DBMS chapter (5.1, 5.2, 7.1–7.5, 8.1); minimal-cover equivalence; lossless/lossy; dependency preservation; BCNF decomposition |
| Networks | 8 | /26 subnet; 5 subnets of /24; CRC 1001/1011 → 110; Tanenbaum CRC → 1110; receiver check; Hamming 1011 → 0110011; bit-5 error corrected; delays |
| DSA | 11 | Bubble/insertion sort; BST traversals; AVL rotation; Dijkstra; Kruskal = Prim = 10; BFS; infix → postfix; postfix evaluation |
| Architecture | 5 | Cache split (direct, 4-way); EMAT 20 / 19 ns; pipeline speed-up 3.88; CPU time |
| Scoring | 4 | No negative; −1/3; 72nd CCE rules (no bubble −1/3, Option E 0); section totals |

Three tests failed on the first run. In each case the **test expectation** was wrong, not the engine:
1. The K-map example needs 3 terms, not 4. Checked by hand.
2. A minimal cover is not unique. The test now checks equivalence and that no FD is redundant.
3. A truthiness comparison in the test itself was wrong.

## 2. Page sweep
An automated script opened **118 routes**:
- every main page;
- all 9 lesson tabs on 7 chapters (full, extension, standalone full, quick CS, quick teaching aptitude, imported Bihar, quick-notes view of a full chapter);
- all 20 labs.

It checked each one for error boxes, "undefined", "NaN", empty pages and JavaScript errors. **0 problems, 0 JS errors.**

A second sweep of 53 routes after the planner changes also found 0 problems.

## 3. Functional checks (scripted in the browser)
| Check | Result |
|---|---|
| Onboarding creates profile and plan; dashboard shows Day 1 with linked tasks | Pass |
| Mark topic read → progress saved, moves to next topic | Pass |
| Flashcards: flip; "add all to revision" adds 10 SRS items | Pass |
| Notes: save note | Pass |
| Find in lesson: "Gandak" → 11 highlighted matches | Pass |
| Revision: due wrong question shows its card; "Good" moves it to step 1, due in 2 days | Pass |
| Current affairs: add verified entry → listed | Pass |
| Settings: change path → plan rebuilt | Pass |
| Chapter test (DB.5): 20 Q, 20 min, −1/3; 5 right, 3 wrong, 12 blank → 4.00 / 20; palette states correct; wrong answers added to SRS | Pass |
| Full mocks: STET 150 Q (100/30/10/10), TRE 150 Q (30/40/80), CCE 150 real PYQs with Option E | Pass |
| PYQ links: the 4 Bihar-rivers and 4 Fundamental-Rights PYQ ids resolve to real questions (1 shown without answer: no official key) | Pass |
| Question bank loads 4,025 questions in about 0.3 s | Pass |
| Planner: day totals ≤ 131 min on all 4 paths (full-mock days = exam length) | Pass after fix (see CHANGELOG) |
| file:// mode: lesson lazy-loads and renders | Pass |
| Layout: 1400 px and 375 px; light and dark | Pass (visual check) |

## 4. Not tested
- The Restore-from-backup file picker (needs a real file dialog).
- Timer auto-submit at 0. The logic is shared with manual submit, but a full timed run was not waited out.
- Screen-reader walkthrough. Semantic landmarks, labels and `aria-*` were added, but no assistive-technology test was done.
- Printing.

## 5. Re-test after the folder restructure (17 Dec 2026, evening)
Changes being tested:
- `pyqs/`, `questions/` and `current-affairs/` moved into `data/`.
- `assets/` moved into `app/assets/`.
- Original source files copied into `sources/`.

| Check | Result |
|---|---|
| Copies in `sources/` are byte-identical to the originals (`cmp`, 117 files) | Pass |
| `scripts/import-legacy.ps1` run on a scratch copy of the project, reading only `sources/` → regenerated files compared by SHA-256 with the project's files | Pass: 117 of 117 identical |
| Engine tests (`tests/tests.html`) | 69 / 69 pass |
| Sweep of 31 routes (library, lessons incl. PYQ tabs, PYQ bank Prelims + Mains, question bank, tests, current affairs incl. weekly roundups, syllabus, search, labs, settings, planner) | 0 error boxes, 0 "undefined"/"NaN", 0 JS errors |
| Question bank count | 4,025 (unchanged) |
| Weekly roundups listed from `data/current-affairs` | 2 weeks (30 Nov and 7 Dec 2026) |
| Icon at `app/assets/icon.svg` served | HTTP 200 |
| Old path `pyqs/bpsc-prelims.js` | 404 (no file left behind) |
| file:// mode (headless Edge): PYQ bank and Bihar-rivers PYQ tab | Render with real 71st CCE questions |
| Browser storage | Empty before and after the test |

## 6. Live site on GitHub Pages (17 Dec 2026)
URL: https://aryan-kumar-22.github.io/Bihar-Exam-Academy-2027/

| Check | Result |
|---|---|
| Pages build | built |
| Sample files over HTTPS (index, core.js, PYQs, a GS lesson, icon, tests page) | HTTP 200 |
| Engine tests on the live site | 69 / 69 pass |
| Sweep of 13 routes (library, lessons, PYQ tab, PYQ bank, tests, current affairs, syllabus, labs, search) | 0 JS errors; all render |
| Question bank | 4,025 questions |
| Issue found | On the very first visit, `/practice` showed "Could not load …" once. That page loads about 110 files at the same time, and over the internet one of them failed briefly. |
| Fix | `BEA.load` now retries a failed file twice (after 0.4 s and 1.6 s) before showing the error. Tested locally: real files load; a missing file still reports "Could not load" after about 2 s and leaves no stray script tags; question bank 4,025. |
| Browser storage | The live-site origin was left empty after testing |
