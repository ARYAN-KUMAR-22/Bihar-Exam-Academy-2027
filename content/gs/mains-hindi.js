/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/mains-hindi.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "mains-hindi",
  "subjectId": "mains",
  "unitId": "mains-u1",
  "title": "General Hindi (qualifying)",
  "status": "complete",
  "estMinutes": 55,
  "sources": [
    { "label": "BPSC CCE Syllabus – Mains Compulsory Paper 01, General Hindi (official, PDF p. 56)", "path": "00_Official_BPSC/BPSC CCE Syllabus - Prelims and Mains incl. Optionals (Official, updated).pdf" },
    { "label": "60th–62nd CCE Mains – General Hindi (question paper; Kruti Dev text decoded)", "path": "01_Previous_Year_Papers/Mains/60-62nd/60-62nd Mains General Hindi.pdf" },
    { "label": "63rd CCE Mains – General Hindi (question paper; Kruti Dev text decoded)", "path": "01_Previous_Year_Papers/Mains/63rd/63rd Mains General Hindi.pdf" },
    { "label": "64th CCE Mains – General Hindi (question paper; Kruti Dev text decoded)", "path": "01_Previous_Year_Papers/Mains/64th/64th Mains General Hindi.pdf" },
    { "label": "65th CCE Mains – General Hindi (question paper; Kruti Dev text decoded)", "path": "01_Previous_Year_Papers/Mains/65th/65th Mains General Hindi.pdf" },
    { "label": "66th CCE Mains – General Hindi (question paper; scan read with Tesseract OCR)", "path": "01_Previous_Year_Papers/Mains/66th/66th Mains General Hindi.pdf" },
    { "label": "67th CCE Mains – General Hindi (question paper; scan read with Tesseract OCR)", "path": "01_Previous_Year_Papers/Mains/67th/67th Mains General Hindi.pdf" },
    { "label": "68th CCE Mains – General Hindi (question paper; scan read with Tesseract OCR)", "path": "01_Previous_Year_Papers/Mains/68th/68th Mains General Hindi.pdf" },
    { "label": "69th CCE Mains – General Hindi (question paper; scan read with Tesseract OCR)", "path": "01_Previous_Year_Papers/Mains/69th/69th Mains General Hindi.pdf" },
    { "label": "70th CCE Mains – General Hindi (question paper; scan read with Tesseract OCR)", "path": "01_Previous_Year_Papers/Mains/70th/70th Mains General Hindi.pdf" },
    { "label": "71st CCE Mains – General Hindi (question paper; scan read with Tesseract OCR)", "path": "01_Previous_Year_Papers/Mains/71st/71st Mains General Hindi.pdf" },
    { "label": "Integrated 72nd CCE Advertisement, 05-05-2026 – General Hindi 100 marks, 30% (official, Hindi, p. 7)", "path": "00_Official_BPSC/72nd_CCE/72nd CCE (Preliminary) - Advertisement (05-05-2026).pdf" },
    { "label": "Exam Pattern and Syllabus Map (guide made for this library – secondary)", "path": "05_Strategy_and_Techniques/01_Exam_Pattern_and_Syllabus_Map.pdf" }
  ],
  "verifiedNote": "The level of the paper, what it tests and the marks for निबन्ध (30), व्याकरण (30), वाक्य विन्यास (25) and संक्षेपण (15) are from the official syllabus, PDF p. 56 (printed in a legacy Hindi font and read here). The 30% qualifying mark is from the official syllabus (2017 Gazette) and the Integrated 72nd CCE advertisement of 05-05-2026 (p. 7). The 60th–62nd, 63rd, 64th and 65th papers store their text in the legacy Kruti Dev font; it was converted to Unicode with this platform's converter (tools/kruti.mjs) and checked by eye, so questions are quoted from these four papers. The 66th–71st papers are image scans; they were read with Tesseract OCR (Hindi data, tools/ocr-tess.ps1), and the question numbers, marks and quoted items were checked against the page images by eye. Some scans are photos with shadows or a shuffled page order (the 66th), so a few individual items stayed unreadable and are not quoted. Linking the nine questions to the syllabus's four parts (व्याकरण = Q5–9, वाक्य विन्यास = Q3–4) is this platform's reading of the marks, not an official statement. BPSC publishes no answers to this paper; all answers here are written for this platform. All grammar rules and examples are standard Hindi grammar (Class 9–10 level) written for this platform, marked 'added'; there is no Hindi grammar book in the library. December 2026 expansion: diagrams follow the lesson's own tables; grammar trees use standard Hindi grammar (added).",
  "intro": {
    "about": "The compulsory General Hindi paper of BPSC Mains: what the syllabus asks, how the 100 marks are divided, and the grammar, sentence and précis skills needed to pass it safely.",
    "why": "The paper is only qualifying, but it is compulsory – the pattern guide notes that a candidate who fails it is not evaluated in the other papers (added). The level is matric (secondary) of the Bihar School Examination Board (official syllabus p. 56), so steady practice is enough.",
    "outcomes": [
      "Know the four parts of the paper and their marks",
      "Write a clear Hindi निबन्ध of matric level",
      "Revise संधि, समास, उपसर्ग-प्रत्यय, पर्यायवाची, विलोम, मुहावरे",
      "Correct sentences and change sentence types (वाक्य विन्यास)",
      "Write a संक्षेपण (précis) in about one-third of the words"
    ]
  },
  "topics": [
    {
      "id": "paper",
      "title": "1. The paper – पत्र का स्वरूप",
      "source": "Official syllabus, PDF p. 56; 72nd advertisement p. 7; pattern guide (added)",
      "blocks": [
        { "t": "p", "text": "Syllabus (p. 56): इस पत्र में प्रश्न बिहार विद्यालय परीक्षा समिति के माध्यमिक (सेकेण्डरी) स्तर के होंगे। इसमें सरल हिन्दी में अपने भावों को स्पष्टतः एवं शुद्ध-शुद्ध रूप में व्यक्त करने की क्षमता और सहज बोध शक्ति की जाँच की जाएगी।" },
        { "t": "table", "head": ["भाग (Part)", "अंक (Marks)"], "rows": [
          ["निबन्ध (Essay)", "30"],
          ["व्याकरण (Grammar)", "30"],
          ["वाक्य विन्यास (Sentence construction)", "25"],
          ["संक्षेपण (Précis)", "15"],
          ["कुल (Total)", "100"]
        ], "caption": "Marks as given in the official syllabus, PDF p. 56." },
        { "t": "bars", "title": "अंक-विभाजन (official syllabus, p. 56)", "unit": "अंक", "items": [
          { "label": "निबन्ध", "parts": [["अंक", 30]] },
          { "label": "व्याकरण", "parts": [["अंक", 30]] },
          { "label": "वाक्य विन्यास", "parts": [["अंक", 25]] },
          { "label": "संक्षेपण", "parts": [["अंक", 15]] }
        ], "caption": "कुल 100 अंक; 30% लाना ज़रूरी, पर merit में नहीं जुड़ता।" },
        { "t": "callout", "kind": "warn", "title": "Qualifying – but compulsory", "text": "Pass mark 30%; marks are not added to merit (72nd advertisement, p. 7)." },
        { "t": "callout", "kind": "source", "title": "Old papers", "text": "All ten papers from the 60th to the 71st were read for this lesson (see the next topic). The order of questions changed from the 69th onward – practise with the 70th–71st order." },
        { "t": "hinglish", "text": "Level sirf matric ka hai – par shuddh Hindi likhni hai. Spelling aur vaakya ki galti par hi marks katte hain." }
      ]
    },
    {
      "id": "pattern",
      "title": "2. प्रश्नों का ढाँचा – 60th–71st papers",
      "source": "60th–65th General Hindi papers (decoded) and 66th–71st papers (OCR, checked against page images)",
      "blocks": [
        { "t": "p", "text": "The 60th–62nd to 65th papers have the same nine questions and add up to 100. Each paper says: answer all questions, in your own words as far as possible, and write all parts of a question together." },
        { "t": "table", "head": ["Q", "प्रश्न", "अंक", "Syllabus part (platform's reading)"], "rows": [
          ["1", "किसी एक विषय पर लगभग 500 शब्दों में निबंध (6 विकल्प)", "30", "निबन्ध"],
          ["2", "अवतरण का एक-तिहाई शब्दों में सार + उपयुक्त शीर्षक", "15", "संक्षेपण"],
          ["3", "10 अशुद्ध वाक्यों को शुद्ध कीजिए", "1×10 = 10", "वाक्य विन्यास"],
          ["4", "10 में से किन्हीं 5 मुहावरे-लोकोक्तियों का अर्थ + वाक्य-प्रयोग", "3×5 = 15", "वाक्य विन्यास"],
          ["5", "संज्ञा या सर्वनाम की परिभाषा और भेद, सोदाहरण", "10", "व्याकरण"],
          ["6", "पर्यायवाची (दो-दो) – 64th: पर्यायवाची + विलोम", "5", "व्याकरण"],
          ["7", "वाक्यांश के लिए एक शब्द + वाक्य-प्रयोग", "1×5 = 5", "व्याकरण"],
          ["8", "समास-विग्रह और समास का नाम (64th: सर्वनाम)", "1×5 = 5", "व्याकरण"],
          ["9", "प्रत्यय/उपसर्ग से दो-दो शब्द, या शुद्ध वर्तनी (64th)", "1×5 = 5", "व्याकरण"]
        ], "caption": "Q5–9 total 30 and Q3–4 total 25 – matching the syllabus split (this link is the platform's reading)." },
        { "t": "table", "head": ["Paper", "निबंध के विषय (Q1)"], "rows": [
          ["60th–62nd", "रक्षाबंधन; मेरा जीवन लक्ष्य; कम्प्यूटर क्रान्ति; प्रदूषण पर्यावरण; शिक्षक दिवस; अब पछताए होत क्या, जब चिड़िया चुग गई खेत"],
          ["63rd", "नारी शिक्षा का महत्त्व; स्वतंत्रता का अर्थ स्वैराचार नहीं; जीवन में गुरु का स्थान; मेरे सपनों का भारत; मेरी प्रिय पुस्तक; निजभाषा की उन्नति ही सब उन्नति का मूल है"],
          ["64th", "स्वच्छ भारत अभियान; भारत की शिक्षा एवं संस्कृति; तीर्थयात्रा वर्णन; दूरदर्शन द्वारा शिक्षा; मजहब नहीं सिखाता आपस में बैर रखना; परिश्रम स्वर्ग से भी बढ़कर बहुमूल्य वस्तु है"],
          ["65th", "विद्यार्थी और अनुशासन; राष्ट्रीय एकता; विज्ञान की उपलब्धियाँ; बेरोजगारी की समस्या; महँगाई की समस्या; मन के हारे हार है, मन के जीते जीत"],
          ["66th", "भारत की सामाजिक समस्याएँ; वर्तमान समय में गाँधीवाद की प्रासंगिकता; नई शिक्षा नीति–2020; कोरोना काल में क्या खोया क्या पाया?; भारतीय राजनीति में जातिवाद; महिला सशक्तिकरण"],
          ["67th", "आज़ादी का अमृत महोत्सव; स्वच्छ भारत अभियान; लोकतंत्र में अभिव्यक्ति की स्वतंत्रता; सोशल मीडिया–वरदान या अभिशाप; भारत में खेलों का भविष्य; स्वस्थ भारत–आधुनिक भारत की चुनौती"],
          ["68th", "संस्कृति और समाज; महँगाई की समस्या; दहेज प्रथा : एक अभिशाप; आज की भारतीय नारी; आदर्श विद्यार्थी; नई राष्ट्रीय शिक्षा नीति"],
          ["69th", "युवा वर्ग का मादक-द्रव्य सेवन : कारण और समाधान; मातृभाषा का महत्त्व; जातीय हिंसा; वसुधैव कुटुंबकम्; आदिवासी जीवन और संस्कृति; भारतीय वैज्ञानिकों की उपलब्धियाँ"],
          ["70th", "राष्ट्रीय शिक्षा नीति 2020; कृत्रिम बुद्धिमत्ता : वरदान या अभिशाप; बेरोज़गारी की समस्या और आज का युवा; शिक्षक और शिक्षार्थी : बदलते नैतिक मूल्य; किन्नर समाज : समस्या और समाधान; साहित्य और सांस्कृतिक मूल्य"],
          ["71st", "साइबर अपराध एक जटिल और बढ़ती समस्या; राष्ट्र निर्माण में युवा पीढ़ी की भूमिका; कृत्रिम बुद्धिमत्ता से सम्बद्ध नैतिक चिंताएँ (only 3 options)"]
        ] },
        { "t": "p", "text": "66th–68th: the same nine questions in the same order. Q5 (10 marks) was सर्वनाम (66th), संज्ञा अथवा क्रिया (67th) and सर्वनाम अथवा काल (68th). Q6–9 were पर्यायवाची, एक शब्द/संधि, समास/कारक and उपसर्ग/विलोम." },
        { "t": "table", "head": ["Q", "69th (10 questions)", "70th and 71st (9 questions)", "अंक (70th–71st)"], "rows": [
          ["1", "निबंध (6 विकल्प) – 30", "निबंध (71st: only 3 विकल्प)", "30"],
          ["2", "सार + शीर्षक – 10+5", "सार + शीर्षक", "15"],
          ["3", "वाक्य-शुद्धि – 1×10", "मुहावरे-लोकोक्तियाँ (any 5)", "3×5 = 15"],
          ["4", "विशेषण अथवा उपसर्ग-परसर्ग का अंतर – 10", "पर्यायवाची (दो-दो)", "1×5 = 5"],
          ["5", "संज्ञा अथवा क्रिया – 10", "विलोम", "1×5 = 5"],
          ["6", "पर्यायवाची – 5", "70th: संज्ञा अथवा विशेषण; 71st: विशेषण अथवा कारक", "10"],
          ["7", "संधि-विच्छेद + नाम – 5", "संधि-विच्छेद + नाम", "1×5 = 5"],
          ["8", "काल की परिभाषा और भेद – 5", "70th: वाच्य; 71st: क्रिया – परिभाषा और भेद", "5"],
          ["9", "विलोम – 5", "10 अशुद्ध वाक्यों को शुद्ध कीजिए", "1×10 = 10"],
          ["10", "वचन – 5", "–", "–"]
        ], "caption": "From the scans of the 69th, 70th and 71st papers, checked against the page images." },
        { "t": "callout", "kind": "warn", "title": "The pattern changed from the 69th", "text": "The 69th paper had no मुहावरे question and two 10-mark definition questions. The 70th and 71st moved मुहावरे to Q3 and वाक्य-शुद्धि to the last question, and added a 5-mark definition question (वाच्य, क्रिया). The 71st gave only three essay topics. The total is still 100 and all the same skills are tested – only the order and the grammar topics move." },
        { "t": "callout", "kind": "exam", "title": "Repeats", "text": "संज्ञा की परिभाषा और भेद came in the 63rd, 64th, 65th, 67th (अथवा), 69th and 70th; सर्वनाम in the 60th–62nd, 66th and 68th; विशेषण in the 69th, 70th and 71st. नीलकमल/नीलगाय, त्रिलोक and यथाशक्ति/यथाक्रम/यथासमय repeat in समास. 'मैं गाने की कसरत कर रहा हूँ' came in the 63rd, 64th, 67th and 68th, and 'कई रेलवे के कर्मचारियों' in the 67th and 70th. नई शिक्षा नीति was an essay topic in the 66th, 68th and 70th." },
        { "t": "callout", "kind": "warn", "title": "Misprint in the 65th", "text": "The 65th paper's Q3 heading repeats the essay instruction ('किसी एक विषय पर लगभग 500 शब्दों में निबंध लिखिये'), but its ten items and 1×10 marks are sentences to correct, as in the other papers." },
        { "t": "hinglish", "text": "Sawaalon ka order 69th se badla hai, par skills wahi hain – nibandh, saar, muhavare, vakya shuddhi, paryayvachi, vilom, sandhi aur sangya/sarvanam/visheshan ki paribhasha. Yeh 70 marks ka hissa seedha practice se pakka hota hai." }
      ]
    },
    {
      "id": "nibandh",
      "title": "3. निबन्ध – 30 marks",
      "source": "Method written for this platform (added)",
      "blocks": [
        { "t": "list", "items": [
          "सरल, परिचित विषय चुनें – जैसे पर्यावरण, शिक्षा, बिहार का कोई पर्व, विज्ञान, महिला सशक्तिकरण।",
          "रूपरेखा: भूमिका – विषय-विस्तार (3–4 अनुच्छेद) – लाभ/हानि या समस्या/समाधान – उपसंहार।",
          "छोटे वाक्य, शुद्ध वर्तनी; कठिन संस्कृतनिष्ठ शब्दों से बचें।",
          "हर अनुच्छेद में एक विचार; अंत में आशावादी निष्कर्ष।",
          "शब्द-सीमा जो प्रश्न में दी हो, उसका पालन करें।"
        ] },
        { "t": "flow", "title": "निबन्ध की रूपरेखा", "nodes": [
          { "id": "n0", "text": "भूमिका", "kind": "start" },
          { "id": "n1", "text": "विषय-विस्तार (3–4 अनुच्छेद)" },
          { "id": "n2", "text": "लाभ-हानि या समस्या-समाधान" },
          { "id": "n3", "text": "उपसंहार", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "From the list above." },
        { "t": "hinglish", "text": "Nibandh ka formula: Bhoomika – Vistar – Samasya/Samadhan – Upsanhar. Seedhi baat, saaf Hindi." }
      ]
    },
    {
      "id": "vyakaran",
      "title": "4. व्याकरण – 30 marks",
      "source": "Standard Hindi grammar (added)",
      "blocks": [
        { "t": "table", "head": ["विषय", "उदाहरण"], "rows": [
          ["स्वर संधि", "विद्या + आलय = विद्यालय (दीर्घ); सूर्य + उदय = सूर्योदय (गुण); सदा + एव = सदैव (वृद्धि); इति + आदि = इत्यादि (यण्)"],
          ["व्यंजन / विसर्ग संधि", "जगत् + नाथ = जगन्नाथ; निः + चल = निश्चल"],
          ["समास", "यथाशक्ति (अव्ययीभाव); राजपुत्र – राजा का पुत्र (तत्पुरुष); नीलकमल (कर्मधारय); चौराहा (द्विगु); माता-पिता (द्वंद्व); दशानन – रावण (बहुव्रीहि)"],
          ["उपसर्ग", "प्र + गति = प्रगति; अनु + शासन = अनुशासन; उप + कार = उपकार"],
          ["प्रत्यय", "सुंदर + ता = सुंदरता; पढ़ + आई = पढ़ाई; धर्म + इक = धार्मिक"],
          ["पर्यायवाची", "जल – नीर, वारि, अंबु, तोय; सूर्य – रवि, दिनकर, भानु, दिवाकर"],
          ["विलोम", "आस्तिक – नास्तिक; उन्नति – अवनति; कृतज्ञ – कृतघ्न; आदान – प्रदान"],
          ["अनेक शब्दों के लिए एक शब्द", "जिसका कोई शत्रु न हो – अजातशत्रु; कम बोलने वाला – मितभाषी; जो ईश्वर को न माने – नास्तिक"],
          ["वर्तनी शुद्धि", "आर्शीवाद → आशीर्वाद; उज्वल → उज्ज्वल; अतिथी → अतिथि; कवियत्री → कवयित्री; सन्यासी → संन्यासी"]
        ], "caption": "Standard grammar examples written for this platform (added)." },
        { "t": "tree", "title": "संधि के भेद (standard grammar, added)", "root": { "text": "संधि", "children": [{ "text": "स्वर संधि", "children": [{ "text": "दीर्घ", "note": "विद्यालय" }, { "text": "गुण", "note": "सूर्योदय" }, { "text": "वृद्धि", "note": "सदैव" }, { "text": "यण्", "note": "इत्यादि" }] }, { "text": "व्यंजन संधि", "note": "जगन्नाथ" }, { "text": "विसर्ग संधि", "note": "निश्चल" }] } },
        { "t": "tree", "title": "समास के भेद (standard grammar, added)", "root": { "text": "समास", "children": [{ "text": "अव्ययीभाव", "note": "यथाशक्ति" }, { "text": "तत्पुरुष", "note": "राजपुत्र" }, { "text": "कर्मधारय", "note": "नीलकमल" }, { "text": "द्विगु", "note": "त्रिलोक" }, { "text": "द्वंद्व", "note": "माता-पिता" }, { "text": "बहुव्रीहि", "note": "लंबोदर" }] } },
        { "t": "table", "head": ["मुहावरा / लोकोक्ति", "अर्थ"], "rows": [
          ["आँख का तारा", "बहुत प्यारा"],
          ["नौ दो ग्यारह होना", "भाग जाना"],
          ["दाँतों तले उँगली दबाना", "आश्चर्य करना"],
          ["अधजल गगरी छलकत जाय", "कम ज्ञानी अधिक दिखावा करता है"],
          ["जिसकी लाठी उसकी भैंस", "शक्तिशाली की ही चलती है"],
          ["नाच न जाने आँगन टेढ़ा", "अपनी कमी का दोष दूसरों पर डालना"]
        ] },
        { "t": "callout", "kind": "tip", "title": "मुहावरे का वाक्य-प्रयोग", "text": "अर्थ के साथ ऐसा वाक्य बनाएँ जिससे अर्थ स्पष्ट हो: 'पुलिस को देखते ही चोर नौ दो ग्यारह हो गया।'" },
        { "t": "hinglish", "text": "Sandhi mein jodna, samas mein chhota karna – 'vidya + aalay' sandhi, 'raja ka putra = rajputra' samas." }
      ]
    },
    {
      "id": "vakya",
      "title": "5. वाक्य विन्यास – 25 marks",
      "source": "Standard Hindi grammar (added)",
      "blocks": [
        { "t": "table", "head": ["अशुद्ध वाक्य", "शुद्ध वाक्य", "नियम"], "rows": [
          ["मैंने घर जाना है।", "मुझे घर जाना है।", "'जाना है' के साथ 'मुझे'"],
          ["उसने मुझे बोला।", "उसने मुझसे कहा।", "'कहना' के साथ 'से'"],
          ["कृपया करके बैठिए।", "कृपया बैठिए।", "पुनरुक्ति (repetition) हटाएँ"],
          ["प्रत्येक छात्रों को पुस्तक मिली।", "प्रत्येक छात्र को पुस्तक मिली।", "'प्रत्येक' के साथ एकवचन"],
          ["मेरे को पानी चाहिए।", "मुझे पानी चाहिए।", "'मेरे को' अशुद्ध"],
          ["वह सबसे श्रेष्ठतम है।", "वह सबसे श्रेष्ठ है।", "दोहरी तुलना हटाएँ"]
        ], "caption": "Examples written for this platform (added)." },
        { "t": "table", "head": ["रचना के आधार पर", "पहचान", "उदाहरण"], "rows": [
          ["सरल वाक्य", "एक ही मुख्य क्रिया", "राम पढ़कर सो गया।"],
          ["संयुक्त वाक्य", "दो स्वतंत्र वाक्य – और, परंतु, या, इसलिए", "राम ने पढ़ा और सो गया।"],
          ["मिश्र वाक्य", "एक प्रधान + आश्रित उपवाक्य – कि, जो, क्योंकि, यदि", "जब राम ने पढ़ लिया, तब वह सो गया।"]
        ] },
        { "t": "tree", "title": "वाक्य परिवर्तन – सरल वाक्य से", "root": { "text": "सरल वाक्य", "note": "एक मुख्य क्रिया", "children": [{ "text": "संयुक्त वाक्य", "note": "'और', 'इसलिए' जोड़ें" }, { "text": "मिश्र वाक्य", "note": "'जब…तब', 'जो…वह', 'क्योंकि' लगाएँ" }] }, "caption": "From the table and tip in this topic." },
        { "t": "callout", "kind": "tip", "title": "वाक्य परिवर्तन", "text": "अर्थ न बदले – केवल रचना बदले। सरल → संयुक्त में 'और/इसलिए' जोड़ें; सरल → मिश्र में 'जब…तब / जो…वह / क्योंकि' लगाएँ।" },
        { "t": "hinglish", "text": "Galti dhoondhne ke liye check karo: ling, vachan, karak ('ne', 'ko', 'se'), aur dohrav (repetition)." }
      ]
    },
    {
      "id": "sankshepan",
      "title": "6. संक्षेपण – 15 marks",
      "source": "Method written for this platform (added)",
      "blocks": [
        { "t": "list", "items": [
          "अनुच्छेद को दो बार पढ़ें; मुख्य विचार रेखांकित करें।",
          "उदाहरण, उद्धरण, दोहराव और अलंकार हटा दें।",
          "अपने शब्दों में, अन्य पुरुष (third person) और भूतकाल/सामान्य वर्तमान में लिखें।",
          "लंबाई लगभग मूल का एक-तिहाई रखें (जब तक प्रश्न अलग सीमा न दे)।",
          "एक उपयुक्त शीर्षक दें, यदि माँगा गया हो।",
          "अंत में शब्द गिनें और मिलान करें कि कोई मुख्य बात छूटी न हो।"
        ] },
        { "t": "flow", "title": "संक्षेपण के चरण", "nodes": [
          { "id": "n0", "text": "अनुच्छेद दो बार पढ़ें", "kind": "start" },
          { "id": "n1", "text": "मुख्य विचार रेखांकित करें" },
          { "id": "n2", "text": "उदाहरण, उद्धरण और दोहराव हटाएँ" },
          { "id": "n3", "text": "अपने शब्दों में, लगभग एक-तिहाई लंबाई में लिखें" },
          { "id": "n4", "text": "उपयुक्त शीर्षक दें", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "From the list above and the paper's Q2 (सार + शीर्षक)." },
        { "t": "callout", "kind": "tip", "title": "उदाहरण (added)", "text": "मूल (36 शब्द): 'वृक्ष हमारे जीवन के लिए अत्यंत आवश्यक हैं। वे हमें शुद्ध वायु देते हैं, वर्षा लाने में सहायक होते हैं, मिट्टी के कटाव को रोकते हैं और अनेक पशु-पक्षियों को आश्रय देते हैं। इसलिए हमें वृक्ष लगाने चाहिए।' संक्षेपण (12 शब्द): 'वृक्ष वायु, वर्षा, मिट्टी और जीवों के लिए आवश्यक हैं; इन्हें लगाना चाहिए।' शीर्षक: वृक्षों का महत्त्व।" },
        { "t": "hinglish", "text": "Sankshepan = ek-tihai lambai, apne shabd, koi example nahi, aur ek title." }
      ]
    },
    {
      "id": "traps",
      "title": "7. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'General Hindi के अंक merit में जुड़ते हैं' → नहीं; केवल 30% लाना ज़रूरी है।",
          "'सदैव में गुण संधि है' → सदा + एव = सदैव, वृद्धि संधि।",
          "'त्रिलोक बहुव्रीहि है' → तीन लोकों का समाहार, द्विगु समास।",
          "'मैंने घर जाना है' शुद्ध है → शुद्ध: 'मुझे घर जाना है।'",
          "'संक्षेपण में उदाहरण भी रखें' → उदाहरण और दोहराव हटाएँ; लंबाई लगभग एक-तिहाई।",
          "'प्रश्नों का क्रम हर साल एक जैसा है' → 69th से क्रम बदला; 70th–71st का क्रम देखकर अभ्यास करें।"
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "General Hindi is qualifying but compulsory: essay, grammar, sentence correction and précis at matriculation level." },
        { "t": "hinglish", "text": "Hindi paper sirf qualifying hai, par 30% zaroori. Sandhi aur samas ke bhed yaad rakho. Sankshepan ek-tihai." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "सदा + एव = सदैव is वृद्धि संधि (standard grammar, added)."
    ],
    "mains": [
      "65th Q1: किसी एक विषय पर लगभग 500 शब्दों में निबंध – जैसे 'मन के हारे हार है, मन के जीते जीत' (30)",
      "64th Q2: अवतरण का एक-तिहाई शब्दों में सार लिखते हुए उसका उपयुक्त शीर्षक दीजिए (15)",
      "63rd Q3: अशुद्ध वाक्य शुद्ध कीजिए – 'देश में अनेकों नेता हैं।', 'कृपया आप ही यह बताने की कृपा करें।' (1×10)",
      "65th Q4: मुहावरे-लोकोक्तियाँ – 'जीती मक्खी निगलना', 'अधजल गगरी छलकत जाए', 'घर की मुर्गी दाल बराबर' (3×5)",
      "64th Q5: संज्ञा की परिभाषा देते हुए उसके भेदों पर सोदाहरण प्रकाश डालिए (10)",
      "60th–62nd Q8: समास-विग्रह – आजीवन, यथाशक्ति, नवग्रह, त्रिलोक, नीलकमल (1×5)",
      "64th Q9: शुद्ध रूप लिखिए – उपरोक्त, आर्शिवाद, महत्त्वाकांछा, दुस्कर, निश्पक्ष (1×5)",
      "66th Q7: वाक्यांश के लिए एक शब्द – 'जिसकी उपमा न हो सके', 'जिसका कोई शत्रु न जन्मा हो' (1×5)",
      "69th Q10: हिन्दी में वचन कितने प्रकार के होते हैं? उदाहरण सहित लिखिए। (5)",
      "70th Q8: वाच्य की परिभाषा देते हुए उसके भेदों को स्पष्ट कीजिए। (5)",
      "71st Q1: कृत्रिम बुद्धिमत्ता से सम्बद्ध नैतिक चिंताएँ – लगभग 500 शब्दों में निबंध (30)",
      "71st Q3: मुहावरे-लोकोक्तियाँ – 'साँप छछूँदर की गति होना', 'ओखली में सिर दिया तो मूसल का क्या डर' (5×3)",
      "71st Q6: विशेषण की परिभाषा देते हुए उसके भेदों को समझाइए। अथवा कारक … (10)"
    ],
    "pyqIds": [],
    "note": "Quoted from the 60th–62nd to 65th papers (Kruti Dev text decoded for this platform) and the 66th–71st papers (scans read with Tesseract OCR and checked against the page images). BPSC publishes no answer key for this paper; answers in Practice are written for this platform."
  },
  "summary": {
    "points": [
      "Compulsory paper of matric (BSEB secondary) level.",
      "Tests clear, correct expression in simple Hindi and comprehension.",
      "निबन्ध 30 + व्याकरण 30 + वाक्य विन्यास 25 + संक्षेपण 15 = 100.",
      "Qualifying only – pass mark 30% (72nd advertisement).",
      "60th–65th papers: 9 fixed questions – निबंध (500 words) 30, सार 15, वाक्य-शुद्धि 10, मुहावरे 15, संज्ञा/सर्वनाम 10, then पर्यायवाची, एक शब्द, समास, प्रत्यय/वर्तनी 5 each.",
      "From the 69th the order changed; 70th–71st: निबंध 30, सार 15, मुहावरे 15, पर्यायवाची 5, विलोम 5, परिभाषा 10, संधि 5, परिभाषा 5, वाक्य-शुद्धि 10.",
      "Grammar: संधि, समास, उपसर्ग-प्रत्यय, पर्यायवाची, विलोम, एक शब्द, वर्तनी, मुहावरे.",
      "Sentences: शुद्धि and सरल/संयुक्त/मिश्र परिवर्तन.",
      "संक्षेपण: about one-third length, own words, title.",
      "Practise with the 70th–71st order of questions, since the order changed from the 69th."
    ],
    "dates": [],
    "terms": [["संधि", "Joining of sounds – विद्या + आलय = विद्यालय"], ["समास", "Shortening of words – राजा का पुत्र = राजपुत्र"], ["संक्षेपण", "Précis – shortening a passage in own words"], ["मिश्र वाक्य", "Main clause + dependent clause (कि, जो, क्योंकि)"], ["संक्षेपण", "मूल अनुच्छेद का लगभग एक-तिहाई में सार, शीर्षक सहित"], ["द्विगु", "पहला पद संख्यावाची हो, जैसे त्रिलोक"]],
    "memory": ["30-30-25-15 = 100", "Sandhi jode, samas chhota kare", "Sankshepan = 1/3", "30-30-25-15; दीर्घ-गुण-वृद्धि-यण्; एक-तिहाई सार"]
  },
  "practice": [
    { "id": "mhin-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "According to the official syllabus, how many marks does संक्षेपण carry in Mains General Hindi?", "options": ["10", "15", "25", "30"], "answer": 1, "explain": "निबन्ध 30, व्याकरण 30, वाक्य विन्यास 25, संक्षेपण 15 (p. 56)." },
    { "id": "mhin-p2", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The questions in General Hindi are of the secondary (matric) level of the Bihar School Examination Board.", "answer": true, "explain": "Official syllabus p. 56." },
    { "id": "mhin-p3", "type": "mcq", "label": "Practice (AI-generated)", "q": "'सूर्योदय' में कौन-सी संधि है?", "options": ["दीर्घ", "गुण", "वृद्धि", "यण्"], "answer": 1, "explain": "अ + उ = ओ – गुण संधि।" },
    { "id": "mhin-p4", "type": "mcq", "label": "Practice (AI-generated)", "q": "'दशानन' में कौन-सा समास है?", "options": ["द्विगु", "कर्मधारय", "बहुव्रीहि", "तत्पुरुष"], "answer": 2, "explain": "दस हैं आनन जिसके – अर्थात रावण; अन्य पद प्रधान – बहुव्रीहि।" },
    { "id": "mhin-p5", "type": "mcq", "label": "Practice (AI-generated)", "q": "शुद्ध वर्तनी चुनिए:", "options": ["आर्शीवाद", "आशीर्वाद", "आशिर्वाद", "आर्शिवाद"], "answer": 1, "explain": "आशीः + वाद = आशीर्वाद।" },
    { "id": "mhin-p6", "type": "mcq", "label": "Practice (AI-generated)", "q": "'कृतज्ञ' का विलोम है:", "options": ["अज्ञ", "कृतघ्न", "विज्ञ", "अकृत"], "answer": 1, "explain": "उपकार मानने वाला – कृतज्ञ; न मानने वाला – कृतघ्न।" },
    { "id": "mhin-p7", "type": "mcq", "label": "Practice (AI-generated)", "q": "शुद्ध वाक्य चुनिए:", "options": ["मैंने घर जाना है।", "मेरे को घर जाना है।", "मुझे घर जाना है।", "मैं को घर जाना है।"], "answer": 2, "explain": "'जाना है' के साथ 'मुझे'।" },
    { "id": "mhin-p8", "type": "mcq", "label": "Practice (AI-generated)", "q": "'जो विद्यार्थी परिश्रम करता है, वह सफल होता है।' – यह कौन-सा वाक्य है?", "options": ["सरल", "संयुक्त", "मिश्र", "आज्ञार्थक"], "answer": 2, "explain": "'जो…वह' – प्रधान और आश्रित उपवाक्य – मिश्र वाक्य।" },
    { "id": "mhin-p9", "type": "short", "label": "Practice (AI-generated)", "q": "'नौ दो ग्यारह होना' का अर्थ लिखकर वाक्य में प्रयोग कीजिए।", "modelAnswer": "अर्थ: भाग जाना। प्रयोग: पुलिस को आते देखकर चोर नौ दो ग्यारह हो गया।" },
    { "id": "mhin-p10", "type": "short", "label": "Practice (AI-generated)", "q": "संक्षेपण कीजिए और शीर्षक दीजिए: 'समय अमूल्य है। जो व्यक्ति समय का सदुपयोग करता है, वह जीवन में सफल होता है। बीता हुआ समय कभी लौटकर नहीं आता, इसलिए हमें हर पल का उपयोग अच्छे कार्यों में करना चाहिए।'", "modelAnswer": "शीर्षक: समय का महत्त्व। संक्षेपण: समय अमूल्य है और लौटता नहीं; उसका सदुपयोग ही सफलता देता है।" },
    { "id": "mhin-p11", "type": "mains", "label": "Practice (AI-generated)", "q": "'बिहार में बाढ़: समस्या और समाधान' पर निबन्ध की रूपरेखा बनाइए।", "points": ["भूमिका: उत्तर बिहार की नदियाँ – कोसी, गंडक, बागमती", "कारण: नेपाल से आने वाली नदियाँ, गाद, तटबंध टूटना", "प्रभाव: जन-धन, कृषि, पलायन", "समाधान: पूर्व चेतावनी, जल प्रबंधन, भारत–नेपाल सहयोग", "उपसंहार: आपदा को अवसर में बदलने का संकल्प"] },
    { "id": "mhin-p12", "type": "short", "label": "Mains PYQ – 63rd/64th/60th–62nd Q3 (answers written for this platform)", "q": "अशुद्ध वाक्यों को शुद्ध कीजिए:\n(क) देश में अनेकों नेता हैं। (63rd)\n(ख) कृपया आप ही यह बताने की कृपा करें। (63rd)\n(ग) गुरु के ऊपर श्रद्धा रखनी चाहिये। (64th)\n(घ) मैं यह काम नहीं किया है। (60th–62nd)\n(ङ) उसने संतोष का सांस ली। (60th–62nd)", "modelAnswer": "(क) देश में अनेक नेता हैं। ('अनेक' स्वयं बहुवचन है)\n(ख) आप ही यह बताने की कृपा करें। (पुनरुक्ति हटाई)\n(ग) गुरु पर श्रद्धा रखनी चाहिए।\n(घ) मैंने यह काम नहीं किया है। (सकर्मक भूतकाल में 'ने')\n(ङ) उसने संतोष की साँस ली। ('साँस' स्त्रीलिंग)" },
    { "id": "mhin-p13", "type": "mcq", "label": "Mains PYQ – 65th Q4 (answer written for this platform)", "q": "'जीती मक्खी निगलना' (65th) का अर्थ है:", "options": ["बहुत भूखा होना", "जान-बूझकर गलत या अनुचित बात स्वीकार करना", "बहुत परिश्रम करना", "किसी को धोखा देना"], "answer": 1, "explain": "जान-बूझकर अनुचित बात मान लेना। Compare the 70th Essay proverb 'Jiate machhi nahin ghontai'." },
    { "id": "mhin-p14", "type": "match", "label": "Mains PYQ – 60th–62nd/63rd/65th Q8 (answer written for this platform)", "q": "समस्त पद और समास का मिलान कीजिए:\nA. यथाशक्ति  B. त्रिलोक  C. नीलकमल  D. नीलकंठ (शिव)\n1. कर्मधारय  2. बहुव्रीहि  3. अव्ययीभाव  4. द्विगु", "options": ["A-3, B-4, C-1, D-2", "A-4, B-3, C-1, D-2", "A-3, B-4, C-2, D-1", "A-1, B-4, C-3, D-2"], "answer": 0, "explain": "यथाशक्ति – शक्ति के अनुसार (अव्ययीभाव); त्रिलोक – तीन लोकों का समाहार (द्विगु); नीलकमल – नीला है जो कमल (कर्मधारय); नीलकंठ – नीला है कंठ जिसका, अर्थात शिव (बहुव्रीहि)।" },
    { "id": "mhin-p15", "type": "short", "label": "Mains PYQ – 64th Q9 (answers written for this platform)", "q": "शुद्ध रूप लिखिए (64th): उपरोक्त, आर्शिवाद, महत्त्वाकांछा, मान्यनीय, दुस्कर, उत्तरदाई, निश्पक्ष, रचइता, औसधी", "modelAnswer": "उपर्युक्त, आशीर्वाद, महत्त्वाकांक्षा, माननीय, दुष्कर, उत्तरदायी, निष्पक्ष, रचयिता, औषधि" },
    { "id": "mhin-p16", "type": "short", "label": "Mains PYQ – 63rd/65th Q7 (answers written for this platform)", "q": "वाक्यांश के लिए एक शब्द: (क) जिसे ईश्वर में विश्वास नहीं है (ख) जो कहा न जा सके (ग) नहीं मरने वाला (घ) जो कभी बूढ़ा न हो (ङ) जो सब कुछ जानता हो (च) जिसकी पत्नी मर गई हो", "modelAnswer": "(क) नास्तिक (ख) अकथनीय (ग) अमर (घ) अजर (ङ) सर्वज्ञ (च) विधुर – प्रश्न में हर शब्द का वाक्य-प्रयोग भी माँगा जाता है।" },
    { "id": "mhin-p17", "type": "mains", "label": "Mains PYQ – 65th Q2 (points written for this platform)", "q": "65th: स्वास्थ्य और व्यायाम वाले अवतरण का एक-तिहाई शब्दों में सार लिखते हुए उपयुक्त शीर्षक दीजिए। (अवतरण: स्वस्थ शरीर वाला मनुष्य ही सुख भोग सकता है … पौष्टिक भोजन और व्यायाम … तीन सावधानियाँ … व्यायाम के लाभ)", "points": ["शीर्षक: व्यायाम और स्वास्थ्य (या: स्वस्थ शरीर, सुखी जीवन)", "मुख्य विचार: सुखी जीवन के लिए स्वस्थ शरीर; उसके लिए पौष्टिक भोजन और व्यायाम आवश्यक", "सावधानियाँ एक वाक्य में: आयु-क्षमता के अनुसार, सही व्यायाम और मात्रा, खुले शुद्ध वायु वाले स्थान में", "लाभ एक वाक्य में: रक्त-संचार, पाचन, पुष्ट शरीर, कम थकान, स्वस्थ मस्तिष्क", "लंबाई मूल का लगभग एक-तिहाई; अपने शब्दों में"] },
    { "id": "mhin-p18", "type": "short", "label": "Mains PYQ – 71st Q9 (answers written for this platform)", "q": "अशुद्ध वाक्यों को शुद्ध कीजिए (71st): (क) वे परस्पर एक-दूसरे से लड़ते हैं। (ख) तीन शहर का नाम बताइए। (ग) तुम्हारा दर्शन दुर्लभ है। (घ) मैं भोजन कर लिया हूँ। (ङ) मुझे किसी के ऊपर विश्वास नहीं है। (च) वह दण्ड देने के योग्य है। (छ) बहुत से कालेज के विद्यार्थी जमा हुए। (ज) मैं तेरे को एक घड़ी दूँगा। (झ) यह मेरी पैत्तिक सम्पत्ति है। (ञ) सभी सदस्य अपनी राय दें।", "modelAnswer": "(क) वे परस्पर लड़ते हैं। / वे एक-दूसरे से लड़ते हैं। (ख) तीन शहरों के नाम बताइए। (ग) तुम्हारे दर्शन दुर्लभ हैं। (घ) मैंने भोजन कर लिया है। (ङ) मुझे किसी पर विश्वास नहीं है। (च) वह दण्ड पाने के योग्य है। (छ) कॉलेज के बहुत-से विद्यार्थी एकत्र हुए। (ज) मैं तुझे एक घड़ी दूँगा। (झ) यह मेरी पैतृक सम्पत्ति है। (ञ) सभी सदस्य अपनी-अपनी राय दें।" },
    { "id": "mhin-p19", "type": "short", "label": "Mains PYQ – 69th Q7 (answers written for this platform)", "q": "संधि-विच्छेद कीजिए और संधि का नाम लिखिए (69th): उद्धत, कुलांगार, वाङ्मय, दशानन, जलाभिषेक, पुनरागमन, प्रत्याख्यान, चिन्मय", "modelAnswer": "उद्धत = उत् + हत (व्यंजन); कुलांगार = कुल + अंगार (दीर्घ स्वर); वाङ्मय = वाक् + मय (व्यंजन); दशानन = दश + आनन (दीर्घ स्वर); जलाभिषेक = जल + अभिषेक (दीर्घ स्वर); पुनरागमन = पुनः + आगमन (विसर्ग); प्रत्याख्यान = प्रति + आख्यान (यण् स्वर); चिन्मय = चित् + मय (व्यंजन)।" },
    { "id": "mhin-p20", "type": "short", "label": "Mains PYQ – 70th Q5 (answers written for this platform)", "q": "विलोम शब्द लिखिए (70th): अकाल, अलभ्य, कृतज्ञ, तनय, प्राची, रत, अश्लील", "modelAnswer": "अकाल – सुकाल; अलभ्य – लभ्य; कृतज्ञ – कृतघ्न; तनय – तनया; प्राची – प्रतीची; रत – विरत; अश्लील – श्लील।" },
    { "id": "mhin-p21", "type": "mcq", "label": "Mains PYQ – 68th Q4 (answer written for this platform)", "q": "'ऊँट के मुँह में जीरा' (68th) का अर्थ है:", "options": ["बहुत स्वादिष्ट भोजन", "आवश्यकता से बहुत कम वस्तु मिलना", "बड़े आदमी की छोटी बात", "व्यर्थ परिश्रम करना"], "answer": 1, "explain": "ज़रूरत बहुत बड़ी हो और मिले बहुत थोड़ा। प्रयोग: पहलवान के लिए एक रोटी तो ऊँट के मुँह में जीरा है।" },
    { "id": "mhin-p22", "type": "mcq", "label": "Practice (AI-generated)", "q": "'नीलकमल' में कौन-सा समास है?", "options": ["कर्मधारय", "द्विगु", "द्वंद्व", "बहुव्रीहि"], "answer": 0, "explain": "नीला है जो कमल – विशेषण-विशेष्य, कर्मधारय।" },
    { "id": "mhin-p23", "type": "mcq", "label": "Practice (AI-generated)", "q": "According to the official syllabus, वाक्य विन्यास carries how many marks?", "options": ["25", "30", "15", "20"], "answer": 0, "explain": "Official syllabus, PDF p. 56." },
    { "id": "mhin-p24", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: 'सदैव' (सदा + एव) में वृद्धि संधि है।", "answer": true, "explain": "आ + ए = ऐ, वृद्धि संधि।" }
  ],
  "flashcards": [
    { "q": "General Hindi marks split?", "a": "निबन्ध 30, व्याकरण 30, वाक्य विन्यास 25, संक्षेपण 15" },
    { "q": "Level of the paper?", "a": "Matric (BSEB secondary)" },
    { "q": "Pass mark?", "a": "30%" },
    { "q": "विद्यालय – संधि?", "a": "विद्या + आलय – दीर्घ" },
    { "q": "सदैव – संधि?", "a": "सदा + एव – वृद्धि" },
    { "q": "चौराहा – समास?", "a": "द्विगु" },
    { "q": "माता-पिता – समास?", "a": "द्वंद्व" },
    { "q": "जिसका कोई शत्रु न हो?", "a": "अजातशत्रु" },
    { "q": "उज्वल – शुद्ध रूप?", "a": "उज्ज्वल" },
    { "q": "संक्षेपण की लंबाई?", "a": "लगभग मूल का एक-तिहाई" },
    { "q": "General Hindi में पास अंक?", "a": "30%" },
    { "q": "त्रिलोक में समास?", "a": "द्विगु" },
    { "q": "सदैव में संधि?", "a": "वृद्धि" },
    { "q": "संक्षेपण की लंबाई?", "a": "लगभग एक-तिहाई" }
  ]
});
