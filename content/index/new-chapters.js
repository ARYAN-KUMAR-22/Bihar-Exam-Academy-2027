/* New full chapters written for this platform (textbook standard, see docs/CONTENT_QUALITY_STANDARD.md).
   covers: syllabus chapter ids this chapter fully teaches (the quick notes stay available as a summary).
   A chapter that "covers" an imported GS chapter is an extension (adds topics/practice to it). */
BEA.reg.data('new-chapters', [
  { id: 'cs-dbms-normalization', file: 'content/cs/dbms-normalization.js', title: 'Database Normalization: Functional Dependencies, Keys and Normal Forms',
    covers: ['DB.5'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true, benchmark: true },
  { id: 'cs-os-cpu-scheduling', file: 'content/cs/os-cpu-scheduling.js', title: 'Processes, Threads and CPU Scheduling',
    covers: ['OS.2'], academy: 'cs', exams: ['STET', 'TRE'], est: 420, numerical: true, benchmark: true },
  { id: 'pol-fr-plus', file: 'content/gs-plus/pol-fr-plus.js', title: 'Fundamental Rights — article explorer, judgments and Mains answer writing',
    covers: ['pol-fr'], academy: 'gs', exams: ['CCE', 'TRE'], est: 120, benchmark: true },
  { id: 'anc-mauryas-plus', file: 'content/gs-plus/anc-mauryas-plus.js', title: 'Maurya Empire — Magadha, inscriptions, administration, Bihar sites, decline debate and Mains answer writing',
    covers: ['anc-mauryas'], academy: 'gs', exams: ['CCE', 'TRE'], est: 180, benchmark: true },
  { id: 'bih-rivers', file: 'content/bihar/bihar-rivers.js', title: 'Bihar Geography: Rivers and Drainage System', subject: 'S-bihar', after: 'bih-geography',
    academy: 'bihar', exams: ['CCE', 'TRE', 'STET'], est: 240, benchmark: true,
    topics: ['Why Bihar’s rivers matter', 'The Ganga: Bihar’s central axis', 'North Bihar rivers (Himalayan system)', 'South Bihar rivers (peninsular system)', 'Drainage patterns, landforms and wetlands', 'Floods: causes, history and management', 'Barrages, canals and river-linking projects', 'Exam facts, traps and comparisons', 'Mains: analytical questions'] }
]);
