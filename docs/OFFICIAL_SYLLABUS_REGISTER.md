# Official syllabus register

What is known about each official syllabus, how it was checked, and how sure we are.

Machine-readable version: `content/index/official-syllabus.js` (units, mapped chapters, gaps). `scripts/dev/validate-content.js` checks every mapping against the live catalogue and writes the coverage table into CONTENT_VALIDATION_REPORT.md and `docs/curriculum-matrix.json`.

Last research: 17 Dec 2026.

Status words:
- **documented**: read from an official document (by this project or by the earlier BPSC-Saral project, which kept the PDF).
- **reported**: from exam-prep or news reports of an official notice.
- **unknown**: not announced or not verifiable.

## Bihar STET Paper II — Computer Science (BSEB)
| Item | Status | Detail |
|---|---|---|
| Official syllabus PDF | not read | bsebstet.org showed only STET 2025 items on 17 Dec 2026 (application, admit card, objection notice, result) and no syllabus PDF. |
| 2026 Computer Science syllabus | reported | Adda247 publishes a 15-unit list and says BSEB released it for STET 2026: 1 Digital Logic, 2 Computer Organization & Architecture, 3 Programming & Data Structures, 4 Algorithms, 5 Operating System, 6 DBMS, 7 Computer Networks, 8 Software Engineering, 9 OOP, 10 Web-Based Application Development, 11 Theory of Computation, 12 IoT, 13 Artificial Intelligence, 14 Fundamentals of E-Commerce, 15 Multimedia. Pattern on the same page: CBT, 150 min, CS 100 + Teaching Art & Skills 50, no negative marking. |
| Coverage against the 15 units | checked | 6 units covered, 8 partial, 1 missing (E-Commerce). Gaps per unit are listed in `official-syllabus.js` and the validation report. Theory of Computation is now marked as in the syllabus for STET (was provisional). |
| Syllabus outline used | reported | 22 subjects, 89 chapters, 318 topics in `content/index/stet-syllabus.js`. Built by the earlier project from reported syllabi and 5 real papers. Each subject is marked `~` (reported as in the syllabus) or `*` (provisional: commonly relevant, not confirmed). |
| Provisional subjects | reported | Compiler Design and Discrete Mathematics are not among the 15 reported units; they stay as optional support chapters. Several subjects are provisional for TRE (see the matrix). |
| Pattern | reported | 150 Q, 150 marks, 150 min; CS ≈ 100 + teaching aptitude/general ≈ 50; no negative marking (STET 2025). |
| Where to verify | — | bsebstet.org, next STET bulletin |

## BPSC TRE — Higher Secondary (Classes 11–12) Computer Science
| Item | Status | Detail |
|---|---|---|
| Official syllabus | not read | bpsc.bihar.gov.in advertisement and syllabus tables load dynamically and showed no records or PDF links to the fetch tool on 17 Dec 2026. A Testbook-hosted copy of the TRE 4.0 advertisement was in a legacy Hindi font and mostly unreadable; Computer Science did not appear in its readable subject table. |
| Pattern (TRE 4.0) | reported, **conflicting** | Testbook: one paper, Language 30 (qualifying) + GS 40 + CS 80 = 150 Q, 2 h 30 min, −1/3 per wrong answer. PW, mytestseries and teachingpariksha: two stages (Prelims of that shape, then Mains); PW also reports −1/3 for an unanswered question; mytestseries says Mains has no negative marking. Not resolved; the mock test keeps the single-paper pattern and says so. |
| Eligibility for CS (11–12) | reported, **conflicting** | Adda247: B.E./B.Tech CS/IT, B.Sc CS, BCA, MCA, Master’s CS or NIELIT A level + STET Paper II; B.Ed only where the notification asks for it. Testbook gives the general Classes 11–12 rule as Master’s + B.Ed + STET. Unconfirmed. |
| CS syllabus used | reported | The same CS outline as STET (shared lessons), marked per subject for TRE. |
| Where to verify | — | bpsc.bihar.gov.in → Advertisements (TRE 4.0: Adv. 14/2026 or 15/2026; sources differ). |

## BPSC CCE (72nd)
| Item | Status | Detail |
|---|---|---|
| Prelims syllabus and pattern | documented | 150 Q, 2 h, screening only; wrong −1/3; no bubble −1/3; Option E ("Not attempted") 0. Read from the 72nd advertisement by the BPSC-Saral project. |
| Mains | documented | General Hindi 100 (qualifying 30%); GS I 300; GS II 300; Essay 300; Optional = 100-MCQ qualifying paper. |
| Interview | documented | 120 marks; about 2.5× vacancies called. |
| Curriculum used | documented + teacher judgement | The BPSC-Saral curriculum (`content/index/gs-index.js`): subjects → units → 86 chapters, mapped to the syllabus areas. |
| Exam date | unknown | Prelims postponed twice; new date not confirmed as of 17 Dec 2026. |

## How to update this register
When a new official notice appears:
1. Read the PDF itself (not a news report).
2. Update `content/index/exams.js` (facts with status) and this file.
3. If the syllabus changed, update `content/index/stet-syllabus.js` or the GS index, and the coverage matrix will follow automatically.
4. Record the change in CHANGELOG.md with the notice number and date.
