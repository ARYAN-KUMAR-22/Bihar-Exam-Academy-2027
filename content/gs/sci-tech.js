/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/sci-tech.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "sci-tech",
  "subjectId": "science",
  "unitId": "sci-u2",
  "title": "Space, defence, IT and biotechnology",
  "status": "complete",
  "estMinutes": 75,
  "sources": [
    { "label": "NCERT Class 8 – Curiosity, Ch. 13 \"Our Home: Earth, a Unique Life Sustaining Planet\" (Mangalyaan, p. 216)", "path": "02_NCERT_Books/English/Science/Class 08 - Curiosity/Chapter 13.pdf" },
    { "label": "NCERT Class 8 – Curiosity, Ch. 11 \"Keeping Time with the Skies\" (eclipses, p. 177)", "path": "02_NCERT_Books/English/Science/Class 08 - Curiosity/Chapter 11.pdf" },
    { "label": "NCERT Class 9 – Exploration, Ch. 11 (genetic engineering, p. 217)", "path": "02_NCERT_Books/English/Science/Class 09 - Exploration/Chapter 11.pdf" },
    { "label": "NCERT Class 8 – Curiosity, Ch. 3 (vaccine production, rotavirus vaccine)", "path": "02_NCERT_Books/English/Science/Class 08 - Curiosity/Chapter 03.pdf" },
    { "label": "BPSC 69th and 71st CCE Prelims (keys with remarks)", "path": "01_Previous_Year_Papers/Prelims/71st CCE 2025 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "The school books touch this chapter only in passing – Mangalyaan (Class 8 Ch. 13), eclipses (Class 8 Ch. 11), genetic engineering (Class 9 Ch. 11) and India's vaccine industry (Class 8 Ch. 3) – and those points carry page numbers. Everything else (ISRO history and missions, launch vehicles, missiles, nuclear programme, 5G, AI, semiconductors, biotech regulation) is current-affairs knowledge marked 'added', checked up to late 2025; verify the newest figures before the exam. PYQ answers come only from official BPSC keys; 70th-exam answers are not shown. December 2026 expansion: diagrams follow the lesson's own tables; facts marked added are from official ISRO, DRDO and government releases.",
  "intro": {
    "about": "India's space programme from Aryabhata to Chandrayaan-3, Aditya-L1, Gaganyaan and SpaDeX; launch vehicles; missiles and nuclear milestones; 5G, AI and digital public infrastructure; and biotechnology – GM crops, genome editing and vaccines.",
    "why": "BPSC asks 3–5 technology questions every year, almost all tied to recent news: the GSLV-F15 launch, Aditya-L1's payloads, the ISRO chairman, 5G, the AI Action Summit and world space missions.",
    "outcomes": [
      "Sequence ISRO's milestones and match launch vehicles to orbits",
      "Recall the aims and firsts of Chandrayaan-3, Aditya-L1, Gaganyaan and SpaDeX",
      "Identify India's main missiles and nuclear milestones",
      "Explain 5G, AI and India's digital and semiconductor missions",
      "Describe GM crops, genome editing and India's biotech regulators"
    ]
  },
  "topics": [
    {
      "id": "isro",
      "title": "1. India's space journey",
      "source": "Added; NCERT Cl. 8 Ch. 13",
      "blocks": [
        { "t": "timeline", "items": [
          ["1962", "INCOSPAR under Vikram Sarabhai; Thumba rocket launch 1963"],
          ["1969", "ISRO founded (15 August)"],
          ["1975", "Aryabhata – India's first satellite, launched by the USSR"],
          ["1980", "SLV-3 puts Rohini in orbit – India's first own launch"],
          ["2008", "Chandrayaan-1 – helped detect water molecules on the Moon"],
          ["2013–14", "Mangalyaan (Mars Orbiter Mission) – launched 2013 (NCERT Cl. 8, p. 216); India first Asian nation to reach Mars orbit, on its first attempt"],
          ["2019", "Chandrayaan-2 – orbiter still working; Vikram lander crash-landed"],
          ["2023", "Chandrayaan-3 lands near the lunar south pole on 23 August – now National Space Day; Aditya-L1 launched 2 September"],
          ["2024", "Aditya-L1 enters a halo orbit around Lagrange point L1 (January)"],
          ["2025", "SpaDeX docking (January) – India the fourth country to dock in space; GSLV-F15 carries NVS-02 as the 100th launch from Sriharikota; Shubhanshu Shukla becomes the first Indian aboard the ISS (Axiom-4, June); NISAR (NASA–ISRO radar satellite) launched (July)"]
        ] },
        { "t": "table", "head": ["Mission", "Key facts"], "rows": [
          ["Chandrayaan-3", "Lander Vikram, rover Pragyan; India the fourth country to soft-land on the Moon and the first near its south pole; site named Shiv Shakti point; launched on LVM3"],
          ["Aditya-L1", "India's first solar observatory; 7 payloads; studies the corona, solar wind and flares from L1, about 1.5 million km from Earth"],
          ["Gaganyaan", "Human spaceflight programme; four astronaut-designates named in 2024 (Prasanth Nair, Ajit Krishnan, Angad Pratap, Shubhanshu Shukla); uncrewed test flights first"],
          ["NavIC / NVS", "India's regional navigation system; NVS series is the second generation (NVS-02 on GSLV-F15)"],
          ["Bharatiya Antariksh Station", "Planned Indian space station (first module targeted for 2028)"]
        ], "caption": "Recent missions" },
        { "t": "flow", "title": "Chandrayaan-3: from launch to landing", "nodes": [
          { "id": "n0", "text": "Launched on LVM3", "kind": "start" },
          { "id": "n1", "text": "Earth orbit raising, then lunar transfer" },
          { "id": "n2", "text": "Lunar orbit; lander separates" },
          { "id": "n3", "text": "23 August 2023: Vikram lands near the south pole" },
          { "id": "n4", "text": "Pragyan rover explores; site named Shiv Shakti point", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "From the mission table above (added)." },
        { "t": "callout", "kind": "exam", "title": "PYQs", "text": "71st: GSLV-F15 carried NVS-02 and was the 100th launch from Sriharikota – key: 'More than one of the above'. 70th re-exam asked Aditya-L1's payloads and the 'current' ISRO chairman – S. Somanath at the time of that exam; V. Narayanan took over in January 2025." },
        { "t": "hinglish", "text": "Chandrayaan-3: 23 August 2023, dakshini dhruv ke paas – ab Rashtriya Antariksh Diwas. Aditya-L1 mein 7 payload." }
      ]
    },
    {
      "id": "launch",
      "title": "2. Launch vehicles, orbits and world missions",
      "source": "Added; NCERT Cl. 8 Ch. 11",
      "blocks": [
        { "t": "table", "head": ["Vehicle", "Use"], "rows": [
          ["PSLV", "ISRO's workhorse; polar and sun-synchronous orbits (Chandrayaan-1, Mangalyaan, Aditya-L1)"],
          ["GSLV", "Geosynchronous transfer orbit with an indigenous cryogenic upper stage"],
          ["LVM3 (GSLV Mk III)", "Heavy lift; Chandrayaan-2 and 3, OneWeb, Gaganyaan"],
          ["SSLV", "Small satellites, launch on demand"]
        ], "caption": "Geostationary orbit is about 36,000 km up, over the equator, and moves with Earth's rotation – used for communication and weather satellites" },
        { "t": "tree", "title": "ISRO's launch vehicles", "root": { "text": "Launch vehicles", "children": [{ "text": "PSLV", "note": "workhorse; polar and sun-synchronous orbits" }, { "text": "GSLV", "note": "geosynchronous transfer; cryogenic upper stage" }, { "text": "LVM3", "note": "heavy lift; Chandrayaan-2 and 3, Gaganyaan" }, { "text": "SSLV", "note": "small satellites on demand" }] }, "caption": "From the table below (added)." },
        { "t": "table", "head": ["World mission", "Target (69th key A: 2-1-4-3)"], "rows": [
          ["Cassini–Huygens", "Saturn and its rings"],
          ["Juno", "Jupiter"],
          ["Artemis", "Human spaceflight – Moon to Mars"],
          ["VERITAS", "Venus"]
        ], "caption": "NASA and partner missions" },
        { "t": "callout", "kind": "fact", "title": "Eclipses (NCERT)", "text": "A lunar eclipse is Earth's shadow on the Moon and can occur only on a full-Moon day; a solar eclipse only on a new-Moon day. They do not happen every month because the Moon's orbit is slightly tilted (Cl. 8 Ch. 11, p. 177)." },
        { "t": "hinglish", "text": "PSLV = polar, GSLV = geo (cryogenic), LVM3 = bhaari. Juno = Brihaspati, Cassini = Shani, VERITAS = Shukra." }
      ]
    },
    {
      "id": "defence",
      "title": "3. Defence and nuclear technology",
      "source": "Added",
      "blocks": [
        { "t": "table", "head": ["System", "Type"], "rows": [
          ["Agni series", "Surface-to-surface ballistic missiles; Agni-V (over 5,000 km) tested with MIRV warheads in Mission Divyastra, 2024"],
          ["Prithvi", "Short-range ballistic missile – the first under IGMDP (1983, led by A. P. J. Abdul Kalam)"],
          ["BrahMos", "Supersonic cruise missile, India–Russia joint venture (Brahmaputra + Moskva)"],
          ["Akash", "Surface-to-air missile"],
          ["Nag", "Anti-tank guided missile"],
          ["Astra", "Air-to-air missile"],
          ["Tejas", "Indigenous light combat aircraft"],
          ["INS Vikrant", "First indigenous aircraft carrier, commissioned 2022"],
          ["INS Arihant", "Nuclear-powered ballistic-missile submarine – completes the nuclear triad"]
        ], "caption": "Key defence systems" },
        { "t": "list", "items": [
          "Pokhran-I (1974, 'Smiling Buddha') and Pokhran-II (May 1998, Operation Shakti); 11 May is National Technology Day.",
          "Homi Bhabha's three-stage nuclear programme aims to use India's large thorium reserves; the Prototype Fast Breeder Reactor at Kalpakkam is the second stage.",
          "HMX ('High Melting Explosive') is a powerful military explosive (69th key); Kevlar is used in light bullet-proof gear (see the chemistry chapter)."
        ] },
        { "t": "flow", "title": "India's nuclear journey", "nodes": [
          { "id": "n0", "text": "Homi Bhabha's three-stage plan to use thorium", "kind": "start" },
          { "id": "n1", "text": "1974: Pokhran-I (Smiling Buddha)" },
          { "id": "n2", "text": "1998: Pokhran-II (Operation Shakti); 11 May is National Technology Day" },
          { "id": "n3", "text": "Second stage: the Prototype Fast Breeder Reactor, Kalpakkam", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "From the list above (added)." },
        { "t": "tree", "title": "Missiles by role", "root": { "text": "Missiles", "children": [{ "text": "Surface-to-surface", "note": "Agni, Prithvi, BrahMos" }, { "text": "Surface-to-air", "note": "Akash" }, { "text": "Anti-tank", "note": "Nag" }, { "text": "Air-to-air", "note": "Astra" }] }, "caption": "From the table above (added)." },
        { "t": "hinglish", "text": "IGMDP 1983 (Kalam): Prithvi, Agni, Akash, Nag, Trishul. BrahMos = Bharat-Rus. 11 May = Rashtriya Praudyogiki Diwas." }
      ]
    },
    {
      "id": "it",
      "title": "4. IT, AI and digital India",
      "source": "Added; BPSC keys",
      "blocks": [
        { "t": "list", "items": [
          "5G (launched in India in October 2022) enables the Internet of Things, edge computing and network slicing (69th key: all three).",
          "Cobra, Python, Squirrel and Java are all programming languages (69th key: all of the above).",
          "The AI Action Summit was held in Paris in February 2025, co-chaired by France and India (71st key); India hosted the following AI Impact Summit in New Delhi in February 2026.",
          "IndiaAI Mission (2024) funds computing capacity (GPUs), datasets and Indian foundation models.",
          "India Semiconductor Mission (2021) supports chip fabs and assembly units (Micron, Tata and others).",
          "National Quantum Mission (2023) targets quantum computing, communication and sensing.",
          "Digital public infrastructure: Aadhaar (identity), UPI (payments, 2016), DigiLocker, ONDC – together the 'India Stack'."
        ] },
        { "t": "tree", "title": "India's tech missions", "root": { "text": "National missions", "children": [{ "text": "India Semiconductor Mission", "note": "2021; chip fabs and assembly" }, { "text": "National Quantum Mission", "note": "2023" }, { "text": "IndiaAI Mission", "note": "2024; computing, datasets, models" }] }, "caption": "From the list below (added)." },
        { "t": "table", "head": ["Term", "Meaning"], "rows": [
          ["IoT", "Everyday devices connected to the internet and to each other"],
          ["Edge computing", "Processing data near where it is generated, cutting delay"],
          ["Network slicing", "Splitting one 5G network into virtual networks for different uses"],
          ["Blockchain", "Shared tamper-resistant ledger"],
          ["Generative AI", "AI that creates text, images or code from prompts"]
        ], "caption": "Key terms" },
        { "t": "hinglish", "text": "5G = IoT + edge computing + network slicing. AI Action Summit Paris 2025; AI Impact Summit Dilli 2026." }
      ]
    },
    {
      "id": "biotech",
      "title": "5. Biotechnology",
      "source": "NCERT Cl. 9 Ch. 11; Cl. 8 Ch. 3; added",
      "blocks": [
        { "t": "list", "items": [
          "Genetic engineering inserts genes for desired traits into the DNA of crop varieties, giving high-yielding and disease-resistant varieties (NCERT Cl. 9, p. 217).",
          "India is one of the world's largest vaccine producers; M. K. Bhan helped develop the rotavirus vaccine (NCERT Cl. 8, p. 39).",
          "Bt cotton (2002) is the only GM crop approved for commercial cultivation; GM mustard DMH-11 received environmental release clearance in 2022 (added).",
          "The Genetic Engineering Appraisal Committee (GEAC), under the Environment Ministry, approves GM organisms (added).",
          "Genome editing (CRISPR-Cas9) changes a plant's own genes without adding foreign DNA; in 2025 ICAR released India's first two genome-edited rice varieties (added).",
          "The Genome India project sequenced 10,000 Indian genomes (data released 2025) (added).",
          "Vaccine platforms – inactivated, live attenuated, viral vector, mRNA, protein subunit – are explained in the health chapter."
        ] },
        { "t": "flow", "title": "How a GM crop reaches farmers in India", "nodes": [
          { "id": "n0", "text": "Scientists insert a desired gene", "kind": "start" },
          { "id": "n1", "text": "Contained trials in labs and fields" },
          { "id": "n2", "text": "GEAC (Environment Ministry) reviews safety" },
          { "id": "n3", "text": "Approval for environmental release or commercial cultivation" },
          { "id": "n4", "text": "Example: Bt cotton (2002)", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "From this topic (NCERT Class 9 p. 217; added)." },
        { "t": "callout", "kind": "bihar", "title": "Bihar link", "text": "Bihar's makhana, litchi and Maghai paan have GI tags; tissue-culture banana and improved makhana varieties from Bihar's agricultural universities are biotech applications BPSC Mains can link to farm incomes (added)." },
        { "t": "hinglish", "text": "GM = bahari gene jodna (Bt cotton); genome editing = apne gene mein badlaav (CRISPR). GEAC manzoori deta hai." }
      ]
    },
    {
      "id": "traps",
      "title": "6. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'Aryabhata was launched by India' → It was launched by the USSR in 1975; SLV-3 (1980) was India's first own launch.",
          "'Chandrayaan-2 made India the first to land near the south pole' → Chandrayaan-3 did, in 2023.",
          "'Geostationary orbit is about 3,600 km up' → About 36,000 km.",
          "'BrahMos is surface-to-air' → It is a supersonic cruise missile; Akash is surface-to-air.",
          "'Pokhran-II was in 1974' → Pokhran-I was 1974; Pokhran-II was May 1998.",
          "'Several GM food crops are commercially grown' → Bt cotton is the only GM crop approved for commercial cultivation."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks ISRO milestones, mission facts, launch vehicles, missiles and their types, nuclear tests and current technology missions." },
        { "t": "hinglish", "text": "Aryabhata 1975 (USSR se). Chandrayaan-3 – 23 August 2023, dakshini dhruv. Geostationary 36,000 km. Pokhran 1974 aur 1998." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "ISRO timeline: 1969, Aryabhata 1975, SLV-3 1980, Chandrayaan 1-2-3, Mangalyaan",
      "Chandrayaan-3 (23 Aug 2023, south pole), Aditya-L1 (L1, 7 payloads), SpaDeX docking",
      "PSLV / GSLV / LVM3 / SSLV; world missions Juno, Cassini, Artemis, VERITAS",
      "IGMDP missiles; BrahMos; Pokhran 1974 and 1998",
      "5G technologies; AI summits; Semiconductor and Quantum Missions",
      "Bt cotton, GM mustard, GEAC, CRISPR rice",
      "Chandrayaan-3 landed near the lunar south pole on 23 August 2023, now National Space Day (added).",
      "Geostationary orbit is about 36,000 km above the equator (added)."
    ],
    "mains": [
      "Discuss the significance of India's recent space missions for science, the economy and strategic autonomy.",
      "How can emerging technologies such as AI and 5G transform governance in Bihar?",
      "Examine the debate over genetically modified crops in India."
    ],
    "pyqIds": ["71stcceprelims-q21", "71stcceprelims-q27", "69thcceprelims-q1", "69thcceprelims-q2", "69thcceprelims-q5", "70thcceprelimsreexam-q111", "70thcceprelimsreexam-q108"],
    "note": "Technology questions are news-driven – follow ISRO, DRDO and MeitY announcements in the year before the exam. 70th-exam answers are not shown – there is no official key in the library."
  },
  "summary": {
    "points": [
      "ISRO (1969) grew from Aryabhata to landing near the Moon's south pole (2023).",
      "Aditya-L1 watches the Sun from L1; SpaDeX made India the fourth nation to dock in space.",
      "PSLV for polar orbits, GSLV/LVM3 for geostationary and heavy payloads.",
      "Agni, Prithvi, Akash, Nag came from IGMDP; BrahMos is Indo-Russian.",
      "5G brings IoT, edge computing and network slicing; India co-chaired the 2025 AI Action Summit.",
      "Bt cotton is India's only commercial GM crop; genome-edited rice released in 2025.",
      "Space, defence and biotech questions test recent missions, so check dates against official releases."
    ],
    "dates": [["1969", "ISRO founded"], ["1974", "Pokhran-I"], ["1975", "Aryabhata"], ["1998", "Pokhran-II"], ["2013", "Mangalyaan launched"], ["2023", "Chandrayaan-3 lands; Aditya-L1 launched"], ["2025", "SpaDeX docking; Shukla on the ISS"]],
    "terms": [["L1", "Lagrange point where Sun's and Earth's gravity balance for an orbiting craft"], ["Cryogenic stage", "Engine using liquid hydrogen and oxygen at very low temperatures"], ["MIRV", "Several warheads on one missile hitting separate targets"], ["Network slicing", "Virtual 5G networks for different services"], ["CRISPR", "Gene-editing tool"], ["GEAC", "India's regulator for GM organisms"], ["Geostationary orbit", "Orbit about 36,000 km over the equator that keeps pace with Earth's rotation"], ["GEAC", "Genetic Engineering Appraisal Committee, which approves GM organisms"]],
    "memory": ["Moon trio: C-1 found water (2008), C-2 orbiter lives (2019), C-3 landed at the south pole (2023).", "1975 Aryabhata; 2023 south pole; 36,000 km GEO"]
  },
  "practice": [
    { "id": "scitec-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "Aditya-L1 is placed around Lagrange point L1, which lies between:", "options": ["Earth and Moon", "Sun and Earth", "Earth and Mars", "Sun and Venus"], "answer": 1, "explain": "About 1.5 million km from Earth towards the Sun (added)." },
    { "id": "scitec-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "India's first satellite Aryabhata was launched in:", "options": ["1969", "1975", "1980", "1983"], "answer": 1, "explain": "Launched by the USSR in 1975 (added)." },
    { "id": "scitec-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which missiles were developed under IGMDP? (Select all that apply)", "options": ["Prithvi", "Agni", "BrahMos", "Akash"], "answer": [0, 1, 3], "explain": "BrahMos is an India–Russia joint venture, not IGMDP (added)." },
    { "id": "scitec-p4", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Chandrayaan-2's Vikram lander made India the first country to land near the lunar south pole.", "answer": false, "explain": "Chandrayaan-2's lander crashed; Chandrayaan-3 achieved it in 2023." },
    { "id": "scitec-p5", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): Genome-edited crops can be regulated more lightly than transgenic GM crops.\nReason (R): Genome editing can alter a plant's own genes without inserting foreign DNA.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "India exempted certain genome-edited plants (SDN-1, SDN-2) from GM rules in 2022 (added)." },
    { "id": "scitec-p6", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. PSLV  B. LVM3  C. SSLV  D. GSLV\n1. Small satellites on demand  2. Polar workhorse  3. Heavy lift, Chandrayaan-3  4. Cryogenic, geosynchronous transfer", "options": ["A-2, B-3, C-1, D-4", "A-3, B-2, C-1, D-4", "A-2, B-1, C-3, D-4", "A-4, B-3, C-1, D-2"], "answer": 0, "explain": "Added table." },
    { "id": "scitec-p7", "type": "mcq", "label": "Practice (AI-generated)", "q": "The only GM crop approved for commercial cultivation in India is:", "options": ["Bt brinjal", "Bt cotton", "GM mustard", "Golden rice"], "answer": 1, "explain": "Approved in 2002 (added)." },
    { "id": "scitec-p8", "type": "short", "label": "Practice (AI-generated)", "q": "Why was Chandrayaan-3's landing site scientifically important? (2 lines)", "modelAnswer": "The lunar south pole has permanently shadowed craters that may hold water ice – a resource for future missions – and no country had landed there before." },
    { "id": "scitec-p9", "type": "mains", "label": "Practice (AI-generated)", "q": "India's space sector is moving from a state monopoly to a public–private ecosystem. Discuss. (250 words)", "points": ["ISRO's achievements – low-cost, reliable launches", "Reforms – IN-SPACe (2020), NSIL, Space Policy 2023", "Private launchers and start-ups (Skyroot, Agnikul)", "FDI liberalisation", "Strategic and commercial gains", "Challenges – funding, regulation, debris"] },
    { "id": "scitec-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which launch vehicle is meant for small satellites on demand?", "options": ["SSLV", "PSLV", "GSLV", "LVM3"], "answer": 0, "explain": "From the table in this lesson." },
    { "id": "scitec-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "National Technology Day (11 May) marks:", "options": ["Pokhran-II tests, 1998", "Aryabhata launch", "Chandrayaan-3 landing", "ISRO's founding"], "answer": 0, "explain": "Added." },
    { "id": "scitec-p12", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Akash is a surface-to-air missile.", "answer": true, "explain": "From the table in this lesson." }
  ],
  "flashcards": [
    { "q": "ISRO founded?", "a": "15 August 1969" },
    { "q": "Father of India's space programme?", "a": "Vikram Sarabhai" },
    { "q": "Chandrayaan-3 landing date?", "a": "23 August 2023 (National Space Day)" },
    { "q": "Aditya-L1 payloads?", "a": "Seven" },
    { "q": "GSLV-F15 payload?", "a": "NVS-02 navigation satellite (100th Sriharikota launch)" },
    { "q": "First Indian aboard the ISS?", "a": "Shubhanshu Shukla (Axiom-4, 2025)" },
    { "q": "ISRO chairman from January 2025?", "a": "V. Narayanan" },
    { "q": "Juno studies?", "a": "Jupiter" },
    { "q": "BrahMos partners?", "a": "India and Russia" },
    { "q": "Pokhran-II year?", "a": "1998 (Operation Shakti)" },
    { "q": "Three 5G-enabled technologies (69th)?", "a": "IoT, edge computing, network slicing" },
    { "q": "India's GM-crop regulator?", "a": "GEAC" },
    { "q": "India's first satellite?", "a": "Aryabhata, 1975" },
    { "q": "Chandrayaan-3 landing date?", "a": "23 August 2023" },
    { "q": "Height of geostationary orbit?", "a": "About 36,000 km" },
    { "q": "Only commercial GM crop?", "a": "Bt cotton" }
  ]
});
