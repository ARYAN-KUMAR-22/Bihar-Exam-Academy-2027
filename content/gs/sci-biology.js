/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/sci-biology.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "sci-biology",
  "subjectId": "science",
  "unitId": "sci-u1",
  "title": "Biology and human body",
  "status": "complete",
  "estMinutes": 95,
  "sources": [
    { "label": "NCERT Class 9 – Exploration, Ch. 2 \"Cell: The Building Block of Life\" (pp. 8–27)", "path": "02_NCERT_Books/English/Science/Class 09 - Exploration/Chapter 02.pdf" },
    { "label": "NCERT Class 9 – Exploration, Ch. 3 \"Tissues in Action\" (pp. 28–47)", "path": "02_NCERT_Books/English/Science/Class 09 - Exploration/Chapter 03.pdf" },
    { "label": "NCERT Class 9 – Exploration, Ch. 11 \"Reproduction: How Life Continues\" (pp. 208–227)", "path": "02_NCERT_Books/English/Science/Class 09 - Exploration/Chapter 11.pdf" },
    { "label": "NCERT Class 9 – Exploration, Ch. 12 (diversity and classification) (pp. 228–251)", "path": "02_NCERT_Books/English/Science/Class 09 - Exploration/Chapter 12.pdf" },
    { "label": "NCERT Class 10 – Science, Ch. 5 \"Life Processes\" (pp. 79–99)", "path": "02_NCERT_Books/English/Science/Class 10 - Science/Chapter 05.pdf" },
    { "label": "NCERT Class 10 – Science, Ch. 6 \"Control and Coordination\" (pp. 100–112)", "path": "02_NCERT_Books/English/Science/Class 10 - Science/Chapter 06.pdf" },
    { "label": "NCERT Class 10 – Science, Ch. 7 \"How do Organisms Reproduce?\" (pp. 113–127)", "path": "02_NCERT_Books/English/Science/Class 10 - Science/Chapter 07.pdf" },
    { "label": "NCERT Class 10 – Science, Ch. 8 \"Heredity\" (pp. 128–133)", "path": "02_NCERT_Books/English/Science/Class 10 - Science/Chapter 08.pdf" },
    { "label": "NCERT Class 7 – Curiosity, Ch. 9–10 \"Life Processes in Animals / Plants\"", "path": "02_NCERT_Books/English/Science/Class 07 - Curiosity/Chapter 09.pdf" },
    { "label": "BPSC 71st CCE Prelims (keys with remarks)", "path": "01_Previous_Year_Papers/Prelims/71st CCE 2025 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "The cell, membranes, organelles, tissues, blood components, classification and binomial naming follow the new NCERT Class 9 Exploration Ch. 2, 3, 11 and 12; nutrition, respiration, transport, excretion, hormones, reproduction and heredity follow NCERT Class 10 Ch. 5–8. Pages are printed book pages. The genetic code, blood-group antigens, liver storage, mycorrhiza, the DNA double helix and the history of plant classification are not in these books and are marked 'added'. PYQ answers come only from official BPSC keys; 70th-exam answers are not shown. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NCERT Class 9 Exploration Chs. 2, 3, 12 and Class 10 Science Chs. 5–8.",
  "intro": {
    "about": "The cell and its organelles, plant and animal tissues, classification, and the human body's systems – digestion, breathing, blood, excretion, hormones and nerves – ending with reproduction, DNA and heredity.",
    "why": "Biology is the largest science block: 6–8 questions a year, mostly one-line facts (the unit of life, the fluid part of blood, the acid in the stomach, the glands that make hormones). The 71st paper also asked about codons and plant classification.",
    "outcomes": [
      "Name the organelles and their jobs, and describe the membrane's structure",
      "Classify life into five kingdoms and explain binomial names",
      "Trace digestion, respiration, circulation and excretion in humans",
      "Match endocrine glands to their hormones and deficiency effects",
      "Explain DNA, Mendel's rules and sex determination"
    ]
  },
  "topics": [
    {
      "id": "cell",
      "title": "1. The cell – unit of life",
      "source": "NCERT Cl. 9 Ch. 2, pp. 8–27",
      "blocks": [
        { "t": "p", "text": "The cell is the structural and functional unit of life (p. 8). Robert Hooke first saw cells in 1665 in a thin slice of cork through his own microscope (p. 9). Bacteria are prokaryotic – no well-defined nucleus and no membrane-bound organelles; plant and animal cells are eukaryotic (pp. 14–15)." },
        { "t": "tree", "title": "Two kinds of cell", "root": { "text": "Cells", "children": [{ "text": "Prokaryotic", "note": "no true nucleus, no membrane-bound organelles; bacteria" }, { "text": "Eukaryotic", "note": "true nucleus and organelles", "children": [{ "text": "Plant cell", "note": "cell wall, large vacuole, chloroplasts" }, { "text": "Animal cell", "note": "no cell wall; small vacuoles" }] }] }, "caption": "NCERT Class 9 Exploration, Ch. 2, pp. 14–15." },
        { "t": "table", "head": ["Part", "Job (NCERT)"], "rows": [
          ["Plasma membrane", "Selectively permeable boundary; 7–10 nm thick, made of lipids and proteins; a lipid bilayer with embedded proteins – the fluid-mosaic model (pp. 11–12)"],
          ["Nucleus", "Contains chromosomes (DNA); controls the cell"],
          ["Mitochondria", "'Powerhouses of the cell'; double membrane; supply energy (p. 18)"],
          ["Chloroplast", "Plastid with chlorophyll; double membrane; inner fluid is the stroma with disc-shaped chlorophyll membranes (p. 18)"],
          ["Golgi apparatus", "Cell's 'post office' – modifies, sorts and packages proteins and lipids (p. 17)"],
          ["Lysosomes", "Enzyme-filled sacs – the clean-up system (p. 17)"],
          ["Ribosomes", "Sites of protein synthesis"],
          ["Cell wall, large vacuole", "Found in plant cells"]
        ], "caption": "Organelles" },
        { "t": "callout", "kind": "exam", "title": "PYQs", "text": "71st: biological membranes are lipids and proteins in combinations specific to species, cell type and organelle (official key A). 70th: the structural and functional unit of life is the cell. 70th re-exam: the dark (light-independent) reaction of photosynthesis happens in the stroma of the chloroplast." },
        { "t": "hinglish", "text": "Cell = jeevan ki ikai. Mitochondria = power house, lysosome = safai karmachari, Golgi = daakghar. Jhilli = lipid + protein." }
      ]
    },
    {
      "id": "classification",
      "title": "2. Tissues and classification",
      "source": "NCERT Cl. 9 Ch. 3 & 12",
      "blocks": [
        { "t": "list", "items": [
          "Xylem carries water and minerals upward; phloem carries food (Cl. 9 Ch. 3, p. 29). Transpiration through stomata creates the pull that moves water up the xylem (p. 32).",
          "A neuron has a cell body, dendrites (receive signals) and an axon (carries messages away) (p. 38).",
          "Binomial nomenclature – a two-part Latin name such as Panthera tigris – was introduced by Carolus Linnaeus in the 18th century (Ch. 12, p. 245)."
        ] },
        { "t": "timeline", "items": [
          ["4th c. BCE", "Aristotle groups animals by habitat (land, water, air) (p. 233)"],
          ["1758", "Linnaeus – two kingdoms, Plantae and Animalia"],
          ["1866", "Ernst Haeckel – three kingdoms, adds Protista"],
          ["1938", "Herbert Copeland – four kingdoms, adds Monera"],
          ["1969", "R. H. Whittaker – five kingdoms: Monera, Protista, Fungi, Plantae, Animalia"]
        ] },
        { "t": "table", "head": ["Plant group", "Feature (NCERT Ch. 12)"], "rows": [
          ["Thallophyta (algae)", "No differentiated body"],
          ["Bryophyta (mosses)", "'Amphibians of the plant kingdom'; no vascular tissue; need water for reproduction (p. 239)"],
          ["Pteridophyta (ferns)", "Have xylem and phloem; no seeds (p. 238)"],
          ["Gymnosperms (pine, cycas)", "Naked seeds; suited to cold, dry regions"],
          ["Angiosperms", "Seeds enclosed in fruits; flowering plants"]
        ], "caption": "Kingdom Plantae – five groups" },
        { "t": "tree", "title": "Kingdom Plantae", "root": { "text": "Plants", "children": [{ "text": "No vascular tissue", "children": [{ "text": "Thallophyta", "note": "algae" }, { "text": "Bryophyta", "note": "mosses; amphibians of plants" }] }, { "text": "Vascular tissue", "children": [{ "text": "No seeds", "children": [{ "text": "Pteridophyta", "note": "ferns" }] }, { "text": "Seeds", "children": [{ "text": "Gymnosperms", "note": "naked seeds" }, { "text": "Angiosperms", "note": "seeds in fruits" }] }] }] }, "caption": "From the table above (NCERT Class 9 Ch. 12)." },
        { "t": "callout", "kind": "source", "title": "Added – who first used vascular tissue?", "text": "A. P. de Candolle (1813) was the first to use vascular tissue to separate vascular plants from non-vascular ones (official 71st key). Bentham and Hooker (natural system) and Engler and Prantl (phylogenetic system) came later." },
        { "t": "callout", "kind": "bihar", "title": "India in classification", "text": "NCERT notes that the Rigveda and Varahamihira's Brihat Samhita classified animals by habitat, behaviour and ecological role (p. 233)." },
        { "t": "hinglish", "text": "Xylem = paani upar, phloem = khana. Whittaker (1969) ke paanch jagat: Monera, Protista, Fungi, Plantae, Animalia." }
      ]
    },
    {
      "id": "nutrition",
      "title": "3. Nutrition and digestion",
      "source": "NCERT Cl. 10 Ch. 5; Cl. 7 Ch. 9",
      "blocks": [
        { "t": "list", "items": [
          "Photosynthesis: chlorophyll absorbs light; light energy becomes chemical energy and water splits; carbon dioxide is reduced to carbohydrates. Extra carbohydrate is stored as starch (Cl. 10, pp. 81–82).",
          "Guard cells open and close the stomata, through which gases are exchanged and water is lost (p. 83).",
          "Saliva contains salivary amylase, which breaks starch into sugar (p. 85).",
          "Gastric glands release hydrochloric acid, the protein-digesting enzyme pepsin, and mucus; the acid makes the medium acidic for pepsin, and mucus protects the stomach lining (p. 85).",
          "The liver secretes bile, which makes food alkaline and breaks fats into small globules (emulsification) (p. 86; Cl. 7 Ch. 9).",
          "Digestion is completed in the small intestine; its finger-like villi increase the surface area for absorption (p. 86)."
        ] },
        { "t": "flow", "title": "The path of food", "nodes": [
          { "id": "n0", "text": "Mouth: salivary amylase turns starch to sugar", "kind": "start" },
          { "id": "n1", "text": "Stomach: HCl, pepsin (proteins), mucus" },
          { "id": "n2", "text": "Small intestine: bile emulsifies fat; digestion completed" },
          { "id": "n3", "text": "Villi absorb digested food" },
          { "id": "n4", "text": "Large intestine absorbs water", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 10 Science, Ch. 5, pp. 85–86." },
        { "t": "flow", "title": "Photosynthesis in three steps", "nodes": [
          { "id": "n0", "text": "Chlorophyll absorbs light", "kind": "start" },
          { "id": "n1", "text": "Light energy becomes chemical energy; water splits" },
          { "id": "n2", "text": "CO₂ is reduced to carbohydrate; extra stored as starch", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"]
        ], "caption": "NCERT Class 10 Science, Ch. 5, pp. 81–82." },
        { "t": "callout", "kind": "source", "title": "Added – the liver as a store", "text": "The liver stores glycogen and the fat-soluble vitamins A, D, E and K, plus vitamin B12 and iron. It is the largest gland in the body." },
        { "t": "hinglish", "text": "Pet mein HCl + pepsin; jigar (liver) ka pitt (bile) charbi ko todta hai; chhoti aant ke villi soakhte hain." }
      ]
    },
    {
      "id": "transport",
      "title": "4. Respiration, blood and excretion",
      "source": "NCERT Cl. 10 Ch. 5; Cl. 9 Ch. 3",
      "blocks": [
        { "t": "list", "items": [
          "The human respiratory pigment haemoglobin is in red blood corpuscles and has a high affinity for oxygen; carbon dioxide travels mostly dissolved in blood (Cl. 10, p. 90).",
          "Blood is about 55% plasma (the fluid part) and 45% formed elements – RBCs, WBCs and platelets (Cl. 9 Ch. 3, p. 36).",
          "RBCs are red because of iron-rich haemoglobin and live about 4 months; platelets help clotting; WBCs collect at infections, causing pus and inflammation (p. 36).",
          "Each kidney has many filtering units called nephrons; glucose, amino acids, salts and much water are reabsorbed (Cl. 10, p. 97)."
        ] },
        { "t": "bars", "title": "What blood is made of", "unit": "per cent", "items": [
          { "label": "Blood", "parts": [["Plasma", 55], ["Formed elements (RBC, WBC, platelets)", 45]], "note": "55 : 45" }
        ], "caption": "NCERT Class 9 Exploration, Ch. 3, p. 36." },
        { "t": "table", "head": ["Blood group (added)", "Antigen on RBC", "Antibody in plasma"], "rows": [
          ["A", "A", "anti-B"],
          ["B", "B", "anti-A"],
          ["AB (universal recipient)", "A and B", "none"],
          ["O (universal donor)", "none", "anti-A and anti-B"]
        ], "caption": "Blood group is decided by antigens on the RBC surface (Landsteiner, 1901) – not by the shape of RBCs or the amount of haemoglobin" },
        { "t": "hinglish", "text": "Khoon ka tarl bhaag = plasma (55%). Blood group RBC ki satah ke antigen se tay hota hai." }
      ]
    },
    {
      "id": "control",
      "title": "5. Control and coordination – nerves and hormones",
      "source": "NCERT Cl. 10 Ch. 6, pp. 100–112",
      "blocks": [
        { "t": "list", "items": [
          "A reflex action is a quick, automatic response such as pulling the hand back from a flame (p. 102).",
          "The cerebellum (hind-brain) gives precision to voluntary actions and keeps posture and balance (p. 104).",
          "Hormones are secreted by endocrine (ductless) glands straight into the blood (pp. 109–111); exocrine glands use ducts.",
          "Plant hormones: auxin (made at the shoot tip; bending towards light), gibberellins (stem growth) (p. 108)."
        ] },
        { "t": "flow", "title": "A reflex arc", "nodes": [
          { "id": "n0", "text": "Receptor senses heat (hand near a flame)", "kind": "start" },
          { "id": "n1", "text": "Sensory neuron carries the signal" },
          { "id": "n2", "text": "Spinal cord relays it at once" },
          { "id": "n3", "text": "Motor neuron carries the command" },
          { "id": "n4", "text": "Muscle pulls the hand away", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 10 Science, Ch. 6, pp. 101–102." },
        { "t": "tree", "title": "Parts of the brain", "root": { "text": "Human brain", "children": [{ "text": "Fore-brain", "note": "thinking; senses; voluntary action" }, { "text": "Mid-brain", "note": "involuntary actions" }, { "text": "Hind-brain", "children": [{ "text": "Cerebellum", "note": "balance, posture, precision" }, { "text": "Medulla", "note": "breathing, heartbeat" }, { "text": "Pons" }] }] }, "caption": "NCERT Class 10 Science, Ch. 6, pp. 103–104." },
        { "t": "table", "head": ["Gland", "Hormone", "Role / disorder (NCERT pp. 109–111)"], "rows": [
          ["Thyroid", "Thyroxin", "Regulates metabolism; needs iodine – deficiency causes goitre (hence iodised salt)"],
          ["Pancreas", "Insulin", "Lowers blood sugar; shortage causes diabetes"],
          ["Adrenal", "Adrenaline", "Emergency response – faster heartbeat, more blood to muscles"],
          ["Pituitary", "Growth hormone", "Deficiency in childhood causes dwarfism; hypothalamus controls its release"],
          ["Testes / ovaries", "Testosterone / oestrogen", "Changes at puberty"]
        ], "caption": "Human endocrine glands" },
        { "t": "hinglish", "text": "Hormone = ductless (endocrine) granthi. Thyroxin ke liye iodine, warna ghenga (goitre). Insulin kam = madhumeh." }
      ]
    },
    {
      "id": "heredity",
      "title": "6. Reproduction, DNA and heredity",
      "source": "NCERT Cl. 10 Ch. 7–8; Cl. 9 Ch. 11",
      "blocks": [
        { "t": "list", "items": [
          "Chromosomes in the nucleus carry inheritance information as DNA (deoxyribonucleic acid), the source of information for making proteins; reproduction begins with copying DNA (Cl. 10 Ch. 7, p. 113).",
          "Self-pollination happens within a flower; cross-pollination between flowers via wind, water or animals (p. 121).",
          "Variation is greatest with sexual reproduction (Ch. 8, p. 128). Mendel used contrasting characters of garden peas – round/wrinkled seeds, tall/short plants, white/violet flowers (p. 130).",
          "In humans, the mother always gives an X chromosome; the father gives X or Y, so the father's chromosome decides the child's sex (Ch. 8).",
          "Genetic engineering inserts desired genes into DNA to develop high-yielding and disease-resistant varieties (Cl. 9 Ch. 11, p. 217)."
        ] },
        { "t": "tree", "title": "How sex is decided in humans", "root": { "text": "Parents", "children": [{ "text": "Mother gives X" }, { "text": "Father gives X or Y", "children": [{ "text": "X + X", "note": "girl" }, { "text": "X + Y", "note": "boy" }] }] }, "caption": "NCERT Class 10 Science, Ch. 8." },
        { "t": "flow", "title": "From DNA to protein", "nodes": [
          { "id": "n0", "text": "DNA in the nucleus holds the code", "kind": "start" },
          { "id": "n1", "text": "mRNA copies the code" },
          { "id": "n2", "text": "Ribosome reads it from the start codon AUG" },
          { "id": "n3", "text": "Amino acids join into a protein" },
          { "id": "n4", "text": "A stop codon (UAA, UAG, UGA) ends it", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "From the molecular biology table below (added)." },
        { "t": "table", "head": ["Molecular biology (added)", "Fact"], "rows": [
          ["DNA double helix", "James Watson and Francis Crick, 1953 (with X-ray data from Rosalind Franklin and Maurice Wilkins) – 69th key"],
          ["mRNA", "Messenger RNA carries the code from DNA to ribosomes"],
          ["Start codon", "AUG (methionine)"],
          ["Stop (nonsense) codons", "UAA, UAG, UGA – they code for no amino acid – 71st key"]
        ], "caption": "Beyond NCERT Class 10" },
        { "t": "hinglish", "text": "DNA → mRNA → protein. Stop codon UAA, UAG, UGA. Bachche ka ling pita ke X ya Y se tay hota hai." }
      ]
    },
    {
      "id": "applied",
      "title": "7. Applied biology – fibres, symbiosis and new finds",
      "source": "Added; BPSC keys",
      "blocks": [
        { "t": "table", "head": ["Fibre", "Source"], "rows": [
          ["Linen", "Flax plant"],
          ["Coir", "Coconut husk"],
          ["Mohair", "Angora goat"],
          ["Down", "Soft feathers of ducks and geese"]
        ], "caption": "69th key (option C: 2-1-4-3)" },
        { "t": "list", "items": [
          "Mycorrhiza is a fungus–root partnership: the plant gains better mineral and water absorption and protection from root diseases (71st key D).",
          "Fossils of Tillyardembiids, earwig-like insects reported as the world's first known plant pollinators, were found in Russia (69th key).",
          "Herpes simplex virus lives and multiplies inside human cells – endoparasitism (71st key; see the health chapter)."
        ] },
        { "t": "hinglish", "text": "Linen = alsi (flax), coir = nariyal, mohair = angora bakri, down = batakh ke pankh." }
      ]
    },
    {
      "id": "traps",
      "title": "8. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'Lysosomes are the post office of the cell' → Golgi is the post office; lysosomes are the clean-up system.",
          "'Bryophytes have xylem and phloem' → Pteridophytes are the first with vascular tissue.",
          "'Pepsin digests starch' → Pepsin digests protein; salivary amylase digests starch.",
          "'Bile is an enzyme' → Bile has no enzyme; it emulsifies fat.",
          "'The mother decides the child's sex' → The father's X or Y decides it.",
          "'AUG is a stop codon' → AUG is the start codon; UAA, UAG, UGA are stop codons.",
          "'O is the universal recipient' → O is the universal donor; AB is the universal recipient.",
          "'The cerebrum controls balance' → The cerebellum does."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks organelles, five-kingdom history, digestion enzymes, hormones and disorders, blood groups, sex determination and codons." },
        { "t": "hinglish", "text": "Golgi = post office, mitochondria = powerhouse. Pepsin protein, amylase starch. Pita ka X ya Y ling tay karta hai. AUG shuru, UAA/UAG/UGA band." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Cell = unit of life; Hooke 1665; organelle functions; fluid-mosaic membrane",
      "Five kingdoms (Whittaker 1969); binomial (Linnaeus); bryophytes lack vascular tissue",
      "Stomach HCl and pepsin; bile emulsifies fats; villi absorb",
      "Plasma 55%; haemoglobin; blood groups by antigens",
      "Endocrine glands and hormones; goitre, diabetes, dwarfism",
      "DNA, Watson–Crick 1953, stop codons, Mendel's peas",
      "Whittaker's five kingdoms (1969): Monera, Protista, Fungi, Plantae, Animalia (NCERT Class 9 Ch. 12).",
      "Blood is about 55% plasma and 45% formed elements (NCERT Class 9 Ch. 3, p. 36)."
    ],
    "mains": [
      "Describe the role of the endocrine system in maintaining homeostasis, with examples of deficiency disorders.",
      "Explain how the human digestive system breaks down and absorbs food.",
      "What is genetic engineering? Discuss its applications in Indian agriculture."
    ],
    "pyqIds": ["71stcceprelims-q139", "71stcceprelims-q142", "71stcceprelims-q143", "71stcceprelims-q147", "71stcceprelims-q146", "71stcceprelims-q150", "69thcceprelims-q3", "69thcceprelims-q20", "69thcceprelims-q53", "70thcceprelims-q13", "70thcceprelims-q70", "70thcceprelims-q90", "70thcceprelimsreexam-q31", "70thcceprelimsreexam-q70", "70thcceprelimsreexam-q132"],
    "note": "Most biology PYQs are one-line NCERT facts. Two 71st questions (nonsense codons, de Candolle) go beyond Class 10 and are covered by the 'added' blocks. 70th-exam answers are not shown – there is no official key in the library."
  },
  "summary": {
    "points": [
      "The cell is the unit of life; membranes are lipid–protein bilayers.",
      "Five kingdoms; Linnaeus gave two-part names; xylem carries water, phloem food.",
      "Stomach acid is HCl; bile emulsifies fats; villi absorb food.",
      "Plasma is 55% of blood; blood groups depend on RBC antigens.",
      "Hormones come from endocrine glands – thyroxin, insulin, adrenaline, growth hormone.",
      "DNA carries heredity; UAA, UAG and UGA are stop codons.",
      "The father's chromosome, X or Y, decides a child's sex."
    ],
    "dates": [["1665", "Hooke observes cells"], ["1758", "Linnaeus's two kingdoms"], ["1813", "de Candolle uses vascular tissue (added)"], ["1901", "Landsteiner's blood groups (added)"], ["1953", "Watson–Crick DNA double helix (added)"], ["1969", "Whittaker's five kingdoms"]],
    "terms": [["Prokaryote", "Cell without a true nucleus"], ["Stroma", "Fluid inside the chloroplast; site of the dark reaction"], ["Villi", "Finger-like absorptive projections of the intestine"], ["Nephron", "Filtering unit of the kidney"], ["Endocrine gland", "Ductless gland releasing hormones into blood"], ["Codon", "Three-base code word in mRNA"], ["Villi", "Finger-like projections of the small intestine that absorb food"], ["Reflex arc", "Pathway of a reflex: receptor, sensory neuron, spinal cord, motor neuron, muscle"]],
    "memory": ["Hormone trio: Thyroxin needs Iodine, Insulin lowers sugar, Adrenaline for Alarm.", "55 plasma : 45 cells; AUG start"]
  },
  "practice": [
    { "id": "scibio-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which organelle is called the 'post office' of the cell?", "options": ["Lysosome", "Golgi apparatus", "Ribosome", "Mitochondrion"], "answer": 1, "explain": "It sorts and packages proteins and lipids (NCERT Cl. 9, p. 17)." },
    { "id": "scibio-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "Iodine deficiency leads to:", "options": ["Diabetes", "Goitre", "Dwarfism", "Scurvy"], "answer": 1, "explain": "Thyroxin needs iodine (NCERT Cl. 10, p. 110)." },
    { "id": "scibio-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which are released by the gastric glands? (Select all that apply)", "options": ["Hydrochloric acid", "Pepsin", "Mucus", "Bile"], "answer": [0, 1, 2], "explain": "Bile comes from the liver (NCERT p. 85)." },
    { "id": "scibio-p4", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Bryophytes have well-developed xylem and phloem.", "answer": false, "explain": "They lack vascular tissue (NCERT Cl. 9, p. 239)." },
    { "id": "scibio-p5", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): The father determines the sex of a human child.\nReason (R): The father can pass on either an X or a Y chromosome.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "The mother always gives X (NCERT Cl. 10 Ch. 8)." },
    { "id": "scibio-p6", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. Whittaker  B. Linnaeus  C. Hooke  D. Watson and Crick\n1. Cells in cork  2. Binomial names  3. Five kingdoms  4. DNA double helix", "options": ["A-3, B-2, C-1, D-4", "A-2, B-3, C-1, D-4", "A-3, B-1, C-2, D-4", "A-4, B-2, C-1, D-3"], "answer": 0, "explain": "NCERT Cl. 9 Ch. 2 and 12; DNA added." },
    { "id": "scibio-p7", "type": "mcq", "label": "Practice (AI-generated)", "q": "The finger-like projections that absorb digested food are:", "options": ["Alveoli", "Villi", "Nephrons", "Stomata"], "answer": 1, "explain": "NCERT Cl. 10, p. 86." },
    { "id": "scibio-p8", "type": "short", "label": "Practice (AI-generated)", "q": "Why are mitochondria called the powerhouses of the cell? (2 lines)", "modelAnswer": "They carry out cellular respiration and supply the energy (as ATP) needed for most cell activities; each has a double membrane with a folded inner membrane (NCERT Cl. 9, p. 18)." },
    { "id": "scibio-p9", "type": "mains", "label": "Practice (AI-generated)", "q": "Explain the human endocrine system and its importance, with examples of hormonal disorders. (250 words)", "points": ["Endocrine vs exocrine glands", "Thyroid–thyroxin–goitre; iodised salt programme", "Pancreas–insulin–diabetes (India's burden)", "Adrenal–adrenaline–fight or flight", "Pituitary–growth hormone; hypothalamus control", "Feedback regulation"] },
    { "id": "scibio-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which part of the brain keeps posture and balance?", "options": ["Cerebellum", "Cerebrum", "Medulla", "Hypothalamus"], "answer": 0, "explain": "NCERT Class 10 Ch. 6, p. 104." },
    { "id": "scibio-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "Who proposed the five-kingdom classification?", "options": ["R. H. Whittaker", "Carolus Linnaeus", "Ernst Haeckel", "Herbert Copeland"], "answer": 0, "explain": "1969 (NCERT Class 9 Ch. 12)." },
    { "id": "scibio-p12", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The first plant group with vascular tissue is Pteridophyta.", "answer": true, "explain": "Ferns have xylem and phloem but no seeds." }
  ],
  "flashcards": [
    { "q": "Structural and functional unit of life?", "a": "Cell" },
    { "q": "Who first observed cells, and when?", "a": "Robert Hooke, 1665" },
    { "q": "Membranes are made of?", "a": "Lipids and proteins" },
    { "q": "Site of the dark reaction?", "a": "Stroma of the chloroplast" },
    { "q": "Five-kingdom classification by?", "a": "R. H. Whittaker, 1969" },
    { "q": "Fluid part of blood?", "a": "Plasma (~55%)" },
    { "q": "Acid in the stomach?", "a": "Hydrochloric acid" },
    { "q": "Hormone needing iodine?", "a": "Thyroxin" },
    { "q": "Hormones come from which glands?", "a": "Endocrine (ductless) glands" },
    { "q": "Stop codons?", "a": "UAA, UAG, UGA" },
    { "q": "DNA double helix discovered by?", "a": "Watson and Crick, 1953" },
    { "q": "Xylem transports?", "a": "Water and minerals" },
    { "q": "Five kingdoms by?", "a": "Whittaker, 1969" },
    { "q": "Enzyme in saliva?", "a": "Salivary amylase" },
    { "q": "Universal donor?", "a": "Blood group O" },
    { "q": "Stop codons?", "a": "UAA, UAG, UGA" }
  ]
});
