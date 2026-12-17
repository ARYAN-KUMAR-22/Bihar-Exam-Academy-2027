# Architecture

## Goals that shaped it
- Runs on this Windows PC with **no installation**. Node.js and Python are not installed.
- Works offline. No CDN scripts and no paid APIs.
- Local-first: all progress stays in the browser's localStorage, with backup to a JSON file.
- Content is separate from code, so new chapters are data files.

## Folder map
```
index.html                 App shell; loads scripts in order
START.bat                  Starts scripts/serve.ps1 and opens the browser (falls back to index.html)
app/assets/icon.svg        App icon (favicon, manifest)
app/css/app.css            Design system: light/dark tokens, layout, components, print, reduced motion
app/js/core.js             BEA namespace: content registry, lazy loader, dates, store (localStorage), helpers,
                           study-time tracker, attempts, mastery rule, spaced repetition, hash router
app/js/content.js          Academies, exam paths, syllabus parser, unified catalogue, lesson loading,
                           question pools, PYQ normalisation
app/js/render.js           Lesson block renderer (20+ block types), worked examples, problem cards, question cards
app/js/engines.js          Pure calculation engines (no DOM): number systems, K-map, CPU scheduling, paging,
                           banker, disk, DBMS (closure, keys, cover, normal forms, decomposition), networks,
                           DSA, architecture, test scoring
app/js/labs.js             20 virtual labs built on the engines
app/js/planner.js          150-day plan generator, task state, backlog
app/js/pages.js            Dashboard, onboarding, planner, revision, analytics, current affairs,
                           recruitment, syllabus matrix, notes, search, settings
app/js/pages-learn.js      Library, academies, lesson reader, labs pages
app/js/pages-test.js       Test centre, test builder, test player, results, question bank, PYQ bank, Mains writing
app/js/boot.js             Builds the catalogue, wires chrome (nav, theme, search, badges), first render
content/index/*.js         Small always-loaded indexes: exams register, new-chapter register, GS index, STET-TRE syllabus
content/cs, content/bihar  New full chapters (lazy)
content/gs-plus            Extensions to imported chapters (lazy)
content/gs                 86 imported BPSC-Saral chapters (lazy)
content/legacy-cs          18 imported STET-TRE quick-notes files (lazy)
data/pyqs/                 BPSC Prelims + Mains PYQs, PYQ→chapter map, STET/TRE paper tally
data/questions/            Imported STET-TRE extra question bank
data/current-affairs/      Verified-entry list (shipped empty), imported weekly roundups (flagged unverified)
sources/                   Byte-identical copies of the original files the imports came from (never loaded by the app)
scripts/import-legacy.ps1  Rebuilds content/gs, content/legacy-cs, content/index/gs-index.js, stet-syllabus.js and data/ from sources/ (reproduces them byte-for-byte)
scripts/serve.ps1          Local static web server (HttpListener, localhost only, path-traversal guarded)
tests/tests.html           Engine tests against textbook answers (69 tests)
docs/                      All project documents
```

## Design tokens (app/css/app.css)
- Every colour in the stylesheet is a token defined twice, in `:root` (light) and `[data-theme="dark"]`. No rule uses a literal colour.
- Surfaces: `--bg`, `--surface`, `--surface2`, `--line`, `--line2`. Text: `--ink`, `--ink2`, `--muted`. Roles: `--brand`/`--brand-ink`/`--brand-soft`, `--accent`/`--accent-soft`, `--ok`, `--bad`, `--warn` (each with `-soft`).
- `--on-strong` is the text colour on a strong fill (`--accent`, `--bad`, `--ok`, `--review`): white in light mode, near-black in dark mode, because dark-mode fills are light.
- Others: `--review` (marked-for-review in the test palette), `--hl`/`--find`/`--find-ink` (highlights), `--stet-*`, `--tre-*`, `--cce-*` (exam pills), `--tk-k/s/n/c` (code colours), `--c1`–`--c4` (charts).
- Scale: spacing `--s1`–`--s6` (4–32 px), radius `--r-sm/md/lg`, type `--t-xs`–`--t-xl`, `--shadow`. Older rules still write spacing in px; new rules use the scale.
- `scripts/dev/contrast.js` checks 33 text/background pairs in both themes against WCAG AA (4.5:1). Run it after any colour change.

## Loading model
- Classic `<script>` tags, not ES modules, so the app also works from `file://`.
- Always loaded (about 400 KB): code plus the small indexes.
- Lazy loaded with `BEA.load(src)` (script injection, cached per file):
  - a lesson file when its chapter opens;
  - PYQs when a PYQ view opens.
- Content files call:
  - `BEA.reg.lesson(lesson)` to register a full lesson object;
  - `BEA.reg.data(key, value)` to register any data (indexes, PYQs, maps);
  - `BEA.reg.extend(lessonId, ext)` to append topics, practice, flashcards and Mains questions to an imported lesson.

## Unified catalogue (`BEA.buildCatalog`)
One chapter list is built from three sources:

1. **Quick** chapters from the STET-TRE syllabus (`CODE.n`). Their topics are `CODE.n.m`, and their text comes from `LESSONS[topicId]`.
2. **Imported** BPSC-Saral chapters. Their ids are the Saral ids, e.g. `pol-fr`.
3. **Full** chapters from `content/index/new-chapters.js`:
   - with `covers`, a full chapter replaces a quick chapter, or extends an imported one;
   - without `covers`, it is added after the chapter named in `after`.

Every chapter carries:
- `exams` (STET/TRE/CCE), so one lesson serves every exam that needs it;
- `academy`, `subject`, `topics`, `est` (minutes) and `kind`.

## State (`localStorage['bea2027.v1']`)
- Version 1 schema; see DATA_SCHEMA.md.
- Saved 250 ms after a change, and immediately on unload.
- Export, import and reset are in Settings.
- The study-time tracker adds 15 s only while the tab is visible and the user was active in the last 2 minutes.

## Router
- Hash routes (`#/path?query`). `BEA.route(regex, handler, {nav, title, reader})`.
- Handlers render into `#main` and may return a promise.
- Errors are caught and shown in a readable box.

## Honesty mechanisms built into the code
- Question labels:
  - `PYQ — <exam> Q<n> (<Final|Provisional> key)` only for BPSC questions with official keys;
  - everything else says "AI-generated".
- No-key PYQs are shown without an answer and are never scored.
- The mastery rule is shown wherever mastery appears.
- Analytics are computed only from recorded attempts.
- Mains answers are self-assessed with a rubric; there is no automatic grading.
- Exam facts carry status labels: documented / reported / historical / unknown.
- The planner reports the hours that do not fit.
