/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/pol-judiciary.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "pol-judiciary",
  "subjectId": "polity",
  "unitId": "pol-u2",
  "title": "Judiciary",
  "status": "complete",
  "estMinutes": 110,
  "sources": [
    { "label": "NCERT Class 11 – Indian Constitution at Work, Ch. 6 \"Judiciary\" (book pp. 124–149)", "path": "02_NCERT_Books/English/Polity/Class 11 - Indian Constitution at Work/Chapter 06.pdf" },
    { "label": "Constitution of India (Legislative Department text) – Part V, Chapter IV (Articles 124–147)", "path": "03_Polity_Constitution/Constitution of India (English, 402 pages) - Legislative Dept.pdf" },
    { "label": "BPSC 69th CCE Prelims (provisional key with remarks)", "path": "01_Previous_Year_Papers/Prelims/69th CCE 2023 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "Explanations follow NCERT ICW Ch. 6 (pages shown); article headings (124–131, 137, 144) come from the official text. Strength of the Supreme Court, retirement ages, qualifications, the NJAC judgment, Article 143, the Patna High Court and later removal motions are standard textbook facts, added and marked. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: Articles 124, 141, 143, 217, 226, 227 and 233 checked against the official Constitution text, including the 2019 strength footnote and the 2015 NJAC judgment note. The Judges (Inquiry) Act procedure, Article 220 and court names below district level are standard facts, marked 'added'.",
  "intro": {
    "about": "The judiciary upholds the rule of law, settles disputes, protects rights and interprets the Constitution. India has a single integrated judiciary – the Supreme Court at the top, High Courts in the states and district and subordinate courts below. Its independence is protected by the way judges are appointed and removed, their fixed tenure and salaries, and the power to punish contempt. Through judicial review and public interest litigation it has become one of the world's most powerful courts.",
    "why": "BPSC asks about the Supreme Court's jurisdictions, collegium and removal of judges, judicial review and the basic structure (69th: Kesavananda, official key), PILs, writs, and Bihar's own landmark case Hussainara Khatoon vs State of Bihar. Mains GS2 asks about judicial activism and judiciary–legislature relations.",
    "outcomes": [
      "Explain what judicial independence means and how the Constitution protects it",
      "Describe the appointment (collegium) and removal of judges",
      "Describe the structure of the judiciary and the Supreme Court's jurisdictions",
      "Explain judicial activism and PIL, including early Bihar cases",
      "Explain judicial review and the basic structure doctrine",
      "Discuss tensions between the judiciary and Parliament"
    ]
  },
  "topics": [
    {
      "id": "independence",
      "title": "1. Why an independent judiciary?",
      "source": "NCERT ICW Ch. 6, pp. 125–126",
      "blocks": [
        { "t": "p", "text": "The judiciary protects the rule of law – everyone, rich or poor, is subject to the same law – safeguards rights, settles disputes and prevents democracy from turning into dictatorship. Independence means the other organs must not restrain or interfere with its decisions and judges must work without fear or favour; it does not mean absence of accountability (pp. 125–126)." },
        { "t": "table", "head": ["How independence is ensured (NCERT p. 126)"], "rows": [
          ["The legislature is not involved in appointing judges"],
          ["Judges need legal experience/knowledge; political loyalty is not a criterion"],
          ["Fixed tenure till retirement; very difficult removal procedure"],
          ["Salaries and allowances are not subject to the approval of the legislature"],
          ["Power to punish contempt of court"],
          ["Parliament cannot discuss judges' conduct except in removal proceedings (Article 121)"]
        ] },
        { "t": "hinglish", "text": "Nyayik swatantrata = niyukti me vidhayika nahi, kaarykaal surakshit, vetan surakshit, avmanana ki shakti." }
      ]
    },
    {
      "id": "appointment",
      "title": "2. Appointment and removal of judges",
      "source": "NCERT ICW Ch. 6, pp. 127–129",
      "blocks": [
        { "t": "list", "items": [
          "Convention: the senior-most Supreme Court judge becomes Chief Justice of India; broken twice – A.N. Ray (1973) superseded three judges, and M.H. Beg superseded H.R. Khanna (1975) (p. 127).",
          "Other judges of the Supreme Court and High Courts are appointed by the President after 'consulting' the CJI. Between 1982 and 1998 the Supreme Court moved from treating this as purely consultative to the 'collegium': the CJI recommends names in consultation with the four senior-most judges (pp. 127–128).",
          "Removal: only for proven misbehaviour or incapacity; a motion must be approved by special majority in both Houses (p. 128).",
          "The executive plays a crucial role in appointment, the legislature in removal – a balance of power (pp. 128–129).",
          "The only Supreme Court case: Justice V. Ramaswami (1991–93). An inquiry found him guilty, but the motion, though it got two-thirds of those present and voting, failed to get a majority of the total strength because the Congress abstained (p. 129)."
        ] },
        { "t": "table", "head": ["", "Supreme Court judge", "High Court judge"], "rows": [
          ["Appointed by", "President, by warrant (Art. 124(2))", "President, by warrant (Art. 217(1))"],
          ["Retires at", "65 years", "62 years"],
          ["Qualification", "Citizen, and 5 years a High Court judge, or 10 years a High Court advocate, or a distinguished jurist (Art. 124(3))", "Citizen, and 10 years in judicial office or 10 years a High Court advocate (Art. 217(2))"],
          ["Strength", "Chief Justice + 33 other judges (Supreme Court (Number of Judges) Amendment Act, 2019)", "Fixed by the President for each High Court"],
          ["Removal", "Proved misbehaviour or incapacity; address by each House by special majority in the same session (Art. 124(4))", "Same manner as a Supreme Court judge (Art. 217(1)(b))"],
          ["After retirement", "Cannot plead before any court in India (Art. 124(7))", "Can plead only in the Supreme Court and other High Courts (Art. 220, added)"]
        ], "caption": "Official text of Articles 124 and 217 with footnotes; Article 220 detail added from standard textbooks." },
        { "t": "flow", "title": "Removing a Supreme Court or High Court judge", "nodes": [
          { "id": "a", "text": "Motion signed by 100 Lok Sabha or 50 Rajya Sabha members (added)", "kind": "start" },
          { "id": "b", "text": "Speaker or Chairman admits the motion?", "kind": "decision" },
          { "id": "x", "text": "Motion ends", "kind": "end" },
          { "id": "c", "text": "Three-member inquiry committee examines the charges (added)" },
          { "id": "d", "text": "Committee finds proved misbehaviour or incapacity?", "kind": "decision" },
          { "id": "e", "text": "Each House passes the address by special majority in the same session" },
          { "id": "y", "text": "Judge stays in office", "kind": "end" },
          { "id": "f", "text": "President orders removal", "kind": "end" }
        ], "edges": [
          ["a", "b"],
          ["b", "x", "No"],
          ["b", "c", "Yes"],
          ["c", "d"],
          ["d", "y", "No"],
          ["d", "e", "Yes"],
          ["e", "f"]
        ], "caption": "Special majority and grounds from Article 124(4) (official text); the 100/50 signatures and the committee are from the Judges (Inquiry) Act, 1968 (standard textbooks, added). No judge has been removed so far." },
        { "t": "callout", "kind": "source", "title": "Added from standard textbooks", "text": "Judges' cases: First (1981), Second (1993), Third (1998). The 99th Amendment (2014) set up a National Judicial Appointments Commission (Articles 124A–124C, still printed in the official text), but the Supreme Court struck it down in 2015, restoring the collegium. Supreme Court judges retire at 65, High Court judges at 62. The Supreme Court's sanctioned strength is 34 including the CJI (originally 8). Qualifications: a citizen who was a High Court judge for 5 years, an advocate of a High Court for 10 years, or a distinguished jurist." },
        { "t": "hinglish", "text": "Niyukti – collegium (CJI + 4 varishth nyayadhish); hatana – siddh durvyavahar/akshamta, dono sadan me vishesh bahumat." }
      ]
    },
    {
      "id": "structure",
      "title": "3. Structure and jurisdiction of the Supreme Court",
      "source": "NCERT ICW Ch. 6, pp. 130–134; Constitution of India, Articles 124–144",
      "blocks": [
        { "t": "table", "head": ["Court", "Role (NCERT p. 130)"], "rows": [
          ["Supreme Court", "Decisions binding on all courts; transfers High Court judges; can move cases to itself or between High Courts"],
          ["High Court", "Appeals from lower courts; writs for fundamental rights; supervises courts below"],
          ["District Court", "District cases; appeals from lower courts; serious criminal offences"],
          ["Subordinate courts", "Civil and criminal cases"]
        ] },
        { "t": "table", "head": ["Jurisdiction", "Meaning (NCERT pp. 131–133)"], "rows": [
          ["Original (Art. 131)", "Disputes between the Union and states and among states – only the Supreme Court can hear them; it acts as umpire of federal relations"],
          ["Writ (Art. 32)", "Any person whose fundamental right is violated may go directly to the Supreme Court (or a High Court under Art. 226)"],
          ["Appellate (Arts. 132–134)", "Highest court of appeal in civil, criminal and constitutional cases; High Court certifies fitness; death sentences can be appealed"],
          ["Advisory (Art. 143 – added)", "President may refer matters of public importance; the Court need not give advice and the President need not accept it"],
          ["Special leave (Art. 136 – added)", "May grant special leave to appeal against any judgment of any court in India"]
        ] },
        { "t": "tree", "title": "The integrated court system", "root": { "text": "Supreme Court of India", "note": "Arts. 124–147; decisions binding on all courts (Art. 141)", "children": [{ "text": "High Courts", "note": "Arts. 214–231; writs under Art. 226", "children": [{ "text": "Patna High Court for Bihar", "note": "set up 1916 (added)" }, { "text": "Superintends all courts in its territory", "note": "Art. 227" }] }, { "text": "District Courts", "note": "Arts. 233–237", "children": [{ "text": "District Judge: civil cases", "note": "also Sessions Judge for criminal cases (added)" }, { "text": "Appointed by the Governor in consultation with the High Court", "note": "Art. 233" }] }, { "text": "Subordinate courts", "note": "Civil judges, magistrates (added)", "children": [{ "text": "Bihar's Gram Kachaharis settle small village disputes", "note": "Bihar Panchayat Raj Act 2006 (see Bihar Polity)" }] }] }, "caption": "Article numbers from the official text; court names below the district level are standard textbook terms." },
        { "t": "list", "items": [
          "Article 137: the Supreme Court may review its own judgment; it is not bound by its own decisions (NCERT pp. 133–134).",
          "Article 144: all authorities, civil and judicial, shall act in aid of the Supreme Court (p. 133).",
          "Article 129: the Supreme Court is a court of record and itself decides contempt of itself (official heading; p. 134)."
        ] },
        { "t": "callout", "kind": "bihar", "title": "Patna High Court (added from standard textbooks)", "text": "The Patna High Court was established in 1916, four years after Bihar became a separate province. Bihar's subordinate judiciary works under its superintendence." },
        { "t": "hinglish", "text": "SC ke kshetradhikar: Mool (Kendra-Rajya vivad), Rit (Art 32), Apeeliya, Salahkari (Art 143)." }
      ]
    },
    {
      "id": "activism",
      "title": "4. Judicial activism and Public Interest Litigation",
      "source": "NCERT ICW Ch. 6, pp. 134–138",
      "blocks": [
        { "t": "p", "text": "Normally only an aggrieved person can approach a court. Around 1979 the Supreme Court began hearing cases filed by others on behalf of those affected – Public Interest Litigation (PIL) or Social Action Litigation, the chief instrument of judicial activism. Courts even acted on newspaper reports and letters (pp. 135–136)." },
        { "t": "flow", "title": "How a Public Interest Litigation reaches the court", "nodes": [
          { "id": "a", "text": "A group suffers but cannot go to court (poverty, prison, ignorance)", "kind": "start" },
          { "id": "b", "text": "Any public-spirited person, lawyer or newspaper report raises the issue" },
          { "id": "c", "text": "Petition, or even a letter, to the Supreme Court (Art. 32) or a High Court (Art. 226)" },
          { "id": "d", "text": "Court relaxes the rule that only the aggrieved person can sue" },
          { "id": "e", "text": "Orders and directions; court may appoint commissions to check facts", "kind": "end" }
        ], "edges": [
          ["a", "b"],
          ["b", "c"],
          ["c", "d"],
          ["d", "e"]
        ], "caption": "Based on NCERT ICW Ch. 6, pp. 134–136 (Hussainara Khatoon 1979, Sunil Batra 1980)." },
        { "t": "callout", "kind": "bihar", "title": "Bihar's landmark PIL", "text": "In 1979 newspapers reported that many undertrial prisoners in Bihar had spent longer in jail than the maximum sentence for their alleged offences. An advocate filed a petition – Hussainara Khatoon vs State of Bihar – one of the earliest PILs (NCERT p. 136). Added from standard textbooks: it established the right to a speedy trial as part of Article 21 and led to the release of thousands of undertrials." },
        { "t": "list", "items": [
          "Sunil Batra vs Delhi Administration (1980): a Tihar prisoner's scribbled note to Justice Krishna Iyer was converted into a petition (p. 136).",
          "Justice Bhagwati (Bandhua Mukti Morcha, 1984): the problems of the poor need a different, non-adversarial approach (p. 137).",
          "Benefits: democratised access, forced executive accountability, expanded rights (clean air, water, decent living), and made candidates file affidavits on assets and education (pp. 136–137).",
          "Criticisms: overburdened courts and blurred lines between the judiciary and the executive/legislature – e.g. pollution, corruption investigations, electoral reform (pp. 137–138)."
        ] },
        { "t": "hinglish", "text": "PIL = koi bhi janhit me court ja sakta hai; shuruaat 1979 – Hussainara Khatoon banam Bihar Rajya (vicharadheen kaidi)." }
      ]
    },
    {
      "id": "review",
      "title": "5. Judicial review and relations with Parliament",
      "source": "NCERT ICW Ch. 6, pp. 138–143",
      "blocks": [
        { "t": "p", "text": "The Court protects rights in two ways: writs (Article 32; High Courts under Article 226) and declaring laws unconstitutional (Article 13). Judicial review – examining whether a law is consistent with the Constitution – is nowhere named in the Constitution but follows from a written constitution and the power to strike down laws violating rights; it also covers laws that violate the federal distribution of powers, and extends to state laws (pp. 138–139)." },
        { "t": "list", "items": [
          "Areas once beyond review, such as the powers of the President and Governor, were brought under it; the Court directed CBI probes (hawala, petrol pump allotment) (pp. 140–141).",
          "India follows limited separation of powers with checks and balances (p. 141).",
          "1967–73: conflict over property, preventive detention, reservations and Parliament's amending power (pp. 141–142).",
          "Kesavananda Bharati (1973): there is a basic structure that even Parliament cannot violate; property is not part of it; the Court decides what is basic structure (p. 142).",
          "Open questions: can courts intervene in legislative privileges and discipline? legislatures criticising judges and courts instructing legislatures (p. 143)."
        ] },
        { "t": "callout", "kind": "warn", "title": "1978 or 1979?", "text": "NCERT ICW Ch. 6 (p. 142) says the right to property was removed from Fundamental Rights 'in 1979'; Ch. 2 (p. 46) says 'in 1978, the 44th amendment'. Both are right in a way: the 44th Amendment Act was passed in 1978 and that provision came into force in 1979 (added from standard textbooks)." },
        { "t": "callout", "kind": "fact", "title": "A caution from the Constituent Assembly", "text": "Alladi Krishnaswami Ayyar: judicial independence should not become a dogma letting the judiciary act as 'a kind of super-legislature or super-executive' (CAD, 23 November 1949; NCERT p. 142)." },
        { "t": "callout", "kind": "exam", "title": "BPSC 69th CCE (official key)", "text": "The Supreme Court first laid down the doctrine of 'basic structure' in Kesavananda Bharati vs State of Kerala (1973)." },
        { "t": "hinglish", "text": "Nyayik punaravlokan – samvidhan me shabd nahi, par Art 13, 32 se shakti; Kesavananda 1973 – mool dhancha." }
      ]
    },
    {
      "id": "traps",
      "title": "6. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'High Court judges retire at 65' → 62; Supreme Court judges at 65.",
          "'Removal needs two-thirds of total membership' → A majority of total membership AND two-thirds of those present and voting, in each House, in the same session.",
          "'Judicial review is a word used in the Constitution' → The phrase is not in the text; the power flows from Articles 13, 32 and 226 (NCERT).",
          "'Advisory opinions under Article 143 bind the President' → The Supreme Court's advice is not binding (NCERT p. 133).",
          "'First PIL was in Delhi' → Hussainara Khatoon v. State of Bihar (1979) is the early landmark, on Bihar's undertrials.",
          "'NJAC is in force' → The 99th Amendment and NJAC were struck down in 2015; the collegium continues.",
          "'Patna High Court was set up with Bihar in 1912' → Bihar became a province in 1912; the High Court came in 1916."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC likes Bihar-linked cases (Hussainara Khatoon), the jurisdictions of the Supreme Court and retirement ages. Expect statement questions mixing 'misbehaviour or incapacity' with impeachment terms." },
        { "t": "hinglish", "text": "SC 65, HC 62; hatana – dono sadan, vishesh bahumat, ek hi satra; PIL ki shuruaat Bihar ke kaidiyon se." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Independence: tenure, salaries charged, contempt, Art. 121 (no discussion of judges)",
      "CJI supersessions: A.N. Ray 1973, M.H. Beg 1975; collegium (CJI + 4)",
      "Removal: proved misbehaviour/incapacity, special majority; V. Ramaswami (1991–93)",
      "NJAC (99th Amendment 2014) struck down 2015; retirement 65 (SC) / 62 (HC)",
      "Jurisdictions: original 131, writ 32 (HC 226), appellate 132–134, special leave 136, advisory 143; review 137; Art. 144",
      "PIL from 1979: Hussainara Khatoon vs Bihar; Sunil Batra 1980; Bandhua Mukti Morcha 1984",
      "Judicial review; Kesavananda 1973 (basic structure)",
      "Patna High Court 1916",
      "Supreme Court strength: Chief Justice plus 33 judges (2019 Act); judges retire at 65, High Court judges at 62.",
      "Removal of judges: majority of total membership and two-thirds present and voting in each House, same session (Art. 124(4))."
    ],
    "mains": [
      "How does the Constitution secure the independence of the judiciary? Is the collegium system satisfactory?",
      "Evaluate the role of PIL in protecting the rights of the poor, with reference to Bihar.",
      "Judicial activism: a necessity or an overreach? Discuss."
    ],
    "pyqIds": ["69thcceprelims-q108"],
    "note": "69th q108 has an official key. More judiciary questions will be linked as older papers are processed."
  },
  "summary": {
    "points": [
      "Independent judiciary protects the rule of law and rights; independence ≠ unaccountability.",
      "Appointment via collegium (CJI + four senior judges); removal by special majority of both Houses only.",
      "Single integrated judiciary; Supreme Court has original, writ, appellate, advisory and special-leave jurisdiction.",
      "PIL since 1979 (Hussainara Khatoon vs Bihar) – judicial activism with benefits and risks.",
      "Judicial review and the basic structure doctrine (Kesavananda 1973) shape relations with Parliament.",
      "Judges are removed only for proved misbehaviour or incapacity, by a special-majority address of both Houses in one session."
    ],
    "dates": [["1916", "Patna High Court (added)"], ["1973", "A.N. Ray supersession; Kesavananda Bharati"], ["1975", "M.H. Beg supersession"], ["1979", "Hussainara Khatoon – early PIL"], ["1980", "Sunil Batra case"], ["1991–93", "V. Ramaswami removal motion"], ["1998", "Third Judges case (added)"], ["2015", "NJAC struck down (added)"], ["1968", "Judges (Inquiry) Act (added)"], ["2019", "Supreme Court strength raised to 33 + CJI"]],
    "terms": [["Rule of law", "Everyone subject to the same law"], ["Collegium", "CJI and senior judges recommending appointments"], ["Original jurisdiction", "Cases that start in the Supreme Court"], ["Advisory jurisdiction", "Opinion to the President on a reference"], ["PIL", "Litigation on behalf of others in the public interest"], ["Judicial review", "Power to strike down unconstitutional laws"], ["Contempt of court", "Disrespect or disobedience to a court"], ["Collegium", "Body of the CJI and senior judges that recommends appointments (added)"], ["Locus standi", "Right to bring a case; relaxed in PIL"]],
    "memory": ["Jurisdiction 'O-W-A-A': Original, Writ, Appellate, Advisory", "Collegium 'CJI + 4'", "Bihar PIL: 'Hussainara 1979 – speedy trial'", "Ritire umr: Supreme 65, High 62 – 'S se Sixty-five'"]
  },
  "practice": [
    { "id": "poljd-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "A dispute between the State of Bihar and the Union of India will be heard by the Supreme Court under its", "options": ["Appellate jurisdiction", "Original jurisdiction", "Advisory jurisdiction", "Writ jurisdiction"], "answer": 1, "explain": "NCERT ICW p. 132." },
    { "id": "poljd-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which case, concerning undertrial prisoners in Bihar, is one of the earliest PILs?", "options": ["Sunil Batra vs Delhi Administration", "Hussainara Khatoon vs State of Bihar", "Bandhua Mukti Morcha vs Union of India", "Maneka Gandhi vs Union of India"], "answer": 1, "explain": "NCERT ICW p. 136." },
    { "id": "poljd-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which provisions protect the independence of judges? (Select all that apply)", "options": ["Salaries not subject to legislative approval", "Difficult removal procedure", "Parliament cannot discuss judges' conduct except in removal proceedings", "Judges are elected by Parliament"], "answer": [0, 1, 2], "explain": "The legislature is not involved in appointment (NCERT p. 126)." },
    { "id": "poljd-p4", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): Justice V. Ramaswami was not removed in 1993.\nReason (R): The motion did not get the support of a majority of the total strength of the House.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT ICW p. 129." },
    { "id": "poljd-p5", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The President is bound to accept the advice given by the Supreme Court under its advisory jurisdiction.", "answer": false, "explain": "Neither is the Court bound to give advice nor the President to accept it (NCERT p. 133)." },
    { "id": "poljd-p6", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. Article 32  B. Article 137  C. Article 144  D. Article 226\n1. Review of own judgments  2. Authorities to act in aid of SC  3. High Court writs  4. Remedies for fundamental rights in SC", "options": ["A-4, B-1, C-2, D-3", "A-1, B-4, C-2, D-3", "A-4, B-2, C-1, D-3", "A-4, B-1, C-3, D-2"], "answer": 0, "explain": "NCERT ICW pp. 133, 138; official text." },
    { "id": "poljd-p7", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The term 'judicial review' appears explicitly in the Constitution.", "answer": false, "explain": "It is nowhere mentioned; it follows from a written constitution and Articles 13 and 32 (NCERT p. 139)." },
    { "id": "poljd-p8", "type": "short", "label": "Practice (AI-generated)", "q": "Give two benefits and two criticisms of judicial activism. (3 lines)", "modelAnswer": "Benefits: wider access to justice for the poor and groups; forced executive accountability and expanded rights (e.g. affidavits by candidates). Criticisms: overburdened courts; blurring of separation of powers as courts take on executive tasks (NCERT pp. 137–138)." },
    { "id": "poljd-p9", "type": "mains", "label": "Practice (AI-generated)", "q": "'The basic structure doctrine has redefined the relationship between Parliament and the judiciary.' Discuss. (200 words)", "points": ["Conflict 1950–73: property, amendments", "Golaknath to Kesavananda", "What the doctrine says; who decides", "Effects: limits on amending power; 44th Amendment", "Continuing tensions: privileges, NJAC", "Conclusion: balance and mutual respect"] },
    { "id": "poljd-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "At what age does a High Court judge retire?", "options": ["60", "62", "65", "70"], "answer": 1, "explain": "Article 217(1) (official text)." },
    { "id": "poljd-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "How many judges other than the Chief Justice can the Supreme Court have at present?", "options": ["25", "30", "33", "34"], "answer": 2, "explain": "Supreme Court (Number of Judges) Amendment Act, 2019, noted in the official text." },
    { "id": "poljd-p12", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: A retired Supreme Court judge may plead before a High Court.", "answer": false, "explain": "Article 124(7): no court or authority within India (official text)." },
    { "id": "poljd-p13", "type": "multi", "label": "Practice (AI-generated)", "q": "Which of these are qualifications for appointment as a Supreme Court judge? (Select all that apply)", "options": ["Five years as a High Court judge", "Ten years as a High Court advocate", "A distinguished jurist in the President's opinion", "Ten years as a district judge"], "answer": [0, 1, 2], "explain": "Article 124(3) (official text)." }
  ],
  "flashcards": [
    { "q": "Who recommends judges under the collegium?", "a": "CJI with the four senior-most judges" },
    { "q": "Grounds for removing a judge?", "a": "Proved misbehaviour or incapacity" },
    { "q": "First judge facing a removal motion?", "a": "Justice V. Ramaswami (1991–93)" },
    { "q": "CJI supersessions?", "a": "A.N. Ray (1973), M.H. Beg (1975)" },
    { "q": "Original jurisdiction article?", "a": "Article 131" },
    { "q": "Advisory jurisdiction article?", "a": "Article 143 (added)" },
    { "q": "SC review of own judgments?", "a": "Article 137" },
    { "q": "Early PIL from Bihar?", "a": "Hussainara Khatoon vs State of Bihar (1979)" },
    { "q": "Basic structure case?", "a": "Kesavananda Bharati, 1973 (BPSC key)" },
    { "q": "NJAC struck down?", "a": "2015 (added)" },
    { "q": "Patna High Court established?", "a": "1916 (added)" },
    { "q": "Retirement age – SC / HC judges?", "a": "65 / 62 (added)" },
    { "q": "SC judge retirement?", "a": "65 (Art. 124(2))" },
    { "q": "HC judge retirement?", "a": "62 (Art. 217(1))" },
    { "q": "SC strength now?", "a": "CJI + 33" },
    { "q": "Ground for removing a judge?", "a": "Proved misbehaviour or incapacity" },
    { "q": "Signatures to start removal?", "a": "100 LS or 50 RS members (added)" },
    { "q": "Bihar's first big PIL?", "a": "Hussainara Khatoon, 1979" }
  ]
});
