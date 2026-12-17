/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/geo-disasters.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "geo-disasters",
  "subjectId": "geography",
  "unitId": "geo-u2",
  "title": "Natural hazards and disaster management",
  "status": "complete",
  "estMinutes": 115,
  "sources": [
    { "label": "NCERT Class 11 – India: Physical Environment, Ch. 6 \"Natural Hazards and Disasters\" (book pp. 53–69)", "path": "02_NCERT_Books/English/Geography/Class 11 - India Physical Environment/Chapter 06.pdf" },
    { "label": "NIOS 316 Geography, Lesson 13 \"Natural Hazards and Disasters\" (pp. 253–280)", "path": "07_NIOS_Study_Material/316 Geography/English/Lesson 13 - Lesson-13 (Natural Hazards and Disasters).pdf" },
    { "label": "BPSC 64th CCE Prelims (official key)", "path": "01_Previous_Year_Papers/Prelims/64th CCE Prelims GS.pdf" },
    { "label": "BPSC 68th CCE Prelims (final key)", "path": "01_Previous_Year_Papers/Prelims/68th CCE 2023 Prelims GS (BPSC official).pdf" },
    { "label": "BPSC 69th CCE Prelims (provisional key with remarks)", "path": "01_Previous_Year_Papers/Prelims/69th CCE 2023 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "Concepts, classification, earthquakes, tsunamis, cyclones, floods, droughts, landslides and the three stages of disaster management follow NCERT Class 11 India: Physical Environment Ch. 6. Vulnerability percentages, seismic zones II–V, flood- and cyclone-prone states, the disaster equation, the DM Act 2005, NDMA, NDRF, NIDM and the Sendai Framework follow NIOS 316 Lesson 13. Where the two books give different figures (number of seismic zones, drought-prone share of the country) both are shown with the book. A few facts that are in neither book — the chairpersons of NDMA/SDMA/DDMA, the 1934 Bihar–Nepal earthquake's date, the 2008 Kosi breach, Patna's seismic zone, lightning in Bihar, the IMD heat-wave rule — are added from standard textbooks and marked. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NCERT India: Physical Environment Ch. 6 and NIOS 316 Lesson 13.",
  "intro": {
    "about": "A hazard is a natural danger; it becomes a disaster only when it strikes people who cannot cope. This chapter explains that difference, classifies hazards, and then takes each major hazard in India — earthquakes and tsunamis, tropical cyclones, floods, droughts and landslides — with its causes, the areas at risk and the ways to reduce losses. It ends with disaster management: the pre-, during- and post-disaster stages, the Disaster Management Act 2005 and its institutions (NDMA, NDRF, NIDM, SDMAs, DDMAs) and the global Yokohama, Hyogo and Sendai frameworks.",
    "why": "BPSC Prelims has asked about the IMD heat-wave rule (69th), an NDMA mock drill at Patna airport (64th) and the International Drought Resilience Alliance (68th). Mains GS Paper II has asked three times in a row (65th, 66th, 67th) how science and technology can help Bihar manage floods and drought. Bihar is the textbook case: north Bihar is one of India's most flood-prone regions and lies in the highest seismic zone, south Bihar faces drought, and the state is in the landslide-safe zone.",
    "outcomes": [
      "Distinguish hazard, vulnerability, risk and disaster, and write the disaster equation",
      "Classify natural hazards as atmospheric, terrestrial, aquatic or biological",
      "Explain the causes of earthquakes, tsunamis, cyclones, floods, droughts and landslides in India and name the areas most at risk",
      "Place Bihar on India's seismic, flood, drought and landslide maps",
      "Describe the three stages of disaster management and the institutions created by the Disaster Management Act 2005",
      "State the four priorities and seven targets of the Sendai Framework 2015–2030"
    ]
  },
  "topics": [
    {
      "id": "concepts",
      "title": "1. Hazard, vulnerability, risk and disaster",
      "source": "NCERT India: Physical Environment Ch. 6, pp. 53–55; NIOS 316 Lesson 13, pp. 253–255, 263",
      "blocks": [
        { "t": "p", "text": "NCERT defines a disaster as an undesirable occurrence resulting from forces largely outside human control, which strikes quickly with little or no warning and causes or threatens serious disruption of life and property, including death and injury to a large number of people, and requires more than the statutory emergency services can provide (p. 53). NIOS adds the widely used definition: 'a serious disruption of the functioning of a society, causing widespread human, material, or environmental losses which exceed the ability of the affected society to cope using its own resources' (p. 254)." },
        { "t": "p", "text": "A hazard is only a potential danger. NCERT: natural hazards are elements of the physical environment that are a threat to people or property; disasters are the actual events (p. 54). A hazard that occurs where nobody lives — an earthquake in an empty desert — is not a disaster. NIOS sums this up as 'Hazard is called a disaster only when it really affects a certain population' (p. 254)." },
        { "t": "table", "head": ["Natural hazard", "Disaster"], "rows": [
          ["A dangerous physical condition or event; a latent threat", "Disrupts the normal functioning of society and the environment"],
          ["May or may not turn into a disaster", "Always causes loss of life or property; many people affected"],
          ["Can occur where no one lives", "Occurs in inhabited areas with buildings and infrastructure"],
          ["External aid not needed", "Damage so great that external aid becomes necessary"]
        ], "caption": "NIOS 316 Lesson 13, Table 13.3 (p. 255), shortened" },
        { "t": "terms", "items": [
          ["Vulnerability", "How easily people or structures are harmed. A well-built house is less vulnerable than an ill-built one (NIOS p. 254). Poor people living in low-lying areas in weak houses are the most vulnerable (NIOS p. 263)."],
          ["Capacity", "The resources and skills a community has to cope with a hazard."],
          ["Risk", "The potential for loss; NIOS says it is determined by the overlap of hazard, vulnerability and exposure (p. 263)."],
          ["Human-made disaster", "A disaster caused by human error or carelessness, e.g. the Bhopal gas tragedy (1984) and the Chernobyl nuclear disaster (1986) — NCERT p. 54."]
        ] },
        { "t": "callout", "kind": "fact", "title": "The disaster equation (NIOS p. 254)", "text": "(Natural Hazard + Vulnerability → Risk) / Capacity = DISASTER. More vulnerability raises the risk; more capacity reduces the disaster." },
        { "t": "flow", "title": "When does a hazard become a disaster?", "nodes": [
          { "id": "n0", "text": "A natural hazard: a potential danger", "kind": "start" },
          { "id": "n1", "text": "It strikes where people live: exposure" },
          { "id": "n2", "text": "Weak houses, poverty, low ground raise vulnerability" },
          { "id": "n3", "text": "Hazard + vulnerability = risk" },
          { "id": "n4", "text": "If losses exceed the community's capacity: disaster", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NIOS 316 Geography, Lesson 13, pp. 254, 263." },
        { "t": "p", "text": "NCERT also stresses that human activity is turning more hazards into disasters: deforestation, unscientific land use and the colonisation of fragile areas such as flood plains and steep slopes increase both the frequency and the damage (p. 54). NIOS gives two global figures: natural disasters kill about 60,000 people a year, and India ranks second among disaster-prone countries after China (pp. 253–254)." },
        { "t": "hinglish", "text": "Hazard = khatra (sirf possibility). Disaster = jab woh khatra logon ko itna nuksan kare ki woh khud sambhal na sakein. Khali registan mein bhookamp = hazard; Patna jaise shehar mein = disaster." }
      ]
    },
    {
      "id": "classification",
      "title": "2. Types of natural hazards and India's vulnerability",
      "source": "NCERT India: Physical Environment Ch. 6, p. 55 (Table 6.1); NIOS 316 Lesson 13, pp. 256–257, 263–265",
      "blocks": [
        { "t": "table", "head": ["Atmospheric", "Terrestrial", "Aquatic", "Biological"], "rows": [
          ["Blizzards, thunderstorms, lightning, tornadoes, tropical cyclones, drought, hailstorm, frost, heat wave or loo, cold wave", "Earthquakes, volcanic eruptions, landslides, avalanches, subsidence, soil erosion", "Floods, tidal waves, ocean currents, storm surge, tsunami", "Plants and animals as colonisers (locusts etc.), insect infestation, viral diseases such as bird flu and dengue"]
        ], "caption": "NCERT Table 6.1 (p. 55): classification of natural disasters" },
        { "t": "tree", "title": "NCERT's four kinds of natural hazard", "root": { "text": "Natural hazards", "children": [{ "text": "Atmospheric", "note": "cyclones, drought, lightning, heat wave, cold wave" }, { "text": "Terrestrial", "note": "earthquakes, landslides, avalanches" }, { "text": "Aquatic", "note": "floods, storm surge, tsunami" }, { "text": "Biological", "note": "locusts, insect attack, bird flu, dengue" }] }, "caption": "NCERT Class 11 India: Physical Environment, Ch. 6, Table 6.1, p. 55." },
        { "t": "p", "text": "NIOS uses a different six-way grouping by source (pp. 256–257): meteorological (short-lived atmospheric conditions), climatological (long-lived atmospheric processes), hydrological (surface and sub-surface water), geophysical (from the earth's interior), biological (living organisms) and extra-terrestrial (meteoroids and asteroids)." },
        { "t": "callout", "kind": "exam", "title": "Remember NCERT's four headings", "text": "A blizzard is atmospheric; an avalanche is terrestrial; a tsunami and a storm surge are aquatic; locusts and dengue are biological. NCERT's exercise asks exactly this kind of question (p. 69)." },
        { "t": "p", "text": "India's size and variety make it exposed to almost every hazard. NIOS gives the shares (p. 263): 27 of the 28 states and 8 UTs are disaster-prone; about 68% of the cultivable area is drought-prone; 58.6% of the land is prone to moderate to severe earthquakes; about 12% is flood-prone; 76% of the coastline is prone to cyclones and tsunamis; about 8% of the Greater and Middle Himalaya is avalanche-prone; and about 15% of forests suffer fires in the dry season. NCERT puts it more simply: about two-thirds of India's area and population is vulnerable to disasters (p. 68)." },
        { "t": "bars", "title": "How much of India is exposed?", "unit": "per cent", "items": [
          { "label": "Cultivable area prone to drought", "parts": [["Share", 68]], "note": "about 68" },
          { "label": "Land prone to moderate–severe earthquakes", "parts": [["Share", 58.6]], "note": "58.6" },
          { "label": "Coastline prone to cyclones and tsunami", "parts": [["Share", 76]], "note": "76" },
          { "label": "Land prone to floods", "parts": [["Share", 12]], "note": "about 12" }
        ], "caption": "NIOS 316 Geography, Lesson 13, p. 263. Each bar is a share of a different base." },
        { "t": "cards", "items": [
          { "icon": "🏔️", "title": "Himalaya", "text": "Earthquakes, landslides, avalanches — young fold mountains on an active plate boundary (NIOS p. 264)." },
          { "icon": "🌊", "title": "Northern plains", "text": "Floods almost every year: rivers bring huge silt loads that choke their beds (NIOS pp. 264–265)." },
          { "icon": "🏜️", "title": "West and peninsula interior", "text": "Droughts: west Rajasthan, Gujarat, parts of Maharashtra, Karnataka (NIOS p. 265)." },
          { "icon": "🌀", "title": "Coasts", "text": "Cyclones and storm surges, especially the east coast; tsunami from undersea earthquakes (NIOS pp. 265, 267)." }
        ] }
      ]
    },
    {
      "id": "earthquakes",
      "title": "3. Earthquakes, seismic zones and tsunamis",
      "source": "NCERT India: Physical Environment Ch. 6, pp. 55–59; NIOS 316 Lesson 13, pp. 261–262, 268",
      "blocks": [
        { "t": "p", "text": "Earthquakes are the most unpredictable and destructive of hazards (NCERT p. 55). In India they come mainly from plate movement: the Indian plate moves about one centimetre a year north and north-east, and this movement is constantly obstructed by the Eurasian plate. The locked plates store energy which is released suddenly as an earthquake (pp. 55–56). NIOS adds that despite research, earthquakes cannot be forecast; sensors give only seconds of warning (p. 261)." },
        { "t": "p", "text": "NCERT lists the most vulnerable areas: Jammu and Kashmir, Ladakh, Himachal Pradesh, Uttarakhand, Sikkim, the Darjeeling area of West Bengal and all seven north-eastern states. Earthquakes have also struck the peninsula — Gujarat (1819, 1956, 2001) and Maharashtra (Koyna 1967, Latur 1993) — possibly due to activity along the Bhima (Krishna) fault near Latur and Osmanabad (p. 56)." },
        { "t": "table", "head": ["Zone (NIOS)", "Risk", "Areas (NIOS p. 268)"], "rows": [
          ["Zone V", "Highest", "North-east India, parts of J&K, Himachal Pradesh, Uttarakhand, Rann of Kachchh, part of north Bihar, Andaman & Nicobar Islands"],
          ["Zone IV", "High", "Parts of J&K and HP, Delhi NCT, Sikkim, northern UP, Bihar and West Bengal, parts of Gujarat and Maharashtra"],
          ["Zone III", "Moderate", "Kerala, Goa, Lakshadweep, southern UP, Gujarat and WB, parts of Punjab, Rajasthan, MP, Bihar, Jharkhand, Chhattisgarh, Maharashtra, Odisha, AP, Tamil Nadu, Karnataka"],
          ["Zone II", "Low", "The rest of the country"]
        ], "caption": "Seismic zones of India (NIOS 316 Lesson 13, p. 268)" },
        { "t": "tree", "title": "Seismic zones (BIS scheme)", "root": { "text": "Seismic zones", "children": [{ "text": "Zone V", "note": "highest: north-east, parts of J&K, HP, Uttarakhand, Kachchh, north Bihar, A&N" }, { "text": "Zone IV", "note": "high: Delhi, Sikkim, north UP, Bihar, West Bengal" }, { "text": "Zone III", "note": "moderate: Kerala, Goa, Lakshadweep and others" }, { "text": "Zone II", "note": "low: rest of India, including the Deccan" }] }, "caption": "NIOS 316 Geography, Lesson 13, p. 268." },
        { "t": "callout", "kind": "warn", "title": "Five zones or four?", "text": "NCERT (p. 56) describes five zones (very high, high, moderate, low, very low), based on an analysis of more than 1,200 earthquakes. NIOS (p. 268) uses the Bureau of Indian Standards' four numbered zones, II to V, which is the scheme used today. Zone V = 'very high'. Both books agree that the Deccan plateau is the most stable region." },
        { "t": "callout", "kind": "bihar", "title": "Bihar on the seismic map", "text": "NCERT (p. 56): the very high damage-risk zone includes the area north of Darbhanga and Araria along the Indo-Nepal border; the rest of northern Bihar is in the high zone. NIOS (p. 261): 'The Bihar earthquake of 1934 killed 10,000 people'. Added from standard textbooks: that earthquake struck on 15 January 1934 (magnitude about 8) with its epicentre in eastern Nepal; Patna lies in Zone IV." },
        { "t": "list", "items": [
          "Effects (NCERT Table 6.2, p. 57; NIOS pp. 261–262): ground shaking, cracks and fissures, landslides and avalanches, liquefaction and 'fountains of mud', collapse of buildings and dams (Koyna 1967), changes in river courses, fires, and tsunamis.",
          "Gujarat, 26 January 2001: more than 25,000 deaths (NIOS p. 261). Kangra, 1905: about 20,000 deaths (NIOS p. 261).",
          "Mitigation (NCERT p. 57; NIOS p. 272): seismological centres and GPS to monitor plate movement; vulnerability maps; earthquake-resistant building design and retrofitting of old buildings; lightweight materials in high-risk zones; earthquake insurance."
        ] },
        { "t": "h", "text": "Tsunami" },
        { "t": "p", "text": "An undersea earthquake or volcanic eruption that suddenly displaces the sea floor sets off very long waves called tsunamis — Japanese for 'harbour waves' (NCERT p. 59). In the open ocean they are barely noticed; as they enter shallow water near the coast they slow down, bunch up and rise — NCERT says up to 15 m — and flood low coasts. They are most common along the Pacific 'ring of fire'." },
        { "t": "flow", "title": "How a tsunami builds", "nodes": [
          { "id": "n0", "text": "An undersea earthquake or eruption shifts the sea floor", "kind": "start" },
          { "id": "n1", "text": "Very long waves spread across the ocean, barely noticed" },
          { "id": "n2", "text": "Near the coast they slow down in shallow water" },
          { "id": "n3", "text": "Waves bunch up and rise, up to about 15 m" },
          { "id": "n4", "text": "Low coasts are flooded", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 11 India: Physical Environment, Ch. 6, p. 59." },
        { "t": "callout", "kind": "fact", "title": "26 December 2004", "text": "An earthquake off Sumatra caused the Indian Ocean tsunami. NCERT (p. 59) gives more than 300,000 deaths; NIOS (pp. 261–262) says more than two lakh in South-East Asia, India and Sri Lanka. After it, India joined the International Tsunami Warning System (NCERT p. 59). Added from standard textbooks: India's own Tsunami Early Warning Centre at INCOIS, Hyderabad, started in 2007." },
        { "t": "hinglish", "text": "Indian plate har saal ~1 cm uttar ki or khisakti hai aur Eurasian plate se takrati hai — isliye Himalaya aur uttar Bihar Zone V/IV mein. Deccan sabse surakshit." }
      ]
    },
    {
      "id": "cyclones",
      "title": "4. Tropical cyclones",
      "source": "NCERT India: Physical Environment Ch. 6, pp. 59–60; NIOS 316 Lesson 13, pp. 259–260, 267",
      "blocks": [
        { "t": "p", "text": "Tropical cyclones are intense low-pressure areas confined between 30°N and 30°S, around which high-velocity winds blow (NCERT p. 59). They can be 500–1,000 km across and 12–14 km high. A cyclone works like a heat engine powered by the latent heat released when moist air rising from a warm sea condenses into cloud. Winds blow anticlockwise in the northern hemisphere and clockwise in the southern hemisphere (NIOS p. 259)." },
        { "t": "list", "items": [
          "Conditions for formation (NCERT p. 59): a large and continuous supply of warm, moist air; a strong Coriolis force (so none form between 0° and 5° latitude, where it is too weak); unstable conditions in the troposphere; and no strong vertical wind shear.",
          "Season (NIOS p. 259): mostly post-monsoon (October–December), also pre-monsoon (April–May). NCERT: Bay of Bengal cyclones are most frequent in October–November (p. 60).",
          "Movement (NIOS p. 259): from east to west in the Bay, starting at 15–30 km/h; winds may exceed 250 km/h in extreme cases. NCERT gives an average velocity of about 180 km/h (p. 60).",
          "Storm surge: winds pile sea water onto the coast, flooding land up to 10–15 km inland; effects felt up to about 50 km (NIOS p. 259). Salt water makes the soil infertile (NIOS p. 260)."
        ] },
        { "t": "flow", "title": "A cyclone's life", "nodes": [
          { "id": "n0", "text": "Warm, moist air over a warm sea (not between 0° and 5°)", "kind": "start" },
          { "id": "n1", "text": "Rising air condenses; latent heat powers the storm" },
          { "id": "n2", "text": "Coriolis force sets it spinning (anticlockwise in the north)" },
          { "id": "n3", "text": "It moves east to west across the Bay" },
          { "id": "n4", "text": "Landfall: winds, rain and storm surge up to 10–15 km inland" },
          { "id": "n5", "text": "Cut off from the sea, it weakens", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"],
          ["n4", "n5"]
        ], "caption": "NCERT Class 11 India: Physical Environment, Ch. 6, pp. 59–60; NIOS 316 Geography, Lesson 13, p. 259." },
        { "t": "bars", "title": "Where cyclones strike India", "unit": "of every 100 cyclones", "items": [
          { "label": "East coast", "parts": [["Cyclones", 85]], "note": "about 85" },
          { "label": "West coast", "parts": [["Cyclones", 15]], "note": "about 15" }
        ], "caption": "NIOS 316 Geography, Lesson 13, p. 267." },
        { "t": "callout", "kind": "fact", "title": "East coast takes most of the hits", "text": "NIOS (p. 267): out of 100 cyclones, about 85 strike the east coast and 15 the west coast. Most cyclone-prone states: West Bengal, Odisha, Andhra Pradesh and Tamil Nadu; on the west coast, Gujarat. The 'super cyclone' that originated near the Andaman & Nicobar Islands struck Odisha on 29 October 1999 (NIOS p. 259)." },
        { "t": "p", "text": "NCERT notes that cyclones, unlike earthquakes, can be tracked and predicted, so cyclone shelters, embankments, dykes, reforestation of coasts and timely warnings save many lives (p. 67). NIOS lists household precautions: secure loose roofing and objects, keep a lantern, batteries and dry food ready, and listen to official radio warnings (pp. 272–273)." },
        { "t": "hinglish", "text": "Cyclone ek 'heat engine' hai — garam samudra ki bhaap ka latent heat isko taakat deta hai. Zameen par aate hi kamzor ho jaata hai, kyunki fuel (nami) khatam." }
      ]
    },
    {
      "id": "floods",
      "title": "5. Floods — and why north Bihar suffers",
      "source": "NCERT India: Physical Environment Ch. 6, pp. 60–62; NIOS 316 Lesson 13, pp. 257–258, 266, 270–271",
      "blocks": [
        { "t": "p", "text": "A flood occurs when water overflows a river channel or coast and submerges land that is normally dry. Unlike most disasters, floods build up relatively slowly and often occur in well-identified regions at expected times of year (NCERT p. 60). NIOS lists three types — river floods, flash floods and coastal floods (p. 257)." },
        { "t": "list", "items": [
          "Natural causes (NCERT p. 60; NIOS p. 258): heavy rainfall in the catchment; silting of river beds that reduces carrying capacity; cloudbursts; snowmelt and glacial-lake outbursts; changes in river course; cyclone storm surges and tsunamis.",
          "Human causes: deforestation of catchments, unscientific farming, blocking of natural drainage by roads, railways, bridges and canals, encroachment on flood plains, and dam failure (NCERT p. 60; NIOS p. 258)."
        ] },
        { "t": "p", "text": "The Rashtriya Barh Ayog (National Flood Commission) identified 40 million hectares of land as flood-prone (NCERT p. 61). NIOS puts it at about 12% of the country, and adds that about 75% of total flood damage occurs in the northern plains and eastern India drained by the Ganga and Brahmaputra and their tributaries (p. 266)." },
        { "t": "tree", "title": "Why floods happen", "root": { "text": "Causes of floods", "children": [{ "text": "Natural", "note": "heavy rain, silted beds, cloudbursts, snowmelt, course changes, storm surge" }, { "text": "Human", "note": "deforestation, blocked drainage, floodplain encroachment, dam failure" }] }, "caption": "NCERT Class 11 India: Physical Environment, Ch. 6, p. 60; NIOS 316 Geography, Lesson 13, p. 258." },
        { "t": "flow", "title": "The Kosi breach of 2008", "nodes": [
          { "id": "n0", "text": "Heavy silt raises the Kosi's bed between embankments", "kind": "start" },
          { "id": "n1", "text": "August 2008: the eastern embankment breaks at Kusaha, Nepal" },
          { "id": "n2", "text": "The river swings east into Supaul, Madhepura, Araria, Saharsa, Purnia" },
          { "id": "n3", "text": "Over 30 lakh people affected", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "Added from standard textbooks (see the Bihar callout below)." },
        { "t": "table", "head": ["Region", "Flood type (NCERT p. 61; NIOS p. 266)"], "rows": [
          ["Assam, West Bengal, Bihar (and UP — NIOS)", "Chronically flood-prone; Ganga–Brahmaputra plains"],
          ["Rajasthan, Gujarat, Haryana, Punjab", "Flash floods after intense monsoon rain"],
          ["Tamil Nadu", "Floods in November–January from the retreating monsoon"],
          ["Recent additions (NIOS)", "Kashmir floods 2014; Chennai floods 2015"]
        ], "caption": "Flood-prone regions of India" },
        { "t": "callout", "kind": "bihar", "title": "Bihar and the Kosi", "text": "Both books name Bihar among the most flood-prone states. The rivers that flood north Bihar — Kosi, Gandak, Bagmati, Kamla-Balan, Mahananda — come down from Nepal carrying heavy silt and shift their beds. Added from standard textbooks: the Kosi is called the 'Sorrow of Bihar'; in August 2008 its eastern embankment breached at Kusaha in Nepal and the river swung east into Supaul, Madhepura, Araria, Saharsa and Purnia, affecting over 30 lakh people. About three-quarters of Bihar's area is often described as flood-prone. Meanwhile parts of south Bihar face drought — the pairing BPSC Mains keeps asking about." },
        { "t": "list", "items": [
          "Flood benefits (NCERT p. 61): floods deposit fertile silt; in Majuli (Brahmaputra) farmers grow rice after floods.",
          "Flood harm: loss of life, crops, cattle and property; water-borne diseases such as cholera, gastroenteritis and hepatitis (NCERT p. 61).",
          "Control (NCERT p. 62; NIOS pp. 270–271): reservoirs and dams, embankments, afforestation of catchments, removal of encroachments from flood plains, flood forecasting and warning, and raising houses in flood-prone areas."
        ] },
        { "t": "callout", "kind": "exam", "title": "Mains angle: science and technology", "text": "For the 65th–67th GS II questions, link technology to each stage: satellite rainfall estimates and river-gauge telemetry for forecasting; flood-inundation mapping from remote sensing; SMS and app alerts; boats and drones for rescue; GIS-based embankment monitoring; flood-resistant raised houses; and crop insurance. (Examples here are a study framework, not from the books.)" }
      ]
    },
    {
      "id": "droughts",
      "title": "6. Droughts and heat waves",
      "source": "NCERT India: Physical Environment Ch. 6, pp. 64–66; NIOS 316 Lesson 13, pp. 258–259, 265, 271–272",
      "blocks": [
        { "t": "p", "text": "Drought is a complex phenomenon in which water is scarce for a long period because rainfall is deficient, evaporation is high and surface and ground water are over-used (NCERT p. 64). IMD calls it drought when the annual rainfall is less than 75% of normal (NIOS p. 258). Hindi words: akal, anavrishti (NIOS p. 258)." },
        { "t": "terms", "items": [
          ["Meteorological drought", "Prolonged inadequate rainfall, uneven over time and space (NCERT p. 64)."],
          ["Agricultural drought", "Low soil moisture causes crops to fail. Areas with more than 30% of gross cropped area under irrigation are excluded from the drought-prone category (NCERT p. 64)."],
          ["Hydrological drought", "Water in reservoirs, aquifers, lakes falls below what rainfall can replenish (NCERT p. 65)."],
          ["Ecological drought", "A natural ecosystem's productivity falls because of water shortage, damaging the environment (NCERT p. 65)."]
        ] },
        { "t": "tree", "title": "Four kinds of drought", "root": { "text": "Drought", "children": [{ "text": "Meteorological", "note": "too little rain for too long" }, { "text": "Agricultural", "note": "low soil moisture; crops fail" }, { "text": "Hydrological", "note": "reservoirs and aquifers fall" }, { "text": "Ecological", "note": "ecosystems lose productivity" }] }, "caption": "NCERT Class 11 India: Physical Environment, Ch. 6, pp. 64–65." },
        { "t": "p", "text": "Every year about 19% of India's area and 12% of its population are affected by drought; about 30% of the area is drought-prone, affecting some 50 million people (NCERT p. 65). NIOS gives a broader figure — about 68% of the country is prone to drought in varying degrees: areas getting 75–112.5 cm rain (35% of the area) are drought-prone and areas getting less than 75 cm (33%) are chronically drought-prone (p. 258). 283 of 640 districts (2011) are rain-deficient (p. 265)." },
        { "t": "table", "head": ["Drought zone (NCERT p. 65)", "Areas"], "rows": [
          ["Extreme", "Most of Rajasthan west of the Aravalis, Marusthali and Kachchh; Jaisalmer and Barmer get under 90 mm rain"],
          ["Severe", "Eastern Rajasthan, most of MP, eastern Maharashtra, interior Karnataka plateau, interior Andhra Pradesh, Tamil Nadu, Jharkhand plateau, interior Odisha"],
          ["Moderate", "Northern Rajasthan, Haryana, southern UP, rest of Gujarat, Maharashtra (except Konkan), Jharkhand, Coimbatore plateau, interior Karnataka"]
        ], "caption": "Drought-prone areas of India" },
        { "t": "callout", "kind": "fact", "title": "Rajasthani folk words (NCERT p. 66)", "text": "Akal = shortage of grain; jalkal = shortage of water; trinkal = shortage of fodder; trikal = all three together, the worst." },
        { "t": "list", "items": [
          "Effects: crop failure, food and fodder shortage, death of cattle, migration, malnutrition and disease (NCERT p. 65; NIOS p. 259).",
          "Measures (NCERT p. 66; NIOS pp. 271–272): safe drinking water and food relief; rainwater harvesting; check dams and ponds; drought-resistant crops; drip and sprinkler irrigation; afforestation; interlinking of rivers; remote sensing to find groundwater."
        ] },
        { "t": "callout", "kind": "exam", "title": "Heat wave — the 69th CCE trap", "text": "Added from standard textbooks (IMD criterion, also stated in BPSC's official remark on 69th Q82): a heat wave is considered when the maximum temperature reaches at least 40 °C in the plains or at least 30 °C in hilly regions. The question swapped the two numbers, so neither statement was correct. NCERT lists heat wave (loo) and cold wave among atmospheric hazards (p. 55)." },
        { "t": "callout", "kind": "bihar", "title": "Lightning in Bihar", "text": "Added from standard textbooks: lightning (thunderstorm strikes in the pre-monsoon and monsoon months) kills more people in Bihar in many years than any other natural hazard. The state promotes lightning-alert apps (such as the central 'Damini' app) and farmer awareness. NCERT classifies lightning as an atmospheric hazard (p. 55)." }
      ]
    },
    {
      "id": "landslides",
      "title": "7. Landslides",
      "source": "NCERT India: Physical Environment Ch. 6, pp. 66–67; NIOS 316 Lesson 13, pp. 260–261, 267, 272",
      "blocks": [
        { "t": "p", "text": "A landslide is the rapid slipping of rock, earth or debris down a mountain slope or river bank (NIOS p. 260). It occurs when shear stress on a slope exceeds the frictional strength holding the material. Landslides are closely linked to relief, geology, slope, vegetation and land use, so they are local and hard to generalise (NCERT p. 66)." },
        { "t": "table", "head": ["Zone (NCERT pp. 66–67)", "Areas"], "rows": [
          ["Very high vulnerability", "Young, unstable Himalaya, Andaman & Nicobar, high-rainfall Western Ghats and Nilgiris, north-eastern region; areas of earthquakes and heavy human activity (roads, dams)"],
          ["High vulnerability", "Similar to the above; all Himalayan states and the north-east except the plains of Assam"],
          ["Moderate to low", "Trans-Himalaya (Ladakh, Spiti), Aravalli, rain-shadow areas of the Western and Eastern Ghats and Deccan, and mining areas in Jharkhand, Odisha, Chhattisgarh, MP, Maharashtra, AP, Karnataka, TN, Goa, Kerala"],
          ["Other areas (safe)", "Rajasthan, Haryana, UP, Bihar, West Bengal (except Darjiling), Assam (except Karbi Anglong) and the southern coastal states"]
        ], "caption": "Landslide vulnerability zones" },
        { "t": "flow", "title": "How a slope fails", "nodes": [
          { "id": "n0", "text": "Heavy rain soaks the slope", "kind": "start" },
          { "id": "n1", "text": "Deforestation, road blasting or jhum have weakened it" },
          { "id": "n2", "text": "Shear stress exceeds the friction holding the material" },
          { "id": "n3", "text": "Rock and debris slide down" },
          { "id": "n4", "text": "Roads are blocked; rivers may be dammed and later burst", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 11 India: Physical Environment, Ch. 6, pp. 66–67; NIOS 316 Geography, Lesson 13, p. 260." },
        { "t": "list", "items": [
          "Causes (NIOS p. 260): heavy rain (the main trigger), deforestation, earthquakes and volcanic eruptions, road building by blasting, shifting cultivation in the north-east, and tourism and construction in fragile mountains.",
          "Effects: roads and railways blocked, rivers dammed (which may later burst and flood), loss of life and property, scarcity of water sources (NCERT p. 67; NIOS p. 261).",
          "Mitigation (NCERT p. 67; NIOS p. 272): hazard-zonation mapping (micro-zonation on a 1:10,000 scale — NIOS p. 279), banning construction and quarrying in high-risk spots, afforestation and bunds, retaining walls, terrace farming in place of jhum in the north-east, and permanent orchards instead of seasonal crops."
        ] },
        { "t": "callout", "kind": "fact", "title": "Malpa, 1998", "text": "NCERT's exercise asks about the Malpa landslide (p. 69): in August 1998 a landslide at Malpa in Pithoragarh district, Uttarakhand, on the Kailash–Mansarovar route, killed about 200 people including pilgrims (the date and toll are added from standard textbooks)." },
        { "t": "callout", "kind": "bihar", "title": "Bihar is landslide-safe", "text": "NCERT puts Bihar in the 'other areas' (safe) category (p. 67) — a likely one-liner. Bihar's mountain hazards come from Nepal: the rivers carry landslide debris and silt down into the plains, worsening floods." }
      ]
    },
    {
      "id": "management",
      "title": "8. Disaster management: stages, laws, institutions and Sendai",
      "source": "NCERT India: Physical Environment Ch. 6, pp. 54–56, 67–68; NIOS 316 Lesson 13, pp. 269–275",
      "blocks": [
        { "t": "p", "text": "Disaster management covers everything done to avoid or reduce the ill effects of disasters: precaution, mitigation, preparedness, response, recovery and reconstruction (NIOS p. 269). NCERT groups it into three stages (p. 68)." },
        { "t": "table", "head": ["Pre-disaster", "During disaster", "Post-disaster"], "rows": [
          ["Preparedness, prevention, mitigation: data and maps of risk zones, public awareness, disaster plans, early-warning systems", "Response and relief: rescue, evacuation, food, water, shelter, medical care", "Recovery, rehabilitation and reconstruction: rebuilding with disaster-resistant designs, learning lessons"]
        ], "caption": "Three stages of disaster management (NCERT p. 68; NIOS p. 269)" },
        { "t": "flow", "title": "The disaster management cycle (one round)", "nodes": [
          { "id": "n0", "text": "Before: preparedness, prevention, mitigation, early warning", "kind": "start" },
          { "id": "n1", "text": "During: response and relief, rescue, evacuation" },
          { "id": "n2", "text": "After: recovery, rehabilitation, reconstruction (build back better)" },
          { "id": "n3", "text": "Lessons feed the next plan", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "NCERT Class 11 India: Physical Environment, Ch. 6, p. 68; NIOS 316 Geography, Lesson 13, p. 269." },
        { "t": "tree", "title": "Who does what under the DM Act 2005", "root": { "text": "Disaster management bodies", "children": [{ "text": "NDMA", "note": "national authority; chaired by the Prime Minister (added)" }, { "text": "SDMA", "note": "state authority; chaired by the Chief Minister (added)" }, { "text": "DDMA", "note": "district authority; chaired by the Collector (added)" }, { "text": "NDRF", "note": "specialist response force" }, { "text": "NIDM", "note": "training and research, New Delhi" }] }, "caption": "NIOS 316 Geography, Lesson 13, pp. 273–274." },
        { "t": "terms", "items": [
          ["Preparedness", "Measures adopted in advance to respond and cope better (NIOS p. 269)."],
          ["Mitigation", "Reducing harmful effects, e.g. hazard mapping and zonation, safe building codes (NIOS p. 270)."],
          ["Relief", "Immediate help: food, water, shelter, medical care (NIOS p. 270)."],
          ["Response", "Action right after the disaster; first responders are usually local youth and volunteers (NIOS p. 270)."],
          ["Reconstruction", "Rebuilding infrastructure and shelter, sometimes relocating settlements (NIOS p. 270)."]
        ] },
        { "t": "h", "text": "India's legal and institutional framework" },
        { "t": "timeline", "items": [
          ["1994", "Yokohama Strategy for a Safer World (World Conference on Natural Disaster Reduction, 23–27 May 1994) — NCERT pp. 54, 56"],
          ["2005", "Disaster Management Act 2005: India's first major legal step (NIOS p. 273); NCERT quotes its definition of disaster (p. 67)"],
          ["2005–2015", "Hyogo Framework for Action (NIOS p. 274)"],
          ["2009", "National Policy on Disaster Management (NIOS p. 273)"],
          ["2015", "Sendai Framework for Disaster Risk Reduction 2015–2030, adopted 18 March 2015 at the 3rd UN World Conference on DRR, Sendai, Japan (NIOS p. 274)"],
          ["2016", "National Disaster Management Plan — India's first (NIOS p. 273)"]
        ] },
        { "t": "list", "items": [
          "NDMA — National Disaster Management Authority: administers the National Disaster Mitigation Fund and, through the National Executive Committee, the National Disaster Response Fund (NIOS p. 273).",
          "SDMAs and DDMAs — State and District Disaster Management Authorities; states and districts run their own response and mitigation funds (NIOS pp. 273–274).",
          "NDRF — National Disaster Response Force: NIOS (p. 274) describes 8 battalions trained in collapsed-structure search and rescue and medical first response at strategic locations.",
          "NIDM — National Institute of Disaster Management, New Delhi: the national training and research institute (NCERT p. 54; NIOS p. 274).",
          "Aapda Mitra scheme and volunteers from NSS, NCC, Scouts and Guides, Civil Defence and Home Guards (NIOS p. 274)."
        ] },
        { "t": "callout", "kind": "tip", "title": "Added from standard textbooks", "text": "Under the DM Act 2005 the Prime Minister chairs the NDMA, the Chief Minister chairs each SDMA, and the District Collector/Magistrate chairs each DDMA. The NDRF has since grown to 16 battalions. Bihar's SDMA (BSDMA) is at Patna, and the state has its own SDRF." },
        { "t": "callout", "kind": "exam", "title": "64th CCE: NDMA mock drill", "text": "In April 2018 NDMA conducted a mock drill on a CBRN (chemical, biological, radiological and nuclear) emergency. BPSC's official answer: LNJP, Patna — Lok Nayak Jayaprakash (Jay Prakash Narayan) Airport. Remember that disaster management also covers human-made emergencies." },
        { "t": "h", "text": "Sendai Framework 2015–2030" },
        { "t": "list", "items": [
          "Priority 1: Understanding disaster risk.",
          "Priority 2: Strengthening disaster risk governance to manage disaster risk.",
          "Priority 3: Investing in disaster risk reduction for resilience.",
          "Priority 4: Enhancing disaster preparedness for effective response and to 'Build Back Better' in recovery, rehabilitation and reconstruction."
        ] },
        { "t": "p", "text": "Sendai succeeded the Hyogo Framework. It keeps the primary responsibility with the state but shares it with local governments and the private sector, and has seven global targets measured by 38 indicators (NIOS pp. 274–275): reduce disaster deaths, the number of people affected, economic losses relative to GDP, and damage to critical infrastructure such as schools and hospitals (all by 2030); increase the number of countries with national and local DRR strategies (by 2020); increase international cooperation with developing countries; and increase access to multi-hazard early-warning systems." },
        { "t": "callout", "kind": "fact", "title": "68th CCE: drought diplomacy", "text": "The International Drought Resilience Alliance was launched at COP27 (Sharm el-Sheikh, 2022) by Spain and Senegal — BPSC's final key answer is Spain." },
        { "t": "hinglish", "text": "Teen stage yaad rakho: pehle (taiyari, mitigation), dauran (rescue, relief), baad mein (recovery, 'Build Back Better'). Sendai ke 4 priorities aur 7 targets — 2015 se 2030 tak." }
      ]
    },
    {
      "id": "traps",
      "title": "9. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'Every hazard is a disaster' → A hazard becomes a disaster only when it hits people beyond their capacity to cope.",
          "'A tsunami is an atmospheric hazard' → NCERT puts tsunami and storm surge under aquatic hazards.",
          "'Cyclones form right at the equator' → None form between 0° and 5°, where the Coriolis force is too weak.",
          "'Most cyclones hit the west coast' → About 85 of 100 strike the east coast.",
          "'Bihar is landslide-prone' → NCERT puts Bihar in the safe category.",
          "'Heat wave = 30°C in the plains' → 40°C in the plains, 30°C in the hills (BPSC 69th remark).",
          "'IMD drought = rain below 50% of normal' → Annual rain below 75% of normal (NIOS).",
          "'Sendai replaced Yokohama' → Sendai (2015–2030) succeeded the Hyogo Framework (2005–2015)."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks hazard categories, seismic zones of Bihar, cyclone conditions, drought types, landslide zones, the DM Act and Sendai priorities." },
        { "t": "hinglish", "text": "Hazard + kamzori = risk; risk ÷ kshamata = aapda. Cyclone 0°–5° par nahi. 100 mein 85 poorvi tat par. Bihar landslide-safe, par baadh aur bijli." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Hazard becomes disaster only when it affects people; (Hazard + Vulnerability → Risk) / Capacity = Disaster",
      "NCERT classes: atmospheric (blizzard, lightning, cyclone, drought, heat/cold wave), terrestrial (earthquake, landslide, avalanche), aquatic (flood, storm surge, tsunami), biological (locusts, dengue)",
      "Seismic zones II–V; Zone V: NE, J&K, HP, Uttarakhand, Kachchh, north Bihar, A&N; Deccan safest; 1934 Bihar earthquake ~10,000 deaths",
      "Indian plate moves ~1 cm/yr north/north-east; Bhima (Krishna) fault near Latur",
      "Tsunami = 'harbour wave'; 26 Dec 2004 Sumatra; India joined International Tsunami Warning System",
      "Cyclones between 30°N–30°S, none at 0–5° (no Coriolis); anticlockwise in N hemisphere; 85 of 100 hit the east coast; Odisha super cyclone 29 Oct 1999",
      "Rashtriya Barh Ayog: 40 million ha flood-prone; Assam, WB, Bihar chronically flood-prone; TN floods Nov–Jan",
      "Drought types: meteorological, agricultural, hydrological, ecological; IMD: <75% of normal rainfall; akal–jalkal–trinkal–trikal",
      "Heat wave: ≥40 °C plains, ≥30 °C hills (69th CCE)",
      "Bihar is in the landslide-safe zone; Malpa landslide 1998 in Pithoragarh",
      "DM Act 2005; NDMA (PM), SDMA (CM), DDMA (Collector); NDRF; NIDM; NDMP 2016",
      "Yokohama 1994 → Hyogo 2005–15 → Sendai 2015–30 (4 priorities, 7 targets)",
      "About 85 of every 100 cyclones strike India's east coast (NIOS p. 267).",
      "Sendai Framework (2015–2030) has four priorities, seven targets and 38 indicators (NIOS pp. 274–275)."
    ],
    "mains": [
      "Bihar is a flood-prone State. How can the modern technology help to control floods and manage this kind of disaster? Give your explanations with suitable example. (67th CCE Mains, GS Paper II)",
      "Floods and drought in Bihar has been the major hurdles over the years which have constantly affected its growth and prosperity. Discuss the role of science and technology in this kind of disaster management with typical examples. (66th CCE Mains, GS Paper II)",
      "Bihar continues to experience natural disasters like floods and drought on a regular basis. What role can science and technology play in disaster forecasting and management? Explain your answer with practical examples. (65th CCE Mains, GS Paper II)",
      "Examine the recent disasters like 'Bushfire' in Australia and 'Amazon Burn' in Brazil with their causes and impacts on local ecological and global atmospheric conditions. (65th CCE Mains, GS Paper I)",
      "Differentiate between hazard and disaster, and explain the three stages of disaster management. (NIOS terminal question; practice)"
    ],
    "pyqIds": ["69thcceprelims-q82", "64thcceprelims-q27", "68thcceprelims-q77"],
    "note": "All three Prelims questions have official keys. The 71st CCE Geography Optional also asked objective questions on local names of cyclones, the Drought Prone Area Programme and forest degradation from floods and drought in Bihar; they are in the Mains bank. Mains GS Paper II asked about Bihar's floods and drought three years running — prepare one strong answer framework."
  },
  "summary": {
    "points": [
      "A hazard is a potential danger; it becomes a disaster when it strikes vulnerable people beyond their capacity to cope. Human activity on flood plains and slopes is turning more hazards into disasters.",
      "NCERT classes hazards as atmospheric, terrestrial, aquatic and biological; about two-thirds of India's area and people are vulnerable.",
      "Earthquakes come from the Indian plate pushing against the Eurasian plate; the Himalaya, north-east, Kachchh and north Bihar are in the highest zone; the Deccan is the most stable.",
      "Tsunamis are set off by undersea earthquakes; after 2004 India joined the international warning system.",
      "Tropical cyclones form over warm seas between 5° and 30° latitude; the east coast gets about 85% of India's cyclones; they can be forecast, so shelters and warnings save lives.",
      "Floods are worst in the Ganga–Brahmaputra plains — Assam, West Bengal, Bihar, UP; the Kosi is the 'Sorrow of Bihar'.",
      "Droughts are meteorological, agricultural, hydrological or ecological; west Rajasthan is the extreme zone; heat waves are ≥40 °C in plains and ≥30 °C in hills.",
      "Landslides hit the Himalaya, north-east and Western Ghats; Bihar is in the safe zone.",
      "Disaster management has pre-, during- and post-disaster stages; the DM Act 2005 created NDMA, SDMAs, DDMAs and NDRF; Sendai 2015–2030 has 4 priorities and 7 targets.",
      "North Bihar faces floods and earthquakes; south Bihar faces drought; lightning kills many across the state."
    ],
    "dates": [["1905", "Kangra earthquake (~20,000 deaths)"], ["1934", "Bihar–Nepal earthquake (~10,000 deaths)"], ["1967", "Koyna earthquake damages the dam"], ["1984", "Bhopal gas tragedy"], ["1994", "Yokohama Strategy"], ["1999", "Odisha super cyclone (29 Oct)"], ["2001", "Gujarat earthquake (26 Jan)"], ["2004", "Indian Ocean tsunami (26 Dec)"], ["2005", "Disaster Management Act; Hyogo Framework"], ["2008", "Kosi embankment breach at Kusaha (added)"], ["2015", "Sendai Framework (18 Mar)"], ["2016", "First National Disaster Management Plan"]],
    "terms": [["Vulnerability", "How easily people or structures are harmed by a hazard"], ["Storm surge", "Sea water pushed onto the coast by cyclone winds"], ["Tsunami", "'Harbour wave' set off by an undersea earthquake or eruption"], ["Agricultural drought", "Crop failure from low soil moisture"], ["Trikal", "Rajasthani term for shortage of grain, water and fodder together"], ["NDMA", "National Disaster Management Authority, chaired by the PM"], ["NIDM", "National Institute of Disaster Management, New Delhi"], ["Build Back Better", "Sendai priority 4: rebuild safer after a disaster"], ["Storm surge", "Sea water piled onto the coast by cyclone winds"], ["Agricultural drought", "Crop failure from low soil moisture"]],
    "memory": ["Disaster equation: (H + V → R) ÷ C", "Cyclone conditions: Warm sea, Coriolis, Unstable air, No shear — 'WCUN'", "Drought types: 'MAHE' — Meteorological, Agricultural, Hydrological, Ecological", "Frameworks in order: Yokohama (1994) → Hyogo (2005) → Sendai (2015) — 'Y-H-S'", "Bihar: Zone V in the north, floods in the north, drought in the south, safe from landslides", "85 east coast; 0–5° no cyclone; 75% rain = drought"]
  },
  "practice": [
    { "id": "dis-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "According to NCERT's classification, a blizzard is which kind of natural hazard?", "options": ["Terrestrial", "Atmospheric", "Aquatic", "Biological"], "answer": 1, "explain": "Table 6.1, p. 55; also NCERT exercise p. 69." },
    { "id": "dis-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which of these areas of Bihar lies in the very high earthquake-risk zone, according to NCERT?", "options": ["Gaya and Nawada", "The area north of Darbhanga and Araria along the Nepal border", "Rohtas and Kaimur", "Bhagalpur and Banka"], "answer": 1, "explain": "NCERT India: Physical Environment p. 56." },
    { "id": "dis-p3", "type": "tf", "label": "Practice (AI-generated)", "q": "Tropical cyclones commonly form between the equator and 5° latitude because the Coriolis force is strongest there.", "answer": false, "explain": "The Coriolis force is too weak near the equator, so cyclones do not form between 0° and 5° (NCERT p. 59)." },
    { "id": "dis-p4", "type": "mcq", "label": "Practice (AI-generated)", "q": "Out of every 100 cyclones that strike India, roughly how many hit the east coast?", "options": ["15", "50", "70", "85"], "answer": 3, "explain": "NIOS 316 Lesson 13, p. 267." },
    { "id": "dis-p5", "type": "match", "label": "Practice (AI-generated)", "q": "Match the Rajasthani term with what is scarce:\nA. Akal  B. Jalkal  C. Trinkal  D. Trikal\n1. Water  2. All three  3. Grain (food)  4. Fodder", "options": ["A-3, B-1, C-4, D-2", "A-1, B-3, C-4, D-2", "A-3, B-4, C-1, D-2", "A-2, B-1, C-4, D-3"], "answer": 0, "explain": "NCERT p. 66." },
    { "id": "dis-p6", "type": "mcq", "label": "Practice (AI-generated)", "q": "In which category of drought are areas with more than 30% of the gross cropped area under irrigation excluded from the drought-prone category?", "options": ["Meteorological", "Agricultural", "Hydrological", "Ecological"], "answer": 1, "explain": "NCERT p. 64." },
    { "id": "dis-p7", "type": "multi", "label": "Practice (AI-generated)", "q": "Which of the following states does NCERT place in the landslide-safe ('other areas') category?", "options": ["Bihar", "Sikkim", "Rajasthan", "Uttarakhand"], "answer": [0, 2], "explain": "NCERT p. 67: Rajasthan, Haryana, UP, Bihar, WB (except Darjiling) and Assam (except Karbi Anglong) are relatively safe." },
    { "id": "dis-p8", "type": "mcq", "label": "Practice (AI-generated)", "q": "The Sendai Framework for Disaster Risk Reduction covers which period?", "options": ["2005–2015", "2010–2020", "2015–2030", "2020–2035"], "answer": 2, "explain": "NIOS p. 274. Its predecessor was the Hyogo Framework 2005–2015." },
    { "id": "dis-p9", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which is NOT one of the four Sendai priorities?", "options": ["Understanding disaster risk", "Strengthening disaster risk governance", "Building permanent relief camps in every district", "Investing in disaster risk reduction for resilience"], "answer": 2, "explain": "The fourth priority is enhancing preparedness and 'Build Back Better' (NIOS p. 274)." },
    { "id": "dis-p10", "type": "tf", "label": "Practice (AI-generated)", "q": "According to NIOS, Uttar Pradesh, Bihar and Assam are chronically flood-prone states.", "answer": true, "explain": "NIOS p. 266." },
    { "id": "dis-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "Rescue, evacuation and distribution of food and medicine belong to which stage of disaster management?", "options": ["Pre-disaster", "During disaster", "Post-disaster", "Mitigation"], "answer": 1, "explain": "NCERT p. 68; NIOS p. 269." },
    { "id": "dis-p12", "type": "mcq", "label": "Practice (AI-generated)", "q": "The word 'tsunami' comes from Japanese and means", "options": ["Sea storm", "Harbour wave", "Earth shaking", "Long tide"], "answer": 1, "explain": "NCERT p. 59." },
    { "id": "dis-p13", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which kind of drought is defined by falling water in reservoirs and aquifers?", "options": ["Hydrological", "Meteorological", "Agricultural", "Ecological"], "answer": 0, "explain": "NCERT IPE p. 65." },
    { "id": "dis-p14", "type": "mcq", "label": "Practice (AI-generated)", "q": "Under the Disaster Management Act 2005, the NDMA is chaired by the:", "options": ["Prime Minister", "Home Minister", "President", "Cabinet Secretary"], "answer": 0, "explain": "Added from standard textbooks." },
    { "id": "dis-p15", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: NCERT classifies locust attacks as a biological hazard.", "answer": true, "explain": "NCERT Table 6.1, p. 55." }
  ],
  "flashcards": [
    { "q": "When does a hazard become a disaster?", "a": "When it affects people and the losses exceed their capacity to cope." },
    { "q": "Disaster equation (NIOS)", "a": "(Natural Hazard + Vulnerability → Risk) / Capacity = Disaster" },
    { "q": "NCERT's four classes of natural hazards", "a": "Atmospheric, terrestrial, aquatic, biological" },
    { "q": "How fast does the Indian plate move, and where?", "a": "About 1 cm a year, north and north-east, against the Eurasian plate" },
    { "q": "Which parts of Bihar are in the highest seismic zone?", "a": "North of Darbhanga and Araria along the Nepal border (NCERT); part of north Bihar (NIOS)" },
    { "q": "Deaths in the 1934 Bihar earthquake (NIOS)", "a": "About 10,000" },
    { "q": "Latitude band of tropical cyclones; band with none", "a": "30°N–30°S; none between 0° and 5° (weak Coriolis)" },
    { "q": "Share of Indian cyclones hitting the east coast", "a": "About 85 of 100 (NIOS)" },
    { "q": "Flood-prone area found by the Rashtriya Barh Ayog", "a": "40 million hectares" },
    { "q": "Which state's floods come in Nov–Jan, and why?", "a": "Tamil Nadu — the retreating (north-east) monsoon" },
    { "q": "IMD definition of drought", "a": "Annual rainfall below 75% of normal" },
    { "q": "Heat wave thresholds (69th CCE)", "a": "≥40 °C in plains, ≥30 °C in hilly regions" },
    { "q": "Three stages of disaster management", "a": "Pre-disaster, during disaster, post-disaster" },
    { "q": "Who chairs the NDMA? (added)", "a": "The Prime Minister" },
    { "q": "Where and when was the Sendai Framework adopted?", "a": "Sendai, Japan, 18 March 2015, at the 3rd UN World Conference on DRR" },
    { "q": "Which countries launched the International Drought Resilience Alliance at COP27?", "a": "Spain and Senegal (68th CCE)" },
    { "q": "Four NCERT hazard groups?", "a": "Atmospheric, terrestrial, aquatic, biological" },
    { "q": "Share of cyclones hitting the east coast?", "a": "About 85%" },
    { "q": "Kosi breach year and place?", "a": "2008, Kusaha (Nepal)" },
    { "q": "Disaster stages?", "a": "Before, during, after" }
  ]
});
