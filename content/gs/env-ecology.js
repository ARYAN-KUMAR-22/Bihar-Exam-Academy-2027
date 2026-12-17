/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/env-ecology.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "env-ecology",
  "subjectId": "science",
  "unitId": "sci-u2",
  "title": "Ecology, biodiversity and climate change",
  "status": "complete",
  "estMinutes": 90,
  "sources": [
    { "label": "NCERT Class 10 – Science, Ch. 13 \"Our Environment\" (pp. 208–217)", "path": "02_NCERT_Books/English/Science/Class 10 - Science/Chapter 13.pdf" },
    { "label": "NCERT Class 9 – Exploration, Ch. 13 \"Earth as a System: Energy, Matter, and Life\" (pp. 252–272)", "path": "02_NCERT_Books/English/Science/Class 09 - Exploration/Chapter 13.pdf" },
    { "label": "NCERT Class 8 – Curiosity, Ch. 12 \"How Nature Works in Harmony\" (pp. 190–209)", "path": "02_NCERT_Books/English/Science/Class 08 - Curiosity/Chapter 12.pdf" },
    { "label": "NCERT Class 11 – Fundamentals of Physical Geography, Ch. 14 \"Biodiversity and Conservation\" (pp. 114–120)", "path": "02_NCERT_Books/English/Geography/Class 11 - Fundamentals of Physical Geography/Chapter 14.pdf" },
    { "label": "NIOS Geography 316, Lesson 15 \"Forests and Biodiversity\"", "path": "07_NIOS_Study_Material/316 Geography/English/Lesson 15 - Lesson-15 (Forests and Biodiversity).pdf" },
    { "label": "NIOS Geography 316, Lesson 9 \"Climate and Climate Change\" (pp. 177–196)", "path": "07_NIOS_Study_Material/316 Geography/English/Lesson 09 - Lesson-9 (Climate and Climate Change).pdf" },
    { "label": "NIOS Political Science 317, Lesson 23 \"Environmental Awareness\" (pp. 249–256)", "path": "07_NIOS_Study_Material/317 Political Science/English/Lesson 23 - Environmental Awareness.pdf" },
    { "label": "BPSC 69th and 71st CCE Prelims (keys with remarks)", "path": "01_Previous_Year_Papers/Prelims/71st CCE 2025 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "Ecosystems, food chains, the 10% law, biological magnification, ozone depletion and waste follow NCERT Class 10 Ch. 13; the greenhouse effect and the carbon and nitrogen cycles follow NCERT Class 9 Exploration Ch. 13; decomposers follow Class 8 Ch. 12; biodiversity, hotspots, megadiversity and IUCN categories follow NCERT Class 11 Physical Geography Ch. 14; conservation methods, Project Tiger, Ramsar and India's hotspots follow NIOS Lesson 15; IPCC, Kyoto and Paris follow NIOS Lesson 9; Stockholm 1972 follows NIOS Political Science Lesson 23. Pages are printed pages. Current counts (tiger reserves, Ramsar sites), COP outcomes, India's climate targets, environmental laws and national schemes are marked 'added'. PYQ answers come only from official BPSC keys; 70th-exam answers are not shown. December 2026 expansion: diagrams follow NCERT Class 10 Ch. 13, Class 9 Ch. 13, Class 11 FPG Ch. 14 and NIOS L15.",
  "intro": {
    "about": "How ecosystems work (food chains, energy flow, nutrient cycles), why biodiversity matters and how India protects it, and the climate-change story – from the ozone layer and greenhouse effect to Kyoto, Paris and the latest COPs – with Bihar's wildlife and wetlands.",
    "why": "Environment questions appear every year in both the science and current-affairs blocks: IUCN categories, ozone day, COP outcomes, national schemes such as MISHTI and LiFE, the Gangetic dolphin, and Bihar's tiger reserve and bird sanctuaries.",
    "outcomes": [
      "Explain food chains, the 10% law and biological magnification",
      "Describe the greenhouse effect, ozone depletion and the carbon and nitrogen cycles",
      "Use IUCN categories and distinguish in-situ from ex-situ conservation",
      "Trace the climate treaties from Stockholm 1972 to COP29 Baku",
      "Recall India's climate targets, environmental laws and Bihar's protected areas"
    ]
  },
  "topics": [
    {
      "id": "ecosystem",
      "title": "1. Ecosystems, food chains and energy flow",
      "source": "NCERT Cl. 10 Ch. 13; Cl. 8 Ch. 12",
      "blocks": [
        { "t": "p", "text": "An ecosystem is all the interacting organisms of an area (biotic components) together with non-living factors such as temperature, rainfall, wind, soil and minerals (abiotic components) (Cl. 10, p. 208). Each step of a food chain is a trophic level: producers (autotrophs) first, herbivores (primary consumers) second, then carnivores (p. 210)." },
        { "t": "tree", "title": "Parts of an ecosystem", "root": { "text": "Ecosystem", "children": [{ "text": "Biotic", "children": [{ "text": "Producers", "note": "green plants (autotrophs)" }, { "text": "Consumers", "note": "herbivores, carnivores" }, { "text": "Decomposers", "note": "bacteria, fungi" }] }, { "text": "Abiotic", "note": "temperature, rainfall, wind, soil, minerals" }] }, "caption": "NCERT Class 10 Science, Ch. 13, pp. 208–210." },
        { "t": "flow", "title": "A food chain and the 10% law", "nodes": [
          { "id": "n0", "text": "Sun", "kind": "start" },
          { "id": "n1", "text": "Producers (grass)" },
          { "id": "n2", "text": "Primary consumers (deer)" },
          { "id": "n3", "text": "Secondary consumers (lion)" },
          { "id": "n4", "text": "Decomposers recycle nutrients from all levels", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 10 Science, Ch. 13, p. 210. Example animals are illustrative." },
        { "t": "list", "items": [
          "On average only 10% of the food eaten at one level becomes body matter available to the next – the 10% law – so food chains rarely have more than three or four steps (p. 210).",
          "Energy flow is unidirectional: it never returns from herbivores to plants or from plants to the Sun (p. 211).",
          "Biological magnification: non-biodegradable chemicals such as pesticides build up at each trophic level, reaching the highest concentrations in humans at the top (p. 212).",
          "Decomposers (saprotrophs) break down dead matter and recycle nutrients – 'in nature, nothing is wasted' (Cl. 8, p. 201).",
          "Biodegradable substances are broken down by biological processes; non-biodegradable ones persist and harm the ecosystem (Cl. 10, p. 214)."
        ] },
        { "t": "bars", "title": "Worked example (illustrative numbers): energy passed up a food chain", "unit": "joules", "items": [
          { "label": "Producers", "parts": [["Energy", 10000]], "note": "10,000" },
          { "label": "Herbivores", "parts": [["Energy", 1000]], "note": "1,000" },
          { "label": "Carnivores", "parts": [["Energy", 100]], "note": "100" },
          { "label": "Top carnivores", "parts": [["Energy", 10]], "note": "10" }
        ], "caption": "Applies NCERT's 10% law (Class 10 p. 210)." },
        { "t": "hinglish", "text": "Energy ek hi disha mein behti hai; har star par sirf 10% aage jaata hai. Zehar (DDT) upar ke star par sabse zyada jama hota hai." }
      ]
    },
    {
      "id": "cycles",
      "title": "2. Ozone layer, greenhouse effect and nutrient cycles",
      "source": "NCERT Cl. 10 Ch. 13; Cl. 9 Ch. 13",
      "blocks": [
        { "t": "list", "items": [
          "Ozone (O₃) is poisonous near the ground but in the upper atmosphere it shields Earth from the Sun's ultraviolet radiation (Cl. 10, p. 212).",
          "Ozone fell sharply in the 1980s because of chlorofluorocarbons (CFCs) used in refrigerants and fire extinguishers. In 1987 UNEP forged an agreement to freeze CFC production at 1986 levels (p. 213) – the Montreal Protocol (added name). 16 September, the day it was signed, is World Ozone Day (added; 71st key).",
          "Greenhouse gases – carbon dioxide, methane and water vapour – trap the heat Earth re-radiates as infrared, keeping it warm enough for life; extra CO₂ from human activity enhances the effect and causes global warming (Cl. 9, pp. 254, 258).",
          "Venus is hotter than Mercury, though farther from the Sun, because its thick atmosphere causes a runaway greenhouse effect (p. 258).",
          "UV rays (100–400 nm) damage eyes and skin and raise cancer risk (p. 254).",
          "Carbon cycles between the atmosphere, biosphere, geosphere (carbonates, fossil fuels) and hydrosphere; photosynthesis removes CO₂ and respiration returns it (pp. 262–263).",
          "In the nitrogen cycle – fixation, assimilation, ammonification, nitrification, denitrification – Rhizobium (legume root nodules) and Azotobacter (soil) fix atmospheric N₂ into ammonia (p. 264)."
        ] },
        { "t": "flow", "title": "How CFCs thin the ozone layer", "nodes": [
          { "id": "n0", "text": "CFCs released from refrigerants and fire extinguishers", "kind": "start" },
          { "id": "n1", "text": "They drift up to the stratosphere" },
          { "id": "n2", "text": "UV light breaks them, freeing chlorine" },
          { "id": "n3", "text": "Chlorine destroys ozone (O₃)" },
          { "id": "n4", "text": "More UV reaches the ground; Montreal Protocol (1987) freezes CFCs", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 10 Science, Ch. 13, pp. 212–213." },
        { "t": "flow", "title": "The greenhouse effect", "nodes": [
          { "id": "n0", "text": "Sunlight passes through the atmosphere", "kind": "start" },
          { "id": "n1", "text": "The ground warms and re-radiates infrared" },
          { "id": "n2", "text": "CO₂, methane and water vapour trap this heat" },
          { "id": "n3", "text": "Extra CO₂ from human activity traps more: global warming", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "NCERT Class 9 Exploration, Ch. 13, pp. 254, 258." },
        { "t": "callout", "kind": "fact", "title": "Indian scientists in NCERT", "text": "Anna Mani mapped solar radiation across India; with S. Rangarajan she published 'Solar Radiation Over India' (1982), the country's first insolation atlas (Cl. 9, p. 255)." },
        { "t": "hinglish", "text": "Ozone = UV ki chhatri; CFC isse khaati hai; Montreal 1987; 16 September Ozone Diwas. CO₂, methane = greenhouse gas." }
      ]
    },
    {
      "id": "biodiversity",
      "title": "3. Biodiversity and its threats",
      "source": "NCERT Cl. 11 Geography Ch. 14; NIOS L15",
      "blocks": [
        { "t": "list", "items": [
          "Biodiversity exists at three levels – genetic, species and ecosystem. It is richest in the tropics and declines towards the poles (pp. 115–116).",
          "Estimates of global species range from 2 to 100 million, with 10 million the best estimate; 99% of species that ever lived are extinct (p. 115).",
          "Twelve tropical countries are megadiversity centres: Mexico, Colombia, Ecuador, Peru, Brazil, DR Congo, Madagascar, China, India, Malaysia, Indonesia and Australia (p. 118).",
          "Biodiversity hotspots are species-rich, threatened areas identified by their vegetation (p. 118). India has parts of four: the Himalayas, Indo-Burma, the Western Ghats–Sri Lanka, and Sundaland (Nicobar Islands) (NIOS L15, p. 33)."
        ] },
        { "t": "tree", "title": "Levels of biodiversity", "root": { "text": "Biodiversity", "children": [{ "text": "Genetic", "note": "variety within a species" }, { "text": "Species", "note": "variety of species" }, { "text": "Ecosystem", "note": "variety of habitats" }] }, "caption": "NCERT Class 11 FPG, Ch. 14, pp. 115–116." },
        { "t": "tree", "title": "India's four biodiversity hotspots", "root": { "text": "Hotspots in India", "children": [{ "text": "Himalaya" }, { "text": "Indo-Burma" }, { "text": "Western Ghats–Sri Lanka" }, { "text": "Sundaland", "note": "Nicobar Islands" }] }, "caption": "NIOS 316 Lesson 15, p. 33." },
        { "t": "table", "head": ["IUCN category", "Meaning"], "rows": [
          ["Endangered", "In danger of extinction (NCERT p. 117; 71st key)"],
          ["Vulnerable", "Likely to become endangered in the near future if threats continue"],
          ["Rare", "Very small world population, confined to limited areas"],
          ["Critically Endangered (added)", "Extremely high risk – e.g. Great Indian Bustard, gharial"],
          ["Extinct in the Wild (added)", "Survives only in captivity"]
        ], "caption": "NCERT gives the older three-way grouping; the IUCN Red List now uses Extinct, Extinct in the Wild, Critically Endangered, Endangered, Vulnerable, Near Threatened, Least Concern" },
        { "t": "hinglish", "text": "Bharat mein 4 hotspot: Himalaya, Indo-Burma, Pashchimi Ghat, Sundaland (Nicobar). Endangered = vilupti ke khatre mein." }
      ]
    },
    {
      "id": "conservation",
      "title": "4. Conservation in India and Bihar",
      "source": "NIOS L15; added",
      "blocks": [
        { "t": "table", "head": ["Method", "Examples"], "rows": [
          ["In-situ (in the natural habitat)", "National parks, wildlife sanctuaries, biosphere reserves, conservation and community reserves (NIOS p. 32)"],
          ["Ex-situ (outside the habitat)", "Zoos, botanical gardens, captive breeding, gene and seed banks (p. 32)"]
        ], "caption": "Two approaches" },
        { "t": "tree", "title": "Two ways to conserve", "root": { "text": "Conservation", "children": [{ "text": "In-situ", "note": "in the natural home", "children": [{ "text": "National parks" }, { "text": "Sanctuaries" }, { "text": "Biosphere reserves" }] }, { "text": "Ex-situ", "note": "outside the home", "children": [{ "text": "Zoos, botanical gardens" }, { "text": "Seed and gene banks" }, { "text": "Captive breeding" }] }] }, "caption": "NIOS 316 Lesson 15, p. 32." },
        { "t": "list", "items": [
          "Project Tiger began in 1973 with 9 reserves; NIOS gives 53 tiger reserves in 2022 (p. 34). (Added: about 58 by 2025.)",
          "The Biological Diversity Act was passed in 2002 (p. 34).",
          "The Ramsar Convention on wetlands was signed in 1971 in Ramsar, Iran; NIOS counts 75 Indian sites in 2022 (p. 36). (Added: India now has over 90.)",
          "Gulf of Mannar Biosphere Reserve – 21 islands with coral reefs, seagrass, mangroves and salt marshes – is India's richest marine-biodiversity region (69th key).",
          "Asian giant tortoises (Manouria emys) bred in captivity were released into Ntangki National Park, Nagaland (69th key)."
        ] },
        { "t": "callout", "kind": "bihar", "title": "Bihar's protected areas", "text": "Valmiki is Bihar's only national park and tiger reserve (71st key). Vikramshila Gangetic Dolphin Sanctuary (Bhagalpur) protects the Gangetic river dolphin – India's National Aquatic Animal, Endangered on the IUCN Red List, effectively blind (no crystalline lens), hunting by echolocation (69th key: all four statements correct). BirdLife International recognised the Nagi Bird Sanctuary (Jamui) as an Important Bird and Biodiversity Area (71st key). Ramsar sites include Kanwar Jheel and the Nagi and Nakti sanctuaries (added)." },
        { "t": "hinglish", "text": "In-situ = ghar mein bachao (national park); ex-situ = bahar (zoo, seed bank). Bihar: Valmiki tiger, Vikramshila dolphin, Nagi-Nakti pakshi." }
      ]
    },
    {
      "id": "climate",
      "title": "5. Climate change and global agreements",
      "source": "NIOS L9; NIOS Pol. Sci. L23; added",
      "blocks": [
        { "t": "timeline", "items": [
          ["1972", "UN Conference on the Human Environment, Stockholm – Indira Gandhi the only head of government to attend; 'poverty is the greatest polluter' (NIOS Pol. Sci., pp. 252–253)"],
          ["1987", "Montreal Protocol on ozone-depleting substances (NCERT Cl. 10, p. 213)"],
          ["1988", "IPCC set up by UNEP and WMO (NIOS L9, p. 192)"],
          ["1992", "Rio Earth Summit – UNFCCC, CBD (added)"],
          ["1997", "Kyoto Protocol adopted (in force 2005) – 35 industrialised nations to cut emissions about 5% below 1990 levels by 2012 (NIOS, p. 193)"],
          ["2015", "Paris Agreement adopted (in force 2016) – keep warming well below 2 °C, aim for 1.5 °C; replaced Kyoto (p. 193); International Solar Alliance launched by India and France (added)"],
          ["2021", "COP26 Glasgow – India's 'Panchamrit' and the LiFE movement launched (added; 71st key)"],
          ["2023", "COP28 hosted by the UAE (Dubai) – first global stocktake (added)"],
          ["2024", "COP29 Baku – new finance goal: developed countries to provide at least $300 billion a year to developing nations by 2035 (71st key)"],
          ["2025", "COP30 held in Belém, Brazil (added)"]
        ] },
        { "t": "table", "head": ["India's targets – Panchamrit (added)", "Goal"], "rows": [
          ["Non-fossil power capacity", "500 GW by 2030"],
          ["Renewables' share of energy needs", "50% by 2030"],
          ["Emission cut", "1 billion tonnes by 2030"],
          ["Emission intensity of GDP", "45% below 2005 levels by 2030 (updated NDC, 2022)"],
          ["Net zero", "By 2070"]
        ], "caption": "Announced at COP26, Glasgow" },
        { "t": "tree", "title": "India's Panchamrit at a glance", "root": { "text": "Panchamrit (COP26)", "children": [{ "text": "500 GW non-fossil power", "note": "by 2030" }, { "text": "50% energy from renewables", "note": "by 2030" }, { "text": "Cut 1 billion tonnes of emissions", "note": "by 2030" }, { "text": "45% lower emission intensity", "note": "by 2030, vs 2005" }, { "text": "Net zero", "note": "by 2070" }] }, "caption": "From the table above (added)." },
        { "t": "callout", "kind": "warn", "title": "NIOS slip", "text": "NIOS L9 (p. 187) says temperature has 'risen by 0.18% every 10 years' and may reach '1.5%' by 2040. The units should be degrees Celsius, not per cent – warming is about 0.18 °C per decade, and the 1.5 °C threshold is the Paris goal." },
        { "t": "hinglish", "text": "Kyoto 1997 (amir deshon par bandhan) → Paris 2015 (sab desh, 1.5 °C). Baku 2024: $300 billion saalana 2035 tak. Bharat: net zero 2070." }
      ]
    },
    {
      "id": "policy",
      "title": "6. Indian laws, schemes and clean energy",
      "source": "NIOS Pol. Sci. L23; added",
      "blocks": [
        { "t": "table", "head": ["Law / scheme", "Year", "Purpose"], "rows": [
          ["Wildlife (Protection) Act", "1972", "Protected areas and species schedules (added)"],
          ["Water Act / Air Act", "1974 / 1981", "Pollution control boards (added)"],
          ["Forest (Conservation) Act", "1980", "Central approval for diverting forest land (added)"],
          ["Environment (Protection) Act", "1986", "Umbrella law after the Bhopal gas tragedy (NIOS: laws enacted 1986, p. 252)"],
          ["National Action Plan on Climate Change", "2008", "Eight national missions, incl. Solar (added)"],
          ["National Green Tribunal", "2010", "Fast-track environmental court (added)"],
          ["National Clean Air Programme (NCAP)", "2019", "National strategy to cut particulate pollution (71st key)"],
          ["Perform, Achieve and Trade (PAT)", "2012", "Cuts energy use and emissions in energy-intensive industries (71st key)"],
          ["MISHTI", "Budget 2023-24", "Mangrove plantation along the coast (71st key)"],
          ["Mission LiFE", "COP26, 2021", "Lifestyle for Environment – mindful consumption (71st key)"]
        ], "caption": "71st key for the PAT–MISHTI–LiFE–NCAP match: 2-1-4-3" },
        { "t": "list", "items": [
          "Renewable energy comes from sources that are naturally replenished – solar, wind, hydro, biomass, geothermal – not coal-fired thermal plants (re-exam PYQ).",
          "Net metering is a billing system in which rooftop-solar consumers are credited for the electricity they feed into the grid (69th key).",
          "The burning of fossil fuels is the biggest source of air pollution and of CO₂ (NIOS L9)."
        ] },
        { "t": "hinglish", "text": "Net metering = chhat ka solar grid ko bijli de, bill mein ghataav. NCAP 2019, MISHTI mangrove, LiFE jeevan-shaili." }
      ]
    },
    {
      "id": "traps",
      "title": "7. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'Energy cycles back from animals to plants' → Energy flow is one-way; only nutrients cycle.",
          "'Pesticides are most concentrated in plants' → Biological magnification makes them highest at the top, in humans.",
          "'Ozone is good everywhere' → It is poisonous near the ground; protective in the stratosphere.",
          "'World Ozone Day is 5 June' → 16 September; 5 June is World Environment Day (added).",
          "'Kyoto is still the main climate treaty' → The Paris Agreement (2015) replaced it.",
          "'Zoos are in-situ conservation' → Zoos are ex-situ.",
          "'Valmiki is one of several national parks in Bihar' → It is Bihar's only national park and tiger reserve (71st key)."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks the 10% law, biomagnification, Montreal and Paris, COP hosts, in-situ vs ex-situ, IUCN categories, hotspots and Bihar's protected areas." },
        { "t": "hinglish", "text": "Urja ek taraf, poshak chakra mein. 10% niyam. Montreal = ozone, Paris = taapman. Valmiki Bihar ka eklauta rashtriya udyan." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "10% law; unidirectional energy flow; biological magnification",
      "Ozone: CFCs, Montreal 1987, Ozone Day 16 September",
      "IUCN categories; megadiversity countries; India's four hotspots",
      "In-situ vs ex-situ; Project Tiger 1973; Ramsar 1971; Biological Diversity Act 2002",
      "Stockholm 1972, IPCC 1988, Kyoto 1997, Paris 2015, COP28 UAE, COP29 Baku ($300 billion by 2035)",
      "Bihar: Valmiki, Vikramshila dolphins, Nagi IBA; schemes PAT, MISHTI, LiFE, NCAP",
      "India has parts of four biodiversity hotspots: Himalaya, Indo-Burma, Western Ghats–Sri Lanka and Sundaland (NIOS L15).",
      "The Montreal Protocol (1987) froze CFC production at 1986 levels (NCERT Class 10 p. 213)."
    ],
    "mains": [
      "Climate change is a threat multiplier for Bihar's agriculture and floods. Discuss and suggest adaptation measures.",
      "Evaluate India's climate commitments under the Paris Agreement and their implications for development.",
      "Why is biodiversity conservation important? Discuss India's in-situ and ex-situ strategies."
    ],
    "pyqIds": ["71stcceprelims-q144", "71stcceprelims-q149", "71stcceprelims-q14", "71stcceprelims-q46", "71stcceprelims-q23", "71stcceprelims-q114", "69thcceprelims-q39", "69thcceprelims-q87", "69thcceprelims-q47", "69thcceprelims-q93", "70thcceprelims-q129", "70thcceprelimsreexam-q16", "70thcceprelimsreexam-q110"],
    "note": "Environment PYQs mix NCERT concepts (IUCN, ozone) with current affairs (COPs, schemes, newly protected species). 70th-exam answers are not shown – there is no official key in the library."
  },
  "summary": {
    "points": [
      "Energy flows one way; only about 10% passes to the next trophic level.",
      "Pesticides magnify up the food chain; CFCs thin the ozone layer.",
      "Greenhouse gases keep Earth warm; extra CO₂ drives global warming.",
      "India is megadiverse with parts of four hotspots; IUCN 'endangered' = in danger of extinction.",
      "Kyoto bound rich countries; Paris binds all to 1.5–2 °C; Baku set $300 billion a year by 2035.",
      "India: net zero by 2070; Bihar: Valmiki, Vikramshila, Nagi–Nakti.",
      "Only about 10% of energy passes from one trophic level to the next, so food chains are short."
    ],
    "dates": [["1971", "Ramsar Convention"], ["1972", "Stockholm conference; Wildlife Protection Act (added)"], ["1973", "Project Tiger"], ["1986", "Environment (Protection) Act"], ["1987", "Montreal Protocol"], ["1997", "Kyoto Protocol"], ["2002", "Biological Diversity Act"], ["2015", "Paris Agreement"], ["2024", "COP29 Baku"]],
    "terms": [["Trophic level", "Step in a food chain"], ["Biological magnification", "Build-up of toxins up the food chain"], ["Hotspot", "Species-rich, threatened region"], ["In-situ", "Conservation in the natural habitat"], ["NDC", "Nationally Determined Contribution under Paris"], ["Net metering", "Credit for rooftop power fed to the grid"], ["Trophic level", "Each step of a food chain"], ["Ex-situ conservation", "Protecting species outside their habitat, such as in zoos and seed banks"]],
    "memory": ["Treaty ladder: Stockholm 72 → Montreal 87 → IPCC 88 → Rio 92 → Kyoto 97 → Paris 15 → Baku 24.", "10% up; Montreal ozone; Paris 1.5"]
  },
  "practice": [
    { "id": "scienv-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "If producers fix 10,000 J of energy, about how much reaches the secondary consumers?", "options": ["1,000 J", "100 J", "10 J", "10,000 J"], "answer": 1, "explain": "10% at each step: 10,000 → 1,000 (primary) → 100 (secondary) (NCERT p. 210)." },
    { "id": "scienv-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "The Montreal Protocol deals with:", "options": ["Greenhouse gases", "Ozone-depleting substances", "Wetlands", "Hazardous waste trade"], "answer": 1, "explain": "NCERT p. 213 (name added)." },
    { "id": "scienv-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which are in-situ conservation methods? (Select all that apply)", "options": ["National parks", "Biosphere reserves", "Seed banks", "Wildlife sanctuaries"], "answer": [0, 1, 3], "explain": "Seed banks are ex-situ (NIOS p. 32)." },
    { "id": "scienv-p4", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The Kyoto Protocol placed binding emission cuts on all countries, including India.", "answer": false, "explain": "It bound only industrialised (Annex I) countries (NIOS p. 193)." },
    { "id": "scienv-p5", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): Pesticide concentration is highest in humans.\nReason (R): Humans occupy the top trophic level of most food chains.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "Biological magnification (NCERT p. 212)." },
    { "id": "scienv-p6", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. COP28  B. COP29  C. COP26  D. COP21\n1. Paris  2. Glasgow  3. Baku  4. UAE", "options": ["A-4, B-3, C-2, D-1", "A-3, B-4, C-2, D-1", "A-4, B-3, C-1, D-2", "A-2, B-3, C-4, D-1"], "answer": 0, "explain": "Added timeline; COP29 and COP28 are BPSC questions." },
    { "id": "scienv-p7", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which bacterium fixes nitrogen in legume root nodules?", "options": ["Azotobacter", "Rhizobium", "Lactobacillus", "Nitrosomonas"], "answer": 1, "explain": "NCERT Cl. 9, p. 264." },
    { "id": "scienv-p8", "type": "short", "label": "Practice (AI-generated)", "q": "Why is Venus hotter than Mercury? (2 lines)", "modelAnswer": "Venus has a thick CO₂ atmosphere that causes an uncontrolled greenhouse effect, trapping heat, while Mercury has almost no atmosphere (NCERT Cl. 9, p. 258)." },
    { "id": "scienv-p9", "type": "mains", "label": "Practice (AI-generated)", "q": "Examine the impact of climate change on Bihar and suggest a state adaptation strategy. (250 words)", "points": ["Floods in the north, drought in the south", "Heatwaves and crop yield loss", "Wetlands and the Gangetic dolphin", "Health – vector-borne disease", "Adaptation – Jal-Jeevan-Hariyali, climate-resilient agriculture, flood forecasting", "Mitigation – solar, energy efficiency"] },
    { "id": "scienv-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which is an example of ex-situ conservation?", "options": ["Seed bank", "National park", "Biosphere reserve", "Wildlife sanctuary"], "answer": 0, "explain": "NIOS L15, p. 32." },
    { "id": "scienv-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which of these is NOT one of India's four biodiversity hotspots?", "options": ["Eastern Ghats", "Indo-Burma", "Sundaland", "Himalaya"], "answer": 0, "explain": "The four are Himalaya, Indo-Burma, Western Ghats–Sri Lanka, Sundaland." },
    { "id": "scienv-p12", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: India's net-zero target year is 2070.", "answer": true, "explain": "Panchamrit, COP26 (added)." }
  ],
  "flashcards": [
    { "q": "10% law?", "a": "Only about 10% of energy passes to the next trophic level" },
    { "q": "World Ozone Day?", "a": "16 September" },
    { "q": "Montreal Protocol year?", "a": "1987" },
    { "q": "IPCC set up by?", "a": "UNEP and WMO, 1988" },
    { "q": "Kyoto Protocol adopted / in force?", "a": "1997 / 2005" },
    { "q": "COP29 host and finance goal?", "a": "Baku; $300 billion a year by 2035" },
    { "q": "India's net-zero year?", "a": "2070" },
    { "q": "Project Tiger launched?", "a": "1973" },
    { "q": "Ramsar Convention signed?", "a": "1971, Ramsar, Iran" },
    { "q": "Bihar's only tiger reserve?", "a": "Valmiki" },
    { "q": "India's National Aquatic Animal?", "a": "Gangetic river dolphin" },
    { "q": "Species in danger of extinction?", "a": "Endangered" },
    { "q": "The 10% law?", "a": "About 10% of energy passes to the next trophic level" },
    { "q": "Montreal Protocol year?", "a": "1987" },
    { "q": "India's net-zero year?", "a": "2070" },
    { "q": "Ex-situ examples?", "a": "Zoos, botanical gardens, seed banks" }
  ]
});
