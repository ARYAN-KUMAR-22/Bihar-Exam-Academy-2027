/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/pol-bodies.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "pol-bodies",
  "subjectId": "polity",
  "unitId": "pol-u3",
  "title": "Constitutional and statutory bodies",
  "status": "complete",
  "estMinutes": 115,
  "sources": [
    { "label": "NCERT Class 11 – Indian Constitution at Work, Ch. 3 \"Election and Representation\" (book pp. 51–77)", "path": "02_NCERT_Books/English/Polity/Class 11 - Indian Constitution at Work/Chapter 03.pdf" },
    { "label": "NCERT Class 11 – Indian Constitution at Work, Ch. 2 (NHRC, p. 42), Ch. 4 (UPSC, p. 95), Ch. 5 (CAG and PAC, p. 117)", "path": "02_NCERT_Books/English/Polity/Class 11 - Indian Constitution at Work/Chapter 04.pdf" },
    { "label": "Constitution of India (Legislative Department text) – Articles 76, 148–151, 280, 315–329, 338–338B; Fifth and Sixth Schedules", "path": "03_Polity_Constitution/Constitution of India (English, 402 pages) - Legislative Dept.pdf" },
    { "label": "BPSC 69th CCE Prelims (provisional key with remarks) and 71st CCE Prelims (final key)", "path": "01_Previous_Year_Papers/Prelims/69th CCE 2023 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "The election and Election Commission sections follow NCERT ICW Ch. 3 (pages shown) and the official text of Articles 324–329. Other bodies are described from the official article headings and short NCERT mentions; their tenures, composition and statutory bodies (Lokpal, CIC, NITI Aayog) and BPSC's own history are standard textbook facts, added and marked. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: Articles 76, 148, 316, 317 and 324 checked against the official Constitution text. Election stages, the CAG and CEC term rules and the 48-hour campaign silence are standard facts, marked 'added'.",
  "intro": {
    "about": "Beyond the three organs of government, the Constitution creates independent bodies to keep democracy fair and accountable: the Election Commission, the Comptroller and Auditor-General, the Public Service Commissions (including the Bihar Public Service Commission that conducts this exam), the Finance Commission and national commissions for SCs, STs and Backward Classes. Laws have added statutory bodies such as the NHRC, Lokpal and Information Commissions.",
    "why": "BPSC asks about election systems (FPTP, PR, STV), the Election Commission (Article 324), reserved constituencies and delimitation, the CAG, UPSC/State PSCs, the Finance Commission (71st, official key), Scheduled Tribes and the Fifth Schedule (69th, official keys). Mains asks about electoral reforms and the independence of constitutional bodies.",
    "outcomes": [
      "Compare FPTP and proportional representation and explain India's choices",
      "Explain reserved constituencies, delimitation and universal adult franchise",
      "Describe the composition, independence and functions of the Election Commission",
      "Describe the CAG, Public Service Commissions, Finance Commission and national commissions",
      "Know key statutory bodies and the Fifth and Sixth Schedules"
    ]
  },
  "topics": [
    {
      "id": "systems",
      "title": "1. Election systems: FPTP and PR",
      "source": "NCERT ICW Ch. 3, pp. 56–63",
      "blocks": [
        { "t": "table", "head": ["", "First Past the Post (FPTP)", "Proportional Representation (PR)"], "rows": [
          ["Constituencies", "Small, single-member", "Large, multi-member; even the whole country (Israel, Netherlands)"],
          ["Voter votes for", "A candidate", "A party"],
          ["Winner", "Highest votes – need not be a majority (plurality)", "Seats in proportion to votes"],
          ["Seats vs votes", "A party may win more seats than its vote share", "Seats match vote share"],
          ["Examples", "UK, India (Lok Sabha, Assemblies)", "Israel, Netherlands"]
        ], "caption": "NCERT ICW p. 59" },
        { "t": "flow", "title": "How FPTP picks a winner in one constituency", "nodes": [
          { "id": "a", "text": "Voters each cast one vote for one candidate", "kind": "start" },
          { "id": "b", "text": "Votes counted for every candidate" },
          { "id": "c", "text": "Candidate with the most votes wins, even without a majority", "kind": "end" },
          { "id": "n", "text": "Example: 38% can win if the rest is split among others", "kind": "note" }
        ], "edges": [
          ["a", "b"],
          ["b", "c"],
          ["c", "n"]
        ], "caption": "Based on NCERT ICW Ch. 3, pp. 56–60." },
        { "t": "list", "items": [
          "India uses a variant of PR – the Single Transferable Vote (STV) – for indirect elections: President, Vice-President, Rajya Sabha and Vidhan Parishads (pp. 58–60).",
          "In Rajya Sabha elections MLAs rank candidates; the quota is [total votes ÷ (seats + 1)] + 1 – e.g. 200 MLAs electing 4 members need 41 votes; surplus/eliminated votes transfer by preference (p. 60).",
          "Why FPTP? It is simple, gives each area a known representative, encourages voters of different groups to come together and gives stable governments (pp. 60–62)."
        ] },
        { "t": "hinglish", "text": "FPTP = sabse zyada vote wala jeete (bahumat zaroori nahi); Rajya Sabha/Rashtrapati = STV (anupatik pratinidhitva)." }
      ]
    },
    {
      "id": "representation",
      "title": "2. Reserved constituencies, delimitation and the right to vote",
      "source": "NCERT ICW Ch. 3, pp. 63–67; Constitution of India, Article 326",
      "blocks": [
        { "t": "list", "items": [
          "Separate electorates (only community voters elect) were rejected; instead reserved constituencies – all voters vote, but candidates must belong to the reserved group (pp. 63–64).",
          "Seats for SC and ST in the Lok Sabha and Assemblies, originally for 10 years, now extended to 2030; 84 SC and 47 ST seats of 543 (as on 26 January 2019) (p. 64).",
          "The Delimitation Commission, appointed by the President and working with the Election Commission, draws boundaries; ST seats go to constituencies with the highest ST share; SC seats are spread across regions; reserved seats can rotate (p. 65).",
          "Women's reservation in the Lok Sabha and Assemblies is provided by the Nari Shakti Vandan Adhiniyam (2023) (p. 65).",
          "Universal adult franchise; voting age reduced from 21 to 18 by an amendment in 1989 (p. 66). Article 326 (official text): every citizen not less than eighteen years of age is entitled to be registered as a voter.",
          "Right to contest: minimum age 25 for Lok Sabha/Assembly; a person imprisoned for two years or more is disqualified; no restriction of income, education, class or gender (p. 67)."
        ] },
        { "t": "callout", "kind": "source", "title": "Added from standard textbooks", "text": "The voting age was lowered by the 61st Amendment Act, 1988 (in force from March 1989) – hence NCERT's '1989'. The Women's Reservation Act is the 106th Amendment (2023); it will apply after the next census and delimitation. Separate electorates were first introduced by the Morley–Minto reforms (1909)." },
        { "t": "callout", "kind": "fact", "title": "Voices from the Constituent Assembly", "text": "Tajamul Husain called separate electorates 'a curse to India'; Jaipal Singh, speaking for Adivasis, asked for reserved seats, not separate electorates, noting there were only 24 Adivasi MLAs out of 1,585 under the 1935 Act (NCERT pp. 63–64)." },
        { "t": "hinglish", "text": "Aarakshit kshetra: sab vote dete hain, ummeedvaar SC/ST hi; Delimitation Commission seemayein tay karta hai; voting umr 21 → 18 (61va sanshodhan)." }
      ]
    },
    {
      "id": "ec",
      "title": "3. The Election Commission of India",
      "source": "NCERT ICW Ch. 3, pp. 67–71; Constitution of India, Article 324",
      "blocks": [
        { "t": "callout", "kind": "fact", "title": "Article 324(1)", "text": "'The superintendence, direction and control of the preparation of the electoral rolls for, and the conduct of, all elections to Parliament and to the Legislature of every State and of elections to the offices of President and Vice-President… shall be vested in a Commission (referred to in this Constitution as the Election Commission)' (NCERT p. 68)." },
        { "t": "flow", "title": "From announcement to result: how the Election Commission runs an election", "nodes": [
          { "id": "a", "text": "Electoral rolls prepared and revised", "kind": "start" },
          { "id": "b", "text": "Election schedule announced; Model Code of Conduct applies (added)" },
          { "id": "c", "text": "Notification, nominations, scrutiny, withdrawal (added)" },
          { "id": "d", "text": "Campaign ends 48 hours before polling (added)" },
          { "id": "e", "text": "Polling with EVMs and VVPAT (added)" },
          { "id": "f", "text": "Counting and declaration of results", "kind": "end" }
        ], "edges": [
          ["a", "b"],
          ["b", "c"],
          ["c", "d"],
          ["d", "e"],
          ["e", "f"]
        ], "caption": "Article 324 vests rolls and conduct of elections in the Commission (official text); stage names are standard textbook terms (added)." },
        { "t": "list", "items": [
          "A Chief Electoral Officer in every state assists it; it does not conduct local body elections – State Election Commissions do (p. 68).",
          "Single-member till 1989; briefly multi-member in 1989; multi-member again since 1993 – the Supreme Court settled the dispute over powers (pp. 68–69).",
          "The CEC presides but has no more powers than the other two Commissioners; decisions are collective (p. 69).",
          "Appointed by the President on the advice of the Council of Ministers; many suggest consulting the Leader of Opposition and the CJI (p. 69).",
          "Term: six years or till 65, whichever is earlier. The CEC can be removed only like a Supreme Court judge – on a special-majority recommendation of both Houses; other Commissioners can be removed by the President (pp. 69–70).",
          "Functions: prepares electoral rolls; fixes the election schedule; can postpone or cancel elections and order re-polls or recounts; enforces the model code of conduct; recognises parties and allots symbols; controls officials on election duty (p. 70).",
          "Difficult moments: postponing the 1991 election after Rajiv Gandhi's assassination; postponing the 2002 Gujarat Assembly election (upheld by the Supreme Court) (p. 71)."
        ] },
        { "t": "list", "items": [
          "Reform proposals (pp. 72–73): shift to some form of PR; one-third seats for women; control money power and state funding of elections; bar candidates with criminal cases; ban caste and religious appeals; regulate political parties."
        ] },
        { "t": "callout", "kind": "source", "title": "Added from standard textbooks", "text": "The Chief Election Commissioner and Other Election Commissioners Act, 2023 provides for appointment on the recommendation of a selection committee of the Prime Minister, the Leader of Opposition (or largest opposition party leader) in the Lok Sabha and a Union Cabinet Minister. Electoral disputes go to courts only through election petitions (Article 329)." },
        { "t": "hinglish", "text": "Chunav Aayog – Art 324; CEC + 2 EC (1993 se); 6 saal/65 umr; CEC ko hatana SC nyayadhish ki tarah." }
      ]
    },
    {
      "id": "others",
      "title": "4. Other constitutional bodies",
      "source": "Constitution of India (official headings); NCERT ICW Ch. 4 p. 95, Ch. 5 p. 117",
      "blocks": [
        { "t": "table", "head": ["Body", "Article(s)", "Key facts"], "rows": [
          ["Comptroller and Auditor-General (CAG)", "148–151", "Audits the accounts of the Union and states; reports go to Parliament/Legislatures (Art. 151) and are examined by the Public Accounts Committee (NCERT p. 117). Added: appointed by the President; 6 years or 65; removed like a Supreme Court judge"],
          ["Union and State Public Service Commissions", "315–323", "Recruit civil servants on merit; members have fixed terms; removal or suspension needs an enquiry by a Supreme Court judge (NCERT p. 95; Art. 317). Added: UPSC/State PSC members serve 6 years or till 65 (UPSC) / 62 (State PSC); State PSC members are appointed by the Governor but removed only by the President"],
          ["Finance Commission", "280–281", "Recommends sharing of central taxes between the Centre and states; appointed by the President every five years (added)"],
          ["National Commission for Scheduled Castes", "338", "Investigates safeguards for SCs"],
          ["National Commission for Scheduled Tribes", "338A", "Separate body since the 89th Amendment (2003, added)"],
          ["National Commission for Backward Classes", "338B", "Constitutional status by the 102nd Amendment (2018, added)"],
          ["Attorney-General for India", "76", "Highest law officer; appointed by the President; qualified to be a Supreme Court judge (added); state equivalent – Advocate-General (Art. 165)"],
          ["Special Officer for Linguistic Minorities", "350B", "Investigates safeguards for linguistic minorities"]
        ] },
        { "t": "table", "head": ["Office", "Appointed by", "Term", "Removed like"], "rows": [
          ["CAG (Art. 148)", "President", "Six years or 65 years (added)", "A Supreme Court judge; not eligible for any later government office (148(4))"],
          ["UPSC chairman and members (Arts. 316, 317)", "President", "Six years or age 65", "Order of the President after a Supreme Court inquiry on misbehaviour"],
          ["BPSC chairman and members (Arts. 316, 317)", "Governor of Bihar", "Six years or age 62", "Only by the President (not the Governor); the Governor may suspend during inquiry"],
          ["Chief Election Commissioner (Art. 324)", "President", "Six years or 65 years (added)", "A Supreme Court judge (324(5))"],
          ["Attorney-General (Art. 76)", "President", "During the President's pleasure", "No fixed procedure"]
        ], "caption": "Official text of Articles 76, 148, 316, 317 and 324; terms for the CAG and CEC are set by law (added)." },
        { "t": "flow", "title": "Removing a member of BPSC (Article 317)", "nodes": [
          { "id": "a", "text": "Allegation of misbehaviour against a BPSC member", "kind": "start" },
          { "id": "b", "text": "Governor may suspend the member" },
          { "id": "c", "text": "President refers the matter to the Supreme Court" },
          { "id": "d", "text": "Supreme Court holds an inquiry and reports" },
          { "id": "e", "text": "President orders removal if the report says so", "kind": "end" },
          { "id": "n", "text": "President can also remove directly for insolvency, paid outside work or infirmity (317(3))", "kind": "note" }
        ], "edges": [
          ["a", "c"],
          ["a", "b"],
          ["c", "d"],
          ["d", "e"],
          ["c", "n"]
        ], "caption": "Official text of Article 317(1)–(3)." },
        { "t": "callout", "kind": "bihar", "title": "Bihar Public Service Commission (added from standard textbooks)", "text": "BPSC is a State Public Service Commission under Article 315. It was set up on 1 April 1949 (after the Bihar–Orissa PSC arrangement) with its headquarters in Patna; it conducts the Combined Competitive Examination you are preparing for. Its chairman and members are appointed by the Governor of Bihar." },
        { "t": "callout", "kind": "exam", "title": "BPSC 71st CCE (official key)", "text": "Qualifications for members of the Finance Commission are determined by Parliament by law (Article 280(2))." },
        { "t": "hinglish", "text": "Sanvaidhanik nikay: Chunav Aayog (324), CAG (148), UPSC/BPSC (315), Vitt Aayog (280), SC/ST/BC aayog (338, 338A, 338B)." }
      ]
    },
    {
      "id": "statutory",
      "title": "5. Statutory bodies, Scheduled Areas and Tribes",
      "source": "NCERT ICW Ch. 2 p. 42; Constitution of India, Fifth and Sixth Schedules; added from standard textbooks",
      "blocks": [
        { "t": "list", "items": [
          "National Human Rights Commission (1993): former CJI as chair, plus judges and experts; inquires into violations, visits jails; can only recommend (NCERT p. 42).",
          "Lokpal (Lokpal and Lokayuktas Act 2013, functional from 2019): ombudsman for corruption complaints against public servants including the PM (added).",
          "Central and State Information Commissions under the Right to Information Act, 2005 (added).",
          "NITI Aayog (2015) replaced the Planning Commission – an executive body, neither constitutional nor statutory (added).",
          "Central Vigilance Commission (statutory since 2003) and CBI (under the Delhi Special Police Establishment Act, 1946) (added)."
        ] },
        { "t": "callout", "kind": "exam", "title": "BPSC 69th CCE (official keys)", "text": "The Fifth Schedule deals with the administration and protection of Scheduled Tribes (Scheduled Areas). The criteria for declaring a community a Scheduled Tribe – primitive traits, distinctive culture, shyness of contact with the community at large, backwardness and geographical isolation – are all correct (answer: all of the above)." },
        { "t": "callout", "kind": "source", "title": "Added from standard textbooks", "text": "The Sixth Schedule provides Autonomous District Councils for tribal areas of Assam, Meghalaya, Tripura and Mizoram. The President notifies Scheduled Castes (Article 341) and Scheduled Tribes (Article 342); only Parliament can change the lists – as the Supreme Court reaffirmed in July 2024 when it quashed Bihar's 2015 notification including Tanti-Tantwa in the SC list (asked in BPSC 70th; no key in the library)." },
        { "t": "hinglish", "text": "5vi anusuchi = anusuchit kshetra aur janjati; 6vi = Assam, Meghalaya, Tripura, Mizoram ki swayatt parishadein." }
      ]
    },
    {
      "id": "traps",
      "title": "6. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'BPSC members are removed by the Governor' → Appointed by the Governor, but removed only by the President (Art. 317).",
          "'State PSC members retire at 65' → 62; UPSC members at 65 (Art. 316(2)).",
          "'The Election Commission conducts panchayat elections' → State Election Commissions do (Art. 243K).",
          "'Rajya Sabha uses FPTP' → It uses proportional representation by single transferable vote.",
          "'Separate electorates exist for SCs' → Reserved constituencies; all voters vote.",
          "'The CAG can take another government job after retiring' → Not eligible (Art. 148(4))."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "For a BPSC aspirant, BPSC's own constitutional basis is a favourite: Articles 315–323, appointment by the Governor, removal by the President." },
        { "t": "hinglish", "text": "BPSC sadasya: niyukti Rajyapal, hatana Rashtrapati, umr 62, kaarykaal 6 saal." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "FPTP (plurality) vs PR; STV for President, VP, Rajya Sabha, Vidhan Parishad; quota formula",
      "Reserved constituencies (not separate electorates); 84 SC + 47 ST seats; reservation till 2030; Delimitation Commission",
      "Voting age 18 – 61st Amendment (1988/89); Art. 326; Women's Reservation Act 2023",
      "Election Commission: Art. 324; multi-member since 1993; 6 years/65; CEC removed like SC judge",
      "CAG 148–151; PSCs 315–323 (removal 317); Finance Commission 280; NCSC 338, NCST 338A, NCBC 338B; A-G 76",
      "BPSC est. 1949, Patna",
      "NHRC 1993; Lokpal 2013; RTI 2005; NITI Aayog 2015",
      "Fifth Schedule – Scheduled Tribes/Areas; Sixth – NE autonomous councils; Art. 341/342",
      "State Public Service Commission members: appointed by the Governor, six years or age 62, removed only by the President (Arts. 316, 317).",
      "The CAG is not eligible for further office under any government after retirement (Art. 148(4))."
    ],
    "mains": [
      "Should India move from FPTP to proportional representation? Discuss.",
      "How independent is the Election Commission? Suggest reforms in appointment.",
      "Discuss the role of the CAG in ensuring financial accountability."
    ],
    "pyqIds": ["71stcceprelims-q64", "69thcceprelims-q107", "69thcceprelims-q103", "70thcceprelims-q96", "70thcceprelims-q49"],
    "note": "71st q64 and 69th q107, q103 have official keys. The two 70th CCE questions (SC list case from Bihar, district with the highest ST share) have no key in the library, so no answers are marked."
  },
  "summary": {
    "points": [
      "India uses FPTP for direct elections and STV-PR for indirect ones.",
      "Reserved constituencies, not separate electorates, protect SC/ST representation; women's reservation law passed in 2023.",
      "The Election Commission (Art. 324) is independent and multi-member; it controls the whole election process.",
      "CAG audits; PSCs recruit (BPSC in Bihar); the Finance Commission shares revenue; national commissions protect SCs, STs and BCs.",
      "Statutory bodies such as NHRC, Lokpal and Information Commissions strengthen accountability.",
      "BPSC members are appointed by the Governor but can be removed only by the President after a Supreme Court inquiry."
    ],
    "dates": [["1949", "BPSC established (added)"], ["1951–52", "First general election"], ["1989", "Voting age 18; EC briefly multi-member"], ["1993", "EC multi-member; NHRC"], ["2005", "RTI Act (added)"], ["2013", "Lokpal Act (added)"], ["2015", "NITI Aayog (added)"], ["2023", "Women's Reservation Act"]],
    "terms": [["FPTP", "First Past the Post – plurality wins"], ["PR", "Seats in proportion to votes"], ["STV", "Single Transferable Vote – preference ranking"], ["Reserved constituency", "Seat where only SC/ST candidates may contest"], ["Delimitation", "Drawing constituency boundaries"], ["Model code of conduct", "Election Commission's rules for parties and candidates"], ["Model Code of Conduct", "Election Commission's rules for parties and governments during elections (added)"]],
    "memory": ["Bodies by article: '76 AG, 148 CAG, 280 FC, 315 PSC, 324 EC, 338 SC'", "EC: '1 + 2, 6 saal ya 65'", "STV = 'Rashtrapati, Up-Rashtrapati, Rajya Sabha, Vidhan Parishad'", "PSC: 6 saal ya 65 (UPSC) / 62 (BPSC) – jo pehle"]
  },
  "practice": [
    { "id": "polbo-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which article vests the superintendence, direction and control of elections in the Election Commission?", "options": ["Article 280", "Article 315", "Article 324", "Article 338"], "answer": 2, "explain": "Article 324 (official text; NCERT p. 68)." },
    { "id": "polbo-p2", "type": "multi", "label": "Practice (AI-generated)", "q": "Which elections use the Single Transferable Vote? (Select all that apply)", "options": ["President", "Rajya Sabha", "Lok Sabha", "Legislative Councils"], "answer": [0, 1, 3], "explain": "Lok Sabha uses FPTP (NCERT pp. 58–60)." },
    { "id": "polbo-p3", "type": "mcq", "label": "Practice (AI-generated)", "q": "If 200 MLAs elect 4 Rajya Sabha members, the quota needed to win is", "options": ["41", "50", "51", "40"], "answer": 0, "explain": "200 ÷ (4 + 1) + 1 = 41 (NCERT p. 60)." },
    { "id": "polbo-p4", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): The government cannot easily remove the Chief Election Commissioner.\nReason (R): The CEC can be removed only on a special-majority recommendation of both Houses of Parliament.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT ICW pp. 69–70." },
    { "id": "polbo-p5", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The Election Commission of India conducts panchayat elections.", "answer": false, "explain": "State Election Commissions do (NCERT p. 68)." },
    { "id": "polbo-p6", "type": "match", "label": "Practice (AI-generated)", "q": "Match the body with its article:\nA. CAG  B. Finance Commission  C. Public Service Commissions  D. National Commission for STs\n1. 280  2. 315  3. 148  4. 338A", "options": ["A-3, B-1, C-2, D-4", "A-1, B-3, C-2, D-4", "A-3, B-2, C-1, D-4", "A-3, B-1, C-4, D-2"], "answer": 0, "explain": "Official headings of the Constitution." },
    { "id": "polbo-p7", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: India's Constitution provides separate electorates for Scheduled Castes.", "answer": false, "explain": "It provides reserved constituencies in which all voters vote (NCERT pp. 63–64)." },
    { "id": "polbo-p8", "type": "mcq", "label": "Practice (AI-generated)", "q": "The Fifth Schedule of the Constitution deals with", "options": ["Anti-defection", "Scheduled Areas and Scheduled Tribes", "Panchayats", "Languages"], "answer": 1, "explain": "BPSC 69th official key." },
    { "id": "polbo-p9", "type": "short", "label": "Practice (AI-generated)", "q": "Why did India adopt the FPTP system for Lok Sabha elections? (2 lines)", "modelAnswer": "It is simple for voters, links each area to a known representative, encourages different social groups to unite in a constituency and tends to produce stable governments (NCERT pp. 60–62)." },
    { "id": "polbo-p10", "type": "mains", "label": "Practice (AI-generated)", "q": "Examine the role of the Election Commission in ensuring free and fair elections and suggest reforms. (200 words)", "points": ["Art. 324 powers; composition and tenure", "Functions: rolls, schedule, model code, symbols, control of officials", "Examples: 1991 postponement, 2002 Gujarat", "Concerns: appointment process, money power, criminalisation", "Reforms: collegium/committee appointment, state funding, decriminalisation", "Conclusion"] },
    { "id": "polbo-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "Who can remove a member of the Bihar Public Service Commission?", "options": ["Governor of Bihar", "Chief Minister of Bihar", "President of India", "Patna High Court"], "answer": 2, "explain": "Article 317(1) (official text)." },
    { "id": "polbo-p12", "type": "mcq", "label": "Practice (AI-generated)", "q": "Up to what age can a member of a State Public Service Commission hold office?", "options": ["60", "62", "65", "70"], "answer": 1, "explain": "Article 316(2) (official text)." },
    { "id": "polbo-p13", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The CAG is removed in the same manner and on the same grounds as a Supreme Court judge.", "answer": true, "explain": "Article 148(1) (official text)." },
    { "id": "polbo-p14", "type": "multi", "label": "Practice (AI-generated)", "q": "On which grounds can the President remove a PSC member without a Supreme Court inquiry? (Select all that apply)", "options": ["Adjudged insolvent", "Takes paid employment outside the office", "Unfit due to infirmity of mind or body", "Misbehaviour"], "answer": [0, 1, 2], "explain": "Article 317(3); misbehaviour needs a Supreme Court inquiry (official text)." }
  ],
  "flashcards": [
    { "q": "System for Lok Sabha elections?", "a": "First Past the Post (plurality)" },
    { "q": "System for Rajya Sabha elections?", "a": "Proportional representation by STV" },
    { "q": "SC/ST seats in Lok Sabha (2019)?", "a": "84 SC, 47 ST" },
    { "q": "Who appoints the Delimitation Commission?", "a": "The President" },
    { "q": "Voting age lowered to 18 by?", "a": "61st Amendment (1988; in force 1989)" },
    { "q": "Election Commission article?", "a": "Article 324" },
    { "q": "EC multi-member since?", "a": "1993" },
    { "q": "CEC term?", "a": "Six years or till 65" },
    { "q": "CAG article?", "a": "Article 148" },
    { "q": "Removal of PSC members requires?", "a": "Enquiry by a Supreme Court judge (Art. 317)" },
    { "q": "BPSC established?", "a": "1949, Patna (added)" },
    { "q": "Fifth Schedule?", "a": "Scheduled Areas and Scheduled Tribes (BPSC key)" },
    { "q": "Who appoints BPSC members?", "a": "Governor (Art. 316)" },
    { "q": "Who removes BPSC members?", "a": "President (Art. 317)" },
    { "q": "BPSC member age limit?", "a": "62" },
    { "q": "CAG after retirement?", "a": "No further government office (148(4))" },
    { "q": "Campaign ends when?", "a": "48 hours before polling (added)" }
  ]
});
