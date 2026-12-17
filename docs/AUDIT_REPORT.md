# Audit report — Bihar Exam Academy 2027 (Phase 1 of Academy 2.0)

Date: 17 Dec 2026. Branch audited: `main` at commit `39ccf6d` (the live GitHub Pages copy). Work continues on branch `academy-v2`; `main` is untouched and serves as the backup.

## How this audit was done

Every number below was measured, not copied from the README or earlier documents.

- **Engine tests:** `tests/tests.html` was run in a simulated browser (Node 22 + jsdom) by `scripts/dev/run-engine-tests.js`. Result: **69 passed, 0 failed**. This confirms the figure in TEST_REPORT.md.
- **App sweep:** `scripts/dev/audit.js` boots the real `index.html` from a local HTTP server in jsdom and does three things:
  - opens all 176 chapters through the app's own `BEA.getLesson`;
  - measures each chapter's text, topics, examples, practice questions, flashcards, diagrams and PYQ links;
  - loads the PYQ files and visits 26 routes.
  - Raw output: `scripts/dev/out/audit.json`.
- **Question bank:** `scripts/dev/audit2.js` builds the full question pool (`BEA.questionPool`) and checks ids, answers, duplicates and answer-position balance.
- **Limits:**
  - jsdom has no layout engine. Visual layout, mobile breakpoints and colour contrast were checked by reading the CSS, not by screenshots.
  - No real browser is installed in this environment, so screenshots must be taken on a real browser later (see KNOWN_ISSUES.md).

## 1. Verified counts

| Item | Earlier claim | Measured | Note |
|---|---|---|---|
| Chapters in the catalogue | 175 | **176** | 89 STET-TRE syllabus chapters + 86 imported + 1 standalone new chapter (Bihar Rivers) |
| Chapters by kind | 3 full / 86 imported / 88 quick | **2 full + 1 extension / 86 imported / 88 quick** | The library page says "2 full" and the README says "3". Both are right in their own way: Fundamental Rights is an *extension* of an imported chapter, not a separate chapter. The two documents should say the same thing. |
| Lesson text, all chapters | — | **≈ 264,700 words** | Quick notes 70,775; imported 183,635; new full 10,260 |
| Virtual labs | 20 | **20** | `BEA.LABS` |
| Engine tests | 69 pass | **69 / 69 pass** | |
| BPSC Prelims PYQs | 1,771 | **1,771** (12 papers) | |
| Prelims PYQs with official keys | 1,326 | **1,326** (742 Final, 594 Provisional) | 435 have no key available; 9 were deleted by BPSC; 1 has no key entry |
| BPSC Mains PYQs | 884 | **884** (10 exams) | No model answers |
| AI-generated auto-scored questions | ≈ 2,700 | **2,699** | 1,777 from the earlier STET-TRE project, 885 from BPSC-Saral, 37 new |
| "Question bank 4,025" (TEST_REPORT) | 4,025 | **4,025** = 2,699 AI + 1,326 keyed PYQs | Consistent |
| STET/TRE question texts | 0 | **0** | Only subject counts from 5 real papers (`data/pyqs/stet-tre-tally.js`) |
| Verified current-affairs entries | 0 | **0** | 2 imported weekly roundups are flagged unverified |
| Service worker / PWA | incomplete | **none** | `manifest.webmanifest` exists; no service worker, so there is no offline caching when the site is used online |

## 2. Content depth (the main problem)

### 2.1 Quick-notes chapters: far below the standard
These are 88 chapters with 314 topics: all of Computer Science except DB.5, plus Teaching Aptitude, Language, light Maths/Reasoning and the quick GS notes.

| Measure | Value |
|---|---|
| Words per chapter (median) | **794** (min 271, max 1,706) |
| Words per topic (average) | **≈ 225**: about four short paragraphs |
| Worked examples, structured | **0** in all 88 chapters. Each topic has one small "x" example rendered as a callout. |
| Flashcards | **0** |
| Diagrams (SVG, flow, tree) | **0**. Some topics have ASCII sketches. |
| Hinglish blocks | **0** |
| Practice | 5 MCQs per topic (1,570 in total), all with a one-line explanation |

By subject (quick notes only):

| Subject | Chapters | Topics | Words | Words per topic |
|---|---|---|---|---|
| Computer Fundamentals | 6 | 25 | 4,951 | 198 |
| Digital Logic | 5 | 21 | 4,331 | 206 |
| COA | 5 | 20 | 4,111 | 206 |
| C | 6 | 23 | 4,771 | 207 |
| OOP | 4 | 19 | 4,614 | 243 |
| Python | 5 | 18 | 3,653 | 203 |
| Data Structures | 6 | 19 | 4,445 | 234 |
| Algorithms | 4 | 13 | 3,301 | 254 |
| Operating Systems | 5 | 19 | 4,689 | 247 |
| DBMS (DB.5 is full) | 7 | 44 | 13,359 | 304 |
| Networks | 5 | 19 | 3,928 | 207 |
| Web | 3 | 10 | 2,161 | 216 |
| Software Engineering | 5 | 14 | 3,309 | 236 |
| Security | 4 | 12 | 2,769 | 231 |
| TOC / Compiler / Discrete Maths | 6 | 14 | 3,541 | ≈ 250 |
| Emerging Tech | 3 | 10 | 2,183 | 218 |
| Teaching Aptitude | 3 | 11 | 3,014 | 274 |
| Language (TRE) | 1 | 2 | 764 | 382 |
| Maths & Reasoning (light) | 4 | 10 | 2,315 | ≈ 230 |

**Example of the gap.** OS.2.4 "CPU scheduling algorithms" (`content/legacy-cs/lessons_os.js`, line 58) has six paragraphs that define FCFS, SJF, SRTF, Priority, RR and multilevel queues. It does not have:
- a Gantt chart;
- a step-by-step method;
- one worked numerical;
- response time worked out;
- tie-breaking rules;
- idle-CPU handling.

Scheduling questions in the exam are numerical, so this topic in its current form cannot prepare a beginner for them. The lab and the engine (`E.schedule`) do exist and pass the Galvin tests, so the lesson text is what is missing.

### 2.2 Imported "detailed" chapters: useful, but not textbook depth
These are 86 chapters from BPSC-Saral (GS, Bihar, maths, Mains).

| Measure | Value |
|---|---|
| Words per chapter (median) | **1,797** (min 1,080 `eco-inflation`, max 4,853 `pol-citizenship`) |
| Diagrams | 497 in total (mostly `cards`, `tree`, `table`) |
| Hinglish blocks | 502 |
| Practice | 1,163 questions (84 have no explanation at all) |
| Flashcards | 1,483 |
| Structured worked examples | **0**: even `gma-arith` and `gma-di` (maths) present no example as a stepwise solution block |

They are better than the quick notes and cite sources. But 1,800 words is a long summary, not a chapter for a beginner. Two examples:
- `anc-mauryas` (a benchmark topic) is **1,651 words**. It needs the Arthashastra, the administration in detail, the Dhamma edicts (rock / pillar / minor), Megasthenes, the economy, art, the decline debate, a Bihar link (Pataliputra) and a map.
- `eco-inflation` is **1,080 words**. It has no CPI/WPI calculation, no worked index-number example and no graph.

### 2.3 New full chapters (the benchmark so far)
| Chapter | Words | Worked examples | Practice | Flashcards | Diagrams | Verdict |
|---|---|---|---|---|---|---|
| DB.5 DBMS Normalization (`content/cs/dbms-normalization.js`) | 8,004 | 35 (24 examples + 11 problems) | 25 | 20 | 1 SVG | Good depth. The reference for CS chapters. |
| Bihar Rivers & Drainage (`content/bihar/bihar-rivers.js`) | 2,256 | 1 | 12 | 10 | 3 (schematic map) | Too short for a benchmark. Needs river-by-river detail (origin, tributaries, length and catchment with sources), floods data with reference years, wetlands, barrages and Mains questions. |
| Fundamental Rights extension (`content/gs-plus/pol-fr-plus.js`) | ≈ 1,450 added | — | 10 | — | 1 tree | Good article explorer. Writs, reasonable restrictions and the 44th Amendment need expanding. |

### 2.4 Missing benchmark chapters
- **Operating Systems: CPU Scheduling**. Only quick notes exist (OS.2, 4 topics, ≈ 990 words).
- **History: Mauryan Empire**. Only the imported 1,651-word chapter exists.

## 3. Numerical methods

Engines and labs exist and are correct for the tested cases. The problem is that the **lessons do not teach the methods**:

| Area | Engine/lab | Taught step by step in a lesson? |
|---|---|---|
| Number systems, complements | yes | No (quick notes only) |
| K-maps | yes | No |
| CPU scheduling | yes | No |
| Page replacement, paging | yes | No |
| Banker's algorithm | yes | No |
| Disk scheduling | yes | No |
| FDs, closure, keys, NF | yes | **Yes** (DB.5) |
| Subnetting, CRC, Hamming, delays | yes | No |
| Cache, EMAT, pipeline, CPU time | yes | No |
| Sorting passes, traversals, AVL, Dijkstra, MST, BFS | yes | No |
| Recurrences, complexity | no engine | No |
| SQL output, relational algebra | no engine | No |
| Serializability (conflict / view) | no engine | No |
| COCOMO, function points, cyclomatic complexity | no engine | No |
| DFA/NFA, FIRST/FOLLOW | no engine | No |
| Programming output prediction (C, Python) | no engine | Partly (single examples) |
| Arithmetic and data interpretation (GS) | no engine | No stepwise worked solutions |

## 4. Questions and PYQs

### 4.1 AI-generated question bank (2,699 auto-scored)
1. **Strong answer-position bias.**
   - Correct option A: 768 (28%); B: **1,164 (43%)**; C: 531 (20%); D: **236 (9%)**.
   - A student who always guesses "B" beats chance. Mock scores are inflated, and the tests teach a bad habit.
   - Fix: shuffle options when a question is shown, keeping the answer mapping (planned in Phase 8; a quick fix is in the backlog).
2. **71 duplicate question texts.** Many are generic stems such as "Which statement is true?" (the options carry the content) and repeats such as "Which protocol is used to send email?".
3. 219 two-option (true/false) questions; 7 five-option questions.
4. 0 answers out of range; 0 duplicate ids.
5. 84 imported practice questions have no explanation.

### 4.2 BPSC Prelims PYQs (`data/pyqs/bpsc-prelims.js`, 1.33 MB)
1. **Subject tags are often wrong.**
   - Examples (all 71st CCE):
     - Q14 (Nagi bird sanctuary) is tagged *Economy*.
     - Q17 (Afrikaners) is tagged *Economy*.
     - Q18 (16th-century stepwell) is tagged *Mental Ability*.
     - Q63 (reasonable restrictions on Fundamental Rights) is tagged *Mental Ability*.
   - A keyword check found 14 constitution/parliament questions tagged as something other than Polity, mostly *Mental Ability*. This suggests the tags came from position ranges in the paper, not from the content.
   - 541 questions carry the catch-all tag "General Studies".
2. **The PYQ → chapter map has gaps.**
   - 268 PYQs are mapped to `current-affairs`, which is not a chapter, so they appear in no lesson.
   - The map is AI-made and labelled as such (`data/pyqs/bpsc-pyq-chapters.js`).
3. **Duplicates:** 9 exact repeats across papers. Examples: 69th Q45 = 68th Q62; four 64th questions reappear as 65th Q60–Q76. Repeats are real exam data, but the bank should show them as "repeated in" rather than twice.
4. 1,191 questions have 5 options (A–E); old papers use E as a real answer. 580 have 4.
5. Keys and statuses are consistent: every scored question has `status: ok` and a numeric answer.

### 4.3 STET/TRE
- No question texts are stored.
- `data/pyqs/stet-tre-tally.js` points to two STET 2025 Paper II CS papers (Adda247 copies described as official papers) and TRE 1.0–3.0 booklets (Prepp-hosted scans). These are possible sources for verified question text in Phase 8. Each must be checked against an official answer key before any answer is marked.

### 4.4 Mains
- 884 questions with paper, section and marks.
- No model answers, directive-word analysis or answer outlines exist yet.

## 5. Functionality

| Check | Result |
|---|---|
| Boot and 26 main routes (dashboard, planner, revision, library + 7 academies, labs, practice, PYQ, tests, test builder, mains, analytics, syllabus, current affairs, recruitment, notes, settings, search) | All render. No "undefined", "NaN" or error boxes. 0 JS errors (the unknown route correctly shows "Page not found") |
| All 176 chapters open through `getLesson` | 176 / 176, 0 errors |
| Startup script loading | Fixed on `main` in 39ccf6d (ordered loader with retries) |
| Default profile name | Fixed in 39ccf6d (empty) |
| Mastery | Rule is transparent (read all + ≥80% attempted + ≥75% accuracy + one spaced revision). Opening a chapter shows "Started", not mastery. The 7-state model the user asked for (Not started → … → Mastered / Revision required) does not exist yet. |
| Mistake notebook | Wrong answers enter the SRS queue. There is no notebook view with categories, the student's answer or a "test my mistakes" button. A "mistakes-only" test type exists. |
| Planner | 4 paths, 150 days, backlog, capacity report. Tasks link to chapters, not to individual lessons and learning objectives. The combined path leaves ≈ 10 h of mandatory topics unscheduled (NEXT_STEPS.md). |
| PWA | No service worker. Offline use works only through the local copy (START.bat / file://). |
| Local server | `START.bat` + `scripts/serve.ps1` are Windows-only. That matches the user's Windows PC; there is no Linux/macOS equivalent (any static server works). |

## 6. Information architecture and UI

The navigation has 22 flat links in three groups (Learn / Practise / Track). It does not follow the five centres the user asked for (Study Room, Knowledge Library, Problem Solving Academy, Examination Centre, Revision & Progress).

Missing destinations:
- a Problem-Solving Academy (numerical methods by type, formula library, worked-example index);
- a formula book;
- a mistake notebook;
- exam-specific hubs (STET / TRE / Prelims / Mains / Interview).

Lesson reader (`app/js/pages-learn.js`):
- **Already present:**
  - 3-column layout (chapter navigation / text / table of contents);
  - breadcrumbs, bookmarks, notes and highlights;
  - font size, focus mode, level filter and find-in-lesson;
  - mark-as-read;
  - tabs that are hidden when empty for examples, flashcards and Mains.
- **Missing:**
  - previous / next topic buttons at the end of a topic;
  - estimated reading time per topic;
  - saved scroll position;
  - collapsible navigation on desktop;
  - the right column has no reading progress, revision status or related topics;
  - the "PYQs", "Revision notes" and "Chapter test" tabs are shown even for chapters with no PYQs or practice;
  - no maths typesetting beyond HTML sub/sup; no code highlighting.

CSS (`app/css/app.css`, 256 lines):
- **Good:**
  - a coherent token system with light and dark themes;
  - no gradients;
  - reduced-motion support and print styles.
- **Gaps:**
  - only 3 breakpoints (1180, 900, 520 px);
  - there is no type scale token set and no spacing scale;
  - the table of contents is hidden below 1180 px with no replacement on tablets;
  - mobile reading needs a sticky topic switcher;
  - not verified in a real browser in this session.

Accessibility (from the markup):
- **Present:** skip link, landmarks, `aria-current`, labelled search and focus-visible styles.
- **Missing or untested:**
  - not tested with a screen reader;
  - flowchart SVG arrows are `aria-hidden` and have no text alternative beyond the node labels;
  - the colour-only bars in `bars` blocks have no text alternative except the value.

## 7. Performance

| Load | Size |
|---|---|
| Always loaded (code + indexes) | ≈ 400 KB (core, pages, engines, labs, indexes incl. 53 KB GS index, 28 KB syllabus) |
| PYQ bank / Prelims test | 1.33 MB Prelims + 0.77 MB Mains + 0.07 MB map ≈ **2.2 MB per visit**, no caching layer beyond the browser cache |
| Question bank page | ≈ 110 files in parallel (all lesson files), the cause of the earlier "Could not load" |
| `sources/` (5.9 MB) | Published to GitHub Pages but never loaded by the app. It duplicates the PYQ JSON. Harmless for users, but it doubles the repository size. Keep it (provenance), but it could move out of the published tree later. |

## 8. Official syllabus and eligibility

`docs/OFFICIAL_SYLLABUS_REGISTER.md` is honest. Neither the STET nor the TRE official syllabus PDF has been read; the CS outline is "reported". The CCE facts were read from the 72nd advertisement by the earlier project. Phase 2 re-checks these against primary sources.

## 9. Priorities that follow from this audit

1. **Content depth, CS first.** 88 quick chapters, about 225 words per topic, no worked numericals. Each numerical topic needs the method, 3 graded worked examples and practice with full solutions (Phase 4–5).
2. **Two missing benchmarks.** CPU Scheduling and Mauryan Empire need writing. Bihar Rivers needs expanding (Phase 4).
3. **Question integrity:**
   - shuffle options to remove the B-bias;
   - remove or merge duplicates;
   - re-tag PYQ subjects;
   - give the 268 "current-affairs" PYQs a home.
4. **Navigation:**
   - the five learning centres;
   - a Problem-Solving Academy and formula book;
   - a mistake notebook;
   - previous/next in the reader.
5. **Syllabus verification** against official PDFs, and a machine-readable coverage matrix.
6. **PWA/offline** for the online copy.

## 10. Files with evidence

| What | File |
|---|---|
| Raw measurements | `scripts/dev/out/audit.json` |
| Test harness | `scripts/dev/harness.js`, `scripts/dev/run-engine-tests.js`, `scripts/dev/audit.js`, `scripts/dev/audit2.js` |
| Quick-notes CS text | `content/legacy-cs/lessons_*.js` |
| Imported chapters | `content/gs/*.js` |
| PYQs and map | `data/pyqs/bpsc-prelims.js`, `data/pyqs/bpsc-pyq-chapters.js` |
| Reader | `app/js/pages-learn.js` (`reader()`, `VIEWS`) |
| Mastery and SRS | `app/js/core.js` (`BEA.mastery`, `BEA.srs*`) |
