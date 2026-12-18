# AI handoff — read this first

You are continuing **Bihar Exam Academy 2027**: a local, offline study platform for one student, Aryan Kumar (B.Tech CSE, graduating 2027, beginner).
- Exams: Bihar STET Paper II CS, BPSC TRE Higher Secondary CS, BPSC CCE (Prelims, Mains, Interview).
- Study time: 2 hours a day for 150 days.
- Language: simple English plus Hinglish.

## Academy 2.0 — current work (read first)
- Aryan asked (17 Dec 2026) for "Bihar Exam Academy 2.0": 11 phases, see MASTER_REQUIREMENTS.md and DEVELOPMENT_ROADMAP.md.
- Work only on branch `academy-v2`; push it as checkpoints. Do not merge to `main` (the live site) without Aryan's yes.
- Task list with acceptance criteria: `docs/backlog.json`. Exact next task: NEXT_STEPS.md (top).
- Dev checks need Node + jsdom (a dev machine or cloud session, not Aryan's PC): see `scripts/dev/README.md`. Run `scripts/dev/validate-content.js` after content changes (must print 0 errors) and `scripts/dev/run-engine-tests.js` (136/136 after the Converters chapter).
- Done so far: Phase 1, Phase 2, Phase 3 part 1, Phase 4 CPU Scheduling (`content/cs/os-cpu-scheduling.js`) and Mauryan Empire extension (`content/gs-plus/anc-mauryas-plus.js`). GS extension pattern: `BEA.reg.extend(id, {note, sources, prereq:[list], outcomes, summaryPoints, topics, practice, flashcards, mains})` plus a `covers:[id]` entry in new-chapters.js; never edit the imported file; `intro.prereq` must be a list. Show real BPSC questions only from data/pyqs with their key status, and never give an answer the library has no official key for. Pattern for numerical CS chapters: put Gantt-like results in engine-drawn blocks (`{t:'gantt', procs, algo, q, expect}`) and add `engine: {procs, algo, q, expect}` to numerical practice items; tests.html re-checks them all ("CPU chapter" group). Reuse the idea for paging, disk and Banker chapters.
- Phase 5 progress: new full chapters `content/cs/dl-converters-families.js` (STET unit 1 gaps) `content/cs/coa-alu-microcontrollers.js` (STET unit 2 gaps: ALU design, 8051) and `content/cs/os-protection-security.js` (STET unit 5 gap). A gap chapter that does not replace a quick chapter uses `subject: 'L-<CODE>'` and `after: '<chapter id>'` in new-chapters.js (no `covers`). Numerical examples carry `engine: {fn, args, expect}` and tests.html re-runs them ("Converters chapter"); a lab is linked to a chapter in `LAB_CHAPTERS` (pages-learn.js). Then set the unit's `maps`/`gaps`/`coverage` in `content/index/official-syllabus.js`.
- Warning: `scripts/import-legacy.ps1` regenerates `content/index/stet-syllabus.js` and would undo the Phase 2 TOC change.
- Exam facts: TRE 4.0 reports conflict; do not resolve by guessing. STET 2026 CS syllabus is "reported" (Adda247), not read from BSEB.

## Hard rules (from the user)
- **Never** modify or delete `D:\bpsc-saral` or `D:\stet-tre-cs-roadmap-2027`. This project no longer needs them: byte-identical copies of the files it used are in `sources/` (do not edit those either).
- **Never** invent PYQs, answers, exam dates, cut-offs or eligibility rules. Label every fact documented / reported / historical / unknown.
- **Never** label AI-generated questions as PYQs.
- **Never** show fake progress or fake grading.
- Do not clear the user's localStorage (`bea2027.v1`). It holds their real progress.
- No paid AI APIs, no CDN scripts. Everything must work offline.
- Test in a background browser tab (tabs_create) and close it afterwards. Do not navigate the browser pane to PDFs.

## Environment
- Windows 11.
- No Node.js and no Python: do **not** add a build step.
- PowerShell 5.1, Git Bash and perl are available. Edge and Chrome are installed.
- Run the app with `START.bat`. It runs `scripts/serve.ps1` on http://localhost:5190; ports 5190–5199 are tried.
- For the Claude browser pane, start the server in the background:

  ```
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts\serve.ps1 -NoBrowser
  ```

  Then open http://localhost:5190 in a new tab.
- Engine tests: http://localhost:5190/tests/tests.html. The page title shows `PASS n/n`. Currently 1355/1355.

## Repository and live site
- Repository: https://github.com/ARYAN-KUMAR-22/Bihar-Exam-Academy-2027 (public, branch `main`).
- GitHub Pages serves `main` from the root: https://aryan-kumar-22.github.io/Bihar-Exam-Academy-2027/. Every push to `main` republishes it within a minute or two.
- Commit as the repo-local identity, which uses GitHub's no-reply email. Never commit secrets. `.gitattributes` keeps files byte-for-byte.
- Online, file names are case-sensitive, so a path must match the file name exactly.

## Architecture in 60 seconds
- `index.html` loads, in order:
  1. `app/js/core.js`: registry, loader, store, router, SRS, mastery.
  2. The small indexes in `content/index/`.
  3. `app/js/content.js`: unified catalogue and lesson loading.
  4. `render.js`: lesson blocks and question cards.
  5. `engines.js`: pure calculation functions.
  6. `labs.js`
  7. `planner.js`
  8. The page files: `pages.js`, `pages-learn.js`, `pages-test.js`.
  9. `boot.js`
- Content files are plain JS that call `BEA.reg.lesson(obj)`, `BEA.reg.data(key, value)` or `BEA.reg.extend(id, ext)`. They are loaded lazily with `BEA.load(path)`.
- Chapter kinds:
  - `full`: new, at the 43-point standard.
  - `imported`: from BPSC-Saral.
  - `quick`: STET-TRE short notes.
- A new full chapter is registered in `content/index/new-chapters.js`:
  - `covers: ['DB.5']` replaces a quick chapter (the quick notes stay available as a summary).
  - `covers: ['pol-fr']` on an imported chapter adds an *extension*: extra topics, practice and Mains.
  - An extension may also add `prereq` (a list), `outcomes`, `summaryPoints` and `pyqIds`.
  - PYQ keys that look wrong go in `data/pyqs/pyq-review-flags.js` (never edit `bpsc-prelims.js`); load PYQs with `BEA.loadPyq()` so flags apply. Flagged questions are shown but not scored.
  - Without `covers`, give `subject` and `after` to create a new chapter.
- Read ARCHITECTURE.md and DATA_SCHEMA.md before you write content.

## How to add the next full chapter (the main remaining work)
1. Copy the structure of `content/cs/dbms-normalization.js`. It has:
   - `intro` (about, why, outcomes, prereq)
   - `topics[{id, title, level 1–3, blocks[]}]`
   - `practice[]` (questions labelled `AI-generated practice`, with `explain`; `why` and `steps` where useful)
   - `flashcards[]`
   - `summary {points, terms, dates}`
   - `formulaSheet`
   - `exam {focus, pyqIds?, note}`
   - `sources[]`
   - `verifiedNote`
2. Add an entry to `content/index/new-chapters.js` with `covers: ['<legacy chapter id>']` (or, for a new chapter that fills a syllabus gap, `subject` + `after`). Legacy ids are `CODE.n`; see `content/index/stet-syllabus.js`.
3. If the chapter has numericals, add or extend an engine in `engines.js`. Add tests for every worked example in `tests/tests.html`, and a lab in `labs.js`.
4. Open the chapter in the browser and check every tab. Run `tests/tests.html`.
5. Update CONTENT_COMPLETION_REGISTER.md, PROJECT_STATUS.md and CHANGELOG.md.

## Exact next task
Upgrade the numerical CS chapters to full chapters, in this order:
1. `DL.1` Number systems
2. `DL.3` Boolean algebra and logic gates (with K-maps)
3. `OS.2` Process management (CPU scheduling)
4. `OS.4` Memory management (paging, page replacement)
5. `OS.3` Synchronization and deadlock (Banker's algorithm)
6. `CN.4` Network layer (IP addressing, subnetting)
7. `CN.3` Data link layer (CRC, Hamming)
8. `COA.3` Memory organization (cache)
9. `COA.5` Pipelining
10. `ALG.2` Searching and sorting
11. `DS.4` Trees

Engines and labs for all of these already exist and are tested; the lesson text is what is missing. See NEXT_STEPS.md for the full list.
