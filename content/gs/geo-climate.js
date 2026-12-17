/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/geo-climate.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "geo-climate",
  "subjectId": "geography",
  "unitId": "geo-u1",
  "title": "Atmosphere and climate",
  "status": "complete",
  "estMinutes": 125,
  "sources": [
    { "label": "NCERT Class 11 – Fundamentals of Physical Geography, Ch. 7 \"Composition and Structure of Atmosphere\" (pp. 63–66)", "path": "02_NCERT_Books/English/Geography/Class 11 - Fundamentals of Physical Geography/Chapter 07.pdf" },
    { "label": "NCERT Class 11 – FPG, Ch. 8 \"Solar Radiation, Heat Balance and Temperature\" (pp. 67–75)", "path": "02_NCERT_Books/English/Geography/Class 11 - Fundamentals of Physical Geography/Chapter 08.pdf" },
    { "label": "NCERT Class 11 – FPG, Ch. 9 \"Atmospheric Circulation and Weather Systems\" (pp. 76–85)", "path": "02_NCERT_Books/English/Geography/Class 11 - Fundamentals of Physical Geography/Chapter 09.pdf" },
    { "label": "NCERT Class 11 – FPG, Ch. 10 \"Water in the Atmosphere\" (pp. 86–90)", "path": "02_NCERT_Books/English/Geography/Class 11 - Fundamentals of Physical Geography/Chapter 10.pdf" },
    { "label": "NCERT Class 11 – FPG, Ch. 11 \"World Climate and Climate Change\" (pp. 91–98)", "path": "02_NCERT_Books/English/Geography/Class 11 - Fundamentals of Physical Geography/Chapter 11.pdf" }
  ],
  "verifiedNote": "Atmosphere layers, insolation, heat budget, temperature, pressure belts, winds, air masses, fronts, cyclones, humidity, clouds, rainfall, Koeppen's classification and climate change follow the NCERT Class 11 book (pages shown). NCERT's climate-change data stop around 2000 (1998 as the warmest year; the Kyoto Protocol). The newer facts – the Paris Agreement, recent warmest years and the COP outcomes – are added and marked, and BPSC's keyed answers are used where available. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NCERT Fundamentals of Physical Geography Chs. 7–11.",
  "intro": {
    "about": "The atmosphere: what it is made of and its layers; how the sun heats the earth (insolation, heat budget, temperature, inversion); why air moves (pressure belts, Coriolis force, planetary, seasonal and local winds, El Niño/ENSO); weather systems (air masses, fronts, temperate and tropical cyclones); moisture (humidity, clouds, rainfall types); and world climates (Koeppen) and climate change.",
    "why": "BPSC asks about El Niño (69th q100, keyed), climate summits (COP29 Baku finance goal – 71st q23, keyed; COP28 host – 70th re-exam), and air pollution, as well as standard concepts such as layers of the atmosphere, Coriolis force, cyclones and rainfall types. Mains asks about climate change and its impact on India and Bihar.",
    "outcomes": [
      "Name the atmosphere's composition and layers with their key features",
      "Explain insolation, the heat budget, lapse rate and temperature inversion",
      "Describe pressure belts, the three-cell circulation, Coriolis force, local winds and ENSO",
      "Compare tropical and temperate cyclones; explain air masses and fronts",
      "Distinguish humidity terms, forms of condensation, cloud types and rainfall types",
      "Use Koeppen's codes and explain global warming and climate agreements"
    ]
  },
  "topics": [
    {
      "id": "atmos",
      "title": "1. Composition and structure of the atmosphere",
      "source": "NCERT FPG Ch. 7, pp. 64–66",
      "blocks": [
        { "t": "list", "items": [
          "99% of the atmosphere's mass lies within 32 km of the surface. Oxygen is negligible by 120 km; CO₂ and water vapour reach only up to 90 km (p. 64).",
          "CO₂ is transparent to incoming solar radiation but opaque to outgoing terrestrial radiation, so it drives the greenhouse effect. Ozone, between 10 and 50 km, absorbs ultraviolet rays (p. 64).",
          "Water vapour is up to 4% of the air by volume in the wet tropics and under 1% in deserts and polar regions. Dust and salt particles are hygroscopic nuclei for clouds (pp. 64–65).",
          "Nitrogen is the largest constituent (NCERT exercise, p. 66) – about 78%; oxygen about 21% (percentages added)."
        ] },
        { "t": "table", "head": ["Layer", "Height and features"], "rows": [
          ["Troposphere", "Average 13 km – about 8 km at the poles and 18 km at the equator. All weather happens here. Temperature falls 1°C per 165 m"],
          ["Tropopause", "About −80°C over the equator and −45°C over the poles"],
          ["Stratosphere", "Up to 50 km; contains the ozone layer"],
          ["Mesosphere", "Up to 80 km; temperature falls to −100°C; the upper limit is the mesopause"],
          ["Ionosphere (thermosphere)", "80–400 km; ions reflect radio waves back to earth; temperature rises with height"],
          ["Exosphere", "Highest, extremely rarefied, merges with space"]
        ], "caption": "NCERT p. 65" },
        { "t": "tree", "title": "Layers of the atmosphere, bottom to top", "root": { "text": "Atmosphere", "children": [{ "text": "Troposphere", "note": "to about 13 km on average; all weather" }, { "text": "Stratosphere", "note": "to 50 km; ozone layer" }, { "text": "Mesosphere", "note": "to 80 km; falls to −100°C" }, { "text": "Ionosphere (thermosphere)", "note": "80–400 km; reflects radio waves" }, { "text": "Exosphere", "note": "rarefied; merges with space" }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 7, p. 65." },
        { "t": "bars", "title": "Height of the troposphere", "unit": "km", "items": [
          { "label": "Over the poles", "parts": [["Height", 8]], "note": "about 8" },
          { "label": "Average", "parts": [["Height", 13]], "note": "about 13" },
          { "label": "Over the equator", "parts": [["Height", 18]], "note": "about 18" }
        ], "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 7, p. 65. It is thickest at the equator because strong convection lifts heat higher." },
        { "t": "callout", "kind": "warn", "title": "Two lapse-rate figures in NCERT", "text": "Ch. 7 says temperature falls 1°C per 165 m (about 6.1°C per km). Ch. 8 gives the normal lapse rate as 6.5°C per 1,000 m. Both are approximations; 6.5°C per km is the standard figure." },
        { "t": "hinglish", "text": "Kshobhmandal (troposphere) – mausam yahin; samtapmandal (stratosphere) – ozone; ayanmandal – radio tarang wapas." }
      ]
    },
    {
      "id": "heat",
      "title": "2. Insolation, heat budget and temperature",
      "source": "NCERT FPG Ch. 8, pp. 67–73",
      "blocks": [
        { "t": "list", "items": [
          "Insolation is incoming short-wave solar radiation – on average 1.94 calories per sq cm per minute at the top of the atmosphere. Aphelion: 4 July, 152 million km. Perihelion: 3 January, 147 million km (p. 67).",
          "Insolation varies with rotation, the angle of the rays (latitude), day length, transparency of the air and aspect. The earth's axis makes 66½° with its orbital plane (p. 67).",
          "Scattering gives the blue sky and the red sunrise and sunset. Surface insolation ranges from about 320 W/m² in the tropics to 70 W/m² at the poles. The maximum is over subtropical deserts, which have the least cloud – the equator gets less than the tropics (p. 68).",
          "Heating processes: conduction (lower layers); convection (vertical, troposphere only); advection (horizontal – the 'loo' of northern India); terrestrial radiation (long wave, absorbed by greenhouse gases) (pp. 68–69).",
          "Heat budget: of 100 units, 35 are reflected (the albedo – 27 from clouds, 2 from snow and ice); 14 are absorbed by the atmosphere and 51 by the surface. 17 units radiate directly to space and 48 from the atmosphere, so 65 out balances 65 in (p. 69).",
          "There is a radiation surplus between 40°N and 40°S and a deficit near the poles; heat is moved poleward (p. 70).",
          "Factors controlling temperature: latitude, altitude (normal lapse rate 6.5°C per 1,000 m), distance from the sea, air masses and ocean currents, local aspects (p. 70).",
          "Isotherms join places of equal temperature. In January they bend north over oceans and south over continents. The largest annual range (over 60°C) is in northeast Eurasia – continentality (pp. 71–73).",
          "Temperature inversion (temperature rising with height) happens on long, clear, calm winter nights and through air drainage into valleys. It is normal over polar areas and traps smog and fog (p. 73)."
        ] },
        { "t": "bars", "title": "Where 100 units of sunlight go", "unit": "units of 100", "items": [
          { "label": "Reflected (albedo)", "parts": [["Reflected", 35]], "note": "35" },
          { "label": "Absorbed by the atmosphere", "parts": [["Absorbed", 14]], "note": "14" },
          { "label": "Absorbed by the surface", "parts": [["Absorbed", 51]], "note": "51" }
        ], "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 8, p. 69." },
        { "t": "tree", "title": "How the atmosphere is heated", "root": { "text": "Heating of the atmosphere", "note": "mostly from below", "children": [{ "text": "Conduction", "note": "heats the lowest layers" }, { "text": "Convection", "note": "vertical; troposphere only" }, { "text": "Advection", "note": "horizontal; the loo of northern India" }, { "text": "Terrestrial radiation", "note": "long wave, absorbed by greenhouse gases" }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 8, pp. 68–69." },
        { "t": "hinglish", "text": "Vayumandal neeche se garam hota hai (dharti ki long-wave radiation se). Albedo ~35%. Raat saaf-shaant ho to inversion – kohra aur smog." }
      ]
    },
    {
      "id": "winds",
      "title": "3. Pressure, winds and general circulation",
      "source": "NCERT FPG Ch. 9, pp. 76–81",
      "blocks": [
        { "t": "list", "items": [
          "Average sea-level pressure is 1,013.2 mb; it falls about 1 mb for every 10 m of height (p. 76). Isobars join places of equal pressure (p. 77).",
          "Pressure belts: equatorial low, subtropical highs (30°N/S), sub-polar lows (60°N/S) and polar highs. They shift with the sun – south in the northern winter, north in summer (pp. 77–78).",
          "Forces: pressure gradient (strong where isobars are close), friction (up to 1–3 km), and the Coriolis force – deflecting right in the northern hemisphere and left in the southern, greatest at the poles and absent at the equator. That is why tropical cyclones don't form at the equator (pp. 78–79).",
          "Geostrophic wind blows parallel to isobars aloft, where friction is absent. A cyclone (low) turns anticlockwise in the northern hemisphere; an anticyclone (high) turns clockwise (p. 79).",
          "Three cells: the Hadley cell (tropics; air rises at the ITCZ to about 14 km and sinks at 30° – surface easterlies, the trade winds); the Ferrel cell (mid-latitudes – westerlies); the polar cell (polar easterlies) (p. 80).",
          "El Niño: warm central-Pacific water replaces the cool Peruvian current off Peru. With the Southern Oscillation (pressure change between the central Pacific and Australia) it is called ENSO. It brings rain to the arid west coast of South America, drought in Australia and sometimes India, and floods in China (p. 80).",
          "Local winds: sea breeze by day and land breeze by night; valley breeze by day and mountain (katabatic) wind by night; warm dry winds on leeward slopes that melt snow (Föhn/Chinook – names added) (p. 81)."
        ] },
        { "t": "tree", "title": "Pressure belts and planetary winds", "root": { "text": "Pressure belts (each hemisphere)", "note": "they shift with the sun", "children": [{ "text": "Equatorial low", "note": "air rises at the ITCZ" }, { "text": "Subtropical high (30°)", "note": "trade winds blow toward the equator" }, { "text": "Sub-polar low (60°)", "note": "westerlies blow toward it from 30°" }, { "text": "Polar high", "note": "polar easterlies blow out of it" }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 9, pp. 77–80." },
        { "t": "tree", "title": "Forces that steer the wind", "root": { "text": "Forces on moving air", "children": [{ "text": "Pressure gradient", "note": "sets speed; strong where isobars are close" }, { "text": "Friction", "note": "slows wind up to 1–3 km" }, { "text": "Coriolis force", "note": "right in the north, left in the south; zero at the equator" }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 9, pp. 78–79." },
        { "t": "callout", "kind": "exam", "title": "BPSC 69th q100 (official key)", "text": "The El Niño current flows in the Pacific Ocean. BPSC's remark: its flow is confined to the Pacific, along the Peru coast in the eastern Pacific, although its effects reach as far as India." },
        { "t": "hinglish", "text": "Coriolis – uttar mein daayen, dakshin mein baayen; bhumadhya rekha par shunya. El Nino – Peru ke paas garam paani – Bharat mein sookha sambhav." }
      ]
    },
    {
      "id": "weather",
      "title": "4. Air masses, fronts and cyclones",
      "source": "NCERT FPG Ch. 9, pp. 81–84",
      "blocks": [
        { "t": "list", "items": [
          "An air mass is a large body of air with uniform temperature and moisture. Types: maritime tropical (mT), continental tropical (cT), maritime polar (mP), continental polar (cP) and continental arctic (cA) (p. 81).",
          "A front is the boundary between air masses (its formation is frontogenesis). Types: cold, warm, stationary and occluded. Fronts occur in the middle latitudes (pp. 81–82)."
        ] },
        { "t": "table", "head": ["Feature", "Extra-tropical (temperate) cyclone", "Tropical cyclone"], "rows": [
          ["Origin", "Along the polar front; over land and sea", "Only over warm seas (above 27°C); dies on reaching land"],
          ["Fronts", "Clear warm and cold fronts", "No fronts"],
          ["Area", "Larger", "Smaller, but more violent (up to 250 km/h in the eye wall)"],
          ["Movement", "West to east", "East to west"],
          ["Structure", "Warm sector between cold air", "Calm eye, eye wall, rain bands; 600–1,200 km across over Indian seas"]
        ], "caption": "NCERT pp. 82–83" },
        { "t": "flow", "title": "How a tropical cyclone builds", "nodes": [
          { "id": "n0", "text": "Sea surface above 27°C over a large area", "kind": "start" },
          { "id": "n1", "text": "A pre-existing low; Coriolis force sets it spinning" },
          { "id": "n2", "text": "Moist air rises; condensation releases latent heat" },
          { "id": "n3", "text": "Small wind shear and upper-level divergence let it grow" },
          { "id": "n4", "text": "Eye, eye wall and rain bands form" },
          { "id": "n5", "text": "Landfall cuts off moisture and it weakens", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"],
          ["n4", "n5"]
        ], "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 9, p. 83." },
        { "t": "list", "items": [
          "Conditions for tropical cyclones: a large sea surface above 27°C, the Coriolis force, small vertical wind shear, a pre-existing low, and upper-level divergence. Their energy comes from latent heat of condensation (p. 83).",
          "Names: cyclones (Indian Ocean), hurricanes (Atlantic), typhoons (western Pacific and South China Sea), willy-willies (western Australia). Landfall is where a cyclone crosses the coast. Storms that cross 20°N usually recurve and are more destructive (p. 83).",
          "Thunderstorms are well-grown cumulonimbus clouds from intense convection; they bring hail and dust storms. Tornadoes are violent local storms (p. 84)."
        ] },
        { "t": "tree", "title": "One storm, many names", "root": { "text": "Tropical cyclone", "children": [{ "text": "Cyclone", "note": "Indian Ocean" }, { "text": "Hurricane", "note": "Atlantic" }, { "text": "Typhoon", "note": "western Pacific, South China Sea" }, { "text": "Willy-willy", "note": "western Australia" }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 9, p. 83." },
        { "t": "hinglish", "text": "Ushnakatibandhiya chakravat – garam samudra (27°C+), aankh shaant; shitoshna chakravat – front wala, pashchim se poorab." }
      ]
    },
    {
      "id": "moisture",
      "title": "5. Humidity, condensation, clouds and rainfall",
      "source": "NCERT FPG Ch. 10, pp. 86–89",
      "blocks": [
        { "t": "list", "items": [
          "Absolute humidity is the weight of water vapour per unit volume of air (g/m³). Relative humidity is the percentage of full capacity at a given temperature. Air is saturated at the dew point (p. 86).",
          "Condensation is caused by cooling around hygroscopic nuclei. Its forms are dew (dew point above freezing), frost (at or below freezing), fog (visibility under 1 km), mist (1–2 km; wetter than fog) and smog (fog plus smoke) (pp. 86–87).",
          "Clouds: cirrus (8,000–12,000 m, feathery, white), cumulus (4,000–7,000 m, cotton-wool, flat base), stratus (layered), nimbus (dark, low, rain-bearing). Cumulonimbus has great vertical development (pp. 87–88).",
          "Precipitation: rain; snow (below 0°C, hexagonal crystals); sleet (frozen raindrops); hail (concentric layers of ice) (p. 88).",
          "Rainfall types: convectional (equatorial afternoons, with thunder); orographic or relief (the windward side is wet, the leeward side is a rain-shadow); cyclonic or frontal (pp. 88–89).",
          "Distribution: rainfall decreases from the equator to the poles. Between 35° and 40° the east coasts are wetter; between 45° and 65° the west coasts are wetter (westerlies). Over 200 cm in the equatorial belt and monsoon coasts; under 50 cm in rain-shadow interiors and high latitudes (p. 89)."
        ] },
        { "t": "tree", "title": "Clouds by height and shape", "root": { "text": "Clouds", "children": [{ "text": "Cirrus", "note": "8,000–12,000 m; feathery, white" }, { "text": "Cumulus", "note": "4,000–7,000 m; cotton-wool, flat base" }, { "text": "Stratus", "note": "layered" }, { "text": "Nimbus", "note": "dark, low, rain-bearing" }, { "text": "Cumulonimbus", "note": "great vertical growth; thunderstorms" }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 10, pp. 87–88." },
        { "t": "flow", "title": "How orographic rain and a rain-shadow form", "nodes": [
          { "id": "n0", "text": "Moist wind meets a mountain", "kind": "start" },
          { "id": "n1", "text": "It is forced up and cools" },
          { "id": "n2", "text": "Water vapour condenses; the windward slope gets rain" },
          { "id": "n3", "text": "Air descends the leeward side and warms" },
          { "id": "n4", "text": "Dry leeward side: the rain-shadow (e.g. the Deccan east of the Western Ghats)", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 10, pp. 88–89." },
        { "t": "hinglish", "text": "Pahaad se takrakar barish = parvatiya; doosri taraf vrishti chhaya (Bharat mein Western Ghats ke poorab – Deccan)." }
      ]
    },
    {
      "id": "koeppen",
      "title": "6. World climates (Koeppen) and climate change",
      "source": "NCERT FPG Ch. 11, pp. 91–97; recent facts added",
      "blocks": [
        { "t": "table", "head": ["Koeppen group", "Criterion", "Types and examples"], "rows": [
          ["A – Tropical humid", "Coldest month at least 18°C", "Af (Amazon, Congo, East Indies), Am (India, NE South America, N Australia), Aw (savanna – Sudan, Brazil)"],
          ["B – Dry", "Potential evaporation exceeds precipitation", "BWh/BSh (15°–35°), BWk/BSk (35°–60°). Al Aziziyah, Libya, recorded 58°C in 1922"],
          ["C – Warm temperate", "Coldest month between −3°C and 18°C", "Cwa (North Indian plains, south China), Cs (Mediterranean – dry summer, wet winter), Cfa (eastern USA, China), Cfb (NW Europe)"],
          ["D – Cold snow forest", "Coldest month −3°C or below", "Df, Dw (NE Asia) – 40°–70°N"],
          ["E – Polar", "All months below 10°C", "ET (tundra, permafrost), EF (ice cap – Greenland, Antarctica)"]
        ], "caption": "Koeppen's empirical scheme of 1918 (NCERT pp. 91–94). Small letters: f = no dry season, m = monsoon, w = dry winter, s = dry summer" },
        { "t": "tree", "title": "Koeppen's five groups", "root": { "text": "Koeppen (1918)", "children": [{ "text": "A – Tropical humid", "note": "coldest month 18°C or more" }, { "text": "B – Dry", "note": "evaporation exceeds rain" }, { "text": "C – Warm temperate", "note": "coldest month −3°C to 18°C" }, { "text": "D – Cold snow forest", "note": "coldest month −3°C or below" }, { "text": "E – Polar", "note": "all months below 10°C" }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 11, pp. 91–94." },
        { "t": "list", "items": [
          "Past climate: the Rajasthan desert was wet around 8000 BC; the Harappan period (2000–1700 BC) was wetter; the Little Ice Age in Europe lasted 1550–1850; the US Dust Bowl was in the 1930s; the Sahel drought 1967–77 (pp. 95–96).",
          "Causes of change: astronomical (sunspots, Milankovitch oscillations of orbit, wobble and tilt), volcanism (aerosols – Pinatubo), and the anthropogenic increase in greenhouse gases (p. 95).",
          "Greenhouse gases: CO₂ (the largest concentration; from fossil fuels; forests and oceans are sinks), CFCs (destroy ozone – the ozone hole over Antarctica), methane, nitrous oxide and ozone (p. 96).",
          "NCERT: the Kyoto Protocol (1997, in force 2005) bound 35 industrialised countries to cut emissions 5% below 1990 levels by 2012. Average surface temperature is about 14°C, about 0.6°C warmer by the end of the 20th century (pp. 96–97)."
        ] },
        { "t": "callout", "kind": "warn", "title": "NCERT is out of date here", "text": "NCERT calls 1998 the warmest year. Since then, 2016, 2020, 2023 and 2024 have each set records, and 2024 was the first calendar year about 1.5°C above pre-industrial levels (WMO – added). Kyoto has been followed by the Paris Agreement (2015): keep warming well below 2°C and pursue 1.5°C, through Nationally Determined Contributions (added)." },
        { "t": "callout", "kind": "exam", "title": "BPSC on climate summits", "text": "71st q23 (official key): COP29 at Baku (2024) agreed that developed countries should provide at least $300 billion a year to developing nations by 2035. The 70th re-exam asked who hosted COP28 in 2023 – the UAE (Dubai), which gave the first global stocktake and the call to 'transition away from fossil fuels' (added). That paper has no key." },
        { "t": "hinglish", "text": "Koeppen – A garam-nam, B sookha, C samsheetoshna, D thanda-barfila, E dhruviya. Bharat ka zyada bhaag Am/Aw, uttari maidan Cwa." }
      ]
    },
    {
      "id": "traps",
      "title": "7. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'The ozone layer is in the troposphere' → It is in the stratosphere (ozone between 10 and 50 km).",
          "'The troposphere is thickest at the poles' → About 18 km at the equator, 8 km at the poles.",
          "'The equator gets the most insolation' → Subtropical deserts get the most; the equator is cloudier.",
          "'Perihelion is in July' → Perihelion 3 January (147 million km); aphelion 4 July (152 million km).",
          "'Coriolis force is greatest at the equator' → It is zero at the equator and greatest at the poles.",
          "'Tropical cyclones move west to east' → They move east to west; temperate cyclones move west to east.",
          "'The radio-reflecting layer is the mesosphere' → It is the ionosphere (80–400 km).",
          "'Mist is drier than fog' → Mist is wetter; fog cuts visibility below 1 km."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks the order of layers, perihelion and aphelion dates, cyclone names by region, El Niño, Koeppen types for India and climate summits." },
        { "t": "hinglish", "text": "Tropo (mausam) → Strato (ozone) → Meso → Iono (radio) → Exo. Perihelion January, aphelion July. Coriolis equator par zero." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Troposphere 8 km (poles) – 18 km (equator); ozone in the stratosphere; the ionosphere reflects radio waves",
      "Aphelion 4 July, perihelion 3 January; albedo 35 units; normal lapse rate 6.5°C per km",
      "Pressure belts at 0°, 30°, 60° and the poles; Hadley–Ferrel–polar cells; Coriolis force zero at the equator",
      "Cyclone anticlockwise in the northern hemisphere; tropical cyclone needs sea surface above 27°C; El Niño off Peru (Pacific)",
      "Cirrus highest; fog under 1 km visibility; mist 1–2 km; orographic rain and rain-shadow",
      "Koeppen A coldest month ≥18°C; India mostly Am/Aw, North Indian plains Cwa; Paris 2015; COP29 – $300 bn by 2035",
      "Of 100 units of insolation, 35 are reflected, 14 absorbed by the atmosphere and 51 by the surface (NCERT FPG p. 69).",
      "Tropical cyclones need sea surface above 27°C, the Coriolis force, low wind shear, a pre-existing low and upper divergence (NCERT FPG p. 83)."
    ],
    "mains": [
      "Explain the three-cell model of atmospheric circulation and its effect on world climates.",
      "Compare tropical and temperate cyclones. Why is India's east coast more cyclone-prone?",
      "What is ENSO? Discuss its impact on the Indian monsoon.",
      "Discuss the causes of global warming and its likely impacts on Bihar."
    ],
    "pyqIds": ["69thcceprelims-q100", "71stcceprelims-q23", "70thcceprelimsreexam-q110", "70thcceprelims-q129"],
    "note": "69th q100 and 71st q23 have official keys. The 70th re-exam q110 (COP28 host) and 70th q129 (a major cause of air pollution) have no key in the library."
  },
  "summary": {
    "points": [
      "The atmosphere is heated mainly from below by terrestrial radiation; greenhouse gases trap long-wave heat.",
      "Uneven heating creates pressure belts and winds, deflected by the Coriolis force into three cells.",
      "Air masses and fronts drive mid-latitude weather; warm seas power tropical cyclones.",
      "Moisture condenses into dew, fog and clouds; rainfall can be convectional, orographic or cyclonic.",
      "Koeppen classifies climates by temperature and rainfall; human-made warming is the main modern climate concern.",
      "The atmosphere is heated mainly from below, by long-wave radiation from the earth."
    ],
    "dates": [["1844", "Coriolis describes his force"], ["1918", "Koeppen's classification"], ["1997 / 2005", "Kyoto Protocol adopted / in force"], ["2015", "Paris Agreement (added)"], ["2024", "COP29 Baku – $300 bn finance goal"]],
    "terms": [["Insolation", "Incoming solar radiation"], ["Albedo", "Share of radiation reflected"], ["Lapse rate", "Fall in temperature with height"], ["ITCZ", "Inter-Tropical Convergence Zone – equatorial low where the trades meet"], ["ENSO", "El Niño + Southern Oscillation"], ["Dew point", "Temperature at which air becomes saturated"], ["Albedo", "Share of insolation reflected back: about 35 units of 100"], ["Geostrophic wind", "Wind blowing parallel to isobars aloft, where friction is absent"]],
    "memory": ["'TSM-TE' = Tropo, Strato, Meso, Thermo, Exo", "'A B C D E' = hot-wet, dry, mild, cold, polar", "35–14–51 heat budget; 27°C for cyclones"]
  },
  "practice": [
    { "id": "geocl-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "Where is the ozone layer found?", "options": ["Troposphere", "Stratosphere", "Mesosphere", "Exosphere"], "answer": 1, "explain": "NCERT p. 65." },
    { "id": "geocl-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "When is the earth at perihelion?", "options": ["4 July", "21 June", "3 January", "22 December"], "answer": 2, "explain": "NCERT p. 67." },
    { "id": "geocl-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which conditions favour tropical cyclones? (Select all that apply)", "options": ["Sea surface temperature above 27°C", "Presence of the Coriolis force", "Strong vertical wind shear", "A pre-existing low-pressure area"], "answer": [0, 1, 3], "explain": "Small variation in vertical wind speed is needed (NCERT p. 83)." },
    { "id": "geocl-p4", "type": "match", "label": "Practice (AI-generated)", "q": "Match the cyclone name with its region:\nA. Hurricane  B. Typhoon  C. Willy-willy  D. Cyclone\n1. Western Pacific  2. Atlantic  3. Indian Ocean  4. Western Australia", "options": ["A-2, B-1, C-4, D-3", "A-1, B-2, C-4, D-3", "A-2, B-4, C-1, D-3", "A-3, B-1, C-4, D-2"], "answer": 0, "explain": "NCERT p. 83." },
    { "id": "geocl-p5", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The equator receives more insolation than the subtropical deserts.", "answer": false, "explain": "The maximum is over subtropical deserts, which have the least cloud (NCERT p. 68)." },
    { "id": "geocl-p6", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): Tropical cyclones do not form at the equator.\nReason (R): The Coriolis force is zero at the equator.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT p. 79." },
    { "id": "geocl-p7", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which Koeppen type has hot, dry summers and mild, rainy winters?", "options": ["Cfb", "Cs", "Cwa", "Aw"], "answer": 1, "explain": "Mediterranean (NCERT p. 93)." },
    { "id": "geocl-p8", "type": "short", "label": "Practice (AI-generated)", "q": "What is temperature inversion, and when does it occur? (2 lines)", "modelAnswer": "Inversion is temperature rising with height instead of falling. It occurs on long, clear, calm winter nights and through cold-air drainage into valleys, and traps fog and smog near the ground (NCERT p. 73)." },
    { "id": "geocl-p9", "type": "mains", "label": "Practice (AI-generated)", "q": "Explain the heat budget of the earth and how it is disturbed by human activity. (250 words)", "points": ["100 units – 35 reflected (albedo)", "51 surface and 14 atmosphere absorbed", "Terrestrial long-wave radiation and the greenhouse effect", "Balance of 65 out = 65 in", "Latitudinal surplus and deficit; poleward transfer", "More GHGs → warming; current records", "Mitigation – Paris, NDCs"] },
    { "id": "geocl-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "In which layer do ions reflect radio waves back to earth?", "options": ["Ionosphere", "Stratosphere", "Mesosphere", "Troposphere"], "answer": 0, "explain": "80–400 km (NCERT FPG p. 65)." },
    { "id": "geocl-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "Of 100 units of insolation reaching the top of the atmosphere, about how many are absorbed by the earth's surface?", "options": ["51", "35", "14", "65"], "answer": 0, "explain": "35 reflected, 14 absorbed by the atmosphere, 51 by the surface (p. 69)." },
    { "id": "geocl-p12", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Cirrus clouds form at 8,000–12,000 m.", "answer": true, "explain": "NCERT FPG p. 87." }
  ],
  "flashcards": [
    { "q": "Height of the troposphere at the equator?", "a": "About 18 km (8 km at the poles)" },
    { "q": "Layer that reflects radio waves?", "a": "Ionosphere (80–400 km)" },
    { "q": "Normal lapse rate?", "a": "6.5°C per 1,000 m" },
    { "q": "Aphelion?", "a": "4 July (152 million km)" },
    { "q": "Earth's albedo in the heat budget?", "a": "35 units" },
    { "q": "Mean sea-level pressure?", "a": "1,013.2 mb" },
    { "q": "Coriolis force at the equator?", "a": "Zero" },
    { "q": "Cyclone rotation in the northern hemisphere?", "a": "Anticlockwise" },
    { "q": "El Niño appears off?", "a": "Peru (eastern Pacific)" },
    { "q": "Highest cloud?", "a": "Cirrus (8–12 km)" },
    { "q": "Fog vs mist visibility?", "a": "Fog under 1 km; mist 1–2 km" },
    { "q": "Koeppen A criterion?", "a": "Coldest month 18°C or more" },
    { "q": "COP29 finance goal?", "a": "$300 bn/yr by 2035 (71st key)" },
    { "q": "Troposphere height at the equator?", "a": "About 18 km" },
    { "q": "Albedo of the earth?", "a": "About 35 units of 100" },
    { "q": "Typhoon region?", "a": "Western Pacific and South China Sea" },
    { "q": "Koeppen B group?", "a": "Dry: evaporation exceeds precipitation" }
  ]
});
