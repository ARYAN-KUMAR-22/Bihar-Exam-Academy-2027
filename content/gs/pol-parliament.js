/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/pol-parliament.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "pol-parliament",
  "subjectId": "polity",
  "unitId": "pol-u2",
  "title": "Parliament",
  "status": "complete",
  "estMinutes": 130,
  "sources": [
    { "label": "NCERT Class 11 – Indian Constitution at Work, Ch. 5 \"Legislature\" (book pp. 100–123)", "path": "02_NCERT_Books/English/Polity/Class 11 - Indian Constitution at Work/Chapter 05.pdf" },
    { "label": "Constitution of India (Legislative Department text) – Part V, Chapter II (Articles 79–122)", "path": "03_Polity_Constitution/Constitution of India (English, 402 pages) - Legislative Dept.pdf" },
    { "label": "BPSC 69th CCE Prelims (provisional key with remarks) and 71st CCE Prelims (final key)", "path": "01_Previous_Year_Papers/Prelims/71st CCE 2025 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "Explanations follow NCERT ICW Ch. 5 (pages shown); article numbers, headings and the quoted provisions (Articles 80, 83, 84, 120) come from the official text of the Constitution. Details not in these (maximum Lok Sabha strength, Bihar's seats, joint sittings held, financial committees, the 104th Amendment, quorum, motions) are standard textbook facts, added and marked. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion (diagrams, tables and topic 7): article numbers and wording were checked against the official Constitution text (Articles 59, 66, 67, 75, 79–81, 84–85, 89–95, 100–103, 107–118, 169, 197–198, 249, 312, 368, Fourth and Tenth Schedules). Reading stages, budget stages, cut motions, motion rules, committee sizes, the 24th Amendment, Kihoto Hollohan and the Bihar office-holders are standard textbook facts, marked 'added'.",
  "intro": {
    "about": "Parliament – the President, the Rajya Sabha (Council of States) and the Lok Sabha (House of the People) – makes laws, controls the purse, holds the government accountable, amends the Constitution and elects the President and Vice-President. The Lok Sabha is directly elected and the government is responsible to it; the Rajya Sabha represents the states and is a permanent House.",
    "why": "Every BPSC paper has Parliament questions: composition and terms, money bills, joint sittings, the budget, anti-defection, language in Parliament. 69th asked under which article a member may speak in the mother tongue (Article 120, official key); 71st asked about summoning, prorogation and dissolution (official key). 70th papers asked about office of profit, the budget article, the Tenth Schedule and Anglo-Indian seats.",
    "outcomes": [
      "Explain why India has a bicameral Parliament",
      "Describe the composition, election and term of the Rajya Sabha and Lok Sabha",
      "List the functions of Parliament and compare the powers of the two Houses",
      "Trace how a bill becomes a law, including money bills and joint sittings",
      "Explain the tools of parliamentary control over the executive and the role of committees",
      "Explain privileges, the presiding officers and the anti-defection law",
      "Read the flowcharts for ordinary bills, money bills, the budget, no-confidence motions and defection"
    ]
  },
  "topics": [
    {
      "id": "why-two",
      "title": "1. Why a Parliament, and why two Houses?",
      "source": "NCERT ICW Ch. 5, pp. 101–104",
      "blocks": [
        { "t": "p", "text": "The legislature is the centre of the democratic process and the most representative organ of government; above all it can choose and dismiss the government. Even though the Cabinet sets the agenda, a strong leader must still face Parliament and keep its majority (NCERT p. 101)." },
        { "t": "list", "items": [
          "A bicameral legislature has two Houses: the Rajya Sabha (Council of States) and the Lok Sabha (House of the People) (p. 102).",
          "Large, diverse countries prefer two Houses to represent all regions and sections, and to get every decision considered twice – a double check (p. 104).",
          "States may have one or two Houses; six states have a bicameral legislature – Andhra Pradesh, Bihar, Karnataka, Maharashtra, Telangana and Uttar Pradesh (pp. 102–103)."
        ] },
        { "t": "tree", "title": "Parliament = President + two Houses (Article 79)", "root": { "text": "Parliament of India", "note": "Article 79", "children": [{ "text": "President", "note": "Part of Parliament, but not a member of either House (Art. 59)", "children": [{ "text": "Summons and prorogues the Houses, dissolves the Lok Sabha", "note": "Art. 85" }, { "text": "Addresses the Houses", "note": "Arts. 86, 87" }, { "text": "Assents to bills", "note": "Art. 111" }] }, { "text": "Rajya Sabha (Council of States)", "note": "Upper House, permanent", "children": [{ "text": "Up to 250 members", "note": "238 elected + 12 nominated (Art. 80)" }, { "text": "Elected by state MLAs", "note": "proportional representation by single transferable vote (Art. 80(4))" }, { "text": "Chairman", "note": "the Vice-President, ex officio (Art. 89)" }] }, { "text": "Lok Sabha (House of the People)", "note": "Lower House, directly elected", "children": [{ "text": "Up to 550 members", "note": "530 from states + 20 from UTs (Art. 81)" }, { "text": "543 seats at present", "note": "on the 1971 census (NCERT p. 106)" }, { "text": "Speaker presides", "note": "Art. 93" }] }] }, "caption": "Official text of Articles 59, 79–81, 85–87, 89, 93 and 111; present strength from NCERT ICW p. 106." },
        { "t": "callout", "kind": "bihar", "title": "Bihar's own two Houses", "text": "Bihar is one of the six states with a Legislative Council: Vidhan Sabha 243 members, Vidhan Parishad 75 members (see the Bihar Polity lesson). Under Article 169, Parliament creates or abolishes a state's Council by law, but only after the Assembly passes a resolution by a majority of its total membership and two-thirds of members present and voting; such a law is not treated as an amendment under Article 368. Like the Rajya Sabha, Bihar's Council can only delay: 14 days for a money bill (Art. 198); for other bills, up to three months, and then one month after the Assembly passes the bill again (Art. 197)." },
        { "t": "callout", "kind": "fact", "title": "Purnima Banerji in the Constituent Assembly", "text": "An Upper House could be 'a revising body' whose 'views may count but not its votes', and where those who could not enter 'the rough and tumble of active politics' could advise the Lower House (CAD, 30 July 1949; NCERT p. 104)." },
        { "t": "hinglish", "text": "Sansad = Rashtrapati + Rajya Sabha + Lok Sabha. Bihar me bhi do sadan: Vidhan Sabha aur Vidhan Parishad." }
      ]
    },
    {
      "id": "houses",
      "title": "2. Rajya Sabha and Lok Sabha",
      "source": "NCERT ICW Ch. 5, pp. 104–106; Constitution of India, Articles 80, 83, 84",
      "blocks": [
        { "t": "table", "head": ["", "Rajya Sabha", "Lok Sabha"], "rows": [
          ["Represents", "The states (and UTs)", "The people"],
          ["Election", "Indirect – by elected MLAs", "Direct – by universal adult suffrage in territorial constituencies"],
          ["Strength", "Not more than 238 representatives of states/UTs + 12 nominated by the President (Art. 80)", "543 constituencies at present, unchanged since the 1971 census (NCERT p. 106)"],
          ["Seat allocation", "By population, fixed in the Fourth Schedule (UP 31, Sikkim 1) – not equal as in the US Senate", "Constituencies of roughly equal population"],
          ["Term", "Permanent – not dissolved; about one-third retire every second year; member's term 6 years (Art. 83(1))", "Five years unless dissolved earlier; can be extended by law one year at a time during an Emergency (Art. 83(2))"],
          ["Minimum age (Art. 84)", "30 years", "25 years"],
          ["Nominated members", "12 – from literature, science, art, social service", "None now (see box)"]
        ], "caption": "NCERT ICW pp. 104–106 and official text" },
        { "t": "bars", "title": "How big are the two Houses?", "unit": "seats", "items": [
          { "label": "Lok Sabha – maximum", "parts": [["Elected – states", 530], ["Elected – UTs", 20]], "note": "Article 81" },
          { "label": "Lok Sabha – at present", "parts": [["Elected", 543]], "note": "Fixed on the 1971 census (NCERT p. 106); no nominated seats since January 2020 (added)" },
          { "label": "Rajya Sabha – maximum", "parts": [["Elected", 238], ["Nominated", 12]], "note": "Article 80" },
          { "label": "Rajya Sabha – at present", "parts": [["Elected", 233], ["Nominated", 12]], "note": "245 in all (added from standard textbooks)" }
        ], "caption": "Maximum strength from Articles 80 and 81 (official text). The Rajya Sabha's present 245 is a standard textbook figure." },
        { "t": "table", "head": ["Rule", "What it says", "Article"], "rows": [
          ["Who can be a member", "A citizen who takes an oath before a person authorised by the Election Commission; at least 30 years old for the Rajya Sabha and 25 for the Lok Sabha; any other qualification Parliament sets by law", "84"],
          ["Disqualification", "Holding an office of profit under the Union or a State government (being a minister does not count); unsound mind declared by a court; undischarged insolvent; not a citizen, or owing allegiance to a foreign state; disqualified by a law of Parliament", "102(1)"],
          ["Defection", "Disqualified under the Tenth Schedule", "102(2)"],
          ["Who decides", "The President, acting on the Election Commission's opinion (for 102(1)); the Speaker or Chairman for defection (Tenth Schedule, para 6)", "103"],
          ["Seat falls vacant", "No one can sit in both Houses, or in Parliament and a state legislature, at once; a seat also falls vacant when a resignation is accepted by the Chairman or Speaker", "101(1)–(3)"],
          ["Long absence", "A House may declare a seat vacant if a member stays away from all its meetings for 60 days without permission (prorogations and adjournments of more than four days are not counted)", "101(4)"]
        ], "caption": "Official text of Articles 84 and 101–103" },
        { "t": "table", "head": ["Presiding officer", "How chosen", "Key rules"], "rows": [
          ["Speaker (Lok Sabha)", "Elected by the Lok Sabha from its members (Art. 93)", "Removed by a resolution passed by a majority of all the then members, after 14 days' notice (Art. 94); stays in office after a dissolution until the new House first meets"],
          ["Deputy Speaker", "Elected by the Lok Sabha (Art. 93)", "Acts as Speaker while the office is vacant (Art. 95)"],
          ["Chairman (Rajya Sabha)", "The Vice-President, ex officio (Art. 89(1))", "Not a member of the House – the Vice-President cannot be a member of either House (Art. 66(2)); removal starts only in the Rajya Sabha (Art. 67(b))"],
          ["Deputy Chairman", "Chosen by the Rajya Sabha from its members (Art. 89(2))", "Acts as Chairman when needed (Art. 91)"],
          ["Voting rule for all", "–", "Does not vote at first, but has a casting vote in a tie (Art. 100(1)); the Speaker presides over a joint sitting (Art. 118(4))"]
        ], "caption": "Official text of Articles 66, 67, 89–95, 100 and 118" },
        { "t": "callout", "kind": "bihar", "title": "Bihar in Parliament", "text": "Bihar elects 40 members to the Lok Sabha and 16 to the Rajya Sabha (Fourth Schedule, official text). Added from standard sources: Meira Kumar, elected from Sasaram in Bihar, was the first woman Speaker of the Lok Sabha (2009–2014); Bali Ram Bhagat from Bihar was Speaker in 1976–77; Harivansh Narayan Singh, a Rajya Sabha member from Bihar, was elected Deputy Chairman of the Rajya Sabha in 2018." },
        { "t": "callout", "kind": "source", "title": "Added from standard textbooks", "text": "The maximum strength of the Lok Sabha is 550 (530 from states + 20 from UTs). Two seats for nominated Anglo-Indians were ended by the 104th Amendment (2019, effective January 2020), which extended SC/ST reservation to 2030. Bihar has 40 Lok Sabha and 16 Rajya Sabha seats. The Vice-President is the ex-officio Chairman of the Rajya Sabha; the Speaker presides over the Lok Sabha and any joint sitting." },
        { "t": "callout", "kind": "fact", "title": "Why Rajya Sabha is useful", "text": "Because it is never dissolved, it can be called to conduct urgent business even when the Lok Sabha has been dissolved (NCERT p. 106)." },
        { "t": "hinglish", "text": "Rajya Sabha – sthayi sadan, 6 saal, har 2 saal 1/3 retire, 12 manonit; Lok Sabha – 5 saal, 543 seat, umr 25." }
      ]
    },
    {
      "id": "functions",
      "title": "3. Functions of Parliament and powers of the two Houses",
      "source": "NCERT ICW Ch. 5, pp. 107–110",
      "blocks": [
        { "t": "table", "head": ["Function", "Meaning (NCERT)"], "rows": [
          ["Legislative", "Enacts laws – though bills are drafted by ministries and approved by the Cabinet"],
          ["Control of executive", "Ensures the executive stays responsible to the people"],
          ["Financial", "Approves taxes and spending through the budget"],
          ["Representation", "Voices of different regions and groups"],
          ["Debating", "Highest forum of debate; members speak without fear"],
          ["Constituent", "Amends the Constitution by special majority of both Houses"],
          ["Electoral", "Elects the President and Vice-President"],
          ["Judicial", "Removal of President, Vice-President and judges of the Supreme Court and High Courts"]
        ], "caption": "NCERT ICW pp. 107–109" },
        { "t": "list", "items": [
          "Special power of the Rajya Sabha: its approval is needed for Parliament to make laws on a State List subject in the national interest; it alone can initiate removal of the Vice-President (pp. 109–110).",
          "Only the Lok Sabha: money bills can be introduced only there; the Rajya Sabha cannot reject or amend them; the Council of Ministers is responsible to the Lok Sabha, so only it can remove the government (p. 110).",
          "Co-equal: non-money bills, constitutional amendments, impeachment of the President, removal of the Vice-President (p. 110).",
          "In practice Rajya Sabha members represent their parties more than their states (p. 110)."
        ] },
        { "t": "table", "head": ["Special power of the Rajya Sabha", "Article", "What it needs"], "rows": [
          ["Let Parliament make laws on a State List subject in the national interest", "249", "Resolution supported by two-thirds of members present and voting; in force for up to one year at a time"],
          ["Create new all-India services (including an all-India judicial service)", "312", "Resolution supported by two-thirds of members present and voting"],
          ["Start the removal of the Vice-President", "67(b)", "Resolution passed by a majority of all the then members of the Rajya Sabha, after 14 days' notice, and agreed to by the Lok Sabha"]
        ], "caption": "Official text of Articles 67, 249 and 312" },
        { "t": "hinglish", "text": "Lok Sabha ke paas 'paisa aur sarkar' – money bill aur avishwas prastav; Rajya Sabha ke paas 'rajyon ka sanrakshan'." }
      ]
    },
    {
      "id": "lawmaking",
      "title": "4. How Parliament makes laws",
      "source": "NCERT ICW Ch. 5, pp. 110–114; Constitution of India, Articles 107–112",
      "blocks": [
        { "t": "list", "items": [
          "A bill is a draft of a proposed law: Government Bill (by a minister) or Private Member's Bill; ordinary, money or constitution amendment bills (pp. 112).",
          "The Cabinet approves the policy; the ministry drafts the bill; it is introduced in either House (a money bill only in the Lok Sabha) (p. 113).",
          "Much discussion happens in committees – 'miniature legislatures' – then the bill is voted upon and sent to the other House (p. 113).",
          "Deadlock on a non-money bill is resolved by a joint session; in the few joint sessions held, the decision has always gone in favour of the Lok Sabha (p. 113).",
          "A money bill: the Rajya Sabha may only suggest changes; if it does not act within 14 days the bill is deemed passed; the Lok Sabha may accept or reject its suggestions (p. 113).",
          "The President's assent makes the bill a law (p. 114)."
        ] },
        { "t": "flow", "title": "How an ordinary bill becomes a law", "nodes": [
          { "id": "o1", "kind": "start", "text": "Cabinet approves the policy; the ministry drafts the bill" },
          { "id": "o2", "text": "Introduced in either House (first reading)" },
          { "id": "o3", "text": "Second reading: general discussion; a committee may examine it clause by clause" },
          { "id": "o4", "text": "Third reading: the House votes to pass it" },
          { "id": "o5", "kind": "decision", "text": "Other House: passes it, rejects it, changes it, or sits on it?" },
          { "id": "o6", "text": "Deadlock (rejected, amendments not agreed, or 6 months pass): President may call a joint sitting; the Speaker presides (Art. 108)" },
          { "id": "o7", "kind": "decision", "text": "President's choice (Art. 111)" },
          { "id": "o8", "text": "Houses reconsider; if they pass it again, the President must assent" },
          { "id": "o9", "kind": "note", "text": "Assent withheld: the bill does not become law" },
          { "id": "o10", "kind": "end", "text": "Act of Parliament" }
        ], "edges": [
          ["o1", "o2"],
          ["o2", "o3"],
          ["o3", "o4"],
          ["o4", "o5"],
          ["o5", "o7", "passes"],
          ["o5", "o6", "deadlock"],
          ["o6", "o7", "majority of members present and voting"],
          ["o7", "o8", "returns once"],
          ["o7", "o9", "withholds"],
          ["o7", "o10", "assents"],
          ["o8", "o10"]
        ], "caption": "NCERT ICW pp. 112–114 and Articles 107, 108 and 111 (official text). 'First, second and third reading' are standard textbook names (added)." },
        { "t": "flow", "title": "How a money bill is passed", "nodes": [
          { "id": "m1", "kind": "start", "text": "Introduced only in the Lok Sabha, on the President's recommendation (Arts. 109, 117)" },
          { "id": "m2", "text": "Lok Sabha passes it; the Speaker certifies it as a Money Bill (Art. 110(3)–(4))" },
          { "id": "m3", "kind": "decision", "text": "Rajya Sabha: can only make recommendations, within 14 days (Art. 109(2))" },
          { "id": "m4", "kind": "decision", "text": "Lok Sabha accepts or rejects any or all recommendations" },
          { "id": "m5", "text": "Deemed passed by both Houses (Art. 109(3)–(5))" },
          { "id": "m6", "text": "President assents or withholds, but cannot return it (Art. 111)" },
          { "id": "m7", "kind": "end", "text": "Act of Parliament" }
        ], "edges": [
          ["m1", "m2"],
          ["m2", "m3"],
          ["m3", "m4", "returns it"],
          ["m3", "m5", "no reply in 14 days"],
          ["m4", "m5"],
          ["m5", "m6"],
          ["m6", "m7", "assents"]
        ], "caption": "Official text of Articles 109–111 and 117. There is no joint sitting on a money bill (Art. 108(1) proviso)." },
        { "t": "table", "head": ["", "Ordinary bill", "Money bill", "Constitution amendment bill"], "rows": [
          ["Where introduced", "Either House (Art. 107(1))", "Lok Sabha only (Art. 109(1))", "Either House (Art. 368(2))"],
          ["President's recommendation first", "Not needed (but needed for consideration if it involves spending, Art. 117(3))", "Needed (Art. 117(1))", "Not needed"],
          ["Rajya Sabha's power", "Equal: can amend or reject", "Recommendations only, within 14 days", "Equal: must pass it itself"],
          ["Majority", "Majority of members present and voting (Art. 100(1))", "Same as ordinary", "Majority of total membership and two-thirds of those present and voting, in each House"],
          ["If the Houses disagree", "Joint sitting (Art. 108)", "No joint sitting", "No joint sitting: each House must pass it"],
          ["President", "Assent, withhold, or return once (Art. 111)", "Assent or withhold; cannot return", "Must give assent (Art. 368(2))"]
        ], "caption": "Official text of Articles 100, 107–111, 117 and 368. Compulsory assent to amendment bills came with the 24th Amendment, 1971 (added)." },
        { "t": "table", "head": ["Where the bill is when the Lok Sabha is dissolved", "Lapses?", "Article"], "rows": [
          ["Pending in the Lok Sabha", "Yes", "107(5)"],
          ["Passed by the Lok Sabha, pending in the Rajya Sabha", "Yes", "107(5)"],
          ["Pending in the Rajya Sabha and not yet passed by the Lok Sabha", "No", "107(4)"],
          ["The President had already notified a joint sitting", "No: the joint sitting can still be held", "108(5)"],
          ["The Houses were only prorogued, not dissolved", "No bill lapses", "107(3)"]
        ], "caption": "Official text of Articles 107 and 108. A favourite statement-type question." },
        { "t": "table", "head": ["Article", "Official heading"], "rows": [
          ["107", "Provisions as to introduction and passing of Bills"],
          ["108", "Joint sitting of both Houses in certain cases"],
          ["109", "Special procedure in respect of Money Bills (not to be introduced in the Council of States)"],
          ["110", "Definition of 'Money Bills'"],
          ["111", "Assent to Bills"],
          ["112", "Annual financial statement (the budget)"],
          ["114", "Appropriation Bills"],
          ["116", "Votes on account, votes of credit and exceptional grants"]
        ] },
        { "t": "callout", "kind": "source", "title": "Added from standard textbooks", "text": "The Speaker decides whether a bill is a money bill, and the decision is final. Joint sittings have been held three times: Dowry Prohibition Bill (1961), Banking Service Commission (Repeal) Bill (1978) and Prevention of Terrorism Bill (2002). There is no joint sitting for money bills or constitution amendment bills." },
        { "t": "h", "text": "How the budget is passed" },
        { "t": "flow", "title": "From budget speech to spending", "nodes": [
          { "id": "b1", "kind": "start", "text": "Annual financial statement laid before both Houses (Art. 112)" },
          { "id": "b2", "text": "General discussion in both Houses" },
          { "id": "b3", "text": "Departmental standing committees examine each ministry's demands" },
          { "id": "b4", "text": "Lok Sabha votes on demands for grants (Art. 113(2)); charged expenditure is discussed but not voted (Art. 113(1))" },
          { "id": "b5", "text": "Appropriation Bill lets money be drawn from the Consolidated Fund (Art. 114)" },
          { "id": "b6", "text": "Finance Bill gives effect to the tax proposals" },
          { "id": "b7", "kind": "end", "text": "President's assent: the budget is in force" }
        ], "edges": [
          ["b1", "b2"],
          ["b2", "b3"],
          ["b3", "b4"],
          ["b4", "b5"],
          ["b5", "b6"],
          ["b6", "b7"]
        ], "caption": "Articles 112–114 (official text). The names and order of the stages are standard textbook facts (added)." },
        { "t": "callout", "kind": "fact", "title": "Charged expenditure (Art. 112(3), official text)", "text": "Not voted by Parliament: the President's emoluments; salaries of the Chairman, Deputy Chairman, Speaker and Deputy Speaker; debt charges of the Government of India; salaries and pensions of Supreme Court judges; pensions of High Court judges; the CAG's salary and pension; sums needed to satisfy court decrees or awards; and anything else the Constitution or a law declares charged." },
        { "t": "callout", "kind": "source", "title": "Added from standard textbooks: cut motions, guillotine, vote on account", "text": "While demands are voted, members may move cut motions: a policy cut (reduce the demand to Re 1, to disapprove the policy), an economy cut (reduce it by a stated amount) and a token cut (reduce it by Rs 100, to voice a grievance). Demands not discussed by the last allotted day are put to vote together, called the guillotine. A vote on account (Art. 116) lets the Lok Sabha grant money in advance for part of the year until the budget is passed." },
        { "t": "hinglish", "text": "Money bill: sirf Lok Sabha me pesh; Rajya Sabha 14 din me sirf sujhav de sakti hai. Gatirodh par sanyukt baithak (Art 108)." }
      ]
    },
    {
      "id": "control",
      "title": "5. Parliamentary control over the executive and committees",
      "source": "NCERT ICW Ch. 5, pp. 114–119",
      "blocks": [
        { "t": "p", "text": "With a majority behind it, a government could slide into 'Cabinet dictatorship'. Parliament checks it through four devices: deliberation and discussion, approval or refusal of laws, financial control, and the no-confidence motion (NCERT pp. 114–116)." },
        { "t": "list", "items": [
          "Question Hour – held every day during sessions, ministers answer searching questions; perhaps the most effective vigil on the executive (pp. 115–116).",
          "Zero Hour – members raise any important matter, though ministers need not reply; also half-an-hour discussions and adjournment motions (p. 115).",
          "Approval of laws is not automatic when the government lacks a Rajya Sabha majority (Janata 1977, NDA 2000); POTA (2002) was rejected by the Rajya Sabha (p. 116).",
          "Financial control: budget approval, enquiry into misuse on the basis of CAG reports and the Public Accounts Committee (pp. 116–117).",
          "No-confidence motion – the most powerful weapon; after 1989 several governments fell when coalition partners withdrew support (p. 117).",
          "Concern: fewer sittings, less debate, lack of quorum and boycotts weaken control (p. 117)."
        ] },
        { "t": "table", "head": ["Device", "How it works", "Note"], "rows": [
          ["Question Hour", "Usually the first hour of a sitting. Starred questions get oral answers and allow supplementary questions; unstarred questions get written answers; short-notice questions are asked with less than ten days' notice", "Added from standard textbooks"],
          ["Zero Hour", "Starts right after Question Hour; members raise matters without prior notice", "An Indian practice, not in the rules (added)"],
          ["Calling attention motion", "Draws a minister's attention to an urgent public matter; the minister makes a statement", "An Indian innovation, since 1954 (added)"],
          ["Adjournment motion", "Sets aside the normal business to discuss a definite, urgent matter; Lok Sabha only; needs the support of 50 members", "Carries an element of censure (added)"],
          ["No-confidence motion", "Moved in the Lok Sabha with the support of 50 members; no reason has to be given", "If passed, the whole Council of Ministers resigns (Art. 75(3))"],
          ["Censure motion", "Must state its reasons; may target one minister or the whole Council", "If passed, the government need not resign (added)"]
        ] },
        { "t": "flow", "title": "No-confidence motion in the Lok Sabha", "nodes": [
          { "id": "c1", "kind": "start", "text": "A member gives notice of a no-confidence motion" },
          { "id": "c2", "kind": "decision", "text": "Supported by at least 50 members?" },
          { "id": "c3", "text": "Speaker admits it; the Lok Sabha debates it" },
          { "id": "c4", "kind": "note", "text": "Not admitted" },
          { "id": "c5", "kind": "decision", "text": "Vote" },
          { "id": "c6", "kind": "end", "text": "Passed: the whole Council of Ministers must resign" },
          { "id": "c7", "kind": "note", "text": "Defeated: the government continues" }
        ], "edges": [
          ["c1", "c2"],
          ["c2", "c3", "yes"],
          ["c2", "c4", "no"],
          ["c3", "c5"],
          ["c5", "c6", "majority for"],
          ["c5", "c7", "majority against"]
        ], "caption": "Collective responsibility to the Lok Sabha: Article 75(3) (official text). The 50-member rule is from the Lok Sabha's Rules of Procedure (standard textbooks, added)." },
        { "t": "p", "text": "Since 1983 India has had departmentally related standing committees (over twenty) that examine departments, budgets, expenditure and bills; Joint Parliamentary Committees examine particular bills or financial irregularities. Parliament rarely rejects committee suggestions (pp. 118–119)." },
        { "t": "tree", "title": "Parliamentary committees", "root": { "text": "Parliamentary committees", "note": "'Miniature legislatures' (NCERT p. 113)", "children": [{ "text": "Financial committees", "children": [{ "text": "Public Accounts Committee", "note": "22 members (15 Lok Sabha + 7 Rajya Sabha); examines CAG reports; chaired by an opposition member by convention" }, { "text": "Estimates Committee", "note": "30 members, all from the Lok Sabha; the largest committee; suggests economies" }, { "text": "Committee on Public Undertakings", "note": "22 members (15 + 7); examines public sector enterprises" }] }, { "text": "Departmentally related standing committees", "note": "24, each with 31 members (21 Lok Sabha + 10 Rajya Sabha)", "children": [{ "text": "Examine demands for grants" }, { "text": "Examine bills referred to them" }, { "text": "Study annual reports and long-term policy" }] }, { "text": "Ad hoc committees", "note": "Set up for one task, wound up after it", "children": [{ "text": "Select or joint committees on a bill" }, { "text": "Joint Parliamentary Committees (JPCs) to inquire into particular matters" }] }] }, "caption": "Role of committees: NCERT ICW pp. 113, 118–119. Sizes and numbers are standard textbook facts (added)." },
        { "t": "callout", "kind": "warn", "title": "1983 or 1993?", "text": "NCERT ICW (p. 118) says India has had a system of parliamentary standing committees 'since 1983', with over twenty departmentally related committees. Standard textbooks date the departmentally related standing committees to 1993 (17 at first, 24 since 2004). Both dates appear in study material, so read the options carefully." },
        { "t": "hinglish", "text": "Niyantran ke hathiyaar: Prashn kaal, Shoonya kaal, budget, avishwas prastav, samitiyan." }
      ]
    },
    {
      "id": "self-regulation",
      "title": "6. Privileges, presiding officers, anti-defection and procedure",
      "source": "NCERT ICW Ch. 5, pp. 114–115, 119–121; Constitution of India, Articles 85, 105, 120",
      "blocks": [
        { "t": "list", "items": [
          "Parliamentary privilege: no action can be taken against a member for anything said in the legislature; the presiding officer decides breaches of privilege (NCERT pp. 114–115; Article 105).",
          "The presiding officer is the final authority in regulating the business of the House (p. 119).",
          "Anti-defection: the 52nd Amendment (1985), later modified by the 91st Amendment, disqualifies a member who defects – by voluntarily leaving the party or voting or abstaining against party instructions. The presiding officer decides. NCERT notes it has not curbed defections but has strengthened party leaders and presiding officers (pp. 120–121)."
        ] },
        { "t": "callout", "kind": "fact", "title": "Article 120 (official text)", "text": "Business in Parliament shall be transacted in Hindi or in English, but the Chairman of the Council of States or the Speaker may permit a member who cannot adequately express himself in Hindi or English to address the House in his mother-tongue." },
        { "t": "callout", "kind": "exam", "title": "BPSC 69th and 71st CCE (official keys)", "text": "69th: the Speaker can allow a member to speak in the mother tongue under Article 120(1). 71st: summoning means convocation, prorogation ends a session and dissolution terminates a House are true; 'prorogation can be effected by the leader of the House alone' is NOT true (BPSC cites D.D. Basu; prorogation is by the President under Article 85)." },
        { "t": "callout", "kind": "source", "title": "Added from standard textbooks", "text": "The Tenth Schedule contains the anti-defection provisions. The 91st Amendment (2003) removed the exemption for a 'split' of one-third of members (merger now needs two-thirds) and capped the Council of Ministers at 15% of the Lok Sabha (or Assembly) strength. Disqualification for other reasons, such as holding an office of profit, is under Article 102 and decided by the President on the Election Commission's opinion (Article 103). Quorum is one-tenth of the total members (Article 100). The gap between two sessions cannot exceed six months (Article 85)." },
        { "t": "flow", "title": "Anti-defection: when is a member disqualified?", "nodes": [
          { "id": "a1", "kind": "start", "text": "Member of a House" },
          { "id": "a2", "kind": "decision", "text": "What kind of member?" },
          { "id": "a3", "text": "Gives up party membership, or votes/abstains against the party's direction without permission (not condoned within 15 days)" },
          { "id": "a4", "text": "Joins a political party after the election" },
          { "id": "a5", "text": "Joins a political party more than six months after taking the seat" },
          { "id": "a6", "kind": "decision", "text": "Two-thirds of the legislature party agreed to a merger?" },
          { "id": "a7", "kind": "note", "text": "Not disqualified (merger exception, para 4)" },
          { "id": "a8", "text": "Speaker or Chairman decides (para 6)" },
          { "id": "a9", "kind": "end", "text": "Disqualified (Arts. 102(2), 191(2))" }
        ], "edges": [
          ["a1", "a2"],
          ["a2", "a3", "party member"],
          ["a2", "a4", "independent"],
          ["a2", "a5", "nominated"],
          ["a3", "a6"],
          ["a6", "a7", "yes"],
          ["a6", "a8", "no"],
          ["a4", "a8"],
          ["a5", "a8"],
          ["a8", "a9"]
        ], "caption": "Tenth Schedule, paragraphs 2, 4 and 6 (official text). Added: in Kihoto Hollohan (1992) the Supreme Court held the presiding officer's decision open to judicial review and struck down paragraph 7, which barred courts." },
        { "t": "table", "head": ["Term", "What it does", "Done by"], "rows": [
          ["Summoning", "Calls a House to meet; six months must not pass between two sessions", "President (Art. 85(1))"],
          ["Adjournment", "Suspends a sitting for hours, days or weeks", "Presiding officer (added)"],
          ["Adjournment sine die", "Ends a sitting without fixing a date to meet again", "Presiding officer (added)"],
          ["Prorogation", "Ends a session; pending bills do not lapse (Art. 107(3))", "President (Art. 85(2)(a))"],
          ["Dissolution", "Ends the life of the Lok Sabha; some pending bills lapse (Art. 107(5))", "President (Art. 85(2)(b)); the Rajya Sabha is never dissolved"]
        ], "caption": "Article 85 (official text). Asked in the BPSC 71st paper (official key)." },
        { "t": "p", "text": "By convention Parliament meets in three sessions a year (added from standard textbooks). The Constitution itself only requires that six months must not pass between two sessions (Art. 85(1))." },
        { "t": "cards", "items": [
          { "icon": "📒", "title": "Budget session", "text": "February to May" },
          { "icon": "🌧️", "title": "Monsoon session", "text": "July to September" },
          { "icon": "❄️", "title": "Winter session", "text": "November to December" }
        ] },
        { "t": "hinglish", "text": "Dal-badal kanoon: 52va sanshodhan 1985 (Dasvi Anusuchi), 91va 2003; faisla Speaker/Sabhapati ka." }
      ]
    },
    {
      "id": "traps",
      "title": "7. Traps BPSC sets, and quick revision",
      "source": "Constitution of India (official text); BPSC 69th, 70th and 71st Prelims",
      "blocks": [
        { "t": "list", "ordered": true, "items": [
          "Prorogation is done by the President, not by the leader of the House (Art. 85; 71st, official key).",
          "The Rajya Sabha is never dissolved, but each member's term is six years (Art. 83(1)).",
          "There is no joint sitting on a money bill, and none on a constitution amendment bill.",
          "A bill pending only in the Rajya Sabha survives the Lok Sabha's dissolution; one already passed by the Lok Sabha and pending in the Rajya Sabha lapses (Art. 107(4)–(5)).",
          "The Speaker's certificate settles whether a bill is a money bill (Art. 110(3)).",
          "Presiding officers do not vote at first, but have a casting vote in a tie (Art. 100(1)).",
          "Quorum is one-tenth of the total members of the House (Art. 100(3)).",
          "Removing the Speaker needs a majority of all the then members of the Lok Sabha and 14 days' notice (Art. 94).",
          "The Vice-President chairs the Rajya Sabha but is not its member; the Deputy Chairman is a member (Arts. 66(2), 89).",
          "Charged expenditure is discussed but not voted (Art. 113(1)).",
          "A member absent from all meetings for 60 days without permission can lose the seat (Art. 101(4))."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC asks about Parliament", "text": "Recent papers use statement-type questions ('which statements are correct'), article matching and 'which is NOT true'. 69th asked Article 120 (mother tongue); 71st asked summoning, prorogation and dissolution; 70th asked office of profit, Anglo-Indian seats, the Tenth Schedule and the budget article. Answers for the 70th questions are not marked, because no official key is in the library." },
        { "t": "hinglish", "text": "Yaad rakho: joint sitting – na money bill, na samvidhan sanshodhan. Prorogation – Rashtrapati. Lok Sabha bhang – LS me atka ya LS se pass hokar RS me atka bill khatam; sirf RS me atka bill bach jata." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Bicameral states: AP, Bihar, Karnataka, Maharashtra, Telangana, UP",
      "Rajya Sabha: ≤238 + 12 nominated; Fourth Schedule; 6 years; 1/3 retire every 2 years; not dissolved; VP chairman",
      "Lok Sabha: 543 seats (since 1971 census); 5 years; emergency extension 1 year at a time; age 25 (RS 30) – Art. 84",
      "Money bill: Art. 109, 110; Lok Sabha only; 14 days; Speaker certifies",
      "Joint sitting Art. 108 – three held (1961, 1978, 2002)",
      "Budget = Annual Financial Statement Art. 112; Appropriation Art. 114",
      "Question Hour, Zero Hour, no-confidence; standing committees since 1983; PAC",
      "Privileges Art. 105; language Art. 120; anti-defection 52nd (1985), 91st (2003), Tenth Schedule; office of profit Art. 102",
      "Lapse of bills: Art. 107(3)–(5) and 108(5)",
      "Rajya Sabha special powers: Art. 249, 312, 67(b)",
      "Charged expenditure Art. 112(3); not voted Art. 113(1); vote on account Art. 116",
      "Casting vote and quorum (one-tenth): Art. 100; seat vacant after 60 days' absence: Art. 101(4)"
    ],
    "mains": [
      "Discuss the role of the Rajya Sabha in Indian federalism.",
      "How effective is Parliament in controlling the executive? Suggest reforms.",
      "Has the anti-defection law achieved its purpose?"
    ],
    "pyqIds": ["69thcceprelims-q110", "71stcceprelims-q65", "70thcceprelims-q16", "70thcceprelims-q139", "70thcceprelimsreexam-q73", "70thcceprelimsreexam-q75"],
    "note": "69th q110 and 71st q65 have official keys. The four 70th-paper questions (office of profit clause, Anglo-Indian seats, anti-defection schedule, budget article) have no key in the library, so no answers are marked."
  },
  "summary": {
    "points": [
      "Parliament makes laws, controls the executive and finances, represents, debates, amends, elects and removes.",
      "Rajya Sabha: indirectly elected, population-based seats, permanent; Lok Sabha: directly elected, 5 years.",
      "Lok Sabha alone controls money bills and the survival of the government.",
      "Bills pass through introduction, committee, voting, the other House and presidential assent; joint sitting for deadlocks.",
      "Control tools: Question Hour, Zero Hour, budget, no-confidence; committees do detailed work.",
      "Privileges, presiding officers and the anti-defection law regulate members.",
      "Money bills skip joint sittings and cannot be returned by the President; amendment bills need a special majority in each House and compulsory assent.",
      "On dissolution, bills pending in or passed by the Lok Sabha lapse; bills pending only in the Rajya Sabha survive."
    ],
    "dates": [["1971", "Census basis of present Lok Sabha seats"], ["1983", "Departmental standing committees (NCERT; standard textbooks say 1993)"], ["1985", "52nd Amendment – anti-defection"], ["2003", "91st Amendment"], ["2020", "Anglo-Indian nomination ends (added)"], ["1992", "Kihoto Hollohan: defection decisions open to judicial review (added)"]],
    "terms": [["Bicameral", "Legislature with two Houses"], ["Money bill", "Bill only on taxes, borrowing and spending (Art. 110)"], ["Joint sitting", "Meeting of both Houses to end deadlock (Art. 108)"], ["Question Hour", "Time when ministers answer questions"], ["Zero Hour", "Time to raise urgent matters without notice"], ["Prorogation", "End of a session (not of the House)"], ["Dissolution", "End of the Lok Sabha's life"], ["Defection", "Leaving or defying one's party after election"], ["Charged expenditure", "Spending from the Consolidated Fund that is not voted (Art. 112(3))"], ["Cut motion", "Motion to reduce a demand for grants (added)"], ["Guillotine", "Putting all remaining demands to vote together (added)"], ["Vote on account", "Advance grant for part of the year before the budget passes (Art. 116)"]],
    "memory": ["Ages: 'LS 25, RS 30, President 35'", "Money bill '109-110, 14 din'", "Joint sittings '61-78-02'", "Lapse rule: 'LS me atka – gaya; sirf RS me atka – bacha'", "Rajya Sabha's 'two-thirds' powers: 249 (State List) and 312 (all-India services)"]
  },
  "practice": [
    { "id": "polpa-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "How many members does the President nominate to the Rajya Sabha?", "options": ["2", "10", "12", "14"], "answer": 2, "explain": "Article 80(1)(a): twelve members (official text)." },
    { "id": "polpa-p2", "type": "multi", "label": "Practice (AI-generated)", "q": "Which powers belong only to the Lok Sabha? (Select all that apply)", "options": ["Introducing money bills", "Passing a no-confidence motion", "Initiating removal of the Vice-President", "Final say on money bills"], "answer": [0, 1, 3], "explain": "Only the Rajya Sabha can initiate removal of the Vice-President (NCERT pp. 109–110)." },
    { "id": "polpa-p3", "type": "mcq", "label": "Practice (AI-generated)", "q": "Within how many days must the Rajya Sabha return a money bill?", "options": ["7", "14", "30", "90"], "answer": 1, "explain": "NCERT ICW p. 113." },
    { "id": "polpa-p4", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): The Rajya Sabha cannot remove the Council of Ministers.\nReason (R): The Council of Ministers is collectively responsible to the Lok Sabha, which is directly elected.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT ICW p. 110." },
    { "id": "polpa-p5", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The Rajya Sabha is dissolved every six years.", "answer": false, "explain": "It is not subject to dissolution; about one-third retire every second year (Article 83(1))." },
    { "id": "polpa-p6", "type": "match", "label": "Practice (AI-generated)", "q": "Match the article with the subject:\nA. Article 108  B. Article 110  C. Article 112  D. Article 120\n1. Annual financial statement  2. Language in Parliament  3. Joint sitting  4. Definition of money bills", "options": ["A-3, B-4, C-1, D-2", "A-4, B-3, C-1, D-2", "A-3, B-1, C-4, D-2", "A-3, B-4, C-2, D-1"], "answer": 0, "explain": "Official headings of the Constitution." },
    { "id": "polpa-p7", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Bihar is one of the states with a bicameral legislature.", "answer": true, "explain": "NCERT ICW p. 103." },
    { "id": "polpa-p8", "type": "mcq", "label": "Practice (AI-generated)", "q": "The anti-defection law was introduced by which amendment?", "options": ["42nd (1976)", "44th (1978)", "52nd (1985)", "73rd (1992)"], "answer": 2, "explain": "NCERT ICW p. 120." },
    { "id": "polpa-p9", "type": "short", "label": "Practice (AI-generated)", "q": "Why are parliamentary committees called 'miniature legislatures'? (2 lines)", "modelAnswer": "Much detailed examination of bills, budgets and departmental work happens in committees, whose recommendations Parliament usually accepts – they do the House's work on a small scale (NCERT pp. 113, 118–119)." },
    { "id": "polpa-p10", "type": "mains", "label": "Practice (AI-generated)", "q": "'Parliament has declined in the face of a dominant executive.' Examine. (200 words)", "points": ["Cabinet sets agenda; bills drafted by ministries", "Fewer sittings, disruptions, lack of quorum", "Anti-defection strengthens party leaders", "Counter: Question Hour, committees, Rajya Sabha checks, governments falling after 1989", "Reforms: more sittings, committee scrutiny, opposition time", "Conclusion"] },
    { "id": "polpa-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "A bill passed by the Lok Sabha is pending in the Rajya Sabha when the Lok Sabha is dissolved. What happens to it?", "options": ["It survives", "It lapses", "It goes to a joint sitting automatically", "It is deemed passed"], "answer": 1, "explain": "Article 107(5): a bill passed by the Lok Sabha and pending in the Rajya Sabha lapses on dissolution (official text)." },
    { "id": "polpa-p12", "type": "multi", "label": "Practice (AI-generated)", "q": "Which of these are charged on the Consolidated Fund of India? (Select all that apply)", "options": ["Salary and pension of the CAG", "Salaries of Supreme Court judges", "Salaries of Union ministers", "Emoluments of the President"], "answer": [0, 1, 3], "explain": "Article 112(3) lists the CAG, Supreme Court judges and the President; ministers' salaries are not in that list (official text)." },
    { "id": "polpa-p13", "type": "mcq", "label": "Practice (AI-generated)", "q": "Under which article can the Rajya Sabha, by a two-thirds resolution, let Parliament make laws on a State List subject in the national interest?", "options": ["Article 249", "Article 250", "Article 252", "Article 312"], "answer": 0, "explain": "Article 249 (official text). Article 312 is the similar power for all-India services." },
    { "id": "polpa-p14", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The President can return a money bill to Parliament for reconsideration.", "answer": false, "explain": "The proviso to Article 111 allows return only of a bill that is not a Money Bill (official text)." },
    { "id": "polpa-p15", "type": "mcq", "label": "Practice (AI-generated)", "q": "An independent member of the Lok Sabha joins a political party after the election. Under the Tenth Schedule, the member:", "options": ["Is not affected", "Is disqualified", "Is disqualified only if two-thirds of the party disagree", "Must seek re-election within six months"], "answer": 1, "explain": "Tenth Schedule, paragraph 2(2) (official text)." },
    { "id": "polpa-p16", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): A joint sitting cannot be held on a constitution amendment bill.\nReason (R): Article 368 requires the bill to be passed in each House by a special majority.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "Article 368(2) requires passage 'in each House' by a majority of its total membership and two-thirds present and voting, so a joint sitting under Article 108 cannot be used (official text)." },
    { "id": "polpa-p17", "type": "mcq", "label": "Practice (AI-generated)", "q": "Who decides whether a Member of Parliament is disqualified for holding an office of profit?", "options": ["The Speaker", "The Election Commission", "The President, acting on the Election Commission's opinion", "The Supreme Court"], "answer": 2, "explain": "Article 103 (official text). Defection cases go to the Speaker or Chairman under the Tenth Schedule." }
  ],
  "flashcards": [
    { "q": "Rajya Sabha composition?", "a": "≤238 elected + 12 nominated (Art. 80)" },
    { "q": "Lok Sabha seats at present?", "a": "543 (unchanged since 1971 census)" },
    { "q": "Minimum age – Lok Sabha / Rajya Sabha?", "a": "25 / 30 (Art. 84)" },
    { "q": "Which schedule allocates Rajya Sabha seats?", "a": "Fourth Schedule" },
    { "q": "Who presides over a joint sitting?", "a": "Speaker of the Lok Sabha (added)" },
    { "q": "Article on joint sitting?", "a": "Article 108" },
    { "q": "Article defining money bills?", "a": "Article 110" },
    { "q": "Budget article?", "a": "Article 112 – Annual financial statement" },
    { "q": "Speaking in mother tongue?", "a": "Article 120(1) (BPSC key)" },
    { "q": "Who prorogues the Houses?", "a": "The President (Art. 85; BPSC 71st)" },
    { "q": "Anti-defection schedule?", "a": "Tenth Schedule" },
    { "q": "Standing committees since?", "a": "1983 per NCERT; 1993 per standard textbooks (departmentally related)" },
    { "q": "Bill pending only in the Rajya Sabha – lapses when the Lok Sabha is dissolved?", "a": "No (Art. 107(4))" },
    { "q": "Can the President return a money bill?", "a": "No (Art. 111 proviso)" },
    { "q": "Rajya Sabha resolution for laws on State List subjects?", "a": "Art. 249 – two-thirds present and voting, up to one year at a time" },
    { "q": "How is the Speaker removed?", "a": "Majority of all the then members of the Lok Sabha, 14 days' notice (Art. 94)" },
    { "q": "Merger exception under the Tenth Schedule?", "a": "Two-thirds of the legislature party (para 4)" },
    { "q": "Is charged expenditure voted?", "a": "No – discussed but not voted (Art. 113(1))" },
    { "q": "Seat vacant after how many days' absence?", "a": "60 days without permission (Art. 101(4))" },
    { "q": "Bihar's seats in Parliament?", "a": "Lok Sabha 40, Rajya Sabha 16" }
  ]
});
