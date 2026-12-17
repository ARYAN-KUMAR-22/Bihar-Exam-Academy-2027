/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/geo-agri.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "geo-agri",
  "subjectId": "geography",
  "unitId": "geo-u2",
  "title": "Agriculture",
  "status": "complete",
  "estMinutes": 110,
  "sources": [
    { "label": "NCERT Class 12 – India: People and Economy, Ch. 3 \"Land Resources and Agriculture\" (book pp. 21–38)", "path": "02_NCERT_Books/English/Geography/Class 12 - India People and Economy/Chapter 03.pdf" },
    { "label": "Bihar Economic Survey 2024-25, Ch. 3 (Bihar agriculture figures)", "path": "04_Bihar_Special/Economic_Survey/Bihar Economic Survey 2024-25 (English).pdf" },
    { "label": "BPSC 71st CCE Prelims (final key)", "path": "01_Previous_Year_Papers/Prelims/71st CCE 2025 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "Land-use categories, cultivable land, cropping intensity, seasons, farming types, crops, the Green Revolution and the problems of agriculture follow the 2026-27 NCERT India: People and Economy Ch. 3 (pages shown). NCERT's world shares are mostly for 2017–18, and its figure of 33% irrigation is flagged as outdated. Bihar figures come from the Economic Survey 2024-25. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NCERT India: People and Economy Ch. 3 and the lesson's own tables.",
  "intro": {
    "about": "How India uses its land; the stock of cultivable land and cropping intensity; the kharif, rabi and zaid seasons; irrigated, rainfed, dryland and wetland farming; the main crops – rice, wheat, coarse cereals, pulses, oilseeds, cotton, jute, sugarcane, tea and coffee – with their leading states; the Green Revolution; and the problems of Indian agriculture.",
    "why": "BPSC asks crop-season questions (sugarcane as kharif – 71st q145, keyed; zaid crops – 70th), crop–state links, and Bihar crops (litchi, makhana, 'a 71% share' – 70th re-exam). Mains GS3 asks about agricultural problems and reforms, especially for Bihar.",
    "outcomes": [
      "Name the nine land-use categories and explain the trends",
      "Compute cropping intensity and explain why it matters",
      "Match crops to seasons, conditions and leading states",
      "Explain the Green Revolution and its regional effects",
      "Analyse the main problems of Indian agriculture"
    ]
  },
  "topics": [
    {
      "id": "landuse",
      "title": "1. Land use and cultivable land",
      "source": "NCERT IPE-12 Ch. 3, pp. 21–25",
      "blocks": [
        { "t": "list", "items": [
          "Reporting area (land revenue records) differs from geographical area (Survey of India) (p. 21).",
          "Nine land-use categories: forests (area classified, not actual cover); barren and wasteland; land in non-agricultural uses; permanent pastures (mostly panchayat or government – common property resources); miscellaneous tree crops and groves; culturable wasteland (fallow over 5 years); current fallow (1 year or less); other fallow (1–5 years); net area sown (pp. 21–22).",
          "From 1950–51 to 2019–20, five categories rose – forest, non-agricultural uses (the fastest), pasture, current fallow and net sown area – and four fell: barren land, culturable wasteland, tree crops and other fallow (pp. 23–24).",
          "Common property resources give fodder, fuel and minor forest produce to the landless, marginal farmers and women (p. 24).",
          "Total cultivable land = net sown area + all fallows + culturable wasteland, about 57.7% of the reporting area in 2019–20. Net sown area is 45.6% of the reporting area and 79% of cultivable land (Table 3.1, p. 25).",
          "Cropping intensity = (gross cropped area ÷ net sown area) × 100. High intensity uses scarce land fully and creates rural jobs (p. 25)."
        ] },
        { "t": "tree", "title": "The nine land-use categories", "root": { "text": "Reporting area", "children": [{ "text": "Forests", "note": "classified area" }, { "text": "Not available for cultivation", "children": [{ "text": "Barren and wasteland" }, { "text": "Non-agricultural uses" }] }, { "text": "Other uncultivated land", "children": [{ "text": "Permanent pastures" }, { "text": "Tree crops and groves" }, { "text": "Culturable wasteland", "note": "fallow over 5 years" }] }, { "text": "Fallow land", "children": [{ "text": "Current fallow", "note": "1 year or less" }, { "text": "Other fallow", "note": "1–5 years" }] }, { "text": "Net area sown" }] }, "caption": "NCERT Class 12 India: People and Economy, Ch. 3, pp. 21–22." },
        { "t": "bars", "title": "How much land is farmed?", "unit": "per cent of reporting area, 2019–20", "items": [
          { "label": "Total cultivable land", "parts": [["Share", 57.7]], "note": "57.7%" },
          { "label": "Net sown area", "parts": [["Share", 45.6]], "note": "45.6%" }
        ], "caption": "NCERT Class 12 India: People and Economy, Ch. 3, Table 3.1, p. 25." },
        { "t": "hinglish", "text": "Nayi zameen kam bachi hai – isliye ek hi khet mein saal mein zyada fasal (cropping intensity) zaroori." }
      ]
    },
    {
      "id": "seasons",
      "title": "2. Cropping seasons and types of farming",
      "source": "NCERT IPE-12 Ch. 3, pp. 25–26; BPSC 71st q145",
      "blocks": [
        { "t": "table", "head": ["Season", "Northern states", "Southern states"], "rows": [
          ["Kharif (June–September)", "Rice, cotton, bajra, maize, jowar, tur", "Rice, maize, ragi, jowar, groundnut"],
          ["Rabi (October–March)", "Wheat, gram, rapeseed and mustard, barley", "Rice, maize, ragi, groundnut, jowar"],
          ["Zaid (April–June)", "Vegetables, fruits, fodder", "Rice, vegetables, fodder"]
        ], "caption": "NCERT Table 3.2, p. 25 – in the south the same crop can be grown three times a year if there is moisture" },
        { "t": "list", "items": [
          "Irrigated farming can be protective (spreading water to the most area to save crops) or productive (more water per hectare for high yield) (pp. 25–26).",
          "Rainfed (barani) farming: dryland farming is under 75 cm of rain (ragi, bajra, moong, gram, guar – with moisture conservation); wetland farming has surplus rain (rice, jute, sugarcane, aquaculture – flood and erosion risks) (p. 26)."
        ] },
        { "t": "tree", "title": "Types of farming by water", "root": { "text": "Farming systems", "children": [{ "text": "Irrigated", "children": [{ "text": "Protective", "note": "spread water to save most crops" }, { "text": "Productive", "note": "more water per hectare for high yield" }] }, { "text": "Rainfed (barani)", "children": [{ "text": "Dryland", "note": "under 75 cm; ragi, bajra, gram" }, { "text": "Wetland", "note": "surplus rain; rice, jute, sugarcane" }] }] }, "caption": "NCERT Class 12 India: People and Economy, Ch. 3, pp. 25–26." },
        { "t": "callout", "kind": "exam", "title": "BPSC on seasons", "text": "71st q145 (key): sugarcane is the kharif crop among the options; barley, gram and wheat are rabi (BPSC remark). Sugarcane actually stands 10–18 months, but its spring and monsoon planting is counted as kharif (added). 70th q79 asked which is a zaid crop – NCERT's Table 3.2 lists fodder under zaid; the paper has no key in the library." },
        { "t": "hinglish", "text": "Kharif – barsaat (dhaan, kapas); Rabi – sardi (gehun, chana, sarson); Zaid – garmi (tarbooj, sabzi, chara)." }
      ]
    },
    {
      "id": "crops",
      "title": "3. Major crops",
      "source": "NCERT IPE-12 Ch. 3, pp. 26–34",
      "blocks": [
        { "t": "p", "text": "Foodgrains cover about two-thirds of the total cropped area: cereals about 54% (India makes about 11% of the world's cereals, third after China and the USA) and pulses about 11% (p. 26)." },
        { "t": "table", "head": ["Crop", "Key facts (NCERT)", "Leading states"], "rows": [
          ["Rice", "About a quarter of cropped area; 22.07% of world output, second after China (2018). West Bengal grows aus, aman and boro. Punjab and Haryana took it up after the Green Revolution (1970s)", "West Bengal, UP, Punjab"],
          ["Wheat", "About 14% of cropped area; 12.8% of world output (2017); rabi, mostly irrigated; 85% in the north and centre. Yield over 4,000 kg/ha in Punjab and Haryana; moderate in UP, Rajasthan, Bihar", "UP, MP, Punjab, Haryana, Rajasthan"],
          ["Jowar", "5.3% of cropped area; semi-arid centre and south; fodder in the north", "Maharashtra (over half), Karnataka, MP, AP, Telangana"],
          ["Bajra", "5.2%; hot, dry north-west; hardy", "Rajasthan, Maharashtra, Gujarat, UP, Haryana"],
          ["Maize", "3.6%; food and fodder; grown everywhere except Punjab and the east/north-east; highest yield of the coarse cereals", "Karnataka, MP, Bihar, AP, Telangana, Rajasthan, UP"],
          ["Gram", "2.8%; rabi, rainfed; displaced by wheat after the Green Revolution", "MP, UP, Maharashtra, AP, Telangana, Rajasthan"],
          ["Tur (arhar)", "About 2%; the second pulse; rainfed", "Maharashtra (one-third), UP, Karnataka, Gujarat, MP"],
          ["Oilseeds", "About 14% of cropped area. Groundnut 18.8% of world output, 3.6% of area. Rapeseed and mustard rabi, 2.5%. Soyabean – MP and Maharashtra about 90%", "Groundnut: Gujarat, Rajasthan, TN…; mustard: Rajasthan (one-third)"],
          ["Cotton", "Kharif, semi-arid; second after China; 4.7% of area; needs clear skies at flowering; long-staple 'narma' in the north-west", "Gujarat, Maharashtra, Telangana"],
          ["Jute", "India makes about three-fifths of the world's jute; 0.5% of area", "West Bengal (three-quarters), Bihar, Assam"],
          ["Sugarcane", "Second after Brazil (2018), 19.7% of world output; 2.4% of area; mostly irrigated", "UP (two-fifths), Maharashtra, Karnataka, TN, AP"],
          ["Tea", "Plantations began in the 1840s in Assam; India makes 21.22% of world tea (second after China)", "Assam (over half), West Bengal, Tamil Nadu"],
          ["Coffee", "Mostly arabica; about 3.17% of world output, eighth (2018); Western Ghats highlands", "Karnataka (over two-thirds), Kerala, TN"]
        ], "caption": "NCERT pp. 26–34 (shares are for 2017–18)" },
        { "t": "bars", "title": "Share of total cropped area by crop", "unit": "per cent", "items": [
          { "label": "Rice", "parts": [["Share", 25]], "note": "about a quarter" },
          { "label": "Wheat", "parts": [["Share", 14]], "note": "about 14" },
          { "label": "Jowar", "parts": [["Share", 5.3]], "note": "5.3" },
          { "label": "Bajra", "parts": [["Share", 5.2]], "note": "5.2" },
          { "label": "Maize", "parts": [["Share", 3.6]], "note": "3.6" },
          { "label": "Gram", "parts": [["Share", 2.8]], "note": "2.8" }
        ], "caption": "From the crop table above (NCERT pp. 26–30)." },
        { "t": "callout", "kind": "bihar", "title": "Bihar link", "text": "NCERT names Bihar among the leading maize states, moderate wheat yields, and jute. The Bihar Economic Survey 2024-25 adds: Bihar makes about 85% of India's makhana; rice output rose 21% and wheat 10.7% in 2023-24; maize rose 66.6% between 2020-21 and 2023-24; litchi is centred on Muzaffarpur (see bih-economy). The 70th re-exam asked which product Bihar makes 71% of, and the top litchi and makhana districts – no key in the library." },
        { "t": "hinglish", "text": "Chawal – Bengal, UP, Punjab; gehun – UP; kapas – Gujarat; jute – Bengal; ganna – UP; chai – Assam; coffee – Karnataka; makka – Bihar bhi pramukh." }
      ]
    },
    {
      "id": "development",
      "title": "4. Agricultural development and the Green Revolution",
      "source": "NCERT IPE-12 Ch. 3, pp. 34–36",
      "blocks": [
        { "t": "list", "items": [
          "Before independence, farming was largely subsistence; partition took about a third of the irrigated land. Early strategy: switch to food crops, intensify cropping, extend cultivation. Production stagnated in the late 1950s → the IADP and IAAP programmes. The mid-1960s droughts forced food imports (p. 34).",
          "Green Revolution (mid-1960s): HYV seeds of wheat (Mexico) and rice (Philippines) with fertilisers in irrigated Punjab, Haryana, western UP, AP and Gujarat → self-reliance in foodgrains and growth of agro-industry. At first it was confined to irrigated areas, so regional disparity grew; it spread east and to the centre after the 1970s (p. 36).",
          "1980s: focus on rainfed areas; agro-climatic planning in 1988; diversification into dairy, poultry, horticulture, livestock and aquaculture. 1990s: liberalisation (p. 36).",
          "Results: higher output of rice, wheat, sugarcane, oilseeds and cotton; wider irrigation; fertiliser use up 15 times since the mid-1960s; more pesticides (p. 36).",
          "Schemes: National Mission for Sustainable Agriculture; organic farming through the Paramparagat Krishi Vikas Yojana; the Farmers' Portal (p. 36)."
        ] },
        { "t": "flow", "title": "How Indian agriculture changed after 1947", "nodes": [
          { "id": "n0", "text": "Partition takes about a third of the irrigated land", "kind": "start" },
          { "id": "n1", "text": "Late 1950s stagnation → IADP and IAAP" },
          { "id": "n2", "text": "Mid-1960s droughts force food imports" },
          { "id": "n3", "text": "Green Revolution: HYV wheat and rice in irrigated Punjab, Haryana, western UP" },
          { "id": "n4", "text": "1980s: rainfed areas, agro-climatic planning (1988), diversification" },
          { "id": "n5", "text": "1990s: liberalisation", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"],
          ["n4", "n5"]
        ], "caption": "NCERT Class 12 India: People and Economy, Ch. 3, pp. 34–36." },
        { "t": "hinglish", "text": "Harit kranti – HYV beej + khaad + sinchai; Punjab-Haryana mein pehle, Bihar jaise poorvi rajyon mein baad mein aur kam." }
      ]
    },
    {
      "id": "problems",
      "title": "5. Problems of Indian agriculture",
      "source": "NCERT IPE-12 Ch. 3, pp. 37–38",
      "blocks": [
        { "t": "list", "items": [
          "Dependence on an erratic monsoon – NCERT says irrigation covers only about 33% of cultivated area; there are droughts in dry areas and flash floods (Maharashtra, Gujarat, Rajasthan 2006 and 2017) (p. 37).",
          "Low productivity compared with the USA, Russia and Japan; low labour productivity; low yields on dryland (p. 37).",
          "Expensive inputs → borrowing and indebtedness of small and marginal farmers, and farmer suicides (p. 37).",
          "Weak land reforms – the Zamindari system was the most exploitative of the British revenue systems (with Mahalwari and Ryotwari); post-independence reforms lacked political will (p. 37).",
          "Small, fragmented holdings; consolidation is needed again (pp. 37–38).",
          "Lack of commercialisation (subsistence farming) and vast underemployment – 4–8 months of seasonal unemployment in unirrigated tracts (p. 38)."
        ] },
        { "t": "tree", "title": "Problems of Indian agriculture", "root": { "text": "Problems", "children": [{ "text": "Erratic monsoon", "note": "droughts and floods" }, { "text": "Low productivity", "note": "land and labour" }, { "text": "Costly inputs", "note": "debt of small farmers" }, { "text": "Weak land reforms", "note": "legacy of Zamindari" }, { "text": "Small, fragmented holdings" }, { "text": "Low commercialisation and underemployment", "note": "4–8 idle months in dry tracts" }] }, "caption": "NCERT Class 12 India: People and Economy, Ch. 3, pp. 37–38." },
        { "t": "callout", "kind": "warn", "title": "Outdated NCERT figure", "text": "The 'about 33% irrigated' figure is old. Ministry of Agriculture data show net irrigated area at about 55% of net sown area (2020-21 – added). The average holding fell to 1.08 ha (Agriculture Census 2015-16 – added). Use the latest data in Mains." },
        { "t": "callout", "kind": "bihar", "title": "Bihar link", "text": "Bihar's farm problems are typical: very small holdings, floods in the north and droughts in the south, low mechanisation and credit (CD ratio about 56%), and weak marketing after the APMC Act was repealed in 2006 (added). Bihar's Agriculture Road Maps and the Krishi Input Subsidy respond to these (see bih-economy, bih-schemes)." },
        { "t": "hinglish", "text": "Samasya: mansoon par nirbharta, chhote khet, karz, kam utpadakta, bhoomi sudhar adhoora, chhupi berozgari." }
      ]
    },
    {
      "id": "traps",
      "title": "6. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'Current fallow is land left for 1–5 years' → Current fallow is 1 year or less; other fallow is 1–5 years.",
          "'Culturable wasteland is barren land' → It is land fallow for over 5 years that could be farmed.",
          "'Sugarcane is a rabi crop' → BPSC 71st keyed sugarcane as kharif among the options.",
          "'The Green Revolution began in Bihar and Bengal' → It began in irrigated Punjab, Haryana, western UP, AP and Gujarat.",
          "'Cropping intensity = net ÷ gross' → It is gross cropped area ÷ net sown area × 100.",
          "'Dryland farming is above 75 cm of rain' → Dryland is under 75 cm."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks land-use categories, kharif–rabi–zaid crops, leading states, the Green Revolution and Bihar's crops such as makhana, litchi and maize." },
        { "t": "hinglish", "text": "Kharif = June–Sept (dhaan), Rabi = Oct–March (gehun), Zaid = April–June (sabzi, chara). Cropping intensity = GCA/NSA × 100." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Culturable wasteland: fallow over 5 years; current fallow: 1 year or less; other fallow: 1–5 years",
      "Cropping intensity = GCA ÷ NSA × 100",
      "Kharif June–September; rabi October–March; zaid April–June (fodder, vegetables)",
      "Rice: West Bengal, UP, Punjab; wheat: UP; jowar: Maharashtra; bajra: Rajasthan; maize includes Bihar",
      "Cotton second after China; jute about 60% of world output (West Bengal three-quarters); sugarcane UP two-fifths; tea Assam; coffee Karnataka",
      "Green Revolution: wheat HYV from Mexico, rice from the Philippines; agro-climatic planning 1988",
      "Net sown area is 45.6% of the reporting area and 79% of cultivable land (NCERT Table 3.1, 2019–20).",
      "Dryland farming is in areas with under 75 cm of rain (NCERT p. 26)."
    ],
    "mains": [
      "Discuss the impact of the Green Revolution on regional disparities in Indian agriculture.",
      "Examine the problems of small and marginal farmers in Bihar and suggest solutions.",
      "Why is crop diversification important for India's agriculture?"
    ],
    "pyqIds": ["71stcceprelims-q145", "70thcceprelims-q79", "70thcceprelimsreexam-q34", "70thcceprelimsreexam-q77", "70thcceprelimsreexam-q122", "70thcceprelims-q146"],
    "note": "71st q145 has an official key. The 70th and 70th re-exam questions (zaid crop, a 71% production share, litchi and makhana districts, land types in the Amarkosha) have no key in the library."
  },
  "summary": {
    "points": [
      "Land is fixed; non-agricultural use grows fastest, so intensifying cropping is essential.",
      "Three seasons in the north; a continuous growing season in the south where moisture allows.",
      "Each crop has a typical climate, soil and leading states.",
      "The Green Revolution brought food self-reliance but regional and ecological imbalance.",
      "The core problems are monsoon dependence, small holdings, debt and low productivity.",
      "The Green Revolution raised output but widened regional gaps because it began only in irrigated areas."
    ],
    "dates": [["1840s", "Tea plantations in Assam"], ["Mid-1960s", "Green Revolution (HYV)"], ["1988", "Agro-climatic planning"], ["1990s", "Liberalisation of agriculture"]],
    "terms": [["Net sown area", "Land actually sown in a year"], ["Gross cropped area", "Net sown area counted once for each crop grown"], ["Barani", "Rainfed farming"], ["HYV", "High-yielding variety seeds"], ["CPR", "Common property resource"], ["Cropping intensity", "Gross cropped area ÷ net sown area × 100"], ["Protective irrigation", "Spreading water to save crops over the largest area"]],
    "memory": ["'KRZ' – Kharif rains, Rabi winter, Zaid summer", "'UP leads wheat and sugarcane'", "Current ≤1 yr; other 1–5; culturable >5"]
  },
  "practice": [
    { "id": "geoag-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "Land left uncultivated for more than five years is classified as:", "options": ["Current fallow", "Other fallow", "Culturable wasteland", "Barren land"], "answer": 2, "explain": "NCERT p. 22." },
    { "id": "geoag-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which state produces more than half of India's jowar?", "options": ["Karnataka", "Maharashtra", "Madhya Pradesh", "Rajasthan"], "answer": 1, "explain": "NCERT p. 28." },
    { "id": "geoag-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which are rabi crops in northern India? (Select all that apply)", "options": ["Wheat", "Gram", "Cotton", "Mustard"], "answer": [0, 1, 3], "explain": "Cotton is kharif (NCERT Table 3.2)." },
    { "id": "geoag-p4", "type": "match", "label": "Practice (AI-generated)", "q": "Match the crop with its leading state:\nA. Coffee  B. Tea  C. Jute  D. Soyabean\n1. Assam  2. Karnataka  3. Madhya Pradesh  4. West Bengal", "options": ["A-2, B-1, C-4, D-3", "A-1, B-2, C-4, D-3", "A-2, B-4, C-1, D-3", "A-3, B-1, C-4, D-2"], "answer": 0, "explain": "NCERT pp. 30–34." },
    { "id": "geoag-p5", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The Green Revolution was first introduced in rainfed eastern India.", "answer": false, "explain": "It started in irrigated Punjab, Haryana, western UP, AP and Gujarat (NCERT p. 36)." },
    { "id": "geoag-p6", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): High cropping intensity suits India.\nReason (R): India is land-scarce but labour-abundant.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT p. 25." },
    { "id": "geoag-p7", "type": "short", "label": "Practice (AI-generated)", "q": "Distinguish protective and productive irrigation. (2 lines)", "modelAnswer": "Protective irrigation supplements rain to save crops over the widest area; productive irrigation gives enough water per hectare during the season to achieve high yields, using more water per unit area (NCERT pp. 25–26)." },
    { "id": "geoag-p8", "type": "mains", "label": "Practice (AI-generated)", "q": "Critically examine the problems of Indian agriculture with special reference to Bihar. (250 words)", "points": ["Monsoon dependence, floods and drought", "Low productivity", "Small fragmented holdings", "Credit and indebtedness", "Weak land reforms", "Underemployment", "Bihar: makhana and maize potential; road maps; solutions"] },
    { "id": "geoag-p9", "type": "mcq", "label": "Practice (AI-generated)", "q": "Land left fallow for one year or less is called:", "options": ["Current fallow", "Other fallow", "Culturable wasteland", "Barren land"], "answer": 0, "explain": "NCERT pp. 21–22." },
    { "id": "geoag-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which crop covers about a quarter of India's total cropped area?", "options": ["Rice", "Wheat", "Jowar", "Maize"], "answer": 0, "explain": "NCERT p. 27." },
    { "id": "geoag-p11", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Wetland farming suits rice, jute and sugarcane.", "answer": true, "explain": "NCERT p. 26." }
  ],
  "flashcards": [
    { "q": "Cropping intensity formula?", "a": "GCA ÷ NSA × 100" },
    { "q": "Current fallow?", "a": "Uncultivated 1 year or less" },
    { "q": "Zaid season?", "a": "April–June (vegetables, fruits, fodder)" },
    { "q": "Three rice crops of West Bengal?", "a": "Aus, aman, boro" },
    { "q": "Leading wheat state?", "a": "Uttar Pradesh" },
    { "q": "Long-staple cotton of the north-west?", "a": "Narma" },
    { "q": "India's share of world jute?", "a": "About three-fifths" },
    { "q": "Tea plantations began?", "a": "1840s, Assam" },
    { "q": "Coffee variety India mostly grows?", "a": "Arabica" },
    { "q": "HYV wheat came from?", "a": "Mexico (rice from the Philippines)" },
    { "q": "Agro-climatic planning began?", "a": "1988" },
    { "q": "Sugarcane season per BPSC 71st key?", "a": "Kharif" },
    { "q": "Net sown area share of reporting area (2019–20)?", "a": "45.6%" },
    { "q": "Dryland rainfall limit?", "a": "Under 75 cm" },
    { "q": "Zaid season months?", "a": "April–June" },
    { "q": "Green Revolution began where?", "a": "Irrigated Punjab, Haryana, western UP" }
  ]
});
