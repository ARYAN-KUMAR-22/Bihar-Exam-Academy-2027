# PYQ verification report

## Summary
| Collection | Questions | Answers | Label in the app |
|---|---|---|---|
| BPSC CCE Prelims (60th–62nd to 71st, 12 papers) | 1,771 | 1,326 from official keys (742 final, 594 provisional — as recorded by BPSC-Saral). 435 have no official key available, 9 were deleted by BPSC, 1 has no key entry: these show **no answer** and are never scored | `PYQ — <exam> Q<n> (<Final/Provisional> key)` |
| BPSC CCE Mains (60th–62nd to 71st) | 884 | None (BPSC publishes no model answers) | Exam · paper · question number |
| STET / TRE question texts | **0** | — | — |
| STET/TRE subject counts (5 real papers) | counts only | — | Shown as counts in CS chapters |
| AI-generated practice | ≈ 2,700 auto-scored + descriptive | Written by AI | `AI-generated practice …` — **never** "PYQ" |

## How the BPSC PYQs were verified (by the BPSC-Saral project)
- Question text was taken from the papers in the E:\BPSC library.
- Answers were taken only from official BPSC answer keys (final where available, otherwise provisional). Official remarks are kept where BPSC gave them.
- The chapter map was assigned by AI and is **not human-checked**. The app shows "(AI-mapped)" next to it.

## Checks done in this project
- The PYQ ids linked from the benchmark chapters were confirmed to exist in the PYQ data:
  - Bihar Rivers: 69th Q88, 69th Q90, 71st Q12, 71st Q117.
  - Fundamental Rights: 69th Q104, 69th Q105, 71st Q63, 70th re-exam Q118 (no key, so shown without an answer); added 66th Q104, 60th–62nd Q125 and Q126, 65th Q7.
- Key review flags (`data/pyqs/pyq-review-flags.js`, an overlay; `bpsc-prelims.js` is not edited). A flagged question is shown with its text, options and the stored key, labelled "key under review", and is **not scored**:

| Question | Key in library | Why flagged | To clear |
|---|---|---|---|
| 60th–62nd CCE Q126 (series D) — rights for citizens but not aliens | Final key: A "I and III" | Art. 14 (I) and Art. 21 (IV) apply to all persons; Arts. 19 (II) and 29 (III) are citizens-only, so D "II and III" | Check the official series-D booklet and the Final key PDF |
| 65th CCE Q7 (series C) — writ called "post-mortem" | Provisional key: D "Quo warranto" | Textbooks call certiorari (C) the curative/post-mortem writ; quo warranto concerns a public office | Check the series-C booklet, the Provisional key and the Final key (Final not in the library) |

Likely cause: question text from a coaching institute's typeset copy, keys matched by question number; a series or option-order mismatch. No wider sweep has been done yet [P8-03].
- Scoring filter: only questions with a numeric answer and status `ok` are scored (`BEA.pyqQuestions`).
- Five-option papers: older BPSC papers use option E as a real answer ("None of the above / More than one of the above"). The 72nd-pattern "Not attempted" option is a separate button in the test player, so the two cannot be confused.

## Why no STET/TRE PYQs
No question texts with official answer keys were available in a reusable form. The earlier project recorded only how many questions each subject had in STET 2025 (two shifts) and TRE 1.0–3.0. Showing AI questions as STET/TRE PYQs would break the user's rule, so none are shown.

## To add real STET/TRE PYQs later
1. Get the official paper and official answer key (bsebstet.org / bpsc.bihar.gov.in).
2. Enter the questions in a new file `data/pyqs/stet-tre-<paper>.js` in the Prelims PYQ format (DATA_SCHEMA.md §4), with `keyType` and `source`.
3. Add them to the pool in `BEA.pyqQuestions` and the PYQ bank page, and update this report.
