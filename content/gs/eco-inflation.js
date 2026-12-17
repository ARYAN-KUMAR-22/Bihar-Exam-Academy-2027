/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/eco-inflation.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "eco-inflation",
  "subjectId": "economy",
  "unitId": "eco-u1",
  "title": "Inflation",
  "status": "complete",
  "estMinutes": 85,
  "sources": [
    { "label": "NCERT Class 12 – Introductory Macroeconomics, Ch. 2 (price indices: GDP deflator, CPI, WPI – pp. 29–30) and Ch. 3 (money supply)", "path": "02_NCERT_Books/English/Economy/Class 12 - Introductory Macroeconomics/Chapter 02.pdf" },
    { "label": "NIOS Economics (318) Book 2 – Theory of Income Determination: excess and deficient demand, inflationary and deflationary gaps, fiscal and monetary measures (PDF pp. 275–279)", "path": "07_NIOS_Study_Material/318 Economics/English/Book 2 - Complete (English Medium).pdf" },
    { "label": "NIOS Economics (318) Lesson 28 – Money and Banking (credit control against inflation, pp. 283–284)", "path": "07_NIOS_Study_Material/318 Economics/English/Lesson 28 - Money and Banking.pdf" },
    { "label": "BPSC 69th CCE Prelims (provisional key with remarks)", "path": "01_Previous_Year_Papers/Prelims/69th CCE 2023 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "Price indices follow NCERT Class 12 Macro Ch. 2. Excess and deficient demand, inflationary and deflationary gaps, and the fiscal and monetary measures against them follow NIOS Economics (pages shown). NCERT and NIOS have no dedicated inflation chapter, so the types of inflation, effects, the Phillips curve, India's inflation-targeting framework and the CPI basket details are added from standard textbooks and marked. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow this lesson's NCERT and NIOS material; the inflation-rate example uses illustrative numbers.",
  "intro": {
    "about": "What inflation is and how it is measured (CPI, WPI, GDP deflator); its types by rate and by cause (demand-pull, cost-push, structural); deflation, disinflation and stagflation; who gains and who loses; and how fiscal and monetary policy – including India's inflation-targeting framework – fight it.",
    "why": "BPSC asks conceptual inflation questions (stagflation – 69th q120, keyed), RBI forecasts (70th q117, no key) and index basics, and Mains asks about food inflation and its effect on the poor in Bihar.",
    "outcomes": [
      "Define inflation and compute it from a price index",
      "Distinguish CPI, WPI and the GDP deflator",
      "Classify inflation by rate and cause; define stagflation, deflation and disinflation",
      "Explain the effects of inflation on different groups",
      "Describe fiscal and monetary measures and India's inflation-targeting framework"
    ]
  },
  "topics": [
    {
      "id": "measure",
      "title": "1. Meaning and measurement",
      "source": "NCERT Macro Ch. 2, pp. 29–30; India indices added",
      "blocks": [
        { "t": "list", "items": [
          "Inflation is a sustained rise in the general price level, which reduces the purchasing power of money (NCERT Ch. 3 calls this 'deterioration in the purchasing power of money', p. 37).",
          "Inflation rate = (index this year − index last year) ÷ index last year × 100 (added).",
          "CPI tracks the price of a fixed basket bought by a representative consumer; WPI tracks bulk prices; the GDP deflator covers all domestically produced goods and services (NCERT pp. 29–30)."
        ] },
        { "t": "table", "head": ["Index (India – added)", "Key facts"], "rows": [
          ["CPI (Combined, Rural, Urban)", "Compiled by the NSO (MoSPI); includes services; food and beverages weigh about 46% (2012 base); basis of RBI's target and of DA calculation. Being rebased to a newer year"],
          ["WPI", "Office of the Economic Adviser, DPIIT; base 2011-12; goods only, no services; primary articles, fuel and power, manufactured products"],
          ["CPI-IW, CPI-AL/RL", "Labour Bureau – industrial workers, agricultural and rural labourers; used for wage indexation"],
          ["GDP deflator", "The broadest measure; available only with GDP data (quarterly)"]
        ] },
        { "t": "tree", "title": "Who measures prices in India", "root": { "text": "Price indices", "children": [{ "text": "CPI (Combined, Rural, Urban)", "note": "NSO, MoSPI; includes services; RBI's target" }, { "text": "WPI", "note": "Office of the Economic Adviser, DPIIT; goods only" }, { "text": "CPI-IW, CPI-AL/RL", "note": "Labour Bureau; wage indexation" }, { "text": "GDP deflator", "note": "broadest; comes with GDP data" }] }, "caption": "From the table above." },
        { "t": "callout", "kind": "tip", "title": "Worked example (illustrative numbers)", "text": "If the CPI is 120 last year and 126 this year, inflation = (126 − 120) ÷ 120 × 100 = 5%. If it then rises to 129, inflation falls to about 2.4%: prices are still rising, but more slowly. That fall in the rate is disinflation, not deflation." },
        { "t": "hinglish", "text": "Mehngai = saamanya keemat star ka lagataar badhna; CPI – upbhokta (sevayein bhi), WPI – thok (sirf vastuein)." }
      ]
    },
    {
      "id": "types",
      "title": "2. Types and causes",
      "source": "NIOS Book 2, pp. 275–277; types added from standard textbooks",
      "blocks": [
        { "t": "p", "text": "NIOS explains inflation as excess demand: when aggregate demand exceeds aggregate supply at full employment, the gap (the inflationary gap) pushes prices up without raising output. When demand falls short, a deflationary gap causes falling prices and output (NIOS Book 2, pp. 275–276)." },
        { "t": "table", "head": ["Type (added)", "Meaning"], "rows": [
          ["Demand-pull", "Too much money chasing too few goods – rising incomes, credit, government spending"],
          ["Cost-push", "Rising input costs – oil, wages, imported inputs, supply shocks"],
          ["Structural (India)", "Supply bottlenecks – food supply, storage, transport"],
          ["By rate", "Creeping (under 3%), walking (3–7%), running/galloping (double digits), hyperinflation (over 50% a month)"],
          ["Deflation", "A fall in the general price level"],
          ["Disinflation", "A fall in the rate of inflation – prices still rise, but more slowly"],
          ["Stagflation", "High inflation together with stagnant growth and high unemployment"],
          ["Reflation", "Deliberate policy to raise prices after a deflation"],
          ["Core vs headline", "Headline = all items; core excludes volatile food and fuel"]
        ] },
        { "t": "tree", "title": "Kinds of inflation", "root": { "text": "Inflation", "children": [{ "text": "By cause", "children": [{ "text": "Demand-pull", "note": "too much money chasing too few goods" }, { "text": "Cost-push", "note": "oil, wages, imported inputs" }, { "text": "Structural", "note": "food, storage and transport bottlenecks" }] }, { "text": "By rate", "note": "creeping, walking, galloping, hyperinflation" }, { "text": "Related terms", "note": "deflation, disinflation, stagflation, reflation" }] }, "caption": "From the table above." },
        { "t": "callout", "kind": "exam", "title": "BPSC 69th q120 (official key)", "text": "All four factors could contribute to stagflation in India: high inflationary pressure from government spending; falling industrial production and sluggish growth; lower aggregate demand and consumer spending; and appreciation of the rupee hurting export competitiveness (BPSC remark)." },
        { "t": "hinglish", "text": "Maang-janit (zyada paisa, kam maal) vs laagat-janit (tel, mazdoori); stagflation = mehngai + mandi + berozgari." }
      ]
    },
    {
      "id": "effects",
      "title": "3. Effects of inflation",
      "source": "NIOS Book 2, p. 277; details added",
      "blocks": [
        { "t": "list", "items": [
          "Inflation reduces purchasing power; the poor and the middle class are hit hardest. Deflation hurts producers, whose falling profits cut investment and jobs (NIOS p. 277).",
          "Losers (added): fixed-income earners, pensioners, creditors, savers (when real interest is negative), exporters (if domestic costs rise).",
          "Gainers (added): debtors, owners of real assets, businesses whose prices rise faster than costs, and governments with large nominal debt.",
          "Moderate, stable inflation (as in India's 4% target) is seen as compatible with growth; high or volatile inflation distorts saving and investment (added)."
        ] },
        { "t": "tree", "title": "Who gains and who loses from inflation", "root": { "text": "Inflation", "note": "standard textbooks (added)", "children": [{ "text": "Losers", "note": "fixed-income earners, pensioners, creditors, savers" }, { "text": "Gainers", "note": "debtors, owners of real assets, firms whose prices outrun costs" }] }, "caption": "From the list below." },
        { "t": "callout", "kind": "bihar", "title": "Bihar link", "text": "Food is a large part of poor households' spending, so food inflation (pulses, vegetables, edible oil) hits Bihar's rural poor and agricultural labourers hardest. The PDS and free foodgrains under PMGKAY cushion this (see eco-agri, eco-poverty)." },
        { "t": "hinglish", "text": "Mehngai mein karzdaar ko fayda, udhaar dene wale aur pension wale ko nuksan." }
      ]
    },
    {
      "id": "control",
      "title": "4. Controlling inflation",
      "source": "NIOS Book 2, pp. 277–278; NIOS L28, pp. 283–284; India framework added",
      "blocks": [
        { "t": "table", "head": ["Policy", "Measures against inflation (NIOS)"], "rows": [
          ["Fiscal policy (government)", "Raise taxes, cut public expenditure, reduce public borrowing – lowers aggregate demand"],
          ["Monetary policy (central bank)", "Raise the bank rate, sell securities through open market operations, raise reserve ratios (CRR/SLR), raise margin requirements, credit rationing, moral suasion"],
          ["Supply side (added)", "Buffer stocks and open-market sales of grain, import of pulses and oils, stock limits, export bans, better storage and logistics"]
        ], "caption": "NIOS Book 2, pp. 277–278; Lesson 28, pp. 283–284 – the reverse measures cure deflation" },
        { "t": "callout", "kind": "source", "title": "India's inflation-targeting framework (added)", "text": "Following the Urjit Patel Committee (2014), the 2016 amendment to the RBI Act set flexible inflation targeting: the government fixes a CPI target of 4% with a band of 2–6% for five years (renewed in 2021). The six-member MPC sets the repo rate. If inflation stays outside the band for three consecutive quarters, the RBI must explain the failure to the government in writing. BPSC 70th asked the RBI's FY2025 headline-inflation projection – there is no key in the library; check the RBI's Monetary Policy Report for current projections." },
        { "t": "hinglish", "text": "Mehngai rokne ke liye: kar badhao, kharcha ghatao (rajkoshiya); repo-CRR badhao, bond becho (maudrik); bhandaran aur aayaat (aapoorti)." },
        { "t": "flow", "title": "India's inflation-targeting framework", "nodes": [
          { "id": "n0", "text": "2014: Urjit Patel Committee recommends it", "kind": "start" },
          { "id": "n1", "text": "2016: RBI Act amended" },
          { "id": "n2", "text": "Government sets CPI target 4% with a 2–6% band for five years" },
          { "id": "n3", "text": "Six-member MPC sets the repo rate" },
          { "id": "n4", "text": "Outside the band for three quarters: RBI explains in writing", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "From the callout above." }
      ]
    },
    {
      "id": "traps",
      "title": "5. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'WPI includes services' → WPI covers goods only; CPI includes services.",
          "'Disinflation means falling prices' → It means a falling rate of inflation; falling prices are deflation.",
          "'RBI targets WPI inflation' → The target is CPI (Combined), 4% ± 2%.",
          "'Inflation helps creditors' → It helps debtors and hurts creditors.",
          "'Raising taxes is a monetary tool' → It is a fiscal tool; monetary tools are with the RBI."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks types of inflation, CPI versus WPI, who compiles each index, the inflation target and the MPC, and stagflation." },
        { "t": "hinglish", "text": "Demand-pull = zyada paisa; cost-push = mehenga input. Disinflation ≠ deflation. Target CPI 4 ± 2." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Inflation = sustained rise in the general price level; it erodes purchasing power",
      "CPI includes services (NSO); WPI is goods only (DPIIT); the GDP deflator is the broadest",
      "Demand-pull vs cost-push; stagflation = inflation + stagnation",
      "Disinflation = slower inflation; deflation = falling prices",
      "Anti-inflation: higher taxes, lower spending; higher repo/CRR/bank rate, OMO sales",
      "Target: CPI 4% ± 2% (RBI Act 2016; MPC of 6)",
      "India's flexible inflation target is CPI 4% within a 2–6% band (2016 RBI Act amendment).",
      "WPI is compiled by the Office of the Economic Adviser, DPIIT, base 2011-12."
    ],
    "mains": [
      "Distinguish demand-pull and cost-push inflation with Indian examples, and suggest remedies for each.",
      "Evaluate India's inflation-targeting framework since 2016.",
      "How does food inflation affect the poor in Bihar? Suggest policy responses."
    ],
    "pyqIds": ["69thcceprelims-q120", "70thcceprelims-q117"],
    "note": "69th q120 has an official key; 70th q117 has no key in the library."
  },
  "summary": {
    "points": [
      "Inflation is measured by CPI, WPI and the GDP deflator, each covering a different basket.",
      "Excess demand and cost shocks cause inflation; stagflation combines it with stagnation.",
      "Inflation redistributes income – from creditors and fixed-income earners to debtors and asset owners.",
      "Fiscal, monetary and supply-side tools fight it; India targets 4% CPI inflation.",
      "Food makes up a large share of poor households' spending, so food inflation hurts Bihar's rural poor most; the PDS and free grain cushion it."
    ],
    "dates": [["2014", "Urjit Patel Committee on monetary policy (added)"], ["2016", "Flexible inflation targeting; MPC (added)"], ["2021", "Target of 4% ± 2% renewed (added)"]],
    "terms": [["Inflationary gap", "Excess of aggregate demand over full-employment output"], ["Core inflation", "Inflation excluding food and fuel"], ["Disinflation", "Decline in the rate of inflation"], ["Stagflation", "Inflation with stagnant growth"], ["Real interest rate", "Nominal rate minus inflation"], ["Inflationary gap", "Excess of aggregate demand over supply at full employment"], ["Core inflation", "Inflation excluding volatile food and fuel"]],
    "memory": ["'Demand pulls, cost pushes'", "'4 ± 2 for the MPC of 6'", "CPI 4 plus or minus 2, MPC six"]
  },
  "practice": [
    { "id": "ecoin-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "A fall in the rate of inflation while prices still rise is called:", "options": ["Deflation", "Disinflation", "Stagflation", "Reflation"], "answer": 1, "explain": "Added from standard textbooks." },
    { "id": "ecoin-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which index is the basis of RBI's inflation target?", "options": ["WPI", "CPI (Combined)", "GDP deflator", "CPI-IW"], "answer": 1, "explain": "Added – flexible inflation targeting since 2016." },
    { "id": "ecoin-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which measures help reduce inflation? (Select all that apply)", "options": ["Raising the repo rate", "Selling government securities", "Increasing public expenditure", "Raising taxes"], "answer": [0, 1, 3], "explain": "More public spending raises demand (NIOS pp. 277–278)." },
    { "id": "ecoin-p4", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Inflation generally benefits debtors at the expense of creditors.", "answer": true, "explain": "Debts are repaid in money of lower real value (added)." },
    { "id": "ecoin-p5", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): A rise in global crude prices can cause inflation in India even when demand is weak.\nReason (R): Cost-push inflation arises from higher input costs.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "Added from standard textbooks." },
    { "id": "ecoin-p6", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. CPI  B. WPI  C. GDP deflator  D. Core inflation\n1. Excludes food and fuel  2. Bulk goods, no services  3. Consumer basket with services  4. All domestic output", "options": ["A-3, B-2, C-4, D-1", "A-2, B-3, C-4, D-1", "A-3, B-4, C-2, D-1", "A-3, B-2, C-1, D-4"], "answer": 0, "explain": "NCERT pp. 29–30 and added facts." },
    { "id": "ecoin-p7", "type": "short", "label": "Practice (AI-generated)", "q": "What is an inflationary gap? (2 lines)", "modelAnswer": "The excess of aggregate demand over the output the economy can produce at full employment; since output cannot rise, the excess demand raises prices (NIOS Book 2, pp. 275–276)." },
    { "id": "ecoin-p8", "type": "mains", "label": "Practice (AI-generated)", "q": "'Inflation is the cruellest tax on the poor.' Discuss with reference to India. (250 words)", "points": ["Meaning and measurement", "Food share in poor households' budgets", "Who gains and who loses", "Supply-side causes in India", "Inflation targeting and fiscal support", "PDS and income transfers as protection"] },
    { "id": "ecoin-p9", "type": "mcq", "label": "Practice (AI-generated)", "q": "A CPI that rises from 200 to 210 gives an inflation rate of:", "options": ["5%", "10%", "2.1%", "4.8%"], "answer": 0, "explain": "(210 − 200) ÷ 200 × 100 = 5%." },
    { "id": "ecoin-p10", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Disinflation means the general price level is falling.", "answer": false, "explain": "Disinflation is a slower rate of rise; deflation is a fall in prices." },
    { "id": "ecoin-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which committee recommended flexible inflation targeting for India?", "options": ["Urjit Patel Committee", "Narasimham Committee", "Rangarajan Committee", "Tendulkar Committee"], "answer": 0, "explain": "2014." }
  ],
  "flashcards": [
    { "q": "Inflation?", "a": "Sustained rise in the general price level" },
    { "q": "CPI compiled by?", "a": "NSO (MoSPI)" },
    { "q": "WPI compiled by?", "a": "Office of the Economic Adviser, DPIIT" },
    { "q": "Does WPI include services?", "a": "No" },
    { "q": "Stagflation?", "a": "High inflation + stagnant growth/unemployment" },
    { "q": "Disinflation?", "a": "A fall in the rate of inflation" },
    { "q": "Cost-push example?", "a": "A crude-oil price shock" },
    { "q": "Inflation target?", "a": "CPI 4% ± 2%" },
    { "q": "Committee behind inflation targeting?", "a": "Urjit Patel Committee (2014)" },
    { "q": "Who loses from inflation?", "a": "Creditors, fixed-income earners, pensioners" },
    { "q": "WPI compiled by?", "a": "Office of the Economic Adviser, DPIIT" },
    { "q": "Inflation target?", "a": "CPI 4% (2–6%)" },
    { "q": "Stagflation?", "a": "High inflation + stagnant growth" },
    { "q": "Core inflation excludes?", "a": "Food and fuel" }
  ]
});
