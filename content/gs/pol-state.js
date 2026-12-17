/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/pol-state.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "pol-state",
  "subjectId": "polity",
  "unitId": "pol-u2",
  "title": "State government",
  "status": "complete",
  "estMinutes": 100,
  "sources": [
    { "label": "Constitution of India (Legislative Department text) – Part VI (Articles 152–237)", "path": "03_Polity_Constitution/Constitution of India (English, 402 pages) - Legislative Dept.pdf" },
    { "label": "NCERT Class 11 – Indian Constitution at Work, Ch. 4 (state executive, pp. 93–94), Ch. 5 (bicameral states, pp. 102–103), Ch. 7 (Governor, pp. 161–162, 166–167)", "path": "02_NCERT_Books/English/Polity/Class 11 - Indian Constitution at Work/Chapter 07.pdf" },
    { "label": "BPSC 70th CCE papers (no official key)", "path": "01_Previous_Year_Papers/Prelims/70th CCE 2024 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "NCERT treats state government only briefly, so this chapter is built mainly from the official text of Part VI of the Constitution (article numbers, headings and quoted provisions) plus the NCERT pages shown. Bihar's present strength figures, the Governor's discretionary powers in practice, and court rulings are standard textbook facts, added and marked. No PYQ answers are marked because the linked papers have no official key. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: Articles 54–61, 72, 123, 155–157, 161, 169, 171–173, 197, 198, 200, 201 and 213 checked against the official Constitution text. Bihar Council's breakdown and the pardon detail are standard facts, marked 'added'.",
  "intro": {
    "about": "Each state has a parliamentary government like the Centre: a Governor as formal head, a Chief Minister and Council of Ministers as the real executive, a legislature (one House in most states, two in six including Bihar), and a High Court. The main difference from the Centre is the Governor – appointed by the President and holding office at the President's pleasure – who has more discretion than the President.",
    "why": "BPSC asks about the Governor (appointment, term, powers over bills, ordinances, pardons), the Legislative Council's composition, disqualification of MLAs, High Courts, and Bihar's own legislature and High Court. 70th CCE asked who decides an MLA's disqualification outside the Tenth Schedule and how long a Governor has to return a bill (no official key).",
    "outcomes": [
      "Describe the appointment, term, qualifications and powers of the Governor",
      "Explain the position of the Chief Minister and Council of Ministers",
      "Describe the Legislative Assembly and Legislative Council, including Bihar's",
      "Explain how state bills become law and the Governor's options",
      "Describe High Courts and subordinate courts"
    ]
  },
  "topics": [
    {
      "id": "governor",
      "title": "1. The Governor",
      "source": "Constitution of India, Articles 153–162, 200–201, 213; NCERT ICW Ch. 4 pp. 93–94, Ch. 7 pp. 161–162, 166",
      "blocks": [
        { "t": "table", "head": ["Article", "Provision (official text)"], "rows": [
          ["153", "There shall be a Governor for each State (one person may be Governor of two or more states)"],
          ["154", "Executive power of the State is vested in the Governor"],
          ["155", "Appointed by the President by warrant under his hand and seal"],
          ["156", "Holds office during the pleasure of the President; resigns to the President; term five years"],
          ["157", "Must be a citizen and have completed 35 years"],
          ["158", "Not a member of any legislature; holds no other office of profit"],
          ["161", "Power to grant pardons and suspend, remit or commute sentences for offences under state law"],
          ["163", "Council of Ministers with the Chief Minister at the head to aid and advise the Governor"],
          ["200", "On a bill: assent, withhold assent, or reserve it for the President; may return a non-money bill 'as soon as possible' for reconsideration"],
          ["201", "Bills reserved for the consideration of the President"],
          ["213", "Ordinances during recess of the legislature"]
        ] },
        { "t": "flow", "title": "What a Governor can do with a bill (Articles 200–201)", "nodes": [
          { "id": "a", "text": "Bill passed by the state legislature reaches the Governor", "kind": "start" },
          { "id": "q", "text": "Governor's choice", "kind": "decision" },
          { "id": "s", "text": "Assents: bill becomes law", "kind": "end" },
          { "id": "w", "text": "Withholds assent: bill fails", "kind": "end" },
          { "id": "r", "text": "Returns it for reconsideration (not a money bill)" },
          { "id": "r2", "text": "Passed again: Governor shall not withhold assent", "kind": "end" },
          { "id": "p", "text": "Reserves it for the President (must, if it endangers the High Court's position)" },
          { "id": "p2", "text": "President assents, withholds, or (non-money bill) sends it back; the House reconsiders within six months", "kind": "end" }
        ], "edges": [
          ["a", "q"],
          ["q", "s"],
          ["q", "w"],
          ["q", "r"],
          ["r", "r2"],
          ["q", "p"],
          ["p", "p2"]
        ], "caption": "Official text of Articles 200 and 201. Note: after reconsideration the President, unlike the Governor, is not bound to assent (added)." },
        { "t": "p", "text": "NCERT notes that the Governor is not elected, is often a retired military officer, civil servant or politician, and is appointed by the central government; hence actions are often seen as central interference, especially when different parties rule the Centre and the state. The Governor has more discretionary powers than the President, can recommend dismissal of a state government and dissolution of the Assembly under Article 356, and can reserve bills for the President, letting the Centre delay or veto state laws (ICW Ch. 4 pp. 93–94; Ch. 7 pp. 161–162, 166)." },
        { "t": "table", "head": ["", "President", "Governor"], "rows": [
          ["Chosen by", "Elected by an electoral college (Art. 54)", "Appointed by the President (Art. 155)"],
          ["Term", "Five years (Art. 56)", "Five years, but 'during the pleasure of the President' (Art. 156)"],
          ["Minimum age", "35 (Art. 58)", "35 (Art. 157)"],
          ["Removal", "Impeachment for violation of the Constitution (Art. 61)", "At the President's pleasure; no procedure laid down"],
          ["Ordinances", "Art. 123", "Art. 213"],
          ["Pardon", "Also court-martial and death sentences (Art. 72)", "Cannot pardon a death sentence; can suspend, remit or commute it (Art. 161, added)"]
        ], "caption": "Article numbers from the official text." },
        { "t": "callout", "kind": "source", "title": "Added from standard textbooks", "text": "Discretionary situations include: choosing a CM when no party has a clear majority; reserving bills for the President; recommending President's Rule; and special responsibilities in some states (e.g. Article 371 states). In B.P. Singhal (2010) the Supreme Court held that Governors cannot be removed arbitrarily merely for political disagreement. Courts have also held that Governors cannot sit on bills indefinitely." },
        { "t": "callout", "kind": "exam", "title": "BPSC 70th CCE (no official key)", "text": "Asked within what time a Governor must return an ordinary bill for reconsideration (options one month, three months, two months, no time limit). The official text of Article 200 only says 'as soon as possible'; no key is in the library, so the PYQ bank marks no answer." },
        { "t": "hinglish", "text": "Rajyapal: Rashtrapati niyukt karte hain (Art 155), 'prasadparyant' pad (Art 156), umr 35; vidheyak ko rok/lauta/Rashtrapati ke liye arakshit kar sakte hain (Art 200)." }
      ]
    },
    {
      "id": "cm",
      "title": "2. The Chief Minister and Council of Ministers",
      "source": "Constitution of India, Articles 163–167; NCERT ICW Ch. 4 pp. 90–94",
      "blocks": [
        { "t": "list", "items": [
          "The Chief Minister is appointed by the Governor; other ministers on the CM's advice; they hold office during the Governor's pleasure (Article 164(1)).",
          "Like the PM, the CM is the leader of the majority party or coalition in the Assembly; the Council of Ministers is collectively responsible to the Legislative Assembly (NCERT pp. 90–94).",
          "The size of the Council, including the CM, cannot exceed 15% of the Assembly's total strength (91st Amendment, 2003) (NCERT p. 91).",
          "A non-member can be a minister for six months only (NCERT p. 91).",
          "The CM must keep the Governor informed of decisions (Article 167); the Advocate-General is the state's chief law officer (Article 165)."
        ] },
        { "t": "callout", "kind": "fact", "title": "Tribal welfare ministers (official text)", "text": "The proviso to Article 164(1) requires a minister in charge of tribal welfare in Chhattisgarh, Jharkhand, Madhya Pradesh and Odisha. Added from standard textbooks: Bihar was dropped from this list by the 94th Amendment (2006), since most tribal areas went to Jharkhand." },
        { "t": "callout", "kind": "source", "title": "Added from standard textbooks", "text": "The 91st Amendment also says the minimum number of ministers in a state, including the CM, shall be twelve." },
        { "t": "hinglish", "text": "Mukhyamantri: Rajyapal niyukt karte hain; mantriparishad Vidhan Sabha ke prati uttardayi; max 15%." }
      ]
    },
    {
      "id": "legislature",
      "title": "3. The State Legislature",
      "source": "Constitution of India, Articles 168–212; NCERT ICW Ch. 5 pp. 102–103",
      "blocks": [
        { "t": "list", "items": [
          "Six states have two Houses – Andhra Pradesh, Bihar, Karnataka, Maharashtra, Telangana and Uttar Pradesh (NCERT p. 103).",
          "Article 169: Parliament may create or abolish a Legislative Council if the Assembly passes a resolution by a majority of its total membership and two-thirds of those present and voting.",
          "Article 172: the Assembly lasts five years unless dissolved; may be extended during an emergency one year at a time.",
          "Article 192: if a question arises whether a member has become disqualified (other than defection), it is referred to the Governor, whose decision is final (he acts on the Election Commission's opinion – 192(2)).",
          "Money bills can be introduced only in the Assembly; the Council can only delay them (Articles 197–198)."
        ] },
        { "t": "table", "head": ["Legislative Council composition (Article 171, official text)", "Share"], "rows": [
          ["Elected by local authorities (municipalities, district boards etc.)", "about one-third"],
          ["Elected by graduates of at least three years' standing", "about one-twelfth"],
          ["Elected by teachers (secondary level and above, three years)", "about one-twelfth"],
          ["Elected by MLAs from among non-members", "about one-third"],
          ["Nominated by the Governor – literature, science, art, co-operative movement, social service", "the remainder (about one-sixth)"]
        ], "caption": "Total not more than one-third of the Assembly and not less than 40; elected by proportional representation with single transferable vote" },
        { "t": "bars", "title": "Bihar Legislative Council: who elects the 75 members", "unit": "members", "items": [
          { "label": "Elected by MLAs", "parts": [["Members", 27]] },
          { "label": "Elected by local bodies", "parts": [["Members", 24]] },
          { "label": "Elected by graduates", "parts": [["Members", 6]] },
          { "label": "Elected by teachers", "parts": [["Members", 6]] },
          { "label": "Nominated by the Governor", "parts": [["Members", 12]] }
        ], "caption": "Bihar figures added from standard sources. Article 171 fixes the shares only 'as nearly as may be', and a Council can be at most one-third of the Assembly (243 ÷ 3 = 81) and at least 40 members." },
        { "t": "table", "head": ["", "Vidhan Sabha (Assembly)", "Vidhan Parishad (Council)"], "rows": [
          ["Bihar strength", "243 elected", "75"],
          ["Term", "Five years unless dissolved (Art. 172(1))", "Permanent; one-third retire every second year (Art. 172(2))"],
          ["Minimum age to be a member", "25 (Art. 173)", "30 (Art. 173)"],
          ["Money bill", "Only here (Art. 198)", "Must return within 14 days; recommendations not binding"],
          ["Ordinary bill passed by the Assembly", "Final say", "Can delay up to three months, then one month after re-passage (Art. 197)"],
          ["Created or abolished by", "–", "Parliament by law after an Assembly resolution (Art. 169)"]
        ], "caption": "Official text of Articles 169, 172, 173, 197 and 198." },
        { "t": "callout", "kind": "bihar", "title": "Bihar's legislature (added from standard textbooks)", "text": "Bihar Vidhan Sabha: 243 elected members (reduced from 324 after Jharkhand's creation in 2000). Bihar Vidhan Parishad: 75 members. The Legislative Council dates back to 1912 and Bihar's bicameral legislature continued under the 1935 Act. BPSC 70th re-exam asked the first elected chairman of the Bihar Legislative Council under the 1935 Act (no key in the library)." },
        { "t": "callout", "kind": "exam", "title": "BPSC 70th CCE (no official key)", "text": "Asked who decides the disqualification of MLAs for matters other than the Tenth Schedule. The official text of Article 192 says the Governor (on the Election Commission's opinion). No official key is in the library, so the PYQ bank shows no answer." },
        { "t": "hinglish", "text": "Vidhan Parishad: 1/3 sthaniya nikay, 1/12 snatak, 1/12 shikshak, 1/3 MLA, baaki manonit. Bihar – Vidhan Sabha 243, Vidhan Parishad 75." }
      ]
    },
    {
      "id": "high-courts",
      "title": "4. High Courts and subordinate courts",
      "source": "Constitution of India, Articles 214–237; NCERT ICW Ch. 6 p. 130",
      "blocks": [
        { "t": "list", "items": [
          "There shall be a High Court for each state; Parliament may establish a common High Court for two or more states (Articles 214, 231).",
          "High Courts are courts of record (Article 215) and can issue writs for fundamental rights and other purposes (Article 226).",
          "Every High Court has superintendence over all courts in its territory (Article 227); it hears appeals and supervises courts below (NCERT p. 130).",
          "Judges are appointed by the President (Article 217) and may be transferred between High Courts (Article 222).",
          "District judges are appointed by the Governor in consultation with the High Court (Article 233); the High Court controls subordinate courts (Article 235)."
        ] },
        { "t": "callout", "kind": "bihar", "title": "Patna High Court (added from standard textbooks)", "text": "Established in 1916 (inaugurated in February 1916), it is Bihar's High Court. High Court judges retire at 62." },
        { "t": "hinglish", "text": "Uchch Nyayalay: Art 214; rit – Art 226 (SC se vyapak); adheenasth nyayalayon par niyantran – Art 227, 235." }
      ]
    },
    {
      "id": "traps",
      "title": "5. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'The Governor can pardon a death sentence' → Only the President can (Art. 72); the Governor can commute it (added).",
          "'The Council can be as big as the Assembly' → At most one-third, at least 40 (Art. 171(1)).",
          "'A state can create its own Council' → Parliament does, after the Assembly's special resolution (Art. 169).",
          "'The Governor must sign a bill passed again after return' → Yes for the Governor; but a bill reserved for the President can still be refused.",
          "'Six states with Councils include West Bengal' → Andhra Pradesh, Bihar, Karnataka, Maharashtra, Telangana, Uttar Pradesh (NCERT).",
          "'Bihar Assembly has 324 seats' → 243 since the 2000 reorganisation."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks Bihar's House strengths, the Council's composition, and the Governor's options on a bill. Age questions mix 25 (Assembly) and 30 (Council)." },
        { "t": "hinglish", "text": "Rajyapal ke 4 vikalp: sweekriti, asweekriti, lautana, Rashtrapati ke liye arakshit karna." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Governor: Art. 153–162; appointed by President (155); pleasure of President (156); 35 years (157); pardon (161); ordinance (213); bills (200–201)",
      "CM appointed by Governor (164); 15% cap and minimum 12 (91st); tribal welfare minister – Chhattisgarh, Jharkhand, MP, Odisha",
      "Bicameral states: AP, Bihar, Karnataka, Maharashtra, Telangana, UP; Art. 169 creation/abolition",
      "Legislative Council composition (Art. 171): 1/3, 1/12, 1/12, 1/3, rest nominated; max 1/3 of Assembly, min 40",
      "Disqualification of MLAs (non-defection) – Governor on EC's opinion (Art. 192)",
      "High Courts: 214, 226, 227, 231; Patna HC 1916",
      "Bihar: 243 MLAs, 75 MLCs",
      "Governor's options on a bill: assent, withhold, return (not money bill), or reserve for the President (Art. 200).",
      "A Legislative Council has at most one-third of the Assembly's strength and at least 40 members (Art. 171(1))."
    ],
    "mains": [
      "The Governor is called both a constitutional head and the Centre's agent. Discuss.",
      "Should all states have Legislative Councils? Examine with reference to Bihar."
    ],
    "pyqIds": ["70thcceprelims-q38", "70thcceprelims-q53", "70thcceprelimsreexam-q4"],
    "note": "All three linked questions are from 70th CCE papers whose official keys are not in the library, so no answers are marked."
  },
  "summary": {
    "points": [
      "States have a parliamentary executive: Governor (formal) and CM with Council of Ministers (real).",
      "The Governor is appointed by the President, holds office at his pleasure and has some discretion, including on bills and Article 356.",
      "The Council of Ministers is responsible to the Assembly; capped at 15%.",
      "Six states, including Bihar, have Legislative Councils; Article 169 allows creation or abolition.",
      "Each state has a High Court with writ and supervisory powers; Patna High Court since 1916.",
      "A Governor may return a non-money bill once; the President, for a reserved bill, may refuse even after reconsideration."
    ],
    "dates": [["1912", "Bihar Legislative Council begins (added)"], ["1916", "Patna High Court (added)"], ["2000", "Bihar Assembly reduced to 243 seats (added)"], ["2003", "91st Amendment"], ["2006", "94th Amendment – Bihar dropped from tribal minister list (added)"]],
    "terms": [["Governor", "Constitutional head of a state"], ["Pleasure of the President", "Can be removed by the President at any time"], ["Reserved bill", "State bill sent to the President for consideration"], ["Legislative Council", "Upper House of a state legislature"], ["Advocate-General", "State's chief law officer"], ["Reservation of a bill", "Governor sends a state bill to the President (Art. 200)"]],
    "memory": ["Governor 'appointed–pleasure–35–pardon–ordinance' = 155–156–157–161–213", "Council '1/3 local, 1/12 graduates, 1/12 teachers, 1/3 MLAs, rest nominated'", "Bihar '243 + 75'", "Bihar Parishad 75 = 27 MLA + 24 sthaniya + 6 snatak + 6 shikshak + 12 manonit"]
  },
  "practice": [
    { "id": "polst-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "The Governor of a state is appointed by", "options": ["The Chief Minister", "The President", "The Prime Minister", "The State Legislature"], "answer": 1, "explain": "Article 155 (official text)." },
    { "id": "polst-p2", "type": "multi", "label": "Practice (AI-generated)", "q": "Which states have a bicameral legislature? (Select all that apply)", "options": ["Bihar", "Uttar Pradesh", "West Bengal", "Karnataka"], "answer": [0, 1, 3], "explain": "NCERT ICW p. 103 lists AP, Bihar, Karnataka, Maharashtra, Telangana, UP." },
    { "id": "polst-p3", "type": "mcq", "label": "Practice (AI-generated)", "q": "What share of a Legislative Council is elected by graduates?", "options": ["One-third", "One-sixth", "One-twelfth", "One-fourth"], "answer": 2, "explain": "Article 171(3)(b) (official text)." },
    { "id": "polst-p4", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): The Governor's actions are often seen as central interference.\nReason (R): The Governor is appointed by the central government and holds office at the President's pleasure.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT ICW p. 166; Articles 155–156." },
    { "id": "polst-p5", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: A state Legislative Council can have more members than one-third of the Legislative Assembly.", "answer": false, "explain": "Article 171(1): not more than one-third, and not fewer than 40." },
    { "id": "polst-p6", "type": "match", "label": "Practice (AI-generated)", "q": "Match the article with the subject:\nA. 161  B. 169  C. 213  D. 226\n1. Ordinances by Governor  2. High Court writs  3. Governor's pardon  4. Creation/abolition of Legislative Councils", "options": ["A-3, B-4, C-1, D-2", "A-4, B-3, C-1, D-2", "A-3, B-1, C-4, D-2", "A-3, B-4, C-2, D-1"], "answer": 0, "explain": "Official headings of the Constitution." },
    { "id": "polst-p7", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: A Governor may reserve a state bill for the consideration of the President.", "answer": true, "explain": "Articles 200–201 (official text)." },
    { "id": "polst-p8", "type": "short", "label": "Practice (AI-generated)", "q": "Give three options a Governor has when a bill is presented for assent. (2 lines)", "modelAnswer": "Give assent; withhold assent; reserve it for the President – and, for a non-money bill, return it once for reconsideration (Article 200)." },
    { "id": "polst-p9", "type": "mains", "label": "Practice (AI-generated)", "q": "Examine the role of the Governor in India's federal system and suggest reforms. (200 words)", "points": ["Constitutional position: Art. 153–163", "Discretion: CM appointment, bills, Art. 356", "Controversies: partisan appointments, misuse of 356, delays on bills", "Sarkaria, Punchhi, Bommai, B.P. Singhal", "Reforms: non-partisan selection, timelines for bills, fixed tenure", "Conclusion"] },
    { "id": "polst-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "What is the minimum number of members a State Legislative Council must have?", "options": ["25", "30", "40", "60"], "answer": 2, "explain": "Article 171(1) proviso (official text)." },
    { "id": "polst-p11", "type": "multi", "label": "Practice (AI-generated)", "q": "Which of the following can a Governor do with a bill passed by the state legislature? (Select all that apply)", "options": ["Assent to it", "Reserve it for the President", "Return a money bill for reconsideration", "Withhold assent"], "answer": [0, 1, 3], "explain": "Article 200; a money bill cannot be returned (official text)." },
    { "id": "polst-p12", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The minimum age for membership of a State Legislative Council is 30 years.", "answer": true, "explain": "Article 173 (official text)." },
    { "id": "polst-p13", "type": "mcq", "label": "Practice (AI-generated)", "q": "How many members of the Bihar Legislative Council are nominated by the Governor?", "options": ["6", "9", "12", "15"], "answer": 2, "explain": "Standard sources (added)." }
  ],
  "flashcards": [
    { "q": "Who appoints the Governor?", "a": "The President (Art. 155)" },
    { "q": "Governor's minimum age?", "a": "35 years (Art. 157)" },
    { "q": "Governor's tenure?", "a": "Pleasure of the President; normally five years (Art. 156)" },
    { "q": "Governor's ordinance power?", "a": "Article 213" },
    { "q": "Who decides an MLA's disqualification (non-defection)?", "a": "Governor, on EC's opinion (Art. 192)" },
    { "q": "Legislative Council – max and min size?", "a": "One-third of Assembly; at least 40" },
    { "q": "Creating/abolishing a Legislative Council?", "a": "Parliament by law on Assembly's special resolution (Art. 169)" },
    { "q": "Bihar Vidhan Sabha / Vidhan Parishad strength?", "a": "243 / 75 (added)" },
    { "q": "States needing a tribal welfare minister?", "a": "Chhattisgarh, Jharkhand, MP, Odisha" },
    { "q": "High Court writ article?", "a": "Article 226" },
    { "q": "Patna High Court established?", "a": "1916 (added)" },
    { "q": "Council size limits?", "a": "Max one-third of Assembly, min 40 (Art. 171)" },
    { "q": "Age for Council?", "a": "30 (Art. 173)" },
    { "q": "Governor's ordinance article?", "a": "213" },
    { "q": "Bihar Council nominated members?", "a": "12 (added)" },
    { "q": "Who removes a Governor?", "a": "President, at pleasure (Art. 156)" }
  ]
});
