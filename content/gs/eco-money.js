/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/eco-money.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "eco-money",
  "subjectId": "economy",
  "unitId": "eco-u1",
  "title": "Money, banking and RBI",
  "status": "complete",
  "estMinutes": 110,
  "sources": [
    { "label": "NCERT Class 12 – Introductory Macroeconomics, Ch. 3 \"Money and Banking\" (book pp. 36–51)", "path": "02_NCERT_Books/English/Economy/Class 12 - Introductory Macroeconomics/Chapter 03.pdf" },
    { "label": "NIOS Economics (318) Lesson 28 – Money and Banking (credit control, pp. 283–285)", "path": "07_NIOS_Study_Material/318 Economics/English/Lesson 28 - Money and Banking.pdf" },
    { "label": "NCERT Class 10 – Understanding Economic Development, Ch. 3 \"Money and Credit\"", "path": "02_NCERT_Books/English/Economy/Class 10 - Understanding Economic Development/Chapter 03.pdf" },
    { "label": "BPSC 69th and 71st CCE Prelims (keys with remarks)", "path": "01_Previous_Year_Papers/Prelims/69th CCE 2023 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "Functions of money, barter, central and commercial banks, high-powered money, credit creation and the money multiplier, the RBI's quantitative tools (CRR, bank rate, OMO, repo and reverse repo), legal tender, fiat money and M1–M4 follow NCERT Class 12 Macro Ch. 3 (pages shown); qualitative tools follow NIOS Lesson 28. The Monetary Policy Committee, inflation targeting, SLR, the current rates, UPI and banking regulators are added and marked – rates change, so check the latest RBI policy. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NCERT Introductory Macroeconomics Ch. 3; the credit-creation rounds and the repo chain are standard illustrations.",
  "intro": {
    "about": "Why money exists and what it does; how commercial banks create credit; the Reserve Bank of India's role; the tools of monetary policy – quantitative (CRR, SLR, repo, bank rate, open market operations) and qualitative; the measures of money supply; and modern banking topics such as foreign-exchange reserves, insolvency, small finance banks and UPI.",
    "why": "BPSC asks RBI and banking basics every year: forex-reserve components (69th q111, keyed), forex level (71st q44, keyed), insolvency and the IBBI (69th q115, keyed), CRR, central-bank functions, UPI and small finance banks (70th; no key). Mains asks about monetary policy transmission and financial inclusion in Bihar.",
    "outcomes": [
      "Explain the functions of money and the problems of barter",
      "Describe how banks create credit and compute the money multiplier",
      "List the RBI's functions and the tools of monetary policy",
      "Distinguish M1, M2, M3 and M4; legal tender and fiat money",
      "Know key banking institutions and reforms (MPC, IBC, UPI, payments and small finance banks)"
    ]
  },
  "topics": [
    {
      "id": "money",
      "title": "1. Money and its functions",
      "source": "NCERT Macro Ch. 3, pp. 36–37, 47–48",
      "blocks": [
        { "t": "list", "items": [
          "Barter needs a double coincidence of wants, has no common measure of value and makes storing wealth hard (pp. 36–37).",
          "Functions of money: medium of exchange (the first and foremost), unit of account, store of value, standard of deferred payments (pp. 36–37).",
          "In India, currency notes are issued by the RBI; coins are issued by the Government of India (p. 47).",
          "Notes and coins are fiat money (no intrinsic value) and legal tender (cannot be refused). Demand deposits are not legal tender – a cheque can be refused (pp. 47–48)."
        ] },
        { "t": "tree", "title": "Four functions of money", "root": { "text": "Money", "note": "NCERT Class 12 Introductory Macroeconomics, Ch. 3, pp. 36–37", "children": [{ "text": "Medium of exchange", "note": "the first and foremost" }, { "text": "Unit of account", "note": "common measure of value" }, { "text": "Store of value" }, { "text": "Standard of deferred payments", "note": "for loans and future payments" }] }, "caption": "NCERT Class 12 Introductory Macroeconomics, Ch. 3, pp. 36–37." },
        { "t": "table", "head": ["Measure", "Definition (RBI)"], "rows": [
          ["M1 (narrow money)", "Currency with the public + demand deposits with banks (+ other deposits with RBI)"],
          ["M2", "M1 + savings deposits with post office savings banks"],
          ["M3 (broad money)", "M1 + net time deposits of commercial banks"],
          ["M4", "M3 + total deposits with post office savings organisations (excluding National Savings Certificates)"]
        ], "caption": "NCERT p. 48 – M1 is the most liquid; M3 is the most commonly used broad measure" },
        { "t": "flow", "title": "Money supply measures, narrow to broad", "nodes": [
          { "id": "n0", "text": "M1 = currency with public + demand deposits (+ other deposits with RBI)", "kind": "start" },
          { "id": "n1", "text": "M2 = M1 + post office savings bank deposits" },
          { "id": "n2", "text": "M3 = M1 + net time deposits of banks" },
          { "id": "n3", "text": "M4 = M3 + all post office savings deposits (not NSCs)", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "From the table above." },
        { "t": "hinglish", "text": "Mudra ke kaam: vinimay ka madhyam, mulya ka maap, mulya ka sanchay, bhavishya ke bhugtaan ka maanak. Note RBI, sikke sarkar." }
      ]
    },
    {
      "id": "banks",
      "title": "2. Commercial banks and credit creation",
      "source": "NCERT Macro Ch. 3, pp. 38–41",
      "blocks": [
        { "t": "list", "items": [
          "Commercial banks accept deposits and lend; reserves are cash plus deposits kept with the RBI (pp. 38–39).",
          "High-powered money (reserve money, monetary base) = currency held by the public + reserves of banks (+ other deposits with RBI). It is the base for credit creation (p. 38).",
          "Banks lend out deposits, which return as new deposits – credit creation. The limit is set by the reserve ratio the RBI requires (pp. 40–41).",
          "Money multiplier = 1 ÷ reserve ratio. With a 25% reserve ratio, Rs 100 of reserves supports Rs 400 of deposits (p. 42)."
        ] },
        { "t": "hinglish", "text": "Bank ek jama se kai guna rin bana dete hain; seema CRR tay karta hai. Gunak = 1 ÷ arakshit anupaat." },
        { "t": "flow", "title": "Credit creation with a 25% reserve ratio (illustrative)", "nodes": [
          { "id": "n0", "text": "₹100 deposited; bank keeps ₹25, lends ₹75", "kind": "start" },
          { "id": "n1", "text": "₹75 comes back as a new deposit; bank keeps ₹18.75, lends ₹56.25" },
          { "id": "n2", "text": "Each round adds a smaller deposit" },
          { "id": "n3", "text": "Total deposits reach ₹100 ÷ 0.25 = ₹400", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "NCERT Class 12 Introductory Macroeconomics, Ch. 3, pp. 40–42; round figures are illustrative." },
        { "t": "bars", "title": "Money multiplier at different reserve ratios", "unit": "times", "items": [
          { "label": "Reserve ratio 10%", "parts": [["Multiplier", 10]] },
          { "label": "Reserve ratio 20%", "parts": [["Multiplier", 5]] },
          { "label": "Reserve ratio 25%", "parts": [["Multiplier", 4]], "note": "NCERT's example" }
        ], "caption": "Multiplier = 1 ÷ reserve ratio (NCERT p. 42)." }
      ]
    },
    {
      "id": "rbi",
      "title": "3. The Reserve Bank of India and monetary policy",
      "source": "NCERT Macro Ch. 3, pp. 38, 42–43; NIOS L28, pp. 283–284",
      "blocks": [
        { "t": "p", "text": "India got its central bank in 1935 – the Reserve Bank of India. It issues currency, controls money supply, is banker to the government and custodian of foreign-exchange reserves, and is the bank of banks and lender of last resort (NCERT pp. 38, 42)." },
        { "t": "table", "head": ["Tool", "How it works"], "rows": [
          ["Cash Reserve Ratio (CRR)", "Share of deposits banks must keep with the RBI. Raising it cuts lending and money supply"],
          ["Statutory Liquidity Ratio (SLR)", "Share of deposits banks must hold in liquid assets – cash, gold, approved government securities (added; NIOS treats CRR and SLR together as the variable legal reserve ratio)"],
          ["Repo / reverse repo", "The RBI lends to banks against securities with a promise to repurchase (repo rate) or absorbs money (reverse repo). Repo operations have become the main tool of policy (NCERT p. 43)"],
          ["Bank Rate", "Rate at which the RBI lends to banks for longer periods; raising it makes credit dearer"],
          ["Open Market Operations", "Buying government bonds injects reserves; selling them withdraws reserves. Outright (permanent) or repo (temporary)"],
          ["Qualitative tools", "Margin requirements, moral suasion, credit rationing, selective credit control (NIOS L28)"]
        ], "caption": "NCERT pp. 42–43; NIOS pp. 283–284" },
        { "t": "tree", "title": "The RBI's tools", "root": { "text": "Monetary policy tools", "children": [{ "text": "Quantitative", "children": [{ "text": "Reserve ratios", "note": "CRR, SLR" }, { "text": "Policy rates", "note": "repo, reverse repo, bank rate" }, { "text": "Open market operations", "note": "buy or sell government bonds" }] }, { "text": "Qualitative", "note": "margin requirements, moral suasion, credit rationing, selective credit control" }] }, "caption": "From the table above." },
        { "t": "flow", "title": "What a repo rate rise does", "nodes": [
          { "id": "n0", "text": "RBI raises the repo rate", "kind": "start" },
          { "id": "n1", "text": "Banks borrow from the RBI at a higher cost" },
          { "id": "n2", "text": "Banks raise their lending rates" },
          { "id": "n3", "text": "Borrowing and spending slow" },
          { "id": "n4", "text": "Demand and inflation ease", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "Standard transmission chain (added)." },
        { "t": "callout", "kind": "source", "title": "Current framework (added)", "text": "Since the RBI Act was amended in 2016, a six-member Monetary Policy Committee (three from the RBI, including the Governor as chair, and three government nominees) sets the policy repo rate. The flexible inflation target is CPI 4% ± 2%. The Standing Deposit Facility (2022) replaced the fixed reverse repo as the floor of the corridor; the Marginal Standing Facility is the ceiling. CRR was cut to 3% in phases in 2025; SLR is 18%. Check the latest MPC statement for current rates." },
        { "t": "hinglish", "text": "Mehngai par lagaam: repo, CRR, bank dar badhao, bond becho. Mandi se ladne ke liye inhe ghatao, bond khareedo." }
      ]
    },
    {
      "id": "modern",
      "title": "4. Banking and finance in BPSC questions",
      "source": "BPSC 69th q111, q115; 71st q44 keys; other facts added",
      "blocks": [
        { "t": "list", "items": [
          "Foreign-exchange reserves of the RBI comprise foreign currency assets, gold, Special Drawing Rights and the Reserve Tranche Position in the IMF (69th q111 key).",
          "71st q44 key: India's forex reserves were around USD 640 billion at the end of December 2024 (Economic Survey 2024-25, p. 79 per BPSC). The options claiming 'seventh largest' and a 'USD 24 billion BoP deficit' were wrong.",
          "Insolvency and Bankruptcy Code 2016 (69th q115 key): only the statement that the IBBI regulates insolvency and bankruptcy proceedings was correct. Insolvency is the state of being unable to pay debts; bankruptcy is the legal conclusion – the question's statements swapped them.",
          "Added: banking regulators – RBI (banks, NBFCs), SEBI (securities), IRDAI (insurance), PFRDA (pensions). Payments banks (no lending) and small finance banks (lend mainly to small borrowers) were licensed from 2015. UPI (Unified Payments Interface, NPCI, 2016) dominates digital payments. NABARD (1982) is the apex body for rural credit; RRBs serve rural areas."
        ] },
        { "t": "tree", "title": "What India's forex reserves hold", "root": { "text": "Forex reserves", "note": "kept by the RBI", "children": [{ "text": "Foreign currency assets" }, { "text": "Gold" }, { "text": "Special Drawing Rights" }, { "text": "Reserve Tranche Position in the IMF" }] }, "caption": "69th CCE q111 key." },
        { "t": "callout", "kind": "exam", "title": "BPSC 70th (no key)", "text": "The 70th asked: the ratio of deposits banks must keep with the RBI (Cash Reserve Ratio); the functions of a central bank ('all of the above' – government banking, repo management, lending to banks); the expansion of UPI (Unified Payments Interface); a small finance bank's net-worth criterion for becoming a universal bank (RBI's 2024 guidelines put it at Rs 1,000 crore – added); and the chair of the 1913 Royal Commission on Indian currency (Austen Chamberlain, with Keynes as a member – added). None has a key in the library." },
        { "t": "callout", "kind": "bihar", "title": "Bihar link", "text": "Bihar's credit-deposit ratio was about 56.3% in September 2024 – banks lend out barely half of what they collect in the state. Customer Service Points (Bank Mitras) grew from about 21,000 to 57,589 between 2020 and 2024 (Bihar Economic Survey – see bih-economy)." },
        { "t": "hinglish", "text": "Videshi mudra bhandar = FCA + sona + SDR + IMF reserve tranche; IBBI – diwala prakriya ka niyamak; UPI – Unified Payments Interface." }
      ]
    },
    {
      "id": "traps",
      "title": "5. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'Coins are issued by the RBI' → Notes by the RBI; coins by the Government of India.",
          "'Cheques are legal tender' → Demand deposits are not legal tender; a cheque can be refused.",
          "'M3 = M2 + time deposits' → M3 = M1 + net time deposits of banks.",
          "'A higher CRR raises lending' → A higher CRR cuts lending and money supply.",
          "'Money multiplier = reserve ratio' → It is 1 ÷ reserve ratio.",
          "'The MPC has five members' → Six: three from the RBI and three government nominees."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks M1–M4, CRR versus SLR, the MPC, forex reserve components, UPI, small finance banks and Bihar's credit-deposit ratio." },
        { "t": "hinglish", "text": "M1 narrow, M3 broad. Multiplier = 1/r. CRR badha → loan ghata." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "RBI set up in 1935; notes by RBI, coins by the Government of India",
      "Legal tender: notes and coins; demand deposits are not",
      "M1 = currency + demand deposits; M3 = M1 + net time deposits",
      "Money multiplier = 1 ÷ reserve ratio",
      "Tools: CRR, SLR, repo/reverse repo, bank rate, OMO; qualitative: margin, moral suasion, rationing",
      "MPC of 6; CPI target 4% ± 2%; forex reserves = FCA + gold + SDR + RTP",
      "India's central bank, the RBI, was set up in 1935 (NCERT).",
      "With a 25% reserve ratio, ₹100 of reserves supports ₹400 of deposits (NCERT p. 42)."
    ],
    "mains": [
      "Explain the instruments of monetary policy available to the RBI and their effectiveness in controlling inflation.",
      "Why is Bihar's credit-deposit ratio low? Suggest measures to improve financial inclusion.",
      "Discuss the role of digital payments (UPI) in India's banking transformation."
    ],
    "pyqIds": ["69thcceprelims-q111", "71stcceprelims-q44", "69thcceprelims-q115", "70thcceprelimsreexam-q89", "70thcceprelimsreexam-q125", "70thcceprelimsreexam-q131", "70thcceprelims-q141", "70thcceprelims-q55"],
    "note": "69th q111 and q115 and 71st q44 have official keys. The 70th-series questions have no key in the library."
  },
  "summary": {
    "points": [
      "Money solves barter's problems; modern money is fiat money plus bank deposits.",
      "Banks multiply reserves into deposits, limited by the reserve ratio.",
      "The RBI issues currency, banks for the government and banks, and steers money supply through rates and reserves.",
      "The MPC targets CPI inflation; modern finance adds UPI, the IBC and differentiated banks.",
      "Bihar's low credit-deposit ratio shows that deposits collected in the state are largely lent elsewhere, which limits local investment."
    ],
    "dates": [["1935", "RBI established"], ["1949", "RBI nationalised (added)"], ["1982", "NABARD (added)"], ["2016", "MPC, inflation targeting, IBC, UPI (added)"]],
    "terms": [["High-powered money", "Currency with the public + bank reserves"], ["Repo rate", "Rate at which the RBI lends to banks against securities"], ["Lender of last resort", "The central bank's duty to lend to banks in crisis"], ["Fiat money", "Money with no intrinsic value, accepted by law"], ["Legal tender", "Money that cannot be refused in payment"], ["Fiat money", "Money with no intrinsic value, backed by government order"], ["High-powered money", "Currency with the public plus bank reserves; the base for credit creation"]],
    "memory": ["'MSUD' – Medium, Store, Unit, Deferred payments", "'Inflation up → rates up, bonds sold'", "M1 narrow, M3 broad, multiplier 1 over r"]
  },
  "practice": [
    { "id": "ecomo-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "If the reserve ratio is 20%, the money multiplier is:", "options": ["2", "4", "5", "20"], "answer": 2, "explain": "1 ÷ 0.20 = 5." },
    { "id": "ecomo-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "Who issues coins in India?", "options": ["Reserve Bank of India", "Government of India", "State Bank of India", "SEBI"], "answer": 1, "explain": "NCERT p. 47." },
    { "id": "ecomo-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which actions by the RBI reduce money supply? (Select all that apply)", "options": ["Raising CRR", "Selling government bonds in the open market", "Raising the bank rate", "Buying government bonds"], "answer": [0, 1, 2], "explain": "Buying bonds injects money (NCERT pp. 42–43)." },
    { "id": "ecomo-p4", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. M1  B. M3  C. Legal tender  D. Fiat money\n1. Currency + demand deposits  2. M1 + net time deposits  3. Cannot be refused in payment  4. No intrinsic value", "options": ["A-1, B-2, C-3, D-4", "A-2, B-1, C-3, D-4", "A-1, B-2, C-4, D-3", "A-1, B-3, C-2, D-4"], "answer": 0, "explain": "NCERT pp. 47–48." },
    { "id": "ecomo-p5", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Demand deposits are legal tender.", "answer": false, "explain": "A cheque can be refused (NCERT p. 48)." },
    { "id": "ecomo-p6", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): The RBI is called the lender of last resort.\nReason (R): It stands ready to lend to banks at all times, especially in a crisis.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT p. 42." },
    { "id": "ecomo-p7", "type": "short", "label": "Practice (AI-generated)", "q": "What are the components of India's foreign-exchange reserves? (1 line)", "modelAnswer": "Foreign currency assets, gold, Special Drawing Rights and the Reserve Tranche Position in the IMF (BPSC 69th q111 key)." },
    { "id": "ecomo-p8", "type": "mains", "label": "Practice (AI-generated)", "q": "Discuss the monetary-policy framework of India after 2016. (250 words)", "points": ["RBI Act amendment, MPC composition", "Flexible inflation target 4% ± 2%", "Repo as policy rate; corridor (SDF, MSF)", "Transmission – external benchmark lending", "CRR, OMO, liquidity tools", "Evaluation – inflation record, growth trade-off"] },
    { "id": "ecomo-p9", "type": "mcq", "label": "Practice (AI-generated)", "q": "If the reserve ratio is 20%, the money multiplier is:", "options": ["5", "20", "2", "0.2"], "answer": 0, "explain": "1 ÷ 0.20 = 5." },
    { "id": "ecomo-p10", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Coins in India are issued by the Reserve Bank of India.", "answer": false, "explain": "Coins are issued by the Government of India (NCERT p. 47)." },
    { "id": "ecomo-p11", "type": "multi", "label": "Practice (AI-generated)", "q": "Which are components of India's foreign-exchange reserves?", "options": ["Gold", "Special Drawing Rights", "Reserve Tranche Position in the IMF", "Government bonds held by banks"], "answer": [0, 1, 2], "explain": "Along with foreign currency assets (69th key)." }
  ],
  "flashcards": [
    { "q": "RBI established?", "a": "1935" },
    { "q": "Who issues coins?", "a": "Government of India" },
    { "q": "M1?", "a": "Currency with the public + demand deposits" },
    { "q": "M3?", "a": "M1 + net time deposits of banks" },
    { "q": "Money multiplier?", "a": "1 ÷ reserve ratio" },
    { "q": "Repo rate?", "a": "Rate at which the RBI lends to banks against securities" },
    { "q": "MPC size?", "a": "6 members" },
    { "q": "Inflation target?", "a": "CPI 4% ± 2%" },
    { "q": "Forex reserve components?", "a": "FCA, gold, SDR, Reserve Tranche Position" },
    { "q": "Insolvency regulator?", "a": "IBBI (IBC 2016)" },
    { "q": "UPI?", "a": "Unified Payments Interface (NPCI, 2016)" },
    { "q": "Bihar's CD ratio (Sept 2024)?", "a": "About 56.3%" },
    { "q": "M1 = ?", "a": "Currency with public + demand deposits" },
    { "q": "M3 = ?", "a": "M1 + net time deposits" },
    { "q": "Multiplier at 25% reserve?", "a": "4" },
    { "q": "MPC size?", "a": "Six members" }
  ]
});
