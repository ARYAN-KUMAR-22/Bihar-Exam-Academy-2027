# Official syllabus register

What is known about each official syllabus, how it was checked, and how sure we are.

Status words:
- **documented**: read from an official document (by this project or by the earlier BPSC-Saral project, which kept the PDF).
- **reported**: from exam-prep or news reports of an official notice.
- **unknown**: not announced or not verifiable.

## Bihar STET Paper II — Computer Science (BSEB)
| Item | Status | Detail |
|---|---|---|
| Official syllabus PDF | not read | Neither this project nor the earlier STET-TRE project read the official PDF (that project notes the official PDFs could not be read). |
| Syllabus outline used | reported | 22 subjects, 89 chapters, 318 topics in `content/index/stet-syllabus.js`. Built by the earlier project from reported syllabi and 5 real papers. Each subject is marked `~` (reported as in the syllabus) or `*` (provisional: commonly relevant, not confirmed). |
| Provisional subjects | reported | Theory of Computation, Compiler Design, Discrete Mathematics (STET); several subjects are provisional for TRE (see the matrix). |
| Pattern | reported | 150 Q, 150 marks, 150 min; CS ≈ 100 + teaching aptitude/general ≈ 50; no negative marking (STET 2025). |
| Where to verify | — | bsebstet.org, next STET bulletin |

## BPSC TRE — Higher Secondary (Classes 11–12) Computer Science
| Item | Status | Detail |
|---|---|---|
| Official syllabus | not read | BPSC syllabus page listed in the exams register. |
| Pattern (TRE 4.0) | reported | Language 30 (qualifying) + GS 40 + CS 80 = 150 Q, 150 min, −1/3 per wrong answer. |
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
