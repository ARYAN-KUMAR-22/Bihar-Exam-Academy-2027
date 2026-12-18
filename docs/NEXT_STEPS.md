# Next steps

## Academy 2.0 (branch academy-v2) — exact next task
1. Phase 4 is done (all five benchmarks P4-01 to P4-05). Next: Phase 3 remainder below, then Phase 5 CS expansion.
   Later: check the two flagged PYQ keys against the official PDFs [P8-05].
2. Phase 5 (CS expansion) is under way [P2-03]. Done: A/D–D/A conversion and logic families (`content/cs/dl-converters-families.js`); ALU design and microcontrollers (`content/cs/coa-alu-microcontrollers.js`); OS protection, security and recovery (`content/cs/os-protection-security.js`); Internet of Things (`content/cs/iot.js`); Artificial Intelligence (`content/cs/ai-search-knowledge.js`); Fundamentals of E-Commerce (`content/cs/ecommerce.js`); Multimedia (`content/cs/multimedia.js`); Theory of Computation extras (`content/cs/toc-cfg-tm.js`); server-side web tools (`content/cs/web-server-tools.js`). The STET pedagogy unit moved to Phase 7 [P7-01]. CS quick-chapter upgrades [P5-01] have started: CN.4 network layer (`content/cs/cn-network-layer.js`) DL.1 number systems (`content/cs/dl-number-systems.js`), DL.3 Boolean algebra (`content/cs/dl-boolean-algebra.js`) and DL.4 combinational circuits (`content/cs/dl-combinational.js`), OS.3 synchronization and deadlock (`content/cs/os-synchronization-deadlock.js`), OS.4 memory management (`content/cs/os-memory-management.js`), CN.3 data link layer (`content/cs/cn-data-link-layer.js`), COA.3 memory organization (`content/cs/coa-memory-organization.js`), COA.5 pipelining and parallel processing (`content/cs/coa-pipelining-parallel.js`), ALG.1 analysis of algorithms (`content/cs/alg-analysis.js`) and ALG.2 searching and sorting (`content/cs/alg-search-sort.js`) and DS.4 trees (`content/cs/ds-trees.js`) are done, all with `covers`. Priority 1 is complete. Priority 2 has begun: DS.1 basics and arrays (`content/cs/ds-arrays.js`, lab `#/labs/array`) DS.2 linked lists (`content/cs/ds-linked-lists.js`, lab `#/labs/linkedlist`) and DS.3 stacks and queues (`content/cs/ds-stacks-queues.js`, lab `#/labs/stack`, extended) and DB.1 and DB.2 introduction to DBMS and the ER model (`content/cs/dbms-intro-er.js`, lab `#/labs/er`) DB.3 the relational model (`content/cs/dbms-relational-model.js`, lab `#/labs/relalg`), DB.4 SQL (`content/cs/dbms-sql.js`, lab `#/labs/sql`), DB.6 transactions (`content/cs/dbms-transactions.js`, lab `#/labs/txn`) and CN.1 data communication (`content/cs/cn-data-communication.js`, lab `#/labs/datacomm`) are done. Next: CN.2, CN.5, C.1–C.5, PY.1–PY.3, OOP.1–OOP.3, SEC.1–SEC.2. Pattern: one new full chapter per gap group, engine-checked numericals, a lab where there is a calculation, then `subject` + `after` in `content/index/new-chapters.js` and the unit's `maps`/`gaps` in `content/index/official-syllabus.js`.
3. Done: deterministic option shuffle [P8-01].
Run `scripts/dev/validate-content.js` after every content change.

## Earlier list (before Academy 2.0)

1. **Upgrade the numerical CS chapters to full chapters** (engines and labs already exist), in this order:
   - DL.1, DL.3, OS.2, OS.4, OS.3, CN.4, CN.3, COA.3, COA.5, ALG.2, DS.4.
   - Method: AI_HANDOFF.md, "How to add the next full chapter".
2. Upgrade the high-weight CS theory chapters (DB.1–DB.4, DB.6, CN, C, Python, OOP, DS.1–DS.3, SEC).
3. Write full Teaching Aptitude chapters (PED.1–PED.3; STET has about 30 marks) and the Language chapter (LANG.1; TRE qualifying).
4. Add real STET/TRE PYQs if official papers and keys are obtained (PYQ_VERIFICATION_REPORT.md).
5. Re-check exam facts when new notices appear: STET 2026/27, TRE 4.0 date, 72nd CCE Prelims date.
6. Done: MASTER_REQUIREMENTS.md and KNOWN_ISSUES.md (Academy 2.0).
7. Known small issues to fix:
   - The combined path leaves about 10 h of mandatory topics unscheduled.
   - The PYQ→chapter map is AI-made.
   - A leftover flow resize listener in render.js.
   - `.claude/launch.json` (config for the Claude preview tool) has not been tried with this folder as the working directory.
