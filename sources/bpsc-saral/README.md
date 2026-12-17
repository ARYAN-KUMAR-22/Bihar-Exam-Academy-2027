# BPSC Saral – Digital Classroom

A personal BPSC CCE learning platform built from the study library in `E:\BPSC`.
Lessons, PYQs, tests, revision, search and progress all live inside the website; the original PDFs are only optional references.

- **Online copy:** https://aryan-kumar-22.github.io/bpsc-saral-site/ (same app without the PDF library).
- **Works offline and installs like an app** on phone or computer (Settings → Install & offline use).
- **Sync across devices** through your own secret GitHub Gist (Settings → Sync across devices).

## How to run

**Easiest:** double-click `Start BPSC Saral.cmd` in this folder. It opens http://localhost:5180 in your browser. Keep the black window open while studying.

From a terminal in `E:\BPSC\09_Platform`:

```
npm install          # first time only (already done)
npm run dev          # development server with live reload – http://localhost:5180
npm run build        # production build into dist/
npm start            # serve the production build – http://localhost:5180
```

Your progress (completed lessons, answers, tests, flashcards, notes, highlights, bookmarks, plan, current affairs) is saved in the browser for `localhost:5180`.
Use **Settings → Download backup** every week, or turn on sync.

Checks before you finish a change: `npx tsc --noEmit` and `node tools/validate-lessons.mjs`.

## Online copy, offline use and sync

**Publishing.** Merging into `main` publishes the online copy automatically (`.github/workflows/deploy.yml`):
it type-checks, builds with `VITE_SITE=1` (hides the PDF links) and pushes only the built files to the public repo
`ARYAN-KUMAR-22/bpsc-saral-site`, which GitHub Pages serves. This needs a one-time secret: a fine-grained token with
*Contents: Read and write* on `bpsc-saral-site` only, saved in this repo as the Actions secret `SITE_DEPLOY_TOKEN`.
Without it the job builds and publishes nothing. `tools/deploy-site.ps1` still works for publishing by hand from Windows.
Every pull request and branch push is checked by `.github/workflows/ci.yml` (type check and both builds).

**Fast loading.** The first screen loads about 120 kB (compressed). Each lesson, the PYQ bank and the Mains PYQs load
only when a page needs them (`ensure([...])` in `src/lib/content.ts`, `<Need parts>` in `src/components/Need.tsx`).
A small index of all lessons (titles, topics, counts) is built into the first file by the `virtual:lesson-index`
plugin in `vite.config.ts`.

**Offline.** The build writes `sw.js` from `pwa/sw-template.js`. Pages you open are kept on the device; Settings can
download everything at once. `public/manifest.webmanifest` and `public/icons/` make the site installable. Offline use
needs https, so it works on the online copy, not on `localhost` during development.

**Sync.** Settings → *Sync across devices*: paste a GitHub token with only the *gist* permission. The app keeps a
secret gist named "BPSC Saral sync" in your account and merges it with each device (`src/lib/sync.ts`): changes on one
device win, deletions carry over, and if both devices changed the same note the newer edit is kept. A secret gist is
unlisted, not locked: anyone with its exact link can read it. Note pictures, note history and display settings
(theme, font size, language) stay on each device.

## Features

| Area | What it does |
|---|---|
| Course | The 6-month day-by-day course: each day's lessons, tests and Mains writing, with ticks and scores |
| Dashboard | Syllabus %, subject progress, today's study time vs target, weekly chart, accuracy, weak/strong subjects, revision due, recent activity, continue-learning button |
| Subjects | Subject → Unit → Chapter tree from the BPSC syllabus areas; each chapter shows *Full chapter*, *Quick lesson* or *Not written yet* |
| Course player (`/learn/...`) | Left: subject/chapter/topic navigation with ticks · Middle: Introduction, detailed theory (tables, timelines, Hinglish lines, callouts), BPSC exam perspective with linked real PYQs, one-page summary, practice (MCQ, multi-select, assertion–reason, match, true/false, short, mains) · Right: table of contents, progress, key concepts, bookmarks, highlights, notes, quick revision · Mark topic/lesson complete, highlight, bookmark, notes, in-lesson search, font size, dark mode, reading progress, previous/next, keyboard shortcuts (n/p, h, b, c, +/−, /) |
| Tests | Chapter test, subject test, full-length Prelims mock on a real paper with official key, PYQ practice by exam/subject, mixed revision test, current-affairs quiz · countdown timer, question palette, mark for review, clear, previous/next, auto-submit, score with configurable +/− marking, accuracy, subject-wise chart, time per question, full review with explanations, history |
| PYQ bank | Real BPSC Prelims questions with filters (exam, subject, text, with-answer-only); answers only from official keys; BPSC remarks shown as explanations; deleted questions flagged |
| Revision | Configurable spaced repetition (default days 2, 7, 15, 30), daily and weekly lists, overdue flags, flashcard decks (facts and wrong questions, “Again” repeats in the same session), mark any lesson for revision, bookmarks |
| Planner | Day-by-day plan from your daily hours: every task links to a lesson, revision or test; tick tasks; missed tasks flagged; regenerate |
| Current affairs | **Weekly roundups** (Bihar first, then national, by topic, each with a scored quiz), compiled by AI (Claude) from news reports and labelled so · form to add your own **verified** items (date, source, what/why/background/facts, relevance, prelims MCQ, mains question); filters by category; your items feed search and the CA quiz. The app has no live news feed. |
| Mains PYQ | Mains questions by paper, year and section; write and keep your own answers |
| Notes | Your notebook: folders, tags, links to chapters and PYQs, templates, link map, revision, voice typing, export/import |
| Search | Across lesson explanations, summaries/facts, PYQs, bookmarks, notes and current affairs, with type/subject filters |
| Coverage | Honest report of chapters (full / quick / not written), PYQ digitisation and which source PDFs could not be read |
| Settings | Language (English/Hindi), theme, revision days, mock marking, install & offline use, sync, backup |

## Folder structure

```
09_Platform/
  Start BPSC Saral.cmd     double-click launcher
  PROJECT_STATE.md         what is done, what is next (for continuing work)
  README.md
  src/
    App.tsx                layout, navigation, study-time tracker
    pages/                 Course, Dashboard, Subjects, Learn, Tests, TestPlayer, Results, PyqBank, MainsPyq, Revision, Search, Planner, Notes, CurrentAffairs, Settings, Coverage (each loads on demand)
    components/            Blocks (lesson renderer), QuestionCard, Need (waits for content), OfflineCard, SyncCard, ui
    lib/                   types, store (local persistence, spaced repetition), content (loads parts on demand), offline, sync, search index, test session
    content/
      curriculum.json      subject/unit/chapter tree (generated)
      lessons/*.json       one file per lesson (structured content); lessons-hi/ has Hindi versions
      pyq.json             real PYQs (generated); pyq-hi.json official Hindi wording; mains-pyq.json Mains questions
      coverage.json        coverage report data (generated)
      ca-weekly/*.json     weekly current-affairs roundups + quiz, one file per week named by its first day (e.g. 2026-12-07.json)
  pwa/sw-template.js       offline service worker (filled in at build time)
  public/                  app manifest and icons
  .github/workflows/       ci.yml (checks), deploy.yml (publishes the online copy from main)
  tools/                   content pipeline (Node + Windows OCR)
    extract-text.mjs       text from every PDF → content/raw + content/manifest.json  (npm run extract)
    build-pyq.mjs          papers + official keys → src/content/pyq.json             (npm run pyq)
    build-curriculum.mjs   curriculum + conversion of old quick lessons              (npm run curriculum)
    build-coverage.mjs     coverage report                                           (npm run coverage)
    ocr.ps1                Windows OCR for scanned PDFs
    show.mjs, dump.mjs, grep-raw.mjs   read extracted text
  content/                 extracted text (raw/), OCR output (ocr/), manifest, reports – not part of the website bundle
```

## Design
The look is set in three places: `tailwind.config.js` (colours, fonts, shadows, animations), `src/index.css`
(shared classes: `card`, `btn-primary`, `btn-ghost`, `input`, `pill`, `icon-tile`, `eyebrow`, page background, tilt) and
`src/components/ui.tsx` (`PageTitle`, `Card`, `Stat`, `Bar`). Brand colour is `navy-*` (indigo), with violet and `saffron-*` accents.
Fonts are Inter (text) and Plus Jakarta Sans (headings), self-hosted from `@fontsource-variable`, Latin only; Hindi uses the
system Devanagari font.

3D effects, all off for "reduce motion":
- Dashboard hero: a three.js scene (`components/Hero3D.tsx`), a separate download loaded only after the page has painted, when
  WebGL works and data saver is off. It draws only while on screen and the tab is visible. Until then, and on devices that
  cannot show it, a CSS orb (`components/HeroVisual.tsx`) stands in.
- Tilt: add `data-tilt` to any element and it leans towards the mouse (one listener in `lib/motion.ts`, styles in index.css).
  Touch screens keep it flat.
- Pages fade in on navigation (`animate-page-in`).

## Adding a weekly current-affairs roundup
Add one file to `src/content/ca-weekly/`, named by the week's first day: `YYYY-MM-DD.json`. Nothing else changes: the
Current Affairs page lists every file in that folder, newest first, and loads each week only when it is opened. Check it with
`npm run check-ca` (CI runs the same check on every pull request).

```json
{
  "id": "2026-12-14", "from": "2026-12-14", "to": "2026-12-20", "asOf": "2026-12-21",
  "sections": [
    { "name": "Bihar", "groups": [
      { "name": "Politics", "items": [
        { "lead": "Short label", "text": "One or two sentences.", "sub": ["Optional extra facts"] } ] } ] },
    { "name": "National", "groups": [ "...same shape..." ] }
  ],
  "quiz": [
    { "q": "Question?", "options": ["A", "B", "C", "D"], "answer": 2, "explain": "Why C is right, from the roundup." }
  ]
}
```
- `id` and `from` equal the file name; `to` is six days later; `asOf` is the day the roundup was written.
- `sections`: Bihar first, then National; `lead` and `sub` are optional.
- `quiz`: about 5 to 8 questions drawn only from this roundup. Each has 2 to 5 different options, `answer` is the index of
  the correct one (0 = first), and `explain` is shown after submitting. Vary which position holds the answer.
- The page shows the quiz as Practice (AI-generated), scores it, records each answer like other practice and turns wrong
  answers into revision flashcards. Older files may have `recall` (plain questions) instead; they still show as a list.

## Content rules followed
- Lessons cite the source book and page; added explanations are labelled.
- Weekly current-affairs roundups are labelled as compiled by AI from news reports.
- Practice questions are labelled **Practice (AI-generated)**; real questions are labelled **PYQ** with exam, year, question number and official key type.
- No answer is shown for a PYQ unless it comes from an official BPSC key in the library.
- Mock marking (+/−) is set by you in Settings from the official notification; none is assumed.

## Known limitations
- Content: 86 chapters written (7 also in Hindi). See the Coverage page and PROJECT_STATE.md for what is left.
- PYQs: 1,771 Prelims questions from 12 exams (60th–62nd to 71st); 1,326 have an answer from an official BPSC key. The rest have no official key in the library and show no answer. 884 Mains questions.
- Some Hindi PDFs use old legacy fonts or are scanned; the Coverage page lists which could not be read.
- Subject tags of PYQs are automatic (keywords) and can be wrong.
- Progress is stored per browser; use sync or backups. Note pictures are not synced.
- The online copy has no PDF library, so "Read the original" links are hidden there.
