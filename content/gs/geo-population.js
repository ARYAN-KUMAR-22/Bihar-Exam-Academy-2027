/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/geo-population.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "geo-population",
  "subjectId": "geography",
  "unitId": "geo-u2",
  "title": "Population and settlement",
  "status": "complete",
  "estMinutes": 100,
  "sources": [
    { "label": "NCERT Class 12 – India: People and Economy, Ch. 1 \"Population: Distribution, Density, Growth and Composition\" (book pp. 1–13)", "path": "02_NCERT_Books/English/Geography/Class 12 - India People and Economy/Chapter 01.pdf" },
    { "label": "NCERT Class 12 – India: People and Economy, Ch. 2 \"Human Settlements\" (pp. 15–19)", "path": "02_NCERT_Books/English/Geography/Class 12 - India People and Economy/Chapter 02.pdf" },
    { "label": "Bihar Economic Survey 2024-25 – State Profile (p. 19)", "path": "04_Bihar_Special/Economic_Survey/Bihar Economic Survey 2024-25 (English).pdf" }
  ],
  "verifiedNote": "Census sources, distribution, density, growth phases, regional growth, adolescents, rural–urban, linguistic and religious composition, workforce, rural settlement types, the evolution of towns, urbanisation and the functional classification of towns follow NCERT Class 12 Ch. 1–2 (pages shown), which use Census 2011. Flagged: NCERT still calls India the second most populous country (India passed China in 2023 per the UN), and it describes growth as 'steadily increasing' although its own table shows decline since 1971. Bihar figures come from Census 2011 via NCERT and the Bihar Economic Survey. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: charts follow NCERT India: People and Economy Chs. 1–2.",
  "intro": {
    "about": "India's people: how they are spread and why; density (Bihar the densest major state); growth phases since 1901; regional differences; age, rural–urban, language, religion and work composition; rural settlement types; the evolution and functions of towns; and urbanisation.",
    "why": "BPSC regularly asks Census-based facts, often about Bihar: sex ratio (70th q85), ST population share (70th q49), literacy (70th re-exam q91) – none keyed in the library. Mains asks about Bihar's demographic dividend, migration and low urbanisation.",
    "outcomes": [
      "Explain the factors behind India's uneven population distribution",
      "Compute and compare arithmetic, physiological and agricultural density",
      "Describe the four phases of population growth since 1901",
      "Summarise language, religion and workforce composition",
      "Classify rural settlements and towns; explain urbanisation trends"
    ]
  },
  "topics": [
    {
      "id": "distribution",
      "title": "1. Distribution and density",
      "source": "NCERT IPE-12 Ch. 1, pp. 1–5",
      "blocks": [
        { "t": "list", "items": [
          "Population 1,210 million (Census 2011) – more than North America, South America and Australia combined. Censuses are held every 10 years: the first in 1872, the first complete one in 1881 (p. 1).",
          "UP has the most people, followed by Maharashtra, Bihar and West Bengal. Ten states hold about 76% of the population; J&K (1.04%), Arunachal (0.11%) and Uttarakhand (0.84%) have small shares despite large areas (pp. 1–3).",
          "Factors: physical (climate, terrain, water) – plains, deltas and coasts are crowded; socio-economic and historical (settled agriculture, transport, industrialisation, urbanisation). Irrigation (Rajasthan), minerals (Jharkhand) and transport (the Peninsula) raised some densities (p. 3).",
          "Density was 382 per sq km in 2011, up from 117 in 1951. It ranges from 17 (Arunachal) to 11,297 (Delhi). In the north, Bihar (1,102), West Bengal (1,029) and UP (828) are high; in the Peninsula, Kerala (859) and Tamil Nadu (555) (p. 3).",
          "Physiological density = total population ÷ net cultivated area. Agricultural density = agricultural population ÷ net cultivable area (p. 5)."
        ] },
        { "t": "bars", "title": "Population density, 2011", "unit": "persons per sq km", "items": [
          { "label": "Delhi", "parts": [["Density", 11297]], "note": "11,297" },
          { "label": "Bihar", "parts": [["Density", 1102]], "note": "1,102" },
          { "label": "West Bengal", "parts": [["Density", 1029]], "note": "1,029" },
          { "label": "Kerala", "parts": [["Density", 859]], "note": "859" },
          { "label": "Uttar Pradesh", "parts": [["Density", 828]], "note": "828" },
          { "label": "India", "parts": [["Density", 382]], "note": "382" },
          { "label": "Arunachal Pradesh", "parts": [["Density", 17]], "note": "17" }
        ], "caption": "NCERT Class 12 India: People and Economy, Ch. 1, p. 3." },
        { "t": "bars", "title": "India's density then and now", "unit": "persons per sq km", "items": [
          { "label": "1951", "parts": [["Density", 117]], "note": "117" },
          { "label": "2011", "parts": [["Density", 382]], "note": "382" }
        ], "caption": "NCERT Class 12 India: People and Economy, Ch. 1, p. 3." },
        { "t": "callout", "kind": "warn", "title": "Update and small conflicts", "text": "NCERT calls India the second most populous country after China (2011 data). The UN estimates India passed China in 2023 (added). Bihar's 2011 density is 1,102 in NCERT and 1,106 in the Bihar Economic Survey – a rounding difference; the Survey estimates about 1,388 for 2023." },
        { "t": "hinglish", "text": "Ghanatva 2011 – Bharat 382, Bihar 1,102 (sabse zyada, bade rajyon mein), Arunachal 17, Delhi 11,297." }
      ]
    },
    {
      "id": "growth",
      "title": "2. Growth of population",
      "source": "NCERT IPE-12 Ch. 1, pp. 5–8",
      "blocks": [
        { "t": "list", "items": [
          "Growth has natural (births minus deaths) and induced (migration) parts. Decadal growth rate = (P₂ − P₁) ÷ P₁ × 100. The annual growth rate was 1.64% in 2011 (p. 5)."
        ] },
        { "t": "table", "head": ["Phase", "Period", "Features"], "rows": [
          ["I – stagnant", "1901–1921", "High birth and death rates; 1911–21 growth was negative (−0.31%)"],
          ["II – steady growth", "1921–1951", "Better health and sanitation lowered deaths; birth rate stayed high"],
          ["III – population explosion", "1951–1981", "Death rate fell fast, fertility stayed high; about 2.2% a year; planned development; migrants from Tibet, Bangladesh, Nepal, Pakistan"],
          ["IV – high but slowing", "1981–present", "Falling birth rate from later marriage, better quality of life and female education; 2001–11 growth 17.64%"]
        ], "caption": "NCERT p. 7; Table 1.1 decadal growth: 1961 21.51%, 1971 24.80% (peak), 1981 24.66%, 1991 23.85%, 2001 21.54%, 2011 17.64%" },
        { "t": "bars", "title": "Decadal growth of India's population", "unit": "per cent", "items": [
          { "label": "1961", "parts": [["Growth", 21.51]], "note": "21.51" },
          { "label": "1971", "parts": [["Growth", 24.8]], "note": "24.80 (peak)" },
          { "label": "1981", "parts": [["Growth", 24.66]], "note": "24.66" },
          { "label": "1991", "parts": [["Growth", 23.85]], "note": "23.85" },
          { "label": "2001", "parts": [["Growth", 21.54]], "note": "21.54" },
          { "label": "2011", "parts": [["Growth", 17.64]], "note": "17.64" }
        ], "caption": "NCERT Class 12 India: People and Economy, Ch. 1, Table 1.1." },
        { "t": "flow", "title": "Four phases of population growth", "nodes": [
          { "id": "n0", "text": "1901–21: stagnant; 1911–21 growth negative", "kind": "start" },
          { "id": "n1", "text": "1921–51: steady growth as deaths fall" },
          { "id": "n2", "text": "1951–81: explosion; about 2.2% a year" },
          { "id": "n3", "text": "1981 onwards: high but slowing as births fall", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "NCERT Class 12 India: People and Economy, Ch. 1, p. 7." },
        { "t": "list", "items": [
          "1991–2001: the southern states grew less than 20% (Kerala the lowest, 9.4%); a northern belt including Bihar grew 20–25%. 2001–11: growth fell in almost all states (pp. 7–8).",
          "Adolescents (10–19) were 20.9% of the population in 2011. National Youth Policy 2014 defines youth as ages 15–29. The National Policy for Skill Development and Entrepreneurship dates from 2015 (p. 8)."
        ] },
        { "t": "callout", "kind": "warn", "title": "NCERT contradicts its own table", "text": "NCERT says growth rates are 'very high and steadily increasing over time', but its Table 1.1 shows decadal growth falling since 1971 (24.80% → 17.64%), and its Phase IV text says growth is slowing. The slowdown is the correct reading." },
        { "t": "callout", "kind": "bihar", "title": "Bihar link", "text": "Bihar's 2001–11 growth was 25.1% against India's 17.6% (Bihar Economic Survey). BPSC 71st q54 (keyed) used the Survey's projection that Bihar's young population falls and its demographic dividend peaks around 2041 (see bih-economy)." },
        { "t": "hinglish", "text": "1921 – 'Great Divide' saal (iske baad lagatar badhotri); 1951–81 visfot; 1981 ke baad dheemi. Bihar ki vriddhi rashtriya se zyada." }
      ]
    },
    {
      "id": "composition",
      "title": "3. Population composition",
      "source": "NCERT IPE-12 Ch. 1, pp. 8–13",
      "blocks": [
        { "t": "list", "items": [
          "Rural–urban: 68.8% rural and 31.16% urban (2011). There are 640,867 villages, of which 597,608 (93.2%) are inhabited. Himachal and Bihar are the most rural; Goa and Mizoram only just over half rural. Urbanisation is low in the agriculturally stagnant middle and lower Ganga plains (pp. 8–9).",
          "Language: Grierson's Linguistic Survey (1903–28) counted 179 languages and 544 dialects; there are now 22 scheduled languages. Families: Indo-European (Aryan) 73%, Dravidian 20%, Austric 1.38%, Sino-Tibetan 0.85%. Hindi has the most speakers; Sanskrit, Bodo and Manipuri the fewest (pp. 9–10).",
          "Religion (2011): Hindus 79.8%, Muslims 14.2%, Christians 2.3%, Sikhs 1.7%, Buddhists 0.7%, Jains 0.4%. Muslims are a majority in the Kashmir valley and Lakshadweep; Buddhists are concentrated in Maharashtra, Sikkim, Arunachal and Ladakh (pp. 10–11).",
          "Work: workers (main and marginal) were 39.8% in 2011 – Himachal highest (51.9%), Lakshadweep lowest (29.1%). A main worker works at least 183 days a year. Cultivators and agricultural labourers were 54.6% of workers, household industry 3.8% and other workers 41.6%. Bihar has a high share of agricultural labourers (pp. 11–13).",
          "Beti Bachao–Beti Padhao promotes gender sensitivity: 'If development is not engendered, it is endangered' (UNDP 1995) (p. 12)."
        ] },
        { "t": "bars", "title": "Religious composition, 2011", "unit": "per cent", "items": [
          { "label": "Hindus", "parts": [["Share", 79.8]], "note": "79.8" },
          { "label": "Muslims", "parts": [["Share", 14.2]], "note": "14.2" },
          { "label": "Christians", "parts": [["Share", 2.3]], "note": "2.3" },
          { "label": "Sikhs", "parts": [["Share", 1.7]], "note": "1.7" },
          { "label": "Buddhists", "parts": [["Share", 0.7]], "note": "0.7" },
          { "label": "Jains", "parts": [["Share", 0.4]], "note": "0.4" }
        ], "caption": "NCERT Class 12 India: People and Economy, Ch. 1, pp. 10–11." },
        { "t": "tree", "title": "Language families of India", "root": { "text": "Language families", "note": "share of speakers", "children": [{ "text": "Indo-European (Aryan)", "note": "73%" }, { "text": "Dravidian", "note": "20%" }, { "text": "Austric", "note": "1.38%" }, { "text": "Sino-Tibetan", "note": "0.85%" }] }, "caption": "NCERT Class 12 India: People and Economy, Ch. 1, pp. 9–10." },
        { "t": "callout", "kind": "exam", "title": "BPSC 70th (no key)", "text": "The 70th asked Bihar's sex ratio in Census 2011 (918 – added; see bih-economy) and the Bihar district with the highest ST share (Census 2011 – Katihar, about 5.9%, then Purnea and Jamui – added). The 70th re-exam asked the state with the highest literacy 'as per the 2023 census' – no census was held in 2023; in Census 2011 Kerala was highest (94%). None of these has a key in the library." },
        { "t": "hinglish", "text": "Bharat 2011: 68.8% gramin; Hindi sabse zyada bhashi; kaamgar 39.8%; Bihar mein khetihar mazdoor zyada." }
      ]
    },
    {
      "id": "settlements",
      "title": "4. Human settlements and urbanisation",
      "source": "NCERT IPE-12 Ch. 2, pp. 15–19",
      "blocks": [
        { "t": "table", "head": ["Rural settlement type", "Features and areas"], "rows": [
          ["Clustered (nucleated)", "Compact houses apart from the fields – fertile alluvial plains, the north-east; for defence (Bundelkhand, Nagaland) or scarce water (Rajasthan)"],
          ["Semi-clustered (fragmented)", "The dominant group in the core, others at the edges – Gujarat plain, parts of Rajasthan"],
          ["Hamleted", "Separate units under one name – panna, para, palli, nagla, dhani – middle and lower Ganga plain (including Bihar), Chhattisgarh, lower Himalayan valleys"],
          ["Dispersed (isolated)", "Isolated huts in jungles and hills – Meghalaya, Uttarakhand, Himachal, Kerala"]
        ], "caption": "NCERT pp. 16–17" },
        { "t": "list", "items": [
          "Urban definition (Census): a municipality, corporation, cantonment or notified town area, or a place with at least 5,000 people, at least 75% of male workers in non-farm work, and a density of at least 400 per sq km (p. 17).",
          "Evolution of towns: ancient (Varanasi, Prayagraj, Pataliputra/Patna, Madurai), medieval (about 100 towns – Delhi, Hyderabad, Jaipur, Lucknow, Agra, Nagpur), modern (European ports, the three presidency towns, hill stations, industrial towns such as Jamshedpur after 1850; post-independence administrative and industrial towns – Chandigarh, Bhubaneswar, Gandhinagar, Dispur, Durgapur, Bhilai, Sindri, Barauni) (pp. 17–18).",
          "Urbanisation: 10.84% in 1901 → 31.16% in 2011, with urban population up eleven-fold in the 20th century; growth has slowed in the last two decades (Table 2.1, p. 18).",
          "Functional towns: administrative (Chandigarh, Bhopal), industrial (Jamshedpur, Bhilai), transport (Kandla, Itarsi, Pt. Deendayal Upadhyay Nagar), commercial (Kolkata, Satna), mining (Jharia, Digboi, Singrauli), cantonment (Ambala, Mhow), educational (Roorkee, Pilani, Aligarh), religious (Varanasi, Puri, Ajmer, Tirupati), tourist (Shimla, Ooty, Mount Abu). The Smart Cities Mission aims at core infrastructure and smart solutions (pp. 18–19)."
        ] },
        { "t": "flow", "title": "When does a place count as urban? (Census test)", "nodes": [
          { "id": "n0", "text": "Is it a municipality, corporation, cantonment or notified town? If yes, urban", "kind": "start" },
          { "id": "n1", "text": "If not: at least 5,000 people?" },
          { "id": "n2", "text": "At least 75% of male workers outside farming?" },
          { "id": "n3", "text": "Density at least 400 per sq km?" },
          { "id": "n4", "text": "All three met → census town (urban)", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 12 India: People and Economy, Ch. 2, p. 17." },
        { "t": "bars", "title": "Urbanisation in India", "unit": "per cent urban", "items": [
          { "label": "1901", "parts": [["Urban", 10.84]], "note": "10.84" },
          { "label": "2011", "parts": [["Urban", 31.16]], "note": "31.16" }
        ], "caption": "NCERT Class 12 India: People and Economy, Ch. 2, Table 2.1." },
        { "t": "callout", "kind": "bihar", "title": "Bihar link", "text": "Bihar is among India's least urbanised states (about 11% urban in Census 2011 – added). Patna (Pataliputra) is an ancient town and Barauni a post-independence industrial town in NCERT. After the 2021 reorganisation Bihar has 261 urban local bodies (Survey – see bih-polity)." },
        { "t": "hinglish", "text": "Bihar ke gaon zyadatar 'tola' (hamleted) wale; shahrikaran sirf ~11%; Patna prachin nagar, Barauni audyogik." }
      ]
    },
    {
      "id": "traps",
      "title": "5. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'India's density in 2011 was 324' → It was 382 per sq km.",
          "'Growth peaked in 1981' → Decadal growth peaked at 24.80% in 1971.",
          "'1921–51 was the population explosion' → The explosion was 1951–81.",
          "'Kerala has the highest density' → Delhi (11,297) and, among states, Bihar (1,102).",
          "'A main worker works 100 days' → A main worker works at least 183 days a year.",
          "'An urban place needs 50% non-farm male workers' → The Census rule is at least 75%."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks density and growth figures, the phases of growth, Census urban criteria, settlement types and Bihar's Census figures." },
        { "t": "hinglish", "text": "Ghanatva 382 (2011), Bihar 1,102. 1971 mein sabse tez vriddhi (24.80%). Shahar = 5,000 log + 75% purush gair-krishi + 400/sq km." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "First census 1872, first complete census 1881; 2011 population 1,210 million",
      "Density 382 (2011); Bihar 1,102 (the highest among states); Arunachal 17",
      "Phases: 1901–21 stagnant, 1921–51 steady, 1951–81 explosion, after 1981 slowing; 1911–21 negative",
      "Urban 31.16% (2011); 640,867 villages; workers 39.8%; agriculture 54.6% of workers",
      "Language families: Indo-European 73%, Dravidian 20%; 22 scheduled languages",
      "Urban criteria: 5,000 people, 75% male non-farm workers, 400 per sq km",
      "Decadal growth: 24.80% in 1971 (peak) falling to 17.64% in 2011 (NCERT Table 1.1).",
      "Urban population rose from 10.84% (1901) to 31.16% (2011) (NCERT Table 2.1)."
    ],
    "mains": [
      "Explain the factors responsible for the uneven distribution of population in India.",
      "Bihar has India's highest population density and low urbanisation. Discuss the consequences and remedies.",
      "Discuss the phases of population growth in India since 1901."
    ],
    "pyqIds": ["70thcceprelims-q85", "70thcceprelims-q49", "70thcceprelimsreexam-q91"],
    "note": "All three are 70th-series questions with no key in the library."
  },
  "summary": {
    "points": [
      "Population is concentrated in the river plains and coasts; Bihar is the densest major state.",
      "Growth peaked in 1961–81 and has slowed as birth rates fell.",
      "India is mostly rural, linguistically diverse and religiously plural; its workforce is still largely farm-based.",
      "Rural settlements vary with terrain and society; urbanisation is rising but low, especially in Bihar.",
      "Bihar is India's most densely populated major state but among its least urbanised."
    ],
    "dates": [["1872", "First census"], ["1881", "First complete census"], ["1921", "Last year of negative or stagnant growth"], ["1951–81", "Population explosion"], ["2011", "Latest census – 1,210 million"]],
    "terms": [["Physiological density", "Population ÷ net cultivated area"], ["Agricultural density", "Agricultural population ÷ net cultivable area"], ["Main worker", "Works at least 183 days a year"], ["Hamlet", "Separate unit of a village (tola, para, nagla)"], ["Urbanisation", "Share of population in urban areas"], ["Decadal growth rate", "(P₂ − P₁) ÷ P₁ × 100 over ten years"], ["Census town", "Place meeting the 5,000 people, 75% non-farm male workers and 400 per sq km tests"]],
    "memory": ["'72 first, 81 complete'", "'5000–75–400' = urban criteria", "382 India, 1102 Bihar; 5000–75–400"]
  },
  "practice": [
    { "id": "geopo-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "India's population density in 2011 was:", "options": ["325", "382", "412", "1,102"], "answer": 1, "explain": "NCERT p. 3; 1,102 is Bihar's." },
    { "id": "geopo-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which decade recorded negative population growth?", "options": ["1901–1911", "1911–1921", "1921–1931", "1941–1951"], "answer": 1, "explain": "−0.31% (NCERT Table 1.1)." },
    { "id": "geopo-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which are Census criteria for an urban place? (Select all that apply)", "options": ["Population of at least 5,000", "At least 75% of male workers in non-agricultural work", "Density of at least 400 per sq km", "A railway station"], "answer": [0, 1, 2], "explain": "NCERT p. 17." },
    { "id": "geopo-p4", "type": "match", "label": "Practice (AI-generated)", "q": "Match the settlement type with its region:\nA. Hamleted  B. Dispersed  C. Semi-clustered  D. Clustered for water scarcity\n1. Gujarat plain  2. Rajasthan  3. Meghalaya  4. Middle Ganga plain", "options": ["A-4, B-3, C-1, D-2", "A-3, B-4, C-1, D-2", "A-4, B-1, C-3, D-2", "A-4, B-3, C-2, D-1"], "answer": 0, "explain": "NCERT pp. 16–17." },
    { "id": "geopo-p5", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The Indo-European (Aryan) family has the largest share of speakers in India.", "answer": true, "explain": "About 73% (NCERT Table 1.2)." },
    { "id": "geopo-p6", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): India's population grew fastest in 1951–81.\nReason (R): Death rates fell sharply while birth rates stayed high.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT p. 7." },
    { "id": "geopo-p7", "type": "short", "label": "Practice (AI-generated)", "q": "Distinguish physiological and agricultural density. (2 lines)", "modelAnswer": "Physiological density is total population per unit of net cultivated area; agricultural density is agricultural population per unit of net cultivable area. Both show pressure on farmland better than arithmetic density (NCERT p. 5)." },
    { "id": "geopo-p8", "type": "mains", "label": "Practice (AI-generated)", "q": "Analyse the causes and consequences of low urbanisation in Bihar. (250 words)", "points": ["About 11% urban (2011) vs India 31%", "Agrarian economy, few industries after 2000", "Floods, small towns, weak infrastructure", "Out-migration to other states", "Consequences – low productivity, density pressure", "Remedies – ULB reorganisation, Smart Cities (Patna, Bhagalpur, Muzaffarpur, Biharsharif), industrial corridors"] },
    { "id": "geopo-p9", "type": "mcq", "label": "Practice (AI-generated)", "q": "In which Census decade was India's decadal growth highest?", "options": ["1961–71", "1971–81", "1951–61", "1981–91"], "answer": 0, "explain": "24.80% for 1971 (NCERT Table 1.1)." },
    { "id": "geopo-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "What share of India's population was urban in 2011?", "options": ["31.16%", "27.8%", "35.5%", "10.84%"], "answer": 0, "explain": "NCERT Table 2.1." },
    { "id": "geopo-p11", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Dravidian languages are spoken by about 20% of Indians.", "answer": true, "explain": "NCERT pp. 9–10." }
  ],
  "flashcards": [
    { "q": "First complete census?", "a": "1881" },
    { "q": "India's 2011 population?", "a": "1,210 million" },
    { "q": "India's density in 2011?", "a": "382 per sq km" },
    { "q": "Bihar's density (NCERT, 2011)?", "a": "1,102 per sq km" },
    { "q": "Decade of negative growth?", "a": "1911–21" },
    { "q": "Population explosion phase?", "a": "1951–81" },
    { "q": "Urban share in 2011?", "a": "31.16%" },
    { "q": "Lowest growth in 1991–2001?", "a": "Kerala (9.4%)" },
    { "q": "Main worker definition?", "a": "Works at least 183 days a year" },
    { "q": "Dravidian speakers' share?", "a": "About 20%" },
    { "q": "Bihar's sex ratio in 2011?", "a": "918 (added)" },
    { "q": "Typical Bihar village type?", "a": "Hamleted (tolas)" },
    { "q": "India's density 1951?", "a": "117 per sq km" },
    { "q": "Peak decadal growth?", "a": "24.80% (1971)" },
    { "q": "Hindus share 2011?", "a": "79.8%" },
    { "q": "Urban share 1901?", "a": "10.84%" }
  ]
});
