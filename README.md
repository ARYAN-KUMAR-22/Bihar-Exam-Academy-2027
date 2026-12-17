# Bihar Exam Academy 2027

An offline study platform for Bihar STET Paper II (Computer Science), BPSC TRE 11–12 (Computer Science) and BPSC CCE. It is planned around 2 hours a day for 150 days.

## Use it online
- Live site: https://aryan-kumar-22.github.io/Bihar-Exam-Academy-2027/
- Source code: https://github.com/ARYAN-KUMAR-22/Bihar-Exam-Academy-2027

The online copy keeps your progress in that browser only. Progress does not move between the online copy and the local copy; use Settings → Backup / Restore to carry it over.

## Start (offline, on this PC)
- Double-click `START.bat`. It runs a small local server at http://localhost:5190 and opens your browser.
- If that fails, open `index.html` directly. Everything except some downloads works this way.
- Nothing to install. No internet needed. Your progress is saved in your browser; use Settings → Backup to save a copy.

## What is inside
- **Library:** 175 chapters across seven academies (CS, GS, Bihar, Maths & Reasoning, Teaching Aptitude, Language, Mains & Interview):
  - 3 new full benchmark chapters;
  - 86 detailed imported chapters;
  - 88 quick-notes chapters, still to be upgraded.
- **Lesson reader:** topics, examples, practice, PYQs, revision, flashcards, Mains, assessment and notes.
- **20 virtual labs:** number systems, K-map, scheduling, paging, banker, disk, normalization, subnetting, CRC/Hamming, sorting, trees and more.
- **Planner:** 150 days, four paths (Combined/STET/TRE/CCE). Spaced revision at 1-3-7-14-30 days.
- **Questions:**
  - 1,771 real BPSC Prelims PYQs (1,326 with official keys) and 884 Mains PYQs.
  - About 2,700 AI-generated practice questions, always labelled as such.
- **Mock tests:** timer, palette, negative marking, Option E, results analysis.
- **Other pages:** answer writing, current affairs (verified entries you add), recruitment tracker, syllabus coverage matrix.

## Folder structure
```
index.html  START.bat  manifest.webmanifest  README.md
app/        code: css/, js/ (core, content, render, engines, labs, planner, pages*, boot), assets/
content/    lessons: index/ (always loaded), cs/ bihar/ gs-plus/ (new full chapters), gs/ (imported), legacy-cs/ (quick notes)
data/       pyqs/, questions/, current-affairs/
sources/    byte-identical copies of the original files (not loaded by the app; used by scripts/import-legacy.ps1)
scripts/    serve.ps1 (local server), import-legacy.ps1 (rebuilds content/ and data/ from sources/)
tests/      tests.html (engine tests)
docs/       project documents
```
The folder is fully self-contained. It does not need `D:\bpsc-saral` or `D:\stet-tre-cs-roadmap-2027`, and it can be moved or copied anywhere.

## Engine tests
Open http://localhost:5190/tests/tests.html. Result: 69/69 pass.

## Documents
See `docs/`. Start with:
- `PROJECT_STATUS.md`
- `AI_HANDOFF.md`
- `TEST_REPORT.md`

## Honesty notes
- Exam facts are labelled documented / reported / unknown. Always confirm on bsebstet.org and bpsc.bihar.gov.in.
- No STET/TRE question texts are included, because none were available with official keys.
- 300 hours cannot cover all three exams completely; the planner shows what does not fit.
