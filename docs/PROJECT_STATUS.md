# Project status

Last updated: 17 Dec 2026. Published: https://aryan-kumar-22.github.io/Bihar-Exam-Academy-2027/ (repo https://github.com/ARYAN-KUMAR-22/Bihar-Exam-Academy-2027). The project is self-contained; see CHANGELOG.md.

## Academy 2.0 (branch academy-v2, not yet live)
| Phase | State | Evidence |
|---|---|---|
| 1 Audit and protection | Done | AUDIT_REPORT.md; 69/69 engine tests; 176 chapters open; 26 routes render without errors |
| 2 Syllabus, coverage, rubric, validator | Done for readable sources | `content/index/official-syllabus.js`; `scripts/dev/validate-content.js` (0 rule errors); CONTENT_VALIDATION_REPORT.md; `docs/curriculum-matrix.json`; `docs/backlog.json` |
| 3 Learning experience | Done & tested | Five centres, Visualize/Methods tabs, reading time, saved position, arrow keys, code highlighting; all colours are tokens and pass contrast checks in both themes (66/66); the Syllabus page shows each official unit with coverage, gaps and chapter links |
| 4 Benchmark chapters | 5 of 5 done & tested | CPU Scheduling (OS.2): engine-drawn Gantt charts, 34 answers re-checked automatically. Mauryan Empire: extension sections A–I, proxy 67 → 92, real BPSC questions shown with key status. Bihar Rivers: every "verify" figure checked at source, Ramsar list now 6 sites, proxy 85 → 96. Fundamental Rights: sections E–I, proxy 82 → 95, two suspect PYQ keys flagged and no longer scored. DBMS Normalization: 3 new diagrams, 2 new solved examples, a design error in section 2 corrected, proxy 91 → 96 |
| 5 CS expansion | Started | New full chapters Data Converters and Logic Families (STET unit 1 gaps, proxy 98) ALU Design and Microcontrollers (STET unit 2 gaps, proxy 95) Protection, Security and Recovery (STET unit 5 gap, proxy 95) Internet of Things (STET unit 12 gaps, proxy 95), Artificial Intelligence (STET unit 13 gaps, proxy 100) Fundamentals of E-Commerce (STET unit 14, proxy 100), Multimedia (STET unit 15 gaps, proxy 99), Grammars, Normal Forms, PDA, Turing Machines and Undecidability (STET unit 11 gaps, proxy 99) and Server-Side Web Development (STET unit 10 gaps: Node.js, Git, PHP–MySQL, sessions, XML DOM; proxy 99); 226 answers re-checked by engine tests; new converter, ALU/8051, protection, IoT, AI, e-commerce, multimedia, grammar/automata and web tools labs. Remaining STET gaps listed on the Syllabus page and in backlog P2-03 |
| 8 PYQ integrity | Partly done (pulled forward) | Option-order bias fixed (P8-01): right answer in position B fell from 43% to 21.8%; 2 PYQ keys flagged for review (P8-05) |
| 6, 7, 9–11 | Not started | See DEVELOPMENT_ROADMAP.md |

Proxy quality scores (automated, 17 Dec 2026): quick notes average 57 (47 weak, 41 usable), imported chapters 70, DBMS Normalization 96, CPU Scheduling 100, Mauryan Empire 92, Fundamental Rights 95, Bihar Rivers 96. STET CS (reported 2026 syllabus): 6 units covered, 8 partial, 1 missing.

Status words used here:
- **Done & tested**: built and checked in a real browser, or by the automatic tests.
- **Done, not fully tested**: built and loads without errors, but not every path was clicked through.
- **Partial**: works, but content or features are incomplete.
- **Planned**: not started.

## 1. Platform (software)

| Part | Status | Evidence |
|---|---|---|
| App shell, router, light/dark theme, responsive layout | Done & tested | 118-route sweep, no errors; screenshots at 1400 px and 375 px, light and dark |
| Local storage, autosave, backup / restore / reset | Done, not fully tested | Save and reload verified; restore-from-file UI not clicked (needs a file picker) |
| `START.bat` + `scripts/serve.ps1` (local server) | Done & tested | Served every page on http://localhost:5190 |
| Opening `index.html` directly (file://) | Done & tested | Headless Edge rendered a lazy-loaded lesson from file:// |
| Onboarding, dashboard (real data only) | Done & tested | |
| Unified library, 7 academies, path filter | Done & tested | |
| Lesson reader: topic navigation, TOC, bookmarks, notes, highlights, font size, focus mode, level filter, find-in-lesson, mark-as-read, 9 lesson tabs | Done & tested | All 9 tabs checked on 7 chapters of all three kinds |
| Mastery rule (transparent, 4 conditions) | Done & tested | |
| 42 virtual labs | Done & tested | Every lab page loads; engines pass 1230/1230 tests (academy-v2) |
| 150-day planner (4 paths, phases, backlog, shift plan, capacity report) | Done & tested | Day totals checked for all 4 paths (≤ 131 min; full-mock days take the exam length) |
| Spaced repetition 1-3-7-14-30, revision queue | Done & tested | Wrong answer → queue → review moved it to step 1 |
| Question bank (4,025 auto-scored questions) | Done & tested | |
| PYQ bank (1,771 Prelims + 884 Mains BPSC questions) | Done & tested | |
| Mock tests: full STET/TRE/CCE, sectional, chapter, weekly, real past paper, custom, mistakes-only; timer, palette, mark-for-review, Option E, resume, auto-submit | Done & tested | Full mocks built 150 Q each; chapter test scored 5 − 3×⅓ = 4 correctly |
| Results and analytics | Done & tested | |
| Mains answer writing (self-check rubric, no fake grading) | Done, not fully tested | |
| Current affairs: verified-entry form, JSON import/export, imported weekly roundups flagged unverified | Done & tested | |
| Recruitment and eligibility tracker | Done & tested | |
| Syllabus coverage matrix + CSV | Done & tested | |
| Search (titles, then full text and PYQs) | Done & tested | |
| Service worker / installable app | Planned | Not needed for file:// use |

## 2. Content

| Content | Count | Standard reached |
|---|---|---|
| Full chapters written for this platform (benchmarks) | 3: DBMS Normalization (18 topics, 24 solved examples, 25 MCQs, 11 practice problems, 20 flashcards); Fundamental Rights extension (article explorer data for Articles 12–35 + 358–359, 10 topics A–J, 7 solved examples, 25 practice questions, 4 Mains questions with model answers, 20 flashcards); Bihar Rivers & Drainage (9 topics, schematic map, 12 MCQs, 2 Mains questions, 10 flashcards) | 43-point standard (see CONTENT_COMPLETION_REGISTER.md for the check) |
| Imported full chapters (BPSC-Saral) | 86 | Detailed, source-cited; most have linked real PYQs |
| Quick-notes chapters (STET-TRE roadmap) | 88 chapters / 314 topics (the 89th, DB.5, is now covered by the full chapter) | **Below standard**: to be upgraded |
| Real BPSC Prelims PYQs | 1,771 (1,326 with official-key answers) | Verified source |
| Real BPSC Mains PYQs | 884 | Verified source; no model answers |
| STET/TRE question texts | 0 | Not available (counts only) |
| AI-generated practice questions | about 2,700 auto-scored | Labelled as AI-generated |
| Verified current-affairs entries | 0 | The user adds them; nothing invented |

## 3. What is next

See NEXT_STEPS.md. The most important next task is to **upgrade quick-notes CS chapters to full chapters**, numerical subjects first: Digital Logic (number systems, Boolean algebra/K-maps), OS (scheduling, memory, deadlock, disk), Networks (subnetting, error detection), COA, DSA. Then Teaching Aptitude and Language.

## 4. Honest limits

- 300 hours cannot cover every exam fully. The planner shows what does not fit (Planner → "How the plan works").
- Most CS content is still quick notes; mocks for STET/TRE use AI-generated questions.
- The planner's time estimates are planning figures, not measurements.
