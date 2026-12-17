/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/geo-earth.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "geo-earth",
  "subjectId": "geography",
  "unitId": "geo-u1",
  "title": "Earth, landforms and rocks",
  "status": "complete",
  "estMinutes": 125,
  "sources": [
    { "label": "NCERT Class 11 – Fundamentals of Physical Geography, Ch. 2 \"The Origin and Evolution of the Earth\" (book pp. 13–17)", "path": "02_NCERT_Books/English/Geography/Class 11 - Fundamentals of Physical Geography/Chapter 02.pdf" },
    { "label": "NCERT Class 11 – Fundamentals of Physical Geography, Ch. 3 \"Interior of the Earth\" (pp. 18–26)", "path": "02_NCERT_Books/English/Geography/Class 11 - Fundamentals of Physical Geography/Chapter 03.pdf" },
    { "label": "NCERT Class 11 – Fundamentals of Physical Geography, Ch. 4 \"Distribution of Oceans and Continents\" (pp. 27–35)", "path": "02_NCERT_Books/English/Geography/Class 11 - Fundamentals of Physical Geography/Chapter 04.pdf" },
    { "label": "NCERT Class 11 – Fundamentals of Physical Geography, Ch. 5 \"Geomorphic Processes\" (pp. 37–46)", "path": "02_NCERT_Books/English/Geography/Class 11 - Fundamentals of Physical Geography/Chapter 05.pdf" },
    { "label": "NCERT Class 11 – Fundamentals of Physical Geography, Ch. 6 \"Landforms and their Evolution\" (pp. 47–62)", "path": "02_NCERT_Books/English/Geography/Class 11 - Fundamentals of Physical Geography/Chapter 06.pdf" },
    { "label": "NIOS Geography (316) Lesson 2 – Endogenic Forces (SIAL/SIMA, layers)", "path": "07_NIOS_Study_Material/316 Geography/English/Lesson 02 - Lesson-2 (Endogenic Forces).pdf" }
  ],
  "verifiedNote": "Origin of the earth, interior, earthquakes, volcanoes, continental drift, sea-floor spreading, plate tectonics, geomorphic processes and landforms follow the NCERT Class 11 book (pages shown). The rationalised NCERT has no separate rocks chapter, so the three rock types are built from NCERT's mentions (igneous: volcanic/plutonic, p. 24; metamorphism from PVT changes, p. 38) plus standard textbook facts marked 'added'. Latitude, longitude and time come from BPSC's keyed remarks. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NCERT Fundamentals of Physical Geography Chs. 2–6 and the lesson's own tables.",
  "intro": {
    "about": "How the earth formed and what lies inside it; why it shakes (earthquakes) and erupts (volcanoes); how continents move (Wegener's drift, Hess's sea-floor spreading, plate tectonics and India's journey); how rocks form; and how weathering, rivers, groundwater, glaciers, waves and wind carve landforms.",
    "why": "BPSC regularly asks the basics: sea-floor spreading adds new crust (69th q23), the plate-tectonic theory (69th q24), volcanic islands of India (71st q109), local time from longitude (69th q94), counting latitudes (69th q96), igneous rocks (70th) and karst coasts (70th re-exam). Mains GS asks about earthquakes and tsunami as hazards.",
    "outcomes": [
      "Explain the Big Bang, nebular ideas and the stages of the earth's evolution",
      "Describe the crust, mantle and core and the evidence from seismic waves (shadow zones)",
      "Compare continental drift, sea-floor spreading and plate tectonics; trace the Indian plate",
      "Classify volcanoes, intrusive forms and the three rock types",
      "Explain weathering, mass movement and the landforms of rivers, karst, glaciers, coasts and deserts",
      "Calculate local time from longitude"
    ]
  },
  "topics": [
    {
      "id": "origin",
      "title": "1. Origin and evolution of the earth",
      "source": "NCERT FPG Ch. 2, pp. 13–16",
      "blocks": [
        { "t": "list", "items": [
          "Early theory: the Nebular Hypothesis of Immanuel Kant, revised by Laplace in 1796 – planets formed from a cloud of material around a young, slowly rotating sun. It was revised again in 1950 by Otto Schmidt and Carl Weizsäcker (p. 13).",
          "Big Bang (expanding universe) theory: all matter began as a 'tiny ball' (singular atom) of infinite temperature and density, which exploded about 13.7 billion years ago. The first atoms formed within three minutes; within 300,000 years the temperature fell to 4,500 K and the universe became transparent (pp. 13–14). Edwin Hubble gave evidence of expansion in 1920; Hoyle's 'steady state' was the alternative.",
          "Stars formed about 5–6 billion years ago from nebulae. Galaxies are 80,000–150,000 light years across. A light year (distance, not time) is 9.461 × 10¹² km; sunlight takes about 8.3 minutes to reach the earth (p. 14).",
          "Planets form from a nebula's core and disc → planetesimals → planets by accretion (pp. 14–15).",
          "The earth is 4.6 billion years old. Differentiation separated it into crust, mantle, outer core and inner core; the moon-forming giant impact heated it further (p. 15).",
          "Atmosphere in three stages: (1) loss of the primordial hydrogen–helium atmosphere to solar winds; (2) degassing from the hot interior (water vapour, N₂, CO₂, CH₄, NH₃); (3) modification by photosynthesis (p. 15).",
          "Oceans formed within 500 million years (about 4,000 million years old). Life began about 3,800 million years ago; photosynthesis 2,500–3,000 million years ago; oxygen flooded the atmosphere about 2,000 million years ago (p. 16)."
        ] },
        { "t": "flow", "title": "From nebula to a living planet", "nodes": [
          { "id": "n0", "text": "Nebula: a cloud of gas and dust", "kind": "start" },
          { "id": "n1", "text": "Core and disc → planetesimals" },
          { "id": "n2", "text": "Planets grow by accretion; the earth is 4.6 billion years old" },
          { "id": "n3", "text": "Oceans form (about 4,000 million years ago)" },
          { "id": "n4", "text": "Life begins (about 3,800 million years ago)" },
          { "id": "n5", "text": "Photosynthesis floods the air with oxygen (about 2,000 million years ago)", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"],
          ["n4", "n5"]
        ], "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 2, pp. 14–16." },
        { "t": "tree", "title": "How the atmosphere evolved", "root": { "text": "The earth's atmosphere", "note": "three stages", "children": [{ "text": "Stage 1: loss", "note": "solar winds strip away the primordial hydrogen and helium" }, { "text": "Stage 2: degassing", "note": "the hot interior releases water vapour, N₂, CO₂, CH₄ and NH₃" }, { "text": "Stage 3: life", "note": "photosynthesis adds oxygen" }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 2, p. 15." },
        { "t": "hinglish", "text": "Big Bang 13.7 arab saal pehle; Prithvi 4.6 arab saal purani; jeevan 3.8 arab saal pehle; vayumandal – degassing aur photosynthesis se bana." }
      ]
    },
    {
      "id": "interior",
      "title": "2. Interior of the earth and earthquakes",
      "source": "NCERT FPG Ch. 3, pp. 18–23; NIOS L2",
      "blocks": [
        { "t": "table", "head": ["Sources of information", "Examples"], "rows": [
          ["Direct", "Surface and mine rocks (South African gold mines 3–4 km deep); deep drilling (Kola, 12 km); volcanic material"],
          ["Indirect", "Temperature, pressure and density rising with depth; meteors; gravity anomalies; magnetic surveys; seismic waves (the most important)"]
        ], "caption": "NCERT pp. 18–19" },
        { "t": "list", "items": [
          "An earthquake is a release of energy along a fault. The focus (hypocentre) is where energy is released; the epicentre is the point on the surface directly above it (p. 19).",
          "Body waves: P-waves (primary, fastest, like sound waves, travel through solids, liquids and gases; vibrate parallel to the direction of travel) and S-waves (secondary, solids only; vibrate perpendicular). Surface waves arrive last and do the most damage (p. 20).",
          "Shadow zones: both P and S waves are recorded within 105° of the epicentre. Between 105° and 145° is the P-wave shadow zone. S-waves are absent everywhere beyond 105° – a little over 40% of the earth's surface. This shows the outer core is liquid (p. 20).",
          "Types of earthquake: tectonic (most common), volcanic, collapse (mines), explosion, and reservoir-induced (pp. 20–21).",
          "Measurement: the Richter scale measures magnitude (energy, 0–10); the Mercalli scale measures intensity (visible damage, 1–12) (p. 21).",
          "Effects include ground shaking, soil liquefaction, landslides and tsunami. A tsunami needs an epicentre under the sea and a high magnitude (p. 21)."
        ] },
        { "t": "tree", "title": "Earthquake waves at a glance", "root": { "text": "Earthquake waves", "children": [{ "text": "Body waves", "note": "travel through the interior", "children": [{ "text": "P-waves", "note": "fastest; solids, liquids and gases; vibrate along the direction of travel" }, { "text": "S-waves", "note": "solids only; vibrate across the direction of travel" }] }, { "text": "Surface waves", "note": "arrive last and do the most damage" }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 3, p. 20." },
        { "t": "table", "head": ["Layer", "Facts"], "rows": [
          ["Crust", "Brittle. Oceanic crust is about 5 km thick, continental about 30 km, and up to 70 km under the Himalaya (p. 22). Upper continental SIAL (silica + aluminium, granitic); lower SIMA (silica + magnesium) – NIOS"],
          ["Mantle", "From the Moho to 2,900 km. Its upper part, the asthenosphere (to about 400 km), is weak and is the main source of magma. The lithosphere (crust + uppermost mantle) is 10–200 km thick (pp. 22–23)"],
          ["Core", "The core–mantle boundary is at 2,900 km. The outer core is liquid, the inner core solid; mostly nickel and iron – the 'nife' layer (p. 23)"]
        ] },
        { "t": "hinglish", "text": "P-wave sab mein chalti hai, S-wave sirf thos mein – isliye bahari core taral sabit hua. Richter = urja, Mercalli = nuksan." },
        { "t": "tree", "title": "Layers of the earth", "root": { "text": "The earth", "children": [{ "text": "Crust", "note": "brittle; SIAL above, SIMA below", "children": [{ "text": "Oceanic crust", "note": "about 5 km" }, { "text": "Continental crust", "note": "about 30 km; up to 70 km under the Himalaya" }] }, { "text": "Mantle", "note": "Moho to 2,900 km", "children": [{ "text": "Asthenosphere", "note": "weak upper part, to about 400 km; source of magma" }] }, { "text": "Core", "note": "nickel and iron (nife)", "children": [{ "text": "Outer core", "note": "liquid" }, { "text": "Inner core", "note": "solid" }] }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 3, p. 22; NIOS Lesson 2." },
        { "t": "bars", "title": "How thick is the crust?", "unit": "km", "items": [
          { "label": "Oceanic crust", "parts": [["Thickness", 5]], "note": "about 5" },
          { "label": "Continental crust", "parts": [["Thickness", 30]], "note": "about 30" },
          { "label": "Under the Himalaya", "parts": [["Thickness", 70]], "note": "up to 70" }
        ], "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 3, p. 22." }
      ]
    },
    {
      "id": "volcano",
      "title": "3. Volcanoes, volcanic landforms and rocks",
      "source": "NCERT FPG Ch. 3, pp. 23–25; Ch. 5, p. 38; rock types added",
      "blocks": [
        { "t": "table", "head": ["Volcano type", "Features"], "rows": [
          ["Shield", "The largest (after basalt flows); fluid basalt, gentle slopes, low explosivity – Hawaii"],
          ["Composite", "Cooler, viscous lava; explosive; layers of lava and pyroclastics"],
          ["Caldera", "The most explosive; collapses into a depression (caldera)"],
          ["Flood basalt", "Highly fluid lava flowing hundreds of km – the Deccan Traps"],
          ["Mid-ocean ridge", "A ridge system over 70,000 km long; its central part erupts frequently"]
        ], "caption": "NCERT pp. 23–24" },
        { "t": "list", "items": [
          "Magma is molten material below the surface; once it reaches the surface it is lava (p. 23).",
          "Igneous rocks: volcanic rocks cool at the surface; plutonic rocks cool inside the crust (p. 24).",
          "Intrusive forms: batholith (a large granitic dome – the cooled magma chamber); laccolith (a dome on a level base with a pipe below – Karnataka plateau domes); lapolith (saucer-shaped); phacolith (wavy, in folds); sill and sheet (horizontal – thick and thin); dyke (a vertical wall – common in western Maharashtra, feeders of the Deccan Traps) (pp. 24–25).",
          "Metamorphism: pressure, volume and temperature (PVT) changes from diastrophism transform rocks (Ch. 5, p. 38)."
        ] },
        { "t": "tree", "title": "Volcanic landforms", "root": { "text": "Volcanic landforms", "children": [{ "text": "Extrusive (at the surface)", "note": "shield, composite, caldera, flood basalt, mid-ocean ridge" }, { "text": "Intrusive (inside the crust)", "children": [{ "text": "Batholith", "note": "large granitic dome" }, { "text": "Laccolith", "note": "dome on a level base" }, { "text": "Lapolith", "note": "saucer-shaped" }, { "text": "Phacolith", "note": "wavy, in folds" }, { "text": "Sill and sheet", "note": "horizontal" }, { "text": "Dyke", "note": "vertical wall" }] }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 3, pp. 23–25." },
        { "t": "table", "head": ["Rock type (added from standard textbooks)", "Formation and examples"], "rows": [
          ["Igneous (primary)", "Cooling of magma or lava – granite (intrusive), basalt (extrusive). Usually no fossils"],
          ["Sedimentary", "Deposition and compaction of sediments in layers – sandstone, shale, limestone, coal; may contain fossils"],
          ["Metamorphic", "Heat and pressure change existing rocks – limestone → marble, sandstone → quartzite, shale → slate, granite → gneiss"]
        ] },
        { "t": "tree", "title": "Three families of rock", "root": { "text": "Rocks", "children": [{ "text": "Igneous", "note": "from magma or lava", "children": [{ "text": "Granite", "note": "intrusive" }, { "text": "Basalt", "note": "extrusive" }] }, { "text": "Sedimentary", "note": "layers; may hold fossils", "children": [{ "text": "Sandstone, shale, limestone, coal" }] }, { "text": "Metamorphic", "note": "heat and pressure change a rock", "children": [{ "text": "Limestone → marble" }, { "text": "Sandstone → quartzite" }, { "text": "Shale → slate" }, { "text": "Granite → gneiss" }] }] }, "caption": "From the rock table above." },
        { "t": "callout", "kind": "exam", "title": "BPSC 71st q109 (official key)", "text": "The two volcanic islands in Indian territory are Narcondam and Barren (Andaman Sea). BPSC 70th asked which rock forms when lava cools and solidifies; there is no key in the library (the standard answer is igneous, as NCERT p. 24 explains)." },
        { "t": "hinglish", "text": "Deccan Trap = flood basalt; dyke khadi deewar, sill aadi parat; lava thanda → igneous; dabav-taap → metamorphic." }
      ]
    },
    {
      "id": "plates",
      "title": "4. Continental drift, sea-floor spreading and plate tectonics",
      "source": "NCERT FPG Ch. 4, pp. 27–34",
      "blocks": [
        { "t": "p", "text": "Continents cover 29% of the earth's surface. Abraham Ortelius (1596) first suggested the Americas, Europe and Africa were once joined. Alfred Wegener, a German meteorologist, proposed continental drift in 1912: one supercontinent, Pangaea, surrounded by the ocean Panthalassa, began to split about 200 million years ago into Laurasia (north) and Gondwanaland (south) (p. 27)." },
        { "t": "table", "head": ["Evidence for drift", "Detail"], "rows": [
          ["Jig-saw fit", "Africa–South America coastlines; Bullard's computer fit (1964) at the 1,000-fathom line"],
          ["Rocks of the same age", "2,000-million-year-old rocks of Brazil match West Africa; the earliest marine deposits are Jurassic"],
          ["Tillite", "Glacial deposits – India's Gondwana system has counterparts in six southern landmasses"],
          ["Placer gold", "Ghana's gold comes from source veins in Brazil"],
          ["Fossils", "Lemurs in India, Madagascar and Africa ('Lemuria'); Mesosaurus only in South Africa and Brazil, 4,800 km apart"]
        ], "caption": "NCERT pp. 27–28" },
        { "t": "list", "items": [
          "Wegener's proposed forces – pole-fleeing force (from rotation) and tidal force – were considered inadequate (p. 28).",
          "Arthur Holmes (1930s) proposed convection currents in the mantle driven by radioactive heat (p. 28).",
          "Post-war ocean mapping showed mid-ocean ridges (the longest mountain chain, volcanic at the crest), abyssal plains and deep trenches. Ocean-floor rocks are nowhere older than 200 million years, while some continental rocks are 3,200 million years old; rocks equidistant from a ridge crest match (pp. 29–30).",
          "Harry Hess (1961) proposed sea-floor spreading: new crust forms at ridges and is consumed at trenches (pp. 30–31).",
          "Plate tectonics (McKenzie and Parker, and Morgan, 1967): seven major plates – Antarctic; North American; South American; Pacific; India–Australia–New Zealand; African; Eurasian. Minor plates include Cocos, Nazca, Arabian, Philippine and Caroline. Plates move, not the continents alone (pp. 31–33).",
          "Boundaries: divergent (new crust – the Mid-Atlantic Ridge), convergent (subduction – ocean–continent, ocean–ocean, continent–continent) and transform (crust neither made nor destroyed) (p. 33).",
          "Rates: the Arctic Ridge is slowest (under 2.5 cm a year); the East Pacific Rise is fastest (over 15 cm a year) (p. 33)."
        ] },
        { "t": "flow", "title": "From continental drift to plate tectonics", "nodes": [
          { "id": "n0", "text": "Wegener (1912): continental drift, Pangaea and Panthalassa", "kind": "start" },
          { "id": "n1", "text": "Holmes (1930s): convection currents in the mantle" },
          { "id": "n2", "text": "Post-war ocean mapping: ridges, trenches, young ocean floor" },
          { "id": "n3", "text": "Hess (1961): sea-floor spreading" },
          { "id": "n4", "text": "Plate tectonics (1967): McKenzie, Parker and Morgan", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 4, pp. 27–31." },
        { "t": "tree", "title": "The seven major plates", "root": { "text": "Major lithospheric plates", "note": "minor ones include Cocos, Nazca, Arabian, Philippine, Caroline", "children": [{ "text": "Antarctic" }, { "text": "North American" }, { "text": "South American" }, { "text": "Pacific" }, { "text": "India–Australia–New Zealand" }, { "text": "African" }, { "text": "Eurasian" }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 4, pp. 31–33." },
        { "t": "timeline", "items": [
          ["~225 Ma", "Tethys Sea separates India from Asia"],
          ["~200 Ma", "India starts moving north as Pangaea breaks"],
          ["~140 Ma", "India at about 50°S"],
          ["~60 Ma", "Deccan Traps begin to pour out; India near the equator"],
          ["40–50 Ma", "India collides with Asia; Himalaya rises – still rising"]
        ] },
        { "t": "callout", "kind": "exam", "title": "BPSC 69th CCE (official key)", "text": "q23: the process that continually adds new crust is sea-floor spreading. q24: the theory that pieces of the crust are in constant slow motion driven by the mantle is plate tectonics." },
        { "t": "hinglish", "text": "Wegener – mahadweep khiske (1912); Hess – samudri tal phailta (1961); plate tectonics (1967) – plate khisakti hai. Himalaya – mahadweep-mahadweep takkar." }
      ]
    },
    {
      "id": "processes",
      "title": "5. Geomorphic processes",
      "source": "NCERT FPG Ch. 5, pp. 37–45",
      "blocks": [
        { "t": "list", "items": [
          "Endogenic processes are driven by internal energy (radioactivity, rotational and tidal friction, primordial heat). Diastrophism includes orogeny (mountain building by folding), epeirogeny (uplift or warping of large areas – continent building), earthquakes and plate movements. Volcanism is the other endogenic process (p. 38).",
          "Exogenic processes get their energy from the sun and gravity. Denudation = weathering + mass wasting + erosion + transportation (p. 39).",
          "Weathering is the in-situ breakdown of rocks. Chemical weathering: solution, carbonation, hydration, oxidation and reduction. Physical weathering: thermal expansion, pressure release, frost and salt. Biological weathering: roots, burrowing animals, humans (pp. 40–41).",
          "Exfoliation is a result, not a process: curved sheets flake off. Unloading gives exfoliation domes; thermal expansion gives tors (p. 41).",
          "Weathering matters because it prepares regolith and soil and enriches ores of iron, manganese, aluminium and copper (p. 41).",
          "Mass movements carry debris downslope under gravity – landslides, slumps, debris avalanches, creep (pp. 41–43).",
          "Erosion and deposition by running water, groundwater, glaciers, waves and wind (pp. 43–44)."
        ] },
        { "t": "tree", "title": "Geomorphic processes", "root": { "text": "Geomorphic processes", "children": [{ "text": "Endogenic", "note": "energy from inside the earth", "children": [{ "text": "Diastrophism", "note": "folding, faulting, earthquakes, plate movements" }, { "text": "Volcanism" }] }, { "text": "Exogenic", "note": "energy from the sun, gravity and climate", "children": [{ "text": "Denudation", "children": [{ "text": "Weathering", "note": "physical, chemical, biological" }, { "text": "Mass wasting" }, { "text": "Erosion and transportation" }] }] }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 5, pp. 37–41." },
        { "t": "flow", "title": "How denudation wears land down", "nodes": [
          { "id": "n0", "text": "Weathering breaks rock in place", "kind": "start" },
          { "id": "n1", "text": "Mass wasting moves debris downslope under gravity" },
          { "id": "n2", "text": "Erosion by water, ice, waves and wind picks it up" },
          { "id": "n3", "text": "Transportation carries it away" },
          { "id": "n4", "text": "Deposition builds new landforms", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 5, pp. 38–44." },
        { "t": "hinglish", "text": "Andar ki shakti – parvat aur jwalamukhi; bahar ki shakti – apakshay (weathering), apardan (erosion), nikshepan." }
      ]
    },
    {
      "id": "landforms",
      "title": "6. Landforms and their evolution",
      "source": "NCERT FPG Ch. 6, pp. 47–61",
      "blocks": [
        { "t": "table", "head": ["Agent", "Erosional landforms", "Depositional landforms"], "rows": [
          ["Running water", "V-shaped valleys, gorges, canyons, potholes, plunge pools, incised meanders, river terraces", "Alluvial fans (foothills), deltas (well-sorted, stratified), floodplains, natural levees, point bars, meanders, oxbow lakes"],
          ["Groundwater (karst – limestone)", "Lapies, sinkholes, swallow holes, uvalas, caves", "Stalactites (hang down), stalagmites (rise up), pillars"],
          ["Glaciers", "Cirques, horns, serrated ridges, U-shaped glacial troughs, fjords", "Moraines, eskers, outwash plains, drumlins"],
          ["Waves and currents", "Cliffs, wave-cut terraces, sea caves, stacks", "Beaches, dunes, bars, barriers, spits, lagoons"],
          ["Wind (deserts)", "Pediments, pediplains, playas, deflation hollows, mushroom, table and pedestal rocks", "Sand dunes – barchans, parabolic, seif, longitudinal, transverse"]
        ], "caption": "NCERT Ch. 6" },
        { "t": "list", "items": [
          "Meanders: deposition on the convex bank (gentle slope) and undercutting on the concave bank (cut-off bank). Deep loops cut off at the neck to leave oxbow lakes (p. 51).",
          "Deltas are like alluvial fans but form at the sea; the coarsest material settles first and the finest is carried out to sea (p. 50).",
          "Coasts: high rocky coasts are drowned and irregular, with cliffs; low sedimentary coasts are smooth, with beaches, bars and lagoons (pp. 57–58)."
        ] },
        { "t": "flow", "title": "How an oxbow lake forms", "nodes": [
          { "id": "n0", "text": "A river on a plain begins to bend", "kind": "start" },
          { "id": "n1", "text": "The concave bank is undercut; the convex bank gets deposits" },
          { "id": "n2", "text": "The loop deepens and its neck narrows" },
          { "id": "n3", "text": "In flood the river cuts across the neck" },
          { "id": "n4", "text": "The old loop is left as an oxbow lake", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 6, p. 51." },
        { "t": "tree", "title": "Agents that shape land", "root": { "text": "Agents of gradation", "note": "each erodes and deposits", "children": [{ "text": "Running water", "note": "valleys, waterfalls / floodplains, deltas" }, { "text": "Groundwater", "note": "caves, sinkholes / stalactites, stalagmites" }, { "text": "Glaciers", "note": "cirques, U-shaped valleys / moraines, eskers" }, { "text": "Waves", "note": "cliffs, sea caves / beaches, bars" }, { "text": "Wind", "note": "mushroom rocks / sand dunes, loess" }] }, "caption": "NCERT Class 11 Fundamentals of Physical Geography, Ch. 6, pp. 47–61." },
        { "t": "callout", "kind": "exam", "title": "BPSC 70th re-exam (no key)", "text": "Asked what the Dalmatian coast is – the options included 'foothills of karst'. The Dalmatian coast (Croatia) has ridges running parallel to the shore in karst limestone country (added). There is no key in the library." },
        { "t": "hinglish", "text": "Nadi – V ghati, delta, oxbow jheel; himnad – U ghati, moraine; chuna patthar – stalactite neeche latakta, stalagmite upar uthta; hawa – barchan." }
      ]
    },
    {
      "id": "grid",
      "title": "7. Latitude, longitude and time",
      "source": "BPSC 69th q94 and q96 keyed remarks; basics added",
      "blocks": [
        { "t": "list", "items": [
          "The earth turns 360° in 24 hours, so 1° of longitude = 4 minutes and 15° = 1 hour. East of Greenwich is ahead in time; west is behind (BPSC 69th q94 remark: '1° in 4 minutes – 90° = 6 hours').",
          "So at 90°E (Thimphu) the time is 6:00 p.m. when it is noon at Greenwich (69th q94 key).",
          "Indian Standard Time uses 82°30′E (near Mirzapur/Prayagraj), 5 h 30 min ahead of GMT. The Tropic of Cancer (23½°N) crosses 8 states (added).",
          "BPSC 69th q96 counted 179 latitudes at 1° intervals (key option C), explaining that the equator is common to both hemispheres. Standard counting gives 89 + 89 + the equator = 179 parallels, plus the two poles, which are points (added)."
        ] },
        { "t": "flow", "title": "Working out time from longitude", "nodes": [
          { "id": "n0", "text": "The earth turns 360° in 24 hours", "kind": "start" },
          { "id": "n1", "text": "So 15° = 1 hour, and 1° = 4 minutes" },
          { "id": "n2", "text": "East of Greenwich is ahead; west is behind" },
          { "id": "n3", "text": "IST meridian 82°30′E → 82.5 × 4 = 330 minutes" },
          { "id": "n4", "text": "IST = GMT + 5 hours 30 minutes", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "Basics; BPSC 69th q94 and q96." },
        { "t": "hinglish", "text": "1° = 4 minute; poorab mein samay aage. IST 82.5°E = GMT + 5:30." }
      ]
    },
    {
      "id": "traps",
      "title": "8. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'S-waves pass through the outer core' → S-waves travel through solids only, so they vanish beyond 105°.",
          "'The P-wave shadow zone starts at the epicentre' → It lies between 105° and 145° from the epicentre.",
          "'Richter measures damage' → Richter measures magnitude (energy); Mercalli measures intensity (damage).",
          "'Exfoliation is a process' → It is a result; unloading and thermal expansion are the processes.",
          "'Sea-floor spreading was Wegener's idea' → It was Harry Hess, 1961; Wegener proposed continental drift in 1912.",
          "'Ocean floor rocks are as old as continental rocks' → Ocean floor is nowhere older than 200 million years; some continental rocks are 3,200 million years old.",
          "'Shale becomes marble' → Shale → slate; limestone → marble.",
          "'Going west means adding time' → West of Greenwich is behind, so subtract 4 minutes per degree."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks layers and their depths, P and S wave behaviour, who proposed which theory, rock pairs (limestone–marble) and time–longitude sums." },
        { "t": "hinglish", "text": "P = sab mein, S = sirf solid. Shadow zone 105°–145°. Wegener 1912 drift, Hess 1961 spreading, 1967 plate tectonics. 1° = 4 minute." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Big Bang 13.7 billion years ago; earth 4.6 billion years old; life 3.8 billion years ago",
      "P-waves travel through all media; S-waves through solids only; S-shadow beyond 105°; P-shadow 105°–145°",
      "Crust 5 km oceanic / 30 km continental / 70 km Himalaya; core boundary at 2,900 km; nife",
      "Shield (Hawaii), composite, caldera, flood basalt (Deccan Traps); dykes in western Maharashtra",
      "Wegener 1912; Hess 1961; plate tectonics 1967; 7 major plates; India hit Asia 40–50 million years ago",
      "Narcondam and Barren – volcanic islands; 1° longitude = 4 minutes",
      "Wegener 1912 (drift) → Holmes 1930s (convection) → Hess 1961 (sea-floor spreading) → plate tectonics 1967 (NCERT FPG Ch. 4).",
      "Crust thickness: oceanic about 5 km, continental about 30 km, up to 70 km under the Himalaya (NCERT FPG p. 22)."
    ],
    "mains": [
      "Explain how seismic waves help us understand the earth's interior.",
      "Compare Wegener's continental drift with the theory of plate tectonics.",
      "Describe the movement of the Indian plate and its geomorphic consequences.",
      "Discuss the landforms produced by rivers in the Ganga plain of Bihar."
    ],
    "pyqIds": ["69thcceprelims-q23", "69thcceprelims-q24", "71stcceprelims-q109", "69thcceprelims-q94", "69thcceprelims-q96", "70thcceprelims-q2", "70thcceprelimsreexam-q124"],
    "note": "69th q23, q24, q94, q96 and 71st q109 have official keys. 70th q2 and 70th re-exam q124 have no key in the library."
  },
  "summary": {
    "points": [
      "The earth formed 4.6 billion years ago by accretion and differentiated into layers.",
      "Seismic waves (P, S, shadow zones) reveal the crust, mantle, a liquid outer core and a solid inner core.",
      "Plates move over the asthenosphere; their boundaries explain earthquakes, volcanoes and mountains.",
      "India drifted north, poured out the Deccan Traps and raised the Himalaya by collision.",
      "Endogenic forces build relief; exogenic forces (denudation) wear it down into landforms.",
      "Endogenic forces build relief; exogenic forces (denudation) wear it down."
    ],
    "dates": [["1596", "Ortelius – continents once joined"], ["1796", "Laplace revises the nebular hypothesis"], ["1912", "Wegener – continental drift"], ["1930s", "Holmes – convection currents"], ["1961", "Hess – sea-floor spreading"], ["1967", "Plate tectonics"]],
    "terms": [["Epicentre", "Surface point directly above the focus"], ["Asthenosphere", "Weak upper-mantle layer, source of magma"], ["Subduction", "One plate sinking beneath another"], ["Denudation", "Weathering, mass wasting, erosion and transport together"], ["Exfoliation", "Peeling of curved rock sheets"], ["Oxbow lake", "Cut-off meander loop"], ["Asthenosphere", "Weak upper mantle to about 400 km; main source of magma"], ["Denudation", "Weathering + mass wasting + erosion + transportation"]],
    "memory": ["'P passes all, S stops at liquid'", "'Wegener 12, Hess 61, Plates 67'", "P all, S solid; 105–145 shadow; 5-30-70 crust"]
  },
  "practice": [
    { "id": "geoea-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which seismic waves cannot travel through liquids?", "options": ["P-waves", "S-waves", "Surface waves", "All of these"], "answer": 1, "explain": "S-waves travel only through solids (NCERT p. 20)." },
    { "id": "geoea-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which type of volcanic activity formed the Deccan Traps?", "options": ["Shield", "Composite", "Flood basalt", "Caldera"], "answer": 2, "explain": "NCERT p. 24." },
    { "id": "geoea-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which were Wegener's evidences for continental drift? (Select all that apply)", "options": ["Jig-saw fit of coastlines", "Tillite deposits", "Palaeomagnetic stripes on the ocean floor", "Mesosaurus fossils"], "answer": [0, 1, 3], "explain": "Magnetic stripes were a post-drift discovery used for sea-floor spreading." },
    { "id": "geoea-p4", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. Divergent  B. Convergent  C. Transform  D. Continent–continent convergence\n1. Mid-Atlantic Ridge  2. Subduction zone  3. Crust neither made nor destroyed  4. Himalaya", "options": ["A-1, B-2, C-3, D-4", "A-2, B-1, C-3, D-4", "A-1, B-3, C-2, D-4", "A-4, B-2, C-3, D-1"], "answer": 0, "explain": "NCERT pp. 33–34." },
    { "id": "geoea-p5", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Exfoliation is a weathering process.", "answer": false, "explain": "NCERT calls exfoliation a result, not a process (p. 41)." },
    { "id": "geoea-p6", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): Ocean-floor rocks are nowhere older than about 200 million years.\nReason (R): Oceanic crust is created at ridges and consumed at trenches.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "Sea-floor spreading (NCERT pp. 30–31)." },
    { "id": "geoea-p7", "type": "mcq", "label": "Practice (AI-generated)", "q": "When it is 12 noon at Greenwich, what is the local time at 45°W?", "options": ["9:00 a.m.", "3:00 p.m.", "9:00 p.m.", "8:00 a.m."], "answer": 0, "explain": "45° × 4 min = 3 hours behind (west)." },
    { "id": "geoea-p8", "type": "short", "label": "Practice (AI-generated)", "q": "Why does an S-wave shadow zone exist? (2 lines)", "modelAnswer": "S-waves cannot pass through liquid. The liquid outer core stops them, so no S-waves are recorded beyond 105° from the epicentre – a little over 40% of the earth's surface." },
    { "id": "geoea-p9", "type": "mains", "label": "Practice (AI-generated)", "q": "Explain plate tectonics and how it accounts for the distribution of earthquakes and volcanoes. (250 words)", "points": ["Lithospheric plates over the asthenosphere", "Seven major and minor plates", "Divergent – shallow quakes and ridge volcanoes", "Convergent – deep quakes, Ring of Fire, Himalaya", "Transform faults", "Driving force – mantle convection", "Indian context – Himalayan seismicity, Andaman volcanoes"] },
    { "id": "geoea-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "Who proposed sea-floor spreading?", "options": ["Harry Hess", "Alfred Wegener", "Arthur Holmes", "Dan McKenzie"], "answer": 0, "explain": "Hess, 1961 (NCERT FPG pp. 30–31)." },
    { "id": "geoea-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "Sandstone changes under heat and pressure into:", "options": ["Quartzite", "Marble", "Slate", "Gneiss"], "answer": 0, "explain": "Sandstone → quartzite; limestone → marble; shale → slate; granite → gneiss." },
    { "id": "geoea-p12", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The asthenosphere is the main source of magma.", "answer": true, "explain": "NCERT FPG Ch. 3, p. 22." }
  ],
  "flashcards": [
    { "q": "Age of the earth?", "a": "4.6 billion years" },
    { "q": "Big Bang occurred?", "a": "13.7 billion years ago" },
    { "q": "Which wave is fastest?", "a": "P-wave (primary)" },
    { "q": "S-wave shadow zone?", "a": "Beyond 105° from the epicentre (over 40% of the surface)" },
    { "q": "Depth of the core–mantle boundary?", "a": "2,900 km" },
    { "q": "Nife?", "a": "Nickel–iron core" },
    { "q": "Lithosphere?", "a": "Crust + uppermost mantle (10–200 km)" },
    { "q": "Pangaea's ocean?", "a": "Panthalassa" },
    { "q": "Who proposed sea-floor spreading?", "a": "Harry Hess (1961)" },
    { "q": "Fastest plate movement?", "a": "East Pacific Rise (over 15 cm/yr)" },
    { "q": "India collided with Asia?", "a": "About 40–50 million years ago" },
    { "q": "Volcanic islands of India?", "a": "Barren and Narcondam" },
    { "q": "Stalactite vs stalagmite?", "a": "Stalactite hangs down; stalagmite rises up" },
    { "q": "1° of longitude = ?", "a": "4 minutes of time" },
    { "q": "Shadow zone of P-waves?", "a": "105° to 145° from the epicentre" },
    { "q": "Crust under the Himalaya?", "a": "Up to 70 km" },
    { "q": "Limestone metamorphoses into?", "a": "Marble" },
    { "q": "Denudation includes?", "a": "Weathering, mass wasting, erosion, transportation" }
  ]
});
