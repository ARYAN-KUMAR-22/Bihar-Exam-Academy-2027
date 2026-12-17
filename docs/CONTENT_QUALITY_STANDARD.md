# Content quality standard (the 43 components)

Every chapter must include the following components **wherever applicable**. These are the user's requirements, in order. The right-hand column says how each one is represented in the lesson data, so a reviewer can check a chapter mechanically.

| # | Component | Where it lives (DATA_SCHEMA.md) |
|---|---|---|
| 1 | Chapter introduction | `intro.about` |
| 2 | Importance of the chapter | `intro.why` |
| 3 | Examination relevance | `intro.why`, `exam.focus` / `exam.prelims` / `exam.mains` |
| 4 | Prerequisite knowledge | `intro.prereq` |
| 5 | Learning objectives | `intro.outcomes` |
| 6 | Basic concepts explained from zero | first topics, `level: 1` |
| 7 | Complete theoretical explanations | topics, `p` blocks |
| 8 | Detailed topic-wise explanations | one `topic` per syllabus line |
| 9 | Subtopic-wise explanations | `h` / `h4` blocks inside topics |
| 10 | Technical terminology | `terms` blocks, `summary.terms` |
| 11 | Simple English explanations | all text: short sentences, plain words |
| 12 | Hinglish explanations for difficult concepts | `hinglish` blocks |
| 13 | Real-life analogies | `callout kind: 'analogy'` |
| 14 | Practical examples | `callout kind: 'example'`, tables of sample data |
| 15 | Diagrams | `svg`, `tree`, `bars` |
| 16 | Flowcharts | `flow` |
| 17 | Tables | `table` |
| 18 | Comparison charts | `table` comparing items |
| 19 | Mathematical formulas | `formula` |
| 20 | Explanation of every formula variable | `formula.vars` |
| 21 | Mathematical derivations where necessary | `steps` / `example.steps` |
| 22 | Step-by-step solving methods | `steps` (method), `example.method` |
| 23 | Fully solved numerical examples | `example` (problem, steps, answer, verify) |
| 24 | Alternative solving methods where applicable | `example.alt` |
| 25 | Examination shortcuts | `example.shortcut`, `callout kind: 'shortcut'` |
| 26 | Limitations of shortcuts | `callout kind: 'limit'` |
| 27 | Common mistakes | `callout kind: 'mistake'`, `summary.mistakes` |
| 28 | Conceptual traps | `callout kind: 'trap'` |
| 29 | Important exceptions | `callout kind: 'exception'` |
| 30 | Frequently tested concepts | `callout kind: 'exam'`, `exam.focus` |
| 31 | Verified previous-year questions where available | `exam.pyqIds` (real BPSC questions only) |
| 32 | Detailed PYQ solutions | official key + BPSC remark; lesson text explains the concept |
| 33 | Easy practice questions | `practice[]` with `difficulty: 'E'` |
| 34 | Moderate practice questions | `difficulty: 'M'` |
| 35 | Difficult practice questions | `difficulty: 'H'` |
| 36 | Practice numericals | `practice` block (problem sets) |
| 37 | Detailed solutions | `explain`, `why[]`, `steps[]`; problem `steps` |
| 38 | Chapter summary | `summary.points` |
| 39 | Short revision notes | Revision tab (`summary`, `formulaSheet`) |
| 40 | Formula sheets | `formulaSheet` |
| 41 | Flashcards | `flashcards[]` |
| 42 | Chapter assessment | Chapter test (auto-built from `practice`) |
| 43 | Source references | `sources[]`, `verifiedNote`, `topic.source` |

## Rules that go with the list
- Use as much text as the subject needs. Do not impose a word limit that leaves explanations incomplete, and do not pad.
- The student must understand **why** a concept works, **how** it works, **where** it is used, and **how exam questions on it are solved**.
- DBMS Normalization (`content/cs/dbms-normalization.js`) is the reference for depth. It covers every concept in the user's list: relational basics, redundancy and the three anomalies, every kind of FD, Armstrong's axioms and derived rules, attribute and FD closure, all key types, prime and non-prime attributes, minimal/canonical cover, 1NF to 5NF, decomposition, lossless join, dependency preservation, denormalization and exam strategy.
- Every numerical worked example in a chapter must be re-checked by an engine test in `tests/tests.html` where an engine exists.
- Practice questions written by AI are labelled "AI-generated practice". Only real questions with official keys may be labelled PYQ.
- "Not applicable" is allowed: a history chapter has no formulas. The completion register records which components apply.
