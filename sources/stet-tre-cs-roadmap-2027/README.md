# STET + BPSC TRE Computer Science roadmap 2027

An interactive study planner for two Bihar teaching exams:

- **Bihar STET Computer Science (Paper II)**, the eligibility test
- **BPSC TRE Computer Science, Classes 11-12**, the recruitment exam

It is a single HTML page with no build tools or server. Open `index.html` in a browser.

## What is inside

- Chapter-wise master syllabus (23 subjects, 318 topics) with checkboxes and status
- 52-week roadmap from Monday 4 January 2027, at 2 hours a day, with a task for every day: what to study and do in each block, which earlier topics to revise, and a Sunday test
- Lessons for all 318 topics, in roadmap order: every Computer Science subject, Teaching Aptitude and Pedagogy, General Studies, Maths Aptitude, Reasoning, and the Hindi and English language paper. Each has an explanation, a worked example, common traps and a 5-question quiz. Scheme and current affairs lessons teach stable facts and a method; check official sources for the latest figures
- Daily timetable: 75 min Computer Science, 20 min GS/reasoning/maths, 15 min teaching aptitude or TRE language, 10 min revision
- Weekly planner, STET vs TRE comparison, quick notes, practice MCQs
- Tests and mock papers: topic and chapter tests, and timed 150-question STET-pattern (no negative marking) and TRE-pattern (one-third negative, qualifying language part) mocks, with a question palette, mark for review, resume after closing, section-wise scores, accuracy by subject and a review of every wrong answer. About 1,800 questions, all written for the site
- Past-paper counts: the Computer Science questions of 2 real STET 2025 papers and 3 BPSC TRE booklets, sorted by subject; the mocks use these counts to pick how many questions come from each subject
- Mock test tracker, error notebook, spaced revision (3/10/30/60 days), weak-topic list
- Recruitment calendar and resources
- Hindi option: a switch in the top bar shows menus, headings and page intros in Hindi; lessons and questions stay in English
- Hindi–English glossary of 178 Computer Science and teaching terms, with the form used in bilingual papers and the formal Hindi term
- Offline use: save the whole site as one HTML file, or install it as an app from the GitHub Pages address (`manifest.webmanifest`, `sw.js` and icons are in the repo root)
- Progress backup: download or copy your progress and load it on another device

Progress is saved in your browser's LocalStorage (key `govtExamRoadmap2027`). Nothing is sent anywhere.

## About the exam facts

STET and TRE patterns, marks and eligibility come from exam-prep sites' reports of the latest notices (STET 2025, BPSC TRE 4.0 Adv. 14/2026), because the official PDFs could not be read. The site labels them "reported". Always check the latest bulletin on bsebstet.org and the advertisement on bpsc.bihar.gov.in.

## Editing

Edit the files in `src/` (lessons are in `src/lessons_*.js`) and rebuild:

```
python3 src/build.py .
```

- `src/syl.txt`: the syllabus (`#ID|Name|exams|tip`, `@Chapter|difficulty|importance`, `- topic|types`)
- `src/data.js`: exam facts, weekly plan, months, notes, MCQs, resources
- `src/app.html`: layout, styles and logic
