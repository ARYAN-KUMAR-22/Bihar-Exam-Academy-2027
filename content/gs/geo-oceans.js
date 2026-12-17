/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/geo-oceans.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "geo-oceans",
  "subjectId": "geography",
  "unitId": "geo-u1",
  "title": "Oceans",
  "status": "complete",
  "estMinutes": 95,
  "sources": [
    { "label": "NCERT Class 11 – Fundamentals of Physical Geography, Ch. 12 \"Water (Oceans)\" (book pp. 99–107)", "path": "02_NCERT_Books/English/Geography/Class 11 - Fundamentals of Physical Geography/Chapter 12.pdf" },
    { "label": "NCERT Class 11 – Fundamentals of Physical Geography, Ch. 13 \"Movements of Ocean Water\" (pp. 108–113)", "path": "02_NCERT_Books/English/Geography/Class 11 - Fundamentals of Physical Geography/Chapter 13.pdf" },
    { "label": "BPSC 69th and 71st CCE Prelims (keys with remarks)", "path": "01_Previous_Year_Papers/Prelims/71st CCE 2025 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "The hydrological cycle, ocean-floor relief, temperature, salinity, waves, tides and currents follow the NCERT Class 11 book (pages shown). NCERT's map of currents (Fig. 13.3) is a figure with no text, so the named list of currents is added from standard atlases and marked. The section on world locations (straits, lakes, rivers) uses BPSC's keyed questions plus marked standard facts. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NCERT Fundamentals of Physical Geography Chs. 12–13.",
  "intro": {
    "about": "The oceans: the water cycle, the relief of the ocean floor (shelf, slope, plains, trenches, ridges, seamounts, guyots, atolls), the temperature and salinity of sea water, and its movements – waves, tides and currents – with their effects on climate and fishing. The last section covers the straits, seas and lakes BPSC keeps asking about.",
    "why": "BPSC asks about El Niño and currents, the Strait of Hormuz (71st q102), Lake Victoria (69th q81), the Gulf of Mannar's marine biodiversity (69th q93), and map facts such as the 141°W Canada–Alaska boundary and the city on the Seine (70th; no key). Ocean basics – salinity, tides, currents – are standard Prelims material.",
    "outcomes": [
      "Describe the hydrological cycle and the divisions of the ocean floor",
      "Explain how temperature and salinity vary across and down the oceans",
      "Distinguish waves, tides (spring and neap) and currents; give examples",
      "Name the major warm and cold currents and their effects",
      "Locate the straits, seas and lakes that appear in BPSC questions"
    ]
  },
  "topics": [
    {
      "id": "cycle",
      "title": "1. Hydrological cycle and ocean-floor relief",
      "source": "NCERT FPG Ch. 12, pp. 100–103",
      "blocks": [
        { "t": "list", "items": [
          "The earth is the 'Blue Planet'. The hydrological cycle moves water between the oceans, atmosphere, land surface, subsurface and organisms (p. 100).",
          "NCERT says about 91% of the planet's water is in the oceans; the rest is fresh water in ice caps, groundwater, lakes, soil, the air and rivers. Nearly 59% of the water falling on land returns to the atmosphere by evaporation (p. 101).",
          "Five oceans: Pacific, Atlantic, Indian, Southern and Arctic. Most of the ocean floor is 3–6 km below sea level (p. 101)."
        ] },
        { "t": "flow", "title": "The hydrological cycle", "nodes": [
          { "id": "n0", "text": "Evaporation from oceans and land", "kind": "start" },
          { "id": "n1", "text": "Water vapour rises and cools" },
          { "id": "n2", "text": "Condensation forms clouds" },
          { "id": "n3", "text": "Precipitation falls on land and sea" },
          { "id": "n4", "text": "Run-off and groundwater return water to the oceans", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 12, pp. 100–101." },
        { "t": "callout", "kind": "warn", "title": "Conflicting figures", "text": "NCERT gives 91% of the earth's water in the oceans; most standard sources (e.g. the USGS) give about 97%, with about 2.5–3% fresh water (added). NCERT names five oceans, then in the next sentence refers to 'these four large oceans' – the Southern Ocean is the fifth, recognised more recently." },
        { "t": "table", "head": ["Division", "Features"], "rows": [
          ["Continental shelf", "Shallowest part; gradient 1° or less; average width 80 km. The Siberian shelf is the largest (1,500 km); shelves are almost absent off Chile and west Sumatra. Depth 30–600 m. Sediments become fossil fuels"],
          ["Continental slope", "Gradient 2°–5°; depth 200–3,000 m; marks the end of the continent; canyons"],
          ["Deep-sea plain", "The flattest regions on earth; 3,000–6,000 m; fine clay and silt"],
          ["Oceanic deeps (trenches)", "3–5 km deeper than the surrounding floor; linked to volcanoes and earthquakes. 57 explored: 32 in the Pacific, 19 in the Atlantic, 6 in the Indian Ocean"]
        ], "caption": "NCERT pp. 101–102" },
        { "t": "tree", "title": "Relief of the ocean floor, coast to deep", "root": { "text": "Ocean floor", "children": [{ "text": "Continental shelf", "note": "gradient 1° or less; 30–600 m" }, { "text": "Continental slope", "note": "2°–5°; 200–3,000 m" }, { "text": "Deep-sea plain", "note": "3,000–6,000 m; flattest on earth" }, { "text": "Oceanic deeps", "note": "trenches 3–5 km deeper than the floor" }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 12, pp. 101–102." },
        { "t": "bars", "title": "Explored oceanic deeps by ocean", "unit": "trenches", "items": [
          { "label": "Pacific", "parts": [["Deeps", 32]], "note": "32" },
          { "label": "Atlantic", "parts": [["Deeps", 19]], "note": "19" },
          { "label": "Indian", "parts": [["Deeps", 6]], "note": "6" }
        ], "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 12, p. 102." },
        { "t": "list", "items": [
          "Minor features: mid-oceanic ridges (Iceland is part of the Mid-Atlantic Ridge); seamounts (volcanic, 3,000–4,500 m – the Emperor seamount near Hawaii); submarine canyons (the Hudson Canyon); guyots (flat-topped seamounts – over 10,000 seamounts and guyots in the Pacific); atolls (coral reefs around a lagoon) (pp. 102–103).",
          "Added: the deepest point is the Challenger Deep in the Mariana Trench (about 11 km); Lakshadweep is made of coral atolls."
        ] },
        { "t": "hinglish", "text": "Mahadweepiya nimagn tat (shelf) – uthla, machhli aur tel; dhalan; gahra maidan; khai (trench) – sabse gehri, Prashant mein sabse zyada." }
      ]
    },
    {
      "id": "temp-salinity",
      "title": "2. Temperature and salinity of ocean water",
      "source": "NCERT FPG Ch. 12, pp. 103–106",
      "blocks": [
        { "t": "list", "items": [
          "Factors in temperature: latitude, the distribution of land and water, prevailing winds (offshore winds cause upwelling of cold water), and ocean currents. The Gulf Stream warms eastern North America and western Europe; the Labrador current cools north-east North America (p. 103).",
          "Three layers: a warm surface layer (about 500 m, 20–25°C); the thermocline (500–1,000 m, rapid cooling; it begins at 100–400 m depth); and cold deep water. About 90% of ocean water lies below the thermocline, near 0°C. Polar oceans have just one cold layer (pp. 103–104).",
          "Average surface temperature is about 27°C, falling about 0.5°C per degree of latitude – about 22°C at 20°, 14°C at 40° and 0°C near the poles. The northern hemisphere (19°C) is warmer than the southern (16°C). The highest temperatures are slightly north of the equator (p. 104).",
          "Salinity is grams of salt per 1,000 g of sea water (‰). 24.7‰ is the upper limit of brackish water. It depends on evaporation versus precipitation, river inflow, freezing and thawing of ice, winds and currents (p. 104).",
          "Highest salinities: Lake Van, Turkey (330‰); the Dead Sea (238‰); the Great Salt Lake (220‰) (p. 104).",
          "The open ocean is 33–37‰; the Red Sea 41‰; the Atlantic about 36‰ (maximum 37‰ between 20°N and 30°N); the Indian Ocean 35‰. The Bay of Bengal is less salty (river inflow) and the Arabian Sea saltier (evaporation). The North Sea is salty (North Atlantic Drift); the Baltic and Black Seas are fresh; the Mediterranean is salty (evaporation) (pp. 104–105).",
          "Salinity generally increases with depth; the halocline is the zone where it rises sharply. Saltier, denser water sinks (p. 106)."
        ] },
        { "t": "tree", "title": "Three layers of ocean water", "root": { "text": "Ocean water by depth", "children": [{ "text": "Warm surface layer", "note": "about 500 m; 20–25°C" }, { "text": "Thermocline", "note": "500–1,000 m; rapid cooling" }, { "text": "Cold deep water", "note": "about 90% of the ocean; near 0°C" }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 12, pp. 103–104." },
        { "t": "bars", "title": "How salty is it?", "unit": "‰ (parts per thousand)", "items": [
          { "label": "Lake Van", "parts": [["Salinity", 330]], "note": "330" },
          { "label": "Dead Sea", "parts": [["Salinity", 238]], "note": "238" },
          { "label": "Great Salt Lake", "parts": [["Salinity", 220]], "note": "220" },
          { "label": "Red Sea", "parts": [["Salinity", 41]], "note": "41" },
          { "label": "Atlantic (average)", "parts": [["Salinity", 36]], "note": "36" },
          { "label": "Indian Ocean", "parts": [["Salinity", 35]], "note": "35" }
        ], "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 12, p. 104." },
        { "t": "hinglish", "text": "Lavanata ‰ mein; Lake Van sabse khaara; Bengal ki khadi kam khaari (nadiyan), Arab sagar zyada (vashpikaran)." }
      ]
    },
    {
      "id": "waves-tides",
      "title": "3. Waves and tides",
      "source": "NCERT FPG Ch. 13, pp. 108–111",
      "blocks": [
        { "t": "list", "items": [
          "A wave is energy, not water, moving across the surface; water particles move in small circles. Waves break when the water is shallower than half the wavelength (p. 108).",
          "Wave terms: crest, trough, height, amplitude (half the height), period, wavelength, speed (knots), frequency (p. 109).",
          "Tides are the periodic rise and fall of sea level, caused mainly by the moon's pull (more than twice the sun's) together with centrifugal force, which produce two tidal bulges. Surges come from wind and pressure and are irregular (p. 109).",
          "Highest tides: the Bay of Fundy, Nova Scotia, Canada (15–16 m) (p. 110).",
          "By frequency: semi-diurnal (two highs and two lows a day – most common), diurnal (one of each), mixed (unequal heights – west coast of North America) (p. 110).",
          "Spring tides happen when the sun, moon and earth are in line – at new and full moon, twice a month. Neap tides happen when the sun and moon are at right angles, about 7 days after spring tides. Perigee and perihelion (3 January) give larger tidal ranges; apogee and aphelion (4 July) smaller ones. The falling tide is the ebb; the rising tide is the flow or flood (p. 110).",
          "Uses: navigation, desilting estuaries, and tidal power (Canada, France, Russia, China). NCERT mentions a 3 MW tidal project at Durgaduani in the Sundarbans (pp. 110–111)."
        ] },
        { "t": "tree", "title": "Kinds of tide", "root": { "text": "Tides", "children": [{ "text": "By frequency", "children": [{ "text": "Semi-diurnal", "note": "two highs, two lows a day" }, { "text": "Diurnal", "note": "one of each" }, { "text": "Mixed", "note": "unequal heights" }] }, { "text": "By sun–moon position", "children": [{ "text": "Spring tide", "note": "sun, moon, earth in line; new and full moon" }, { "text": "Neap tide", "note": "sun and moon at right angles; about 7 days later" }] }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 13, p. 110." },
        { "t": "hinglish", "text": "Jwar-bhata mukhyatah Chandrama se; poornima-amavasya = deergh jwar (spring), ashtami = laghu jwar (neap). Bay of Fundy – sabse ooncha jwar." }
      ]
    },
    {
      "id": "currents",
      "title": "4. Ocean currents",
      "source": "NCERT FPG Ch. 13, pp. 111–112; current names added",
      "blocks": [
        { "t": "list", "items": [
          "Primary forces: solar heating (water near the equator stands about 8 cm higher than at middle latitudes), wind, gravity and the Coriolis force (right in the northern hemisphere, left in the southern). They create circular gyres. Density differences from salinity and temperature drive vertical movement (p. 111).",
          "Surface currents are the top 400 m – about 10% of ocean water. Deep currents make up the other 90%, sinking at high latitudes (p. 111).",
          "Cold currents usually run along west coasts in low and middle latitudes (and east coasts in high northern latitudes). Warm currents run along east coasts in low and middle latitudes (and west coasts in high northern latitudes) (p. 111).",
          "Effects: cold currents along tropical west coasts give fog and aridity (coastal deserts). Warm currents on mid- and high-latitude west coasts give a mild marine climate. Warm currents on tropical east coasts give a warm, rainy climate. Where warm and cold currents mix, plankton thrive – the world's best fishing grounds (p. 112)."
        ] },
        { "t": "table", "head": ["Ocean", "Warm currents (added)", "Cold currents (added)"], "rows": [
          ["Atlantic", "Gulf Stream, North Atlantic Drift, Brazil, Guinea, North and South Equatorial", "Labrador, Canary, Benguela, Falkland"],
          ["Pacific", "Kuroshio, Alaska, East Australian, North and South Equatorial", "Oyashio (Kurile), California, Humboldt/Peru"],
          ["Indian", "Agulhas, Mozambique; monsoon drift reverses with the seasons", "West Australian"]
        ], "caption": "From standard atlases – NCERT shows them only on Fig. 13.3" },
        { "t": "tree", "title": "Where warm and cold currents run", "root": { "text": "Ocean currents", "children": [{ "text": "Warm", "note": "east coasts in low and middle latitudes", "children": [{ "text": "Gulf Stream" }, { "text": "Kuroshio" }, { "text": "Brazil" }, { "text": "Agulhas" }] }, { "text": "Cold", "note": "west coasts in low and middle latitudes", "children": [{ "text": "Labrador" }, { "text": "Canary" }, { "text": "Benguela" }, { "text": "Humboldt/Peru" }] }] }, "caption": "NCERT FPG p. 111 for the rule; names from the table above (added)." },
        { "t": "flow", "title": "Why some coasts become deserts", "nodes": [
          { "id": "n0", "text": "A cold current flows along a tropical west coast", "kind": "start" },
          { "id": "n1", "text": "It cools the air above it" },
          { "id": "n2", "text": "Cool air is stable and holds little moisture" },
          { "id": "n3", "text": "Fog forms but rain does not fall" },
          { "id": "n4", "text": "A coastal desert: Atacama, Namib", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 13, p. 112." },
        { "t": "callout", "kind": "source", "title": "Fishing grounds and deserts (added)", "text": "Grand Banks (Gulf Stream meets Labrador), north-west Pacific (Kuroshio meets Oyashio), and the Peru upwelling. Cold currents lie beside the Atacama (Humboldt), Namib (Benguela), Sahara coast (Canary) and western Australian deserts." },
        { "t": "hinglish", "text": "Thandi dhara – pashchimi tat (ushna kshetra) – registan aur kohra; garam-thandi dhara ka milan – machhli ka khazana (Grand Banks)." }
      ]
    },
    {
      "id": "world",
      "title": "5. Seas, straits and lakes in BPSC",
      "source": "BPSC 71st q102, 69th q81, q93 keys; other facts added",
      "blocks": [
        { "t": "table", "head": ["Feature", "Fact"], "rows": [
          ["Strait of Hormuz", "Connects the Persian Gulf to the Gulf of Oman (71st key)"],
          ["Lake Victoria", "One of Africa's great lakes; its only outflow is the Nile, near Jinja, Uganda. 69th q81 key: the statements that it is the 'third largest' and that it is 'bordered by Tanzania, Uganda, Rwanda and Kenya' were treated as incorrect (BPSC remark). Standard sources: second-largest freshwater lake by area, shared by Kenya, Uganda and Tanzania (added)"],
          ["Gulf of Mannar Biosphere Reserve", "World-rich marine biodiversity – 21 islands, coral reefs, seagrasses, mangroves (69th key)"],
          ["Other straits (added)", "Palk (India–Sri Lanka), Malacca (Malaysia–Sumatra), Bab-el-Mandeb (Red Sea–Gulf of Aden), Gibraltar (Mediterranean–Atlantic), Bosphorus (Black Sea–Marmara), Bering (Asia–America), Dover (England–France)"],
          ["Canada–Alaska boundary (added)", "141°W meridian – asked in the 70th re-exam; no key"]
        ] },
        { "t": "callout", "kind": "warn", "title": "BPSC's Lake Victoria remark", "text": "BPSC's official remark says Lake Victoria is 'not bordered by Kenya', but standard sources show Kenya does share the lake's north-east shore. The keyed option (1 and 3 incorrect) still works because Rwanda is not a riparian country. Learn the standard fact – Kenya, Uganda and Tanzania – and note that the remark's wording is doubtful." },
        { "t": "hinglish", "text": "Hormuz – Faras ki khadi se Oman ki khadi; Malacca – Hind se Prashant; Palk – Bharat-Sri Lanka." }
      ]
    },
    {
      "id": "traps",
      "title": "6. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'Spring tides happen in spring' → They happen twice a month, at new and full moon.",
          "'The sun drives tides more than the moon' → The moon's pull is more than twice the sun's.",
          "'The Bay of Bengal is saltier than the Arabian Sea' → The Bay is less salty because of river inflow.",
          "'Cold currents run on east coasts in the tropics' → Cold currents run along tropical west coasts.",
          "'The continental slope is the shallowest part' → The continental shelf is the shallowest.",
          "'Most ocean water is in the warm surface layer' → About 90% lies below the thermocline."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks ocean relief, salinity extremes, tides, warm and cold current pairs, fishing grounds and straits." },
        { "t": "hinglish", "text": "Shelf → slope → plain → deep. Spring tide = poornima/amavasya. Thanda current pashchimi tat par → registan." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Shelf, slope, deep-sea plain, trenches; the Pacific has the most trenches (32 of 57)",
      "Thermocline; average surface temperature 27°C; the northern hemisphere is warmer",
      "Salinity ‰: open ocean 33–37, Red Sea 41, Lake Van 330, Dead Sea 238; Bay of Bengal low, Arabian Sea high",
      "Spring tide at new and full moon; neap tide at quarter moon; Bay of Fundy has the highest tides",
      "Cold currents on tropical west coasts give deserts; mixing zones are fishing grounds",
      "Hormuz: Persian Gulf to Gulf of Oman; Lake Victoria – Nile outflow at Jinja",
      "Explored oceanic deeps: 32 in the Pacific, 19 in the Atlantic, 6 in the Indian Ocean (NCERT FPG p. 102).",
      "Highest salinity: Lake Van 330‰, Dead Sea 238‰, Great Salt Lake 220‰ (NCERT FPG p. 104)."
    ],
    "mains": [
      "Explain the factors affecting the salinity of ocean water with examples.",
      "How do ocean currents influence the climate and economy of coastal regions?",
      "Discuss the importance of the oceans for India's economy (blue economy)."
    ],
    "pyqIds": ["71stcceprelims-q102", "69thcceprelims-q81", "69thcceprelims-q93", "70thcceprelimsreexam-q83", "70thcceprelims-q56", "70thcceprelimsreexam-q18", "70thcceprelimsreexam-q47", "70thcceprelimsreexam-q109"],
    "note": "71st q102 and 69th q81 and q93 have official keys. The 70th and 70th re-exam questions (141°W, the city on the Seine, South American and Asia Minor mountains, Australia) have no key in the library."
  },
  "summary": {
    "points": [
      "The ocean floor has continental margins, deep plains, trenches and ridges, like relief on land.",
      "Temperature falls with depth across the thermocline; salinity depends on evaporation and fresh-water inflow.",
      "Waves carry energy; tides come from the moon and sun; currents are driven by wind, heat, gravity and Coriolis.",
      "Currents redistribute heat, shape coastal climates and create rich fishing grounds.",
      "Where warm and cold currents meet, plankton thrive and the world's richest fishing grounds form."
    ],
    "dates": [],
    "terms": [["Thermocline", "Layer of rapid temperature fall with depth"], ["Halocline", "Layer of sharp salinity increase"], ["Guyot", "Flat-topped seamount"], ["Atoll", "Coral reef ring around a lagoon"], ["Spring tide", "Highest tide, when sun, moon and earth are aligned"], ["Gyre", "Large circular ocean-current system"], ["Thermocline", "Layer of rapid temperature fall, about 500–1,000 m"], ["Neap tide", "Smaller tide when the sun and moon are at right angles"]],
    "memory": ["'Shelf–Slope–Plain–Trench'", "'West-coast cold, east-coast warm' (low latitudes)", "Shelf-slope-plain-deep; spring = in line"]
  },
  "practice": [
    { "id": "geooc-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which is the largest continental shelf in the world according to NCERT?", "options": ["Grand Banks", "Siberian shelf", "Sunda shelf", "Patagonian shelf"], "answer": 1, "explain": "The Siberian shelf, 1,500 km wide (NCERT p. 101)." },
    { "id": "geooc-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "Why does the Bay of Bengal have lower salinity than the Arabian Sea?", "options": ["Higher evaporation", "Large inflow of river water", "Cold currents", "Greater depth"], "answer": 1, "explain": "NCERT p. 105." },
    { "id": "geooc-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which of these are cold currents? (Select all that apply)", "options": ["Labrador", "Kuroshio", "Benguela", "Humboldt"], "answer": [0, 2, 3], "explain": "Kuroshio is warm (added from standard atlases)." },
    { "id": "geooc-p4", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Spring tides occur only in the spring season.", "answer": false, "explain": "They occur twice a month, at new and full moon (NCERT p. 110)." },
    { "id": "geooc-p5", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): The Atacama is one of the driest deserts.\nReason (R): The cold Humboldt current flows along the west coast of South America.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "Cold currents on tropical west coasts cause aridity (NCERT p. 112)." },
    { "id": "geooc-p6", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. Bay of Fundy  B. Lake Van  C. Hudson Canyon  D. Emperor seamount\n1. Highest salinity  2. Highest tides  3. Submarine canyon  4. Near Hawaii", "options": ["A-2, B-1, C-3, D-4", "A-1, B-2, C-3, D-4", "A-2, B-3, C-1, D-4", "A-2, B-1, C-4, D-3"], "answer": 0, "explain": "NCERT Ch. 12–13." },
    { "id": "geooc-p7", "type": "short", "label": "Practice (AI-generated)", "q": "Why are mixing zones of warm and cold currents rich fishing grounds? (2 lines)", "modelAnswer": "The mixing replenishes oxygen and nutrients, which favour plankton – the primary food of fish. Examples: the Grand Banks and the north-west Pacific (NCERT p. 112)." },
    { "id": "geooc-p8", "type": "mains", "label": "Practice (AI-generated)", "q": "Describe the relief of the ocean floor with suitable examples. (250 words)", "points": ["Continental shelf – width, resources", "Slope and canyons", "Abyssal plains", "Trenches and plate tectonics", "Ridges, seamounts, guyots, atolls", "Importance – EEZ, fisheries, minerals"] },
    { "id": "geooc-p9", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which division of the ocean floor is the flattest region on earth?", "options": ["Deep-sea plain", "Continental shelf", "Continental slope", "Oceanic deep"], "answer": 0, "explain": "NCERT FPG p. 102." },
    { "id": "geooc-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "Neap tides occur when:", "options": ["The sun and moon are at right angles to the earth", "The sun, moon and earth are in line", "The moon is at perigee", "The earth is at perihelion"], "answer": 0, "explain": "About 7 days after spring tides (p. 110)." },
    { "id": "geooc-p11", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The Red Sea has higher salinity than the open Atlantic.", "answer": true, "explain": "Red Sea 41‰; Atlantic about 36‰ (p. 104)." }
  ],
  "flashcards": [
    { "q": "Average width of the continental shelf?", "a": "About 80 km" },
    { "q": "Depth of the deep-sea plain?", "a": "3,000–6,000 m" },
    { "q": "Ocean with the most trenches?", "a": "Pacific (32 of 57)" },
    { "q": "Guyot?", "a": "Flat-topped seamount" },
    { "q": "Average ocean surface temperature?", "a": "About 27°C" },
    { "q": "Upper limit of brackish water?", "a": "24.7‰" },
    { "q": "Salinity of the Red Sea?", "a": "41‰" },
    { "q": "Most saline water body (NCERT)?", "a": "Lake Van, Turkey (330‰)" },
    { "q": "Highest tides?", "a": "Bay of Fundy, Canada" },
    { "q": "Spring tide occurs at?", "a": "New moon and full moon" },
    { "q": "Strait of Hormuz connects?", "a": "Persian Gulf and Gulf of Oman" },
    { "q": "Share of ocean water in surface currents?", "a": "About 10% (top 400 m)" },
    { "q": "Shallowest part of the ocean floor?", "a": "Continental shelf" },
    { "q": "Ocean with most explored deeps?", "a": "Pacific (32)" },
    { "q": "Spring tides occur at?", "a": "New and full moon" },
    { "q": "Cold current beside the Namib?", "a": "Benguela" }
  ]
});
