# Data schema

## 1. Lesson object (`BEA.reg.lesson`)
```js
{
  id: 'cs-dbms-normalization', title: '…', kind: 'full' | 'imported',
  verifiedNote: 'how the chapter was checked',
  intro: { about, why, outcomes: [..], prereq: [..] },
  topics: [ { id: 'n1', title: '1. …', level: 1|2|3, source?: '…', blocks: [Block, …] } ],
  practice: [ Question, … ],
  mainsPractice?: [ Question(type 'mains'), … ],
  flashcards: [ { q, a } ],
  summary: { points: [..], terms?: [[term, meaning]], dates?: [[date, event]], mnemonics?: [..], mistakes?: [..] },
  formulaSheet?: [ [name, formula] ],
  exam: { prelims?: [..], mains?: [..], focus?: [..] | '…', pyqIds?: ['71stcceprelims-q12', …], note?: '…' },
  sources: [ { label, path? } ]
}
```
`level`: 1 = Foundation, 2 = Exam level, 3 = Advanced.

## 2. Block types (`t`)
| t | Fields |
|---|---|
| `h`, `h4`, `p`, `hinglish` | `text` (light markup: `**bold**`, `*em*`, `` `code` ``, `_{sub}`, `^{sup}`) |
| `list` | `items[]`, `ordered?`, `title?` |
| `table` | `head[]`, `rows[][]`, `title?` |
| `timeline` | `items[[date, event]]` |
| `callout` | `kind`, `title?`, `text` |
| `terms` | `items[[term, meaning]]` |
| `cards` | `items[{icon, title, text}]` |
| `flow` | `nodes[{id, text, kind?}]`, `edges[[from, to, label?]]`, `title?` |
| `tree` | `root{text, note?, children[]}`, `title?`, `caption?` |
| `bars` | `items[{label, parts[[name, value]], note?}]`, `title?`, `unit?`, `caption?` |
| `formula` | `html` (trusted, from this project only), `name?`, `vars[[symbol, meaning]]?` |
| `code` | `lang`, `code`, `title?` |
| `svg` | `svg` (trusted), `title?`, `caption?` |
| `example` | `n`, `level`, `title`, `problem`, `recognise?`, `method?`, `steps[]`, `answer`, `verify?`, `alt?`, `shortcut?` |
| `steps` | `items[]`, `title?` |
| `check` | `id`, `q: Question` (a quick self-check; not recorded) |
| `lab` | `lab` (lab id), `preset?`, `name?`, `text?` |
| `practice` | `items[{q, hint?, steps[], answer, difficulty}]`, `title?` |

Callout `kind` is one of: `fact`, `exam`, `bihar`, `warn`, `tip`, `source`, `example`, `trap`, `shortcut`, `limit`, `analogy`, `why`, `mistake`, `exception`, `recognise`.

## 3. Question
```js
{ id, type: 'mcq'|'tf'|'multi'|'ar'|'match'|'short'|'mains',
  q, options?: [..], answer: index | [indexes] | null, explain?, why?: [per-option reason], steps?: [..],
  hint?, formula?, difficulty?: 'E'|'M'|'H', topicId?, passage?,
  label: 'AI-generated practice' | 'PYQ — <exam> Q<n> (<keyType> key)' | …,
  modelAnswer?, points?: [..], marks?, words? }
```
- When a lesson loads, ids are prefixed with the chapter id: `DB.5:p1`, `pol-fr:fr3`.
- Quick-notes question ids look like `DB.5.1#2`.
- Bank question ids: `bank:<n>`. PYQ ids: `pyq:<pyq id>`.

## 4. PYQ record (`pyq-prelims`)
`{ id: '71stcceprelims-q12', exam, year, examDate, qno, series, q, options[4–5], answer: index|null, keyType: 'Final'|'Provisional'|null, status: 'ok'|'official-key-not-available'|'deleted-by-bpsc'|'no-key-entry', subject, source, officialRemark? }`

Mains record (`pyq-mains`): `{ id, exam, year, paper, code, section, n, q, marks, parts[{l, t, marks}] }`.

## 5. Stored state (`localStorage['bea2027.v1']`, v = 1)
| Key | Shape |
|---|---|
| `profile` | `{name, start: 'YYYY-MM-DD'|null, path: 'combined'|'stet'|'tre'|'cce', dailyMin}` |
| `progress[lessonOrChapterId]` | `{opened, last, read: {topicId: ts}, completed?, sec, nTopics, qTotal}`; the quick view of a full chapter uses `<id>~quick` |
| `attempts[]` | `{qid, ok, ts, d, lesson?, subject?, src, sec?, self?}` (max 20,000) |
| `srs[itemId]` | `{kind: 'question'|'card'|'lesson', ref, step, due, added, lapses, last?, lastGrade?, retired?}`; ids `q:<qid>`, `c:<chapter>:<n>`, `l:<chapter>` |
| `tests[]` | result records (question text kept for the last 25 tests) |
| `activeTest` | test in progress: `{id, title, kind, scheme, qs[], resp[], marked[], visited[], times[], cur, elapsed, dur}` |
| `bookmarks`, `notes`, `highlights` | per lesson |
| `plan` | `{done: {'<path>:<taskId>': ts}}` |
| `study` | `{'YYYY-MM-DD': seconds}` |
| `mains` | saved answers `{q, text, words, rubric{}, secs, ts, pid?}` |
| `ca[]` | user-added verified current-affairs entries |
| `recruit` | `{examId: {status, note}}` |
| `settings` | `{theme, font, srsSteps[], level}` |

## 6. Current-affairs entry (form, import and `data/current-affairs/manual-entries.js`)
`{ id, date, category, title, source (required), background, explain, relevance, facts[], chapter, mcq?{q, options, answer}, mains }`
