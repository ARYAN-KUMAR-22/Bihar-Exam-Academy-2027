/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/pol-executive.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "pol-executive",
  "subjectId": "polity",
  "unitId": "pol-u2",
  "title": "President, PM and Council of Ministers",
  "status": "complete",
  "estMinutes": 120,
  "sources": [
    { "label": "NCERT Class 11 – Indian Constitution at Work, Ch. 4 \"Executive\" (book pp. 78–99)", "path": "02_NCERT_Books/English/Polity/Class 11 - Indian Constitution at Work/Chapter 04.pdf" },
    { "label": "Constitution of India (Legislative Department text) – Articles 52–78, 123, 352–360", "path": "03_Polity_Constitution/Constitution of India (English, 402 pages) - Legislative Dept.pdf" },
    { "label": "BPSC 69th CCE Prelims (provisional key with remarks); 70th CCE papers (no official key)", "path": "01_Previous_Year_Papers/Prelims/69th CCE 2023 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "Explanations follow NCERT ICW Ch. 4 (pages shown); the quoted provisions (Articles 54, 56, 58, 61, 74, 75(1A)) and the emergency article headings come from the official text of the Constitution. Details of the emergency provisions, pardon and ordinance powers, the 42nd and 44th Amendment changes to Article 74 and the Attorney-General are standard textbook facts, added and marked. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: Articles 61, 62, 72, 111, 123, 352, 356 and 360 checked against the official Constitution text. Emergency usage, Rameshwar Prasad (2006), the six-week ordinance rule and Rajendra Prasad's two terms are standard facts, marked 'added'.",
  "intro": {
    "about": "India has a parliamentary executive: the President is the formal head of state, while the real executive is the Council of Ministers headed by the Prime Minister, which is collectively responsible to the Lok Sabha. The President acts on ministerial advice but has some discretion – returning advice once, a 'pocket veto', and choosing a PM when no one has a majority. Below the political executive is the permanent executive – the civil service.",
    "why": "BPSC regularly asks: election and impeachment of the President, Article 74, the 15% cap on ministers (91st Amendment), emergency articles 352/356/360 (69th asked the consequences of a financial emergency – official key), ordinances and pardons. Mains GS2 asks about the President's discretion and the PM's position in coalition times.",
    "outcomes": [
      "Distinguish parliamentary, presidential and semi-presidential executives",
      "Explain the election, qualifications, term and impeachment of the President",
      "Explain the President's powers and the three areas of discretion",
      "Describe the Vice-President's role",
      "Explain the position of the PM, collective responsibility and the 91st Amendment",
      "Describe the three types of emergency and the role of the bureaucracy",
      "Compare the three kinds of emergency and the removal of the President."
    ]
  },
  "topics": [
    {
      "id": "types",
      "title": "1. Types of executive and India's choice",
      "source": "NCERT ICW Ch. 4, pp. 79–84",
      "blocks": [
        { "t": "p", "text": "The executive implements laws and policies. Heads of government and ministers form the political executive; civil servants form the permanent executive (NCERT p. 79)." },
        { "t": "table", "head": ["Type", "Features (NCERT pp. 80–82)", "Examples"], "rows": [
          ["Presidential", "President is head of state and government; very powerful", "USA, Brazil, most of Latin America"],
          ["Parliamentary", "PM and cabinet hold real power; president or monarch is nominal", "India, Germany, Italy, Japan, UK, Portugal"],
          ["Semi-presidential", "President and PM both; president may have significant day-to-day powers", "France, Russia, Sri Lanka"]
        ] },
        { "t": "p", "text": "India chose the parliamentary system because of its experience under the 1919 and 1935 Acts, because it keeps the executive answerable to the people's representatives, and to avoid the personality cult a presidential system can create (p. 83)." },
        { "t": "hinglish", "text": "Bharat = sansadiya karyapalika: Rashtrapati naam ke mukhiya, asli taakat PM aur mantriparishad ke paas." }
      ]
    },
    {
      "id": "president",
      "title": "2. The President",
      "source": "NCERT ICW Ch. 4, pp. 84–88; Constitution of India, Articles 52–61, 74, 123",
      "blocks": [
        { "t": "table", "head": ["Point", "Provision"], "rows": [
          ["Electoral college (Art. 54)", "Elected members of both Houses of Parliament and elected members of the Legislative Assemblies of the States (including Delhi and Puducherry)"],
          ["Method", "Indirect; proportional representation by single transferable vote (NCERT p. 84)"],
          ["Term (Art. 56)", "Five years; resigns to the Vice-President; stays until a successor takes over; eligible for re-election (Art. 57)"],
          ["Qualifications (Art. 58)", "Citizen; at least 35 years; qualified to be a Lok Sabha member; no office of profit"],
          ["Removal (Art. 61)", "Impeachment for 'violation of the Constitution' only; charge preferred by either House after 14 days' notice signed by one-fourth of members, passed by two-thirds of the total membership, then investigated and passed by the other House"]
        ], "caption": "Official text of the Constitution" },
        { "t": "flow", "title": "How a President is removed (Article 61)", "nodes": [
          { "id": "a", "text": "Charge: violation of the Constitution", "kind": "start" },
          { "id": "b", "text": "Notice signed by at least one-fourth of the total members of either House, 14 days in advance" },
          { "id": "c", "text": "That House passes the charge by two-thirds of its total membership" },
          { "id": "d", "text": "The other House investigates; the President may appear and be represented" },
          { "id": "e", "text": "Other House sustains the charge by two-thirds of its total membership?", "kind": "decision" },
          { "id": "f", "text": "President removed from the date the resolution passes", "kind": "end" },
          { "id": "g", "text": "President stays in office", "kind": "end" }
        ], "edges": [
          ["a", "b"],
          ["b", "c"],
          ["c", "d"],
          ["d", "e"],
          ["e", "f", "Yes"],
          ["e", "g", "No"]
        ], "caption": "Official text of Article 61. No President of India has been impeached so far (added)." },
        { "t": "callout", "kind": "fact", "title": "Article 74(1)", "text": "'There shall be a Council of Ministers with the Prime Minister at the head to aid and advise the President who shall, in the exercise of his functions, act in accordance with such advice. Provided that the President may require the Council of Ministers to reconsider such advice…, and the President shall act in accordance with the advice tendered after such reconsideration' (NCERT p. 84)." },
        { "t": "list", "items": [
          "Nehru: the President was given 'no real power' but 'authority and dignity' – 'a head that neither reigns nor governs' (NCERT p. 85).",
          "The President has a right to be informed of all important matters; the PM must furnish information asked for (p. 85).",
          "Discretion 1: send advice back once for reconsideration (p. 86).",
          "Discretion 2: return a non-money bill for reconsideration; since no time limit is fixed, the bill can be kept pending – the 'pocket veto'. Zail Singh did this with the Indian Post Office (Amendment) Bill, 1986, which never became law (pp. 86–87).",
          "Discretion 3: choosing the PM when no party has a majority – e.g. in 1998 President Narayanan asked Vajpayee for letters of support and a confidence vote within ten days (pp. 87–88)."
        ] },
        { "t": "table", "head": ["Power", "Article", "What to remember"], "rows": [
          ["Pardon and reduce sentences", "72", "Includes court-martial cases and death sentences"],
          ["Ordinances", "123", "Only when either House is not in session; must be laid before Parliament and lapse six weeks after it reassembles (added)"],
          ["Return a bill once", "111", "Not a money bill; must sign if Parliament passes it again"],
          ["Send advice back once for reconsideration", "74(1) proviso", "Must act on the advice given after reconsideration (44th Amendment)"],
          ["Appoint PM, ministers, Governors, judges, CAG, Election Commissioners", "75, 155, 124, 148, 324", "Acts on the Council of Ministers' advice"]
        ], "caption": "Article numbers from the official text; the six-week rule is in Article 123(2) and standard textbooks." },
        { "t": "callout", "kind": "bihar", "title": "Bihar and the office of President", "text": "Dr Rajendra Prasad, born at Ziradei in present-day Siwan district of Bihar, was President of the Constituent Assembly and became India's first President (1950–1962). He is the only President elected twice (added from standard sources)." },
        { "t": "callout", "kind": "source", "title": "Added from standard textbooks", "text": "Article 74 was made binding by the 42nd Amendment (1976); the 44th Amendment (1978) allowed the President to return advice once. Other powers: ordinances during recess of Parliament (Article 123); pardons, reprieves, remissions and commutation including in death sentences (Article 72); appointment of the Attorney-General (Article 76), governors, judges and the CAG." },
        { "t": "hinglish", "text": "Rashtrapati: chunav – MP + MLA (nirvachit), 35 saal, 5 saal; hatana – mahabhiyog (Art 61) sirf 'samvidhan ka ullanghan' par." }
      ]
    },
    {
      "id": "vp",
      "title": "3. The Vice-President",
      "source": "NCERT ICW Ch. 4, p. 88",
      "blocks": [
        { "t": "list", "items": [
          "Elected for five years by a method similar to the President's, but members of state legislatures are not part of the electoral college.",
          "Removed by a resolution of the Rajya Sabha passed by a majority and agreed to by the Lok Sabha.",
          "Ex-officio Chairman of the Rajya Sabha.",
          "Acts as President when the office falls vacant by death, resignation or removal – only until a new President is elected (e.g. B.D. Jatti after Fakhruddin Ali Ahmed's death)."
        ] },
        { "t": "hinglish", "text": "Up-Rashtrapati: sirf sansad ke sadasya chunte hain; Rajya Sabha ke sabhapati." }
      ]
    },
    {
      "id": "pm",
      "title": "4. Prime Minister and Council of Ministers",
      "source": "NCERT ICW Ch. 4, pp. 89–94; Constitution of India, Article 75",
      "blocks": [
        { "t": "list", "items": [
          "The President appoints as PM the leader with majority support in the Lok Sabha; the PM chooses ministers and allocates ranks (cabinet minister, minister of state, deputy minister) and portfolios (NCERT p. 90; Art. 75(1)).",
          "All ministers must be members of Parliament or get elected within six months (pp. 90–91).",
          "91st Amendment (2003): the Council of Ministers, including the PM, shall not exceed 15% of the total members of the Lok Sabha (or Assembly in states) (p. 91; Art. 75(1A)).",
          "Collective responsibility: a ministry that loses the confidence of the Lok Sabha must resign; a no-confidence vote even against one minister means the whole Council resigns; a minister who disagrees must accept or resign (pp. 91–92).",
          "The Council exists only with the PM; the PM's death or resignation dissolves it. Nehru called the PM 'the linchpin of Government' (p. 92).",
          "Sources of PM's power: control over ministers, leadership of the Lok Sabha, command over bureaucracy, media, elections and international role (p. 92)."
        ] },
        { "t": "callout", "kind": "fact", "title": "Coalition era (since 1989)", "text": "NCERT lists four effects: greater presidential discretion in choosing PMs; more consultation and erosion of PM's authority; limits on choosing ministers and portfolios; policies made by negotiation – the PM acts 'more as a negotiator than as leader' (p. 93)." },
        { "t": "callout", "kind": "exam", "title": "BPSC 70th papers (no official key)", "text": "70th CCE asked which amendment limited the Council of Ministers to 15% of the Lok Sabha; the re-exam asked the same for states. NCERT and the official text name the 91st Amendment (2003). No key is in the library, so the PYQ bank shows no answer." },
        { "t": "hinglish", "text": "Mantriparishad sirf Lok Sabha ke prati 'samuhik roop se uttardayi'; size max 15% (91va sanshodhan 2003)." }
      ]
    },
    {
      "id": "emergency",
      "title": "5. Emergency provisions (Part XVIII)",
      "source": "Constitution of India, Articles 352–360 (official headings); details added from standard textbooks",
      "blocks": [
        { "t": "table", "head": ["Article", "Official heading"], "rows": [
          ["352", "Proclamation of Emergency"],
          ["353", "Effect of Proclamation of Emergency"],
          ["355", "Duty of the Union to protect States against external aggression and internal disturbance"],
          ["356", "Provisions in case of failure of constitutional machinery in States"],
          ["358", "Suspension of provisions of article 19 during emergencies"],
          ["359", "Suspension of the enforcement of the rights conferred by Part III during emergencies"],
          ["360", "Provisions as to financial emergency"]
        ] },
        { "t": "callout", "kind": "source", "title": "Three emergencies (added from standard textbooks)", "text": "National Emergency (Art. 352) – war, external aggression or armed rebellion ('internal disturbance' replaced by 'armed rebellion' by the 44th Amendment); approved by Parliament within one month by special majority; proclaimed in 1962, 1971 and 1975. President's Rule (Art. 356) – failure of constitutional machinery in a state; approved within two months; maximum three years; S.R. Bommai (1994) made it subject to judicial review. Financial Emergency (Art. 360) – threat to financial stability; never proclaimed." },
        { "t": "table", "head": ["", "National (Art. 352)", "State failure / President's Rule (Art. 356)", "Financial (Art. 360)"], "rows": [
          ["Ground", "War, external aggression or armed rebellion (or imminent danger)", "State government cannot be carried on as per the Constitution", "Financial stability or credit of India threatened"],
          ["Who asks", "Union Cabinet's decision in writing (352(3))", "Governor's report 'or otherwise'", "President's satisfaction"],
          ["Parliament's approval", "Within one month, by special majority in each House (352(4), (6))", "Within two months, simple majority", "Within two months"],
          ["How long", "Six months at a time, renewable without limit", "Six months at a time, three years at most", "Until revoked"],
          ["Used so far", "1962, 1971, 1975 (added)", "More than 100 times (added)", "Never (added)"]
        ], "caption": "Official text of Articles 352, 356 and 360; the usage record is from standard textbooks." },
        { "t": "flow", "title": "Life of a National Emergency (Article 352)", "nodes": [
          { "id": "a", "text": "Union Cabinet decides and informs the President in writing", "kind": "start" },
          { "id": "b", "text": "President issues the Proclamation" },
          { "id": "c", "text": "Both Houses approve within one month by special majority?", "kind": "decision" },
          { "id": "d", "text": "Proclamation lapses", "kind": "end" },
          { "id": "e", "text": "In force for six months; renewed by fresh approval every six months" },
          { "id": "f", "text": "Lok Sabha passes a resolution disapproving it", "kind": "note" },
          { "id": "g", "text": "President must revoke it (352(7))", "kind": "end" }
        ], "edges": [
          ["a", "b"],
          ["b", "c"],
          ["c", "d", "No"],
          ["c", "e", "Yes"],
          ["e", "f"],
          ["f", "g"]
        ], "caption": "Official text of Article 352(3)–(8). One-tenth of Lok Sabha members can demand a special sitting to disapprove it within 14 days (352(8))." },
        { "t": "callout", "kind": "bihar", "title": "Bihar and Article 356", "text": "In 2005 the Bihar Assembly was dissolved under Article 356 before it could first meet. In Rameshwar Prasad v. Union of India (2006) the Supreme Court held that dissolution unconstitutional, though it did not restore the Assembly, as fresh elections were already under way (added from standard sources)." },
        { "t": "callout", "kind": "exam", "title": "BPSC 69th CCE (official key)", "text": "Consequences of a financial emergency under Article 360: the President may order states to reduce salaries of state employees; may reduce salaries of Union employees including judges of the Supreme Court and High Courts; money and financial bills of states may be reserved for the President. Official answer: statements 1, 3 and 4 (BPSC cites Article 360(4))." },
        { "t": "hinglish", "text": "Aapatkaal: 352 rashtriya, 356 rajya me Rashtrapati shasan, 360 vittiya (kabhi laagu nahi)." }
      ]
    },
    {
      "id": "bureaucracy",
      "title": "6. The permanent executive: bureaucracy",
      "source": "NCERT ICW Ch. 4, pp. 94–97",
      "blocks": [
        { "t": "list", "items": [
          "Civil servants are trained permanent employees who help ministers frame and implement policy; they must be politically neutral and work faithfully for any elected government (pp. 94–95).",
          "The bureaucracy includes All-India services, State services, local government employees and staff of public sector undertakings (p. 95).",
          "UPSC recruits central civil servants; State PSCs do so for states. Members have fixed terms; removal or suspension needs an enquiry by a Supreme Court judge (p. 95).",
          "Reservations for SC, ST, women, OBC and EWS make the bureaucracy more representative (p. 95).",
          "IAS and IPS officers are appointed by the Centre and allotted to states; only the Centre can take disciplinary action against them – strengthening central control (p. 96).",
          "Concerns: insensitivity to citizens and political interference; the Right to Information may make it more accountable (pp. 96–97)."
        ] },
        { "t": "hinglish", "text": "Rajnitik karyapalika (mantri) badalti hai, sthayi karyapalika (IAS/IPS) bani rehti hai – nishpaksh rehna zaroori." }
      ]
    },
    {
      "id": "traps",
      "title": "7. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'President is impeached for misbehaviour' → Only for 'violation of the Constitution' (Art. 61).",
          "'Impeachment needs two-thirds of members present and voting' → Two-thirds of the total membership of the House.",
          "'National Emergency can be declared on internal disturbance' → Since the 44th Amendment it is 'armed rebellion'.",
          "'Parliament approves a National Emergency within two months' → One month; President's Rule and Financial Emergency get two months.",
          "'President's Rule can last five years' → Three years at most.",
          "'Financial Emergency was declared in 1991' → It has never been declared.",
          "'Nominated MPs vote in the President's election' → No: only elected MPs and MLAs (Art. 54); nominated MPs do vote for the Vice-President (added)."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks the one-month vs two-month approval rule, who can be removed by Parliament, and which emergency has never been used. Watch for 'total membership' versus 'present and voting'." },
        { "t": "hinglish", "text": "352 – 1 mahina, vishesh bahumat; 356 – 2 mahina, max 3 saal; 360 – kabhi nahi laga." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Parliamentary vs presidential vs semi-presidential; India's reasons",
      "President: Art. 52–62; electoral college (elected MPs + MLAs incl. Delhi, Puducherry); STV; 35 years; 5-year term; impeachment Art. 61 (violation of Constitution)",
      "Art. 74 – advice binding (42nd), reconsideration once (44th); pocket veto (Zail Singh, 1986)",
      "Vice-President: elected by MPs only; removed by Rajya Sabha resolution agreed by Lok Sabha",
      "Art. 75: PM appointed by President; 15% cap (91st, 2003); six-month rule; collective responsibility",
      "Art. 72 pardon; Art. 123 ordinance; Art. 76 Attorney-General",
      "Emergencies: 352 (1962, 1971, 1975), 356 (Bommai 1994), 360 (never used)",
      "Impeachment of the President: notice by one-fourth of members, 14 days, two-thirds of total membership in each House (Art. 61).",
      "National Emergency must be approved within one month; President's Rule and Financial Emergency within two months.",
      "President's Rule: six months at a time, three years at most (Art. 356(4))."
    ],
    "mains": [
      "Is the President of India merely a rubber stamp? Discuss with reference to discretionary powers.",
      "How has coalition politics changed the position of the Prime Minister?",
      "Discuss the misuse of Article 356 and the safeguards against it."
    ],
    "pyqIds": ["69thcceprelims-q119", "70thcceprelims-q31", "70thcceprelimsreexam-q43", "70thcceprelimsreexam-q28"],
    "note": "69th q119 has an official key. The three 70th-paper questions (15% cap amendment, state ministers' cap, emergency article) have no key in the library, so no answers are marked."
  },
  "summary": {
    "points": [
      "India has a parliamentary executive at the Centre and in states.",
      "The President is indirectly elected, formal head; acts on ministerial advice (Art. 74) with limited discretion.",
      "The Vice-President chairs the Rajya Sabha and acts as President in a vacancy.",
      "The PM leads the Council of Ministers, which is collectively responsible to the Lok Sabha; size capped at 15%.",
      "Coalition politics reduced PM dominance and raised presidential discretion.",
      "Emergency powers: Articles 352, 356, 360.",
      "Bureaucracy: neutral, merit-based (UPSC), accountable to ministers.",
      "Emergencies differ in ground, approval time and maximum life: 352 (one month, special majority), 356 (two months, three years at most), 360 (two months, never used)."
    ],
    "dates": [["1976", "42nd Amendment – advice binding (added)"], ["1978", "44th Amendment – reconsideration (added)"], ["1986", "Post Office Bill – pocket veto"], ["1998", "Narayanan's procedure for appointing a PM"], ["2003", "91st Amendment – 15% cap"], ["1962", "First National Emergency – China war (added)"], ["1975", "Emergency on 'internal disturbance' (added)"], ["2006", "Rameshwar Prasad – 2005 Bihar dissolution unconstitutional (added)"]],
    "terms": [["Political executive", "PM and ministers"], ["Permanent executive", "Civil servants"], ["Pocket veto", "Keeping a bill pending indefinitely"], ["Collective responsibility", "Whole ministry answerable to the Lok Sabha"], ["Impeachment", "Removal of the President for violating the Constitution"], ["Ordinance", "Temporary law by the executive when Parliament is not in session"], ["Ordinance", "Law made by the President when Parliament is not in session (Art. 123)"], ["Armed rebellion", "Ground that replaced 'internal disturbance' in Art. 352 (44th Amendment)"]],
    "memory": ["Ages: 'President 35, LS 25, RS 30'", "Emergency '352-356-360'", "PM = 'linchpin' (Nehru)", "Aapatkaal approval: 3-5-2 → 352 me 1 mahina, baaki 2 mahina"]
  },
  "practice": [
    { "id": "polex-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "The only ground for impeachment of the President is", "options": ["Proved misbehaviour", "Incapacity", "Violation of the Constitution", "Loss of majority"], "answer": 2, "explain": "Article 56(1)(b) and 61 (official text); NCERT p. 84." },
    { "id": "polex-p2", "type": "multi", "label": "Practice (AI-generated)", "q": "Which of these are part of the electoral college for the President? (Select all that apply)", "options": ["Elected members of the Lok Sabha", "Elected members of the Rajya Sabha", "Elected members of State Legislative Assemblies", "Nominated members of the Rajya Sabha"], "answer": [0, 1, 2], "explain": "Article 54 includes only elected members." },
    { "id": "polex-p3", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which President used the 'pocket veto' on the Indian Post Office (Amendment) Bill?", "options": ["R. Venkataraman", "Zail Singh", "K.R. Narayanan", "Neelam Sanjiva Reddy"], "answer": 1, "explain": "NCERT ICW p. 86." },
    { "id": "polex-p4", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): A no-confidence vote against one minister leads to the resignation of the whole Council of Ministers.\nReason (R): The Council of Ministers is collectively responsible to the Lok Sabha.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT ICW pp. 91–92." },
    { "id": "polex-p5", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Members of State Legislative Assemblies vote in the election of the Vice-President.", "answer": false, "explain": "Only members of Parliament elect the Vice-President (NCERT p. 88)." },
    { "id": "polex-p6", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. Article 72  B. Article 123  C. Article 356  D. Article 360\n1. Ordinances  2. Financial emergency  3. Pardons  4. Failure of constitutional machinery in states", "options": ["A-3, B-1, C-4, D-2", "A-1, B-3, C-4, D-2", "A-3, B-4, C-1, D-2", "A-3, B-1, C-2, D-4"], "answer": 0, "explain": "Official headings (Articles 72, 123, 356, 360)." },
    { "id": "polex-p7", "type": "mcq", "label": "Practice (AI-generated)", "q": "The Council of Ministers cannot exceed what share of the Lok Sabha's total membership?", "options": ["10%", "12%", "15%", "20%"], "answer": 2, "explain": "Article 75(1A), 91st Amendment (official text; NCERT p. 91)." },
    { "id": "polex-p8", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Only the central government can take disciplinary action against an IAS officer working in a state.", "answer": true, "explain": "NCERT ICW p. 96." },
    { "id": "polex-p9", "type": "short", "label": "Practice (AI-generated)", "q": "Name the three situations in which the President can use discretion. (2 lines)", "modelAnswer": "Returning the Council's advice once for reconsideration; withholding assent or keeping a bill pending (pocket veto); choosing a PM when no party has a clear majority (NCERT pp. 86–88)." },
    { "id": "polex-p10", "type": "mains", "label": "Practice (AI-generated)", "q": "'The President of India neither reigns nor governs.' Discuss. (200 words)", "points": ["Formal powers: executive, legislative, judicial, emergency", "Article 74 – binding advice", "Discretion: reconsideration, pocket veto, hung Parliament", "Right to be informed; moral influence", "Coalition era raised importance (1989–98)", "Conclusion: constitutional head with reserve powers"] },
    { "id": "polex-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "Within what period must both Houses approve a Proclamation of National Emergency?", "options": ["14 days", "One month", "Two months", "Six months"], "answer": 1, "explain": "Article 352(4) (official text)." },
    { "id": "polex-p12", "type": "mcq", "label": "Practice (AI-generated)", "q": "What is the maximum period for which President's Rule can continue in a state (outside the special cases)?", "options": ["One year", "Two years", "Three years", "Five years"], "answer": 2, "explain": "Article 356(4) (official text)." },
    { "id": "polex-p13", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: A resolution for impeaching the President must be passed by two-thirds of members present and voting.", "answer": false, "explain": "Article 61(2)(b): two-thirds of the total membership of the House." },
    { "id": "polex-p14", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which Supreme Court case concerned the dissolution of the Bihar Legislative Assembly in 2005?", "options": ["S.R. Bommai", "Rameshwar Prasad", "Kihoto Hollohan", "Minerva Mills"], "answer": 1, "explain": "Rameshwar Prasad v. Union of India (2006) – standard textbook fact." },
    { "id": "polex-p15", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): The President cannot proclaim a National Emergency on his own.\nReason (R): Article 352(3) requires the Union Cabinet's decision to be communicated to him in writing.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "Article 352(3), added by the 44th Amendment (official text)." }
  ],
  "flashcards": [
    { "q": "Minimum age for President?", "a": "35 years (Art. 58)" },
    { "q": "Who elects the President?", "a": "Elected MPs and elected MLAs (incl. Delhi, Puducherry) – Art. 54" },
    { "q": "Ground for impeaching the President?", "a": "Violation of the Constitution (Art. 61)" },
    { "q": "Article 74?", "a": "Council of Ministers to aid and advise the President" },
    { "q": "Who called the PM 'linchpin of Government'?", "a": "Jawaharlal Nehru" },
    { "q": "15% cap on ministers – amendment?", "a": "91st Amendment, 2003" },
    { "q": "Time to become an MP after becoming minister?", "a": "Six months" },
    { "q": "Vice-President removed by?", "a": "Rajya Sabha resolution (majority) agreed by Lok Sabha" },
    { "q": "Ordinance article?", "a": "Article 123" },
    { "q": "Pardon article?", "a": "Article 72" },
    { "q": "National Emergency article?", "a": "Article 352" },
    { "q": "Financial emergency ever declared?", "a": "No (Article 360)" },
    { "q": "Ground for impeaching the President?", "a": "Violation of the Constitution (Art. 61)" },
    { "q": "National Emergency approval time?", "a": "One month, special majority" },
    { "q": "President's Rule maximum?", "a": "Three years (Art. 356(4))" },
    { "q": "Financial Emergency used?", "a": "Never (added)" },
    { "q": "Who can force a special Lok Sabha sitting to disapprove an emergency?", "a": "One-tenth of members (Art. 352(8))" },
    { "q": "Only President elected twice?", "a": "Dr Rajendra Prasad (added)" }
  ]
});
