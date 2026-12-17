/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/geo-drainage.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "geo-drainage",
  "subjectId": "geography",
  "unitId": "geo-u2",
  "title": "Drainage of India",
  "status": "complete",
  "estMinutes": 115,
  "sources": [
    { "label": "NCERT Class 11 – India: Physical Environment, Ch. 3 \"Drainage System\" (book pp. 17–25)", "path": "02_NCERT_Books/English/Geography/Class 11 - India Physical Environment/Chapter 03.pdf" },
    { "label": "BPSC 69th CCE Prelims (provisional key with remarks) and 71st CCE Prelims (final key)", "path": "01_Previous_Year_Papers/Prelims/71st CCE 2025 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "Drainage patterns, basins, the evolution of Himalayan and Peninsular drainage and each river system follow the 2026-27 NCERT India: Physical Environment Ch. 3 (pages shown). Smaller rivers (Mahi, Sabarmati, Subarnarekha, Pennar), lakes, dams and the river-linking details are added and marked. Two NCERT slips are flagged: the Luni's branches and the 'Potwar Plateau (Delhi Ridge)' equation. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NCERT India: Physical Environment Ch. 3.",
  "intro": {
    "about": "India's rivers: drainage patterns and basins; how the Himalayan rivers evolved (the Indo-Brahma hypothesis) and why Peninsular rivers flow east; the Indus, Ganga and Brahmaputra systems with their tributaries; the Mahanadi, Godavari, Krishna, Kaveri, Narmada, Tapi and Luni; and problems of using river water.",
    "why": "River questions are among BPSC's most frequent: the second-largest basin, Godavari (71st q107); the largest river island, Majuli (71st q106); the source of the Subarnarekha (69th q85); the Gangetic dolphin (69th q87); the odd river out and Divi island (70th, no key). Bihar questions on the Kosi and Gandak rest on this chapter.",
    "outcomes": [
      "Identify drainage patterns and the difference between a basin and a watershed",
      "Explain the evolution of Himalayan and Peninsular drainage",
      "Trace each major river from source to mouth with its main tributaries",
      "Compare Himalayan and Peninsular rivers",
      "Discuss floods, pollution, inter-basin transfer and river linking"
    ]
  },
  "topics": [
    {
      "id": "basics",
      "title": "1. Drainage patterns and basins",
      "source": "NCERT IPE Ch. 3, pp. 17–19",
      "blocks": [
        { "t": "table", "head": ["Pattern", "Description and example"], "rows": [
          ["Dendritic", "Tree-like – rivers of the northern plain"],
          ["Radial", "Rivers flow outward from a central hill – the Amarkantak range"],
          ["Trellis", "Parallel main tributaries, with secondary ones joining at right angles"],
          ["Centripetal", "Rivers drain into a central lake or depression (Loktak – example added)"]
        ], "caption": "NCERT p. 17" },
        { "t": "list", "items": [
          "A drainage basin is the area drained by a river and its tributaries; the watershed is the boundary dividing basins. Basins are large and watersheds small; both are units for planning (p. 19).",
          "About 77% of the drainage area flows to the Bay of Bengal (Ganga, Brahmaputra, Mahanadi, Krishna and others) and 23% to the Arabian Sea (Indus, Narmada, Tapi, Mahi, Periyar). The Delhi ridge, the Aravalis and the Sahyadri divide the two (p. 19).",
          "By size: 14 major basins (over 20,000 sq km), 44 medium (2,000–20,000 sq km), and many minor (under 2,000 sq km) (p. 19).",
          "Classification used: Himalayan drainage and Peninsular drainage. The Chambal, Betwa and Son are older Peninsular rivers inside the Ganga system (p. 19)."
        ] },
        { "t": "bars", "title": "Where India's rivers drain", "unit": "per cent of drainage area", "items": [
          { "label": "Bay of Bengal", "parts": [["Share", 77]], "note": "77%" },
          { "label": "Arabian Sea", "parts": [["Share", 23]], "note": "23%" }
        ], "caption": "NCERT Class 11 India: Physical Environment, Ch. 3, p. 19." },
        { "t": "tree", "title": "Basins by size", "root": { "text": "River basins of India", "children": [{ "text": "Major", "note": "over 20,000 sq km; 14 basins" }, { "text": "Medium", "note": "2,000–20,000 sq km; 44 basins" }, { "text": "Minor", "note": "under 2,000 sq km" }] }, "caption": "NCERT Class 11 India: Physical Environment, Ch. 3, p. 19." },
        { "t": "hinglish", "text": "77% paani Bengal ki khadi mein, 23% Arab sagar mein. Amarkantak – radial pattern; uttari maidan – dendritic." }
      ]
    },
    {
      "id": "himalayan",
      "title": "2. Himalayan drainage and its evolution",
      "source": "NCERT IPE Ch. 3, pp. 19–20",
      "blocks": [
        { "t": "list", "items": [
          "Himalayan rivers (Indus, Ganga, Brahmaputra) are perennial, fed by snow and rain. They cut gorges as the mountains rose – antecedent rivers – and form V-valleys and rapids. In the plains they meander, form oxbows, floodplains, braided channels and deltas, and shift course often (pp. 19–20).",
          "The Kosi, the 'sorrow of Bihar', changes course because it dumps huge sediment loads from its upper reaches (p. 20).",
          "Evolution: a mighty Shiwalik or Indo-Brahma river is thought to have flowed from Assam to Punjab and Sind in the Miocene (5–24 million years ago). It broke into the Indus, Ganga and Brahmaputra systems through the Pleistocene uplift in the western Himalaya (the Indus–Ganga water divide) and the down-thrusting of the Malda gap, which turned the Ganga and Brahmaputra towards the Bay of Bengal (p. 20)."
        ] },
        { "t": "flow", "title": "How the Himalayan rivers took their present shape", "nodes": [
          { "id": "n0", "text": "Miocene (5–24 million years ago): one Shiwalik or Indo-Brahma river, Assam to Sind", "kind": "start" },
          { "id": "n1", "text": "Pleistocene uplift in the western Himalaya raises the Indus–Ganga divide" },
          { "id": "n2", "text": "Malda gap is down-thrust" },
          { "id": "n3", "text": "The Ganga and Brahmaputra turn to the Bay of Bengal" },
          { "id": "n4", "text": "Three systems: Indus, Ganga, Brahmaputra", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 11 India: Physical Environment, Ch. 3, p. 20." },
        { "t": "callout", "kind": "warn", "title": "NCERT wording to watch", "text": "NCERT writes 'uplift of the Potwar Plateau (Delhi Ridge)'. These are different places – the Potwar plateau is in Pakistani Punjab, and the Delhi ridge is the end of the Aravali. Standard texts credit the Potwar uplift with the Indus–Ganga divide (added)." },
        { "t": "hinglish", "text": "Himalayi nadiyan – baarahmasi, gehri ghatiyan, maidan mein raasta badalti hain (Kosi). Pehle ek hi 'Indo-Brahma' nadi thi." }
      ]
    },
    {
      "id": "indus-ganga",
      "title": "3. The Indus and Ganga systems",
      "source": "NCERT IPE Ch. 3, pp. 20–22",
      "blocks": [
        { "t": "list", "items": [
          "Indus: basin 11,65,000 sq km (3,21,289 sq km in India); length 2,880 km (1,114 km in India). It rises near Bokhar Chu in Tibet (Kailash range, 4,164 m) and is called Singi Khamban (Lion's mouth). It flows between the Ladakh and Zaskar ranges, forms a gorge near Gilgit, enters Pakistan near Chilas, takes in the Kabul river at Attock and the Panjnad above Mithankot, and reaches the Arabian Sea east of Karachi (pp. 20–21).",
          "Jhelum: rises at Verinag; flows through Srinagar and the Wular lake; joins the Chenab near Jhang. Chenab: the largest Indus tributary, formed by the Chandra and Bhaga at Tandi – also called Chandrabhaga. Ravi: rises west of Rohtang and flows through the Chamba valley. Beas: rises at Beas Kund near Rohtang and meets the Satluj at Harike. Satluj: rises at Rakas Tal near Mansarovar (Langchen Khambab), enters India through Shipki La, emerges at Rupar; an antecedent river that feeds Bhakra-Nangal (p. 21).",
          "Ganga: rises in the Gangotri glacier at Gaumukh (3,900 m) as the Bhagirathi and meets the Alaknanda at Devprayag. The Alaknanda rises at the Satopanth glacier; Dhauli + Vishnu Ganga join at Vishnu Prayag, the Pindar at Karna Prayag, the Mandakini at Rudra Prayag. The Ganga enters the plains at Haridwar and splits into the Bhagirathi–Hugli and the Padma (p. 21).",
          "Length 2,525 km: Uttarakhand 110, UP 1,450, Bihar 445, West Bengal 520. Basin about 8.6 lakh sq km in India. It reaches the sea near Sagar Island. The Namami Gange programme began in June 2014 (pp. 21–22).",
          "Right-bank tributary: the Son (rises at Amarkantak, joins near Arrah). Left-bank: Ramganga, Gomati, Ghaghara, Gandak, Kosi, Mahananda (p. 22).",
          "Yamuna: the westernmost and longest tributary; rises at the Yamunotri glacier (Banderpunch range); joins at Prayag. Right-bank tributaries from the Peninsula: Chambal, Sind, Betwa, Ken. Left-bank: Hindan, Rind, Sengar, Varuna (p. 22).",
          "Chambal: rises near Mhow (Malwa); Gandhisagar dam; Kota; badland ravines. Gandak: Kaligandak + Trishulganga from Nepal; enters Bihar in Champaran; joins at Sonpur. Ghaghara: rises at the Mapchachungo glacier; Sarda/Kali joins; meets the Ganga at Chhapra. Kosi: antecedent; the Arun rises north of Everest; with the Sun Kosi and Tamur it forms the Sapt Kosi. Damodar: a rift valley; once the 'sorrow of Bengal'; tamed by the DVC. Mahananda: rises in the Darjiling hills; the last left-bank tributary (p. 22)."
        ] },
        { "t": "tree", "title": "How the Ganga is born: the Prayags", "root": { "text": "Ganga at Devprayag", "note": "Bhagirathi + Alaknanda", "children": [{ "text": "Bhagirathi", "note": "from Gaumukh, Gangotri glacier" }, { "text": "Alaknanda", "note": "from Satopanth glacier", "children": [{ "text": "Vishnu Prayag", "note": "Dhauli + Vishnu Ganga" }, { "text": "Karna Prayag", "note": "Pindar joins" }, { "text": "Rudra Prayag", "note": "Mandakini joins" }] }] }, "caption": "NCERT Class 11 India: Physical Environment, Ch. 3, p. 21." },
        { "t": "bars", "title": "Length of the Ganga by state", "unit": "km", "items": [
          { "label": "Uttarakhand", "parts": [["Length", 110]], "note": "110" },
          { "label": "Uttar Pradesh", "parts": [["Length", 1450]], "note": "1,450" },
          { "label": "Bihar", "parts": [["Length", 445]], "note": "445" },
          { "label": "West Bengal", "parts": [["Length", 520]], "note": "520" }
        ], "caption": "NCERT Class 11 India: Physical Environment, Ch. 3, pp. 21–22. Total 2,525 km." },
        { "t": "tree", "title": "Tributaries of the Ganga", "root": { "text": "Ganga", "children": [{ "text": "Left bank", "note": "Ramganga, Gomati, Ghaghara, Gandak, Kosi, Mahananda" }, { "text": "Right bank", "note": "Yamuna (at Prayag) and Son (near Arrah)" }] }, "caption": "NCERT Class 11 India: Physical Environment, Ch. 3, p. 22." },
        { "t": "tree", "title": "The Indus and its Punjab tributaries", "root": { "text": "Indus", "note": "2,880 km; 1,114 km in India", "children": [{ "text": "Jhelum", "note": "Verinag; Wular lake" }, { "text": "Chenab", "note": "largest; Chandra + Bhaga" }, { "text": "Ravi", "note": "west of Rohtang; Chamba valley" }, { "text": "Beas", "note": "Beas Kund; meets Satluj at Harike" }, { "text": "Satluj", "note": "Rakas Tal; enters by Shipki La; antecedent" }] }, "caption": "NCERT Class 11 India: Physical Environment, Ch. 3, pp. 20–21." },
        { "t": "callout", "kind": "bihar", "title": "Bihar's rivers in NCERT", "text": "The Ganga flows 445 km through Bihar. The Gandak (joins at Sonpur), the Ghaghara (at Chhapra), the Kosi ('sorrow of Bihar') and the Son (at Arrah) all appear in NCERT. Gandak = Narayani and the Triveni canal come from BPSC's 69th key (see bih-geography)." },
        { "t": "hinglish", "text": "Panch prayag: Vishnu (Dhauli+Vishnu Ganga), Nand, Karna (Pindar), Rudra (Mandakini), Dev (Bhagirathi+Alaknanda = Ganga). Ganga Bihar mein 445 km." }
      ]
    },
    {
      "id": "brahmaputra",
      "title": "4. The Brahmaputra system",
      "source": "NCERT IPE Ch. 3, pp. 22–23",
      "blocks": [
        { "t": "list", "items": [
          "It rises at the Chemayungdung glacier (Kailash range) near Mansarovar and flows about 1,200 km east through southern Tibet as the Tsangpo ('the purifier'); the Rango Tsangpo is its right-bank tributary there (p. 22).",
          "It cuts a deep gorge near Namcha Barwa (7,755 m), emerges as the Siang or Dihang, and enters India west of Sadiya (Arunachal). After the Dibang and Lohit join, it is called the Brahmaputra (p. 23).",
          "750 km through the Assam valley. Left-bank tributaries: Burhi Dihing, Dhansari. Right-bank: Subansiri (antecedent), Kameng, Manas, Sankosh (p. 23).",
          "It enters Bangladesh near Dhubri; after the Tista joins it is called the Jamuna; it merges with the Padma. It is known for floods, channel shifting and bank erosion (p. 23)."
        ] },
        { "t": "flow", "title": "One river, four names", "nodes": [
          { "id": "n0", "text": "Tsangpo: Chemayungdung glacier, east through Tibet", "kind": "start" },
          { "id": "n1", "text": "Gorge near Namcha Barwa" },
          { "id": "n2", "text": "Siang or Dihang in Arunachal" },
          { "id": "n3", "text": "Brahmaputra after the Dibang and Lohit join" },
          { "id": "n4", "text": "Jamuna in Bangladesh after the Tista joins; then the Padma", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 11 India: Physical Environment, Ch. 3, pp. 22–23." },
        { "t": "callout", "kind": "exam", "title": "BPSC 71st q106 (official key)", "text": "The largest river island in the world is Majuli (on the Brahmaputra, Assam). Added: Majuli became India's first island district in 2016." },
        { "t": "hinglish", "text": "Tibbat mein Tsangpo, Arunachal mein Siang/Dihang, Assam mein Brahmaputra, Bangladesh mein Jamuna. Majuli – duniya ka sabse bada nadi dweep." }
      ]
    },
    {
      "id": "peninsular",
      "title": "5. Peninsular drainage",
      "source": "NCERT IPE Ch. 3, pp. 23–24",
      "blocks": [
        { "t": "list", "items": [
          "Older than the Himalayan rivers: broad, graded, shallow valleys; fixed courses with no meanders; seasonal flow. The Western Ghats are the main water divide (p. 23).",
          "Evolution: (1) subsidence of the western flank in the early Tertiary; (2) trough faulting during the Himalayan uplift – the Narmada and Tapi flow in these faults, so they lack alluvium and deltas; (3) the Peninsula's tilt to the south-east turned drainage towards the Bay of Bengal (p. 23)."
        ] },
        { "t": "table", "head": ["River", "Source and key facts (NCERT)"], "rows": [
          ["Mahanadi", "Near Sihawa (Raipur, Chhattisgarh); 851 km; basin 1.42 lakh sq km (53% MP/Chhattisgarh, 47% Odisha)"],
          ["Godavari ('Dakshin Ganga')", "Nasik, Maharashtra; 1,465 km; basin 3.13 lakh sq km – the largest Peninsular system. Tributaries: Penganga, Indravati, Pranhita, Manjra. Gorge near Polavaram; delta after Rajahmundry"],
          ["Krishna", "Near Mahabaleshwar; 1,401 km; the second-largest east-flowing river. Tributaries: Koyna, Tungabhadra, Bhima. Basin 27% Maharashtra, 44% Karnataka, 29% Andhra Pradesh and Telangana"],
          ["Kaveri", "Brahmagiri hills (Kodagu, Karnataka); 800 km; 81,155 sq km. Rain from both the south-west and north-east monsoons gives a steadier flow. Tributaries: Kabini, Bhavani, Amravati. Basin 56% Tamil Nadu"],
          ["Narmada", "Amarkantak (1,057 m); rift valley between the Satpura and Vindhya; marble gorge and Dhuandhar falls near Jabalpur; 1,312 km; 27 km estuary south of Bharuch; Sardar Sarovar dam"],
          ["Tapi", "Multai (Betul, MP); 724 km; 65,145 sq km; 79% Maharashtra"],
          ["Luni", "Rajasthan's largest system west of the Aravali; rises near Pushkar; ends in the Rann of Kachchh; ephemeral"]
        ], "caption": "NCERT pp. 23–24" },
        { "t": "bars", "title": "Lengths of Peninsular rivers", "unit": "km", "items": [
          { "label": "Godavari", "parts": [["Length", 1465]], "note": "1,465" },
          { "label": "Krishna", "parts": [["Length", 1401]], "note": "1,401" },
          { "label": "Narmada", "parts": [["Length", 1312]], "note": "1,312" },
          { "label": "Mahanadi", "parts": [["Length", 851]], "note": "851" },
          { "label": "Kaveri", "parts": [["Length", 800]], "note": "800" },
          { "label": "Tapi", "parts": [["Length", 724]], "note": "724" }
        ], "caption": "From the table above (NCERT IPE pp. 23–24)." },
        { "t": "table", "head": ["Feature", "Himalayan rivers", "Peninsular rivers"], "rows": [
          ["Age", "Younger", "Older"],
          ["Flow", "Perennial (snow and rain)", "Seasonal (rain)"],
          ["Valleys", "Deep gorges, V-valleys", "Broad, shallow, graded"],
          ["Course", "Meander and shift often", "Fixed, few meanders"],
          ["Mouth", "Large deltas", "Deltas on the east coast; Narmada and Tapi form estuaries"]
        ], "caption": "From this lesson (NCERT IPE pp. 19–23)." },
        { "t": "callout", "kind": "warn", "title": "NCERT slip – the Luni", "text": "NCERT says the Luni rises 'in two branches, the Saraswati and the Sabarmati'. Standard sources name the branches Saraswati and Sagarmati, which join at Govindgarh. The Sabarmati is a separate Gujarat river (added)." },
        { "t": "callout", "kind": "exam", "title": "BPSC official keys", "text": "71st q107: the second-largest river basin in India is the Godavari – the largest in the Peninsula, second only to the Ganga (BPSC remark). 69th q85: the Subarnarekha originates near Nagri village (near Ranchi, Jharkhand – location added). The 70th asked which river differs from the others (Narmada, Tungabhadra, Mahanadi, Penganga) and the 70th re-exam where Divi island is (in the Krishna delta – added). Neither has a key in the library." },
        { "t": "hinglish", "text": "Narmada-Tapi – bhransh ghati (rift), pashchim ki or, delta nahin, estuary; Godavari – Dakshin Ganga, prayadweep ki sabse badi; Kaveri – do mansoon, saal bhar paani." }
      ]
    },
    {
      "id": "use",
      "title": "6. Using river water – problems and solutions",
      "source": "NCERT IPE Ch. 3, pp. 24–25; BPSC 69th q87",
      "blocks": [
        { "t": "list", "items": [
          "Flow is uneven in time and space: floods in one region and drought in another (p. 24).",
          "Inter-basin transfer examples in NCERT: the Periyar diversion, the Indira Gandhi Canal, the Kurnool–Cuddapah canal, the Beas–Satluj link and the proposed Ganga–Kaveri link (p. 24).",
          "Problems: insufficient quantity, pollution (sewage, industrial effluents, cremation, idol immersion), silt load, seasonal flow, inter-state disputes, and encroachment on channels. Programmes: the Ganga Action Plan, Yamuna cleaning, Namami Gange, Namami Devi Narmade (pp. 21, 25).",
          "Added: the National Perspective Plan (1980) proposes 30 links (16 Peninsular, 14 Himalayan). The Ken–Betwa link is the first to start (2021). The Kosi–Mechi link (Bihar) is approved."
        ] },
        { "t": "callout", "kind": "exam", "title": "BPSC 69th q87 (official key)", "text": "All four statements about the Gangetic river dolphin are correct: it is Endangered on the IUCN Red List; it has no crystalline eye lens and is effectively blind; it navigates and hunts by echolocation; and it is India's National Aquatic Animal." },
        { "t": "hinglish", "text": "Nadi jodo – baadh aur sookha dono ka ilaaj, par kharcha, visthapan, paryavaran ki chintaayein. Gangetic dolphin – andhi, echolocation, rashtriya jaliya jeev." }
      ]
    },
    {
      "id": "traps",
      "title": "7. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'The Bhagirathi and Alaknanda meet at Rudraprayag' → They meet at Devprayag.",
          "'The Jhelum is the largest Indus tributary' → The Chenab is the largest.",
          "'The Narmada forms a delta' → It flows in a rift and forms an estuary.",
          "'The Krishna basin is the largest in the Peninsula' → The Godavari is; it is second only to the Ganga in India.",
          "'The Son is a left-bank tributary' → It is right-bank, joining near Arrah.",
          "'The Brahmaputra enters India as the Tsangpo' → It enters as the Siang (Dihang) west of Sadiya.",
          "'Most of India drains to the Arabian Sea' → About 77% drains to the Bay of Bengal."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks Prayag confluences, the largest tributary or basin, rift-valley rivers, Bihar's Ganga tributaries and river islands such as Majuli." },
        { "t": "hinglish", "text": "Devprayag = Bhagirathi + Alaknanda. Chenab sabse badi Indus sahayak. Narmada-Tapi rift → delta nahi, estuary." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "77% of drainage to the Bay of Bengal, 23% to the Arabian Sea; Amarkantak radial",
      "Indus at Bokhar Chu; Chenab the largest tributary (Chandrabhaga); Satluj antecedent through Shipki La",
      "Bhagirathi + Alaknanda at Devprayag; Ganga 2,525 km (Bihar 445 km); Yamuna the longest tributary",
      "Tsangpo → Siang/Dihang → Brahmaputra → Jamuna; Majuli the largest river island",
      "Godavari the largest Peninsular river and second-largest basin; Narmada and Tapi in rift valleys with no deltas",
      "Subarnarekha rises near Nagri; Gangetic dolphin – blind, echolocation, National Aquatic Animal",
      "The Ganga's 2,525 km: Uttarakhand 110, UP 1,450, Bihar 445, West Bengal 520 (NCERT IPE pp. 21–22).",
      "About 77% of India's drainage goes to the Bay of Bengal and 23% to the Arabian Sea (NCERT IPE p. 19)."
    ],
    "mains": [
      "Distinguish between the Himalayan and Peninsular river systems.",
      "Why do the Narmada and Tapi form estuaries, not deltas?",
      "Evaluate the river-interlinking programme as a solution to floods and droughts, with reference to Bihar.",
      "Why is the Kosi called the 'sorrow of Bihar'? Suggest flood-management measures."
    ],
    "pyqIds": ["71stcceprelims-q107", "71stcceprelims-q106", "69thcceprelims-q85", "69thcceprelims-q87", "70thcceprelims-q40", "70thcceprelimsreexam-q138"],
    "note": "71st q106 and q107 and 69th q85 and q87 have official keys. 70th q40 and the 70th re-exam q138 have no key in the library."
  },
  "summary": {
    "points": [
      "Himalayan rivers are young, perennial and meandering in the plains; Peninsular rivers are old, seasonal and fixed in course.",
      "The Indus, Ganga and Brahmaputra probably came from one Indo-Brahma river.",
      "The Peninsula tilts east, so most rivers form deltas on the Bay of Bengal; the Narmada and Tapi in rift valleys form estuaries.",
      "Uneven flow, silt and pollution call for basin planning and careful inter-basin transfer.",
      "The Kosi shifts course because it dumps huge sediment loads, earning the name 'sorrow of Bihar'."
    ],
    "dates": [["5–24 Ma (Miocene)", "Indo-Brahma river"], ["1980", "National Perspective Plan for river linking (added)"], ["June 2014", "Namami Gange approved"], ["2016", "Majuli – first island district (added)"]],
    "terms": [["Watershed", "Boundary between drainage basins (also a small basin)"], ["Antecedent river", "River older than the mountain it cuts through (Satluj, Kosi, Subansiri)"], ["Estuary", "Funnel-shaped tidal mouth without a delta"], ["Panjnad", "Combined five rivers of Punjab"], ["Rift valley", "Valley sunk between faults (Narmada, Tapi)"], ["Antecedent river", "A river older than the mountains it cuts through, such as the Satluj"], ["Watershed", "The boundary dividing two drainage basins"]],
    "memory": ["'Narmada–Tapi go west, the rest go east'", "Ganga in 'UP 1450, WB 520, Bihar 445, UK 110'", "Dev-Rudra-Karna-Vishnu: Prayags of the Alaknanda"]
  },
  "practice": [
    { "id": "geodr-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "Where do the Alaknanda and Bhagirathi meet?", "options": ["Vishnu Prayag", "Rudra Prayag", "Karna Prayag", "Devprayag"], "answer": 3, "explain": "NCERT p. 21." },
    { "id": "geodr-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which is the largest tributary of the Indus?", "options": ["Jhelum", "Chenab", "Ravi", "Satluj"], "answer": 1, "explain": "NCERT p. 21." },
    { "id": "geodr-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which are antecedent rivers according to NCERT? (Select all that apply)", "options": ["Satluj", "Kosi", "Subansiri", "Kaveri"], "answer": [0, 1, 2], "explain": "NCERT pp. 21–23." },
    { "id": "geodr-p4", "type": "match", "label": "Practice (AI-generated)", "q": "Match the river with its source:\nA. Godavari  B. Krishna  C. Kaveri  D. Tapi\n1. Mahabaleshwar  2. Nasik  3. Multai  4. Brahmagiri", "options": ["A-2, B-1, C-4, D-3", "A-1, B-2, C-4, D-3", "A-2, B-4, C-1, D-3", "A-3, B-1, C-4, D-2"], "answer": 0, "explain": "NCERT pp. 23–24." },
    { "id": "geodr-p5", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The Son joins the Ganga as a left-bank tributary.", "answer": false, "explain": "The Son is the major right-bank tributary, joining near Arrah (NCERT p. 22)." },
    { "id": "geodr-p6", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): The Kaveri has a steadier flow than other Peninsular rivers.\nReason (R): Its upper basin gets south-west monsoon rain and its lower basin north-east monsoon rain.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT p. 24." },
    { "id": "geodr-p7", "type": "short", "label": "Practice (AI-generated)", "q": "Why do the Narmada and Tapi lack deltas? (2 lines)", "modelAnswer": "They flow in trough faults (rift valleys) formed during the Himalayan uplift and fill these cracks with their detritus, so little alluvium reaches the mouth; they form estuaries (NCERT p. 23)." },
    { "id": "geodr-p8", "type": "mains", "label": "Practice (AI-generated)", "q": "Compare the Himalayan and Peninsular drainage systems. (250 words)", "points": ["Age and evolution", "Source – snow and rain vs rain only", "Perennial vs seasonal", "Gorges and meanders vs graded valleys", "Deltas and course shifts vs fixed courses", "Irrigation and hydro potential", "Flood problems (Kosi) vs drought"] },
    { "id": "geodr-p9", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which river joins the Ganga at Sonpur?", "options": ["Gandak", "Ghaghara", "Son", "Kosi"], "answer": 0, "explain": "NCERT IPE p. 22. The Ghaghara joins at Chhapra; the Son near Arrah." },
    { "id": "geodr-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "After the Tista joins it in Bangladesh, the Brahmaputra is called the:", "options": ["Jamuna", "Padma", "Meghna", "Siang"], "answer": 0, "explain": "NCERT IPE p. 23." },
    { "id": "geodr-p11", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The Ganga flows about 445 km through Bihar.", "answer": true, "explain": "NCERT IPE p. 22." }
  ],
  "flashcards": [
    { "q": "Share of drainage to the Bay of Bengal?", "a": "About 77%" },
    { "q": "Indus source?", "a": "Near Bokhar Chu, Tibet (Kailash range)" },
    { "q": "Chenab is formed by?", "a": "Chandra + Bhaga at Tandi" },
    { "q": "Satluj enters India through?", "a": "Shipki La" },
    { "q": "Ganga's length in Bihar?", "a": "445 km" },
    { "q": "Longest tributary of the Ganga?", "a": "Yamuna" },
    { "q": "Gandak joins the Ganga at?", "a": "Sonpur" },
    { "q": "Ghaghara joins the Ganga at?", "a": "Chhapra" },
    { "q": "Brahmaputra in Tibet?", "a": "Tsangpo" },
    { "q": "Largest river island?", "a": "Majuli (71st key)" },
    { "q": "Second-largest river basin?", "a": "Godavari (71st key)" },
    { "q": "Subarnarekha source?", "a": "Near Nagri village (69th key)" },
    { "q": "'Sorrow of Bengal'?", "a": "Damodar" },
    { "q": "Narmada estuary length?", "a": "27 km, south of Bharuch" },
    { "q": "Mandakini joins the Alaknanda at?", "a": "Rudraprayag" },
    { "q": "Largest Peninsular river system?", "a": "Godavari" },
    { "q": "Ganga length in Bihar?", "a": "About 445 km" },
    { "q": "Bay of Bengal share of drainage?", "a": "About 77%" }
  ]
});
