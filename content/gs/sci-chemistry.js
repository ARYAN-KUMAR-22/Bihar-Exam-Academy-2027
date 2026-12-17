/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/sci-chemistry.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "sci-chemistry",
  "subjectId": "science",
  "unitId": "sci-u1",
  "title": "Chemistry in daily life",
  "status": "complete",
  "estMinutes": 90,
  "sources": [
    { "label": "NCERT Class 10 – Science, Ch. 1 \"Chemical Reactions and Equations\" (pp. 1–16)", "path": "02_NCERT_Books/English/Science/Class 10 - Science/Chapter 01.pdf" },
    { "label": "NCERT Class 10 – Science, Ch. 2 \"Acids, Bases and Salts\" (pp. 17–36)", "path": "02_NCERT_Books/English/Science/Class 10 - Science/Chapter 02.pdf" },
    { "label": "NCERT Class 10 – Science, Ch. 3 \"Metals and Non-metals\" (pp. 37–57)", "path": "02_NCERT_Books/English/Science/Class 10 - Science/Chapter 03.pdf" },
    { "label": "NCERT Class 10 – Science, Ch. 4 \"Carbon and its Compounds\" (pp. 58–78)", "path": "02_NCERT_Books/English/Science/Class 10 - Science/Chapter 04.pdf" },
    { "label": "NCERT Class 9 – Exploration, Ch. 5 \"Exploring Mixtures and their Separation\" (pp. 72–93)", "path": "02_NCERT_Books/English/Science/Class 09 - Exploration/Chapter 05.pdf" },
    { "label": "NCERT Class 9 – Exploration, Ch. 8 \"Journey Inside the Atom\" (pp. 140–161)", "path": "02_NCERT_Books/English/Science/Class 09 - Exploration/Chapter 08.pdf" },
    { "label": "NCERT Class 9 – Exploration, Ch. 9 \"Atomic Foundations of Matter\" (pp. 162–183)", "path": "02_NCERT_Books/English/Science/Class 09 - Exploration/Chapter 09.pdf" },
    { "label": "NCERT Class 8 – Curiosity, Ch. 8 \"Nature of Matter: Elements, Compounds, and Mixtures\"", "path": "02_NCERT_Books/English/Science/Class 08 - Curiosity/Chapter 08.pdf" },
    { "label": "NCERT Class 7 – Curiosity, Ch. 2 (natural indicators)", "path": "02_NCERT_Books/English/Science/Class 07 - Curiosity/Chapter 02.pdf" },
    { "label": "BPSC 71st CCE Prelims (keys with remarks)", "path": "01_Previous_Year_Papers/Prelims/71st CCE 2025 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "Atomic models, isotopes, Dalton's theory and the laws of chemical combination follow the new NCERT Class 9 Exploration Ch. 8–9; mixtures, colloids and separation follow Ch. 5; reactions, acids–bases–salts, metals and carbon compounds follow NCERT Class 10 Ch. 1–4; element counts follow Class 8 Ch. 8. Pages are printed book pages. Applied chemistry asked by BPSC – polymers, fuels and octane, explosives, drugs, phosphors, electrochemistry and solutions – is beyond the school books and marked 'added'. PYQ answers come only from official BPSC keys; 70th-exam answers are not shown because no key is in the library. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NCERT Class 9 Exploration Chs. 5, 8, 9 and Class 10 Science Chs. 1–4.",
  "intro": {
    "about": "Matter and atoms, chemical reactions, acids–bases–salts, metals and alloys, carbon compounds, and the 'chemistry in everyday life' facts BPSC keeps asking – polymers, fuels, drugs and explosives.",
    "why": "Chemistry gives 6–10 Prelims questions. The 71st paper alone had six applied-chemistry questions (q132–q138), and the 70th papers tested atomic theory, reactions and electrochemistry.",
    "outcomes": [
      "Trace the atomic models from Dalton to Bohr and define isotopes",
      "Classify reactions and predict displacement using the reactivity series",
      "Recall pH facts, natural acids and the uses of common salts",
      "Explain corrosion, galvanisation, alloys and the uses of metals",
      "Answer applied questions on polymers, fuels, drugs and explosives"
    ]
  },
  "topics": [
    {
      "id": "atom",
      "title": "1. Atoms, elements and the laws of chemical combination",
      "source": "NCERT Cl. 9 Ch. 8–9; Cl. 8 Ch. 8",
      "blocks": [
        { "t": "table", "head": ["Law / model", "Who and when", "Key idea"], "rows": [
          ["Conservation of mass", "Antoine Lavoisier, 1789 – 'Father of Modern Chemistry' (Cl. 9, p. 165)", "Matter is neither created nor destroyed in a chemical reaction"],
          ["Constant (definite) proportions", "Joseph Proust (p. 167)", "Elements in a compound are always in a fixed ratio by mass – water is always H : O = 1 : 8"],
          ["Atomic theory", "John Dalton, 1808 (p. 168)", "Atoms are indivisible and only rearrange in reactions; explains the laws of conservation of mass, constant proportions and (added) multiple proportions"],
          ["Plum-pudding model", "J. J. Thomson, discoverer of the electron (p. 142)", "A sphere of positive charge with electrons spread through it – the first atomic model"],
          ["Nuclear model", "Rutherford; gold-foil experiment by Geiger and Marsden, 1911 (pp. 143–144)", "Positive charge is concentrated in a tiny nucleus; most of the atom is empty space"],
          ["Bohr model", "Niels Bohr, 1913 (p. 146)", "Electrons move in fixed orbits (energy levels) without losing energy"],
          ["Neutron", "James Chadwick, 1932 (p. 147)", "Neutral particle with mass nearly equal to a proton"]
        ], "caption": "From laws to atomic structure" },
        { "t": "flow", "title": "How the model of the atom grew", "nodes": [
          { "id": "n0", "text": "Dalton (1808): indivisible atoms", "kind": "start" },
          { "id": "n1", "text": "Thomson: electrons in a positive sphere (plum pudding)" },
          { "id": "n2", "text": "Rutherford: a tiny, dense, positive nucleus" },
          { "id": "n3", "text": "Bohr: electrons in fixed orbits (shells)" },
          { "id": "n4", "text": "Chadwick: the neutron in the nucleus", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 9 Exploration, Chs. 8–9, pp. 142–150." },
        { "t": "list", "items": [
          "Atomic number (Z) is the number of protons; it fixes the identity of the element (p. 149).",
          "Isotopes have the same atomic number but different mass numbers. Hydrogen has protium (~99.98%), deuterium and tritium (p. 154).",
          "118 elements are known; eleven are gases (all non-metals); only mercury (a metal) and bromine (a non-metal) are liquids at room temperature (Cl. 8, p. 123).",
          "Ancient Indian texts such as the Charaka and Susruta Samhitas describe mixtures of metals, called mishraloha (Cl. 8, p. 118)."
        ] },
        { "t": "tree", "title": "Inside an atom", "root": { "text": "Atom", "children": [{ "text": "Nucleus", "children": [{ "text": "Protons", "note": "positive; their number is the atomic number" }, { "text": "Neutrons", "note": "no charge; isotopes differ in these" }] }, { "text": "Electrons", "note": "negative; in shells around the nucleus" }] }, "caption": "NCERT Class 9 Exploration, Ch. 8, pp. 149–154." },
        { "t": "callout", "kind": "source", "title": "Added – the first artificial element", "text": "Technetium (Tc, element 43) was the first element made artificially, in 1937 by Perrier and Segrè – its name comes from the Greek for 'artificial'." },
        { "t": "callout", "kind": "exam", "title": "Asked by BPSC", "text": "70th: who first proposed a model of the atom (Thomson's plum pudding came first); which laws Dalton's theory explained (not radioactivity, which was discovered in 1896, long after 1808); first artificial element (Tc)." },
        { "t": "hinglish", "text": "Dalton (1808) → Thomson (plum pudding) → Rutherford (nucleus, 1911) → Bohr (orbits, 1913) → Chadwick (neutron, 1932). Isotope = same Z, alag mass." }
      ]
    },
    {
      "id": "mixtures",
      "title": "2. Mixtures, solutions and colloids",
      "source": "NCERT Cl. 9 Ch. 5, pp. 72–93",
      "blocks": [
        { "t": "table", "head": ["Method", "Separates", "NCERT example"], "rows": [
          ["Distillation", "Miscible liquids whose boiling points differ by at least about 25 °C, or a liquid from dissolved solids (p. 80)", "Recovering a solvent"],
          ["Paper chromatography", "Components that move at different speeds with the solvent (p. 82)", "Colours in black ink"],
          ["Sublimation", "A solid that turns straight to vapour (p. 84)", "Camphor or naphthalene from sand"],
          ["Coagulation", "Suspended impurities settle with alum; milk proteins with lemon or vinegar (p. 86)", "Water purification, paneer/cheese"],
          ["Centrifugation", "Denser particles spun out", "Blood components, cream from milk"]
        ], "caption": "Separation techniques" },
        { "t": "tree", "title": "Kinds of matter", "root": { "text": "Matter", "children": [{ "text": "Pure substances", "children": [{ "text": "Elements", "note": "e.g. gold, oxygen" }, { "text": "Compounds", "note": "fixed ratio, e.g. water" }] }, { "text": "Mixtures", "children": [{ "text": "Homogeneous", "note": "solutions, alloys (brass, bronze)" }, { "text": "Heterogeneous", "children": [{ "text": "Colloids", "note": "milk, blood; Tyndall effect" }, { "text": "Suspensions", "note": "particles settle" }] }] }] }, "caption": "NCERT Class 9 Exploration, Ch. 5; NCERT Class 8 Curiosity, Ch. 8." },
        { "t": "list", "items": [
          "A colloid is neither a true solution nor a suspension – its particles do not settle. Blood, milk, tomato sauce and ice cream are colloids (p. 86).",
          "Scattering of light by colloidal particles is the Tyndall effect, after John Tyndall (p. 87).",
          "An alloy is a homogeneous mixture of metals (or a metal and a non-metal) that cannot be separated physically – brass (Cu + Zn), bronze (Cu + Sn), stainless steel (p. 84).",
          "Solubility is the maximum amount of solute that dissolves in a fixed amount of solvent; it usually rises with temperature for solids (Cl. 8 Ch. 9)."
        ] },
        { "t": "callout", "kind": "source", "title": "Added – solutions and gases", "text": "An ideal solution obeys Raoult's law with zero enthalpy and zero volume change on mixing. Gases liquefy most easily at low temperature and high pressure (as in LPG cylinders)." },
        { "t": "hinglish", "text": "Doodh, khoon, ice cream = colloid. Kapoor = sublimation. Alum (phitkari) se paani saaf = coagulation." }
      ]
    },
    {
      "id": "reactions",
      "title": "3. Chemical reactions in everyday life",
      "source": "NCERT Cl. 10 Ch. 1",
      "blocks": [
        { "t": "table", "head": ["Type", "Meaning", "Example (NCERT)"], "rows": [
          ["Exothermic", "Heat released", "Burning natural gas; respiration (p. 7); quicklime + water"],
          ["Endothermic", "Energy absorbed (heat, light or electricity) (p. 10)", "Silver bromide breaking down in sunlight – black-and-white photography"],
          ["Displacement", "A more reactive element displaces a less reactive one", "Iron, zinc or lead displace copper from its salts (p. 11)"],
          ["Oxidation–reduction", "Gain of oxygen / loss of oxygen", "Copper heated in air turns into black copper oxide (p. 12)"]
        ], "caption": "Kinds of reactions" },
        { "t": "list", "items": [
          "Corrosion: rust on iron (reddish brown), a black coating on silver and a green coating on copper (p. 13).",
          "Rancidity: oxidised fats and oils smell and taste bad; antioxidants are added and chips packets are flushed with nitrogen (pp. 13, 16).",
          "Dissolving an acid or a base in water is highly exothermic – always add acid to water, never water to acid (Cl. 10 Ch. 2, p. 24). Evaporation and sublimation absorb heat (endothermic)."
        ] },
        { "t": "tree", "title": "Kinds of chemical reaction", "root": { "text": "Reactions", "children": [{ "text": "By energy", "children": [{ "text": "Exothermic", "note": "heat out: respiration, burning" }, { "text": "Endothermic", "note": "energy in: AgBr in sunlight" }] }, { "text": "By what happens", "children": [{ "text": "Combination" }, { "text": "Decomposition" }, { "text": "Displacement", "note": "Fe displaces Cu" }, { "text": "Redox", "note": "oxygen gained or lost" }] }] }, "caption": "NCERT Class 10 Science, Ch. 1." },
        { "t": "callout", "kind": "source", "title": "Added – catalysts", "text": "A catalyst changes the rate of a reaction without being used up. A promoter increases a catalyst's activity; an inhibitor (negative catalyst) slows a reaction. So among 'promoter, homogeneous catalyst, heterogeneous catalyst' none slows the reaction – the 69th key is 'None of the above'." },
        { "t": "hinglish", "text": "Acid ko paani mein daalo, paani ko acid mein nahi. Chips ke packet mein nitrogen – rancidity rokne ke liye." }
      ]
    },
    {
      "id": "acids",
      "title": "4. Acids, bases and salts",
      "source": "NCERT Cl. 10 Ch. 2, pp. 17–36",
      "blocks": [
        { "t": "list", "items": [
          "Litmus is a purple dye from lichen. Turmeric, red cabbage and petals of hydrangea, petunia and geranium are natural indicators (p. 17; Cl. 7 Ch. 2).",
          "pH below 7 is acidic, 7 neutral, above 7 basic. Strong acids give more H⁺ ions (p. 26).",
          "The stomach produces hydrochloric acid for digestion; excess acid is neutralised by antacids such as milk of magnesia (magnesium hydroxide) (p. 27).",
          "Tooth decay starts when the pH in the mouth falls below 5.5; enamel (calcium hydroxyapatite) is the hardest substance in the body (p. 27).",
          "A bee sting leaves an acid – rub baking soda; nettle stings inject methanoic acid (p. 27)."
        ] },
        { "t": "flow", "title": "The pH scale", "nodes": [
          { "id": "n0", "text": "pH 0–6: acidic (stomach acid, lemon)", "kind": "start" },
          { "id": "n1", "text": "Below 5.5 in the mouth: tooth enamel starts to decay" },
          { "id": "n2", "text": "pH 7: neutral (pure water)" },
          { "id": "n3", "text": "pH 8–14: basic (baking soda, milk of magnesia)", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "NCERT Class 10 Science, Ch. 2, pp. 26–27." },
        { "t": "table", "head": ["Natural source", "Acid"], "rows": [
          ["Vinegar", "Acetic acid"],
          ["Orange, lemon", "Citric acid"],
          ["Tamarind", "Tartaric acid"],
          ["Tomato", "Oxalic acid"],
          ["Sour milk (curd)", "Lactic acid"],
          ["Ant and nettle sting", "Methanoic acid"]
        ], "caption": "NCERT Table 2.3, p. 28" },
        { "t": "table", "head": ["Salt", "Formula", "Use"], "rows": [
          ["Sodium hydroxide", "NaOH", "Chlor-alkali process – electrolysis of brine gives NaOH, Cl₂, H₂ (p. 30)"],
          ["Bleaching powder", "CaOCl₂", "Chlorine on dry slaked lime; disinfecting water, bleaching (p. 30)"],
          ["Baking soda", "NaHCO₃", "Baking, antacids, soda-acid fire extinguishers (p. 31)"],
          ["Washing soda", "Na₂CO₃·10H₂O", "Cleaning, removing permanent hardness of water (p. 31)"],
          ["Plaster of Paris", "CaSO₄·½H₂O", "Gypsum heated at 373 K; supporting fractured bones, toys, decoration (pp. 32–33)"]
        ], "caption": "Common salt is the raw material for most of these" },
        { "t": "flow", "title": "The chlor-alkali process", "nodes": [
          { "id": "n0", "text": "Brine (common salt in water)", "kind": "start" },
          { "id": "n1", "text": "Electric current passed through it" },
          { "id": "n2", "text": "Chlorine at the anode; hydrogen at the cathode" },
          { "id": "n3", "text": "Sodium hydroxide forms near the cathode", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "NCERT Class 10 Science, Ch. 2, p. 30." },
        { "t": "hinglish", "text": "Sirka = acetic, imli = tartaric, dahi = lactic, tamatar = oxalic, cheenti = methanoic. Pet mein HCl." }
      ]
    },
    {
      "id": "metals",
      "title": "5. Metals, non-metals and corrosion",
      "source": "NCERT Cl. 10 Ch. 3, pp. 37–57",
      "blocks": [
        { "t": "p", "text": "Reactivity series (most to least reactive): K > Na > Ca > Mg > Al > Zn > Fe > Pb > [H] > Cu > Hg > Ag > Au (p. 45). A metal displaces any metal below it from its salt solution – so copper displaces silver from silver nitrate, but silver cannot displace iron and copper cannot displace sodium." },
        { "t": "flow", "title": "Reactivity series (most to least reactive)", "nodes": [
          { "id": "n0", "text": "K > Na > Ca > Mg > Al", "kind": "start" },
          { "id": "n1", "text": "Zn > Fe > Pb" },
          { "id": "n2", "text": "[Hydrogen]" },
          { "id": "n3", "text": "Cu > Hg > Ag > Au", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "NCERT Class 10 Science, Ch. 3, p. 45. A metal displaces any metal below it." },
        { "t": "tree", "title": "Ways to stop rusting", "root": { "text": "Rust prevention", "children": [{ "text": "Painting, oiling, greasing" }, { "text": "Galvanising", "note": "zinc coat" }, { "text": "Chrome plating" }, { "text": "Anodising" }, { "text": "Alloying", "note": "e.g. stainless steel" }] }, "caption": "NCERT Class 10 Science, Ch. 3, p. 54." },
        { "t": "list", "items": [
          "Silver and copper are the best conductors of heat; lead and mercury are poor ones (p. 38). Mercury is the only metal liquid at room temperature; gallium and caesium melt in the palm (pp. 39–40).",
          "Iodine is a lustrous non-metal; diamond, an allotrope of carbon, is the hardest natural substance; graphite conducts electricity (p. 40).",
          "Aqua regia (3 parts concentrated HCl : 1 part concentrated HNO₃) dissolves gold (p. 44).",
          "The thermit reaction (iron oxide + aluminium) joins railway tracks (p. 52).",
          "Rusting is prevented by painting, oiling, galvanising (a zinc coating), chrome plating, anodising or alloying (p. 54).",
          "24-carat gold is soft; jewellery in India is usually 22 carat (22 parts gold, 2 parts copper or silver). An alloy with mercury is an amalgam. Alloys have lower conductivity and melting point than pure metals (p. 54)."
        ] },
        { "t": "callout", "kind": "exam", "title": "71st PYQ – galvanised pots", "text": "Oil and acidic food are not stored in galvanised (zinc-coated) iron because zinc reacts with fatty acids and moisture to form toxic zinc salts, spoils the food and corrodes the pot – official key: 'All of above'." },
        { "t": "hinglish", "text": "Reactivity: 'Please Stop Calling Me A Zebra, I Like Her Calling Me Silly Goose' = K Na Ca Mg Al Zn Fe Pb H Cu Hg Ag Au." }
      ]
    },
    {
      "id": "carbon",
      "title": "6. Carbon compounds, soaps and fuels",
      "source": "NCERT Cl. 10 Ch. 4, pp. 58–78",
      "blocks": [
        { "t": "list", "items": [
          "Carbon forms covalent bonds by sharing electrons; covalent compounds are generally poor conductors (pp. 58–61).",
          "Allotropes: diamond, graphite and fullerenes – C-60 is shaped like a football and named after the architect Buckminster Fuller (p. 61).",
          "Catenation – carbon's ability to bond with other carbon atoms in chains and rings – explains the huge number of carbon compounds (p. 62).",
          "Soaps are sodium or potassium salts of long-chain carboxylic acids, made by saponification (p. 73). Soap molecules form micelles around oil droplets (p. 75).",
          "Soap forms a curdy scum (precipitate) with hard water; detergents still lather (p. 76).",
          "Ethanol from fermented sugarcane molasses can be used as a fuel (p. 73)."
        ] },
        { "t": "tree", "title": "Allotropes of carbon", "root": { "text": "Carbon", "children": [{ "text": "Diamond", "note": "hardest natural substance" }, { "text": "Graphite", "note": "soft; conducts electricity" }, { "text": "Fullerene", "note": "C-60, football-shaped" }] }, "caption": "NCERT Class 10 Science, Ch. 4, p. 61." },
        { "t": "flow", "title": "How soap cleans", "nodes": [
          { "id": "n0", "text": "Soap molecule: ionic head likes water, carbon tail likes oil", "kind": "start" },
          { "id": "n1", "text": "Tails stick into the oily dirt" },
          { "id": "n2", "text": "Molecules form a micelle around the oil" },
          { "id": "n3", "text": "Water rinses the micelles away", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "NCERT Class 10 Science, Ch. 4, p. 75." },
        { "t": "table", "head": ["Applied chemistry (added)", "Fact BPSC asked"], "rows": [
          ["Octane rating", "Tetraethyl lead was the classic anti-knock additive (now banned for road fuel because of lead poisoning) – 71st key"],
          ["Biodegradable polymer PHBV", "Poly(3-hydroxybutyrate-co-3-hydroxyvalerate) – 71st key"],
          ["Kevlar", "Aramid fibre in light bullet-proof jackets and helmets"],
          ["HMX", "'High Melting Explosive' (octogen) – 69th key"],
          ["Glow-in-the-dark pigment", "Europium-doped strontium aluminate – 71st key"],
          ["Anti-cancer drugs", "Platinum compounds (cisplatin, carboplatin) bind to cancer-cell DNA – 71st key"],
          ["Contraceptive pill", "Levonorgestrel, a synthetic progestogen – 71st key"],
          ["Classifying drugs", "By molecular targets (most useful for medicinal chemists) – 69th key"]
        ], "caption": "Chemistry in everyday life – beyond the NCERT chapters" },
        { "t": "callout", "kind": "warn", "title": "Data note", "text": "In the 71st key data the remark shown under q132 (night-glowing pigment) actually explains q134 (platinum cancer drugs). The keyed answers themselves are correct: q132 – europium-doped strontium aluminate; q134 – platinum." },
        { "t": "hinglish", "text": "Sabun + kathor paani = jhaag nahi, scum. Kevlar = bulletproof. TEL = octane badhata (ab banned)." }
      ]
    },
    {
      "id": "electrochem",
      "title": "7. Electrochemistry in brief (added)",
      "source": "Added – beyond Class 10",
      "blocks": [
        { "t": "list", "items": [
          "A more negative standard electrode potential means a stronger reducing agent. With A = +0.5 V, B = −3 V, C = −1.2 V, reducing power is B > C > A.",
          "Conductivity (specific conductance) of an electrolyte decreases on dilution because there are fewer ions per unit volume; molar conductivity of a strong electrolyte increases slightly on dilution.",
          "An electrophile is electron-seeking (H⁺, BF₃); Na⁺ has a stable noble-gas configuration and does not act as an electrophile in organic reactions."
        ] },
        { "t": "hinglish", "text": "Jitna negative electrode potential, utna strong reducing agent." }
      ]
    },
    {
      "id": "traps",
      "title": "8. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'Rutherford gave the first atomic model' → Thomson's plum-pudding model came first.",
          "'Isotopes differ in protons' → They differ in neutrons; the atomic number stays the same.",
          "'Add water to acid' → Always add acid to water.",
          "'Copper displaces iron' → Iron displaces copper; copper is lower in the series.",
          "'Galvanising coats iron with tin' → With zinc.",
          "'Bromine is a liquid metal' → Bromine is a liquid non-metal; mercury is the liquid metal.",
          "'Plaster of Paris is made by heating limestone' → By heating gypsum at 373 K.",
          "'Detergents fail in hard water' → Soap forms scum; detergents still lather."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks atomic models and laws, separation methods, reaction types, natural acids, common salts, the reactivity series, alloys and applied chemistry such as anti-knock additives." },
        { "t": "hinglish", "text": "Thomson → Rutherford → Bohr → Chadwick. Acid paani mein dalo. K Na Ca Mg Al Zn Fe Pb H Cu Hg Ag Au. Galvanising = zinc." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Atomic models in order; Lavoisier, Proust, Dalton laws; isotopes of hydrogen",
      "Exothermic vs endothermic examples; acid always added to water",
      "Natural acids table; pH and tooth decay; stomach HCl",
      "Reactivity series and displacement; aqua regia; galvanisation; carats",
      "Formulae and uses of baking soda, washing soda, bleaching powder, Plaster of Paris",
      "Applied chemistry: Kevlar, PHBV, TEL, HMX, cisplatin, phosphors",
      "Reactivity series: K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Hg > Ag > Au (NCERT Class 10 p. 45).",
      "Tooth decay begins when pH in the mouth falls below 5.5 (NCERT Class 10 p. 27)."
    ],
    "mains": [
      "What is corrosion? Discuss its economic cost and methods of prevention.",
      "Explain the role of chemistry in everyday life with reference to food, medicine and cleaning agents.",
      "Why are biodegradable polymers important? Give examples."
    ],
    "pyqIds": ["71stcceprelims-q132", "71stcceprelims-q134", "71stcceprelims-q135", "71stcceprelims-q136", "71stcceprelims-q137", "71stcceprelims-q138", "69thcceprelims-q12", "69thcceprelims-q28", "69thcceprelims-q29", "70thcceprelims-q10", "70thcceprelims-q29", "70thcceprelims-q34", "70thcceprelims-q73", "70thcceprelims-q50", "70thcceprelimsreexam-q2", "70thcceprelimsreexam-q61", "70thcceprelimsreexam-q86", "70thcceprelimsreexam-q98", "70thcceprelimsreexam-q106", "70thcceprelimsreexam-q145"],
    "note": "School-level questions (atomic models, displacement, natural acids) come straight from NCERT. The 71st paper's applied questions (q132–q138) need the 'added' table above. 70th-exam answers are not shown – there is no official key in the library."
  },
  "summary": {
    "points": [
      "Lavoisier (mass), Proust (proportions), Dalton (atoms, 1808); Thomson → Rutherford → Bohr → Chadwick.",
      "Colloids scatter light (Tyndall); camphor sublimes; distillation separates liquids by boiling point.",
      "Dissolving acid in water is exothermic; respiration is exothermic; photolysis of AgBr is endothermic.",
      "pH < 5.5 decays teeth; stomach makes HCl; vinegar is acetic acid.",
      "K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Hg > Ag > Au; galvanising = zinc coat.",
      "Soaps fail in hard water; catenation makes carbon unique.",
      "A more reactive metal displaces a less reactive one from its salt solution."
    ],
    "dates": [["1789", "Lavoisier – conservation of mass"], ["1808", "Dalton's atomic theory"], ["1911", "Gold-foil experiment"], ["1913", "Bohr model"], ["1932", "Chadwick discovers the neutron"], ["1937", "Technetium – first artificial element (added)"]],
    "terms": [["Isotopes", "Same atomic number, different mass number"], ["Colloid", "Mixture whose particles stay dispersed and scatter light"], ["Amalgam", "Alloy containing mercury"], ["Rancidity", "Oxidation of fats and oils"], ["Catenation", "Self-linking of carbon atoms"], ["Saponification", "Making soap from esters/fats with alkali"], ["Micelle", "Cluster of soap molecules around an oil droplet"], ["Catenation", "Carbon's ability to bond with other carbon atoms in chains and rings"]],
    "memory": ["Acids at home: Vinegar-Acetic, Imli-Tartaric, Dahi-Lactic, Tamatar-Oxalic, Cheenti-Methanoic.", "Add acid to water; zinc galvanises"]
  },
  "practice": [
    { "id": "scichem-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which metal will NOT displace copper from copper sulphate solution?", "options": ["Zinc", "Iron", "Silver", "Lead"], "answer": 2, "explain": "Silver is below copper in the reactivity series (NCERT p. 45)." },
    { "id": "scichem-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "Plaster of Paris is obtained by heating:", "options": ["Limestone", "Gypsum", "Bauxite", "Washing soda"], "answer": 1, "explain": "Gypsum at 373 K gives CaSO₄·½H₂O (NCERT p. 32)." },
    { "id": "scichem-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which are colloids? (Select all that apply)", "options": ["Milk", "Salt solution", "Blood", "Ice cream"], "answer": [0, 2, 3], "explain": "NCERT Cl. 9, p. 86; salt solution is a true solution." },
    { "id": "scichem-p4", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Galvanisation coats iron with tin.", "answer": false, "explain": "It is a zinc coating (NCERT p. 54); tin-plating is different." },
    { "id": "scichem-p5", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): Concentrated acid should be added to water, not water to acid.\nReason (R): Dissolving an acid in water is highly exothermic.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "The heat may splash the mixture and cause burns (NCERT p. 24)." },
    { "id": "scichem-p6", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. Thomson  B. Rutherford  C. Bohr  D. Chadwick\n1. Neutron  2. Fixed orbits  3. Nucleus  4. Plum pudding", "options": ["A-4, B-3, C-2, D-1", "A-3, B-4, C-2, D-1", "A-4, B-2, C-3, D-1", "A-1, B-3, C-2, D-4"], "answer": 0, "explain": "NCERT Cl. 9 Ch. 8." },
    { "id": "scichem-p7", "type": "mcq", "label": "Practice (AI-generated)", "q": "Soap does not lather well in hard water because hard water contains:", "options": ["Sodium and potassium salts", "Calcium and magnesium salts", "Dissolved oxygen", "Chlorine"], "answer": 1, "explain": "Ca and Mg salts form an insoluble scum (NCERT p. 76)." },
    { "id": "scichem-p8", "type": "short", "label": "Practice (AI-generated)", "q": "Why are chips packets flushed with nitrogen? (2 lines)", "modelAnswer": "Nitrogen is unreactive and keeps out oxygen, preventing oxidation of the fats and oils (rancidity) that spoils taste and smell (NCERT Cl. 10 Ch. 1)." },
    { "id": "scichem-p9", "type": "mains", "label": "Practice (AI-generated)", "q": "Discuss corrosion of metals, its impact on infrastructure, and methods of prevention. (250 words)", "points": ["Definition and examples – rust, tarnish, verdigris", "Cost – bridges, railways, ships, pipelines", "Prevention – painting, oiling, galvanising, chrome plating, anodising, alloying", "Stainless steel and sacrificial protection (added)", "Way forward – standards, maintenance"] },
    { "id": "scichem-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "Who discovered the atomic nucleus?", "options": ["Rutherford", "Thomson", "Dalton", "Chadwick"], "answer": 0, "explain": "NCERT Class 9 Ch. 8." },
    { "id": "scichem-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which acid is found in tamarind?", "options": ["Tartaric acid", "Oxalic acid", "Citric acid", "Lactic acid"], "answer": 0, "explain": "NCERT Class 10 Table 2.3, p. 28." },
    { "id": "scichem-p12", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Milk is a colloid.", "answer": true, "explain": "NCERT Class 9 Ch. 5, p. 86." }
  ],
  "flashcards": [
    { "q": "Father of Modern Chemistry?", "a": "Antoine Lavoisier" },
    { "q": "Year of Dalton's atomic theory?", "a": "1808" },
    { "q": "Who discovered the neutron?", "a": "James Chadwick, 1932" },
    { "q": "Acid in vinegar?", "a": "Acetic acid" },
    { "q": "Acid in tamarind?", "a": "Tartaric acid" },
    { "q": "Acid secreted in the stomach?", "a": "Hydrochloric acid" },
    { "q": "Aqua regia ratio?", "a": "3 HCl : 1 HNO₃" },
    { "q": "Galvanising coats iron with?", "a": "Zinc" },
    { "q": "Formula of baking soda?", "a": "NaHCO₃" },
    { "q": "Liquid elements at room temperature?", "a": "Mercury and bromine" },
    { "q": "First artificial element?", "a": "Technetium (Tc)" },
    { "q": "Fibre in bullet-proof jackets?", "a": "Kevlar" },
    { "q": "Nucleus discovered by?", "a": "Rutherford" },
    { "q": "Chlor-alkali products?", "a": "NaOH, Cl₂, H₂" },
    { "q": "Acid in tomato?", "a": "Oxalic acid" },
    { "q": "Allotropes of carbon?", "a": "Diamond, graphite, fullerene" }
  ]
});
