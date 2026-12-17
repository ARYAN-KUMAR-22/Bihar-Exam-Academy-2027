# BPSC Saral Platform – PROJECT STATE

Last updated: 2026-12-06 (session 36). Start here: read "Roadmap", do the first step marked NEXT, then add a line to "Session log".

## Goal
Full interactive BPSC CCE learning platform from the E:\BPSC library: lessons rendered in the site (not PDF links),
real PYQs with official keys, tests, revision, search, planner, current affairs, honest coverage.

## Environment
- Windows 11, PowerShell 5.1, Node v24.21.0, npm 11.19. No real Python.
- Installed (user approved): react 18.3.1, react-router-dom 6.26.2, recharts 2.12.7, vite 5.4.8, typescript 5.6.2, tailwindcss 3.4.13, pdfjs-dist 4.6.82.
- OCR: Windows OCR has English only. Hindi is read with Tesseract 5.4 (C:\Program Files\Tesseract-OCR, hin data in tools/tessdata) via tools/ocr-tess.ps1;
  legacy Kruti Dev text is decoded with tools/kruti.mjs.
- Dev server: `npm run dev` (port 5180). Browser-pane config: E:\BPSC\.claude\launch.json "bpsc-platform".
- Do NOT navigate the browser pane to PDF URLs (opens a save dialog for the user). Loading CDN scripts in the page was denied.

## Roadmap (work top to bottom)
Status: DONE · NOW (in progress) · NEXT (do this next) · LATER

| # | Step | Status | Where it is recorded |
|---|------|--------|----------------------|
| 1 | Build the platform: React app, pipeline, tests, revision, planner, search | DONE | Session log: sessions 1–2 |
| 2 | Write all 77 chapters as full lessons from library text | DONE | Session log: sessions 3–24 |
| 3 | Read every library file (Windows OCR, Tesseract Hindi, Kruti Dev decoder) | DONE | Session log: sessions 25–29 |
| 4 | Prelims PYQ bank: 1,771 questions, official keys only | DONE | Session log: sessions 30–31 |
| 5 | Mains PYQ bank: 48 papers, 884 questions (GS, Essay, Hindi, optionals) | DONE | Session log: sessions 32–35 |
| 6 | 6-month course inside the app: /course page with numbered daily steps, Dashboard "Today" card | DONE | Session log: session 36 |
| 7 | Mains answer-writing practice on /mains (own answers saved locally, self-check list from mains-answer) | DONE | Session log: session 37 |
| 8 | Lessons for course days that have no lesson yet: left movements, integration of states / JP movement / Emergency 1975, world history, transport, SDGs, Indian society | DONE (9 of 9 written, see session 38; 0 course gaps) | course.json "gap" notes |
| 9 | Show "question dropped by BPSC" on PYQ cards when officialRemark says so (e.g. 71st q96) | DONE | Session log: session 39 |
| 10 | Decode the 251 garbled-font (Kruti Dev) files with tools/kruti.mjs for search and coverage | DONE | Session log: session 40 |
| 11 | Hindi UI (all menus, buttons, labels) + official Hindi wording of Prelims PYQs | DONE | Session log: session 41 |
| 12 | Hindi versions of the lesson text (theory, summaries, practice) | NOW | Whole lessons in course order, ~3 per batch. Done 7/86: anc-harappan (pilot), exam-pattern, anc-vedic, anc-mahajanapadas, anc-buddhism-jainism, anc-mauryas, anc-post-mauryan. Next: anc-guptas, anc-harsha-palas, anc-nalanda |

### Step 12 plan: Hindi lesson text (drafted session 41; scope (a) chosen; pilot done session 42)
Size: 86 lessons, about 243,000 words of text (largest pol-citizenship 6.6k words, smallest eco-inflation 1.6k).
Blocks: 431 p, 644 callout, 320 list, 286 table, 414 hinglish, 45 h, 34 timeline, 30 terms, 3 cards.
1. Format. One file per lesson at src/content/lessons-hi/<id>.json, the same shape as the English lesson.
   - Same topic ids, block order and block types.
   - Same practice question ids, types and answer indexes, so attempts, revision cards and tests stay shared.
   - `sources`, `pyqIds` and `estMinutes` are copied from the English file, never edited by hand.
   - Hinglish blocks keep type `hinglish` with simple-Hindi text (shown with the label "सरल शब्दों में:"), so block counts match.
   - Top-level `translation: {from, by, date, note}` is required (validator checks it).
2. Validator. tools/validate-hi.mjs runs in `npm run content`. It checks that each Hindi lesson matches its English lesson:
   - topic, block, list-item, table row/column and practice counts, plus types and answers;
   - per block, the sorted digit list (years, article numbers, figures) is the same, using the pyq-hi rule;
   - no English sentence is left untranslated, though English acronyms, Latin names and quoted titles are allowed;
   - the text contains Devanagari.
3. Terminology. content/glossary-hi.json is built before translating.
   - Pairs come from the 574 aligned official Hindi/English Prelims questions and the Mains questions that carry `hi`.
   - Each lesson's English NCERT/NIOS source chapter is looked up in its Hindi edition (decoded, tools/libtext.mjs) for standard
     terms and name spellings.
   - Official forms come first, e.g. संविधान सभा, मौलिक अधिकार, राज्य के नीति निदेशक तत्व.
4. Honesty.
   - Translation only: no fact is added or dropped.
   - Each Hindi lesson carries a note: "अनुवाद: AI द्वारा अंग्रेज़ी पाठ से; तथ्य अंग्रेज़ी पाठ के समान".
   - Practice questions stay labelled अभ्यास (AI-निर्मित).
   - Doubtful terms are listed in content/hi-review.json rather than guessed.
5. App.
   - In Hindi mode Learn shows the Hindi file when it exists, with a "Read in English" toggle per lesson.
   - Subjects, Coverage and Course show which lessons are available in Hindi.
   - Search indexes the Hindi text too.
   - Flashcards added on completion keep the language they had at that moment.
6. Order and pace.
   - Pilot: one lesson first, e.g. anc-harappan or pol-making. The user reads it before anything else is translated.
   - Then course order, so the Hindi stays ahead of the course that started 2026-12-07: about 3 lessons per batch, roughly 30
     batches.
   - Each batch runs the validator, tsc and a background-tab check, and is logged here.
Word split: theory topics 144.7k, practice 34.9k, summary 16.5k, intro 14.5k, exam section 13.9k, flashcards 9.4k.
Open choice for the user:
- (a) Whole lessons in course order.
- (b) A "Hindi revision layer" first for all 86 lessons (intro + exam section + summary + flashcards + practice, about 89k words,
  37%), with the theory after.

Known gaps that need outside material (ask before downloading): 65th Labour and Social Welfare Mains Q8–Q9; official keys for the
70th Prelims and 70th re-exam; Bihar Economic Survey 2025-26 (not published yet).

## Rules (always)
- Never invent PYQs or answers. AI-written practice questions are labelled "Practice (AI-generated)". Candidates' pen marks are not answers.
- Do NOT clear localStorage: the user studies in the app. Browser tests go in a background tab (tabs_create), closed afterwards.
- Do not open PDFs by navigating the browser pane to them, and do not load CDN scripts. Downloads need the user's permission.
- Documents for the user are PDF (README.md and this file are the exceptions). Run `node tools/validate-lessons.mjs` (0 errors) and
  `npx tsc --noEmit` before finishing.

## Lesson JSON format (src/content/lessons/<chapterId>.json)
id, subjectId, unitId, title, status 'complete'|'quick', estMinutes, sources[{label,path,note}], verifiedNote,
intro{about,why,outcomes[]}, topics[{id,title,source,blocks[]}] (block types: h,p,hinglish,list,table,timeline,callout(kind fact|exam|bihar|warn|tip|source),terms,cards),
exam{prelims[],mains[],pyqIds[],note}, summary{points[],dates[[d,e]],terms[[t,d]],memory[]}, practice[Question], flashcards[{q,a}].
After adding/upgrading a lesson: `npm run curriculum && npm run coverage`.

## Session log, sessions 1–2 (platform build)
- Pipeline: extract-text (957 PDFs → content/raw, manifest: text 671, garbled-font 252, needs-ocr 34), build-pyq, build-curriculum, build-coverage, ocr.ps1 (English works).
- PYQs (src/content/pyq.json, 579 q): 71st (145 answered, Final key, 4 deleted, q69 no key row), 69th (143 answered, Provisional key with BPSC remarks), 70th + 70th re-exam (285 q, no key → no answers).
- App (all pages working, typecheck + build pass, tested in browser): Dashboard, Subjects, Learn (3-pane player), Tests (6 kinds),
  TestPlayer (timer, palette, review, auto-submit), Results (analysis), PYQ bank, Revision (SRS + decks), Search, Planner, Current Affairs, Settings (backup), Coverage.
- Content: 4 FULL chapters – `anc-harappan` (Themes I Ch1), `anc-vedic` (Class 6 Ch7, Class 9 Ch5, Themes I Ch4),
  `anc-mahajanapadas` (Themes I Ch2, Class 9 Ch5), `anc-buddhism-jainism` (Themes I Ch4, Class 6 Ch7) – plus 12 QUICK lessons
  (from 08_Study_Website). Session 2 (2026-12-02) added the last three full chapters.
- Conflicts flagged inside lessons: Rigveda dating (new NCERT "debated, 5th–2nd millennium BCE" vs Themes I "c. 1500–1000 BCE");
  Pataliputra as capital (NCERT "4th c. BCE" vs exam guides "Udayin, 5th c. BCE"); Tipitaka compiled at Vesali council (NCERT) vs First Council at Rajagriha (exam guides).
- Tools added: tools/where.mjs "<regex>" [pathFilter] (which files discuss a topic), tools/validate-lessons.mjs (run before every rebuild – must print 0 errors).
- Dumped source texts in content/text/: ncert12-themes1-ch1, ch2, ch4; ss6-ch7; ss9a-ch5.
- Verified exam pattern: 2017 Gazette syllabus (in library) = Prelims 150 Q/2 h; Mains Hindi 100 (30% qualifying), GS1 300, GS2 300, optional 300; Interview 120.
  71st Mains papers show Essay 300 (3×100) and an objective optional paper → current pattern differs from the 2017 Gazette; the 72nd advertisement (Hindi scan) should confirm once Hindi OCR works.

## Session log, sessions 3 onward (newest at the bottom)
   - DONE session 3–4: anc-mauryas, anc-post-mauryan, anc-guptas (complete, validated, browser-tested). Total full chapters: 7.
     Dumped: art1-ch3, art1-ch4, kt-ch4, kt-ch5 (astronomy), kt-ch6 (maths).
     Flagged: Satavahana duration (Class 9 vs Themes I); Aryabhata birth 496 (NCERT KT ch6) vs 476 (standard).
   - DONE session 5: anc-harsha-palas, anc-nalanda → ANCIENT HISTORY COMPLETE (9/9 full chapters; total full = 9, quick = 7).
     Dumped: ss7b-ch3 (Empires 6th–10th c.), ss7b-ch4 (11th–12th c., Ghazni/Ghuri/Bakhtiyar, Cholas), art1-ch6 (temples, Pala style, Nalanda school).
     Note: 69th q63 remark "Statements 1 & 2 are correct" = option C is correct (statements 1,2 are the INCORRECT ones) – explained in lesson.
   - DONE session 6: med-early, med-sultanate, med-vijayanagara (complete, validated, browser-tested). Total full = 12, quick = 4, planned = 61.
     Dumped: ss8a-ch2 (Class 8 Part I ch2: Sultanate, Vijayanagara, Mughals, Akbar), ss9b-ch3, ncert12-themes2-ch1 (Ibn Battuta/Bernier), ncert12-themes2-ch3 (Vijayanagara).
     Flagged: Vijayanagara end date (Themes II "Aravidu till end of 17th c." vs Class 8 "mid-17th c."); Talikota allies (NCERT 3 vs guides 4 incl. Bidar).
     NOTE: Themes II folder is "Class 12 - Themes in Indian History-II" (validator catches wrong paths).
   - DONE session 7: med-shershah-akbar, med-later-mughals (incl. Marathas – no separate Maratha chapter in curriculum), med-bhakti-sufi
     → MEDIEVAL HISTORY COMPLETE. Total full = 15, quick = 1 (exam-pattern), planned = 61.
     Dumped: ncert12-themes2-ch2 (Bhakti-Sufi), ncert12-themes2-ch4 (agrarian/Ain), ss8a-ch3 (Marathas), art1-ch8 (Indo-Islamic arch.), art2-ch3 (Mughal painting).
     Page offsets: Class 8 ch2 +20, ch3 +60; Themes II ch1 +114, ch2 +139, ch4 +195; Art I ch8 +108; Art II ch3 +34.
     Flagged: Akbar illiterate (Class 8) vs dyslexia (Art II); Bernier crown ownership vs land sales (Themes II); Sachiv = land revenue (NCERT Class 8)
     vs correspondence (standard/BPSC 70th q75); Tukaram c.1400–1500 in Themes II timeline (should be 17th c.); Sind conquest 711 (Themes II) vs 712.
     Caution: tools/dump.mjs matches the first path containing the pattern – use the full "Class 08 - ..." folder name (Class 07 has same chapter paths).
   - DONE session 8: mod-plassey-buxar, mod-expansion, mod-land-revenue (complete, validated, browser-tested). Total full = 18, quick = 1, planned = 58.
     Dumped: op3-ch1..ch8 (Our Pasts III), t3-ch1..ch3 (Themes III), ss8a-ch4 (Colonial Era), ss8a-ch5 (franchise – polity), ss8b-ch1 (geography), ss8b-ch2 (Road to Independence).
     Page offsets: Our Pasts III ch2 +8, ch3 +25; Themes III ch1 +226; new Class 8 Part I ch4 +82.
     Flagged: First Anglo-Maratha war 'no clear victor' (Our Pasts III) vs 'Maratha victory' (new Class 8); Indigo revolt 1859 vs 1859–62; 'Udaipur' in the lapse list.
   - DONE session 9: mod-1857, mod-reform, mod-tribal (complete, validated, browser-tested). Total full = 21, quick = 1, planned = 55.
     Page offsets: Our Pasts III ch4 +38, ch5 +50, ch6 +64, ch7 +77; Themes III ch2 +257.
     Flagged: Brahmo Samaj 1830 (NCERT) vs Brahmo Sabha 1828. Kunwar Singh details beyond NCERT marked 'added'.
     NOTE: the user now uses the app – do NOT clear localStorage after browser tests (only navigate, don't record attempts).
   - DONE session 10: mod-inc, mod-gandhi, mod-quit-india, mod-independence → MODERN HISTORY COMPLETE (10/10). Total full = 25, quick = 1, planned = 51.
     Page offsets: Our Pasts III ch8 +92; new Class 8 Part II ch2 +34; Themes III ch3 +285.
     Flagged: Congress reunion 1915 vs 1916; Sarojini Naidu (Our Pasts) vs Kamaladevi (Themes III) persuading Gandhi on women; Dandi 240 mi vs 380 km;
     Quit India toll (~1,000 by 1943 vs ~10,000 1942–45); Brahmo 1828 (new Class 8) vs 1830 (Our Pasts III).
     71st q96 (Bose) was dropped by BPSC (answer null) – the PYQ card shows 'key not in library'; lesson note explains. Possible later UI fix: show 'question dropped' when officialRemark says so.
   - DONE session 11: pol-making, pol-fr, pol-dpsp (Polity unit 1 complete). Total full = 28, quick = 1, planned = 48.
     Dumped: icw-ch1..ch10 (NCERT Class 11 Indian Constitution at Work; offsets ch1 +0, ch2 +25, ch10 +219 – check page 1 header for others),
     coi.txt = full official Constitution text (402 pp) – use Grep on it for exact article wording/headings (index at lines 55–940, text after 946).
     Flagged: NCERT's Art 27 wording ('freedom to pay taxes…') vs official 'freedom as to payment of taxes'.
   - DONE session 12: pol-parliament (icw-ch5 offset +99), pol-executive (icw-ch4 +77, incl. emergency Arts 352–360), pol-judiciary (icw-ch6 +123).
     Total full = 31, quick = 1, planned = 45. Flagged: property removed '1978' (ICW ch2) vs '1979' (ICW ch6) – Act 1978, in force 1979.
   - DONE session 13: pol-federalism (icw-ch7 +149), pol-state (mainly coi Part VI – NCERT thin), pol-panchayat (icw-ch8 +175), pol-bodies (icw-ch3 +50)
     → POLITY COMPLETE (10/10). Total full = 35, quick = 1, planned = 41.
   - DONE session 14: bih-history, bih-geography, bih-economy, bih-culture, bih-polity, bih-schemes → BIHAR COMPLETE (6/6).
     Total full = 41, quick = 1, planned = 35. All validated and browser-tested (PYQ counts and "Answer not shown" counts match the unkeyed 70th questions).
     Economic Survey 2024-25 (English) OCR'd → content/ocr/es2425-en.json; page-marked text in content/text/es2425.txt ("=== pN" = PDF page;
     the Survey's printed page = PDF page − 56 for Ch.1 onward, e.g. PDF p65 = p.9; Exec Summary pp. xxx–xliv = PDF p41–55).
     OCR drops some digits (e.g. "Rs. crore") – never guess a missing number; compute only from stated figures and say so.
     The library has no Bihar-geography textbook: geography relies on the Survey Ch.14, BPSC keyed remarks, and facts marked 'added'.
     Flagged: sex ratio 918 (Census 2011) vs 953 (2023 caste-survey basis); Survey sector shares (constant 2011-12, 2023-24) vs PRS (current, 2024-25).
     71st q118 (pyrite) was deleted by BPSC – its remark is used in bih-geography.
   - DONE session 15: geo-earth, geo-climate, geo-oceans → Physical geography unit (geo-u1) COMPLETE. Total full = 44, quick = 1, planned = 32.
     Dumped: fpg-ch2..ch13 (NCERT Class 11 Fundamentals of Physical Geography). Book page = dump page + offset:
     ch2 +11, ch3 +17, ch4 +26, ch5 +35, ch6 +46, ch7 +62, ch8 +66, ch9 +75, ch10 +85, ch11 +90, ch12 +98, ch13 +107. Also nios-l2, c10-ch5.
     The rationalised NCERT has no rocks chapter – rock types are marked 'added'. Flagged: lapse rate 1°C/165 m (ch7) vs 6.5°C/km (ch8);
     ocean water 91% (NCERT) vs ~97% (standard); '5 oceans… these four' (NCERT); 1998 warmest year / Kyoto (outdated → Paris, 2024 record added);
     BPSC 69th q81 remark says Lake Victoria is 'not bordered by Kenya' (wrong – Rwanda is the non-riparian one; the key still holds).
   - DONE session 16: geo-india-physio, geo-drainage, geo-monsoon, geo-soils-veg. Total full = 48, quick = 1, planned = 28.
     Dumped: ipe-ch1..ch6 (NCERT Class 11 India Physical Environment, 2026-27 reprint; book page = dump page + offset: ch1 +0, ch2 +6, ch3 +16,
     ch4 +26, ch5 +41; ch6 = hazards, not yet used), c10-ch1 (Class 10 Resources & Development – soils; page = dump page), c10-ch5 (minerals).
     The rationalised IPE has no soils chapter → soils come from Class 10 Ch1. Flagged NCERT slips: Minicoy '453 sq km'; Luni branches
     'Saraswati and Sabarmati' (should be Sagarmati); 'Potwar Plateau (Delhi Ridge)'; reversed El Niño sentence; '64% depend on agriculture';
     only 2 Ramsar sites; old national park/sanctuary counts.
   - DONE session 17: geo-agri, geo-resources, geo-population → GEOGRAPHY COMPLETE (10/10). Total full = 51, quick = 1, planned = 25.
     Dumped: ipeco-ch1..ch9 (NCERT Class 12 India People and Economy; book page = dump page + offset: ch1 +0, ch2 +14, ch3 +20, ch5 +52;
     ch4 water, ch6 planning, ch7 transport, ch8 trade, ch9 issues not yet used), c10-ch6 (Manufacturing; +57).
     Flagged: irrigation '33%' (outdated → ~55% of NSA), MSME 'Rs 1 crore' (outdated), India 'second most populous' (passed China 2023),
     NCERT 'growth steadily increasing' contradicts its own Table 1.1; Bihar density 1,102 (NCERT) vs 1,106 (Survey).
     PowerShell note: the session's working directory may now be E:\BPSC – wrap tool commands in Push-Location E:\BPSC\09_Platform … Pop-Location.
   - DONE session 18: eco-basics, eco-money, eco-inflation, eco-fiscal → Economy unit 1 (eco-u1) COMPLETE. Total full = 55, quick = 1, planned = 21.
     Dumped: mac-ch1..ch6 (NCERT Class 12 Introductory Macroeconomics; book page = dump page + offset: ch2 +8, ch3 +35, ch5 +65),
     ued-ch2, ued-ch3 (Class 10 Understanding Economic Development; ch2 +17), nios-l28, nios-eco-b2 (NIOS 318 Book 2; printed page ≈ PDF − 12).
     New tool: tools/kw.cjs <dumpName> "<regex>" – prints page (and printed page) with context for each match.
     NCERT 2026-27 reprint (Class 10 Ch2): MGNREGA 2005 replaced in 2025 by 'Viksit Bharat-G RAM G 2025'.
     Flagged: plan/non-plan (NCERT) abolished 2017-18; Table 5.1 labelled 2024-25 but FD 5.6/RD 2.6 match 2023-24; inflation has no NCERT chapter (NIOS + added).
   - DONE session 19: eco-planning, eco-reforms, eco-agri, eco-poverty, eco-external → ECONOMY COMPLETE (9/9). Total full = 60, quick = 1, planned = 16.
     Dumped: ied-ch1..ch8 (NCERT Class 11 Indian Economic Development; book page = dump page + offset: ch2 +15, ch3 +35, ch5 +74, ch6 ≈ +91),
     nios-l4 (+38), nios-g17 (NIOS Geography L17 food security). No Class 9 economics in the library – poverty from NIOS L4 + added data.
     NCERT 2026-27 IED Ch5 calls the new rural-jobs law 'VB-G RAM G [Gramin]' (MGNREGA replaced 2025).
     Browser tests now use a background tab (tabs_create + navigate tabId) so the user's own tab is not disturbed – close it afterwards.
   - DONE session 20: sci-physics, sci-chemistry, sci-biology, sci-health, sci-tech, env-ecology → SCIENCE COMPLETE (6/6). Total full = 66, quick = 1, planned = 10.
     Dumped: s10-ch1..ch13 (NCERT Class 10 Science; printed page = ch start + dump page − 1; starts ch1 1, ch2 17, ch3 37, ch4 58, ch5 79, ch6 100,
     ch7 113, ch8 128, ch9 134, ch10 161, ch11 171, ch12 195, ch13 208), s9-ch1..ch13 (Class 9 Exploration; starts ch2 8, ch3 28, ch4 48, ch5 72, ch6 94,
     ch7 116, ch8 140, ch9 162, ch10 184, ch11 208, ch12 228, ch13 252), s8-ch1..ch13 (Class 8 Curiosity; ch2 8, ch3 28, ch5 ≈62, ch6 80, ch8 116,
     ch11 170, ch12 190, ch13 210), s7-ch1..ch12, fpg-ch14 (p1 = 114), nios-g9 (+176), nios-g10, nios-g15 (+18), nios-g25 (+234), nios-p23 (+248).
     New tool: tools/kwm.cjs <queryfile> – many keyword searches at once (lines "dump|regex|maxHits|width").
     Validator now checks summary.points/dates/terms/memory are arrays and timeline items are [date, text] pairs (memory as a string crashed Learn.tsx).
     Flagged: 69th q18 key (COVID vaccines = 'live attenuated') is debatable – Covaxin is inactivated; 71st q132 remark in pyq.json actually belongs
     to q134; NIOS L9 writes warming in '%' instead of °C; NCERT FPG uses old IUCN grouping (endangered/vulnerable/rare); NIOS counts (53 tiger
     reserves, 75 Ramsar, 2022) updated as added. sci-tech is mostly 'added' current affairs (checked to late 2025).
   - DONE session 21: cul-architecture (6 PYQs, 2 unkeyed), cul-painting (4, 2), cul-performing (3, 1), cul-literature (14, 4) → CULTURE COMPLETE (4/4).
     Total full = 70, quick = 1, planned = 6. Validate/build/tsc clean; browser-tested in a tab opened by preview_start (pane was closed), tab closed.
     Dumped: art1-ch1..ch8 (Art Pt-I; printed starts ch1 0 [dump p2 = 1], ch2 9, ch3 19, ch4 27, ch5 61, ch6 68, ch7 103, ch8 109),
     art2-ch1..ch8 (Art Pt-II; starts 1, 10, 35, 55, 67, 85, 99, 127), kt-ch1..ch9 (Knowledge Traditions; printed = dump + offset:
     ch1 +0, ch2 +18, ch3 +36, ch4 +60, ch5 +78, ch6 +98, ch7 +116, ch8 +136, ch9 +154).
     Flagged: NCERT KT gives Aryabhata's birth as 476 (Ch5 p86) and 496 (Ch6 p100); KT Ch1 p9 says Mahavira used Apabhramsa (Ardhamagadhi)
     and garbles Manimekalai; KT Ch3 p46 dates Mudrarakshasa to the 9th c.; 69th q63 (Vikramshila) remark says 'Statements 1 & 2 are correct'
     but the key (C) marks them incorrect. 69th q64 key: Babur did not bring arch/dome (Sultanate, Art I p109).
     Added (not in NCERT): Bihar sites (Kumhrar, Lauriya, Rampurva, Sher Shah tomb), WHS list (44 after July 2025 – check 2026), classical
     languages (11, Oct 2024), Patna Kalam, Manjusha, Bihar folk dances/singers, Bhikhari Thakur, Bihar writers, literary awards.
   - DONE session 22: gma-reasoning (25 PYQs, 9 unkeyed), gma-arith (2, 0), gma-di (3, 1) → GMA COMPLETE (3/3). Total full = 73, quick = 1, planned = 3.
     User approved downloading NCERT maths (library had none): 17 PDFs (~61 MB, header/%%EOF checked) into 02_NCERT_Books/English/Mathematics/
     (Class 07 – Ganita Prakash Part II: prelims + ch5; Class 08 – Ganita Prakash Part I: prelims, ch5, ch7; Part II: prelims, ch1, ch3, ch5;
     Class 10 – Mathematics: prelims, ch5, ch13, ch14) and Economy/Class 11 - Statistics for Economics (prelims, ch4, ch5, ch7). Old Class 7 gemh1 is
     withdrawn on ncert.nic.in. Extracted (extract-text.mjs) and dumped: gp7b-ch5 (start 97), gp8a-ch5 (112), gp8a-ch7 (159), gp8b-ch1 (1), gp8b-ch3 (55),
     gp8b-ch5 (103), m10-ch5 (49), m10-ch13 (171), m10-ch14 (202), st11-ch4 (40), st11-ch5 (58), st11-ch7 (90); printed = start + dump page − 1.
     PYQ bank's 'Mental Ability' tag is noisy (about 16 of 64 are reasoning); real GMA items also sit under 'General Studies'. Figure-based
     PYQs (triangle counting, Venn) are left out because the bank has no figures. Coding/relations/directions/clock methods are not in NCERT and are
     labelled 'written for this platform'.
     Official syllabus (PDF p. 56): Mains GS Paper I includes 'Statistical analysis, graphs and diagrams' and names 'Mauryan and Pal art and
     Patna Qulam painting' – added as callouts in gma-di and cul-painting.
   - DONE session 23: mains-answer, mains-essay, mains-hindi → MAINS COMPLETE (3/3). Total full = 76, quick = 1 (exam-pattern), planned = 0.
     No pyq.json ids – exam.mains quotes real Mains questions/topics from the 68th–71st papers. OCR (en) done for 68th/69th Essay and 71st/69th GS
     papers (content/ocr); dumps ess68–71, gs70a/b, gs71a/b, syl, res71, patt. Hindi OCR is NOT installed on this PC → General Hindi papers
     (scans/legacy font) could not be read; mains-hindi uses syllabus p. 56 (निबन्ध 30, व्याकरण 30, वाक्य विन्यास 25, संक्षेपण 15) + grammar marked 'added'.
     Mains scheme (900 + 120, Hindi 30% qualifying, Optional MCQ qualifying) cited from 05_Strategy 01_Exam_Pattern guide (secondary, 'added').
     69th essay prints 'New Education Policy, 2023' – flagged (NEP is 2020). 71st essay topics partly OCR-rebuilt, marked '(OCR)'.
   - DONE session 24: exam-pattern rewritten as a full chapter → ALL 77 CHAPTERS COMPLETE (quick = 0, planned = 0).
     Kept old practice ids w1d1t1–t3, w1d1c1–c4 (progress continuity); added exam-p8..p12. Old "1,3,7,21,60 days" text replaced by the
     platform default reviewDays [2, 7, 15, 30].
     Official syllabus PDF pp. 1–5 = Bihar Gazette 23-08-2017 (legacy Kruti-Dev font, readable after decoding): Prelims 150 marks/2 h, Hindi+English,
     no calculator, screening only, Mains call = 10 × vacancies, no re-totalling; Mains Hindi 100 (30%, not counted), GS I/II 300 each, Optional 300
     COUNTED (codes 04–37, Patna Univ. honours standard), no Essay; answers in Hindi/English/Urdu (one language); calculator allowed in Mains;
     interview 120; merit 900 + 120 = 1020. Flagged as outdated vs the 68th–71st Essay papers + pattern guide (Essay 300 counted, Optional MCQ
     qualifying) in exam-pattern and mains-answer.
     OCR'd (en): Option E notice (Hindi – only "Unanswered … 1/3" legible), 72nd important notice (Hindi, little legible), Exam Calendar 20-11-2026
     (72nd CCE ~1,189 vacancies, 71st 1,298 – column order uncertain), 71st Mains result (exam 25/27/28/29-04-2026).
   - DONE session 25: Windows OCR has NO Hindi engine (Language.OCR capabilities list has no hi-IN; Add-WindowsCapability for hi-IN silently does
     nothing – system unchanged). New tools/kruti.mjs converts Kruti Dev 010 legacy-font text to Unicode (node tools/kruti.mjs in.txt out.txt);
     decoded h60u/h63u/h64u/h65u (60th–62nd, 63rd, 64th, 65th General Hindi). Same 9-question pattern in all four (Q1 निबंध 500 words 30, Q2 सार 15,
     Q3 वाक्य शुद्धि 10, Q4 मुहावरे 3×5, Q5 संज्ञा/सर्वनाम 10, Q6–9 5 each). Added topic 'pattern', real questions in exam.mains, PYQ practice
     mhin-p12..p17 to mains-hindi. 65th Q3 heading misprint flagged. The 66th–71st Hindi papers are image scans → unread (would need Tesseract + hin data,
     a download – ask the user first). The same converter could also decode other 'garbled-font' files (252 in coverage).
   - DONE session 26: Tesseract 5.4.0 (UB Mannheim build, installed by the user at C:\Program Files\Tesseract-OCR) + tessdata_best
     hin.traineddata in tools/tessdata/. New tools/ocr-tess.ps1 (-Pdf -Out [-Lang hin+eng] [-Psm 6] [-ImgDir dir]; psm 6 reads the BPSC scans
     best; -ImgDir keeps page BMPs for checking by eye). OCR'd 66th–71st Mains General Hindi into content/ocr/<id>.json, dumps h66..h71.
     Findings: 66th–68th keep the 9-question pattern; 69th has 10 questions and no मुहावरे; 70th–71st reorder (Q3 मुहावरे 15, Q4 पर्याय 5,
     Q5 विलोम 5, Q6 परिभाषा 10, Q7 संधि 5, Q8 परिभाषा 5, Q9 वाक्य-शुद्धि 10); 71st has only 3 essay topics. mains-hindi updated (sources,
     verifiedNote, pattern topic + 69th/70th–71st table + 'pattern changed' warning, essay topics 66–71, exam.mains, summary,
     mhin-p18..p21). The 66th PDF has a shuffled page order.
   - DONE session 27: Hindi notices + Hindi Prelims. The four Hindi Prelims papers (69th, 70th, 70th re-exam, 71st) already have clean
     Unicode text (typed copies; 144/143/142/150 Qs) – no OCR needed. Tesseract-OCR'd into content/ocr/: 72nd advertisement (08f125b6736b),
     both postponement notices, the DSP, Sugarcane and Sub-Registrar corrigenda (7cab1f58c90e: its text layer is an undecodable legacy font),
     71st DV program (229ba87df9ae). Replaced the Windows (English) OCR of three Hindi notices with Tesseract text: 71st result
     (9db8c7cf1cdd), 72nd important notice (8a7c0f79f2ee), Option E (70d05cd33134); old Windows OCR copies are in the session scratchpad only.
     Calendar keeps Windows OCR (English). Verified on page images: Prelims 150 marks/2 h, options A–E, wrong −1/3, blank (no E) −1/3,
     qualifying 40/36.5/34/32%; Mains Hindi 100 (30%, not counted), GS I 300, GS II 300, Essay 300, Optional 100 MCQs/2 h qualifying;
     Mains minimum 40/36.5/34/32%; interview 2½× vacancies, 120 marks; age on 01-08-2026 min 20–22, max 37/40/42; fee Rs 100 (+200 without
     Aadhaar); applications 07–31 May 2026; posts 1230 → 1186 (06-05) → 1189 (27-05) → 1187 (03-09); Prelims postponed from 26 Jul and 25 Oct.
     exam-pattern updated (conflict now settled, timeline, eligibility table, exam-p13..p16, flashcards); mains-answer and mains-hindi now cite
     the advertisement for the 30% / qualifying Optional instead of the pattern guide.
   - DONE session 28: build-coverage now reads content/ocr/*.json (matched by manifest id or by source path, BOM-safe, empty OCR ignored)
     and counts those files as status 'ocr' (keeps origStatus); coverage.json gains an `ocr` list (engine, pages, was). Result:
     text 688, ocr 23, garbled-font 251, needs-ocr 12. Coverage page shows a "Files read by OCR" list with a misread-words caveat.
   - DONE session 29: OCR'd the last 12 needs-ocr files with Tesseract (10 parallel workers, OMP_THREAD_LIMIT=1, 60-page chunks
     merged; ~20 min for 1,477 pages). ocr-tess.ps1 gained -From/-To and now deletes each page BMP after reading. Files: Bihar Economic
     Survey 2024-25 Hindi (634 p, hin), NIOS 317 Hindi polschindi (546 p) + Lesson 29 (hin), Mains GS 66th P1, 67th P1/P2, 68th P1, Prelims
     66th, 67th, 67th re-exam, 68th (official) and 71st (Drishti copy) (hin+eng). Coverage: text 688, ocr 35, garbled-font 251, needs-ocr 0.
     Quality: NIOS body text checked against the page image, near-exact. Prelims papers: psm 6 (and psm 3/1) read across BOTH columns,
     interleaving questions, and drop digits (17→7, "12, 3"→"2, 3") → usable for search only, NOT for the PYQ bank. To digitise them, crop
     each column before OCR (render, split the BMP at the gutter, OCR each half) and check every question against the image.
   - DONE session 30: 66th, 67th (cancelled), 67th re-exam and 68th Prelims (official booklets, English = even pages 2–44) are in the
     PYQ bank: +600 questions (bank now 1179). Method: tools/cut-sheet.ps1 splits each page at the slanted column rule; tools/ocr-tess.ps1
     reads each column in 3 Tesseract passes → content/ocr-cols, ocr-cols2, ocr-cols3. tools/parse-ocr-paper.mjs splits questions by
     structure (a finished option (E) ends a question; numbers by sequence), strips page furniture (Contd., footer booklet code, printed
     number). tools/check-ocr-paper.mjs votes 2-of-3 per field (or shared words when only edge specks differ) → content/ocr-check/<id>.json.
     content/pyq-ocr-fixes.json = hand corrections read off the page image ({paperId: {n: {checked, q?, A..E?}}}; only listed fields
     replace the vote): 66th 29, 67th 19, 67re 27, 68th 27 questions. Checked by eye: every vote disagreement and every flagged spot
     (₹ lost/as #%*, "·" decimals read as nothing, sub/superscripts, fractions, match-list codes, dropped "____" blanks found by a
     stroke detector, hyphen-joined compounds). Text where all 3 passes agreed and nothing was flagged was NOT read against the image:
     a rare misread word can remain there. build-pyq.mjs: a question enters only if voted ok or fixed+checked; textSource says which.
     Keys: 66th provisional (150/150 matched), 67re provisional (150/150), 68th final (149 + Q22 deleted), 67th cancelled has no key.
     Answer sanity (maths checked): 66 Q7/14/143/149, 67re Q18/20/25, 68 Q124/142/143 all agree with the key. Coverage page note updated.
   - DONE session 31: 60th–62nd, 63rd, 64th, 65th Prelims in the PYQ bank: +592 questions (bank 1771). The library copies are Drishti
     bilingual typeset copies (Kruti Dev Hindi block, then the same questions in English, per page) with a clean text layer — not
     the official booklets. tools/parse-text-paper.mjs: blocks split by structure (a number line after option (e), or after (d) when
     the copy dropped (e)); Hindi blocks dropped by an English-word score; misprinted option marks ("{d)", "(8)", 2nd "(a)") taken
     in order when exactly five; raised/lowered glyphs the text layer puts on their own lines are rebuilt (14th, C₆H₁₂O₆, cm²), any
     other (stacked fractions, exponents) is flagged; publisher "Ans." lines removed. Series found by testing the four key columns
     against certain facts + arithmetic: 60–62 D, 63 A, 64 D, 65 C (65th = first sitting 15.10.2019; the re-exam paper is not in the
     library, its key is). content/pyq-text-fixes.json: hand fixes from page images (render: scratchpad render-halves.ps1) and
     8 exclusions with reasons (60: Q23 garbled expression, Q26 Venn, Q29 pie, Q34 subscripts lost in print; 63: Q149 chart numbers
     don't fit the key; 64: Q127, Q129 misprinted, Q142 duplicate options). build-pyq.mjs TEXT_PAPERS + tidy() (₹ for `, camel-joined
     names split, letter-spaced/broken words). Every arithmetic question's keyed answer was recomputed and agrees. 64th key deletes
     3 (series D Q21, Q98, Q102). Caveat: plain text was not compared with the official booklet (none in library).
   - DONE session 32: Mains PYQ bank. content/mains-pyq-typed.json (24 papers, 275 questions: GS Paper I + II for 60th–62nd, 63rd,
     64th, 65th, 66th, 67th, 68th, 69th, 70th, 71st; Essay for 68th–71st) → tools/build-mains-pyq.mjs (validates shape + that the
     source PDF exists; `npm run mains`, also in `npm run content`) → src/content/mains-pyq.json → page /mains (src/pages/MainsPyq.tsx:
     filters exam/paper/section/search, ?id= deep link; marks, parts, either/or `alternatives`, chart `data`, `figureNote` badge,
     Devanagari `hi` for essay proverbs) + Mains entries in site search. Types MainsQ/MainsPart/MainsAlternative in lib/types.ts.
     66th–71st typed by hand from page images (OCR text only as a draft; 68th OCR unusable). 60th–65th from the Drishti typeset copies
     via tools/parse-mains-text.mjs drafts + scratchpad gen6065.mjs (slip fixes, section config, chart data from page images).
     Chart data rule: printed values (pie angles, tables, totals, labelled points) are recorded; unlabelled graphs get a figureNote
     instead of guessed values, except two line graphs read on exact grid lines (60 GS1 Q12, 63 GS1 Q12), which say so.
     Known gaps: 70 GS1 Q8(b) line graph values not reproduced; 70 GS2 Q1(c)–(e) and 70 GS1 Q8(b)(a)–(c) marks cut off in the scan;
     60 GS1 Q15(b) mark not printed; 65 GS1 Q12 Hindi pie in the Drishti copy is wrong (English one used). Years for 60th–65th left
     null (not in the papers). Not included: optional papers (General Hindi added in session 33; 71st Geography optional added in session 34).
     No answers: BPSC publishes none for Mains.
   - DONE session 33: General Hindi (qualifying, 100 marks) added to the Mains bank: 10 papers, 91 questions (60th–62nd, 63rd, 64th,
     65th, 66th, 67th, 68th, 69th, 70th, 71st) → bank now 34 papers, 366 questions. All typed by hand from page images (60–65 text
     layers are garbled Kruti Dev; 66–71 are scans/photos). Printed spellings kept on purpose (they are what students correct).
     Each paper's marks were checked to add to 100. Shape: paper "General Hindi", no `section` (built as null); part letters क…ञ (and अ/ब
     for 64th Q6); new `passage` field (précis); unlettered `अथवा` choices are `alternatives` with l "" and an editorial q
     "दोनों में से एक प्रश्न का उत्तर दीजिए :". build-mains-pyq.mjs: PAPER_ORDER General Hindi = 4, Devanagari letter check for Hindi
     only. MainsPyq.tsx: paper filter option, section select disabled for Hindi, passage block, lang="hi" on Hindi cards, 'अथवा'
     divider; passage included in page search and site search. Notes recorded in marksNote: 68th Q5 mark illegible (10 from total);
     60th Q1 mark not printed (30 from total); 65th Q3 heading misprinted in the Drishti copy (repeats the essay instruction over
     sentence-correction items); 63rd Q8 'सामाजिक' (sic, for सामासिक); 66th copy is out-of-order phone photos, Q5 shows no अथवा and
     Q6 heading is cut at the top. Merge script: scratchpad mergehindi.mjs (pre-merge backup scratchpad mains-pyq-typed.prehindi.json).
     Still not included: optional papers (see session 34).
   - DONE session 34: 71st Geography optional added to the Mains bank (the ONLY optional paper in the library:
     01_Previous_Year_Papers/Mains/71st/71st Mains Geography Optional.pdf, code 52/GA/CC/M-2026-13-A, GA-113). It is an OBJECTIVE
     paper: 100 four-option MCQs, bilingual scan of a candidate's copy (English on odd PDF pages; printed cover page missing). English
     text typed from page images; the candidate's ticks/circles ignored. No BPSC answer key in the library → options shown with no
     answer. Bank now 35 papers, 466 questions. Shape: paper "Geography (Optional)", no section, no marks, new `options` (4 strings).
     build-mains-pyq.mjs: PAPER_ORDER = 5, NO_SECTIONS set (Hindi + Geography), options validated. MainsPyq.tsx: paper option,
     section select disabled for both sectionless papers, (A)–(D) list + "no key" note, options in page search; search.ts indexes
     options. Merge script: scratchpad mergegeo.mjs (typed batches scratchpad geo/q*.json, "AR" shorthand expanded; backup
     mains-pyq-typed.pregeo.json). Other optional subjects: none in the library at the time (downloaded in session 35).
   - DONE session 35: optional papers downloaded (with the user's permission) and added to the Mains bank. 14 files were downloaded from
     public Testbook and Examdhara pages into 01_Previous_Year_Papers/Mains/<exam>/<exam> Mains <Subject> Optional.pdf; the "67th
     History Optional" file turned out to be GS Paper I and was deleted, leaving 13 papers:
     History 64th, 65th, 66th (long-answer, Sections I/II each with Part A/B) and 68th, 69th, 70th (100 MCQs each);
     Public Administration 63rd, 64th, 65th; Labour and Social Welfare 64th, 65th, 66th; Political Science and IR 65th.
     All are long-answer papers (12 questions, answer 6) up to the 66th; objective 100-MCQ, 2 h papers from the 68th. No answer
     keys anywhere → MCQ options shown with no answer. Most copies are candidates' photos/scans: their ticks, circles and highlights
     are ignored (never used as answers). English text typed where present; typos kept as printed. Known gaps: the 68th History copy
     has only the Hindi pages, so it is typed in Hindi (paper-level `lang: 'hi'`); the 65th LSW copy lacks the cover page and
     printed page 5 (Q8, Q9 missing; a search for another copy found none. Prepp's "BPSC 2019 Mains Labour and Social Welfare"
     PDF, listed under the 65th optionals, is really the 64th paper, code 06/FD/CC/M-2019-16); the 63rd/65th PA and 65th LSW instructions pages are missing; the 64th History Q12 marks
     note says its last digit is cut off. Years from paper codes (63rd 2018, 64th/65th 2019, 66th 2021, 68th/69th 2023, 70th 2025).
     Bank now 48 papers, 884 questions (+13 papers, 418 questions). build-mains-pyq.mjs: PAPER_ORDER 6–9 for the new papers;
     a question with `options` must have no section (works for History's mixed long-answer and MCQ papers); new question
     field `part` ('A'|'B', needs a section); paper `lang` ('hi' only). types.ts: MainsPaper union, `part`, `lang`.
     MainsPyq.tsx: paper options, "Section II · Part A" label, lang="hi" for `lang` papers, updated subtitle. search.ts unchanged
     (already indexes options). Merge script: scratchpad mergeopt.mjs (typed files scratchpad optp/*.json; backup
     mains-pyq-typed.preopt.json). Checked: build, tsc, validate-lessons 0 errors, /mains in the browser (filters, Part label,
     Hindi MCQ card, site search).
   - DONE session 36: PROJECT_STATE.md reorganised (Roadmap table + Rules at the top, history below as the session log, stale
     "NEXT" notes removed, mojibake fixed; pre-edit copy in scratchpad PROJECT_STATE.pre36.md). 6-month course now inside the app:
     tools/build-course.mjs (`npm run course`, also in `npm run content`) reads 05_Strategy_and_Techniques/6_Month_Course_Day_by_Day.csv
     (182 days, 07-12-2026 → 06-06-2027) and a hand-made MAP (day → kind + lessons, topic numbers like "mod-inc:4-6") →
     src/content/course.json. Kinds: learn 104, weekly 26, review 10, subject-test 7, mock 6 (+ day-1 diagnostic), analysis, weakest,
     mains-paper, ca, ca-test, remock, rest. All 77 lessons are linked. 12 "gap" days say which course topics have no lesson yet
     (roadmap step 8). Mock swaps, stated on the day: Day 123 uses the 67th re-exam (the first 67th was cancelled, no key); Day 166
     uses the 65th instead of the 70th (no key in the library). The build fails on an unknown lesson/topic, a missing day or a mock
     with no official key. src/lib/course.ts builds each day's numbered steps (revise → learn → practise → Mains answer → reading;
     other kinds have their own steps). Steps auto-tick when the lesson/topics are marked done or a test named "Day N · …" exists;
     the rest are ticked by hand. Store: new `course` (day → steps/done/score/notes) and settings.courseStart (moves all dates).
     Pages: /course (Course.tsx: all-days grid by phase/week, day view with steps, score/notes, mark complete, ?day=N), Dashboard
     "Today in your course" card, sidebar link, MainsPyq accepts ?exam=&paper=. Checked: tsc, vite build, validate-lessons 0 errors;
     browser (view only, no progress written): days 1, 6, 7, 37, 40, 67, 166, 171, 173, 180, Dashboard card, Mains link.
   - DONE session 37 (roadmap step 7): Mains answer-writing practice. src/components/AnswerPad.tsx opens under any non-MCQ card on
     /mains ("Write an answer"): textarea (lang="hi" for Hindi papers), timer that starts on first focus, word count, guide
     "about 0.6 min per mark" + words 12–16 per mark (the mains-answer lesson's 6/8/38-mark table; none for Essay and General
     Hindi), autosave 1 s after typing, Save and close, Delete (confirm). Self-check list of 7 items taken from mains-answer
     topics 3, 4 and 6 (no grading by the app). Store: `mainsAnswers` (question id → text, seconds, created, updated, checks), part
     of Settings → Backup. Card shows words · minutes · self-check n/7 · saved date; filter "Only my answers (n)" (also ?mine=1).
     Course: the "Write one Mains answer" step auto-ticks when an answer is saved on that course day's date. Checked: tsc, build,
     validate-lessons 0 errors; browser: typed a test answer, autosave + checklist stored, filter, then deleted (mainsAnswers {}).
   - NOW session 38 (roadmap step 8): lessons for the course gap days. Plan: 9 new chapters added to tools/build-curriculum.mjs
     (status planned until written), written in course order, each a full chapter from extracted book text with page citations:
       1. mod-post-1947 (new unit mod-u3, days 37–39) — DONE: Politics in India Since Independence ch. 1, 2, 5, 6; 9 topics,
          12 practice, 14 flashcards; PYQs 64th q61, 66th q140, 66th q41, 69th q109 (keys), 70th re-exam q28 (no key).
          Days 37 (topics 4–5), 38 (1–3), 39 (6–9) now use it; their gap notes are removed.
       2. mod-world (day 40) — DONE: Class 10 India and the Contemporary World II ch. 1 (dump icw2-ch1), Themes in World
          History ch. 6 timeline (pp. 130–134), Introductory Macroeconomics ch. 1 p. 5, NIOS 317 L29–30 (dumps nios317-l29/30),
          Contemporary World Politics ch. 1 and 4. 8 topics, 12 practice, 14 flashcards; PYQs 60th–62nd q57, 67th re-exam
          q68 (keys), 70th q24 (no key); Mains links in exam.note. World Wars / Russian Revolution details are "added" (no
          Class 9 history or rationalised-out chapters in the library).
       3. pol-citizenship (days 44, 47) — DONE: Constitution Part I–II and Art. 368 (coi printed pp. 2–5, 228–229),
          Political Theory ch. 6 (new dump pt-ch6), Indian Constitution at Work ch. 9 (icw-ch9). 8 topics, 12 practice,
          14 flashcards; PYQs 60th–62nd q130, q131, 66th q106, 69th q102, q108 (keys), 70th re-exam q19, q118 and cancelled
          67th q34 (no key); Mains 63rd GS2 Q4 (basic structure). Citizenship Act 1955 details, OCI, CAA and older cases are
          "added" (no copy of the Act in the library). Day 44 = topics 1–4; day 47 = topics 5–8 + pol-judiciary:5.
       4. pol-governance (day 61) — DONE: NIOS 317 L24 and L36 (dumps nios317-l24/l36; l35 dumped, not used), NCERT
          Class 9 Understanding Society Part II ch. 4 "Governance and Public Policy" (dump c9b-ch4), Class 9 Part I ch. 6
          p. 144 (c9a-ch6), Democratic Politics II ch. 5 p. 74 (dp2-ch5, RTI case). 7 topics, 12 practice, 14 flashcards;
          PYQs 67th cancelled q109, q110, q54 (no key); Mains 65th GS2 Q4 (e-governance in Bihar), 65th Pub Ad Opt Q3.
          NIOS L36 is outdated (no Lokpal; CVC non-statutory): flagged with a warn callout; Lokpal Act 2013, CVC Act
          2003, RTI details, Second ARC, Bihar laws are "added". Day 61 = whole lesson (pol-bodies:5 dropped).
       5. geo-transport (day 86) — DONE: India People and Economy ch. 7 (ipeco-ch7), Class 10 Contemporary India II
          ch. 7 "Lifelines" (new dump ci2-ch7), NIOS 316 L20 (nios316-l20; FDI/trade parts not used). 8 topics,
          12 practice, 14 flashcards; 12 PYQs (9 keyed: 60–62 q110 q119, 63 q112, 65 q149, 66 q91 q92 q114, 68 q65,
          71 q42; no key: 70 q71 q145, 67 cancelled q32). Conflicting figures (coastline, NW-5, HVJ) shown per book.
          Days rebalanced: 85 = whole geo-resources, 86 = whole geo-transport.
          WARNING learned here: never rewrite a source file with PowerShell Get-Content/Set-Content (PS 5.1 reads ANSI
          and writes UTF-8 with BOM, mangling – and other non-ASCII). It broke build-course.mjs once; repaired by
          reversing the cp1252 round-trip. Use the Edit tool for file changes.
       6. geo-disasters (day 89): India Physical Environment ch. 6, NIOS 316 L13.
          DONE (session 38): 8 topics (concepts, classification, earthquakes+tsunami, cyclones, floods, droughts+heat wave,
          landslides, management+Sendai), 12 practice, 16 flashcards. Dumps: ipe-ch6 (dump p.N = book p.52+N), nios316-l13.
          pyqIds (all keyed): 69thcceprelims-q82, 64thcceprelims-q27, 68thcceprelims-q77. Mains: 67th/66th/65th GS2 Bihar
          floods+drought, 65th GS1 Q9. MAP 89: 'geo-disasters bih-geography:3' (old gap note also mentioned world-map places;
          no lesson covers those yet). Added-from-textbooks facts marked (NDMA chairs, NDRF 16 bn, Kosi 2008, Patna Zone IV, lightning).
       7. eco-hd-sdg (day 103): DONE (session 38). Sources: NCERT Fundamentals of Human Geography ch. 3 (dump fhg-ch3,
          p.N = book 12+N; pp. 1, 6–8 garbled), NIOS 316 L23 + L24 (dumps nios316-l23/-l24). 8 topics (idea, pillars,
          approaches, measuring, india-states, road-to-sdgs, sdgs, india-sdg), 12 practice, 16 flashcards. pyqIds: 63rd-q104,
          71st-q26, 71st-q36, 69th-q34, 60th62nd-q53, 68th-q83 (keyed), 70th re-exam-q93 (no key). Mains: 66th GS2 Q8 (Saat
          Nischay), 64th GS1 Q7/Q9, 64th PubAd Q8. NIOS misprints flagged (SDG 3 text, Brundtland definition, MDG 7 missing,
          GDP vs GNI, odd 1990 state values). MAP 103 = 'eco-hd-sdg' (eco-basics:5 / eco-poverty:3 dropped: their lessons run
          on days 92 and 101); eco-hd-sdg added to H.eco so the day-104 economy test includes it.
       8. soc-society (day 144): DONE (session 38). Sources: NCERT Indian Society ch. 1, 3, 4, 5, 6 (dumps is-ch1..is-ch7;
          book page numbers are printed in the text; ch. 2 demography left to geo-population, ch. 7 is project work).
          9 topics (lens, caste-features, caste-change, tribes, family, market, exclusion, women-disability, diversity),
          12 practice, 16 flashcards. pyqIds: 65th-q39, 71st-q93, 64th-q72, 69th-q105, 69th-q103, 67th re-exam-q124,
          66th-q86, 66th-q98, 65th-q148, 71st-q17 (keyed) + 70th re-exam-q123 (no key). Mains: 66th GS1 Q4, 60th GS2 Q2,
          64th GS1 Q4, 67th GS2 Q6, 69th essay 5. Added facts marked (Lokur criteria, Bhil largest, Mizoram, Bihar caste
          survey 2023, Karpoori Thakur formula, Mahadalit 2007). MAP 144 = 'soc-society'; added to H.cul (day 146 review).
       9. DONE soc-change (day 145): culture / cul-u2, 115 min, 9 topics from NCERT Social Change and Development
          in India ch. 1–8 (colonial, industry-urban, cultural, constitution, rural, industrial, globalisation,
          media, movements). 15 Prelims PYQs (14 keyed; 70th re-exam AITUC q113 has no key), 6 Mains questions.
          Book slips flagged: Deccan riots printed as 1857 (1875); Bardoli 1928 placed inside non-cooperation.
          Added + marked: Bihar 50% panchayat seats for women (2006), Sahajanand as Kisan Sabha founder/AIKS president,
          Art. 243M, Hicky's Bengal Gazette. Day 145 MAP line and the cul H-list updated; all checks pass;
          browser-tested in a background tab, soc-change keys removed, tab closed.
     After each: update the build-course MAP for its days, then validate-lessons, curriculum + coverage, course, tsc, browser
     check in a background tab. Note: opening a lesson writes s.lessons[id] and s.last; remove them after a test (done for
     lessons 1–2). The store does not sync between tabs: the user's own open tab keeps its in-memory state and overwrites
     localStorage on its next save, so never reload the user's tab; edit localStorage only to drop the test lesson's keys.
     Now: 86 chapters, 86 complete, 0 planned; course gaps 0. Roadmap step 8: 9 of 9 — DONE.
     Test traces of lesson 3 removed too (studyLog seconds from the test tab are left; the user's tab overwrites them).
   - DONE session 38 (user request): PDF links in every lesson. Under each lesson title a "Read the original:" strip lists
     every book/document source (not the question papers) as a small 📄 link with its size (amber when over 20 MB); each
     topic's "Source:" line gets "📄 PDF Ch. N (size)" links for the chapters it cites. src/lib/sourceMatch.mjs (shared JS,
     with .d.mts types) matches topic source lines to lesson.sources by chapter number, class, book words and abbreviations
     (KT, IED, ICW, Macro…); it links nothing when unsure — 392/436 topics linked, the rest are method/paper topics.
     src/components/SourcePdf.tsx (PdfLink, ReadStrip, pdfHref). tools/build-source-files.mjs (`npm run sources`, also in
     `npm run content`) fails if a lesson source path is missing and writes src/content/source-files.json (198 files, sizes).
     PDFs are served by the vite /library/ middleware, so links work only when the app runs via dev or preview server.
     New lessons: run `npm run sources` after adding sources.
- Session 39 (2026-12-07): roadmap step 9 DONE. pyq.json already had status 'deleted-by-bpsc' for the 9 dropped questions
  (71st q11, q75, q96, q118; 69th q33; 68th q22; 64th q21, q98, q102); tests/mocks/course already exclude them.
  Fixed the lesson PYQ card (src/pages/Learn.tsx): a "Question dropped by BPSC" pill and the note "BPSC dropped this question
  in its final official key", instead of the wrong "official key not in your library" (affected mod-quit-india q96,
  bih-geography and geo-resources q118). PyqBank pill renamed "Question dropped by BPSC" with a clearer note.
  tsc + validate pass; browser-tested in a background tab, the touched localStorage keys restored, tab closed.
  Known: 71st q75's official remark text carries stray extraction text ("125 . Dele ted 25 . Deleted 50 . Deleted").
- Session 40 (2026-12-07): roadmap step 10 DONE. All 251 garbled-font files decoded (252nd, 7cab1f58c90e, already has OCR):
  148 Hindi NCERT, 99 NIOS Hindi, 5 old Mains General Hindi (60th–66th).
  - tools/kruti.mjs: kruti(line, { variant, english }). Classic mode (old Mains papers) unchanged — h60u/h63u/h64u/h65u re-decode
    byte-identical. Variant mode (NCERT/NIOS font): osQ/OksQ = के, oqQ = कु, oaQ = कं, osaQ = कें, oZQ = र्क, ozQ = क्र, ÙkQ = क्त,
    m¡Q = ऊँ, izQ = फ्र, I+kQ / I+ksQ = फ़ / फ़े, ”k = ज़, T+k = ज़, £ = र्+ि, ¯ = िं, / = ध, Ï = स्र, Ük = श, Ú = फ्र, Ý = फ्,
    Ô = ्य, Í or leading ½ = ऋ, îó = ड्ड, • inside a word = ख; \ = ?, ^ * = ‘ ’, μ = —, » = %, @ = /, $ = +, trailing _ = ;,
    ¼ or ) closes a bracket only when one is open on the line (else द्ध); post-fixes ाे→ो, ं before a vowel sign moved after it.
    English words printed in the Hindi books are kept: tools/decode-garbled.mjs builds a list (1,295 words, content/decoded/
    _english-words.json) = common in the library's English books, rare in the Kruti files, and the Kruti reading is not a word in the
    library's Unicode Hindi texts (stops can/thus/tax = बंद/जीने/जंग); ALLCAPS abbreviations and roman list numbers are kept too.
  - tools/decode-garbled.mjs [filter] → content/decoded/<id>.json {path, engine, variant, quality, pages}. quality = Hindi share of
    non-English letters: all ≥ 0.97 except NIOS 317 first page 0.94 (addresses), NIOS 318 L23 0.947 / L17 0.954 (formulas TR, P×Q).
    Word check: 94.6% of 1.67 M decoded words occur in the library's Unicode Hindi texts; the most frequent misses are real terms
    (फर्म, लोच, समष्टि, सूर्यातप). Known leftovers: a few हैंं-type doubles, closing brackets as द्ध where no '(' was on the line,
    English words outside the list (e.g. Imperium) come out as junk Devanagari.
  - New tools/libtext.mjs (readPages: OCR > decoded > raw; isReadable). where / grep-raw / show / dump now use it, so decoded Hindi
    is searchable (results marked [decoded] / [ocr]). PowerShell 5.1 mangles Devanagari command-line arguments: pass Hindi
    patterns as \u escapes via node -e (see session 40 transcript) rather than typing them in PowerShell.
  - build-coverage: status 'decoded' (keeps origStatus) + `decoded` list; Coverage page label "Legacy Hindi font – decoded" and a
    list with scores and a caveat. Coverage now: text 688, decoded 251, ocr 35, unreadable 0. tsc + validate pass; Coverage page
    browser-tested in a background tab (no storage change), tab closed. The in-app Search still indexes lessons/PYQs only — library
    full text (≈24 MB decoded) is searched with the tools, not in the browser.
- Session 41 (2026-12-07): roadmap step 11 DONE (scope agreed with the user: "UI + Hindi PYQs first"; lessons stay English).
  - Hindi PYQ text: tools/build-pyq-hi.mjs (`npm run pyq-hi`, also run by `npm run pyq` and `content`) reads the Hindi UnlockIAS
    copies of the 69th, 70th, 70th re-exam and 71st Prelims (same booklet series and paper code as the English copies), aligns by
    question number, and accepts a pair only if the option count matches and the sorted digit lists of the question and of every
    option match (० after a Devanagari letter is an abbreviation dot, stripped; Devanagari digits normalised). Output
    src/content/pyq-hi.json {pyqId: {q, options}} (274 KB) + content/pyq-hi-report.json. Accepted 574: 71st 148/150 (Q16, Q60
    rejected), 69th 144/144, 70th 143/143, 70th re-exam 139/142 (Q19, Q71, Q126 rejected). Rejected ones show in English.
  - i18n design: src/lib/i18n.ts — every UI string is written inline as tr('English', 'हिंदी'); tr() reads getState() directly, and
    App wraps the tree in key={lang}, so switching language remounts everything (no context needed). title(id, en) gives Hindi
    subject/unit/chapter names from src/content/titles-hi.json. settings.lang ('en'|'hi', absent = English); switch in Settings
    ("Language / भाषा") and the header हिं/EN button; <html lang> follows it.
  - content.ts: pyqHi + shownText(x) → Hindi q/options when the UI is Hindi and a Hindi version with the same option count exists.
    Used at display time (PyqBank card with a per-card हिंदी/English toggle, Learn exam-section PYQ cards with an "English version"
    expander, TestPlayer, Results), so saved tests and answers are unchanged (option order is identical in both copies).
    Search indexes the Hindi PYQ text too. FlatChapter gained unitId (for Hindi unit names).
  - Translated: App, ui.tsx, Settings, Dashboard, Course + lib/course.ts day steps (kindLabel()), Subjects, Learn (chrome only),
    QuestionCard, PyqBank, Tests, TestPlayer, Results, MainsPyq (paper names; m.hi shown first in Hindi mode) + AnswerPad, Revision,
    Search, Planner, CurrentAffairs (category values stay English, display translated), Coverage (headings/labels; long technical
    notes stay English), SourcePdf.
  - Deliberately left English: lesson content (theory, summaries, flashcards, practice), course.json topics/notes, PYQ subject tags,
    exam names, test names saved in history (testTaken() matches them), the source/explanation lines inside TestQ, Mains question text.
  - Checks: tsc, validate-lessons (0 errors), vite build pass. Browser test in a background tab: Settings switch, PYQ bank (71st Q5
    Hindi + toggle), Course day 8 (Hindi chapter names in steps), soc-change lesson (3 Hindi PYQ cards), 71st mock in the test player
    (Hindi Q1, not submitted). Afterwards restored exactly the keys the test touched: settings.lang removed (user had none), `last` and
    lessons['soc-change'] removed (did not exist before), active-test key removed; studyLog for today (90 s) could not be told apart
    from the user's own time and was left. Tab closed.
- Session 42 (2026-12-07): roadmap step 12 started. User chose "Whole lessons, pilot first". Pilot written; batches wait for the
  user's verdict.
  - tools/hindi-source.mjs <lessonId> [maxChars]: maps a lesson's English NCERT/NIOS sources to the Hindi editions and prints their
    text (OCR > decoded > raw), for terms and name spellings.
  - tools/validate-hi.mjs (`npm run validate-hi`, now last step of `npm run content`): parallel walk of each lessons-hi file against
    its English lesson. Copy fields (id, subjectId, unitId, status, estMinutes, sources, pyqIds, t, kind, type, label, answer) must be
    identical; arrays same length; same keys (only top-level `translation` extra); per string the sorted number list must match
    (Devanagari digits and thousand commas normalised); a string ≥12 chars with no Devanagari is an error unless it is an unchanged
    code like "A-2, B-4, C-1, D-3"; Latin share >45% on ≥40 chars is a warning; translation.note required.
  - Pilot src/content/lessons-hi/anc-harappan.json: full translation (11 topics, exam, summary, 14 practice, 17 flashcards).
    Terms from the Hindi NCERT 'भारतीय इतिहास के कुछ विषय-I' ch. 1 (दुर्ग, निचला शहर, विशाल स्नानागार, मालगोदाम, चबूतरे, श्रम-दिवस,
    हौदी, जलबद्ध, शवाधान, फ़यॉन्स, सेलखड़ी, लाजवर्द मणि, चर्ट, बाट, मुद्रांकन, मनके, मृदभाण्ड, आद्य शिव, मातृदेवी, अनुवर्ती संस्कृतियाँ,
    स्तर क्रम विज्ञान). Numbers kept per string ("four million" → चालीस लाख; "two-thirds" → दो-तिहाई). Mnemonics re-made in Hindi.
    Validator: 0 errors, 0 warnings.
  - content/hi-review.json: doubtful/discrepant points (Hindi NCERT prints "एस-एन- राव" for S.N. Roy – kept रॉय; Hindi NCERT
    chronology gives 1921/1922; no NCERT Hindi term found for "hoard" – used जमाखज़ाना; Hindi mnemonics for the user to judge).
  - App: content.ts `lessonsHi` (glob of lessons-hi, only ids that exist in English); Lesson type gained optional `translation`.
    Learn: in Hindi mode shows the Hindi lesson when it exists (Hindi h1, English title under it, amber note with the translation
    note and a "Read in English" / "हिंदी में पढ़ें" toggle, reset per lesson); other lessons keep the "still English" note.
    Practice ids/answers are shared, so attempts and revision cards line up; flashcards added on completion use the language shown.
    Blocks: hinglish label is "सरल शब्दों में:" when the text is Hindi. Search indexes Hindi lessons (titles end "(हिंदी)") and its
    Hindi help text was updated. Subjects shows a "हिंदी में उपलब्ध" pill. (Coverage/Course badges not added yet.)
  - Checks: tsc, validate-lessons, validate-hi, vite build pass. Background-tab test: Hindi lesson renders (all 11 Hindi topic
    headings, Hindi practice), toggle to English and back works, Subjects pill shows, search "विशाल स्नानागार" finds 4 Hindi lesson
    hits. Note: Search page does not read ?q= from the URL (only the input box). Restored settings.lang = "en" (user's value) and
    removed `last` and lessons['anc-harappan'] (did not exist before); tab closed.
  - Batch 1 (user approved the pilot: "Yes, start batches"): exam-pattern, anc-vedic, anc-mahajanapadas translated (course
    order; the pilot anc-harappan was out of order). validate-hi: 4 of 86, 0 errors, 0 warnings (code rule widened to allow
    unchanged sums like "900 + 120 = 1020"). Ordinals keep the digit: 72वीं, 6ठी, 4थी, 5वीं, 2री. exam-pattern uses BPSC Hindi exam
    terms (प्रारंभिक/मुख्य परीक्षा, अर्हक, मेधा सूची, शुद्धि-पत्र, पिछड़ा/अत्यंत पिछड़ा वर्ग). anc-mahajanapadas: गण, संघ, राजगाह,
    अजातसत्तु confirmed in the decoded Hindi NCERT ch. 2; अल्पतंत्र and धर्मसूत्र not found there (decoded text may be incomplete) –
    listed in content/hi-review.json with the new Hindi mnemonics. tsc, validate-lessons, build pass. Background-tab check: all three
    show Hindi titles, the translation note, Hindi topics; no Latin-heavy paragraphs; Hindi PYQ cards in vedic/mahajanapadas;
    3 "हिंदी में उपलब्ध" pills on Ancient History. Restored settings.lang "en"; removed `last` and the three lessons' progress
    entries (none existed before); tab closed.
- Session 43 (2026-12-08): step 12 batch 2 (user: "Yes, next batch"): anc-buddhism-jainism, anc-mauryas, anc-post-mauryan
  translated. validate-hi 7 of 86, 0 errors, 0 warnings; validate-lessons, tsc, build pass.
  - Terms checked with tools/hindi-source.mjs against the decoded Hindi NCERT Themes I ch. 4 and ch. 2 (e.g. आजीविक, लोकायत,
    महाप्रजापति गोतमी, गृहपति, अनित्य, मध्यम मार्ग, दीपवंश; मेगस्थनीज़, पियदस्सी, महामात्त, तोसलि, सुवर्णगिरि, उपसमितियाँ;
    सरदार for "chief", देवपुत्र, माट, सुदर्शन झील, केरलपुत्र). The Hindi art NCERT is not in the decoded text, so Mauryan and
    post-Mauryan art terms are standard forms (फलक, एकाश्म, हखामनी, दीदारगंज यक्षी…) – listed in content/hi-review.json.
  - Number rule reminders: keep digit ordinals (1ली, 3री, 6ठी); where the English uses a word ("first century") the Hindi uses a
    word too; big figures stay in digits ("600,000", not "छह लाख").
  - Browser check: the preview server had stopped and was restarted; the new pane had NO saved data (localStorage empty – the
    user's earlier state lives in the previous pane generation, not touched by me). Tested in a background tab: all three lessons
    show Hindi titles, translation note, Hindi topics and Hindi PYQ cards; no Latin-heavy paragraphs; Ancient History shows 6
    "हिंदी में उपलब्ध" pills. Afterwards removed the storage key the test created (storage empty again, as before); tab closed.
  - Next batch in course order: anc-guptas, anc-harsha-palas, anc-nalanda; then med-early, med-sultanate, med-vijayanagara.
- Session 44 (2026-12-08): user asked "Modernise landing … give priority in % to all subjects and chapters and add them on
  landing page." Done:
  - tools/build-priority.mjs → src/content/priority.json (run with `npm run priority`; also part of `npm run content`).
    Counts the 1,771 Prelims PYQs (60th–71st) per subject and chapter: hand links in lessons' exam.pyqIds first (406), else
    keyword match inside the question's auto subject tag (965); Bihar chapters only when the text names Bihar/a Bihar place;
    GMA split by pattern (DI / arithmetic / reasoning). 25 current-affairs and 375 unmatched questions are reported, never
    forced. Subject % = share of all 1,771; chapter % shown as share of its subject, band (Very high ≥3 %, High ≥1.5 %,
    Medium ≥0.5 %, Low) from share of all. Also "last 4 papers" (69th, 70th, 70th Re, 71st) share for a trend arrow.
    Top: Science 16.4 %, Bihar 16.1 %, Geography 9.3 %, Polity 9.0 %, GMA 8.6 %, Modern 8.1 %, Economy 7.7 %.
    Keyword lists are approximate: improve them (or add pyqIds in lessons) to raise accuracy.
  - Dashboard.tsx redesigned: gradient hero (greeting, countdown, syllabus ring, Continue/Test/PYQ buttons), accent stat
    tiles, step-chip course card, "Exam priority" panel (expandable subjects → chapter % with links to /learn), "High-yield
    chapters to study next" (top 8 unfinished by PYQ share), priority pill on subject progress cards. Method note on page.
  - tsc + build pass; checked in a background tab (no overflow at narrow width; tab closed; no storage touched).
  - Matcher improved (user: "Yes, improve it"); unmatched 375 → 95. Changes in tools/build-priority.mjs:
    EXTRA keyword lists for every chapter (+ STOP list of ambiguous short words such as "who", "lead", "son");
    maths/reasoning patterns (REASON_RX, RELATION_RX, MATH_RX) send GS-tagged arithmetic/reasoning to GMA chapters;
    "Mental Ability"-tagged questions that do NOT look like maths/reasoning (111 of them, e.g. "Montford Reforms",
    "Eleventh Schedule") are treated as untagged, because the auto tag was wrong; news-type questions (CA_RX: years
    2015+, summit, award, sports…) go to the current-affairs bucket (74); if the tagged subject finds nothing, all
    subjects are tried (46). New counts: Science 19.0 %, Bihar 14.2 %, Geography 11.7 %, Modern 11.1 %, Polity 9.7 %,
    Economy 7.8 %, GMA 6.9 %. Review aid: `$env:PRIORITY_DEBUG="<file>"; node tools/build-priority.mjs` writes every
    question's chapter to <file>. Known weak spots: generic words still misplace a few (spot-check ~1 in 10 looked wrong).
- Session 45 (2026-12-08): user asked "analyse all pyq and syllabus. and improve priority list and %." Done:
  - NEW src/content/pyq-chapters.json: every one of the 1,771 Prelims PYQs (question + options) was read by Claude (AI)
    and given ONE main chapter, or "current-affairs" for pure news (awards, sports, people, summits, days). 268 are current
    affairs. NOT human-checked: to correct a question, edit its entry in that file and run `npm run priority`.
    Rules used: topical-but-syllabus questions go to their chapter (HDI → economy, ISFR → geography, ISRO → sci-tech);
    Bihar-specific → Bihar chapters; Bihar's role in the freedom movement → modern-history chapters (Champaran → Gandhi);
    Nalanda/Vikramshila → ancient. Agreement with lessons' practice pyqIds: 302 of 406 (practice links can cross-list).
  - tools/build-priority.mjs now uses pyq-chapters.json first; lesson pyqIds and keyword matching are only fallbacks for
    PYQs missing from it (currently none; unmatched 0). Priority % = average of (share in all 12 papers) and (share in the
    last 4 papers: 69th, 70th, 70th Re, 71st). Per-paper counts (byExam) stored for sparklines.
  - Official Prelims syllabus (7 areas, from the notification) added as `areas`: Polity & Economy (+Bihar economy) 20.5 %,
    General Science 20.1 %, Geography (+Bihar) 14.2 %, Current events 14.1 %, National Movement (+Bihar's part) 13.6 %,
    History of India (+Bihar) 10.9 %, GMA 6.6 %. Chapters never asked in 12 papers: cul-performing, gma-di.
  - Subjects by priority: Science 20.1, Modern 14.0, Bihar 10.7, Geography 10.4, Polity 8.4, Economy 7.6, GMA 6.6,
    Ancient 4.4, Medieval 2.6, Culture 1.2. Top chapters: sci-physics 5.3, sci-chemistry 5.3, gma-reasoning 4.3,
    sci-biology 4.1, bih-geography 3.8, mod-gandhi 3.2.
  - Dashboard: new "Priority by official syllabus area" panel (7 cards: %, ≈ questions of 150, trend, sparkline);
    subjects/chapters ranked by priority with all-papers / last-4 figures and per-paper sparklines; current-affairs row;
    never-asked chapters listed; high-yield list (top 10 unfinished) by priority; method note says AI-read, not checked.
    tsc + build pass; checked in a background tab (no overflow; tab closed; no storage touched).
- Session 46 (2026-12-09): user asked "check all things, % of question asked and topics and other all are correct." Done:
  - Independent recount (scratchpad verify.mjs) from pyq.json + pyq-chapters.json: every subject/chapter/area/CA count,
    per-paper count and % matches priority.json; subjects + current affairs = 1,771; areas = 1,771; no duplicate ids or
    duplicate questions inside a paper; every PYQ has a valid chapter.
  - Bug fixed: priority was averaged from already-rounded %, so ~20 values were 0.1 too high (e.g. Culture 1.2 → 1.1).
    build-priority.mjs now rounds once.
  - Second full read of all 1,771 assignments (grouped by chapter). 17 moved to the chapter whose lesson teaches them:
    10 Bihar census questions (sex ratio, density, growth, ST share) bih-geography → bih-economy (topic 6, Population);
    6 clock / symbol-substitution questions gma-arith → gma-reasoning (topics 2 and 6); 66th q74 (separate electorates)
    mod-expansion → mod-inc. pyq-chapters.json method text corrected (it wrongly said lesson links override it).
  - Syllabus areas: Plassey/Buxar, British expansion, land revenue and post-1947 moved from "National Movement" to
    "History of India" (the movement = 1857 onward). Areas now: Polity & Economy 21.0, Science 20.1, Current 14.1,
    Geography 13.7, History 12.9, Movement 11.6, GMA 6.6. Subjects unchanged except Culture 1.1.
  - Known limits (not errors): 29 question numbers are absent from the library copies (69th 6, 70th 7, 70th Re 8,
    60–62nd 4, 63rd 1, 64th 3; e.g. the 69th copy jumps Q9 → Q11), so % are of the 1,771 held; the cancelled 67th
    sitting counts as one of the 12 papers; 4 questions are short but genuine ("Liver stores", "Insulin is"…).
  - tsc + build pass; background tab shows the new numbers (tab closed; no storage touched).
- Session 47 (2026-12-09): user asked for a Notes tab in the menu, with notes "saved, extracted, read or exported in json". Done:
  - Data: `notebook: Note[]` in the store (types.ts `Note`, `NoteLink`; blank() default []), separate from the old
    per-chapter `notes` box (kept; shown in the Notes tab as "Chapter notes", editable there, "Make full note" copies it).
    Note = id, title, body, tags, subjectId?, pinned?, link? (lesson|pyq|mains|ca|day|practice), created, updated, trashed?.
    Included in Settings → full backup automatically.
  - src/lib/notes.ts: create/save/trash/delete/duplicate, noteFor(link) for linked notes, TEMPLATES (topic, PYQ
    mistake, Mains points, current affairs, Bihar fact sheet), JSON file format
    `{format:'bpsc-saral-notes', version:1, exported, count, notes[], lessonNotes?}`, parseNotesJson (accepts that
    file, a full app backup, an array of notes or one note; skips empty entries), planImport/applyImport (merge: new
    added, same id keeps the newer `updated`, nothing deleted, a differing chapter note gets the file text appended;
    replace: notebook = file, with a confirm).
  - src/pages/Notes.tsx (route /notes, menu 🗒️ Notes after Revision; ?id= opens a note, ?chapter= a chapter note):
    list with search, views (All / Pinned / Linked / Chapter notes / Trash), subject filter, tag chips, sort; editor
    with autosave (500 ms debounce), Write/Read toggle (Read renders # heading, - bullets, 1. lists, **bold** as React
    elements, no HTML), pin, flashcard (addCards 'note:<id>'), per-note JSON export, copy, Trash/restore/delete for
    ever, Empty Trash. Header: New note (templates), Export JSON (all / shown, optional chapter notes), Import (preview
    of added/updated/unchanged before applying), Read file (view a JSON file without importing, then "Import these…").
  - "📝 Note" button (components/NoteButton.tsx; becomes "My note" when a linked note exists): chapter page header,
    PYQ Bank cards (body = question + options + official answer; subject from pyq-chapters.json), Mains PYQ cards.
    Chapter "My notes" box has "Open in Notes →". Search includes notebook notes.
  - tsc + build pass. Tested in a background tab: create from template, autosave, tags, Read rendering, single-note
    export (download intercepted), import preview + merge (1 added, 1 updated, 1 empty skipped, chapter note), read-only
    viewer, bad-file message, PYQ note button (link, subject, body), search hit, pin, flashcard, trash; no overflow at
    375 px and 1280 px. Fixed during test: new notes open in Write mode; import closes the open editor; menu icon 🗒️
    (📝 was Tests). Test data removed: only notebook/notes/cards restored to their snapshot; tab closed.
- Session 48 (2026-12-09): user asked to "improve this to a better version" (the Notes tab). Done:
  - Formatting (components/NoteView.tsx, shared by editor, file viewer, history, print): checklists `- [ ]`/`- [x]`
    (tickable in Read view), `| tables |`, `> remember` boxes, `---`, `==highlight==`, `#`/`##`/`###`.
  - Editor: Write / Split (lg+) / Read; toolbar (heading, bold, highlight, bullets, numbers, checklist, quote, table,
    divider, date); Ctrl+B / Ctrl+E / Ctrl+S; Enter continues a list (empty item ends it); Focus mode hides the list;
    word count + checklist progress; actions in a "⋯ More" menu.
  - Chapter link picker (any studyable chapter, sets subject if empty) + "Insert key facts from the lesson" (summary
    points + dates table from the lesson; lesson text, not new facts). Chapter page lists its linked notebook notes.
  - Spaced revision of notes: `review {step,next,last,count}` using cardGaps(settings.reviewDays) like flashcards;
    "Due" view, due badge on cards and on the 🗒️ menu item.
  - Version history: `history[]` (snapshot at most every 10 min of edits, and forced before an import update /
    restore; last 15; not exported). View / Restore in "⋯ More → Version history".
  - List: Select mode with bulk JSON export, PDF, pin, add tag, subject, add to revision, trash (with Undo toast),
    restore / delete for ever in Trash. New templates: Comparison table, Study checklist. `n` = new note.
  - Print / save as PDF (one note, the shown list, or a selection) via #print-area portal + html.printing CSS.
  - Drag a JSON file onto the page to import. File format now version 2 (adds `review`; v1 still read).
  - tsc + build pass; background-tab test of all the above at 1280 and 375 px. The user's own note in Trash and its
    flashcard (made by them between sessions) were kept; only test notes were removed; tab closed.
- Session 49 (2026-12-09): user asked to implement all 7 suggested Notes improvements. Done:
  - Live file sync (lib/noteSync.ts, File System Access API, Chrome/Edge only; NOT available in the Claude desktop
    browser pane): "Create a new file" or "Use an existing notes file" (read first → import dialog Merge/Replace →
    "Import and start sync" → file rewritten). Writes the full notebook + chapter notes + pictures 2 s after the last
    change (skips when nothing changed; also on beforeunload). Handle kept in IndexedDB; after a browser restart the
    bar shows "Reconnect" (permission needs a click). Also "Save now", "Load changes from file", "Stop syncing".
    initNoteSync() runs in App.tsx. store.ts now exports subscribe() and STORE_KEY.
  - Lesson selection → note: chapter page "＋ Note" button (and key m) appends the selected text as a quote plus
    "[§ Section](/learn/<id>#<section>)" to the chapter's linked notebook note (made, tagged clips, if none).
  - Test me: 4th editor mode; **bold**/==highlight== become blanks (click to show, Show all); "Remembered" /
    "Forgot some" → markRevised(id, ok) (forgot = back to first gap). A due note with blanks opens in Test me.
  - [[Note title]] links (case-insensitive; unknown title shows dashed and creates the note on click), "Links to" and
    "Linked from" (backlinks) under the editor, toolbar "🔗 Note link…" picker. Also [text](/app/path or https://) links.
  - Pictures (lib/noteImages.ts, IndexedDB db "bpsc-saral-notes": stores images + kv): paste (Ctrl+V) or 🖼 button;
    compressed to ≤1400 px WebP/JPEG; body holds ![picture](img:<id>); click to enlarge; exports/sync include
    `images` {id: dataURL}; import stores them; delete-for-ever removes unused pictures.
  - Storage meter: bar on the Notes page (% of ~5 M chars localStorage), red warning at 80 %; panel lists app data,
    notes, pictures, site total; "Remove unused pictures", "Clear version history".
  - Folders: `folder` on Note; folder field (datalist) in editor, folder filter in list, 📁 pill, bulk "Folder".
  - File format version 3 (adds folder + images); v1/v2 still read.
  - tsc + build pass. Background-tab test: clip (button + m), image add/render/export/print, [[link]] create +
    backlink, folder, Test me + grading, sync with a stand-in file handle (create, 2 s debounce, no idle writes,
    existing-file merge then write, stop), storage panel, 375 px. Test notes, test picture removed; user's own Trash
    note + flashcard kept; no sync handle left stored; tab closed.
- Session 50 (2026-12-09): user asked for voice typing, own templates and a map of linked notes. Done:
  - Voice typing (components/VoiceButton.tsx): 🎤 in the editor toolbar (Write/Split) + हिं/EN language picker
    (kept in localStorage key bpsc-saral-voice-lang). Browser SpeechRecognition (Chrome/Edge; Chrome sends audio to
    Google), continuous, restarts after pauses, interim words shown, text inserted at the cursor. Spoken commands:
    full stop/पूर्ण विराम (। in Hindi), comma/अल्पविराम, question mark, new line/नई पंक्ति, new paragraph, bullet
    point/नया बिंदु. Clear messages for blocked mic / no internet / no mic. Disabled with a tip where unsupported.
  - Own templates: State.noteTemplates (types NoteTemplate). "⋯ More → Save as template" (name prompt; OK = layout
    only via layoutOnly(): headings, list markers, "Label:" prefixes, table header with empty rows, {{date}} kept;
    Cancel = full text). New note menu → "My templates" (use, ✎ rename, ✕ delete). {{date}} → today. Included in
    full-notebook exports/sync (`templates`) and in full backups; import only adds templates not already present.
  - Link map (components/LinkMap.tsx): "🕸 Link map" above the list, and "⋯ More → Show on the link map" (centred on
    the note, ring, depth 1 / 2 / whole map). Own force-directed layout (no library), colour = subject, size = number
    of links, dashed = [[title]] not written yet (click creates it), click opens, drag node / pan / wheel or +/− zoom,
    hover highlights neighbours, "Show unlinked notes" toggle, legend, empty-state help.
  - tsc + build pass. Background-tab test at 1280 and 375 px: map layout/hover/drag/open/ghost-create/focus depth,
    template layout-only save + use + {{date}} + import of templates, voice with a stand-in recogniser (Hindi, interim
    text, commands, restart after pause, stop). The pane's real recogniser asked for the microphone once and was
    blocked (error message shown correctly). Test data, templates and the voice-language key removed; tab closed.
- Session 51 (2026-12-09): uploaded to GitHub at the user's request. Installed Git for Windows + GitHub CLI (winget);
  the user signed in to gh as ARYAN-KUMAR-22. 09_Platform is now a git repo (branch main, core.autocrlf false,
  commits use the GitHub noreply email) pushed to the PRIVATE repo github.com/ARYAN-KUMAR-22/bpsc-saral.
  .gitignore leaves out node_modules/ and dist/. Upload = src, tools, content (88 MB data), config, README,
  PROJECT_STATE. The network here resets big pushes: repo config has http.postBuffer 500 MB + HTTP/1.1; retry push
  if "connection was reset". New PowerShell sessions may need PATH refreshed to find git/gh.
- Session 52 (2026-12-09): hosted online at the user's request (they chose GitHub Pages, accepting a public URL).
  - Live: https://aryan-kumar-22.github.io/bpsc-saral-site/ (PUBLIC repo ARYAN-KUMAR-22/bpsc-saral-site holds only
    the built files; the source repo stays private).
  - Update the site: run `.\tools\deploy-site.ps1` in 09_Platform (type check, build with VITE_SITE=1 into
    site-build/, mirror into site-dist/ (its own git repo, ignored here), commit, push with retries, enable Pages).
  - VITE_SITE=1 → SourcePdf.HAS_LIBRARY false: "Read the original" / PDF links hidden (no PDFs are uploaded).
    vite.config base './' so assets load from the sub-path. HashRouter needs no 404 handling.
  - Online data is separate from localhost (browser storage is per site): move notes with Export/Import JSON or
    Settings backup. File sync and voice typing work there in Chrome/Edge (https).
  - Checked live: HTTP 200, lesson page (no PDF links), PYQ bank, Notes, dashboard, no console errors.
- Session 53 (2026-12-14): six upgrades at the user's request (branch upgrade/speed-offline-a11y-sync, then main).
  - Faster loading: pages are React.lazy; lessons/PYQ/Mains load on demand via ensure()/<Need parts> (lib/content.ts,
    components/Need.tsx); lesson index from the virtual:lesson-index plugin. First screen ~120 kB gz (was 1.3 MB gz).
  - Offline + install: pwa/sw-template.js → sw.js at build; manifest + icons; Settings → OfflineCard.
  - Accessibility: labels on icon buttons, skip link, focus ring, phone menu aria-expanded + Escape, reduced motion.
  - GitHub Actions: ci.yml (tsc + both builds); deploy.yml publishes to bpsc-saral-site on push to main (needs the
    SITE_DEPLOY_TOKEN secret, otherwise publishes nothing).
  - Sync: lib/sync.ts + components/SyncCard.tsx, user's secret gist, three-way merge with a stored base; reset or
    restore forgets the base so the next sync only adds. README rewritten.
  - Checked: tsc, build, server-render of every page, merge unit tests; validate-lessons shows only "source file
    missing" (PDF library is not in the cloud copy).
- Session 54 (2026-12-14): user asked to add two weekly BPSC current-affairs roundups (Nov 30 to Dec 6, Dec 7 to 13) to the site.
  Done (branch feature/weekly-current-affairs, PR): src/content/ca-weekly/<week-start>.json (one file per week, type CAWeek in
  lib/types.ts), components/WeeklyRoundups.tsx (week picker, lazy load per week, Bihar then National by topic, quick recall),
  shown on /current-affairs above the user's own entries and labelled "compiled by AI (Claude) from news reports". Content in
  English only; not in search or the CA quiz (recall questions have no options). README: how to add a week.
- Session 55 (2026-12-14): user asked to modernise the whole site with 3D effects and design. Branch redesign/modern-3d, PR.
  New design system (tailwind.config.js: indigo navy + violet/saffron, Inter + Plus Jakarta Sans self-hosted, deeper dark mode;
  index.css: new card/button/input styles, page background, tilt CSS), new shell (grouped menu with lucide icons, glass header,
  sliding phone menu), Dashboard hero with a lazy three.js orb (components/Hero3D.tsx, CSS fallback in HeroVisual.tsx), data-tilt
  cards (lib/motion.ts), page fade-in. Added packages (user approved): three 0.187.0, @types/three, lucide-react 1.91.0,
  @fontsource-variable/inter, @fontsource-variable/plus-jakarta-sans. Checked: tsc, build, server-render of every route.
  No browser in the cloud workspace, so no screenshots; check the look locally before merging.
- Session 56 (2026-12-14): user asked for (1) roundups that publish themselves and (3) quick-recall quizzes. Branch
  feature/weekly-quizzes, PR. CAWeek gets `quiz` (CAQuizQ: q, options, answer index, explain); `recall` now optional
  (legacy). components/WeekQuiz.tsx: one radio group per question, submit, score with bar, right answers + explanations,
  retry; attempts recorded (qid caw:<week>:<n>, source "Weekly CA quiz"), wrong answers -> revision cards; labelled Practice
  (AI-generated). Both weeks' recall questions turned into 13 MCQs (8 + 5) from the roundup text. tools/check-ca-weekly.mjs
  (npm run check-ca) validates every week file; ci.yml runs it first. README: file format. Deploy token still unset; setup
  steps are at the top of deploy.yml. Not built locally (project packages not installed); CI type-checks and builds.
## Notes
- Never invent PYQs/answers; AI questions labelled "Practice (AI-generated)".
- Stray file E:\BPSC\00 Prelims (Contents).pdf (Themes II contents) came from an accidental save dialog. The user wants it kept: do not ask again.
- Old site 08_Study_Website kept (source of quick lessons); its 6-month course plan PDFs remain in 05_Strategy_and_Techniques.

