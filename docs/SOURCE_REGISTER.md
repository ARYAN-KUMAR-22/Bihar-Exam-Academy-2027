# Source register

## 1. Local sources (read only)
Byte-identical copies of every file below are kept in `sources/` (see `sources/README.md`), so this project no longer needs the original folders. The paths show where each file originally came from.

| Source | Used for | How used |
|---|---|---|
| `D:\bpsc-saral\src\content\lessons\*.json` | 86 GS/Bihar/maths/Mains chapters | Imported unchanged by `scripts/import-legacy.ps1` |
| `D:\bpsc-saral\src\content\pyq.json`, `mains-pyq.json` | 1,771 Prelims + 884 Mains BPSC questions | Imported unchanged |
| `D:\bpsc-saral\src\content\pyq-chapters.json` | PYQ → chapter map | Imported; labelled "AI-mapped, not checked by a human" |
| `D:\bpsc-saral\src\content\curriculum.json` | GS curriculum structure | Imported into `content/index/gs-index.js` |
| `D:\bpsc-saral\src\content\ca-weekly\*.json` | 2 weekly current-affairs roundups | Imported, flagged unverified |
| `D:\bpsc-saral\PROJECT_STATE.md` | 72nd CCE facts (from the advertisement PDF in the E:\BPSC library) and project rules | Facts copied to `content/index/exams.js` as "documented" |
| `D:\stet-tre-cs-roadmap-2027\src\syl.txt` | STET/TRE syllabus outline | Imported as `content/index/stet-syllabus.js` |
| `D:\stet-tre-cs-roadmap-2027\src\lessons_*.js`, `bank.js` | 318 quick-notes topics, ~1,590 + ~190 practice questions | Imported, labelled |
| `D:\stet-tre-cs-roadmap-2027\src\pyq.js` | Subject-wise question counts in 5 real papers | Imported as `data/pyqs/stet-tre-tally.js` |
| `D:\stet-tre-cs-roadmap-2027\src\data.js`, `README.md` | Reported exam facts | Cross-checked with web reports |

## 2. Web sources checked on 17 Dec 2026 (reports, not official PDFs)
| Topic | Sites | Result |
|---|---|---|
| STET 2025 pattern, pass marks | adda247, testbook, pw.live, careers360 | Consistent on 150 Q / 150 min / no negative; Part B split differs between sites (both versions recorded) |
| TRE 4.0 | pw.live, careers360, adda247, prepp, testbook | Advertisement number (14/2026 vs 15/2026) and vacancies (32,388 vs 33,320) differ; pattern consistent; exam date not confirmed |
| BPSC 72nd CCE | adda247, pw.live, careers360, studyiq, freepressjournal, testbook | Prelims postponed twice; new date not confirmed |

| STET 2026 CS syllabus (15 units) and pattern | adda247.com/teaching-jobs-exam/bihar-stet-computer-science-syllabus (read 17 Dec 2026) | Unit list and pattern recorded as "reported"; Adda247 says BSEB released it; PDF hosted by Adda247, not read here |
| STET official site | bsebstet.org (read 17 Dec 2026) | Only STET 2025 items; no syllabus PDF; no STET 2026 notice |
| TRE 4.0 pattern and eligibility | testbook.com, pw.live, mytestseries, teachingpariksha, adda247 (17 Dec 2026) | Conflict: single paper vs Prelims + Mains; negative marking details differ; B.Ed for CS unclear. Recorded as conflicting |
| BPSC official pages | bpsc.bihar.gov.in home, advertisement and syllabus pages (17 Dec 2026) | Home lists recent notices; advertisement and syllabus tables are dynamic and gave no PDF to the fetch tool |

Official sites to check before any decision: bsebstet.org, biharboardonline.bihar.gov.in, bpsc.bihar.gov.in.

## 3. Sources behind the new benchmark chapters
| Chapter | Sources |
|---|---|
| DBMS Normalization | Standard definitions as in Silberschatz–Korth–Sudarshan (*Database System Concepts*) and Elmasri–Navathe (*Fundamentals of Database Systems*); Codd (1970–71), Armstrong (1974), Fagin (1977, 1979) for history. All worked examples are original and re-computed by the engine tests. |
| Fundamental Rights extension | Constitution of India, Part III (Articles 12–35) and Articles 358–359, 300A; NCERT *Indian Constitution at Work* Ch. 2; judgments named with year (Gopalan 1950, Golaknath 1967, Kesavananda 1973, Maneka Gandhi 1978, Hussainara Khatoon 1979, Khatri 1981, Minerva Mills 1980, Indra Sawhney 1992, Puttaswamy 2017). Sections E–I add: Arts. 14–22, 32, 226 as amended (1st, 16th, 44th, 77th, 81st, 85th, 86th, 93rd, 97th, 103rd Amendments); Laxmikanth *Indian Polity* and D.D. Basu for writs and doctrines; cases by name and year (Anwar Ali Sarkar 1952, V.G. Row 1952, Royappa 1974, Naveen Jindal 2004, Selvi 2010, Subhash Kumar 1991, D.K. Basu 1997, M. Nagaraj 2006, Janhit Abhiyan 2022). Section I uses only questions and keys from the PYQ library, with key status. |
| Maurya Empire extension | Imported sections 1–7: NCERT Themes in Indian History I (Theme 2), An Introduction to Indian Art I (Ch. 3), Class 9 Understanding Society (Ch. 5). Added sections A–I: old NCERT *Ancient India* (R.S. Sharma) Ch. 16–17; Upinder Singh, *A History of Ancient and Early Medieval India*, Ch. 7; Romila Thapar, *Aśoka and the Decline of the Mauryas*; Hultzsch, *Corpus Inscriptionum Indicarum* I (edict numbering); Junagadh inscription of Rudradaman I. Section I quotes only questions in data/pyqs with the key status recorded there. Standard textbook facts written from knowledge, not re-read page by page in this session: a human review against these books is still due. |
| Bihar Rivers & Drainage | NCERT geography; Bihar Economic Survey 2024-25 (as read in BPSC-Saral); checked on 17 Dec 2026: Water Resources Department FMIS history page (73.06% flood-affected), Ramsar Sites Information Service (Gokul Jalashay, Udaipur Jheel: 13 May 2025), Government of Bihar Gogabeel page (Ramsar Nov 2025), Tribune/ThePrint 2 Feb 2026 (Bihar total six), PIB 28 Mar 2025 (Kosi–Mechi). No figure in the chapter is left marked "verify". |
| Fundamentals of E-Commerce (Phase 5) | Kalakota & Whinston, *Frontiers of Electronic Commerce* (table of contents read from the authors' 1996 W3C www-talk announcement); Laudon & Traver; Turban; Han & Kamber (cuboids, association rules); Stallings (RSA p = 17, q = 11). Read on 17 Dec 2026: NPCI UPI launch press release (11 Apr 2016); NPCI profile (incorporated 2008, RBI + IBA, PSS Act 2007); Consumer Protection (E-Commerce) Rules 2020, G.S.R. 462(E), 23 Jul 2020 (definitions, 48 hours / one month); India Code entry for the IT Act 2000 (Act 21 of 2000, 9 Jun 2000); INFLIBNET Shodhganga brochure; Ministry of Education document on the NDL project at IIT Kharagpur. News-reported only: zero MDR on UPI and RuPay debit from 1 Jan 2020 (labelled in the chapter). |
| Multimedia (Phase 5) | Tay Vaughan, *Multimedia: Making It Work* (elements, MIDI vs digital audio, project stages, navigation structures, authoring metaphors); Ze-Nian Li & Mark S. Drew, *Fundamentals of Multimedia* (sampling, Nyquist, quantisation and SNR, colour models, chroma subsampling, MPEG frame types); Steinmetz & Nahrstedt. Fixed values from the published standards: Red Book CD audio (44.1 kHz, 16-bit, stereo), ITU-T G.711 (8 kHz, 8-bit, 64 kbit/s), MIDI 1.0 (1983, 16 channels, General MIDI 128 instruments), PAL and NTSC line and frame rates, ITU-R BT.601 Y′CbCr sampling, MPEG-1/MPEG-2/H.264/H.265, Unicode/UTF-8. These are standard textbook values; no web page was read for this chapter. No PYQs; practice labelled AI-generated. |
| Theory of Computation extras (Phase 5) | Michael Sipser, *Introduction to the Theory of Computation* (CNF conversion example, decidable vs Turing-recognisable, A_TM and the diagonal proof, reductions, Rice's theorem, PCP); Hopcroft, Motwani & Ullman, *Introduction to Automata Theory, Languages, and Computation* (simplification, GNF, CYK example with baaba, closure properties, PCP instance); Peter Linz, *An Introduction to Formal Languages and Automata*; Mishra & Chandrasekaran, *Theory of Computer Science*. Historical dates (Turing and Church 1936, Post 1946, Rice 1953, Chomsky 1956/1959, Greibach 1965) are standard textbook facts. No web page was read for this chapter. Every grammar, PDA and TM trace is re-run by the engines. No PYQs; practice labelled AI-generated. |
| Server-side web tools (Phase 5) | HTML Living Standard (form submission and application/x-www-form-urlencoded); RFC 9110 HTTP Semantics (methods, safe and idempotent methods, status codes); RFC 6265 (cookies and their attributes); Node.js documentation (modules, http, fs, event loop); npm documentation (package.json, semver ranges); Chacon & Straub, *Pro Git* (staging area, branches, fast-forward and three-way merges, remotes); PHP manual (superglobals, sessions, mysqli, PDO, SimpleXML, DOMDocument; mysql_* removed in PHP 7.0; default session.gc_maxlifetime 1440 s, labelled as a default); MySQL reference manual (LIMIT … OFFSET); W3C XML 1.0 and DOM. Dates (PHP 1994–95, MySQL 1995, XML 1.0 1998, Git 2005, Node.js 2009, npm and Express 2010) are standard facts. These are references the chapter is aligned with; no web page was read for this chapter. Every encoding, version range, Git history, page, cookie time and DOM answer is re-run by the engines. No PYQs; practice labelled AI-generated. |

## 4. Rules
- Copyrighted books are cited, not copied. Explanations are written in original words.
- A figure that could not be checked is marked "verify" or given with its status, never presented as certain.
