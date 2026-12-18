# Master requirements — Bihar Exam Academy 2.0

Source: Aryan's "Bihar Exam Academy 2.0" brief (17 Dec 2026). This file restates it as checkable requirements. Task-level tracking is in `docs/backlog.json`.

## Student
- Beginner; 2 hours a day for 150 days (≈ 300 hours); simple English with Hinglish for hard ideas; Windows laptop; no Node or Python on his PC.
- Exams: Bihar STET Paper II Computer Science; BPSC TRE Classes 11–12 Computer Science; BPSC CCE (Prelims, Mains, Interview).

## Platform rules
- R1 Static site on GitHub Pages; no build step; works offline; no CDN scripts; no paid API or AI subscription for normal use.
- R2 Work on branch `academy-v2`; never push untested changes to `main`; deploy only when Aryan authorises it.
- R3 Keep learning progress (`localStorage['bea2027.v1']`) compatible; back up before any migration.
- R4 No competing project folders; do not delete original resources (`sources/` stays byte-identical).
- R5 No non-functional buttons; no placeholder content counted as complete; no empty tabs.

## Content rules
- C1 Every official syllabus topic is taught (see OFFICIAL_SYLLABUS_REGISTER.md and `content/index/official-syllabus.js`).
- C2 Quick notes are not acceptable as main learning content; chapters reach 75+ on the rubric (CONTENT_QUALITY_STANDARD.md); benchmarks 90+.
- C3 Lesson sections: Learn, Visualize, Methods, Solved examples, Practice, PYQs, Assessment, Revise.
- C4 Numerical answers always come with steps; every numerical type has a method and verified worked examples.
- C5 Never fabricate official information, PYQs or statistics; label facts documented / reported / historical / unknown; label questions verified / reconstructed / generated / mock.
- C6 Accuracy over speed; sources named for every chapter.

## Learning experience
- L1 Five centres: Study Room, Knowledge Library, Problem Solving Academy, Examination Centre, Revision & Progress.
- L2 Design system; three-column reader with prev/next, font size, focus mode, search, reading time, saved position, bookmarks, notes, maths and code rendering.
- L3 Mastery states: Not started, Learning, Learned, Practised, Proficient, Mastered, Revision required; SRS at 1/3/7/14/30 days; mistake notebook; analytics from real attempts only.
- L4 150-day planner linked to lessons; mocks with the correct duration, marks and negative marking for each exam.

## Documents to keep current
AUDIT_REPORT, MASTER_REQUIREMENTS, PROJECT_STATUS, DEVELOPMENT_ROADMAP, ARCHITECTURE, OFFICIAL_SYLLABUS_REGISTER, CURRICULUM_COVERAGE, CONTENT_QUALITY_STANDARD, CONTENT_COMPLETION_REGISTER, CONTENT_VALIDATION_REPORT, SOURCE_REGISTER, PYQ_VERIFICATION_REPORT, TEST_REPORT, KNOWN_ISSUES, NEXT_STEPS, CHANGELOG, AI_HANDOFF, plus `backlog.json` and `curriculum-matrix.json`.
