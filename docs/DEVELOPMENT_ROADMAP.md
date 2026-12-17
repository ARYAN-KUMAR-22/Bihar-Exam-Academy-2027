# Development roadmap — Academy 2.0

Work happens on branch `academy-v2`. `main` (the live site) changes only when Aryan approves. Task detail: `docs/backlog.json`.

| Phase | Goal | State (17 Dec 2026) |
|---|---|---|
| 1 | Audit and protection | Done: AUDIT_REPORT.md, dev harness, 69/69 engine tests |
| 2 | Official syllabi, coverage matrix, quality rubric, validator | Done for what could be read; official STET bulletin and TRE 4.0 advertisement still unread (reports conflict) |
| 3 | Five centres, design system, reader upgrades, no empty tabs | Next |
| 4 | Five benchmark chapters at 90+: DBMS Normalization (review), OS CPU Scheduling (new), Fundamental Rights, Mauryan Empire, Bihar Rivers | After Phase 3 basics |
| 5 | CS expansion: 88 quick chapters to full; numerical methods; STET gaps (E-Commerce, IoT, AI, multimedia, web stack, TOC) | |
| 6 | GS and Bihar expansion (86 imported chapters to 75+) | |
| 7 | Teaching aptitude, language, Mains, interview | |
| 8 | Exam practice: provenance labels, option-bias fix, PYQ clean-up, mocks | Option-bias fix is P0 and may be pulled forward |
| 9 | Adaptive learning: 7 mastery states, SRS, mistake notebook, analytics, planner links | |
| 10 | Final QA | |
| 11 | Deploy (merge to `main`) | Only on Aryan's yes |

Each phase ends with: validator run (`scripts/dev/validate-content.js`, 0 errors), engine tests, route sweep, docs updated, push to `academy-v2`.
