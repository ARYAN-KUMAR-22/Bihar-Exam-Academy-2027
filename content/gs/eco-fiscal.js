/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/eco-fiscal.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "eco-fiscal",
  "subjectId": "economy",
  "unitId": "eco-u1",
  "title": "Budget, taxes and fiscal policy",
  "status": "complete",
  "estMinutes": 110,
  "sources": [
    { "label": "NCERT Class 12 – Introductory Macroeconomics, Ch. 5 \"Government Budget and the Economy\" (book pp. 66–83)", "path": "02_NCERT_Books/English/Economy/Class 12 - Introductory Macroeconomics/Chapter 05.pdf" },
    { "label": "NIOS Economics (318) Lesson 29 – Government and the Budget", "path": "07_NIOS_Study_Material/318 Economics/English/Lesson 29 - Government and the Budget.pdf" },
    { "label": "PRS – Bihar Budget Analysis 2026-27 (16th Finance Commission annex)", "path": "04_Bihar_Special/Budget/PRS Bihar Budget Analysis 2026-27 (English).pdf" },
    { "label": "Constitution of India (official text) – Arts. 112, 202, 270, 279A, 280", "path": "03_Polity_Constitution/Constitution of India (English, 402 pages) - Legislative Dept.pdf" },
    { "label": "BPSC 69th CCE Prelims (provisional key with remarks)", "path": "01_Previous_Year_Papers/Prelims/69th CCE 2023 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "The budget's constitutional basis, the allocation, redistribution and stabilisation functions, public goods, revenue and capital receipts and expenditure, the deficit measures, the FRBM Act, Ricardian equivalence and the debt debate follow NCERT Class 12 Macro Ch. 5 (pages shown). The 16th Finance Commission figures come from PRS. GST Council details, the end of the plan/non-plan classification and current deficit targets are added and marked. NCERT's Table 5.1 is labelled 2024-25 but its deficit figures match 2023-24 actuals – flagged. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NCERT Introductory Macroeconomics Ch. 5; the deficit example uses illustrative numbers.",
  "intro": {
    "about": "The government budget – its constitutional basis and functions; how receipts (tax, non-tax, borrowing, disinvestment) and expenditure (revenue, capital) are classified; the revenue, fiscal and primary deficits; fiscal discipline (FRBM); taxes, including GST and direct and indirect taxes; fiscal policy as a stabiliser; public debt; and Centre–state fiscal relations through the Finance Commission.",
    "why": "BPSC asks budget concepts every year: non-plan expenditure (69th q123, keyed), Union deficit trends (69th q125, keyed), the tools of fiscal policy, the GST Council chair, Article 112 and the Finance Commission (70th re-exam; no key), and Budget priorities (70th). Bihar's budget is a Mains staple (see bih-economy).",
    "outcomes": [
      "State the constitutional basis and the three functions of the budget",
      "Classify receipts and expenditure as revenue or capital",
      "Calculate the revenue, fiscal and primary deficits and explain what they mean",
      "Explain the FRBM framework and the debate on deficits and debt",
      "Describe GST, the Finance Commission and the tools of fiscal policy"
    ]
  },
  "topics": [
    {
      "id": "functions",
      "title": "1. The budget and its functions",
      "source": "NCERT Macro Ch. 5, pp. 66–68",
      "blocks": [
        { "t": "list", "items": [
          "Article 112 requires an annual statement of estimated receipts and expenditure – the 'Annual Financial Statement' – to be laid before Parliament for each financial year (1 April–31 March). Article 202 is the state equivalent (added) (p. 66).",
          "Allocation function: the government provides public goods (defence, roads, administration), which are non-rival and non-excludable, so markets underprovide them – the 'free-rider' problem. Public provision (financed by the budget) differs from public production (made by the government) (p. 67).",
          "Redistribution function: taxes and transfers shift income towards a distribution society considers fair (p. 67).",
          "Stabilisation function: the government expands or restrains demand to smooth fluctuations in output, employment and prices (p. 68).",
          "A Finance Bill presented with the budget details the tax proposals (p. 68)."
        ] },
        { "t": "tree", "title": "Three functions of the budget", "root": { "text": "Government budget", "note": "Article 112: Annual Financial Statement", "children": [{ "text": "Allocation", "note": "public goods such as defence and roads" }, { "text": "Redistribution", "note": "taxes and transfers for a fairer distribution" }, { "text": "Stabilisation", "note": "smoothing output, jobs and prices" }] }, "caption": "NCERT Class 12 Introductory Macroeconomics, Ch. 5, pp. 66–68." },
        { "t": "callout", "kind": "exam", "title": "BPSC 70th re-exam (no key)", "text": "Asked under which Article the Annual Financial Statement must be laid before Parliament – Article 112 (NCERT p. 66; official Constitution text). There is no key in the library." },
        { "t": "hinglish", "text": "Bajat ke teen kaam: aavantan (saarvajanik vastuein), punarvitaran (amir se garib), sthirikaran (mandi-mehngai par niyantran)." }
      ]
    },
    {
      "id": "receipts",
      "title": "2. Receipts and expenditure",
      "source": "NCERT Macro Ch. 5, pp. 68–69",
      "blocks": [
        { "t": "table", "head": ["Category", "Includes"], "rows": [
          ["Revenue receipts (non-redeemable – create no claim on the government)", "Tax revenue – direct (personal income tax, corporation tax) and indirect (GST, customs, excise); non-tax revenue – interest receipts, dividends and profits of PSUs, fees, grants"],
          ["Capital receipts (create a liability or reduce assets)", "Borrowings (debt-creating); recovery of loans and disinvestment of PSU shares (non-debt-creating)"],
          ["Revenue expenditure (creates no asset)", "Salaries, interest payments, subsidies, pensions, grants to states"],
          ["Capital expenditure (creates assets or cuts liabilities)", "Land, buildings, machinery, roads; loans to states and PSUs; repayment of loans"]
        ], "caption": "NCERT pp. 68–69" },
        { "t": "tree", "title": "How the budget is classified", "root": { "text": "Union budget", "children": [{ "text": "Receipts", "children": [{ "text": "Revenue receipts", "note": "tax (direct, indirect) and non-tax" }, { "text": "Capital receipts", "note": "borrowings; loan recoveries and disinvestment" }] }, { "text": "Expenditure", "children": [{ "text": "Revenue expenditure", "note": "salaries, interest, subsidies, pensions" }, { "text": "Capital expenditure", "note": "assets, loans given, repayment of debt" }] }] }, "caption": "From the table below; NCERT Class 12 Introductory Macroeconomics, Ch. 5, pp. 68–70." },
        { "t": "list", "items": [
          "Progressive income tax (higher rate on higher income) serves redistribution; firms are taxed proportionally (p. 68).",
          "GST (Goods and Services Tax) took effect from 1 July 2017, implemented by the Centre, 28 states and 7 UTs (NCERT p. 68, footnote)."
        ] },
        { "t": "callout", "kind": "warn", "title": "Plan vs non-plan is history", "text": "NCERT still describes plan and non-plan expenditure, noting the criticism that it led to new schemes being started while existing capacity was neglected (p. 69). The classification was abolished from Budget 2017-18; expenditure is now revenue vs capital (added). BPSC 69th q123 (key) still tested it: interest payments were non-plan expenditure, while science and technology and agriculture were plan expenditure (BPSC remark)." },
        { "t": "hinglish", "text": "Rajasv praptiyon se koi dayitva nahin banta; poonji praptiyon mein udhaar aur vinivesh. Byaj, vetan, subsidy = rajasv vyay; sadak, imarat = poonji vyay." }
      ]
    },
    {
      "id": "deficits",
      "title": "3. Deficits",
      "source": "NCERT Macro Ch. 5, pp. 70–79",
      "blocks": [
        { "t": "table", "head": ["Measure", "Formula and meaning"], "rows": [
          ["Revenue deficit", "Revenue expenditure − revenue receipts. The government is dissaving – borrowing to finance consumption, which builds debt and may force cuts in capital or welfare spending"],
          ["Fiscal deficit", "Total expenditure − (revenue receipts + non-debt capital receipts) = total borrowing requirement"],
          ["Primary deficit", "Fiscal deficit − net interest payments – borrowing for current needs other than past interest"]
        ], "caption": "NCERT pp. 71–73" },
        { "t": "list", "items": [
          "NCERT Table 5.1 (from the Economic Survey 2024-25): revenue receipts 9.2% of GDP (tax 7.9%, non-tax 1.4%); revenue expenditure 11.8% (interest 3.6%); revenue deficit 2.6%; capital expenditure 3.2%; fiscal deficit 5.6%; primary deficit 2.0% (p. 71).",
          "The FRBM Act 2003 mandates three statements with the budget: the Medium-term Fiscal Policy Statement (three-year rolling targets), the Fiscal Policy Strategy Statement and the Macroeconomic Framework Statement (p. 70).",
          "Ricardian equivalence (David Ricardo): people save more when deficits rise, so borrowing and taxation have the same effect. 'We owe it to ourselves' – domestic debt keeps purchasing power within the nation, but foreign debt is a burden. Deficits may crowd out private investment (p. 79)."
        ] },
        { "t": "bars", "title": "Union deficits as a share of GDP (NCERT Table 5.1)", "unit": "per cent of GDP", "items": [
          { "label": "Fiscal deficit", "parts": [["Deficit", 5.6]] },
          { "label": "Revenue deficit", "parts": [["Deficit", 2.6]] },
          { "label": "Primary deficit", "parts": [["Deficit", 2.0]] }
        ], "caption": "NCERT Class 12 Introductory Macroeconomics, Ch. 5, p. 71; see the callout below on which year these figures fit." },
        { "t": "callout", "kind": "tip", "title": "Worked example (illustrative numbers)", "text": "Suppose total expenditure is ₹100, revenue receipts ₹70, non-debt capital receipts ₹5, revenue expenditure ₹80 and interest payments ₹10. Fiscal deficit = 100 − (70 + 5) = ₹25. Revenue deficit = 80 − 70 = ₹10. Primary deficit = 25 − 10 = ₹15." },
        { "t": "callout", "kind": "warn", "title": "Which year does Table 5.1 show?", "text": "NCERT labels Table 5.1 '2024-25 (P.A.)', but a 5.6% fiscal deficit and 2.6% revenue deficit match the 2023-24 actuals. The Union Budget 2025-26 put 2024-25 (RE) at a fiscal deficit of about 4.8% and targeted 4.4% for 2025-26; from 2026-27 the anchor shifts to a declining debt-to-GDP path (added – check the latest budget)." },
        { "t": "callout", "kind": "exam", "title": "BPSC 69th q125 (official key)", "text": "Only statement 1 was correct: the Union fiscal deficit reached 9.2% of GDP in the pandemic year FY21. The claims that it moderated to 7.7% in FY22 and that revenue collection fell over two years were false (BPSC remark). Added: FY22 was about 6.7%." },
        { "t": "hinglish", "text": "Rajkoshiya ghata = kul udhaar ki zaroorat; prathamik ghata = rajkoshiya ghata − byaj; rajasv ghata = rozmarra ke kharche ke liye udhaar." }
      ]
    },
    {
      "id": "policy",
      "title": "4. Fiscal policy, GST and the Finance Commission",
      "source": "NCERT Macro Ch. 5, Box 5.1; PRS 2026-27; Constitution; other facts added",
      "blocks": [
        { "t": "list", "items": [
          "Keynes (The General Theory) argued that fiscal policy – changes in government spending and taxes – should stabilise output and employment (NCERT Box 5.1).",
          "Tools of fiscal policy: taxation, public expenditure, public borrowing and debt management. Bank rate, CRR and credit ceilings are monetary tools (NIOS; added). The 70th re-exam asked which is a fiscal tool – taxes; there is no key.",
          "GST Council (Art. 279A, 101st Amendment 2016): the Union Finance Minister chairs it, with the Union MoS Finance and state finance ministers as members. Decisions need three-quarters of the weighted votes – the Centre has one-third, the states two-thirds (added). The 70th re-exam asked who chairs it – no key.",
          "Finance Commission (Art. 280, every five years): recommends the sharing of divisible taxes between the Centre and the states and among states, and grants-in-aid. The 16th FC (Chair: Arvind Panagariya; 2026–31) kept the states' share at 41%, with Bihar's share 9.95% (down from 10.06%) (PRS 2026-27). The 70th re-exam asked its primary function – distribution of revenue between the Centre and the states; no key."
        ] },
        { "t": "callout", "kind": "source", "title": "Union Budget 2024-25 (added)", "text": "The 70th asked which was not among the 'Viksit Bharat' budget priorities. The July 2024 budget listed nine: productivity and resilience in agriculture; employment and skilling; inclusive human resource development and social justice; manufacturing and services; urban development; energy security; infrastructure; innovation, research and development; and next-generation reforms. 'Sustainable development' was not a listed priority. There is no key in the library." },
        { "t": "tree", "title": "Fiscal tools versus monetary tools", "root": { "text": "Policy tools", "children": [{ "text": "Fiscal (government)", "note": "taxation, public expenditure, borrowing, debt management" }, { "text": "Monetary (RBI)", "note": "bank rate, CRR, repo, open market operations, credit ceilings" }] }, "caption": "From the list above." },
        { "t": "hinglish", "text": "Rajkoshiya niti = kar, kharcha, udhaar; GST Parishad ke adhyaksh – Kendriya Vitt Mantri; Vitt Aayog – Kendra-rajya bantwara (16th FC: Bihar 9.95%)." }
      ]
    },
    {
      "id": "traps",
      "title": "5. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'Fiscal deficit = revenue expenditure − revenue receipts' → That is the revenue deficit; fiscal deficit is total borrowing.",
          "'Primary deficit = fiscal deficit − revenue deficit' → Fiscal deficit − interest payments.",
          "'Disinvestment is a revenue receipt' → It is a non-debt capital receipt.",
          "'The Union Finance Minister is not on the GST Council' → The Union Finance Minister chairs it.",
          "'The budget is under Article 110' → The Annual Financial Statement is under Article 112; Article 110 defines Money Bills."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks the deficit definitions, revenue versus capital items, Article 112, the FRBM Act, the GST Council and the Finance Commission's shares." },
        { "t": "hinglish", "text": "FD = kul udhaar; RD = revenue kharcha − revenue aay; PD = FD − byaaj." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Article 112 – Annual Financial Statement (Art. 202 for states); the Finance Bill carries tax proposals",
      "Public goods: non-rival, non-excludable; free-rider problem",
      "Revenue deficit = RE − RR; fiscal deficit = TE − (RR + non-debt capital receipts); primary = FD − interest",
      "FRBM Act 2003 – three statements; plan/non-plan abolished in 2017-18",
      "GST from 1 July 2017; GST Council chaired by the Union FM (Art. 279A)",
      "Finance Commission Art. 280; 16th FC: states' share 41%, Bihar 9.95%",
      "The FRBM Act 2003 requires three fiscal statements with the budget (NCERT p. 70).",
      "The 16th Finance Commission kept the states' share at 41%; Bihar's share is 9.95% (PRS 2026-27)."
    ],
    "mains": [
      "Distinguish revenue, fiscal and primary deficits. Which is the best indicator of fiscal health, and why?",
      "Evaluate GST's impact on cooperative federalism and on states like Bihar.",
      "Should fiscal policy aim at growth or at deficit reduction? Discuss in the Indian context."
    ],
    "pyqIds": ["69thcceprelims-q123", "69thcceprelims-q125", "70thcceprelimsreexam-q140", "70thcceprelimsreexam-q59", "70thcceprelimsreexam-q75", "70thcceprelimsreexam-q142", "70thcceprelims-q148"],
    "note": "69th q123 and q125 have official keys. The 70th-series questions have no key in the library."
  },
  "summary": {
    "points": [
      "The budget allocates, redistributes and stabilises.",
      "Receipts and spending are revenue or capital; the deficits measure different kinds of borrowing need.",
      "The FRBM Act disciplines deficits; debt matters, especially when foreign or used for consumption.",
      "GST and the Finance Commission shape Centre–state finances; fiscal tools are taxes, spending and borrowing.",
      "A high revenue deficit means borrowing to pay for consumption, which builds debt without creating assets."
    ],
    "dates": [["2003", "FRBM Act"], ["1 July 2017", "GST introduced"], ["2017-18", "Plan/non-plan classification ends; Rail Budget merged (added)"], ["2026–31", "16th Finance Commission award"]],
    "terms": [["Fiscal deficit", "Total borrowing requirement of the government"], ["Primary deficit", "Fiscal deficit minus interest payments"], ["Disinvestment", "Sale of government shares in PSUs"], ["Crowding out", "Government borrowing reducing private investment"], ["Ricardian equivalence", "The idea that deficits and taxes have the same effect"], ["Primary deficit", "Fiscal deficit minus interest payments"], ["Crowding out", "Government borrowing raising interest rates and squeezing private investment"]],
    "memory": ["'RD – rozmarra, FD – full borrowing, PD – minus past interest'", "'112 Union, 202 State, 280 FC, 279A GST'", "FD minus interest is PD"]
  },
  "practice": [
    { "id": "ecofi-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "Fiscal deficit minus interest payments equals:", "options": ["Revenue deficit", "Primary deficit", "Budget deficit", "Effective revenue deficit"], "answer": 1, "explain": "NCERT p. 72." },
    { "id": "ecofi-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which is a non-debt capital receipt?", "options": ["Market borrowing", "Disinvestment proceeds", "Tax revenue", "Dividend from PSUs"], "answer": 1, "explain": "Recovery of loans and disinvestment are non-debt capital receipts (NCERT p. 72)." },
    { "id": "ecofi-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which are revenue expenditure? (Select all that apply)", "options": ["Interest payments", "Salaries of government employees", "Construction of a highway", "Subsidies"], "answer": [0, 1, 3], "explain": "A highway is capital expenditure (NCERT p. 69)." },
    { "id": "ecofi-p4", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. Art. 112  B. Art. 280  C. Art. 279A  D. FRBM\n1. Finance Commission  2. GST Council  3. Annual Financial Statement  4. Act of 2003", "options": ["A-3, B-1, C-2, D-4", "A-1, B-3, C-2, D-4", "A-3, B-2, C-1, D-4", "A-4, B-1, C-2, D-3"], "answer": 0, "explain": "Constitution; NCERT p. 70." },
    { "id": "ecofi-p5", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Public goods are excludable and rival in consumption.", "answer": false, "explain": "They are non-excludable and non-rival (NCERT p. 67)." },
    { "id": "ecofi-p6", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): A high revenue deficit is worrying.\nReason (R): It means the government borrows to finance consumption rather than to create assets.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT p. 71." },
    { "id": "ecofi-p7", "type": "short", "label": "Practice (AI-generated)", "q": "What is Ricardian equivalence? (2 lines)", "modelAnswer": "David Ricardo's idea that people anticipate future taxes to repay government debt and save more, so financing spending by borrowing or by taxes has the same effect on the economy (NCERT p. 79)." },
    { "id": "ecofi-p8", "type": "mains", "label": "Practice (AI-generated)", "q": "Examine the role of the Finance Commission in fiscal federalism, with reference to Bihar. (250 words)", "points": ["Art. 280, five-year awards", "Vertical devolution – 41%", "Horizontal criteria – population, income distance, area, forest, demographic performance", "Bihar's share 10.06% → 9.95%", "Grants – local bodies, disaster", "Bihar's dependence on central transfers (about 74%)"] },
    { "id": "ecofi-p9", "type": "mcq", "label": "Practice (AI-generated)", "q": "If the fiscal deficit is ₹40 crore and interest payments are ₹15 crore, the primary deficit is:", "options": ["₹25 crore", "₹55 crore", "₹15 crore", "₹40 crore"], "answer": 0, "explain": "40 − 15 = 25." },
    { "id": "ecofi-p10", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Recovery of loans is a non-debt-creating capital receipt.", "answer": true, "explain": "NCERT p. 69." },
    { "id": "ecofi-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which of these is a fiscal policy tool?", "options": ["Taxation", "Cash Reserve Ratio", "Repo rate", "Open market operations"], "answer": 0, "explain": "The others are RBI tools." }
  ],
  "flashcards": [
    { "q": "Constitutional basis of the Union budget?", "a": "Article 112" },
    { "q": "Three functions of the budget?", "a": "Allocation, redistribution, stabilisation" },
    { "q": "Fiscal deficit?", "a": "Total expenditure − (revenue receipts + non-debt capital receipts)" },
    { "q": "Primary deficit?", "a": "Fiscal deficit − interest payments" },
    { "q": "FRBM Act year?", "a": "2003" },
    { "q": "GST began?", "a": "1 July 2017" },
    { "q": "GST Council chair?", "a": "Union Finance Minister" },
    { "q": "Finance Commission Article?", "a": "280" },
    { "q": "16th FC states' share?", "a": "41% (Bihar 9.95%)" },
    { "q": "Plan/non-plan classification ended?", "a": "Budget 2017-18" },
    { "q": "Union fiscal deficit in FY21?", "a": "9.2% of GDP (69th key)" },
    { "q": "Fiscal deficit?", "a": "Total expenditure − (revenue receipts + non-debt capital receipts)" },
    { "q": "Revenue deficit?", "a": "Revenue expenditure − revenue receipts" },
    { "q": "Budget Article?", "a": "112 (Union), 202 (state)" },
    { "q": "GST Council Article?", "a": "279A" }
  ]
});
