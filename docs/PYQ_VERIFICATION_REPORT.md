# Previous papers and answer keys

Of 1,771 CCE Prelims items, 1,464 can be scored. There are 292 without a matched key, 13 deleted by the commission and two review exclusions. The 70th re-exam series is unknown. The cancelled 67th paper is not scored. The 884 Mains items are writing prompts.

The series-specific overlay uses printed question numbers, including gaps in the imported question bank. Matching letters cannot guarantee that every third-party transcription preserves the original option order.

| Paper | Series | BPSC source |
|---|---|---|
| 65th CCE Prelims | C | [Provisional](https://bpsc.bihar.gov.in/Archive/2019/65CCE-%28Pre%29-Answer-Key-GS-For-Invitation-of-Objection.pdf) |
| 66th CCE Prelims | A | [Final](https://bpsc.bihar.gov.in/Archive/2021/NB-2021-03-24-02.pdf) |
| 67th CCE Prelims (Re-exam) | B | [Final](https://bpsc.bihar.gov.in/Archive/2022/NB-2022-11-17-02.pdf) |
| 69th CCE Prelims | A | [Final](https://bpsc.bihar.gov.in/Archive/2023/NB-2023-10-28-03.pdf) |
| 70th CCE Prelims | E | [Final](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/NB-2025-01-17-02.pdf) |
| 71st CCE Prelims | E | [Final](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/31-10-25-3-Final-Answer-Key-71st-CCE-Pre_BPSC-20251031-bmkwic.pdf) |

The final keys changed four previously keyed items on the 66th paper and eight on the 67th re-exam. The 70th original paper now has 140 scoreable items. The 65th key remains provisional. Older papers retain their imported provenance.

## Checks done in this project
- The PYQ ids linked from the benchmark chapters were confirmed to exist in the PYQ data:
  - Bihar Rivers: 69th Q88, 69th Q90, 71st Q12, 71st Q117.
  - Fundamental Rights: 69th Q104, 69th Q105, 71st Q63, 70th re-exam Q118 (no key, so shown without an answer); added 66th Q104, 60th–62nd Q125 and Q126, 65th Q7.
- Key review flags (`data/pyqs/pyq-review-flags.js`, an overlay; `bpsc-prelims.js` is not edited). A flagged question is shown with its text, options and the stored key, labelled "key under review", and is **not scored**:

| Question | Key in library | Why flagged | To clear |
|---|---|---|---|
| 60th–62nd CCE Q126 (series D) — rights for citizens but not aliens | Final key: A "I and III" | Art. 14 (I) and Art. 21 (IV) apply to all persons; Arts. 19 (II) and 29 (III) are citizens-only, so D "II and III" | Check the official series-D booklet and the Final key PDF |
| 65th CCE Q7 (series C) — writ called "post-mortem" | Provisional key: D "Quo warranto" | Textbooks call certiorari (C) the curative/post-mortem writ; quo warranto concerns a public office | Check the series-C booklet, the Provisional key and the Final key (Final not in the library) |

Likely cause: question text from a coaching institute's typeset copy, keys matched by question number; a series or option-order mismatch. The two flagged entries remain excluded.
- Scoring filter: only questions with a numeric answer and status `ok` are scored (`BEA.pyqQuestions`).
- Five-option papers: older BPSC papers use option E as a real answer ("None of the above / More than one of the above"). The 72nd-pattern "Not attempted" option is a separate button in the test player, so the two cannot be confused.


## Teacher papers

The offline checker uses Q71–150 from the [BPSC TRE 3.0 final Computer Science key](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/NB-2024-10-17-26.pdf). It handles four booklet sets separately. [Set E booklet](https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/QuestionBooklets/NB-2024-08-09-49.pdf#page=22). Topic links and worked hints are study aids. The checker reports counts without predicting marks.

The 16 original unscored STET exercises use topics from Q1–8 of the 3 and 4 November 2025 second-shift copies linked in the app. Candidate choices were not used as answer keys.
