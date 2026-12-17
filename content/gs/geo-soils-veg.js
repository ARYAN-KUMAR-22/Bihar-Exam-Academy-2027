/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/geo-soils-veg.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "geo-soils-veg",
  "subjectId": "geography",
  "unitId": "geo-u2",
  "title": "Soils, vegetation and wildlife",
  "status": "complete",
  "estMinutes": 110,
  "sources": [
    { "label": "NCERT Class 10 – Contemporary India II, Ch. 1 \"Resources and Development\" (soils, pp. 6–10)", "path": "02_NCERT_Books/English/Geography/Class 10 - Contemporary India II/Chapter 01.pdf" },
    { "label": "NCERT Class 11 – India: Physical Environment, Ch. 5 \"Natural Vegetation\" (book pp. 42–50)", "path": "02_NCERT_Books/English/Geography/Class 11 - India Physical Environment/Chapter 05.pdf" },
    { "label": "BPSC 69th and 71st CCE Prelims (keys)", "path": "01_Previous_Year_Papers/Prelims/71st CCE 2025 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "The rationalised Class 11 book dropped its soils chapter, so soils follow NCERT Class 10 Ch. 1. Forest types, wetlands, mangroves, forest policy, social forestry, wildlife conservation, biosphere reserves, Project Tiger and Project Elephant follow the 2026-27 India: Physical Environment Ch. 5 (pages shown). NCERT's Ramsar count (2 sites) and its national park and sanctuary numbers are out of date – current figures are added and marked. ISFR 2023 facts come from BPSC's 71st key. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NCERT Class 10 Ch. 1 and India: Physical Environment Ch. 5.",
  "intro": {
    "about": "India's soils (alluvial, black, red and yellow, laterite, arid, forest), soil erosion and conservation; its natural vegetation (tropical evergreen, deciduous, thorn, montane, littoral and swamp forests, mangroves, wetlands); forest policy and social forestry; and wildlife conservation – the Wildlife Act, national parks, biosphere reserves, Project Tiger and Project Elephant.",
    "why": "BPSC regularly asks about forests and wildlife: ISFR 2023 (71st q38, keyed), MISHTI, LiFE and other green initiatives (71st q46), Kanha (71st q112), the Temperate Forest Research Centre (71st q111), the Gulf of Mannar (69th q93), Ntangki (69th q47); plus soil types for agriculture questions. Mains asks about soil erosion and forest conservation.",
    "outcomes": [
      "Classify Indian soils with their regions, properties and crops",
      "Explain soil erosion types and conservation methods",
      "Describe the five forest types with rainfall, regions and species",
      "Know wetlands, mangroves, forest policy goals and social forestry",
      "List biosphere reserves and the main wildlife-conservation projects"
    ]
  },
  "topics": [
    {
      "id": "soils",
      "title": "1. Soils of India",
      "source": "NCERT Class 10 Ch. 1, pp. 6–10",
      "blocks": [
        { "t": "p", "text": "Soil forms over millions of years from parent rock under the influence of relief, climate, vegetation, organisms and time; a few centimetres take millions of years. A soil profile has topsoil, subsoil, a substratum of weathered parent rock, and unweathered bedrock (pp. 6–7)." },
        { "t": "flow", "title": "A soil profile, top to bottom", "nodes": [
          { "id": "n0", "text": "Topsoil: humus and fine particles", "kind": "start" },
          { "id": "n1", "text": "Subsoil: weathered material, less humus" },
          { "id": "n2", "text": "Substratum: weathered parent rock" },
          { "id": "n3", "text": "Bedrock: unweathered rock", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "NCERT Class 10 Contemporary India II, Ch. 1, pp. 6–7." },
        { "t": "table", "head": ["Soil", "Regions", "Properties and crops"], "rows": [
          ["Alluvial", "The whole northern plain (Indus, Ganga, Brahmaputra), a corridor into Rajasthan and Gujarat, east-coast deltas", "The most widespread. Bangar (old, kankar nodules) and Khadar (new, finer, more fertile); coarse in the piedmont (Duars, Chos, Terai). Rich in potash, phosphoric acid and lime – sugarcane, paddy, wheat, pulses"],
          ["Black (regur, black cotton)", "Deccan trap (basalt) – Maharashtra, Saurashtra, Malwa, MP, Chhattisgarh; Godavari and Krishna valleys", "Fine clay; holds moisture; rich in calcium carbonate, magnesium, potash and lime; poor in phosphorus; cracks deeply in summer (self-aerating); sticky when wet – cotton"],
          ["Red and yellow", "Eastern and southern Deccan; Odisha, Chhattisgarh, southern middle Ganga plain, Western Ghats piedmont", "On crystalline igneous rocks in low rainfall; red from diffused iron, yellow when hydrated"],
          ["Laterite", "Southern states, the Western Ghats of Maharashtra, Odisha, parts of West Bengal, the north-east", "'Later' = brick; intense leaching under alternate wet and dry seasons; acidic (pH below 6), nutrient-poor. Tea and coffee with conservation (Karnataka, Kerala, Tamil Nadu); cashew (red laterite – TN, AP, Kerala)"],
          ["Arid", "Western Rajasthan", "Red to brown, sandy, saline; little humus; a kankar layer lower down blocks infiltration; cultivable with irrigation"],
          ["Forest (mountain)", "Hills and mountains", "Loamy on valley sides, coarse on upper slopes; acidic with low humus in snowy areas; fertile on terraces and fans"]
        ], "caption": "NCERT Class 10, pp. 7–10" },
        { "t": "tree", "title": "Soils of India at a glance", "root": { "text": "Indian soils", "children": [{ "text": "Alluvial", "note": "northern plain, deltas; most widespread", "children": [{ "text": "Bangar", "note": "old, kankar" }, { "text": "Khadar", "note": "new, more fertile" }] }, { "text": "Black (regur)", "note": "Deccan trap; holds moisture; cotton" }, { "text": "Red and yellow", "note": "crystalline rocks; iron gives the colour" }, { "text": "Laterite", "note": "heavy leaching; acidic; tea, coffee" }, { "text": "Arid", "note": "sandy, saline; Rajasthan" }, { "text": "Forest", "note": "hill slopes" }] }, "caption": "NCERT Class 10 Contemporary India II, Ch. 1, pp. 7–10." },
        { "t": "tree", "title": "Soil erosion and its cures", "root": { "text": "Soil erosion", "children": [{ "text": "Kinds", "note": "gully (Chambal ravines), sheet, wind" }, { "text": "Cures", "note": "contour ploughing, terraces, strip cropping, shelter belts" }] }, "caption": "NCERT Class 10 Contemporary India II, Ch. 1, p. 10." },
        { "t": "list", "items": [
          "Erosion: gully erosion (bad lands – the Chambal ravines), sheet erosion, wind erosion; also deforestation, over-grazing, mining and wrong ploughing (p. 10).",
          "Conservation: contour ploughing; terrace farming (western and central Himalaya); strip cropping; shelter belts (which stabilise dunes in western India) (p. 10)."
        ] },
        { "t": "callout", "kind": "bihar", "title": "Bihar link", "text": "Bihar is mostly alluvial – Khadar in the north, Bhangar in the south. The tal lands of Mokama–Barahiya have heavy clay. The southern fringe has red and yellow soils (see bih-geography)." },
        { "t": "hinglish", "text": "Jalodh – uttari maidan, gehun-dhaan; kaali (regur) – Deccan trap, kapas; laterite – bhari barish se dhulai, chai-coffee-kaju; registani – Rajasthan." }
      ]
    },
    {
      "id": "forests",
      "title": "2. Forest types",
      "source": "NCERT IPE Ch. 5, pp. 42–46",
      "blocks": [
        { "t": "table", "head": ["Forest type", "Rainfall / conditions", "Regions", "Species"], "rows": [
          ["Tropical evergreen", "Over 200 cm; above 22°C", "Western slopes of the Western Ghats, north-east hills, Andaman & Nicobar", "Rosewood, mahogany, aini, ebony; layered, 60 m tall, green all year"],
          ["Semi-evergreen", "Less rainy parts of these regions", "Same", "White cedar, hollock, kail"],
          ["Moist deciduous", "100–200 cm", "North-east Himalayan foothills, eastern slopes of the Western Ghats, Odisha", "Teak, sal, shisham, hurra, mahua, amla, semul, kusum, sandalwood"],
          ["Dry deciduous", "70–100 cm", "Rainier Peninsula, plains of UP and Bihar", "Tendu, palas, amaltas, bel, khair, axlewood; parkland landscape"],
          ["Tropical thorn", "Under 50 cm", "South-west Punjab, Haryana, Rajasthan, Gujarat, MP, UP", "Babool, ber, wild date palm, khair, neem, khejri, palas; tussocky grass"],
          ["Montane – Himalayan", "Changes with altitude", "Foothill deciduous → wet temperate (1,000–2,000 m: oak, chestnut) → chir pine (1,500–1,750 m) → deodar, chinar, walnut → blue pine and spruce (2,225–3,048 m) → alpine (3,000–4,000 m: silver fir, juniper, birch, rhododendron) → tundra mosses and lichens", "Transhumance by Gujjars, Bakarwals, Bhotiyas, Gaddis"],
          ["Montane – southern", "Temperate above, subtropical below", "Western Ghats, Vindhyas, Nilgiris; Satpura, Maikal", "'Sholas' in the Nilgiri, Anaimalai and Palani hills; magnolia, laurel, cinchona, wattle"],
          ["Littoral and swamp", "Wetlands and coasts", "Mangroves – Sundarbans, Andaman & Nicobar, Mahanadi, Godavari and Krishna deltas", "Salt-tolerant plants"]
        ], "caption": "NCERT pp. 42–46" },
        { "t": "bars", "title": "Rainfall that each forest type needs", "unit": "cm a year (boundary of the range)", "items": [
          { "label": "Tropical evergreen", "parts": [["Rainfall", 200]], "note": "over 200" },
          { "label": "Moist deciduous", "parts": [["Rainfall", 100]], "note": "100–200" },
          { "label": "Dry deciduous", "parts": [["Rainfall", 70]], "note": "70–100" },
          { "label": "Tropical thorn", "parts": [["Rainfall", 50]], "note": "under 50" }
        ], "caption": "NCERT Class 11 India: Physical Environment, Ch. 5, pp. 42–44. For thorn forest the bar shows its upper limit." },
        { "t": "list", "items": [
          "Tropical deciduous (monsoon) forests are the most widespread in India (p. 44).",
          "The British replaced oak in Garhwal and Kumaon with chir pine for railway sleepers and cleared forest for tea, rubber and coffee (p. 44).",
          "Wetlands cover 3.9 million ha, about 70% of it under paddy, in eight categories – from Deccan reservoirs to Andaman mangroves (p. 45).",
          "Mangroves cover 4,992 sq km – 7% of the world's (p. 46)."
        ] },
        { "t": "flow", "title": "Himalayan vegetation as you climb", "nodes": [
          { "id": "n0", "text": "Foothills: deciduous forest", "kind": "start" },
          { "id": "n1", "text": "1,000–2,000 m: wet temperate (oak, chestnut)" },
          { "id": "n2", "text": "1,500–1,750 m: chir pine" },
          { "id": "n3", "text": "Deodar, chinar, walnut" },
          { "id": "n4", "text": "2,225–3,048 m: blue pine and spruce" },
          { "id": "n5", "text": "3,000–4,000 m: alpine (silver fir, juniper, birch, rhododendron)" },
          { "id": "n6", "text": "Tundra: mosses and lichens", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"],
          ["n4", "n5"],
          ["n5", "n6"]
        ], "caption": "NCERT Class 11 India: Physical Environment, Ch. 5, p. 45." },
        { "t": "callout", "kind": "warn", "title": "NCERT's Ramsar count is outdated", "text": "NCERT names only two Ramsar sites, Chilika and Keoladeo (the first, 1981). India now has over 90 Ramsar sites, Tamil Nadu has the most, and Bihar's include Kanwar Jheel and the Nagi and Nakti sanctuaries (added – check the latest count)." },
        { "t": "hinglish", "text": "Sabse vyapak – ushnakatibandhiya parnpaati (mansooni) van; Bihar ke maidan – shushk parnpaati; Shola – Nilgiri; mangrove – Sundarban." }
      ]
    },
    {
      "id": "policy",
      "title": "3. Forest conservation and social forestry",
      "source": "NCERT IPE Ch. 5, pp. 46–47; BPSC 71st q38, q46",
      "blocks": [
        { "t": "list", "items": [
          "Forest policy was adopted in 1952 and modified in 1988. Goals: bring 33% of the area under forest; ecological stability; conserve biodiversity; check erosion, desertification, floods and drought; social forestry and afforestation; productive forests for rural needs; a people's movement involving women (p. 46).",
          "Tribal communities depend on forests; they should be made growers of minor forest produce, not just collectors (p. 46).",
          "Social forestry (National Commission on Agriculture, 1976) has three categories: urban forestry; rural forestry (agro-forestry and community forestry); and farm forestry (trees on farm land, with free seedlings) (pp. 46–47)."
        ] },
        { "t": "tree", "title": "Social forestry", "root": { "text": "Social forestry (NCA, 1976)", "children": [{ "text": "Urban forestry", "note": "trees in and around towns" }, { "text": "Rural forestry", "children": [{ "text": "Agro-forestry" }, { "text": "Community forestry" }] }, { "text": "Farm forestry", "note": "trees on farm land; free seedlings" }] }, "caption": "NCERT Class 11 India: Physical Environment, Ch. 5, pp. 46–47." },
        { "t": "bars", "title": "Forest and tree cover, ISFR 2023", "unit": "per cent of India's area", "items": [
          { "label": "Forest cover", "parts": [["Cover", 21.8]], "note": "about 21.8" },
          { "label": "Tree cover", "parts": [["Cover", 3.4]], "note": "about 3.4" },
          { "label": "Target (1988 policy)", "parts": [["Cover", 33]], "note": "33" }
        ], "caption": "ISFR 2023 (added); policy target from NCERT p. 46." },
        { "t": "callout", "kind": "exam", "title": "BPSC 71st (official keys)", "text": "q38 – ISFR 2023: the maximum tree cover is in Maharashtra, followed by Rajasthan and Uttar Pradesh (the keyed statement). q46 matches: PAT – reduce emissions in energy-intensive industries; MISHTI (mangroves) – Union Budget 2023-24; LiFE – launched at COP26, Glasgow, November 2021; NCAP – launched 2019 as a national strategy. q111: the Temperate Forest Research Centre is at Shimla." },
        { "t": "callout", "kind": "source", "title": "ISFR 2023 headline figures (added)", "text": "Forest and tree cover is about 25.2% of India's area (forest about 21.8%, tree cover about 3.4%) – so the option claiming '15%' is wrong. Madhya Pradesh has the largest forest cover, then Arunachal Pradesh and Chhattisgarh." },
        { "t": "hinglish", "text": "Van niti 1988 – 33% kshetra van; samajik vaniki – shahri, gramin (krishi-vaniki, samudayik), khet vaniki." }
      ]
    },
    {
      "id": "wildlife",
      "title": "4. Wildlife conservation",
      "source": "NCERT IPE Ch. 5, pp. 47–50; BPSC keys",
      "blocks": [
        { "t": "list", "items": [
          "India has 4–5% of the world's known plant and animal species. Causes of decline: industrial exploitation, clearing land, lopping and grazing, hunting and poaching, forest fires (p. 47).",
          "The Wildlife (Protection) Act 1972 protects scheduled species and gives legal backing to national parks, sanctuaries and closed areas; it was strengthened in 1991. NCERT counts 107 national parks and 573 sanctuaries (pp. 47–48).",
          "Biosphere reserves come under UNESCO's Man and Biosphere programme. India has 18: Nilgiri (1986, first), Nanda Devi, Nokrek, Manas, Sundarban, Gulf of Mannar, Great Nicobar, Similipal, Dibru-Saikhowa, Dehang Debang, Pachmarhi, Khangchendzonga, Agasthyamalai, Achanakmar-Amarkantak, Kachchh (the largest – added), Cold Desert, Seshachalam and Panna (2011, the latest) (p. 48).",
          "Project Tiger (1973): began with 9 reserves (16,339 sq km) and now has 58 reserves (84,487 sq km of core habitat) in 18 states. Tigers rose from 1,411 (2006) to 3,682 (2023) – over 75% of the world's tigers (p. 50).",
          "Project Elephant (1992) operates in 18 states. Others include crocodile breeding and Project Hangul (p. 50)."
        ] },
        { "t": "bars", "title": "Tiger numbers in India", "unit": "tigers", "items": [
          { "label": "2006", "parts": [["Tigers", 1411]], "note": "1,411" },
          { "label": "2023", "parts": [["Tigers", 3682]], "note": "3,682" }
        ], "caption": "NCERT Class 11 India: Physical Environment, Ch. 5, p. 50." },
        { "t": "timeline", "items": [
          ["1972", "Wildlife (Protection) Act"],
          ["1973", "Project Tiger begins with 9 reserves"],
          ["1986", "Nilgiri, the first biosphere reserve"],
          ["1988", "Forest policy revised"],
          ["1992", "Project Elephant"],
          ["2011", "Panna, the latest biosphere reserve"]
        ], "caption": "NCERT Class 11 India: Physical Environment, Ch. 5, pp. 46–50." },
        { "t": "callout", "kind": "exam", "title": "BPSC keyed questions", "text": "71st q112: Kanha National Park is in Madhya Pradesh. 69th q93: the Gulf of Mannar Biosphere Reserve (21 islands, coral, seagrass, mangroves) is the world's richest marine-biodiversity region of its kind. 69th q47: captive-bred Asian giant tortoises were released into Ntangki National Park (Nagaland)." },
        { "t": "callout", "kind": "warn", "title": "Counts change", "text": "NCERT's 107 national parks and 573 sanctuaries are older counts; the protected-area network has since grown (about 106 national parks and over 570 sanctuaries, plus conservation and community reserves – added). Quote the latest ENVIS/MoEFCC numbers in the exam." },
        { "t": "hinglish", "text": "Project Tiger 1973, Elephant 1992; pehla biosphere reserve Nilgiri 1986; Bharat mein duniya ke 75%+ baagh." }
      ]
    },
    {
      "id": "traps",
      "title": "5. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'Black soil is rich in phosphorus' → It is poor in phosphorus but rich in lime, potash and magnesium.",
          "'Laterite is alkaline' → It is acidic (pH below 6) from heavy leaching.",
          "'Evergreen forests are the most widespread' → Tropical deciduous (monsoon) forests are.",
          "'Bangar is new alluvium' → Bangar is old; Khadar is new.",
          "'The first biosphere reserve was Sundarban' → It was Nilgiri, 1986.",
          "'Forest cover is about 33%' → 33% is the policy target; forest plus tree cover is about 25%."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks soil properties and crops, forest types by rainfall, social forestry, ISFR figures, biosphere reserves and Project Tiger." },
        { "t": "hinglish", "text": "Kali mitti – kapas, phosphorus kam. Laterite – acidic. Monsoon (deciduous) van sabse zyada. Nilgiri pehla biosphere reserve." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Alluvial the most widespread; black (regur) – Deccan trap, cotton, poor in phosphorus; laterite – leaching, acidic, tea, coffee, cashew",
      "Gully erosion → ravines (Chambal); contour ploughing, terraces, strip cropping, shelter belts",
      "Evergreen over 200 cm; moist deciduous 100–200 cm; dry deciduous 70–100 cm; thorn under 50 cm",
      "Sholas in the Nilgiris; mangroves 4,992 sq km (7% of the world); wetlands 3.9 million ha",
      "Forest policy 1952/1988 – 33% target; social forestry categories (NCA 1976)",
      "Wildlife Act 1972; Project Tiger 1973 (58 reserves, 3,682 tigers in 2023); Project Elephant 1992; 18 biosphere reserves",
      "Tiger numbers rose from 1,411 (2006) to 3,682 (2023) (NCERT IPE p. 50).",
      "Mangroves in India cover 4,992 sq km, 7% of the world's (NCERT IPE p. 46)."
    ],
    "mains": [
      "Describe the major soil types of India and their agricultural significance.",
      "Explain the causes of soil erosion and suggest conservation measures for Bihar.",
      "Evaluate India's forest and wildlife conservation policies."
    ],
    "pyqIds": ["71stcceprelims-q38", "71stcceprelims-q46", "71stcceprelims-q111", "71stcceprelims-q112", "69thcceprelims-q93", "69thcceprelims-q47", "70thcceprelims-q146"],
    "note": "All 71st and 69th questions listed have official keys. 70th q146 (land types in the Amarkosha) has no key in the library."
  },
  "summary": {
    "points": [
      "Soils reflect parent rock and climate: alluvial plains, a black Deccan, red and laterite in the south and east, arid in the west.",
      "Rainfall decides forest type – evergreen, deciduous, thorn – and altitude adds montane zones.",
      "Wetlands and mangroves are rich but threatened habitats.",
      "Policy (1988), social forestry, the 1972 Act, biosphere reserves and the species projects form India's conservation strategy.",
      "Each forest type tracks rainfall: evergreen above 200 cm, thorn below 50 cm."
    ],
    "dates": [["1952 / 1988", "National Forest Policy / revised"], ["1972", "Wildlife (Protection) Act"], ["1973", "Project Tiger"], ["1976", "National Commission on Agriculture – social forestry"], ["1986", "Nilgiri – first biosphere reserve"], ["1992", "Project Elephant"]],
    "terms": [["Regur", "Black cotton soil"], ["Kankar", "Calcium nodules in older alluvium and arid soils"], ["Leaching", "Washing down of nutrients by heavy rain"], ["Shola", "Temperate forest patch of the southern hills"], ["Transhumance", "Seasonal movement of herders with livestock"], ["Agro-forestry", "Trees and crops on the same land"], ["Regur", "Black cotton soil formed from Deccan basalt"], ["Farm forestry", "Trees grown on farm land with free seedlings"]],
    "memory": ["'200-100-70-50' = evergreen, moist, dry, thorn rainfall limits", "'Tiger 73, Elephant 92, Act 72'", "200-100-70-50 cm: evergreen to thorn"]
  },
  "practice": [
    { "id": "geosv-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which soil is formed from Deccan trap basalt?", "options": ["Laterite", "Black", "Red", "Alluvial"], "answer": 1, "explain": "NCERT Class 10, p. 7." },
    { "id": "geosv-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "'Sholas' are found in which region?", "options": ["Himalayan foothills", "Nilgiri, Anaimalai and Palani hills", "Sundarbans", "Thar desert"], "answer": 1, "explain": "NCERT IPE p. 45." },
    { "id": "geosv-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which statements about laterite soils are correct? (Select all that apply)", "options": ["They result from intense leaching", "They are acidic", "They are rich in nutrients", "With conservation they suit tea and coffee"], "answer": [0, 1, 3], "explain": "They are generally nutrient-deficient (NCERT Class 10, p. 9)." },
    { "id": "geosv-p4", "type": "match", "label": "Practice (AI-generated)", "q": "Match forest type with annual rainfall:\nA. Evergreen  B. Moist deciduous  C. Dry deciduous  D. Thorn\n1. Under 50 cm  2. 70–100 cm  3. 100–200 cm  4. Over 200 cm", "options": ["A-4, B-3, C-2, D-1", "A-3, B-4, C-2, D-1", "A-4, B-2, C-3, D-1", "A-4, B-3, C-1, D-2"], "answer": 0, "explain": "NCERT IPE pp. 42–44." },
    { "id": "geosv-p5", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Black soils are rich in phosphorus.", "answer": false, "explain": "They are generally poor in phosphoric content (NCERT Class 10, p. 9)." },
    { "id": "geosv-p6", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): Black soils need little irrigation for cotton.\nReason (R): Their fine clay holds moisture for long periods.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT Class 10, pp. 7–9." },
    { "id": "geosv-p7", "type": "short", "label": "Practice (AI-generated)", "q": "Name the three categories of social forestry. (1 line)", "modelAnswer": "Urban forestry, rural forestry (agro-forestry and community forestry) and farm forestry – National Commission on Agriculture, 1976 (NCERT IPE pp. 46–47)." },
    { "id": "geosv-p8", "type": "mains", "label": "Practice (AI-generated)", "q": "Discuss the distribution of forest types in India and the threats they face. (250 words)", "points": ["Rainfall-based zones", "Montane zonation", "Mangroves and wetlands", "Threats – clearing, grazing, fire, mining", "Policy 1988 and social forestry", "ISFR trends", "Community participation (JFM, FRA)"] },
    { "id": "geosv-p9", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which forest type grows where annual rainfall is 70–100 cm?", "options": ["Dry deciduous", "Moist deciduous", "Tropical evergreen", "Tropical thorn"], "answer": 0, "explain": "NCERT IPE p. 44." },
    { "id": "geosv-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which is the correct order of a soil profile from the surface down?", "options": ["Topsoil, subsoil, substratum, bedrock", "Subsoil, topsoil, bedrock, substratum", "Bedrock, substratum, subsoil, topsoil", "Topsoil, substratum, subsoil, bedrock"], "answer": 0, "explain": "NCERT Class 10 Ch. 1, pp. 6–7." },
    { "id": "geosv-p11", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Project Tiger began in 1973 with 9 reserves.", "answer": true, "explain": "NCERT IPE p. 50." }
  ],
  "flashcards": [
    { "q": "Most widespread soil of India?", "a": "Alluvial" },
    { "q": "Old vs new alluvium?", "a": "Bangar (old, kankar) vs Khadar (new, fertile)" },
    { "q": "Black soil is poor in?", "a": "Phosphorus" },
    { "q": "Laterite comes from the Latin for?", "a": "'Later' = brick" },
    { "q": "Bad lands of the Chambal are called?", "a": "Ravines" },
    { "q": "Most widespread forest type?", "a": "Tropical deciduous (monsoon)" },
    { "q": "India's share of world mangroves?", "a": "About 7% (4,992 sq km)" },
    { "q": "Forest cover target of the 1988 policy?", "a": "33%" },
    { "q": "First biosphere reserve?", "a": "Nilgiri (1986)" },
    { "q": "Tiger count in 2023?", "a": "3,682" },
    { "q": "Kanha National Park state?", "a": "Madhya Pradesh (71st key)" },
    { "q": "Temperate Forest Research Centre?", "a": "Shimla (71st key)" },
    { "q": "Maximum tree cover (ISFR 2023)?", "a": "Maharashtra (71st key)" },
    { "q": "Rainfall for tropical evergreen forest?", "a": "Over 200 cm" },
    { "q": "First biosphere reserve?", "a": "Nilgiri, 1986" },
    { "q": "Tigers in 2023?", "a": "3,682" },
    { "q": "Laterite soil pH?", "a": "Below 6 (acidic)" }
  ]
});
