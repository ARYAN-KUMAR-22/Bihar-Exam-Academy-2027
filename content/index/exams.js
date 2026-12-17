/* Examination facts register.
   status values (shown in the app):
     documented  – read from an official BPSC/BSEB document (by this project or the earlier BPSC-Saral project, which kept the PDF); re-check the latest notice
     reported    – from exam-prep/news reports of an official notice; official PDF not read here
     historical  – true for a past cycle; may change
     unknown     – not announced / not verifiable; never guessed
   Research date: 17 Dec 2026. */
BEA.reg.data('exams', {
  researched: '2026-12-17',
  list: [
    {
      id: 'STET', name: 'Bihar STET Paper II — Computer Science', short: 'STET', body: 'Bihar School Examination Board (BSEB)',
      nature: 'Eligibility test (not a job). Passing Paper II in Computer Science makes you eligible to apply for Higher Secondary (Classes 11–12) Computer Science teacher posts, e.g. in BPSC TRE.',
      official: [['BSEB STET site', 'https://bsebstet.org/'], ['BSEB main site', 'https://biharboardonline.bihar.gov.in/']],
      facts: [
        ['Mode', 'Computer-based test, objective MCQs', 'reported'],
        ['Paper size', '150 questions, 150 marks, 2 h 30 min (STET 2025)', 'reported'],
        ['Split', 'About 100 questions on Computer Science + 50 on teaching aptitude and general ability. Reports differ: one gives Art of Teaching 30 + GK 5 + Environment 5 + Maths 5 + Reasoning 5; another gives "Teaching Art & Skills 50". Check the next bulletin.', 'reported'],
        ['Negative marking', 'None reported for STET 2025', 'reported'],
        ['Pass marks (2025)', 'General 50%, BC 45.5%, EBC 42.5%, SC/ST/PwBD/women 40%', 'reported'],
        ['Syllabus level', 'Graduation-level Computer Science plus NCERT/BSEB Class 11–12 Computer Science content', 'reported'],
        ['B.Tech CSE eligibility', 'Reports list B.Tech/BE in CS/IT among accepted qualifications for Computer Science. Not confirmed from an official PDF here.', 'reported'],
        ['Final-year / 2027 graduates', 'Whether you may sit before your degree result depends on the cut-off date in the next bulletin. Not announced.', 'unknown'],
        ['Last exam held', '14 Oct – mid Nov 2025 (STET 2025); results Jan 2026', 'historical'],
        ['Next STET date', 'Not announced as of 17 Dec 2026', 'unknown']
      ],
      mock: { questions: 150, minutes: 150, neg: 0, sections: [['Computer Science', 100, 'cs'], ['Teaching aptitude', 30, 'ped'], ['General awareness & environment', 10, 'gs'], ['Maths & reasoning', 10, 'math']], note: 'Pattern as reported for STET 2025 (no negative marking). The 30/5/5/5/5 split of Part B is one of two reported versions.' }
    },
    {
      id: 'TRE', name: 'BPSC TRE — Higher Secondary Teacher (Classes 11–12), Computer Science', short: 'TRE', body: 'Bihar Public Service Commission (BPSC)',
      nature: 'Recruitment exam for government school teachers. For Classes 11–12 you also need STET Paper II (Computer Science) qualified.',
      official: [['BPSC official site', 'https://bpsc.bihar.gov.in/'], ['BPSC advertisements', 'https://bpsc.bihar.gov.in/advertisement/']],
      facts: [
        ['Latest cycle', 'TRE 4.0 (2026). Advertisement number reported as 14/2026 by some sites and 15/2026 by others; vacancies reported as 32,388 then 33,320 after additions.', 'reported'],
        ['Paper pattern', 'One objective paper, 150 questions, 2 h 30 min: Part I Language 30 (qualifying), Part II General Studies 40, Part III Computer Science 80. Merit from Parts II + III. (Same as TRE 2.0/3.0 booklets.)', 'reported'],
        ['Negative marking', 'One-third mark per wrong answer (reported for TRE 4.0). TRE 1.0–3.0 booklets had none printed; check the advertisement.', 'reported'],
        ['Qualifying marks', 'General 40%, BC 36.5%, EBC 34%, SC/ST/women/PwD 32%', 'reported'],
        ['Education (CS, Classes 11–12)', 'Degree in CS/IT (B.Tech CS reported as accepted) + STET Paper II CS pass. Reports say B.Ed is NOT mandatory for Computer Science. Confirm in the advertisement.', 'reported'],
        ['Age', 'Minimum 21; maximum 37 (UR male), 40 (UR female, BC, EBC), 42 (SC/ST); cut-off date set in each advertisement', 'reported'],
        ['Domicile', 'TRE 4.0 reportedly introduced domicile preference; check the advertisement.', 'reported'],
        ['TRE 4.0 exam date', 'Not confirmed as of 17 Dec 2026', 'unknown'],
        ['Next (TRE 5.0) cycle', 'Not announced', 'unknown']
      ],
      mock: { questions: 150, minutes: 150, neg: 1 / 3, sections: [['Language (qualifying)', 30, 'lang'], ['General Studies', 40, 'gs'], ['Computer Science', 80, 'cs']], qualifying: ['Language (qualifying)'], note: 'Pattern and −1/3 marking as reported for TRE 4.0.' }
    },
    {
      id: 'CCE', name: 'BPSC Combined Competitive Examination (Bihar Civil Services)', short: 'CCE', body: 'Bihar Public Service Commission (BPSC)',
      nature: 'Three stages: Preliminary (screening), Mains (written, counts for merit), Interview.',
      official: [['BPSC official site', 'https://bpsc.bihar.gov.in/'], ['BPSC syllabus page', 'https://bpsc.bihar.gov.in/syllabus/']],
      facts: [
        ['Prelims', 'One General Studies paper: 150 questions, 150 marks, 2 hours; qualifying (screening) only', 'documented'],
        ['Prelims marking (72nd)', 'Five options: A–D answers, E = "Not Attempted". Right +1; wrong −1/3; marking no bubble at all also −1/3; E = 0 (Option E notice; 72nd advertisement p. 6)', 'documented'],
        ['Mains papers (72nd scheme)', 'General Hindi 100 (qualifying, 30%); GS Paper I 300; GS Paper II 300; Essay 300 — these three count. Optional subject: 2-hour, 100-question objective paper, qualifying only (72nd advertisement pp. 8–9)', 'documented'],
        ['Minimum Mains marks', 'General 40%, BC 36.5%, EBC 34%, SC/ST/women/divyang 32% (72nd advertisement)', 'documented'],
        ['Interview', '120 marks; about 2½ × vacancies called (72nd advertisement)', 'documented'],
        ['Final merit', 'Mains (GS I + GS II + Essay = 900) + Interview 120 = 1020', 'documented'],
        ['72nd posts', '1,187 per corrigendum of 03-09-2026 (the 20-11-2026 calendar shows 1,189)', 'documented'],
        ['72nd Prelims date', 'Postponed from 26 Jul and 25 Oct 2026; new date not officially confirmed as of 17 Dec 2026 (some sites say "expected 17 Jan 2027")', 'unknown'],
        ['Eligibility', 'Graduation from a recognised university by the date fixed in the advertisement; age limits vary by post and category — read the advertisement', 'documented'],
        ['Your eligibility', 'B.Tech CSE with result in 2027: eligible for a cycle whose graduation cut-off date falls after your result date. Future dates unknown.', 'unknown']
      ],
      mock: { questions: 150, minutes: 120, neg: 1 / 3, blankNeg: 1 / 3, optionE: true, sections: [['General Studies', 150, 'cce']], note: 'Marking follows the 72nd advertisement: wrong −1/3, blank (no bubble) −1/3, Option E = 0.' }
    }
  ],
  // Recruitment tracker rows. certainty: confirmed | tentative | historical | estimate | unknown
  recruitment: [
    { exam: 'STET', event: 'STET 2025 exam', date: '14 Oct – Nov 2025', certainty: 'historical', src: 'Exam-prep reports of the BSEB schedule' },
    { exam: 'STET', event: 'STET 2025 result', date: 'Jan 2026', certainty: 'historical', src: 'Reported (STET-TRE Roadmap project)' },
    { exam: 'STET', event: 'Next STET notification', date: 'Not announced', certainty: 'unknown', src: 'bsebstet.org' },
    { exam: 'TRE', event: 'TRE 4.0 applications', date: 'Sep–Oct/Nov 2026 (sources differ: 1–30 Sep; 25 Sep – 26 Oct; 25 Sep – 3 Nov)', certainty: 'historical', src: 'Exam-prep reports; check bpsc.bihar.gov.in' },
    { exam: 'TRE', event: 'TRE 4.0 exam date', date: 'Not confirmed', certainty: 'unknown', src: 'bpsc.bihar.gov.in' },
    { exam: 'TRE', event: 'TRE 5.0', date: 'Not announced; do not plan around a guessed date', certainty: 'unknown', src: '—' },
    { exam: 'CCE', event: '72nd CCE advertisement', date: '05 May 2026', certainty: 'confirmed', src: 'BPSC 72nd advertisement (read in the BPSC-Saral library)' },
    { exam: 'CCE', event: '72nd CCE Prelims', date: 'Postponed twice; new date not confirmed (expected Jan 2027 per some sites)', certainty: 'tentative', src: 'Careers360 / StudyIQ / PW reports' },
    { exam: 'CCE', event: '73rd CCE', date: 'Not announced', certainty: 'unknown', src: '—' }
  ]
});
