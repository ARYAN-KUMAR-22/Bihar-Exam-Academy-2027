/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/sci-health.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "sci-health",
  "subjectId": "science",
  "unitId": "sci-u1",
  "title": "Health and diseases",
  "status": "complete",
  "estMinutes": 80,
  "sources": [
    { "label": "NCERT Class 8 – Curiosity, Ch. 3 \"Health: The Ultimate Treasure\" (pp. 28–45)", "path": "02_NCERT_Books/English/Science/Class 08 - Curiosity/Chapter 03.pdf" },
    { "label": "NCERT Class 8 – Curiosity, Ch. 2 \"The Invisible Living World\" (pp. 8–27)", "path": "02_NCERT_Books/English/Science/Class 08 - Curiosity/Chapter 02.pdf" },
    { "label": "NCERT Class 7 – Curiosity, Ch. 6 \"Adolescence: A Stage of Growth and Change\"", "path": "02_NCERT_Books/English/Science/Class 07 - Curiosity/Chapter 06.pdf" },
    { "label": "NCERT Class 10 – Science, Ch. 6 (hormones, goitre, diabetes)", "path": "02_NCERT_Books/English/Science/Class 10 - Science/Chapter 06.pdf" },
    { "label": "NIOS Geography 316, Lesson 25 \"Environment, Health and Sanitation\"", "path": "07_NIOS_Study_Material/316 Geography/English/Lesson 25 - Lesson-25 (Environment, Health and Sanitation).pdf" },
    { "label": "BPSC 69th and 71st CCE Prelims (keys with remarks)", "path": "01_Previous_Year_Papers/Prelims/71st CCE 2025 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "The WHO definition of health, communicable and non-communicable diseases, the disease table, vectors, immunity, vaccines, Jenner, variolation, Indian vaccine production, antibiotics, Fleming and antibiotic resistance follow NCERT Class 8 Curiosity Ch. 3 (pages shown); microbes follow Ch. 2; sanitation and water-borne diseases follow NIOS Lesson 25. Vitamins, disease-pathogen lists, vaccine platforms, B and T cells, Bihar's kala-azar and AES, and national health programmes are not in these books and are marked 'added'. PYQ answers come only from official BPSC keys; 70th-exam answers are not shown. One official 69th key (COVID vaccines) is flagged as debatable below. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NCERT Class 8 Curiosity Chs. 2–3 and the lesson's own tables.",
  "intro": {
    "about": "Health as WHO defines it; how communicable diseases spread and which microbe causes which disease; nutrition and deficiency diseases; immunity, vaccines and antibiotics; public-health programmes, with Bihar's own disease burden.",
    "why": "BPSC asks 3–6 health questions a year – disease–pathogen pairs, vitamins, vaccines (the COVID-era mRNA and vector questions), parasites and health indicators such as infant mortality.",
    "outcomes": [
      "Classify diseases as communicable or non-communicable and name their causes",
      "Match diseases to pathogens and vectors",
      "List vitamins with deficiency diseases and solubility",
      "Explain how vaccines and antibiotics work, and antibiotic resistance",
      "Recall India's and Bihar's key health programmes and challenges"
    ]
  },
  "topics": [
    {
      "id": "health",
      "title": "1. Health and types of disease",
      "source": "NCERT Cl. 8 Ch. 3, pp. 28–36",
      "blocks": [
        { "t": "p", "text": "WHO defines health as 'a state of complete physical, mental, and social well-being, and not merely the absence of disease' (p. 29). Health depends on lifestyle – diet, exercise, sleep, screen time – and on a clean environment (p. 30)." },
        { "t": "table", "head": ["Type", "Cause and spread", "Examples (NCERT)"], "rows": [
          ["Communicable", "Caused by pathogens; spread person to person through air, water, food, contact or vectors (p. 32)", "Typhoid, dengue, flu, chickenpox, COVID-19"],
          ["Non-communicable", "Not caused by pathogens; linked to lifestyle, diet or environment; now the most common cause of death in India (pp. 32, 35)", "Cancer, diabetes, asthma, high blood pressure"],
          ["Deficiency", "Lack of specific nutrients – also non-communicable (p. 36)", "Scurvy, anaemia, goitre"],
          ["Chronic", "Persists for more than 3 months (p. 36)", "Diabetes, cancer, asthma"]
        ], "caption": "Insects such as mosquitoes and houseflies that carry pathogens are called vectors (p. 33)" },
        { "t": "tree", "title": "Kinds of disease", "root": { "text": "Diseases", "children": [{ "text": "Communicable", "note": "caused by pathogens; spread", "children": [{ "text": "Viral" }, { "text": "Bacterial" }, { "text": "Protozoan" }, { "text": "Worms" }] }, { "text": "Non-communicable", "note": "not spread; lifestyle, diet, environment", "children": [{ "text": "Deficiency", "note": "scurvy, anaemia, goitre" }, { "text": "Chronic", "note": "over 3 months: diabetes, cancer, asthma" }] }] }, "caption": "NCERT Class 8 Curiosity, Ch. 3, pp. 32–36." },
        { "t": "callout", "kind": "fact", "title": "India and diabetes", "text": "NCERT notes that India now has one of the highest numbers of people with diabetes in the world (p. 36); its opening collage cites an ICMR report of more than 100 million diabetics (p. 28)." },
        { "t": "hinglish", "text": "WHO: swasthya = sharirik + mansik + samajik bhalai. Sankramak rog pathogen se; gair-sankramak lifestyle se." }
      ]
    },
    {
      "id": "pathogens",
      "title": "2. Microbes and the diseases they cause",
      "source": "NCERT Cl. 8 Ch. 2–3; added",
      "blocks": [
        { "t": "list", "items": [
          "Viruses are acellular and multiply only inside living cells (Cl. 8 Ch. 2, p. 17).",
          "Useful microbes: yeast and Lactobacillus ferment bread, idli, dosa and curd (p. 21); Rhizobium in legume root nodules fixes nitrogen (p. 22)."
        ] },
        { "t": "table", "head": ["Disease", "Pathogen", "Spread (NCERT Table 3.1, pp. 33–35)"], "rows": [
          ["Common cold, influenza", "Virus", "Air"],
          ["Chickenpox, measles", "Virus", "Air; vaccination prevents"],
          ["Tuberculosis", "Bacteria (lungs)", "Air; BCG vaccine"],
          ["Hepatitis A", "Virus (liver – jaundice)", "Contaminated water and food"],
          ["Cholera, typhoid", "Bacteria (intestine)", "Contaminated water and food"],
          ["Ascariasis", "Roundworm", "Contaminated food, water, soil"],
          ["Malaria", "Protozoan (Plasmodium)", "Female Anopheles mosquito"],
          ["Dengue ('break-bone fever')", "Virus", "Aedes mosquito"]
        ], "caption": "Common communicable diseases" },
        { "t": "tree", "title": "Mosquitoes and what they spread", "root": { "text": "Mosquito vectors", "children": [{ "text": "Anopheles (female)", "note": "malaria" }, { "text": "Culex", "note": "filariasis, Japanese encephalitis" }, { "text": "Aedes", "note": "dengue, chikungunya, Zika" }] }, "caption": "From the tables in this topic (NCERT Table 3.1; added)." },
        { "t": "flow", "title": "How a vector spreads malaria", "nodes": [
          { "id": "n0", "text": "A female Anopheles bites an infected person", "kind": "start" },
          { "id": "n1", "text": "Plasmodium enters the mosquito" },
          { "id": "n2", "text": "The mosquito bites a healthy person" },
          { "id": "n3", "text": "Plasmodium enters the blood and multiplies" },
          { "id": "n4", "text": "Fever, chills: malaria", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 8 Curiosity, Ch. 3, pp. 33–35." },
        { "t": "table", "head": ["Added facts BPSC asked", "Detail"], "rows": [
          ["Anthrax", "Bacterial (Bacillus anthracis) – called 'splenic fever'"],
          ["Taeniasis", "Intestinal tapeworm infection (Taenia solium, T. saginata, T. asiatica); cysts in the brain = neurocysticercosis – 69th key: both statements correct"],
          ["Herpes simplex", "Virus living inside human cells – endoparasitism (71st key)"],
          ["Mosquito vectors", "Anopheles – malaria (and filariasis in some regions); Culex – filariasis, Japanese encephalitis; Aedes – dengue, chikungunya, Zika"],
          ["Kala-azar", "Leishmania protozoan spread by the sand fly"],
          ["Quinine", "Anti-malarial from the bark of the cinchona tree"]
        ], "caption": "Beyond the NCERT table" },
        { "t": "callout", "kind": "bihar", "title": "Bihar's disease burden (added)", "text": "Bihar has carried most of India's kala-azar cases and is the focus of the national elimination drive. Muzaffarpur sees seasonal Acute Encephalitis Syndrome ('chamki bukhar') among undernourished children, linked to hypoglycaemia during the litchi season. Bihar also has some of the country's highest rates of child stunting and anaemia (NFHS-5)." },
        { "t": "hinglish", "text": "Malaria = protozoa + Anopheles; dengue = virus + Aedes; TB, typhoid, cholera = bacteria. Kala-azar = balu-makkhi (sand fly)." }
      ]
    },
    {
      "id": "nutrition",
      "title": "3. Nutrition, vitamins and deficiency",
      "source": "NCERT Cl. 8 Ch. 3; Cl. 10 Ch. 6; added",
      "blocks": [
        { "t": "table", "head": ["Vitamin (added)", "Solubility", "Deficiency disease", "Source"], "rows": [
          ["A (retinol)", "Fat", "Night blindness", "Carrots, milk, liver"],
          ["B1 (thiamine)", "Water", "Beriberi", "Whole grains"],
          ["B3 (niacin)", "Water", "Pellagra", "Groundnut, meat"],
          ["B12", "Water", "Pernicious anaemia", "Animal foods"],
          ["C (ascorbic acid)", "Water", "Scurvy", "Citrus, amla"],
          ["D (calciferol)", "Fat", "Rickets (children), osteomalacia", "Sunlight, fish oil"],
          ["E", "Fat", "Reproductive and nerve problems", "Vegetable oils"],
          ["K", "Fat", "Delayed blood clotting", "Green leafy vegetables"]
        ], "caption": "A, D, E, K are fat-soluble; B and C are water-soluble" },
        { "t": "tree", "title": "Vitamins by solubility", "root": { "text": "Vitamins", "children": [{ "text": "Fat-soluble", "note": "A, D, E, K", "children": [{ "text": "A", "note": "night blindness" }, { "text": "D", "note": "rickets" }, { "text": "K", "note": "slow clotting" }] }, { "text": "Water-soluble", "note": "B and C", "children": [{ "text": "B1", "note": "beriberi" }, { "text": "B3", "note": "pellagra" }, { "text": "C", "note": "scurvy" }] }] }, "caption": "From the vitamin table below (added)." },
        { "t": "table", "head": ["Mineral / hormone", "Deficiency"], "rows": [
          ["Iodine", "Goitre – thyroxin cannot be made (Cl. 10, p. 110)"],
          ["Iron", "Anaemia"],
          ["Insulin (hormone)", "Diabetes (Cl. 10, p. 110)"],
          ["Calcium", "Weak bones and teeth"]
        ], "caption": "Minerals and hormones" },
        { "t": "hinglish", "text": "Charbi mein ghulne wale: A, D, E, K. Paani mein: B, C. Vitamin C kam = scurvy, D kam = rickets." }
      ]
    },
    {
      "id": "immunity",
      "title": "4. Immunity, vaccines and antibiotics",
      "source": "NCERT Cl. 8 Ch. 3, pp. 37–41",
      "blocks": [
        { "t": "list", "items": [
          "Immunity is the body's natural ability to fight disease. A vaccine trains the immune system to recognise germs, giving acquired immunity (p. 37).",
          "Vaccines are made from weakened or dead pathogens, from harmless parts of the pathogen, or (newer vaccines) instruct our cells to make a harmless part of the germ (pp. 37–38). The tetanus shot contains an inactivated toxin (p. 38).",
          "Edward Jenner made the first vaccine in the late 1700s from cowpox, against smallpox; India earlier practised variolation, done by teekedaars. Mass vaccination eradicated smallpox (p. 38).",
          "Vaccines are preventive, not curative. India is one of the world's largest vaccine producers; M. K. Bhan led development of the rotavirus vaccine (p. 39).",
          "Antibiotics kill bacteria only – not viruses or protozoa. Alexander Fleming discovered penicillin in 1928 (pp. 39–40).",
          "Antibiotic resistance spreads through unnecessary or incomplete doses and antibiotics given to animals; use them only on prescription (pp. 40–41)."
        ] },
        { "t": "flow", "title": "How a vaccine protects", "nodes": [
          { "id": "n0", "text": "A harmless form or part of the germ is injected", "kind": "start" },
          { "id": "n1", "text": "The immune system learns to recognise it" },
          { "id": "n2", "text": "Antibodies and memory cells are made" },
          { "id": "n3", "text": "When the real germ comes, the body fights it fast" },
          { "id": "n4", "text": "Disease is prevented, not cured", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 8 Curiosity, Ch. 3, pp. 37–39." },
        { "t": "timeline", "items": [
          ["Late 1700s", "Edward Jenner's cowpox vaccine against smallpox"],
          ["1980", "WHO declares the world free of smallpox"],
          ["1985", "Universal Immunisation Programme"],
          ["2014", "India certified polio-free; Mission Indradhanush"]
        ], "caption": "NCERT Class 8 Curiosity, Ch. 3, p. 38; programme dates added." },
        { "t": "table", "head": ["Vaccine type (added)", "How it works", "COVID example"], "rows": [
          ["Inactivated", "Killed whole virus", "Covaxin"],
          ["Live attenuated", "Weakened live pathogen", "Oral polio, MMR (not a COVID vaccine in India)"],
          ["Viral vector", "Gene of the target virus carried inside a harmless, modified different virus", "Covishield (adenovirus vector)"],
          ["mRNA", "Messenger RNA tells cells to make the spike protein", "Pfizer, Moderna; India's Gemcovac"],
          ["Protein subunit", "A harmless piece of the virus", "Corbevax"]
        ], "caption": "Antibodies are made by B cells (plasma cells), helped by T-helper cells" },
        { "t": "callout", "kind": "warn", "title": "Debatable official key – 69th q18", "text": "BPSC keyed 'live attenuated virus' for how COVID vaccines work, citing Covaxin. But Covaxin is an inactivated (killed) vaccine, and Covishield is a vector vaccine. 'A harmless piece of the virus' fits most COVID vaccines better. The official answer is shown as BPSC published it; know both points." },
        { "t": "hinglish", "text": "Vaccine bachav hai, ilaaj nahi. Antibiotic sirf bacteria par – virus par nahi. Penicillin = Fleming, 1928." }
      ]
    },
    {
      "id": "public",
      "title": "5. Public health in India",
      "source": "NIOS L25; added",
      "blocks": [
        { "t": "list", "items": [
          "Polluted, stagnant water spreads water-borne diseases such as amoebiasis, dysentery, cholera and typhoid (NIOS L25, p. 246).",
          "NIOS cites Indore as India's cleanest city in Swachh Survekshan 2021 and covers Swachh Bharat, Namami Gange and Ujjwala as health-linked schemes (pp. 235–236).",
          "Adolescence brings physical and emotional change; menstrual cycles generally recur every 28–30 days (21–35 days is normal) (NCERT Cl. 7 Ch. 6)."
        ] },
        { "t": "table", "head": ["Programme (added)", "Year", "Aim"], "rows": [
          ["Universal Immunisation Programme", "1985", "Free vaccines for children and pregnant women"],
          ["Mission Indradhanush", "2014", "Full immunisation coverage"],
          ["India polio-free (WHO certified)", "2014", "Last case in 2011, Howrah"],
          ["Ayushman Bharat – PM-JAY", "2018", "Health cover of Rs 5 lakh per family per year"],
          ["National TB Elimination Programme", "2020 rename", "TB-free India target"],
          ["Smallpox eradication", "1980", "WHO declared the world free of smallpox"]
        ], "caption": "Key national programmes" },
        { "t": "table", "head": ["Indicator (added)", "Definition"], "rows": [
          ["Infant mortality rate (IMR)", "Deaths before age 1 per 1,000 live births (not per 10,000 – 69th trap)"],
          ["Maternal mortality ratio", "Maternal deaths per 100,000 live births"],
          ["Total fertility rate", "Average children per woman"]
        ], "caption": "69th key: India's IMR was about 189.6 in 1950 and 30 in 2019; Madhya Pradesh, not UP, had the highest IMR in 2019" },
        { "t": "bars", "title": "India's infant mortality rate", "unit": "deaths per 1,000 live births", "items": [
          { "label": "1950", "parts": [["IMR", 189.6]], "note": "about 189.6" },
          { "label": "2019", "parts": [["IMR", 30]], "note": "30" }
        ], "caption": "BPSC 69th key data (added)." },
        { "t": "hinglish", "text": "IMR = 1000 jeevit janm par ek saal se pehle mrityu. Ayushman Bharat = 5 lakh ka bima." }
      ]
    },
    {
      "id": "traps",
      "title": "6. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'Antibiotics cure viral fever' → Antibiotics act only on bacteria.",
          "'Vaccines cure disease' → They prevent it.",
          "'Malaria is caused by a virus' → By the protozoan Plasmodium, spread by the female Anopheles.",
          "'Dengue spreads through Anopheles' → Through Aedes.",
          "'Vitamin C is fat-soluble' → A, D, E, K are fat-soluble; B and C are water-soluble.",
          "'IMR is per 10,000 births' → Per 1,000 live births (69th trap).",
          "'Covaxin is live attenuated' → It is inactivated; BPSC's 69th key is debatable."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks pathogens and vectors, vitamins and deficiencies, vaccine types, health programmes and indicators such as IMR." },
        { "t": "hinglish", "text": "Antibiotic sirf bacteria par. Vaccine bachav, ilaj nahi. Anopheles malaria, Aedes dengue. A D E K vasa mein ghulte." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "WHO definition of health; communicable vs non-communicable",
      "Disease–pathogen–vector pairs; anthrax = splenic fever; kala-azar = sand fly",
      "Fat-soluble A, D, E, K; deficiency diseases",
      "Vaccine types – inactivated, attenuated, vector, mRNA, subunit",
      "Antibiotics act on bacteria only; Fleming 1928; Jenner",
      "IMR per 1,000 live births; immunisation programmes",
      "Fat-soluble vitamins: A, D, E, K; water-soluble: B and C (added).",
      "India's IMR fell from about 189.6 (1950) to 30 (2019) (BPSC 69th key data)."
    ],
    "mains": [
      "Antibiotic resistance is a silent pandemic. Discuss its causes and the measures India should take.",
      "Examine the challenges of public health in Bihar with reference to communicable and non-communicable diseases.",
      "How did India's vaccine manufacturing capacity shape its COVID-19 response?"
    ],
    "pyqIds": ["71stcceprelims-q140", "69thcceprelims-q4", "69thcceprelims-q18", "69thcceprelims-q22", "69thcceprelims-q25", "69thcceprelims-q113", "70thcceprelims-q39", "70thcceprelimsreexam-q7", "70thcceprelimsreexam-q40", "70thcceprelimsreexam-q101", "70thcceprelimsreexam-q44"],
    "note": "The 69th paper ran four COVID-era questions (vaccines, vector vaccines, mRNA). 70th-exam answers are not shown – there is no official key in the library."
  },
  "summary": {
    "points": [
      "Health is physical, mental and social well-being (WHO).",
      "Communicable diseases come from pathogens; NCDs are now India's top killers.",
      "Malaria – Plasmodium via Anopheles; dengue – virus via Aedes; kala-azar – sand fly.",
      "Vitamins A, D, E, K are fat-soluble; B and C water-soluble.",
      "Vaccines prevent; antibiotics treat only bacterial infections; misuse breeds resistance.",
      "IMR is counted per 1,000 live births.",
      "Non-communicable diseases are now the most common cause of death in India (NCERT Class 8 p. 35)."
    ],
    "dates": [["1796", "Jenner's smallpox vaccine (added date)"], ["1928", "Fleming discovers penicillin"], ["1980", "Smallpox eradicated (added)"], ["1985", "Universal Immunisation Programme (added)"], ["2014", "India certified polio-free (added)"], ["2018", "Ayushman Bharat PM-JAY (added)"]],
    "terms": [["Vector", "Organism that carries a pathogen, e.g. mosquito"], ["Pathogen", "Disease-causing organism"], ["Acquired immunity", "Protection after exposure or vaccination"], ["Variolation", "Old Indian smallpox inoculation by teekedaars"], ["Antibiotic resistance", "Bacteria surviving drugs that once killed them"], ["Chronic disease", "Illness lasting more than 3 months"], ["Vector", "Insect such as a mosquito or housefly that carries pathogens"], ["Acquired immunity", "Immunity gained from infection or vaccination"]],
    "memory": ["Mosquitoes – 'ACE': Anopheles malaria, Culex filaria/JE, aEdes dengue.", "ADEK fat; Anopheles malaria, Aedes dengue"]
  },
  "practice": [
    { "id": "scihea-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "Antibiotics are effective against:", "options": ["Viruses", "Bacteria", "Protozoa", "All pathogens"], "answer": 1, "explain": "NCERT Cl. 8, p. 39." },
    { "id": "scihea-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "Rickets is caused by deficiency of vitamin:", "options": ["A", "C", "D", "K"], "answer": 2, "explain": "Vitamin D (added table)." },
    { "id": "scihea-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which diseases spread mainly through contaminated water and food? (Select all that apply)", "options": ["Cholera", "Typhoid", "Hepatitis A", "Measles"], "answer": [0, 1, 2], "explain": "Measles spreads through the air (NCERT Table 3.1)." },
    { "id": "scihea-p4", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Vaccines cure a disease after a person is infected.", "answer": false, "explain": "Vaccines are preventive, not curative (NCERT p. 39)." },
    { "id": "scihea-p5", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): Taking an incomplete course of antibiotics is harmful.\nReason (R): Surviving bacteria can develop and spread resistance.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT pp. 40–41." },
    { "id": "scihea-p6", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. Malaria  B. Dengue  C. Kala-azar  D. Tuberculosis\n1. Sand fly  2. Bacterium  3. Anopheles  4. Aedes", "options": ["A-3, B-4, C-1, D-2", "A-4, B-3, C-1, D-2", "A-3, B-1, C-4, D-2", "A-1, B-4, C-3, D-2"], "answer": 0, "explain": "NCERT Table 3.1 and added table." },
    { "id": "scihea-p7", "type": "mcq", "label": "Practice (AI-generated)", "q": "Covishield is an example of a:", "options": ["mRNA vaccine", "Viral vector vaccine", "Inactivated vaccine", "Protein subunit vaccine"], "answer": 1, "explain": "It uses a modified chimpanzee adenovirus (added)." },
    { "id": "scihea-p8", "type": "short", "label": "Practice (AI-generated)", "q": "Why do non-communicable diseases now kill more Indians than infections? (2 lines)", "modelAnswer": "Better control of infections plus changing lifestyles – processed food, inactivity, obesity, tobacco and pollution – have raised diabetes, heart disease and cancer, which NCERT calls the most common cause of death in India (p. 35)." },
    { "id": "scihea-p9", "type": "mains", "label": "Practice (AI-generated)", "q": "Discuss the causes of antibiotic resistance and suggest a strategy for India. (250 words)", "points": ["Definition (NCERT)", "Over-the-counter sale, incomplete courses", "Use in poultry and cattle; environmental spread", "Hospital infections", "Policy – Red Line campaign, National Action Plan on AMR, prescription audits", "One Health approach"] },
    { "id": "scihea-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "Deficiency of vitamin B1 causes:", "options": ["Beriberi", "Pellagra", "Scurvy", "Rickets"], "answer": 0, "explain": "From the vitamin table (added)." },
    { "id": "scihea-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which mosquito spreads Japanese encephalitis?", "options": ["Culex", "Anopheles", "Aedes", "None of these"], "answer": 0, "explain": "From the table in this lesson (added)." },
    { "id": "scihea-p12", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: A disease lasting more than 3 months is called chronic.", "answer": true, "explain": "NCERT Class 8 p. 36." }
  ],
  "flashcards": [
    { "q": "WHO definition of health?", "a": "Complete physical, mental and social well-being" },
    { "q": "Malaria pathogen and vector?", "a": "Plasmodium; female Anopheles" },
    { "q": "Dengue vector?", "a": "Aedes mosquito" },
    { "q": "Splenic fever is?", "a": "Anthrax (bacterial)" },
    { "q": "Fat-soluble vitamins?", "a": "A, D, E, K" },
    { "q": "Scurvy – which vitamin?", "a": "Vitamin C" },
    { "q": "First antibiotic?", "a": "Penicillin, Fleming, 1928" },
    { "q": "First vaccine?", "a": "Smallpox, Edward Jenner" },
    { "q": "Quinine comes from?", "a": "Bark of the cinchona tree" },
    { "q": "IMR is per how many live births?", "a": "1,000" },
    { "q": "Kala-azar vector?", "a": "Sand fly" },
    { "q": "mRNA stands for?", "a": "Messenger ribonucleic acid" },
    { "q": "Vector of malaria?", "a": "Female Anopheles mosquito" },
    { "q": "Vitamin for blood clotting?", "a": "Vitamin K" },
    { "q": "First vaccine?", "a": "Jenner's cowpox vaccine, late 1700s" },
    { "q": "India polio-free?", "a": "2014" }
  ]
});
