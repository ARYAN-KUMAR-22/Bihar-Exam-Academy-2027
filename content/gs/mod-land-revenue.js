/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/mod-land-revenue.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "mod-land-revenue",
  "subjectId": "history-modern",
  "unitId": "mod-u1",
  "title": "Land revenue and the economic drain",
  "status": "complete",
  "estMinutes": 110,
  "sources": [
    { "label": "NCERT Class 8 – Our Pasts III, Ch. 3 \"Ruling the Countryside\" (book pp. 26–37)", "path": "02_NCERT_Books/English/History/Class 08 - Our Pasts III/Chapter 03.pdf" },
    { "label": "NCERT Class 12 – Themes in Indian History Part III, Ch. 1 \"Colonialism and the Countryside\" (book pp. 227–253)", "path": "02_NCERT_Books/English/History/Class 12 - Themes in Indian History-III/Chapter 01.pdf" },
    { "label": "NCERT Class 8 (new) – Exploring Society Part I, Ch. 4 \"The Colonial Era in India\" (book pp. 95–104, 107–108)", "path": "02_NCERT_Books/English/Social Science/Class 08 - Exploring Society India and Beyond Part-I/Chapter 04.pdf" },
    { "label": "BPSC 70th CCE re-exam (no official key)", "path": "01_Previous_Year_Papers/Prelims/70th CCE 2024 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "Sections follow the NCERT chapters with pages shown. The spread of each settlement as a share of British India, the Deccan Agriculturists' Relief Act (1879), the Indigo Commission year and Dinabandhu Mitra's Nil Darpan, and the details of the drain theory beyond NCERT are standard textbook facts, added and marked. No PYQ answers are marked because the 70th re-exam has no official key. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NCERT Our Pasts III Ch. 3 and Themes III Chs. 9–10 as cited in this lesson; drain channels and the Relief Act are from standard textbooks, as marked.",
  "intro": {
    "about": "After the Diwani (1765) the Company had to decide how to collect land revenue. It tried three systems: the Permanent Settlement with zamindars in Bengal and Bihar (1793), the mahalwari settlement with village headmen in the North Western Provinces (1822), and the ryotwari settlement directly with peasants in Madras and Bombay. All aimed at maximum revenue; most pushed peasants into debt. The Company also forced cash crops such as indigo, leading to the Blue Rebellion (1859) and later Champaran (1917). Indian thinkers like Dadabhai Naoroji showed how wealth was 'drained' to Britain.",
    "why": "A core BPSC topic with a strong Bihar angle: the Permanent Settlement covered Bihar, indigo planters moved to Bihar after 1860, and Champaran began Gandhi's work in India. BPSC 70th re-exam asked who introduced the Permanent Settlement and who wrote 'Poverty and Un-British Rule in India'. Mains asks about the effects of colonial land policy and the drain theory.",
    "outcomes": [
      "Explain the Permanent Settlement, its aims and its problems",
      "Describe the rise of jotedars and how zamindars resisted",
      "Compare the Permanent, mahalwari and ryotwari systems",
      "Explain the Deccan riots of 1875 and peasant indebtedness",
      "Describe the indigo system and the Blue Rebellion and its link to Champaran",
      "Explain the drain of wealth, deindustrialisation and colonial famines"
    ]
  },
  "topics": [
    {
      "id": "permanent",
      "title": "1. The Permanent Settlement (1793)",
      "source": "NCERT Our Pasts III Ch. 3, pp. 27–29; Themes III Ch. 1, pp. 228–233",
      "blocks": [
        { "t": "p", "text": "After the Diwani the Company wanted maximum revenue but set up no regular system. Artisans fled villages, peasants could not pay, and the 1770 famine killed ten million people in Bengal (Our Pasts III p. 27). After two decades of debate the Company introduced the Permanent Settlement in 1793, when Charles Cornwallis was Governor-General (p. 28)." },
        { "t": "list", "items": [
          "Rajas and taluqdars were recognised as zamindars; they collected rent from peasants and paid revenue to the Company (Our Pasts III p. 28).",
          "The revenue was fixed permanently – never to be increased – so that the Company had a regular income and zamindars would invest in improving land (p. 28).",
          "In this system the zamindar was not a landowner in the village but a revenue collector of the state; a zamindari could have up to 400 villages (Themes III p. 229).",
          "Sunset Law: if payment did not arrive by sunset of the fixed date, the zamindari could be auctioned (Themes III p. 230)."
        ] },
        { "t": "flow", "title": "How the Sunset Law worked", "nodes": [
          { "id": "n0", "text": "Revenue fixed permanently in 1793", "kind": "start" },
          { "id": "n1", "text": "Zamindar collects rent from ryots" },
          { "id": "n2", "text": "Payment due by sunset of the fixed date" },
          { "id": "n3", "text": "If late, the zamindari is auctioned" },
          { "id": "n4", "text": "Many zamindars buy back through benami sales", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Themes III pp. 228–233." },
        { "t": "table", "head": ["Why zamindars defaulted (Themes III pp. 229–230)"], "rows": [
          ["The initial demand was set very high, because it could never be raised later"],
          ["It was imposed in the 1790s when agricultural prices were low"],
          ["Revenue was fixed regardless of the harvest and had to be paid punctually (Sunset Law)"],
          ["Zamindars lost their troops, customs duties, courts and police; the Collector became the new centre of power"],
          ["Jotedars and ryots delayed rent; in Burdwan alone 30,000 suits for arrears were pending in 1798"]
        ] },
        { "t": "p", "text": "Over 75% of zamindaris changed hands after the Settlement (Themes III p. 228). Zamindars fought back with fictitious (benami) sales: the Raja of Burdwan transferred estates to his mother and had his agents buy and re-buy at auctions; in 1797 over 95% of the sale of his estates was fictitious. Four big zamindaris made benami purchases worth Rs 30 lakh between 1793 and 1801 (pp. 228, 232–233). After about 1810 prices rose, zamindars' incomes grew and the Company could claim none of it (Our Pasts III p. 28)." },
        { "t": "callout", "kind": "fact", "title": "Jotedars – the real village power", "text": "In north Bengal (Buchanan's Dinajpur survey), rich peasants called jotedars held thousands of acres, controlled trade and moneylending and used sharecroppers (adhiyars or bargadars) who gave half the produce. Living in the villages, they were more powerful there than the town-dwelling zamindars, delayed revenue and often bought auctioned estates. Elsewhere they were called haoladars, gantidars or mandals. The zamindars finally collapsed only in the Depression of the 1930s (Themes III pp. 231, 233)." },
        { "t": "callout", "kind": "fact", "title": "The Fifth Report (1813)", "text": "The fifth of a series of reports on the Company submitted to the British Parliament in 1813 – 1,002 pages, 800+ of appendices. Historians use it heavily, but it exaggerated the collapse of zamindari power (Themes III pp. 233–235)." },
        { "t": "callout", "kind": "bihar", "title": "Bihar and the Permanent Settlement", "text": "The Diwani covered Bengal, Bihar and Orissa (Our Pasts III p. 26), so the Permanent Settlement also applied to Bihar. Added from standard textbooks: it covered roughly a fifth of British India – Bengal, Bihar, Orissa and Banaras – and it was abolished after Independence by the Bihar Land Reforms Act, 1950, one of the first zamindari abolition laws." },
        { "t": "hinglish", "text": "Permanent Settlement 1793 = Cornwallis; zamindar se samjhauta, lagaan hamesha ke liye tay; 'Sunset Law' – shaam tak paisa nahi to zamindari neelam." }
      ]
    },
    {
      "id": "mahal-ryot",
      "title": "2. Mahalwari and ryotwari settlements",
      "source": "NCERT Our Pasts III Ch. 3, pp. 29–30; Themes III Ch. 1, pp. 247–248",
      "blocks": [
        { "t": "table", "head": ["", "Permanent (zamindari)", "Mahalwari", "Ryotwari"], "rows": [
          ["Year / author", "1793, Cornwallis", "1822, Holt Mackenzie", "Captain Alexander Read, then Thomas Munro (Governor of Madras 1819–26); Bombay Deccan in the 1820s"],
          ["Area", "Bengal, Bihar, Orissa", "North Western Provinces (mostly today's UP)", "South India (Madras); Bombay Deccan"],
          ["Settled with", "Zamindar", "Village headman, for the whole village (mahal)", "Individual cultivator (ryot)"],
          ["Revenue", "Fixed permanently", "Revised periodically", "Not permanent; Bombay lands resurveyed every 30 years"],
          ["Idea behind it", "Create improving landlords loyal to the Company", "Village was an important social institution to be preserved", "No traditional zamindars in the south; British as 'paternal' protectors"]
        ], "caption": "NCERT Our Pasts III pp. 28–30; Themes III pp. 247–248" },
        { "t": "tree", "title": "Three land revenue systems", "root": { "text": "British land revenue", "children": [{ "text": "Permanent Settlement", "note": "1793, Cornwallis; with zamindars; Bengal, Bihar, Orissa" }, { "text": "Mahalwari", "note": "1822, Holt Mackenzie; with the village; North Western Provinces" }, { "text": "Ryotwari", "note": "Read and Munro; with the ryot; Madras, Bombay Deccan" }] }, "caption": "From the table below (NCERT Our Pasts III and Themes III)." },
        { "t": "p", "text": "Why not extend the Permanent Settlement? After 1810 prices rose but the state got no share of the larger income, and officials influenced by the economist David Ricardo thought landowners should get only the 'average rent' and the state should tax the surplus; Bengal's zamindars seemed to have become idle rentiers (Themes III p. 247)." },
        { "t": "p", "text": "All was not well: revenue officials fixed demands too high; peasants could not pay, ryots fled and villages became deserted. The new systems did not turn peasants into rich farmers (Our Pasts III p. 30)." },
        { "t": "callout", "kind": "warn", "title": "Note on 'Holt Mackenzie'", "text": "The BPSC 70th re-exam spelt the name 'Holt Mackengie' in an option for the Permanent Settlement question. NCERT links Holt Mackenzie with the mahalwari system (1822), and Cornwallis with the Permanent Settlement (1793). That paper has no official key, so the PYQ bank marks no answer." },
        { "t": "hinglish", "text": "Teen vyavastha: Zamindari (Cornwallis, Bengal-Bihar), Mahalwari (Holt Mackenzie, UP, gaon), Ryotwari (Munro, Madras, kisan)." }
      ]
    },
    {
      "id": "deccan",
      "title": "3. The Deccan: debt, cotton and the riots of 1875",
      "source": "NCERT Themes III Ch. 1, pp. 246–253",
      "blocks": [
        { "t": "list", "items": [
          "The first Bombay Deccan settlement (1820s) demanded so much that peasants deserted villages; collectors seized crops and fined whole villages (p. 248).",
          "After 1832 prices fell for over 15 years; the famine of 1832–34 killed one-third of the Deccan's cattle and half its people; peasants borrowed from moneylenders (sahukars) even for daily needs (p. 248).",
          "Cotton boom: before the 1860s three-fourths of Britain's raw cotton came from America. The Cotton Supply Association was founded in 1857; when the American Civil War (1861) cut supplies, Bombay merchants advanced money to grow cotton. Between 1860 and 1864 Deccan cotton acreage doubled; by 1862 over 90% of Britain's cotton imports came from India (pp. 249–251).",
          "When the war ended (1865) American cotton returned; sahukars stopped credit and demanded repayment, while the new settlement raised revenue by 50–100% (p. 252).",
          "The customary norm that interest could not exceed the principal broke down – one moneylender charged Rs 2,000 interest on a Rs 100 loan. The 1859 Limitation Law (bonds valid only three years) was evaded by making ryots sign fresh bonds (pp. 253)."
        ] },
        { "t": "flow", "title": "The road to the Deccan riots", "nodes": [
          { "id": "n0", "text": "1820s: very high revenue; villages deserted", "kind": "start" },
          { "id": "n1", "text": "1832–34: famine; peasants borrow from moneylenders" },
          { "id": "n2", "text": "1861–65: American Civil War; cotton boom" },
          { "id": "n3", "text": "1865: boom ends; credit stops, revenue raised" },
          { "id": "n4", "text": "12 May 1875: ryots at Supa burn account books" },
          { "id": "n5", "text": "Deccan Riots Commission; Relief Act 1879", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"],
          ["n4", "n5"]
        ], "caption": "NCERT Themes III pp. 246–253; Relief Act from the note below." },
        { "t": "p", "text": "On 12 May 1875 ryots at Supa in Poona district attacked shopkeepers and moneylenders, seized and burnt their account books (bahi khatas) and debt bonds, and looted grain shops. The revolt spread to Ahmednagar, over 6,500 sq km and more than thirty villages. Officials saw 'the spectre of 1857'; 951 people were arrested. The government set up the Deccan Riots Commission to enquire into the causes; its records preserve the ryots' petitions (pp. 246–247, 252–253). Added from standard textbooks: its report was presented to the British Parliament in 1878." },
        { "t": "callout", "kind": "source", "title": "Added from standard textbooks", "text": "The Deccan Agriculturists' Relief Act (1879) followed, protecting peasants against the seizure of land for debt." },
        { "t": "hinglish", "text": "Deccan danga 1875 = Supa (Pune) me kisanon ne sahukaron ke khate (bahi khata) jalaye. Wajah: lagaan + karz + cotton boom ka ant." }
      ]
    },
    {
      "id": "indigo",
      "title": "4. Indigo, the Blue Rebellion and the road to Champaran",
      "source": "NCERT Our Pasts III Ch. 3, pp. 30–37; Class 8 (new) Ch. 4, pp. 107–108",
      "blocks": [
        { "t": "p", "text": "The Company also wanted the crops Europe needed: opium and indigo first, and later jute in Bengal, tea in Assam, sugarcane in UP, wheat in Punjab, cotton in Maharashtra and Punjab, rice in Madras (Our Pasts III p. 30). Britain's industrialisation created huge demand for indigo dye, and Caribbean supplies collapsed after the slave revolt in St Domingue (1791). Indian indigo rose from about 30% of Britain's imports in 1788 to 95% in 1810 (pp. 31–32)." },
        { "t": "bars", "title": "Indian indigo's share of Britain's imports", "unit": "%", "items": [
          { "label": "1788", "parts": [["Share", 30]], "note": "about 30%" },
          { "label": "1810", "parts": [["Share", 95]], "note": "95%" }
        ], "caption": "NCERT Our Pasts III pp. 31–32." },
        { "t": "table", "head": ["System", "How it worked (NCERT pp. 32–35)"], "rows": [
          ["Nij", "Planter grew indigo on land he directly controlled, with hired labour – hard to expand (fertile land was scattered and labour and ploughs were busy with rice); under 25% of indigo land"],
          ["Ryoti", "Ryots signed a contract (satta) and took cash advances; they had to grow indigo on at least 25% of their holding; low prices and endless loans; indigo exhausted the best rice soils"]
        ] },
        { "t": "p", "text": "In March 1859 thousands of ryots in Bengal refused to grow indigo, stopped paying rent, attacked factories and boycotted the planters' agents (gomasthas) and lathiyals. Zamindars and headmen supported them; the magistrate Ashley Eden's notice at Barasat was read as government support; Calcutta intellectuals publicised the misery. The Indigo Commission held the planters guilty and said ryots could refuse indigo in future. One cultivator, Hadji Mulla, told it, 'I would rather beg than sow indigo' (Our Pasts III pp. 35–36)." },
        { "t": "flow", "title": "The Indigo Revolt and after", "nodes": [
          { "id": "n0", "text": "Mar 1859: Bengal ryots refuse to grow indigo", "kind": "start" },
          { "id": "n1", "text": "Factories attacked; rent stopped; agents boycotted" },
          { "id": "n2", "text": "1860: Indigo Commission holds planters guilty" },
          { "id": "n3", "text": "Indigo collapses in Bengal; planters move to Bihar" },
          { "id": "n4", "text": "1917: Champaran Satyagraha", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Our Pasts III pp. 35–37." },
        { "t": "callout", "kind": "bihar", "title": "Indigo moves to Bihar", "text": "After the revolt indigo production collapsed in Bengal, and the planters shifted to Bihar. Synthetic dyes hurt the trade in the late 19th century, but planters still expanded. When Gandhi returned from South Africa, a peasant from Bihar persuaded him to visit Champaran; his visit in 1917 began the Champaran movement against the indigo planters (Our Pasts III p. 37). Added from standard textbooks: the peasant was Raj Kumar Shukla, and the system there was 'tinkathia' – indigo on 3 of every 20 kathas of land." },
        { "t": "callout", "kind": "warn", "title": "Dates differ", "text": "Our Pasts III dates the rebellion from March 1859 and the Commission's hearings to 1860. The new Class 8 book (p. 107) calls it the Indigo Revolt of 1859–1862. Added from standard textbooks: the Indigo Commission was set up in 1860, and Dinabandhu Mitra's play Nil Darpan (1860) exposed the planters." },
        { "t": "hinglish", "text": "Neel vidroh 1859 (Bengal) → planter Bihar aaye → 1917 Champaran me Gandhi. Tinkathia = 20 me se 3 katha par neel." }
      ]
    },
    {
      "id": "drain",
      "title": "5. The drain of wealth, deindustrialisation and famines",
      "source": "NCERT Class 8 (new) Ch. 4, pp. 95–104",
      "blocks": [
        { "t": "list", "items": [
          "Drain: soon after Plassey, Bengal's wealth flowed to London; the American historian Brooks Adams (1895) linked it to the start of Britain's Industrial Revolution around 1760 (p. 97).",
          "Dadabhai Naoroji – the first Indian elected to the British House of Commons (1892) – compiled the estimates of the drain in Poverty and Un-British Rule in India (1901); R.C. Dutt did the same in his Economic History of India (p. 98).",
          "Utsa Patnaik's recent estimate for 1765–1938: about 45 trillion US dollars in today's value. Wealth was extracted through taxes and by charging Indians for railways, the telegraph and even wars (p. 98).",
          "Deindustrialisation: heavy duties on Indian textiles in Britain, minimal tariffs on British goods in India and British control of shipping ruined Indian weavers. Bentinck (1834): 'The bones of the cotton weavers are bleaching the plains of India.' India's share of world GDP fell to about 5% by Independence (p. 100).",
          "Railways were built mainly to carry raw materials to ports and British goods inland, and to move troops, and were paid for by Indian taxes – 'Indians funded their own subjugation' (pp. 103–104).",
          "Famines: 1770–72 Bengal (about 10 million dead, land tax even raised); the Great Famine of 1876–78 (up to 8 million dead) while Lord Lytton refused to interfere with food prices and held a lavish Delhi durbar; total famine deaths under British rule estimated at 50–100 million (pp. 95–97)."
        ] },
        { "t": "callout", "kind": "source", "title": "Added from standard textbooks", "text": "Channels of the drain identified by Naoroji: 'home charges' (salaries, pensions and costs of the India Office in London), interest on the public debt, guaranteed interest on railway capital, profits of British firms, and the unequal 'export surplus' paid for by Indian revenue. He estimated the annual drain at about £12 million (later revised upward)." },
        { "t": "tree", "title": "Naoroji's channels of the drain", "root": { "text": "Drain of wealth", "note": "about £12 million a year (Naoroji's early estimate)", "children": [{ "text": "Home charges", "note": "salaries, pensions, India Office costs" }, { "text": "Interest on public debt" }, { "text": "Guaranteed interest on railway capital" }, { "text": "Profits of British firms" }, { "text": "Export surplus paid by Indian revenue" }] }, "caption": "From the note below (standard textbooks)." },
        { "t": "callout", "kind": "exam", "title": "BPSC 70th re-exam (no official key)", "text": "Asked who published 'Poverty and Un-British Rule in India' in 1901 – NCERT names Dadabhai Naoroji (new Class 8 p. 98). That paper's key is not in the library, so the PYQ bank shows no answer." },
        { "t": "hinglish", "text": "Drain theory = Dadabhai Naoroji ('Poverty and Un-British Rule', 1901) + R.C. Dutt ('Economic History of India'). Bharat ka paisa England, Bharat ke julahe barbaad." }
      ]
    },
    {
      "id": "traps",
      "title": "6. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'Permanent Settlement was by Thomas Munro' → Cornwallis, 1793; Munro is linked to ryotwari.",
          "'Holt Mackenzie made the Permanent Settlement' → He devised mahalwari, 1822 (NCERT).",
          "'Zamindars owned the villages' → They were revenue collectors of the state (Themes III).",
          "'Indigo Revolt began in Bihar' → In Bengal, 1859; planters later moved to Bihar.",
          "'Deccan riots began in 1857' → 12 May 1875 at Supa, Poona district.",
          "'Poverty and Un-British Rule was by R.C. Dutt' → Dadabhai Naoroji (NCERT)."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks who made which settlement, its region, the Sunset Law, the Indigo Revolt and the drain theory." },
        { "t": "hinglish", "text": "Permanent = Cornwallis 1793 zamindar; Mahalwari = Holt Mackenzie 1822 gaon; Ryotwari = Read-Munro kisan." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Permanent Settlement 1793, Cornwallis; Sunset Law; benami sales; jotedars; Fifth Report 1813",
      "Mahalwari 1822, Holt Mackenzie, NW Provinces; village headman",
      "Ryotwari: Alexander Read, Thomas Munro (Madras); Bombay Deccan, 30-year resurvey",
      "Deccan riots 1875 (Supa, Poona); cotton boom 1860–64; Limitation Law 1859",
      "Indigo: nij and ryoti; satta; Blue Rebellion 1859; Indigo Commission; Nil Darpan",
      "Champaran 1917; tinkathia",
      "Drain: Naoroji (1901), R.C. Dutt; Bentinck's 'bones of the cotton weavers'; famines 1770, 1876–78",
      "Indian indigo rose from about 30% (1788) to 95% (1810) of Britain's imports (NCERT).",
      "Deccan riots: Supa, 12 May 1875; Deccan Agriculturists' Relief Act 1879 (added)."
    ],
    "mains": [
      "Compare the Permanent, mahalwari and ryotwari settlements and their effects on peasants.",
      "Explain the drain of wealth theory. How did it shape early Indian nationalism?",
      "How did the indigo system lead to the Blue Rebellion and later to Champaran?",
      "'Colonial land revenue policy pushed Indian peasants into debt.' Discuss with reference to the Deccan."
    ],
    "pyqIds": ["70thcceprelimsreexam-q119", "70thcceprelimsreexam-q23"],
    "note": "Both linked questions are from the 70th re-exam, whose official key is not in the library, so no answers are marked. NCERT links the Permanent Settlement with Cornwallis and 'Poverty and Un-British Rule in India' with Dadabhai Naoroji."
  },
  "summary": {
    "points": [
      "1765 Diwani → revenue squeeze → 1770 famine.",
      "1793 Permanent Settlement (Cornwallis): zamindars, fixed revenue, Sunset Law; Bengal–Bihar–Orissa.",
      "Many zamindaris auctioned; benami sales; jotedars rose in the villages.",
      "1822 mahalwari (Holt Mackenzie) with village headmen; ryotwari (Read, Munro) with ryots.",
      "Deccan: high revenue, debt, cotton boom and bust, riots of 1875.",
      "Indigo: ryoti system with satta; Blue Rebellion 1859; planters moved to Bihar; Champaran 1917.",
      "Drain (Naoroji, Dutt), deindustrialisation, railways paid by Indians, massive famines.",
      "The Permanent Settlement fixed revenue but not prices, so after 1810 the gains went to zamindars, not the state."
    ],
    "dates": [["1765", "Diwani"], ["1770", "Bengal famine"], ["1793", "Permanent Settlement"], ["1813", "Fifth Report"], ["1822", "Mahalwari settlement"], ["1832–34", "Deccan famine"], ["1859", "Blue Rebellion; Limitation Law"], ["1861–65", "American Civil War – cotton boom"], ["1875", "Deccan riots"], ["1876–78", "Great Famine"], ["1901", "Poverty and Un-British Rule in India"], ["1917", "Champaran"]],
    "terms": [["Taluqdar", "Holder of a taluq (territorial unit)"], ["Jotedar", "Rich peasant of north Bengal"], ["Benami", "Transaction in a fictitious name"], ["Lathyal", "Zamindar's or planter's strongman"], ["Mahal", "Revenue estate – a village or group of villages"], ["Ryot", "Peasant (raiyat)"], ["Nij / ryoti", "Indigo on planter's land / on ryot's land"], ["Satta", "Indigo contract"], ["Sahukar", "Moneylender"], ["Rentier", "Person living on rent"], ["Benami", "Purchase in someone else's name"]],
    "memory": ["'93-22-20s': Permanent, Mahalwari, Ryotwari", "Zamindari = Cornwallis; Mahal = Mackenzie; Ryot = Read + Munro", "Indigo: 1859 Bengal → 1917 Bihar", "P-M-R: Permanent (zamindar), Mahalwari (mahal/gaon), Ryotwari (ryot)"]
  },
  "practice": [
    { "id": "modlr-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "Under the mahalwari settlement, revenue was collected through", "options": ["The zamindar", "The village headman", "The individual ryot", "The jotedar"], "answer": 1, "explain": "Holt Mackenzie's system (1822) made the village headman responsible (NCERT Our Pasts III p. 29)." },
    { "id": "modlr-p2", "type": "multi", "label": "Practice (AI-generated)", "q": "Why did many zamindars fail to pay revenue after 1793? (Select all that apply)", "options": ["The initial demand was very high", "Prices were low in the 1790s", "Revenue had to be paid regardless of the harvest", "The revenue was increased every year"], "answer": [0, 1, 2], "explain": "The revenue was fixed permanently, not increased (NCERT Themes III pp. 229–230)." },
    { "id": "modlr-p3", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. Permanent Settlement  B. Mahalwari  C. Ryotwari  D. Drain theory\n1. Thomas Munro  2. Dadabhai Naoroji  3. Cornwallis  4. Holt Mackenzie", "options": ["A-3, B-4, C-1, D-2", "A-4, B-3, C-1, D-2", "A-3, B-1, C-4, D-2", "A-3, B-4, C-2, D-1"], "answer": 0, "explain": "NCERT Our Pasts III pp. 28–29; new Class 8 p. 98." },
    { "id": "modlr-p4", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): Deccan cotton cultivation expanded rapidly between 1860 and 1864.\nReason (R): The American Civil War cut off Britain's cotton supplies from America.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT Themes III pp. 249–251." },
    { "id": "modlr-p5", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Under the ryoti system of indigo cultivation, the planter grew indigo on his own land with hired labour.", "answer": false, "explain": "That was nij cultivation; under ryoti, ryots grew indigo on their own land under a contract (satta) (Our Pasts III pp. 32–33)." },
    { "id": "modlr-p6", "type": "mcq", "label": "Practice (AI-generated)", "q": "The Deccan riots of 1875 began at Supa in which district?", "options": ["Ahmednagar", "Poona", "Satara", "Nashik"], "answer": 1, "explain": "NCERT Themes III p. 246." },
    { "id": "modlr-p7", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: According to the Sunset Law, a zamindari could be auctioned if the revenue was not paid by sunset of the fixed date.", "answer": true, "explain": "NCERT Themes III p. 230." },
    { "id": "modlr-p8", "type": "mcq", "label": "Practice (AI-generated)", "q": "Rich peasants of north Bengal who weakened zamindari power were called", "options": ["Taluqdars", "Jotedars", "Gomasthas", "Lathyals"], "answer": 1, "explain": "NCERT Themes III p. 231." },
    { "id": "modlr-p9", "type": "short", "label": "Practice (AI-generated)", "q": "Why did the Permanent Settlement not spread beyond Bengal? (2–3 lines)", "modelAnswer": "After 1810 prices rose but the fixed revenue gave the state no share of the higher income; officials influenced by Ricardo wanted to tax surplus income and saw Bengal's zamindars as idle rentiers. So temporary settlements (mahalwari, ryotwari) were used elsewhere (Themes III p. 247)." },
    { "id": "modlr-p10", "type": "mains", "label": "Practice (AI-generated)", "q": "Critically examine the Permanent Settlement and its impact on Bengal and Bihar. (200 words)", "points": ["Context: Diwani, 1770 famine, need for stable revenue", "Features: zamindars, fixed demand, Sunset Law", "Aims: regular revenue, improving landlords, loyal class", "Problems: high demand, auctions, benami sales, no investment", "Peasants: high rents, insecurity, under-ryots; rise of jotedars", "State lost share of rising income → other systems", "Long-term: absentee landlordism; abolition (Bihar 1950)", "Conclusion"] },
    { "id": "modlr-p11", "type": "mains", "label": "Practice (AI-generated)", "q": "Explain the drain of wealth theory and its importance for Indian nationalism. (150–200 words)", "points": ["Meaning: one-sided transfer of wealth without return", "Naoroji (Poverty and Un-British Rule, 1901), R.C. Dutt", "Channels: home charges, interest, profits, railway guarantees", "Effects: poverty, famines, deindustrialisation", "Nationalist impact: economic critique of British rule, swadeshi", "Conclusion"] },
    { "id": "modlr-p12", "type": "match", "label": "Practice (AI-generated)", "q": "Match the system with its author:\nA. Permanent Settlement  B. Mahalwari  C. Ryotwari\n1. Thomas Munro  2. Cornwallis  3. Holt Mackenzie", "options": ["A-2, B-3, C-1", "A-3, B-2, C-1", "A-2, B-1, C-3", "A-1, B-3, C-2"], "answer": 0, "explain": "NCERT Our Pasts III Ch. 3." },
    { "id": "modlr-p13", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Under the Sunset Law a zamindari could be auctioned if revenue was not paid by sunset of the due date.", "answer": true, "explain": "NCERT Themes III p. 230." },
    { "id": "modlr-p14", "type": "mcq", "label": "Practice (AI-generated)", "q": "Where did the Deccan riots begin in 1875?", "options": ["Supa", "Satara", "Ahmednagar town", "Nashik"], "answer": 0, "explain": "NCERT Themes III p. 246." }
  ],
  "flashcards": [
    { "q": "Permanent Settlement – year and Governor-General?", "a": "1793, Cornwallis" },
    { "q": "Sunset Law?", "a": "Zamindari auctioned if revenue not paid by sunset of the due date" },
    { "q": "Who were jotedars?", "a": "Rich peasants of north Bengal who controlled land, trade and loans" },
    { "q": "Fifth Report?", "a": "Report on the Company to the British Parliament, 1813" },
    { "q": "Mahalwari – year and author?", "a": "1822, Holt Mackenzie" },
    { "q": "Ryotwari developed by?", "a": "Alexander Read and Thomas Munro" },
    { "q": "Deccan riots began where and when?", "a": "Supa, Poona district, 12 May 1875" },
    { "q": "Cotton acreage doubled in the Deccan between?", "a": "1860 and 1864" },
    { "q": "Two systems of indigo cultivation?", "a": "Nij and ryoti" },
    { "q": "Indigo contract?", "a": "Satta" },
    { "q": "Blue Rebellion began?", "a": "March 1859, Bengal" },
    { "q": "Where did indigo planters move after 1860?", "a": "Bihar (Champaran)" },
    { "q": "'Poverty and Un-British Rule in India'?", "a": "Dadabhai Naoroji, 1901" },
    { "q": "'The bones of the cotton weavers are bleaching the plains of India' – who?", "a": "William Bentinck, 1834" },
    { "q": "Mahalwari – who and when?", "a": "Holt Mackenzie, 1822" },
    { "q": "Sunset Law?", "a": "Late revenue → zamindari auctioned" },
    { "q": "Deccan riots?", "a": "Supa, 12 May 1875" },
    { "q": "Indigo share of UK imports in 1810?", "a": "95%" }
  ]
});
