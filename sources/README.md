# sources/ — raw original files (read-only reference)

These are byte-identical copies of the files this project was built from, so it no longer needs the original folders.

| Folder | Copied from | Used for |
|---|---|---|
| `bpsc-saral/content/` | `D:\bpsc-saral\src\content\` (lessons, ca-weekly, curriculum.json, pyq.json, mains-pyq.json, pyq-chapters.json) | 86 GS chapters, BPSC Prelims/Mains PYQs, PYQ→chapter map, weekly roundups |
| `bpsc-saral/PROJECT_STATE.md`, `README.md` | `D:\bpsc-saral\` | Provenance: how the PYQs, official keys and 72nd CCE facts were collected |
| `stet-tre-cs-roadmap-2027/src/` | `D:\stet-tre-cs-roadmap-2027\src\` (lessons_*.js, bank.js, syl.txt, pyq.js, data.js) | Quick-notes CS lessons, practice bank, syllabus outline, paper tally; data.js = reported exam facts (reference only, not imported) |
| `stet-tre-cs-roadmap-2027/README.md` | `D:\stet-tre-cs-roadmap-2027\` | Provenance of the reported STET/TRE facts |

The app never loads these files. `scripts/import-legacy.ps1` turns them into `content/` and `data/`.
Re-running it reproduces those files exactly; this was checked on 17 Dec 2026 and all 117 files matched.
Do not edit files here. Edit the generated files, or new content, instead.
