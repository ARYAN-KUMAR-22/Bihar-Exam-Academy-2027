/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/eco-agri.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "eco-agri",
  "subjectId": "economy",
  "unitId": "eco-u2",
  "title": "Agriculture and food security",
  "status": "complete",
  "estMinutes": 100,
  "sources": [
    { "label": "NCERT Class 11 – Indian Economic Development, Ch. 2 (land reforms, Green Revolution, subsidies – book pp. 22–27)", "path": "02_NCERT_Books/English/Economy/Class 11 - Indian Economic Development/Chapter 02.pdf" },
    { "label": "NCERT Class 11 – Indian Economic Development, Ch. 5 \"Rural Development\" (pp. 75–89)", "path": "02_NCERT_Books/English/Economy/Class 11 - Indian Economic Development/Chapter 05.pdf" },
    { "label": "NIOS Geography (316) Lesson 17 – Agriculture and Food Security (pp. 84–88)", "path": "07_NIOS_Study_Material/316 Geography/English/Lesson 17 - Lesson-17 (Agriculture and Food Security).pdf" },
    { "label": "Bihar Economic Survey 2024-25, Ch. 3", "path": "04_Bihar_Special/Economic_Survey/Bihar Economic Survey 2024-25 (English).pdf" }
  ],
  "verifiedNote": "Land reforms, the Green Revolution, marketed surplus, the subsidy debate, rural credit (NABARD, SHGs, Jan Dhan), agricultural marketing (regulated markets, cooperatives, MSP, buffer stocks, PDS, alternative channels, e-NAM, the 2020 farm laws), diversification (livestock, Operation Flood, fisheries, horticulture) and organic farming follow NCERT Class 11 IED Ch. 2 and 5 (pages shown). The food-security definition and FCI/PDS roles follow NIOS Geography L17. NFSA 2013 entitlements, PMGKAY, PM-KISAN, PMFBY and the MSP-setting process are added and marked. Crop and season detail lives in geo-agri. PYQ answers come only from official keys. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NCERT Indian Economic Development Chs 2 and 6 and this lesson's Bihar figures.",
  "intro": {
    "about": "The economics of Indian agriculture: land reforms and the Green Revolution; subsidies; rural credit and marketing; MSP, procurement, buffer stocks and the PDS; food security and the National Food Security Act; diversification into dairy, fisheries and horticulture; organic farming; and the main farmer schemes.",
    "why": "BPSC Prelims asks about Budget oilseed missions (70th q9), MSP, NFSA, PDS and farm schemes; Bihar papers ask about makhana, litchi and dairy. Mains asks about farm distress, food security and agricultural reforms – especially relevant to agrarian Bihar.",
    "outcomes": [
      "Evaluate land reforms and the Green Revolution",
      "Argue both sides of the farm-subsidy debate",
      "Explain rural credit institutions and agricultural marketing",
      "Describe MSP, procurement, the PDS and the NFSA",
      "Assess diversification and organic farming as livelihood strategies"
    ]
  },
  "topics": [
    {
      "id": "reforms",
      "title": "1. Land reforms and the Green Revolution",
      "source": "NCERT IED Ch. 2, pp. 22–27",
      "blocks": [
        { "t": "list", "items": [
          "Land reforms: abolishing intermediaries (zamindars, jagirdars) brought about 200 lakh tenants into direct contact with the government; land ceilings limited holdings. Loopholes, evictions, benami transfers and court delays weakened them; only Kerala and West Bengal, with committed governments, succeeded (pp. 23–24).",
          "The Green Revolution used HYV seeds (wheat and rice) with fertiliser, pesticide and assured irrigation. Phase 1 (mid-1960s to mid-1970s) was limited to Punjab, Andhra Pradesh and Tamil Nadu and to wheat; phase 2 (mid-1970s to mid-1980s) spread to more states and crops. India became self-sufficient in food grains (p. 24).",
          "Marketed surplus (the part of output sold) rose, so food prices fell relative to other goods – good for low-income groups – and the government could build buffer stocks (p. 25).",
          "Fears that only big farmers would gain were averted by cheap credit, fertiliser subsidies and research institutes (p. 26).",
          "Yet 64.9% of people still depended on agriculture in 1990 (67.5% in 1950) – industry and services did not absorb labour (p. 27)."
        ] },
        { "t": "flow", "title": "How the Green Revolution unfolded", "nodes": [
          { "id": "n0", "text": "Mid-1960s to mid-1970s: HYV wheat in Punjab, Andhra Pradesh, Tamil Nadu", "kind": "start" },
          { "id": "n1", "text": "Mid-1970s to mid-1980s: more states and more crops" },
          { "id": "n2", "text": "Marketed surplus rises; food prices fall relative to other goods" },
          { "id": "n3", "text": "Government builds buffer stocks" },
          { "id": "n4", "text": "India becomes self-sufficient in food grains", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 11 Indian Economic Development, Ch. 2, pp. 24–26." },
        { "t": "bars", "title": "Share of people depending on agriculture", "unit": "per cent", "items": [
          { "label": "1950", "parts": [["Dependent", 67.5]] },
          { "label": "1990", "parts": [["Dependent", 64.9]], "note": "industry and services did not absorb labour" }
        ], "caption": "NCERT Class 11 Indian Economic Development, Ch. 2, p. 27." },
        { "t": "table", "head": ["The subsidy debate (NCERT pp. 26–27)", "Argument"], "rows": [
          ["For phasing out", "Subsidies were needed to spread new technology, but much fertiliser subsidy benefits the industry and richer regions; they burden public finances and encourage waste (free power and water lead to water-intensive crops)"],
          ["For continuing", "Farming is risky and most farmers are poor; removing subsidies would widen inequality – target them at poor farmers instead"]
        ] },
        { "t": "hinglish", "text": "Bhoomi sudhar – bichauliye khatm, seema; safal sirf Kerala-Bengal. Harit kranti – HYV + khaad + sinchai = khadyann mein atmanirbharta." }
      ]
    },
    {
      "id": "credit",
      "title": "2. Rural credit",
      "source": "NCERT IED Ch. 5, pp. 77–80",
      "blocks": [
        { "t": "list", "items": [
          "Farmers borrow because of the long gap between sowing and income. At independence moneylenders kept them in debt traps. After 1969, social banking and a multi-agency approach followed – commercial banks, RRBs, cooperatives and land development banks (pp. 77–78).",
          "NABARD (1982) is the apex body coordinating rural finance (p. 78).",
          "Self-Help Groups pool small savings and lend to members (micro-credit). By May 2019 nearly 6 crore women were in 54 lakh SHGs; Kudumbashree (Kerala, 1995) is a model. Critics say loans go mainly to consumption (pp. 78–79).",
          "Problems: weak deposit mobilisation, high loan defaults, and rural banking neglected after the reforms. Jan Dhan Yojana accounts – zero balance, Rs 1–2 lakh accident cover, Rs 10,000 overdraft – passed 50 crore and receive DBT, wages and pensions (pp. 79–80)."
        ] },
        { "t": "flow", "title": "How rural credit changed", "nodes": [
          { "id": "n0", "text": "At independence: moneylenders and debt traps", "kind": "start" },
          { "id": "n1", "text": "After 1969: social banking; commercial banks, RRBs, cooperatives, land development banks" },
          { "id": "n2", "text": "1982: NABARD becomes the apex body" },
          { "id": "n3", "text": "Self-Help Groups bring micro-credit; Kudumbashree (Kerala, 1995)" },
          { "id": "n4", "text": "Jan Dhan accounts receive DBT and wages", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 11 Indian Economic Development, Ch. 6, pp. 77–79." },
        { "t": "callout", "kind": "bihar", "title": "Bihar link", "text": "JEEVIKA (Bihar's SHG movement) had about 10.6 lakh SHGs by September 2024. Bihar's KCC disbursement rose from Rs 3,204 crore (2019-20) to Rs 7,080 crore (2023-24), but the state's CD ratio is only about 56% (Bihar Economic Survey – see bih-economy, bih-schemes)." },
        { "t": "hinglish", "text": "Gramin rin: NABARD (1982) sheersh sanstha; SHG – chhoti bachat, chhota rin; Jan Dhan – sabka bank khata." }
      ]
    },
    {
      "id": "marketing",
      "title": "3. Agricultural marketing, MSP and food security",
      "source": "NCERT IED Ch. 5, pp. 80–82; NIOS Geography L17, pp. 84–85",
      "blocks": [
        { "t": "list", "items": [
          "Agricultural marketing covers assembling, storage, processing, transport, packaging, grading and distribution. Over 10% of farm output is wasted for lack of storage (p. 80).",
          "Government measures: (1) regulated markets – about 27,000 rural periodic markets still need regulating; (2) physical infrastructure; (3) cooperative marketing, as in Gujarat's milk cooperatives; (4) policy instruments – MSP, FCI buffer stocks of wheat and rice, and PDS distribution of grain and sugar (pp. 80–81).",
          "Private trade still dominates. Alternative channels: Apni Mandi (Punjab, Haryana, Rajasthan), Hadaspar Mandi (Pune), Rythu Bazars (AP, Telangana), Uzhavar Sandies (Tamil Nadu), contract farming. e-NAM (2016) links mandis online (pp. 81–82).",
          "In 2020 Parliament passed three farm-marketing laws; they were later repealed after farmer protests (p. 82).",
          "Food security means physical and economic access at all times to sufficient, safe and nutritious food. Its elements are availability, access and utilisation (absorption). The FCI procures and stocks grain; the PDS distributes it (NIOS L17, p. 84)."
        ] },
        { "t": "tree", "title": "How the government supports farm marketing", "root": { "text": "Agricultural marketing", "note": "NCERT Class 11 Indian Economic Development, Ch. 6, pp. 80–81", "children": [{ "text": "Regulated markets", "note": "about 27,000 periodic markets still to regulate" }, { "text": "Physical infrastructure", "note": "storage; over 10% of output is wasted without it" }, { "text": "Cooperative marketing", "note": "Gujarat's milk cooperatives" }, { "text": "Policy instruments", "note": "MSP, FCI buffer stocks, PDS" }] }, "caption": "NCERT Class 11 Indian Economic Development, Ch. 6." },
        { "t": "callout", "kind": "source", "title": "Food-security architecture (added)", "text": "MSP is announced for 22 mandated crops (plus FRP for sugarcane) on the recommendation of the Commission for Agricultural Costs and Prices (CACP, 1965); since 2018-19, MSP is at least 1.5 times the A2+FL cost. The FCI was set up in 1965. The National Food Security Act 2013 covers up to 75% of rural and 50% of urban people: 5 kg of grain per person per month for priority households and 35 kg per household under Antyodaya Anna Yojana, plus maternity and child-nutrition entitlements. Since January 2023 this grain is free under PM Garib Kalyan Anna Yojana (extended to 2028). One Nation One Ration Card allows portability." },
        { "t": "callout", "kind": "exam", "title": "BPSC 70th (no key)", "text": "Asked which oilseeds were named in the Union Budget 2024-25's strategy for 'Atmanirbharta' in oilseeds. The speech named mustard, groundnut, sesame, soybean and sunflower; coconut was not among them (added). There is no key in the library." },
        { "t": "hinglish", "text": "MSP – CACP ki salah; FCI kharid aur bhandar; PDS vitaran; NFSA 2013 – 5 kg/vyakti, AAY 35 kg/parivar, ab muft (PMGKAY)." }
      ]
    },
    {
      "id": "diversification",
      "title": "4. Diversification and organic farming",
      "source": "NCERT IED Ch. 5, pp. 82–88",
      "blocks": [
        { "t": "list", "items": [
          "Diversification means changing the cropping pattern and moving workers into allied activities and non-farm work. It reduces risk and provides rabi-season work in unirrigated areas (pp. 82–83).",
          "Livestock supports over 70 million small and marginal farmers and landless labourers. Poultry is the largest share (61%); India had about 303 million cattle including 110 million buffaloes (2019). Milk output rose about twelve-fold between 1951 and 2021 thanks to Operation Flood (milk cooperatives, Gujarat model) (pp. 83–84).",
          "Fisheries: inland sources give about 75% of the value of fish output and marine 25%; fisheries are about 1.5% of GDP; women are about 60% of the export-marketing workforce (p. 84).",
          "Horticulture gives nearly a third of agricultural output value and 6% of GDP; India is the second-largest producer of fruits and vegetables (p. 85).",
          "Organic farming restores ecological balance, cuts input costs, earns exports, is labour-intensive and gives healthier food. Drawbacks: lower early yields, shorter shelf life, marketing gaps. Example: organic cotton in Maharashtra (pp. 86–88).",
          "Saansad Adarsh Gram Yojana (October 2014): each MP develops model villages (Box 5.3, p. 86)."
        ] },
        { "t": "tree", "title": "Where farm households diversify", "root": { "text": "Allied and non-farm work", "note": "NCERT Class 11 Indian Economic Development, Ch. 6, pp. 82–85", "children": [{ "text": "Livestock", "note": "over 70 million small farmers and labourers; poultry 61%; Operation Flood" }, { "text": "Fisheries", "note": "inland about 75% of value; about 1.5% of GDP" }, { "text": "Horticulture", "note": "nearly a third of farm output value; 6% of GDP" }, { "text": "Bihar's strengths", "note": "makhana, litchi, maize, milk, fish" }] }, "caption": "From the list and callouts below." },
        { "t": "callout", "kind": "source", "title": "Farmer schemes (added)", "text": "PM-KISAN (2019): Rs 6,000 a year in three instalments. PM Fasal Bima Yojana (2016): farmer premium 2% kharif, 1.5% rabi, 5% commercial crops. Kisan Credit Card (1998). Soil Health Card (2015). PM Krishi Sinchai Yojana ('Har Khet Ko Pani', 2015). PM-AASHA (price support). 10,000 FPOs scheme (2020). Agriculture Infrastructure Fund (2020). National Mission on Natural Farming (2024). Bihar adds the Jannayak Karpoori Thakur Kisan Samman Nidhi – Rs 3,000 extra (Budget 2026-27; see bih-schemes)." },
        { "t": "callout", "kind": "bihar", "title": "Bihar link", "text": "Bihar's diversification strengths are makhana (85% of India's output), litchi, maize, milk (COMFED/Sudha, milk collection up 38.7% in a year), and fish (output up about 45% in five years) – Bihar Economic Survey 2024-25." },
        { "t": "hinglish", "text": "Vividhikaran – dairy (Operation Flood), machhli, bagwani; jaivik kheti – sasti laagat, swasth anaaj, par shuru mein kam upaj." }
      ]
    },
    {
      "id": "traps",
      "title": "5. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'The Green Revolution began with rice across India' → Phase 1 was mainly wheat in Punjab, Andhra Pradesh and Tamil Nadu.",
          "'Land reform succeeded everywhere' → Only Kerala and West Bengal, with committed governments, succeeded.",
          "'NABARD was set up in 1969' → 1969 is bank nationalisation; NABARD came in 1982.",
          "'MSP is fixed by the FCI' → MSP is announced on the recommendation of the CACP; the FCI buys and stores grain.",
          "'Marine fishing gives most fish output value' → Inland sources give about 75%."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks Green Revolution phases, NABARD, SHGs and JEEViKA, MSP and NFSA entitlements, and Bihar's makhana, litchi and dairy." },
        { "t": "hinglish", "text": "GR phase 1 = wheat + 3 states; NABARD 1982; CACP → MSP; FCI → stock; NFSA 5 kg." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Land reforms succeeded in Kerala and West Bengal; about 200 lakh tenants freed from intermediaries",
      "Green Revolution phase 1 (mid-1960s–mid-1970s): Punjab, AP, TN, wheat",
      "NABARD 1982; SHGs and micro-credit; Kudumbashree (Kerala) 1995",
      "MSP – CACP; FCI buffer stock; PDS; e-NAM 2016; 2020 farm laws repealed",
      "NFSA 2013 – 75% rural, 50% urban; 5 kg/person; AAY 35 kg; PMGKAY free grain",
      "Operation Flood – milk up about 12-fold (1951–2021); horticulture about a third of agricultural output value",
      "Dependence on agriculture fell only from 67.5% (1950) to 64.9% (1990) (NCERT IED p. 27).",
      "Bihar produces about 85% of India's makhana (Bihar Economic Survey 2024-25)."
    ],
    "mains": [
      "Should agricultural subsidies be phased out? Argue both sides.",
      "Evaluate India's food-security system – MSP, FCI, PDS and NFSA – and suggest reforms.",
      "How can diversification into allied activities reduce rural distress in Bihar?"
    ],
    "pyqIds": ["70thcceprelims-q9"],
    "note": "The 70th question has no key in the library. Crop and season PYQs (71st q145 – sugarcane, keyed) are in geo-agri; Bihar crop PYQs are in bih-economy."
  },
  "summary": {
    "points": [
      "Land reforms were partial; the Green Revolution brought food self-sufficiency and buffer stocks.",
      "Subsidies spread technology but are costly and poorly targeted.",
      "Credit (NABARD, SHGs, Jan Dhan) and marketing (MSP, FCI, PDS, e-NAM) support farmers and consumers.",
      "Diversification and organic farming offer sustainable livelihoods.",
      "Diversifying into dairy, fish and horticulture cuts risk for Bihar's small farmers, but needs storage, credit and markets."
    ],
    "dates": [["1965", "FCI and CACP (added)"], ["1969", "Bank nationalisation and social banking"], ["1970", "Operation Flood begins (added)"], ["1982", "NABARD"], ["2013", "NFSA (added)"], ["2016", "e-NAM; PMFBY (added)"], ["2019", "PM-KISAN (added)"], ["2020–21", "Farm laws passed and repealed"]],
    "terms": [["Marketed surplus", "Part of farm output sold in the market"], ["Buffer stock", "Grain stock held by the FCI"], ["MSP", "Minimum support price guaranteed by the government"], ["Micro-credit", "Small loans, often through SHGs"], ["Operation Flood", "Cooperative dairy programme that made India the top milk producer"], ["Marketed surplus", "Part of farm output that is sold in the market"], ["Buffer stock", "Grain held by the FCI to steady prices and supply the PDS"]],
    "memory": ["'Availability–Access–Absorption' = food security", "'NABARD 82, NFSA 13, e-NAM 16'", "GR wheat first; NABARD 1982"]
  },
  "practice": [
    { "id": "ecoag-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "NABARD was set up in:", "options": ["1969", "1975", "1982", "1991"], "answer": 2, "explain": "NCERT p. 78." },
    { "id": "ecoag-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "Rythu Bazars are farmers' markets in:", "options": ["Punjab", "Andhra Pradesh and Telangana", "Tamil Nadu", "Maharashtra"], "answer": 1, "explain": "NCERT p. 81." },
    { "id": "ecoag-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which are policy instruments for agricultural marketing named by NCERT? (Select all that apply)", "options": ["Minimum support prices", "FCI buffer stocks", "Public Distribution System", "Export duties on rice"], "answer": [0, 1, 2], "explain": "NCERT p. 81." },
    { "id": "ecoag-p4", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: According to NCERT, land reforms were most successful in Kerala and West Bengal.", "answer": true, "explain": "NCERT p. 24." },
    { "id": "ecoag-p5", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): The Green Revolution helped low-income consumers.\nReason (R): A larger marketed surplus lowered food-grain prices relative to other goods.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "NCERT p. 25." },
    { "id": "ecoag-p6", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. Kudumbashree  B. Operation Flood  C. e-NAM  D. CACP\n1. Online mandi portal  2. MSP recommendations  3. Kerala women's thrift and credit  4. Dairy cooperatives", "options": ["A-3, B-4, C-1, D-2", "A-4, B-3, C-1, D-2", "A-3, B-1, C-4, D-2", "A-2, B-4, C-1, D-3"], "answer": 0, "explain": "NCERT Ch. 5; CACP added." },
    { "id": "ecoag-p7", "type": "short", "label": "Practice (AI-generated)", "q": "What are the three dimensions of food security? (1 line)", "modelAnswer": "Availability, access (physical and economic) and utilisation/absorption of safe, nutritious food (NIOS Geography L17, p. 84)." },
    { "id": "ecoag-p8", "type": "mains", "label": "Practice (AI-generated)", "q": "Examine the challenges of agricultural marketing in India and the reforms needed. (250 words)", "points": ["Fragmented markets, middlemen, storage losses", "APMC, MSP, e-NAM", "2020 farm laws and repeal", "FPOs and cooperatives", "Bihar – APMC repealed in 2006, weak mandi network (added)", "Way forward"] },
    { "id": "ecoag-p9", "type": "mcq", "label": "Practice (AI-generated)", "q": "Which body is the apex institution for rural credit in India?", "options": ["NABARD", "FCI", "CACP", "SIDBI"], "answer": 0, "explain": "Set up in 1982 (NCERT IED Ch. 6, p. 78)." },
    { "id": "ecoag-p10", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The first phase of the Green Revolution covered mainly wheat.", "answer": true, "explain": "NCERT IED p. 24." },
    { "id": "ecoag-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "In which states did land reforms succeed, according to NCERT?", "options": ["Kerala and West Bengal", "Punjab and Haryana", "Bihar and UP", "Gujarat and Maharashtra"], "answer": 0, "explain": "NCERT IED pp. 23–24." }
  ],
  "flashcards": [
    { "q": "Where did land reforms succeed?", "a": "Kerala and West Bengal" },
    { "q": "Green Revolution phase 1 states?", "a": "Punjab, Andhra Pradesh, Tamil Nadu (wheat)" },
    { "q": "Marketed surplus?", "a": "Part of output sold by farmers" },
    { "q": "NABARD year?", "a": "1982" },
    { "q": "SHG women (May 2019)?", "a": "About 6 crore in 54 lakh SHGs" },
    { "q": "e-NAM launched?", "a": "2016" },
    { "q": "Who recommends MSP?", "a": "CACP (added)" },
    { "q": "NFSA grain entitlement?", "a": "5 kg/person/month; AAY 35 kg/household (added)" },
    { "q": "Milk output growth 1951–2021?", "a": "About twelve-fold (Operation Flood)" },
    { "q": "Inland share of fish output value?", "a": "About 75%" },
    { "q": "NABARD set up?", "a": "1982" },
    { "q": "MSP recommended by?", "a": "CACP" },
    { "q": "Inland share of fish output value?", "a": "About 75%" },
    { "q": "NFSA grain per person?", "a": "5 kg a month" }
  ]
});
