/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/anc-guptas.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "anc-guptas",
  "subjectId": "history-ancient",
  "unitId": "anc-u3",
  "title": "The Gupta Age – empire, administration, science and art",
  "status": "complete",
  "estMinutes": 105,
  "sources": [
    { "label": "NCERT Class 12 – Themes in Indian History I, Theme 2 (book pp. 36–37: samantas, prashastis, Prayaga Prashasti)", "path": "02_NCERT_Books/English/History/Class 12 - Themes in Indian History-I/Chapter 02.pdf" },
    { "label": "NCERT Class 9 – Understanding Society Part I, Ch. 5 (book pp. 108–112, 123: timeline, Gupta administration, Prabhavati Gupta)", "path": "02_NCERT_Books/English/Social Science/Class 09 - Understanding Society India and Beyond Part-I/Chapter 05.pdf" },
    { "label": "NCERT Class 11 – Knowledge Traditions and Practices of India, Ch. 5 \"Astronomy in India\" (book pp. 88–89)", "path": "02_NCERT_Books/English/Art and Culture/Class 11 - Knowledge Traditions and Practices of India/Chapter 05.pdf" },
    { "label": "BPSC 69th CCE Prelims (official provisional key with remarks)", "path": "01_Previous_Year_Papers/Prelims/69th CCE 2023 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "Administration, prashastis, samantas, science and the timeline follow the NCERT books listed (pages shown). King-by-king details (Chandragupta I's Licchavi marriage, Samudragupta's veena coins, V.A. Smith's 'Napoleon', Chandragupta II's Shaka victory, Mehrauli pillar, Skandagupta and the Hunas, Deogarh temple, Ajanta) are standard textbook facts added for the exam and marked. A birth-date conflict for Aryabhata is flagged. Explanations and practice questions are written for this platform. December 2026 expansion: divisions and officials (NCERT Class 9 Ch. 5), scientists (Knowledge Traditions Ch. 5) checked; the order of kings is standard (added).",
  "intro": {
    "about": "The Guptas, rising from Magadha around 320 CE, built the largest empire of north India after the Mauryas (320–550 CE). Their age saw new forms of administration based on samantas, the praise-poems called prashastis, great Sanskrit literature, major advances in astronomy and mathematics (Aryabhata worked at Kusumapura – Patna), and classic art at Ajanta, Sarnath and Deogarh.",
    "why": "BPSC Prelims regularly asks about Gupta kings, the Prayaga Prashasti, Fa-Hien, Kalidasa, Aryabhata and other scholars (69th CCE asked Charaka–Brahmagupta–Varahamihira–Vishakhadatta matching, Meghavarman's mission to Samudragupta, Fa-Hien/Hiuen Tsang and Ajanta's Padmapani). Mains GS-1 often asks whether the Gupta period was a 'Golden Age'.",
    "outcomes": [
      "Give the Gupta timeline and main rulers",
      "Explain how historians use prashastis like the Prayaga Prashasti – and their limits",
      "Describe Gupta administration: samantas, mantri, sandhivigrahika, kumaramatyas, bhukti–vishaya, district boards",
      "Explain the contributions of Aryabhata, Varahamihira, Brahmagupta and Bhaskara I",
      "Name key works of literature and art of the period",
      "Connect the Guptas to Bihar and judge the 'Golden Age' label"
    ]
  },
  "topics": [
    {
      "id": "timeline",
      "title": "1. Rise of the Guptas",
      "source": "NCERT Class 9 Ch. 5 timeline (pp. 108–110); king details from standard textbooks",
      "blocks": [
        { "t": "timeline", "items": [
          ["320–550 CE", "Gupta Empire (NCERT Class 9)"],
          ["c. 319–320 CE", "Chandragupta I; Gupta era begins; marriage to the Licchavi princess Kumaradevi (standard)"],
          ["c. 335–375 CE", "Samudragupta – conquests recorded in the Prayaga Prashasti"],
          ["300–400 CE", "Faxian's (Fa-Hien's) visit; Kalidasa (NCERT Class 9 timeline)"],
          ["c. 375–415 CE", "Chandragupta II 'Vikramaditya' – defeats the Western Shakas (standard)"],
          ["427 CE", "Nalanda established (NCERT Class 9 timeline) – under Kumaragupta I"],
          ["5th century", "Skandagupta repairs the Sudarshana lake and resists the Hunas"],
          ["500 CE", "Aryabhata (NCERT Class 9 timeline)"]
        ] },
        { "t": "flow", "title": "Main Gupta rulers in order", "nodes": [
          { "id": "n0", "text": "Chandragupta I (c. 319–320 CE): Gupta era; marries Licchavi princess Kumaradevi", "kind": "start" },
          { "id": "n1", "text": "Samudragupta: conquests in the Prayaga Prashasti" },
          { "id": "n2", "text": "Chandragupta II 'Vikramaditya': Faxian's visit, Kalidasa" },
          { "id": "n3", "text": "Kumaragupta I: Nalanda founded" },
          { "id": "n4", "text": "Skandagupta: faces the Hunas; repairs the Sudarshana lake" },
          { "id": "n5", "text": "Decline; empire breaks up by about 550 CE", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"],
          ["n4", "n5"]
        ], "caption": "NCERT Class 9 timeline and Themes I, Ch. 2; order of kings from standard textbooks (added)." },
        { "t": "callout", "kind": "bihar", "title": "Bihar link", "text": "The Guptas rose in Magadha with Pataliputra as a key centre; Chandragupta I's queen Kumaradevi was a Licchavi (Vaishali) princess; Aryabhata worked at Kusumapura (Pataliputra); Nalanda was founded under Kumaragupta I." },
        { "t": "callout", "kind": "exam", "title": "BPSC asked (69th CCE, Q79)", "text": "Meghavarman, ruler of Sri Lanka, sent an emissary to Samudragupta for permission to build a Buddhist monastery at Bodh Gaya (official key with remark)." }
      ]
    },
    {
      "id": "prashasti",
      "title": "2. Prashastis: the Prayaga Prashasti of Samudragupta",
      "source": "NCERT Themes I Ch. 2, pp. 36–37",
      "blocks": [
        { "t": "p", "text": "Gupta history has been reconstructed from literature, coins and inscriptions, including prashastis – poems in praise of kings and patrons composed by poets. Historians try to extract facts from them, but their composers and readers valued them as poetry rather than literal truth." },
        { "t": "p", "text": "The Prayaga Prashasti (Allahabad Pillar Inscription) was composed in Sanskrit by Harishena, court poet of Samudragupta, 'arguably the most powerful of the Gupta rulers' (c. 4th century CE). It calls him without an antagonist on earth, equal to Kubera, Varuna, Indra and Yama, compassionate and a giver of hundreds of thousands of cows." },
        { "t": "callout", "kind": "fact", "title": "Added from standard textbooks", "text": "The prashasti is inscribed on an earlier Ashokan pillar at Allahabad. Samudragupta's 'veena-player' gold coins show his love of music. Historian V. A. Smith called him the 'Napoleon of India'." },
        { "t": "terms", "items": [
          ["Prashasti", "Sanskrit poem in praise of a king or patron"],
          ["Samanta", "Local magnate who maintained himself from local resources, paid homage and gave military support to the ruler"]
        ] }
      ]
    },
    {
      "id": "administration",
      "title": "3. How the Gupta empire was run",
      "source": "NCERT Themes I Ch. 2, p. 36; Class 9 Ch. 5, pp. 111–112",
      "blocks": [
        { "t": "p", "text": "By the fourth century larger states like the Gupta Empire depended on samantas – men who maintained themselves through local resources including land. They offered homage and military support to the ruler. Powerful samantas could become kings; weak rulers could be reduced to subordinates." },
        { "t": "p", "text": "Between about 300 and 800 CE power was decentralised: kingdoms were divided into provinces (bhuktis in the north), divisions (vishaya or bhoga), districts and groups of villages (vithis), with villages at the bottom." },
        { "t": "tree", "title": "Gupta territorial divisions (c. 300–800 CE)", "root": { "text": "Kingdom", "note": "power shared with samantas", "children": [{ "text": "Bhukti", "note": "province", "children": [{ "text": "Vishaya or bhoga", "note": "division", "children": [{ "text": "District", "children": [{ "text": "Vithi", "note": "group of villages", "children": [{ "text": "Village" }] }] }] }] }] }, "caption": "NCERT Class 9, Ch. 5, pp. 111–112." },
        { "t": "list", "items": [
          "The Guptas kept much of the older administration: the mantri headed civil administration; other key officers were the commander-in-chief, the general and the chief of the palace guards.",
          "A new minister of peace and war – sandhivigrahika – was introduced in the Gupta period.",
          "Kautilya's amatyas grew into a wider category including kumaramatyas, administrators at local or provincial level.",
          "The Damodarpur copper plates (time of Kumaragupta I) show the district office had five members: the head district officer, the chief banker, the chief caravan trader, the chief artisan and the chief of revenue collection."
        ] },
        { "t": "tree", "title": "Gupta officials", "root": { "text": "King", "children": [{ "text": "Mantri", "note": "head of civil administration" }, { "text": "Sandhivigrahika", "note": "new minister of peace and war" }, { "text": "Commander-in-chief and general", "note": "army" }, { "text": "Kumaramatyas", "note": "local and provincial administrators" }, { "text": "District boards", "note": "with bankers, merchants and artisans" }] }, "caption": "NCERT Class 9, Ch. 5 and Themes I, Ch. 2." },
        { "t": "callout", "kind": "fact", "title": "Women in governance (NCERT Class 9, p. 123)", "text": "Prabhavati Gupta, daughter of Chandragupta II, ruled as regent of the Vakataka kingdom and issued land grants in her own name. Gupta–Vakataka literature shows highly educated women skilled in the arts." },
        { "t": "hinglish", "text": "Gupta prashasan: samant (sthaniya shaktishali log), sandhivigrahika (yuddh-shanti mantri), kumaramatya (sthaniya adhikari), aur zile ki board mein banker, vyapari, karigar bhi." }
      ]
    },
    {
      "id": "science",
      "title": "4. Science: astronomy and mathematics",
      "source": "NCERT Knowledge Traditions Ch. 5, pp. 88–89; Ch. 6 (dates)",
      "blocks": [
        { "t": "table", "head": ["Scholar", "Contribution (NCERT Knowledge Traditions)"], "rows": [
          ["Aryabhata", "Celestial sphere; earth is spherical and rotates on its axis (explains day and night and the daily motion of stars); value of pi to four decimals – 3.1416; method of writing large numbers with letters; India's first satellite named after him"],
          ["Varahamihira", "Contemporary of Aryabhata; compiled five astronomical systems in the Panchasiddhantika; compendium Brihatsamhita; considered the Suryasiddhanta the best; credited with the precession of the equinoxes (50.32 seconds of arc a year)"],
          ["Bhaskara I (b. 600 CE)", "Commented on the Aryabhatiya; positional value system for large numbers; introduced the circle symbol for zero; India's second satellite named after him"],
          ["Brahmagupta (7th century)", "First to treat zero as a number; rules for positive ('fortune') and negative ('debt') numbers; √10 as approximation of pi; quadratic equations; Brahmagupta formula; Brahmasphutasiddhanta"]
        ] },
        { "t": "cards", "items": [
          { "icon": "🌍", "title": "Aryabhata", "text": "Earth rotates on its axis; pi = 3.1416; worked at Kusumapura." },
          { "icon": "🔭", "title": "Varahamihira", "text": "Panchasiddhantika: five astronomical systems." },
          { "icon": "0️⃣", "title": "Brahmagupta", "text": "Rules for zero as a number." }
        ] },
        { "t": "callout", "kind": "warn", "title": "Date conflict – flagged", "text": "NCERT Knowledge Traditions Ch. 6 says Aryabhata was born in 496 CE; most textbooks give 476 CE and say he wrote the Aryabhatiya in 499 CE at Kusumapura at age 23. NCERT Class 9's timeline simply places him at 500 CE. Use 476 CE / 499 CE in exams unless options suggest otherwise." },
        { "t": "callout", "kind": "exam", "title": "BPSC asked (69th CCE, Q69)", "text": "Charaka – medicine; Brahmagupta – mathematics; Varahamihira – astrology; Vishakhadatta – playwright (Mudrarakshasa) (official key)." },
        { "t": "callout", "kind": "bihar", "title": "Bihar link", "text": "Aryabhata worked at Kusumapura (Pataliputra, Patna). The Aryabhatta Research Institute of Observational Sciences and India's first satellite carry his name (NCERT)." }
      ]
    },
    {
      "id": "culture",
      "title": "5. Literature and art",
      "source": "Standard textbooks (added); NCERT Class 9 timeline for Kalidasa; PYQ remarks",
      "blocks": [
        { "t": "list", "items": [
          "Kalidasa – Abhijnanashakuntalam, Meghaduta, Raghuvamsha, Kumarasambhava (linked with Chandragupta II's court).",
          "Vishakhadatta – Mudrarakshasa (play about Chanakya and Chandragupta Maurya); Shudraka – Mrichchhakatika.",
          "Ajanta caves (Maharashtra) – many paintings of the Gupta–Vakataka age; the Bodhisattva Padmapani mural is in Cave 1 (69th CCE, Q67, official remark).",
          "Dashavatara temple at Deogarh (near Jhansi) – one of the earliest stone temples; Gupta sculpture also at Garhwa (asked in the 70th re-exam).",
          "Sarnath school of Buddha images – plain transparent drapery covering both shoulders, simple halo (NCERT Art I, p. 31).",
          "Mehrauli iron pillar (Delhi) – rust-free iron, attributed to Chandragupta II."
        ] },
        { "t": "callout", "kind": "exam", "title": "BPSC asked (69th CCE, Q68)", "text": "'Fa-Hien visited during Harsha's reign' and 'Hiuen Tsang visited during Chandragupta II's reign' – both wrong (official key: None of the above). Fa-Hien came under Chandragupta II; Hiuen Tsang (Xuanzang) under Harsha (629–645 CE)." }
      ]
    },
    {
      "id": "golden-age",
      "title": "6. Decline and the 'Golden Age' debate",
      "source": "NCERT Themes I Ch. 2 (samantas); decline and debate from standard textbooks",
      "blocks": [
        { "t": "p", "text": "Hun (Huna) invasions in the late 5th–6th centuries drained resources; samantas and provincial rulers grew independent; later rulers were weaker. By about 550 CE the empire had broken into regional kingdoms (Maukharis, Maitrakas, later Harsha)." },
        { "t": "table", "head": ["Why called 'Golden Age'", "Why historians question it"], "rows": [
          ["Political unity of north India under Samudragupta and Chandragupta II", "Power depended on samantas – a decentralised, 'feudal' trend"],
          ["Great Sanskrit literature (Kalidasa)", "Achievements mainly benefited elites"],
          ["Science: Aryabhata, Varahamihira; zero and place value", "Land grants and rigid social hierarchy; position of many women and lower groups limited"],
          ["Art: Ajanta, Sarnath, Deogarh; Nalanda founded", "The label was popular with nationalist historians seeking a glorious past"]
        ] }
      ]
    },
    {
      "id": "traps",
      "title": "7. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'Faxian came under Harsha' → Under Chandragupta II; Xuanzang came under Harsha (69th key).",
          "'Harishena was a scientist' → Court poet who composed the Prayaga Prashasti.",
          "'Sandhivigrahika was a revenue officer' → Minister of peace and war, new in the Gupta period (NCERT).",
          "'Aryabhata said the Earth is flat and still' → Spherical and rotating on its axis (NCERT).",
          "'Prashastis are exact history' → They are praise poems; read them with caution (NCERT).",
          "'Nalanda was founded by Harsha' → Kumaragupta I (Xuanzang, via NCERT); Harsha was a later patron."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC Gupta questions test the order of kings, the Prayaga Prashasti, foreign travellers, scientists and the 'Golden Age' debate in Mains." },
        { "t": "hinglish", "text": "Chandragupta I → Samudragupta → Chandragupta II → Kumaragupta I → Skandagupta. Sandhivigrahika = yuddh-shanti mantri." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Gupta timeline 320–550 CE; Chandragupta I, Samudragupta, Chandragupta II, Kumaragupta I (Nalanda 427 CE), Skandagupta",
      "Prayaga Prashasti – Harishena – Samudragupta; on an Ashokan pillar",
      "Meghavarman (Sri Lanka) → Samudragupta, monastery at Bodh Gaya",
      "Fa-Hien – Chandragupta II; Hiuen Tsang – Harsha",
      "Sandhivigrahika, kumaramatya, bhukti/vishaya; Damodarpur plates",
      "Scholars: Aryabhata (pi 3.1416, earth's rotation), Varahamihira (Panchasiddhantika, Brihatsamhita), Brahmagupta (zero as number), Bhaskara I (circle for zero)",
      "Art: Ajanta (Padmapani, Cave 1), Deogarh, Sarnath school; Mehrauli pillar",
      "Gupta divisions: bhukti (province) → vishaya/bhoga → district → vithi → village (NCERT Class 9).",
      "Order: Chandragupta I, Samudragupta, Chandragupta II, Kumaragupta I, Skandagupta."
    ],
    "mains": [
      "Was the Gupta period a 'Golden Age'? Give a balanced view",
      "Gupta administration and the rise of samantas",
      "Contribution of ancient Indian scientists, with the Bihar connection (Aryabhata)"
    ],
    "pyqIds": ["69thcceprelims-q79", "69thcceprelims-q68", "69thcceprelims-q69", "69thcceprelims-q67", "70thcceprelimsreexam-q33"],
    "note": "70th re-exam Q33 (Deogarh/Garhwa) is real but its official key is not in the library – no answer shown."
  },
  "summary": {
    "points": [
      "Guptas 320–550 CE, rising from Magadha; Chandragupta I married Licchavi Kumaradevi.",
      "Samudragupta – Prayaga Prashasti by Harishena (Sanskrit) on an Ashokan pillar; prashastis are poetry, not literal truth.",
      "Chandragupta II – Fa-Hien's visit; Kalidasa; daughter Prabhavati Gupta was Vakataka regent.",
      "Kumaragupta I – Nalanda (427 CE per NCERT Class 9); Damodarpur plates.",
      "Skandagupta – Sudarshana lake repair; resisted the Hunas.",
      "Administration: samantas; mantri; new sandhivigrahika; kumaramatyas; bhukti–vishaya–vithi–village; district boards with banker, trader, artisan.",
      "Science: Aryabhata (earth rotates, pi 3.1416), Varahamihira, Bhaskara I (circle zero), Brahmagupta (zero as number).",
      "Art and literature: Ajanta, Deogarh, Sarnath school, Kalidasa, Vishakhadatta.",
      "Decline: Hunas, independent samantas, weak successors; 'Golden Age' is debated.",
      "District boards in the Gupta period included bankers, merchants and artisans alongside officials."
    ],
    "dates": [["320 CE", "Gupta era / Chandragupta I"], ["c. 4th century", "Samudragupta; Prayaga Prashasti"], ["300–400 CE", "Fa-Hien, Kalidasa"], ["427 CE", "Nalanda (NCERT Class 9)"], ["476/496 CE", "Aryabhata's birth (standard / NCERT KT)"], ["499 CE", "Aryabhatiya (standard)"], ["550 CE", "End of the Gupta Empire"]],
    "terms": [["Prashasti", "Praise-poem inscription"], ["Samanta", "Local magnate owing homage and military support"], ["Sandhivigrahika", "Minister of peace and war"], ["Kumaramatya", "Local/provincial administrator"], ["Bhukti / Vishaya", "Province / division"], ["Bhukti", "Province in north Indian kingdoms (c. 300–800 CE)"], ["Vithi", "Group of villages"]],
    "memory": ["Kings in order: 'Chandu Sam Chandu Kumar Skand' (Chandragupta I, Samudragupta, Chandragupta II, Kumaragupta I, Skandagupta)", "Pilgrims: Fa-Hien – Gupta (both start with 'F/G' early), Hiuen Tsang – Harsha (both H)", "Zero: Bhaskara drew the circle, Brahmagupta made it a number", "Gupta ki seedhi: Bhukti → Vishaya → Zila → Vithi → Gaon"]
  },
  "practice": [
    { "id": "gupta-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which new office was introduced in the Gupta period according to NCERT Class 9?", "options": ["Mantri", "Senapati", "Sandhivigrahika", "Gramika"], "answer": 2, "explain": "The sandhivigrahika (minister of peace and war) was new in the Gupta period." },
    { "id": "gupta-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "The Prayaga Prashasti was composed by", "options": ["Kalidasa", "Harishena", "Banabhatta", "Ravikirti"], "answer": 1, "explain": "Harishena, court poet of Samudragupta (NCERT Themes I, p. 37)." },
    { "id": "gupta-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "According to the Damodarpur copper plates, which of these sat on the district office board? (Select all that apply)", "options": ["Chief banker", "Chief caravan trader", "Chief artisan", "Chief priest"], "answer": [0, 1, 2], "explain": "Head district officer, chief banker, chief caravan trader, chief artisan, chief of revenue collection – no priest (NCERT Class 9)." },
    { "id": "gupta-p4", "type": "match", "label": "Practice (AI-generated)", "q": "Match the scholar with the contribution:\nA. Aryabhata  B. Brahmagupta  C. Varahamihira  D. Bhaskara I\n1. Zero as a number  2. Circle symbol for zero  3. Earth rotates on its axis  4. Panchasiddhantika", "options": ["A-3, B-1, C-4, D-2", "A-1, B-3, C-4, D-2", "A-3, B-2, C-4, D-1", "A-3, B-1, C-2, D-4"], "answer": 0, "explain": "NCERT Knowledge Traditions Ch. 5, pp. 88–89." },
    { "id": "gupta-p5", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): Historians use prashastis with caution.\nReason (R): Prashastis were composed as poetry in praise of rulers and were not meant as literally true accounts.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT Themes I, pp. 36–37." },
    { "id": "gupta-p6", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Prabhavati Gupta ruled as regent of the Vakataka kingdom and issued land grants in her own name.", "answer": true, "explain": "NCERT Class 9, p. 123." },
    { "id": "gupta-p7", "type": "mcq", "label": "Practice (AI-generated)", "q": "Aryabhata gave the value of pi as", "options": ["3.14", "3.1416", "√10", "22/7"], "answer": 1, "explain": "3.1416, correct to four decimals (NCERT KT p. 88). √10 was Brahmagupta's approximation." },
    { "id": "gupta-p8", "type": "mcq", "label": "Practice (AI-generated)", "q": "Who visited India during the reign of Chandragupta II?", "options": ["Hiuen Tsang", "Fa-Hien", "I-tsing", "Megasthenes"], "answer": 1, "explain": "Fa-Hien (Faxian); see also 69th CCE Q68." },
    { "id": "gupta-p9", "type": "short", "label": "Practice (AI-generated)", "q": "What were samantas and why were they important for the Gupta state? (2–3 lines)", "modelAnswer": "Samantas were local magnates who lived off local resources including land; they paid homage and gave military support to the ruler. The Gupta state depended on them, but powerful samantas could become independent kings, weakening the centre." },
    { "id": "gupta-p10", "type": "mains", "label": "Practice (AI-generated)", "q": "\"The Gupta period was a Golden Age of ancient India.\" Critically examine. (150–200 words)", "points": ["Political unity: Samudragupta, Chandragupta II", "Administration: samantas, sandhivigrahika, district boards with merchants", "Science: Aryabhata (Kusumapura), Varahamihira, Brahmagupta; zero and place value", "Literature and art: Kalidasa, Ajanta, Deogarh, Sarnath; Nalanda", "Limits: decentralisation, land grants, social hierarchy, elite focus; nationalist framing", "Conclusion with Bihar link"] },
    { "id": "gupta-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which Gupta ruler founded Nalanda according to Xuanzang?", "options": ["Chandragupta I", "Samudragupta", "Kumaragupta I", "Skandagupta"], "answer": 2, "explain": "NCERT Art I, Ch. 6 (from Xuanzang)." },
    { "id": "gupta-p12", "type": "mcq", "label": "Practice (AI-generated)", "q": "In the Gupta period, what was a 'bhukti'?", "options": ["A village", "A province", "A tax", "A guild"], "answer": 1, "explain": "NCERT Class 9, Ch. 5." },
    { "id": "gupta-p13", "type": "mcq", "label": "Practice (AI-generated)", "q": "In north India (c. 300–800 CE), what was a group of villages, similar to a modern tahsil, called?", "options": ["Vithi", "Bhukti", "Mandala", "Nadu"], "answer": 0, "explain": "NCERT Class 9, Ch. 5, p. 112." },
    { "id": "gupta-p14", "type": "match", "label": "Practice (AI-generated)", "q": "Match the Gupta ruler with the event:\nA. Chandragupta I  B. Samudragupta  C. Kumaragupta I  D. Skandagupta\n1. Prayaga Prashasti  2. Marriage to Kumaradevi  3. Repair of Sudarshana lake  4. Founding of Nalanda", "options": ["A-2, B-1, C-4, D-3", "A-1, B-2, C-4, D-3", "A-2, B-1, C-3, D-4", "A-2, B-4, C-1, D-3"], "answer": 0, "explain": "From this lesson (NCERT and standard textbooks)." }
  ],
  "flashcards": [
    { "q": "Gupta Empire dates (NCERT Class 9)?", "a": "320–550 CE" },
    { "q": "Composer and subject of the Prayaga Prashasti?", "a": "Harishena · Samudragupta" },
    { "q": "What were samantas?", "a": "Local magnates paying homage and giving military support; could become kings" },
    { "q": "New Gupta minister?", "a": "Sandhivigrahika – minister of peace and war" },
    { "q": "Five members of a Gupta district office (Damodarpur plates)?", "a": "Head district officer, chief banker, chief caravan trader, chief artisan, chief of revenue" },
    { "q": "Gupta provinces and divisions?", "a": "Bhukti (province), vishaya/bhoga (division)" },
    { "q": "Who was Prabhavati Gupta?", "a": "Daughter of Chandragupta II; regent of the Vakataka kingdom" },
    { "q": "Nalanda established (NCERT Class 9 timeline)?", "a": "427 CE" },
    { "q": "Aryabhata's key ideas?", "a": "Earth spherical and rotating; pi = 3.1416; letters for large numbers" },
    { "q": "Varahamihira's works?", "a": "Panchasiddhantika and Brihatsamhita" },
    { "q": "Who first treated zero as a number?", "a": "Brahmagupta (7th century)" },
    { "q": "Who introduced the circle symbol for zero (NCERT)?", "a": "Bhaskara I" },
    { "q": "Meghavarman's mission went to which king?", "a": "Samudragupta (monastery at Bodh Gaya)" },
    { "q": "Bodhisattva Padmapani painting – where?", "a": "Ajanta, Cave 1" },
    { "q": "Vishakhadatta's play?", "a": "Mudrarakshasa" },
    { "q": "Gupta order of kings?", "a": "Chandragupta I, Samudragupta, Chandragupta II, Kumaragupta I, Skandagupta" },
    { "q": "Bhukti?", "a": "Province" },
    { "q": "Vithi?", "a": "Group of villages, like a modern tahsil" },
    { "q": "Who repaired Sudarshana lake in the 5th century?", "a": "Skandagupta" }
  ]
});
