/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/eco-basics.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "eco-basics",
  "subjectId": "economy",
  "unitId": "eco-u1",
  "title": "National income and sectors",
  "status": "complete",
  "estMinutes": 105,
  "sources": [
    { "label": "NCERT Class 12 – Introductory Macroeconomics, Ch. 2 \"National Income Accounting\" (book pp. 9–33)", "path": "02_NCERT_Books/English/Economy/Class 12 - Introductory Macroeconomics/Chapter 02.pdf" },
    { "label": "NCERT Class 10 – Understanding Economic Development, Ch. 2 \"Sectors of the Indian Economy\" (pp. 18–37)", "path": "02_NCERT_Books/English/Economy/Class 10 - Understanding Economic Development/Chapter 02.pdf" },
    { "label": "NIOS Economics (318) Lessons 24–25 – National Income", "path": "07_NIOS_Study_Material/318 Economics/English/Lesson 24 - National Income and related Aggregates.pdf" },
    { "label": "Bihar Economic Survey 2024-25 (state figures)", "path": "04_Bihar_Special/Economic_Survey/Bihar Economic Survey 2024-25 (English).pdf" }
  ],
  "verifiedNote": "Definitions of final and intermediate goods, the circular flow, the three methods, GDP/GNP/NNP and their factor-cost and market-price forms, nominal vs real GDP, price indices and GDP-and-welfare follow NCERT Class 12 Macroeconomics Ch. 2. Sector classification (primary/secondary/tertiary, organised/unorganised, public/private) follows NCERT Class 10 Ch. 2 (pages shown). Current India and Bihar figures are added and marked or come from the Economic Survey. PYQ answers come only from official keys; the 70th questions have no key. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NCERT Introductory Macroeconomics Ch. 2 and Class 10 Economics; the value-added worked example uses illustrative numbers.",
  "intro": {
    "about": "How a country measures what it produces: final vs intermediate goods, stocks and flows, the circular flow of income, the product, income and expenditure methods, the family of aggregates (GDP, GNP, NDP, NNP at market price and factor cost, GVA), real vs nominal GDP and price indices, why GDP is not welfare, and how economic activity is split into sectors.",
    "why": "BPSC asks definitional questions (NNP at factor cost = national income – 70th re-exam), sector shares of GVA (70th q61), Bihar's GSDP and sector shares (71st q53, keyed), and HDI-type welfare measures. Mains asks about the limits of GDP and the structure of India's and Bihar's economy.",
    "outcomes": [
      "Distinguish final and intermediate goods, stocks and flows",
      "Explain the three methods of measuring GDP",
      "Derive GNP, NNP, NI, personal and disposable income",
      "Distinguish nominal and real GDP; explain the GDP deflator, CPI and WPI",
      "Explain why GDP is an imperfect welfare measure",
      "Classify economic activity into sectors and analyse India's structural change"
    ]
  },
  "topics": [
    {
      "id": "concepts",
      "title": "1. Basic concepts",
      "source": "NCERT Macro Ch. 2, pp. 9–15",
      "blocks": [
        { "t": "list", "items": [
          "Final goods are bought for final use (consumption or investment); intermediate goods are used up in further production. Only final goods are counted, to avoid double counting (p. 11).",
          "Capital goods are durable final goods used for production; consumption goods satisfy wants directly. Stocks are measured at a point in time (capital); flows over a period (output, investment) (pp. 10–12).",
          "Gross investment includes replacement of worn-out capital – depreciation (consumption of fixed capital). Net investment = gross investment − depreciation (p. 12).",
          "Circular flow: firms pay factor incomes (wages, rent, interest, profit) to households, who spend them on firms' goods. Aggregate income = aggregate expenditure = value of output (pp. 13–16)."
        ] },
        { "t": "flow", "title": "The circular flow of income", "nodes": [
          { "id": "n0", "text": "Households supply land, labour, capital and enterprise", "kind": "start" },
          { "id": "n1", "text": "Firms pay wages, rent, interest and profit" },
          { "id": "n2", "text": "Households spend that income on firms' goods" },
          { "id": "n3", "text": "Firms' sales revenue returns to them" },
          { "id": "n4", "text": "Income = expenditure = value of output", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 12 Introductory Macroeconomics, Ch. 2, pp. 13–16." },
        { "t": "hinglish", "text": "Sirf antim vastu ginte hain, warna dohri ganana. Stock – ek pal ka (poonji), flow – ek avadhi ka (aay)." }
      ]
    },
    {
      "id": "methods",
      "title": "2. Three methods of measuring GDP",
      "source": "NCERT Macro Ch. 2, pp. 16–23",
      "blocks": [
        { "t": "table", "head": ["Method", "What is added"], "rows": [
          ["Product (value-added)", "Sum of gross value added by all firms (value of output − intermediate consumption). GDP ≡ Σ GVA"],
          ["Expenditure", "Final expenditure: consumption (C) + investment (I) + government (G) + net exports (X − M)"],
          ["Income", "Factor incomes: wages (W), profits (P), interest (In), rent (R)"]
        ], "caption": "NCERT pp. 16–23 – all three give the same GDP (illustrated with the cotton–cloth example: value added 50 + 150 = 200)" },
        { "t": "tree", "title": "Three ways to measure GDP", "root": { "text": "GDP", "note": "all three give the same total", "children": [{ "text": "Product (value added)", "note": "sum of GVA of all firms" }, { "text": "Expenditure", "note": "C + I + G + (X − M)" }, { "text": "Income", "note": "wages + profits + interest + rent" }] }, "caption": "From the table below." },
        { "t": "hinglish", "text": "Teen tareeke – utpaad (mulya vriddhi), vyay (C+I+G+X−M), aay (vetan+lagaan+byaj+laabh); teeno ka jod barabar." },
        { "t": "callout", "kind": "tip", "title": "Worked example (illustrative numbers)", "text": "A farmer grows wheat worth ₹100 and sells it to a baker. The baker turns it into bread sold for ₹150. Value added: farmer ₹100, baker ₹150 − ₹100 = ₹50. Total value added = ₹150, which equals the value of the final good, bread. Adding ₹100 + ₹150 = ₹250 would count the wheat twice, which is why only final goods or value added are counted." }
      ]
    },
    {
      "id": "aggregates",
      "title": "3. GDP, GNP, NNP and other aggregates",
      "source": "NCERT Macro Ch. 2, pp. 25–28",
      "blocks": [
        { "t": "table", "head": ["Aggregate", "Definition"], "rows": [
          ["GDP (market prices)", "Final goods and services produced within the domestic territory in a year = C + I + G + X − M"],
          ["GNP", "GDP + net factor income from abroad (NFIA) – income of a nation's normal residents wherever they work"],
          ["NNP (market prices)", "GNP − depreciation"],
          ["National Income (NNP at factor cost)", "NNP at market prices − net indirect taxes (indirect taxes − subsidies)"],
          ["Personal Income", "NI − undistributed profits − net interest paid by households − corporate tax + transfer payments to households"],
          ["Personal Disposable Income", "Personal income − personal tax payments − non-tax payments (fines)"],
          ["GVA at basic prices", "GVA at factor cost + production taxes − production subsidies; India uses GVA at basic prices (SNA 2008)"]
        ], "caption": "NCERT pp. 25–28" },
        { "t": "flow", "title": "From GDP to disposable income", "nodes": [
          { "id": "n0", "text": "GDP at market prices", "kind": "start" },
          { "id": "n1", "text": "+ net factor income from abroad = GNP" },
          { "id": "n2", "text": "− depreciation = NNP at market prices" },
          { "id": "n3", "text": "− net indirect taxes = National Income (NNP at factor cost)" },
          { "id": "n4", "text": "− undistributed profits, corporate tax, net interest; + transfers = Personal Income" },
          { "id": "n5", "text": "− personal taxes and fines = Personal Disposable Income", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"],
          ["n4", "n5"]
        ], "caption": "From the table below; NCERT Class 12 Introductory Macroeconomics, Ch. 2, pp. 26–28." },
        { "t": "callout", "kind": "exam", "title": "BPSC 70th re-exam (no key)", "text": "Asked what NNP at factor cost equals. NCERT (p. 28) lists 'NNP at Factor Cost (NNP FC) or National Income (NI)', so the textbook answer is National Income. Note that one option ('GNP at factor cost − net indirect tax') mixes up market price and factor cost. There is no key in the library." },
        { "t": "callout", "kind": "source", "title": "India's practice (added)", "text": "MoSPI (NSO) publishes national accounts. The current GDP series uses base year 2011-12 (introduced in 2015); a revision to a newer base year (2022-23) was planned for 2026 – check the latest release. GDP growth is reported at constant prices; sector performance uses GVA at basic prices." },
        { "t": "hinglish", "text": "GNP = GDP + videshi shuddh aay; NNP = GNP − ghisavat; Rashtriya Aay = NNP(FC) = NNP(MP) − shuddh apratyaksh kar." }
      ]
    },
    {
      "id": "prices",
      "title": "4. Nominal vs real GDP and price indices",
      "source": "NCERT Macro Ch. 2, pp. 29–31",
      "blocks": [
        { "t": "list", "items": [
          "Nominal GDP uses current prices; real GDP uses base-year prices, so it measures change in physical output (p. 29).",
          "GDP deflator = nominal GDP ÷ real GDP (× 100 in percentage terms). In NCERT's bread example it is 1,650 ÷ 1,100 = 1.5, i.e. 150% (p. 29).",
          "CPI measures the price of a fixed basket bought by a representative consumer; WPI measures bulk (wholesale) prices – called the Producer Price Index in the USA (p. 30).",
          "CPI and WPI can differ from the deflator: the deflator covers all domestically produced goods and services, while CPI includes imported consumer goods and uses fixed weights (p. 30)."
        ] },
        { "t": "bars", "title": "NCERT's bread example: nominal versus real GDP", "unit": "rupees", "items": [
          { "label": "Nominal GDP (current prices)", "parts": [["Value", 1650]] },
          { "label": "Real GDP (base-year prices)", "parts": [["Value", 1100]], "note": "deflator 1.5, i.e. 150%" }
        ], "caption": "NCERT Class 12 Introductory Macroeconomics, Ch. 2, p. 29." },
        { "t": "callout", "kind": "source", "title": "India's indices (added)", "text": "CPI (Combined) is compiled by the NSO and is the basis of RBI's inflation target. WPI is compiled by the Office of the Economic Adviser (DPIIT), base 2011-12. Both are being rebased to newer years – check the latest base when quoting." },
        { "t": "hinglish", "text": "Vastavik GDP = aadhar varsh ki keemat par; GDP deflator = nominal ÷ real." }
      ]
    },
    {
      "id": "welfare",
      "title": "5. GDP and welfare",
      "source": "NCERT Macro Ch. 2, p. 31",
      "blocks": [
        { "t": "list", "items": [
          "Distribution: GDP can rise while most people become worse off if income concentrates (p. 31).",
          "Non-monetary exchanges: unpaid domestic work by women and barter in rural areas are not counted, so GDP underestimates activity (p. 31).",
          "Externalities: a refinery polluting a river harms fishermen without paying – negative externalities make GDP overstate welfare; positive externalities make it understate welfare (p. 31)."
        ] },
        { "t": "callout", "kind": "source", "title": "Alternatives (added)", "text": "The Human Development Index (UNDP – life expectancy, education, income per head), green GDP and happiness indices try to capture welfare. BPSC 71st asked about the UNDP HDI Report 2025 and the Capability Poverty Measure (see eco-poverty)." },
        { "t": "hinglish", "text": "GDP badhna = sabka bhala nahin – vitaran, gharelu kaam, pradushan ginti mein nahin." }
      ]
    },
    {
      "id": "sectors",
      "title": "6. Sectors of the economy",
      "source": "NCERT Class 10 Ch. 2, pp. 20–33; Economic Surveys",
      "blocks": [
        { "t": "table", "head": ["Classification", "Categories"], "rows": [
          ["By activity", "Primary (agriculture and allied, mining – natural products); secondary (manufacturing, construction – industrial); tertiary (transport, storage, communication, banking, trade – services)"],
          ["By working conditions", "Organised (registered, regular jobs, laws apply) vs unorganised (small, scattered, low-paid, insecure units)"],
          ["By ownership", "Public sector (government owns most assets – railways, post) vs private sector (profit-driven – Tata, Reliance)"]
        ], "caption": "NCERT Class 10 Ch. 2" },
        { "t": "list", "items": [
          "Historically, primary activity dominates first; then manufacturing grows; then services lead (NCERT Class 10).",
          "In India, services became the largest share of output, but employment did not shift in the same proportion – most workers are still in the primary sector, with disguised (hidden) unemployment (NCERT Class 10).",
          "MGNREGA 2005 guaranteed 100 days of wage work a year to rural households who need it – the 'Right to Work', which NCERT says was implemented in about 625 districts. NCERT's 2026-27 reprint adds that in 2025 the Act was replaced by the 'Viksit Bharat – Guarantee for Rozgar and Ajeevika Mission (Viksit Bharat-G RAM G 2025)'. PRS's Bihar Budget 2026-27 shows allocations under both MGNREGS and VB-G RAM G during the transition."
        ] },
        { "t": "flow", "title": "How the lead sector shifts as an economy develops", "nodes": [
          { "id": "n0", "text": "Primary activity dominates first", "kind": "start" },
          { "id": "n1", "text": "Manufacturing grows" },
          { "id": "n2", "text": "Services lead in output" },
          { "id": "n3", "text": "In India, jobs lag: most workers still in the primary sector", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "NCERT Class 10 Understanding Economic Development, Ch. 2." },
        { "t": "callout", "kind": "exam", "title": "Sector shares in BPSC", "text": "The 70th asked the GVA shares (current prices) of agriculture, industry and services in FY24 per the Economic Survey 2023-24 – there is no key in the library; check the Survey's Statistical Appendix. For Bihar, the 71st q53 key confirms the Survey 2024-25 figures: per capita GSDP rose 12.8% (current prices), the tertiary share of GSVA was 58.6% (constant prices) and GFCF was 4.6% of GSDP (see bih-economy)." },
        { "t": "hinglish", "text": "Prathamik – khet, khaan; dwitiyak – factory; tritiyak – sevayein. Bharat mein utpadan sevaon mein zyada, par rozgaar abhi bhi kheti mein." }
      ]
    },
    {
      "id": "traps",
      "title": "7. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'GNP counts output within India' → GDP is within the territory; GNP adds net factor income from abroad.",
          "'National Income = NNP at market prices' → National Income is NNP at factor cost.",
          "'Intermediate goods are added to GDP' → Only final goods or value added, to avoid double counting.",
          "'Real GDP uses current prices' → Real GDP uses base-year prices; nominal uses current prices.",
          "'Investment is a stock' → Investment is a flow; capital is a stock.",
          "'Rising GDP always means rising welfare' → Distribution, unpaid work and externalities can break the link."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks the aggregate identities, GDP versus GNP, deflator versus CPI, sector shares and the base year of the GDP series." },
        { "t": "hinglish", "text": "GDP + NFIA = GNP; − dep = NNP; − NIT = NI. Deflator = nominal ÷ real." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Only final goods are counted; value added = output − intermediate consumption",
      "GDP = C + I + G + (X − M); three methods give the same result",
      "GNP = GDP + NFIA; NNP = GNP − depreciation; NI = NNP at factor cost",
      "Real GDP at base-year prices; GDP deflator = nominal ÷ real",
      "CPI = retail basket; WPI = bulk prices (PPI in the USA)",
      "GDP ignores distribution, unpaid work and externalities",
      "India's GDP series uses base year 2011-12; a newer base year was planned for 2026 (check the latest release).",
      "GDP deflator = nominal GDP ÷ real GDP (NCERT p. 29)."
    ],
    "mains": [
      "Why is GDP not a perfect measure of welfare? Suggest better measures.",
      "India's growth has been service-led while employment remains agrarian. Discuss the implications.",
      "Explain the three methods of estimating national income and the problems in applying them in India."
    ],
    "pyqIds": ["70thcceprelimsreexam-q146", "70thcceprelims-q61", "71stcceprelims-q53"],
    "note": "71st q53 (Bihar's economy, Survey 2024-25) has an official key. The two 70th questions have no key in the library."
  },
  "summary": {
    "points": [
      "National income accounting counts final output once, by value added, expenditure or income.",
      "Adjusting for foreign income, depreciation and indirect taxes leads from GDP to national income.",
      "Real GDP removes price change; the deflator, CPI and WPI track prices.",
      "GDP is not welfare; sector structure shows how development changes an economy.",
      "GDP is a measure of output, not of welfare; Mains answers should name distribution, non-market work and externalities."
    ],
    "dates": [["2005", "MGNREGA"], ["2015", "New GDP series, base 2011-12 (added)"], ["2025", "MGNREGA replaced by VB-G RAM G (NCERT 2026-27)"]],
    "terms": [["Value added", "Output value minus intermediate consumption"], ["NFIA", "Net factor income from abroad"], ["Depreciation", "Consumption of fixed capital"], ["Factor cost", "Market price minus net product taxes"], ["Disguised unemployment", "More workers than needed, so marginal product is zero"], ["Net factor income from abroad", "Factor income earned by residents abroad minus that earned by non-residents in India"], ["Value added", "Value of output minus intermediate consumption"]],
    "memory": ["'GDP + NFIA = GNP; − D = NNP; − NIT = NI'", "'C + I + G + X − M'", "GDP plus NFIA minus dep minus NIT"]
  },
  "practice": [
    { "id": "ecoba-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "National Income is the same as:", "options": ["GDP at market prices", "NNP at factor cost", "GNP at market prices", "NDP at market prices"], "answer": 1, "explain": "NCERT Macro p. 28." },
    { "id": "ecoba-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "If nominal GDP is 1,650 and real GDP is 1,100, the GDP deflator (in %) is:", "options": ["66.7", "110", "150", "165"], "answer": 2, "explain": "1,650 ÷ 1,100 × 100 = 150 (NCERT p. 29)." },
    { "id": "ecoba-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which reasons make GDP an imperfect welfare measure? (Select all that apply)", "options": ["Unequal distribution", "Non-monetary exchanges", "Externalities", "Use of base-year prices"], "answer": [0, 1, 2], "explain": "NCERT p. 31." },
    { "id": "ecoba-p4", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. GNP  B. NNP  C. National Income  D. GDP (expenditure)\n1. GNP − depreciation  2. GDP + NFIA  3. C + I + G + X − M  4. NNP at factor cost", "options": ["A-2, B-1, C-4, D-3", "A-1, B-2, C-4, D-3", "A-2, B-4, C-1, D-3", "A-3, B-1, C-4, D-2"], "answer": 0, "explain": "NCERT pp. 25–28." },
    { "id": "ecoba-p5", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Intermediate goods are added to GDP to capture all production.", "answer": false, "explain": "Counting them would double-count their value (NCERT p. 11)." },
    { "id": "ecoba-p6", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): Pollution by a refinery makes GDP overstate welfare.\nReason (R): Negative externalities impose costs that are not paid for or recorded.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT p. 31." },
    { "id": "ecoba-p7", "type": "short", "label": "Practice (AI-generated)", "q": "Distinguish GDP and GNP. (2 lines)", "modelAnswer": "GDP is output produced within a country's borders; GNP is income of the country's normal residents wherever produced – GNP = GDP + net factor income from abroad (NCERT p. 25)." },
    { "id": "ecoba-p8", "type": "mains", "label": "Practice (AI-generated)", "q": "Analyse the sectoral composition of India's and Bihar's economy and its implications for employment. (250 words)", "points": ["Primary, secondary, tertiary definitions", "Service-led growth in India", "Employment still agrarian – disguised unemployment", "Bihar: tertiary 58.6%, weak manufacturing (Survey)", "Unorganised sector and job quality", "Policy – manufacturing, MSMEs, skills"] },
    { "id": "ecoba-p9", "type": "mcq", "label": "Practice (AI-generated)", "q": "National Income is the same as:", "options": ["NNP at factor cost", "NNP at market prices", "GNP at factor cost", "GDP at market prices"], "answer": 0, "explain": "NCERT p. 28." },
    { "id": "ecoba-p10", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Net investment equals gross investment minus depreciation.", "answer": true, "explain": "NCERT p. 12." },
    { "id": "ecoba-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "If nominal GDP is ₹1,650 and real GDP is ₹1,100, the GDP deflator is:", "options": ["150", "67", "110", "165"], "answer": 0, "explain": "1,650 ÷ 1,100 × 100 = 150 (NCERT p. 29)." }
  ],
  "flashcards": [
    { "q": "GDP by expenditure?", "a": "C + I + G + (X − M)" },
    { "q": "GNP?", "a": "GDP + net factor income from abroad" },
    { "q": "NNP?", "a": "GNP − depreciation" },
    { "q": "National Income?", "a": "NNP at factor cost" },
    { "q": "GDP deflator?", "a": "Nominal GDP ÷ real GDP" },
    { "q": "WPI is called what in the USA?", "a": "Producer Price Index" },
    { "q": "Why only final goods?", "a": "To avoid double counting" },
    { "q": "Three sectors by activity?", "a": "Primary, secondary, tertiary" },
    { "q": "Organised sector?", "a": "Registered units with regular jobs where laws apply" },
    { "q": "Current GDP base year?", "a": "2011-12 (revision planned – added)" },
    { "q": "GNP = ?", "a": "GDP + NFIA" },
    { "q": "NNP = ?", "a": "GNP − depreciation" },
    { "q": "NI = ?", "a": "NNP at factor cost" },
    { "q": "Expenditure method?", "a": "C + I + G + (X − M)" }
  ]
});
