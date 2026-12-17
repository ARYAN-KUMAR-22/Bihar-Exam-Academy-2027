/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/eco-poverty.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "eco-poverty",
  "subjectId": "economy",
  "unitId": "eco-u2",
  "title": "Poverty, unemployment and schemes",
  "status": "complete",
  "estMinutes": 105,
  "sources": [
    { "label": "NIOS Economics (318) Lesson 4 – The Problem of Unemployment, Poverty and Inequality (pp. 39–50)", "path": "07_NIOS_Study_Material/318 Economics/English/Lesson 04 - The Problem of Unemployment, Poverty and Inequality.pdf" },
    { "label": "NCERT Class 11 – Indian Economic Development, Ch. 6 \"Employment: Growth, Informalisation and Other Issues\" (book pp. 92–113)", "path": "02_NCERT_Books/English/Economy/Class 11 - Indian Economic Development/Chapter 06.pdf" },
    { "label": "NCERT Class 11 – Indian Economic Development, Ch. 4 \"Human Capital Formation in India\"", "path": "02_NCERT_Books/English/Economy/Class 11 - Indian Economic Development/Chapter 04.pdf" },
    { "label": "BPSC 71st CCE Prelims (final key with remarks)", "path": "01_Previous_Year_Papers/Prelims/71st CCE 2025 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "Types and measures of unemployment (UPS, UPSS, CWS, CDS), causes of unemployment, the poverty-line method (1979 calorie norm, Tendulkar 2009), the 2009-10 poverty ratios and causes of poverty follow NIOS L4. Worker-population ratios (PLFS 2023-24), self-employment and informalisation follow NCERT Class 11 IED Ch. 6 (pages shown). NIOS's poverty data end in 2009-10, so the 2011-12 Tendulkar and Rangarajan estimates, NITI's Multidimensional Poverty Index, recent PLFS rates and current schemes are added and marked. HDI, CPM, MPI and PLFS facts also come from BPSC's 71st keys. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NIOS Economics Lesson 4, NCERT Indian Economic Development Ch. 6 and this lesson's tables.",
  "intro": {
    "about": "What unemployment and poverty are, how India measures them, why they persist, how they have changed, and what programmes try to reduce them – from the calorie-based poverty line to the Multidimensional Poverty Index, and from NSSO's four unemployment measures to the PLFS.",
    "why": "BPSC repeatedly asks measurement questions: the UNDP Capability Poverty Measure (71st q36), MPI states (71st q45), PLFS findings (71st q47), HDI life expectancy (71st q26) – all keyed. Mains asks about poverty and migration in Bihar, jobless growth, and the evaluation of anti-poverty schemes.",
    "outcomes": [
      "Classify types of unemployment and the four NSSO measures",
      "Read PLFS indicators – LFPR, WPR, UR – and the structure of employment",
      "Explain the poverty line from the calorie norm to Tendulkar, Rangarajan and the MPI",
      "Analyse the causes of poverty and unemployment",
      "Know the main poverty-alleviation and employment schemes"
    ]
  },
  "topics": [
    {
      "id": "unemployment",
      "title": "1. Unemployment – types and measures",
      "source": "NIOS L4, pp. 40–44",
      "blocks": [
        { "t": "table", "head": ["Type", "Meaning (NIOS)"], "rows": [
          ["Cyclical (demand-deficient)", "Jobs lost in a downturn – e.g. the 2008 global slowdown"],
          ["Seasonal", "Work only in certain seasons – agriculture, tourism, hotels"],
          ["Structural", "Skills don't match changing demand"],
          ["Frictional", "Between jobs while searching"],
          ["Natural rate", "Frictional + structural unemployment"],
          ["Disguised", "Visibly working but adding nothing to output – family labour in agriculture"],
          ["Underemployment", "Working less than full capacity or time"]
        ], "caption": "NIOS L4, pp. 40–41" },
        { "t": "tree", "title": "Kinds of unemployment", "root": { "text": "Unemployment", "note": "NIOS Lesson 4", "children": [{ "text": "Open", "children": [{ "text": "Cyclical", "note": "downturns" }, { "text": "Seasonal", "note": "farm and tourist seasons" }, { "text": "Structural", "note": "skills mismatch" }, { "text": "Frictional", "note": "between jobs" }] }, { "text": "Hidden", "children": [{ "text": "Disguised", "note": "working but adding nothing" }, { "text": "Underemployment", "note": "less than full time or capacity" }] }] }, "caption": "From the table below." },
        { "t": "list", "items": [
          "Unemployment rate = unemployed ÷ labour force × 100 (p. 41).",
          "NSSO measures: Usual Principal Status (UPS – chronic or open unemployment over most of a year); UPSS (adds subsidiary activity); Current Weekly Status (CWS – not even one hour of work in the survey week); Current Daily Status (CDS – the most inclusive) (pp. 41–42).",
          "Causes: slow and capital-intensive growth, labour-force growth, rural–urban migration, inappropriate technology and rigid labour laws, theory-heavy education, weak infrastructure, poor health (pp. 43–44)."
        ] },
        { "t": "hinglish", "text": "Chhupi berozgari = kaam dikhta hai par utpadan nahin badhta (kheti). CDS sabse vyapak maap." }
      ]
    },
    {
      "id": "employment",
      "title": "2. The structure of employment (PLFS)",
      "source": "NCERT IED Ch. 6, pp. 93–100; BPSC 71st q47",
      "blocks": [
        { "t": "list", "items": [
          "Self-employed workers own and run their enterprises; casual wage labourers are hired daily; regular salaried workers have regular jobs. About 58% of India's workforce is self-employed (NCERT p. 97).",
          "Worker-population ratio (WPR) = workers ÷ population × 100. PLFS 2023-24: total 43.7% (rural 45.6%, urban 38.9%); men 56.4%, women 30.7% (NCERT Table 6.1, p. 95).",
          "About 77% of workers are men; rural workers are about two-thirds of the workforce (p. 95).",
          "NCERT discusses informalisation – most new jobs are in the informal sector with no social security – and 'jobless growth' (Ch. 6)."
        ] },
        { "t": "bars", "title": "Worker-population ratio, PLFS 2023-24", "unit": "per cent", "items": [
          { "label": "Total", "parts": [["WPR", 43.7]] },
          { "label": "Rural", "parts": [["WPR", 45.6]] },
          { "label": "Urban", "parts": [["WPR", 38.9]] },
          { "label": "Men", "parts": [["WPR", 56.4]] },
          { "label": "Women", "parts": [["WPR", 30.7]] }
        ], "caption": "NCERT IED Table 6.1, p. 95." },
        { "t": "callout", "kind": "exam", "title": "BPSC 71st q47 (official key)", "text": "According to the annual PLFS 2023-24, the rural female LFPR rose more than the urban female LFPR since 2021-22 (rural female 35.5% against urban female 22.3% per BPSC's remark). The other options – that 90% of states have WPR below the national 43.7%, and that women's share in agriculture fell significantly – were wrong." },
        { "t": "callout", "kind": "source", "title": "PLFS (added)", "text": "The Periodic Labour Force Survey (NSO, since 2017-18) replaced the five-yearly NSSO employment rounds; since 2025 it also gives monthly and quarterly estimates. Usual-status unemployment fell from 6.1% (2017-18) to 3.2% (2023-24); LFPR (15+) rose to about 60%, driven by rural women, often as unpaid helpers. Bihar's women are mostly self-employed or household helpers (BPSC 71st q55 key – see bih-economy)." },
        { "t": "hinglish", "text": "Bharat mein 58% swarozgaar; WPR 43.7%; mahilaon ki bhaagidaari badhi, khaaskar gaon mein." }
      ]
    },
    {
      "id": "poverty",
      "title": "3. Poverty – measurement and trends",
      "source": "NIOS L4, pp. 45–46; BPSC 71st q36, q45; recent estimates added",
      "blocks": [
        { "t": "list", "items": [
          "Poverty is the inability to meet basic needs. India measures it by the share of people below a poverty line based on NSSO consumption surveys (NIOS p. 45).",
          "The 1979 task force line: spending enough for 2,400 calories (rural) and 2,100 calories (urban) of food (p. 45).",
          "The Tendulkar Committee (2009) based the line on a basket including food, education, health, electricity and transport: Rs 673 (rural) and Rs 860 (urban) monthly per capita spending in 2009-10 (p. 45).",
          "Poverty ratios: 45.3% (1993-94) → 37.2% (2004-05) → 29.8% (2009-10); the decline was faster in 2004-10 (NIOS Table 4.2, p. 45)."
        ] },
        { "t": "bars", "title": "Poverty ratio by official line", "unit": "per cent of people", "items": [
          { "label": "1993-94", "parts": [["Poor", 45.3]] },
          { "label": "2004-05", "parts": [["Poor", 37.2]] },
          { "label": "2009-10", "parts": [["Poor", 29.8]] },
          { "label": "2011-12", "parts": [["Poor", 21.9]], "note": "Tendulkar; last official ratio" }
        ], "caption": "NIOS Table 4.2, p. 45, and the table below." },
        { "t": "bars", "title": "Multidimensional poverty (NITI Aayog MPI)", "unit": "per cent of people", "items": [
          { "label": "2013-14", "parts": [["MPI poor", 29.17]] },
          { "label": "2022-23", "parts": [["MPI poor", 11.28]], "note": "about 24.8 crore escaped" }
        ], "caption": "From the table below." },
        { "t": "table", "head": ["Later estimates (added)", "Result"], "rows": [
          ["Tendulkar, 2011-12", "21.9% (rural 25.7%, urban 13.7%); Rs 816 rural, Rs 1,000 urban – the last official poverty ratio"],
          ["Rangarajan Committee (2014), 2011-12", "29.5%; Rs 972 rural, Rs 1,407 urban – not formally adopted"],
          ["NITI Aayog MPI (Oxford–UNDP method; 12 indicators in health, education, living standards)", "29.17% (2013-14) → 11.28% (2022-23); about 24.8 crore people escaped. Bihar had the highest MPI share (about 34% in 2019-21)"],
          ["World Bank / HCES 2022-23", "Extreme poverty fell sharply; survey-based estimates in the low single digits at the $2.15 line (check the latest)"]
        ] },
        { "t": "callout", "kind": "exam", "title": "BPSC 71st keyed questions", "text": "q36: UNDP's Capability Poverty Measure includes child malnutrition (as a proxy for health and nourishment) and female illiteracy – not male illiteracy or drinking water (statements 1 and 2 correct). q45: among the options, only Himachal Pradesh is a state with under 6% of people multidimensionally poor (NFHS-5, 2019-20); J&K had become a UT. q26: per the UNDP HDR 2025, India's life expectancy rose from 58.6 years (1990) to 72 years (2023)." },
        { "t": "hinglish", "text": "Garibi rekha: 1979 – 2,400/2,100 calorie; Tendulkar – 2011-12 mein 21.9%; ab NITI ka bahuayami (MPI) – 11.28% (2022-23); Bihar sabse upar." }
      ]
    },
    {
      "id": "causes",
      "title": "4. Causes of poverty and inequality",
      "source": "NIOS L4, pp. 46–48",
      "blocks": [
        { "t": "list", "items": [
          "Vicious circle of poverty (Ragnar Nurkse – 'a country is poor because it is poor'): low saving → low investment → low income (p. 46).",
          "Low endowment of income-earning assets; unequal distribution of income and assets – growth not 'trickling down' (p. 46).",
          "Poor access to social services (health, education) and to institutional credit – leading to debt traps and bonded labour (pp. 46–47).",
          "Price rises, lack of productive employment, rapid population growth, low farm productivity, low education, the caste system and costly social customs (pp. 47–48)."
        ] },
        { "t": "flow", "title": "Nurkse's vicious circle of poverty", "nodes": [
          { "id": "n0", "text": "Low income", "kind": "start" },
          { "id": "n1", "text": "Low saving" },
          { "id": "n2", "text": "Low investment" },
          { "id": "n3", "text": "Low productivity" },
          { "id": "n4", "text": "Low income again: the circle repeats", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NIOS p. 46; productivity step from standard textbooks." },
        { "t": "callout", "kind": "bihar", "title": "Bihar link", "text": "Bihar has India's lowest per capita income and the highest MPI share. Small holdings, floods, weak industry and low urbanisation drive large out-migration. JEEVIKA, the Satat Jeevikoparjan Yojana and the Mukhyamantri Mahila Rojgar Yojana target this (see bih-schemes)." },
        { "t": "hinglish", "text": "Garibi ka dushchakra – kam bachat, kam nivesh, kam aay; asamaanta, rin ka abhaav, jansankhya, kheti ki kam utpadakta." }
      ]
    },
    {
      "id": "schemes",
      "title": "5. Poverty-alleviation and employment schemes",
      "source": "NIOS L4 (programmes); NCERT IED Ch. 5–6; current schemes added",
      "blocks": [
        { "t": "table", "head": ["Approach / scheme", "Key features (added unless noted)"], "rows": [
          ["Wage employment", "MGNREGA 2005 – 100 days, the 'right to work'; replaced in 2025 by VB-G RAM G per NCERT's 2026-27 reprint (see eco-basics)"],
          ["Self-employment and livelihoods", "IRDP (1978–80) → SGSY (1999) → NRLM/DAY-NRLM 'Aajeevika' (2011) – SHGs (JEEVIKA in Bihar); DAY-NULM for urban areas; PM SVANidhi for street vendors (2020)"],
          ["Skills", "Skill India; PMKVY (2015); DDU-GKY (rural youth)"],
          ["Housing and basic services", "PMAY-Gramin and Urban; Swachh Bharat (2014); Jal Jeevan Mission (2019); Saubhagya (electricity); Ujjwala (LPG, 2016)"],
          ["Food and social security", "NFSA 2013 and PMGKAY (free grain); NSAP pensions; PM Jan Dhan (2014); PMJJBY, PMSBY, Atal Pension Yojana (2015); Ayushman Bharat PM-JAY (2018 – Rs 5 lakh cover)"],
          ["Credit", "PM MUDRA Yojana (2015 – Shishu, Kishore, Tarun); Stand-Up India"]
        ] },
        { "t": "flow", "title": "How self-employment schemes evolved", "nodes": [
          { "id": "n0", "text": "1978–80: IRDP", "kind": "start" },
          { "id": "n1", "text": "1999: SGSY" },
          { "id": "n2", "text": "2011: NRLM 'Aajeevika', built on SHGs" },
          { "id": "n3", "text": "Bihar: JEEViKA self-help groups", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "From the table below." },
        { "t": "callout", "kind": "warn", "title": "Watch scheme names", "text": "Schemes are renamed or merged often – MGNREGA → VB-G RAM G (2025, per NCERT) is a recent example. Use the latest Budget or Economic Survey names in Mains." },
        { "t": "hinglish", "text": "Garibi hataao ke teen raste: mazdoori rozgaar (MGNREGA), swarozgaar (NRLM/SHG), samajik suraksha (NFSA, pension, Ayushman)." }
      ]
    },
    {
      "id": "traps",
      "title": "6. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'Disguised unemployment means no work at all' → People appear to work but add nothing to output.",
          "'CWS is the most inclusive measure' → Current Daily Status is the most inclusive.",
          "'The Rangarajan line is the official poverty ratio' → Tendulkar's 2011-12 ratio (21.9%) is the last official one; Rangarajan was not adopted.",
          "'The Capability Poverty Measure includes male illiteracy' → It uses child malnutrition, unattended births and female illiteracy.",
          "'Natural rate = cyclical + frictional' → Natural rate = frictional + structural.",
          "'Women's WPR is above 40%' → 30.7% in PLFS 2023-24."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks unemployment types and NSSO measures, poverty lines and committees, the MPI, PLFS figures and Bihar's poverty schemes." },
        { "t": "hinglish", "text": "Tendulkar 21.9% (2011-12); MPI 29 → 11; WPR 43.7, aurat 30.7." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Disguised unemployment – zero marginal product; natural rate = frictional + structural",
      "NSSO measures UPS, UPSS, CWS, CDS (CDS the broadest); PLFS since 2017-18",
      "WPR 43.7% (2023-24); about 58% of workers self-employed",
      "Poverty line: 1979 calorie norm; Tendulkar Rs 673/860 (2009-10); 21.9% in 2011-12; Rangarajan 29.5%",
      "MPI (NITI): 29.17% → 11.28%; Bihar highest",
      "CPM: child malnutrition + female illiteracy (71st key); HDR 2025: life expectancy 72",
      "India's MPI share fell from 29.17% (2013-14) to 11.28% (2022-23) (NITI Aayog).",
      "Usual-status unemployment fell from 6.1% (2017-18) to 3.2% (2023-24) (PLFS)."
    ],
    "mains": [
      "Discuss the shift from income-based to multidimensional measurement of poverty in India.",
      "Why has India's growth not created enough jobs? Suggest a strategy, with reference to Bihar.",
      "Evaluate the effectiveness of India's poverty-alleviation programmes."
    ],
    "pyqIds": ["71stcceprelims-q36", "71stcceprelims-q45", "71stcceprelims-q47", "71stcceprelims-q26", "70thcceprelimsreexam-q23"],
    "note": "All four 71st questions have official keys. The 70th re-exam q23 (author of 'Poverty and Un-British Rule in India', 1901 – Dadabhai Naoroji, see mod-inc) has no key in the library."
  },
  "summary": {
    "points": [
      "Unemployment takes many forms; India's is largely disguised and underemployment, and work is mostly self-employed and informal.",
      "Poverty measurement moved from calories to consumption baskets to multidimensional indices.",
      "Poverty has fallen sharply by every measure, but Bihar lags.",
      "Schemes combine wage work, self-employment, skills, basic services and social security.",
      "Bihar has the highest MPI share and the lowest per capita income, so wage, livelihood and food schemes matter more there than anywhere."
    ],
    "dates": [["1979", "Calorie-based poverty line"], ["2005", "MGNREGA"], ["2009", "Tendulkar Committee"], ["2014", "Rangarajan report (added)"], ["2017-18", "PLFS begins (added)"], ["2025", "VB-G RAM G replaces MGNREGA (NCERT)"]],
    "terms": [["LFPR", "Labour force (employed + seeking work) as % of population"], ["WPR", "Workers as % of population"], ["MPCE", "Monthly per capita consumption expenditure"], ["MPI", "Multidimensional Poverty Index"], ["CPM", "UNDP's Capability Poverty Measure"], ["Worker-population ratio", "Workers as a share of the population"], ["Vicious circle of poverty", "Nurkse's idea that low income leads to low saving and investment, keeping income low"]],
    "memory": ["'2400 gaon, 2100 shahar'", "'UPS – UPSS – CWS – CDS' = year → week → day", "Tendulkar 21.9; MPI 29 to 11"]
  },
  "practice": [
    { "id": "ecopv-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which unemployment measure is the most inclusive?", "options": ["Usual Principal Status", "UPSS", "Current Weekly Status", "Current Daily Status"], "answer": 3, "explain": "NIOS p. 42." },
    { "id": "ecopv-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "The 1979 poverty line for rural areas was based on:", "options": ["2,100 calories", "2,400 calories", "2,700 calories", "1,800 calories"], "answer": 1, "explain": "NIOS p. 45." },
    { "id": "ecopv-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which are components of the natural rate of unemployment? (Select all that apply)", "options": ["Frictional", "Structural", "Cyclical", "Seasonal"], "answer": [0, 1], "explain": "NIOS p. 41." },
    { "id": "ecopv-p4", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Most of India's workforce is self-employed.", "answer": true, "explain": "About 58% (NCERT p. 97)." },
    { "id": "ecopv-p5", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): Disguised unemployment is common in Indian agriculture.\nReason (R): More family members work on small farms than are needed, so the extra workers add nothing to output.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NIOS p. 41." },
    { "id": "ecopv-p6", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. Tendulkar  B. Rangarajan  C. Nurkse  D. NITI Aayog\n1. Vicious circle of poverty  2. MPI estimates  3. 2009 poverty line  4. 2014 poverty report", "options": ["A-3, B-4, C-1, D-2", "A-4, B-3, C-1, D-2", "A-3, B-1, C-4, D-2", "A-2, B-4, C-1, D-3"], "answer": 0, "explain": "NIOS L4; Rangarajan and MPI added." },
    { "id": "ecopv-p7", "type": "short", "label": "Practice (AI-generated)", "q": "What does UNDP's Capability Poverty Measure include? (1 line)", "modelAnswer": "Deprivation in health and nutrition (underweight children) and in education (female illiteracy) – BPSC 71st q36 key; it does not use male illiteracy or drinking water." },
    { "id": "ecopv-p8", "type": "mains", "label": "Practice (AI-generated)", "q": "Examine the causes of high poverty in Bihar and the effectiveness of schemes to address it. (250 words)", "points": ["Bihar's MPI and per capita income", "Causes – small holdings, floods, weak industry, migration", "JEEVIKA and SHGs", "Food security and DBT", "Employment schemes and the new framework", "Way forward – agro-processing, skills, urbanisation"] },
    { "id": "ecopv-p9", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which NSSO measure counts a person as unemployed if they did not work even one hour in the survey week?", "options": ["Current Weekly Status", "Usual Principal Status", "Current Daily Status", "UPSS"], "answer": 0, "explain": "NIOS pp. 41–42." },
    { "id": "ecopv-p10", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: In PLFS 2023-24 the rural worker-population ratio was higher than the urban one.", "answer": true, "explain": "45.6% against 38.9% (NCERT Table 6.1)." },
    { "id": "ecopv-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which scheme preceded NRLM as the main self-employment programme?", "options": ["SGSY", "MGNREGA", "PMKVY", "PMAY"], "answer": 0, "explain": "IRDP → SGSY (1999) → NRLM (2011)." }
  ],
  "flashcards": [
    { "q": "Natural rate of unemployment?", "a": "Frictional + structural" },
    { "q": "Most inclusive NSSO measure?", "a": "Current Daily Status" },
    { "q": "PLFS began?", "a": "2017-18 (added)" },
    { "q": "WPR 2023-24?", "a": "43.7%" },
    { "q": "Share of self-employed workers?", "a": "About 58%" },
    { "q": "1979 calorie norm?", "a": "2,400 rural / 2,100 urban" },
    { "q": "Tendulkar poverty ratio 2011-12?", "a": "21.9% (added)" },
    { "q": "Rangarajan poverty ratio?", "a": "29.5% (2011-12, added)" },
    { "q": "NITI MPI 2022-23?", "a": "11.28% (added)" },
    { "q": "Vicious circle of poverty?", "a": "Ragnar Nurkse" },
    { "q": "CPM indicators?", "a": "Child malnutrition, female illiteracy (+ unattended births)" },
    { "q": "Last official poverty ratio?", "a": "21.9% (Tendulkar, 2011-12)" },
    { "q": "MPI 2022-23?", "a": "11.28%" },
    { "q": "Most inclusive NSSO measure?", "a": "Current Daily Status" },
    { "q": "Women's WPR 2023-24?", "a": "30.7%" }
  ]
});
