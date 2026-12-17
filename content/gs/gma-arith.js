/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/gma-arith.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "gma-arith",
  "subjectId": "gma",
  "unitId": "gma-u1",
  "title": "Percentage, ratio, average, time & work",
  "status": "complete",
  "estMinutes": 67,
  "sources": [
    { "label": "NCERT Class 8 – Ganita Prakash Part II, Ch. 1 \"Fractions in Disguise\" (percentages, profit and loss, compounding; pp. 1–32)", "path": "02_NCERT_Books/English/Mathematics/Class 08 - Ganita Prakash Part II/Chapter 01.pdf" },
    { "label": "NCERT Class 8 – Ganita Prakash Part I, Ch. 7 \"Proportional Reasoning-1\" (pp. 159–)", "path": "02_NCERT_Books/English/Mathematics/Class 08 - Ganita Prakash Part I/Chapter 07.pdf" },
    { "label": "NCERT Class 8 – Ganita Prakash Part II, Ch. 3 \"Proportional Reasoning-2\" (pp. 55–69)", "path": "02_NCERT_Books/English/Mathematics/Class 08 - Ganita Prakash Part II/Chapter 03.pdf" },
    { "label": "NCERT Class 7 – Ganita Prakash Part II, Ch. 5 \"Connecting the Dots...\" (average, pp. 97–135)", "path": "02_NCERT_Books/English/Mathematics/Class 07 - Ganita Prakash Part II/Chapter 05.pdf" },
    { "label": "BPSC 71st CCE Prelims GS (English) – question paper", "path": "01_Previous_Year_Papers/Prelims/71st CCE 2025 Prelims GS (English).pdf" },
    { "label": "BPSC 69th CCE Prelims GS (English) – question paper", "path": "01_Previous_Year_Papers/Prelims/69th CCE 2023 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "Percentages, percentage change, profit, loss and discount, compounding, ratios, direct and inverse proportion and the average follow NCERT Ganita Prakash Class 8 (Parts I and II) and Class 7 Part II (printed pages shown). Simple-interest, time-and-work, speed-unit and successive-percentage formulas are not in these chapters; they are written for this platform and marked 'added'. Worked PYQs use official BPSC answers; the working is ours unless the official remark is quoted. Practice questions are written for this platform. December 2026 expansion: diagrams follow the lesson's NCERT examples; worked examples with made-up numbers are labelled illustrative.",
  "intro": {
    "about": "The arithmetic behind GMA: percentages and percentage change, profit, loss and discount, simple and compound interest, ratio and proportion, averages, ages, time and work, and speed, time and distance.",
    "why": "BPSC sets 2–5 arithmetic questions a year (ages and land-percentage puzzles in the 69th–71st). The same skills decide Economy questions on growth rates and shares, and save time across the paper.",
    "outcomes": [
      "Convert between fractions, decimals and percentages and find percentage change",
      "Solve profit, loss, discount and interest questions",
      "Use ratio, direct and inverse proportion and the unitary method",
      "Find averages and solve age problems with simple equations",
      "Solve time-and-work and speed-distance questions quickly"
    ]
  },
  "topics": [
    {
      "id": "percent",
      "title": "1. Percentages and percentage change",
      "source": "NCERT GP 8 Pt II Ch. 1, pp. 1, 5, 15–16",
      "blocks": [
        { "t": "p", "text": "'Per cent' comes from the Latin per centum, 'out of a hundred'; 25% means 25 out of every 100. A percentage is simply a fraction with denominator 100 – 50% of s = 50/100 × s = s/2 (NCERT p. 1). The idea of 'per hundred' already appears in Kautilya's Arthashastra in rates of interest (p. 5)." },
        { "t": "p", "text": "Percentage increase = (amount of increase ÷ original amount) × 100. If tomatoes rose from ₹30 to ₹42, the increase is ₹12, i.e. 12/30 × 100 = 40% (p. 15). 'q is 65% more than p' means q = 1.65p (p. 16)." },
        { "t": "flow", "title": "Percentage change in three steps", "nodes": [
          { "id": "n0", "text": "Find the change: new value – original value", "kind": "start" },
          { "id": "n1", "text": "Divide by the original value" },
          { "id": "n2", "text": "Multiply by 100" },
          { "id": "n3", "text": "NCERT p. 15: ₹30 → ₹42 is 12/30 × 100 = 40%", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "From the paragraph above." },
        { "t": "table", "head": ["Fraction", "Percentage", "Fraction", "Percentage"], "rows": [
          ["1/2", "50%", "1/8", "12.5%"],
          ["1/3", "33⅓%", "1/9", "11.1%"],
          ["1/4", "25%", "1/10", "10%"],
          ["1/5", "20%", "1/11", "9.09%"],
          ["1/6", "16⅔%", "1/12", "8⅓%"],
          ["1/7", "14.28%", "1/20", "5%"]
        ], "caption": "Learn these by heart – they turn percentage sums into fraction sums" },
        { "t": "callout", "kind": "tip", "title": "Successive changes (added)", "text": "Two changes of a% and b% give a net change of a + b + ab/100 per cent. A 10% rise followed by a 10% fall: 10 – 10 – 100/100 = –1%, a net 1% fall." },
        { "t": "bars", "title": "Worked example (illustrative numbers): ₹100 after +10% then –10%", "unit": "₹", "items": [
          { "label": "Start", "parts": [["Price", 100]] },
          { "label": "After a 10% rise", "parts": [["Price", 110]] },
          { "label": "After a 10% fall", "parts": [["Price", 99]], "note": "net 1% fall" }
        ], "caption": "The fall is 10% of 110, not of 100, so the price ends at ₹99." },
        { "t": "callout", "kind": "exam", "title": "Worked PYQ – 69th land puzzle", "text": "Ramesh and Suresh each own 100 sq yards. Ramesh takes 10% of Suresh's land (10), so Ramesh has 110 and Suresh 90. Later Ramesh sells back 10% of his total (11): Ramesh 99, Suresh 101. Official key: Suresh's land is more." },
        { "t": "hinglish", "text": "Percentage = 100 waala fraction. 'Kis par' (base) dhyan se dekho – increase hamesha purani value par nikalta hai." }
      ]
    },
    {
      "id": "profit",
      "title": "2. Profit, loss, discount and interest",
      "source": "NCERT GP 8 Pt II Ch. 1, pp. 16–22",
      "blocks": [
        { "t": "p", "text": "The marked price is the price the shopkeeper quotes (sometimes the MRP); the selling price is what the customer pays after any discount; the cost price is what the shopkeeper paid for the item (NCERT p. 16). If SP > CP there is a profit, if SP < CP a loss. Profit % is reckoned on the cost price: a sweater bought at ₹300 and sold at ₹430 gives 130/300 × 100 = 43.3% (p. 17). A discount is a reduction on the marked price – '30% off' (p. 18)." },
        { "t": "flow", "title": "From marked price to profit", "nodes": [
          { "id": "n0", "text": "Marked price (MP)", "kind": "start" },
          { "id": "n1", "text": "Minus discount, counted on the MP" },
          { "id": "n2", "text": "Selling price (SP)" },
          { "id": "n3", "text": "Compare with the cost price (CP)" },
          { "id": "n4", "text": "SP above CP: profit % on CP; SP below CP: loss % on CP", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "From NCERT pp. 16–18." },
        { "t": "table", "head": ["Quantity", "Formula"], "rows": [
          ["Profit %", "(SP – CP) / CP × 100 (NCERT p. 17)"],
          ["Discount %", "(MP – SP) / MP × 100 (NCERT p. 18)"],
          ["Simple interest (added)", "SI = P × R × T / 100"],
          ["Compound amount", "A = P(1 + R/100)ⁿ – each year's interest is added back to the principal (NCERT p. 22)"]
        ] },
        { "t": "p", "text": "NCERT's compounding example: ₹6000 at 10% a year becomes ₹6600, then ₹7260, then ₹7986 after three years, because each year's interest is added to the principal (p. 22). Simple interest on the same deposit would give only ₹7800." },
        { "t": "bars", "title": "₹6000 at 10% a year: simple vs compound (NCERT p. 22)", "unit": "₹ amount", "items": [
          { "label": "Year 1, simple", "parts": [["Amount", 6600]] },
          { "label": "Year 1, compound", "parts": [["Amount", 6600]], "note": "same in year 1" },
          { "label": "Year 2, simple", "parts": [["Amount", 7200]] },
          { "label": "Year 2, compound", "parts": [["Amount", 7260]] },
          { "label": "Year 3, simple", "parts": [["Amount", 7800]] },
          { "label": "Year 3, compound", "parts": [["Amount", 7986]] }
        ], "caption": "Compound interest pulls ahead because each year's interest earns interest too." },
        { "t": "hinglish", "text": "Profit/loss ka base = CP, discount ka base = MP. Compound mein har saal byaaj par bhi byaaj lagta hai." }
      ]
    },
    {
      "id": "ratio",
      "title": "3. Ratio and proportion",
      "source": "NCERT GP 8 Pt I Ch. 7, p. 161; Pt II Ch. 3, pp. 63–64",
      "blocks": [
        { "t": "p", "text": "In a ratio a : b, for every a units of the first quantity there are b units of the second. Ratios are compared by reducing them to their simplest form – divide both terms by their HCF: 60 : 40 becomes 3 : 2 (NCERT GP 8 Pt I, p. 161)." },
        { "t": "p", "text": "Direct proportion (rule of three): if a : b :: c : d then d = bc/a. If 5 workers move 4500 bricks a day, 18000 bricks need 18000 × 5 ÷ 4500 = 20 workers (GP 8 Pt II, p. 63). Inverse proportion: x and y vary inversely if xy = k. Lucknow to Kanpur takes 3 h at 30 km/h but 1.5 h at 60 km/h – speed × time stays 90 km (p. 64)." },
        { "t": "tree", "title": "Two kinds of proportion (NCERT GP 8 Pt II, pp. 63–64)", "root": { "text": "Proportion", "children": [{ "text": "Direct", "note": "both rise together; a : b stays fixed", "children": [{ "text": "Example", "note": "more workers move more bricks" }] }, { "text": "Inverse", "note": "one rises, the other falls; x × y stays fixed", "children": [{ "text": "Example", "note": "more speed, less time for 90 km" }] }] } },
        { "t": "list", "items": [
          "Dividing an amount in a : b – shares are a/(a + b) and b/(a + b) of the total",
          "Compound ratio of a : b and c : d is ac : bd (added)",
          "If a : b = 2 : 3 and b : c = 4 : 5, make b equal: a : b : c = 8 : 12 : 15 (added)"
        ] },
        { "t": "flow", "title": "Splitting an amount in a : b", "nodes": [
          { "id": "n0", "text": "Add the ratio terms: a + b parts", "kind": "start" },
          { "id": "n1", "text": "One part = total ÷ (a + b)" },
          { "id": "n2", "text": "Shares are a parts and b parts" },
          { "id": "n3", "text": "Worked example (illustrative numbers): ₹900 in 2 : 1 → one part ₹300; shares ₹600 and ₹300", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ] }
      ]
    },
    {
      "id": "average-ages",
      "title": "4. Averages and ages",
      "source": "NCERT GP 7 Pt II Ch. 5, pp. 99–100; BPSC PYQ",
      "blocks": [
        { "t": "p", "text": "Mean = (sum of all values) ÷ (number of values). NCERT's cricket example: a batter who scores 96 runs in 4 matches averages 96 ÷ 4 = 24 runs a match (p. 99). The average can be seen as a 'fair share' – what each would get if the total were shared equally (p. 100)." },
        { "t": "list", "items": [
          "If one value is added or removed, new average = (old total ± value) ÷ new count (added)",
          "If every value rises by k, the average rises by k (added)",
          "Ages: 'n years ago' means subtract n from every age; 'after n years' means add n to every age (added)"
        ] },
        { "t": "flow", "title": "Solving an ages question", "nodes": [
          { "id": "n0", "text": "Name the present ages (x, y)", "kind": "start" },
          { "id": "n1", "text": "For 'n years ago' subtract n from every age; for 'after n years' add n" },
          { "id": "n2", "text": "Write one equation for each statement" },
          { "id": "n3", "text": "Solve, then check the answer against every statement", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "Method used in the 71st PYQ below." },
        { "t": "callout", "kind": "exam", "title": "Worked PYQ – 71st ages (official remark)", "text": "Rahul is 3 times Seema's age; in 4 years Rahul will be 31, so he is 27 now and Seema is 9. Four years ago Laxmi was twice Rahul's age then: Z – 4 = 2 × (27 – 4) = 46, so Laxmi is 50. Official key: 9, 50." },
        { "t": "hinglish", "text": "Average = total ÷ ginti. Age ke sawaal mein ek hi variable rakho aur 'pehle/baad' ko sab par barabar lagao." }
      ]
    },
    {
      "id": "work-speed",
      "title": "5. Time and work; speed, time and distance",
      "source": "NCERT GP 8 Pt II Ch. 3, p. 64; formulas added",
      "blocks": [
        { "t": "p", "text": "Both topics are inverse proportion in disguise (NCERT p. 64): for a fixed job, more workers means fewer days; for a fixed distance, more speed means less time." },
        { "t": "flow", "title": "Time and work by unit rate", "nodes": [
          { "id": "n0", "text": "Take the whole job as 1", "kind": "start" },
          { "id": "n1", "text": "A's one-day work = 1/a; B's = 1/b" },
          { "id": "n2", "text": "Working together, add the rates" },
          { "id": "n3", "text": "Time = 1 ÷ combined rate" },
          { "id": "n4", "text": "Worked example (illustrative numbers): 6 and 12 days → 1/6 + 1/12 = 1/4 → 4 days", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ] },
        { "t": "table", "head": ["Rule (added)", "Use"], "rows": [
          ["If A finishes a job in a days, A does 1/a of it per day", "Together A and B do 1/a + 1/b per day; time = ab/(a + b)"],
          ["Men × days × hours is constant for the same work", "M₁D₁H₁ = M₂D₂H₂"],
          ["Speed = distance ÷ time", "km/h × 5/18 = m/s; m/s × 18/5 = km/h"],
          ["Average speed over equal distances", "2xy/(x + y), not (x + y)/2"],
          ["Relative speed", "Same direction: subtract; opposite directions: add"],
          ["Train crossing a pole / platform", "Distance = train length / train + platform length"]
        ] },
        { "t": "tree", "title": "Speed questions at a glance", "root": { "text": "Speed, time and distance", "children": [{ "text": "Units", "note": "km/h × 5/18 = m/s" }, { "text": "Relative speed", "note": "same direction: subtract; opposite: add" }, { "text": "Trains", "note": "pole: own length; platform: train + platform" }, { "text": "Average speed", "note": "equal distances: 2xy/(x + y)" }] }, "caption": "From the table above." },
        { "t": "bars", "title": "Worked example (illustrative numbers): equal distances at 40 and 60 km/h", "unit": "km/h", "items": [
          { "label": "Simple mean of speeds", "parts": [["Speed", 50]], "note": "wrong" },
          { "label": "True average 2xy/(x + y)", "parts": [["Speed", 48]], "note": "right" }
        ], "caption": "More time is spent at the slower speed, so the true average is below 50." },
        { "t": "hinglish", "text": "Work ke sawaal mein 'ek din ka kaam' (1/a) jodo; speed mein km/h ko m/s banane ke liye 5/18 se guna karo." }
      ]
    },
    {
      "id": "traps",
      "title": "6. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'Percentage change is worked out on the new value' → Always on the original value.",
          "'A 10% rise and then a 10% fall cancel out' → They give a net 1% fall.",
          "'Profit % is counted on the selling price' → Profit % is on the cost price; discount % is on the marked price.",
          "'Average speed is the mean of the two speeds' → For equal distances it is 2xy/(x + y).",
          "'If A takes 6 days and B 12 days, together they take 9 days' → Add rates, not days: 4 days.",
          "'Simple and compound interest differ from the first year' → They are equal in year 1 and differ after that."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC prelims sets one or two arithmetic questions every year: percentages, profit and loss, ratio, ages and averages. Read every word, since one changed base changes the answer." },
        { "t": "hinglish", "text": "Percentage hamesha original value par. 10% upar phir 10% neeche = 1% ghata. Profit CP par, discount MP par. Equal distance average speed = 2xy/(x+y)." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Percentage change and successive changes; percentage puzzles",
      "Profit, loss, discount; simple and compound interest",
      "Ratio, direct and inverse proportion",
      "Averages and ages",
      "Time and work; speed, time and distance",
      "Successive changes of a% and b% give a net change of a + b + ab/100 per cent (added).",
      "Compound and simple interest are equal for the first year (NCERT p. 22)."
    ],
    "mains": [],
    "pyqIds": ["69thcceprelims-q143", "71stcceprelims-q8"],
    "note": "The 69th–71st papers had few pure arithmetic items – an ages question and a percentage puzzle. Earlier BPSC papers and other state PSCs ask more, so practise the formulas. Arithmetic also hides inside Economy questions (growth rates, shares)."
  },
  "summary": {
    "points": [
      "Percentage = fraction with denominator 100; % change = change ÷ original × 100.",
      "Successive changes: a + b + ab/100.",
      "Profit % on CP; discount % on MP.",
      "Compound amount = P(1 + R/100)ⁿ; SI = PRT/100.",
      "Direct proportion: d = bc/a; inverse: xy = k.",
      "Average = sum ÷ count.",
      "Work together: ab/(a + b) days; km/h × 5/18 = m/s.",
      "Most arithmetic traps come from using the wrong base value, so always ask 'percent of what?'."
    ],
    "dates": [],
    "terms": [["Cost price", "What the seller paid"], ["Marked price", "Quoted price, e.g. MRP"], ["Selling price", "What the buyer pays after discount"], ["Compounding", "Interest added back to principal"], ["Inverse proportion", "Product of two quantities stays constant"], ["Base value", "The original amount on which a percentage change, profit or discount is reckoned"], ["Unit rate", "The part of a job done in one day, used to add workers' efforts"]],
    "memory": ["'Profit on Cost, Discount on Mark' – PC, DM.", "5/18 rule: k-m-h to m-s is 'five by eighteen'.", "Change on original; profit on CP, discount on MP; add rates, not days"]
  },
  "practice": [
    { "id": "gmaari-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "The price of a book rises from ₹40 to ₹50. What is the percentage increase?", "options": ["20%", "25%", "30%", "10%"], "answer": 1, "explain": "10 ÷ 40 × 100 = 25% (NCERT GP 8 Pt II, p. 15 method)." },
    { "id": "gmaari-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "An item bought for ₹400 is sold for ₹460. What is the profit percentage?", "options": ["12%", "15%", "18%", "20%"], "answer": 1, "explain": "60 ÷ 400 × 100 = 15%." },
    { "id": "gmaari-p3", "type": "mcq", "label": "Practice (AI-generated)", "q": "A cooker with an MRP of ₹1800 is sold at a 35% discount. What is the selling price?", "options": ["₹1170", "₹1200", "₹1080", "₹1260"], "answer": 0, "explain": "1800 × 0.65 = 1170 (exercise in NCERT GP 8 Pt II, p. 18)." },
    { "id": "gmaari-p4", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: ₹6000 at 10% a year, compounded yearly, becomes ₹7800 after 3 years.", "answer": false, "explain": "It becomes ₹7986 (NCERT p. 22); ₹7800 is the simple-interest amount." },
    { "id": "gmaari-p5", "type": "mcq", "label": "Practice (AI-generated)", "q": "Divide ₹720 between A and B in the ratio 5 : 4. A's share is:", "options": ["₹320", "₹400", "₹360", "₹450"], "answer": 1, "explain": "5/9 × 720 = 400." },
    { "id": "gmaari-p6", "type": "mcq", "label": "Practice (AI-generated)", "q": "12 workers finish a job in 10 days. How many days will 15 workers take?", "options": ["8", "9", "12", "7.5"], "answer": 0, "explain": "Inverse proportion: 12 × 10 = 15 × d, d = 8." },
    { "id": "gmaari-p7", "type": "mcq", "label": "Practice (AI-generated)", "q": "The average of 5 numbers is 20. If the number 30 is removed, what is the average of the rest?", "options": ["17.5", "18", "16", "17"], "answer": 0, "explain": "(100 – 30) ÷ 4 = 17.5." },
    { "id": "gmaari-p8", "type": "mcq", "label": "Practice (AI-generated)", "q": "A can finish a job in 10 days and B in 15 days. Working together, they take:", "options": ["5 days", "6 days", "7.5 days", "12.5 days"], "answer": 1, "explain": "10 × 15 ÷ 25 = 6." },
    { "id": "gmaari-p9", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): A train running at 72 km/h covers 20 metres every second.\nReason (R): 1 km/h equals 5/18 m/s.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "72 × 5/18 = 20 m/s." },
    { "id": "gmaari-p10", "type": "multi", "label": "Practice (AI-generated)", "q": "Which of these are the same as a 25% increase? (Select all that apply)", "options": ["Multiply by 1.25", "Multiply by 5/4", "Add one-quarter of the original", "Multiply by 1.025"], "answer": [0, 1, 2], "explain": "1.025 is only a 2.5% increase." },
    { "id": "gmaari-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "A father is 3 times as old as his son. After 15 years he will be twice as old as his son. Their present ages are:", "options": ["45 and 15", "30 and 10", "36 and 12", "60 and 20"], "answer": 0, "explain": "3x + 15 = 2(x + 15) gives x = 15." },
    { "id": "gmaari-p12", "type": "short", "label": "Practice (AI-generated)", "q": "Why does a 10% rise followed by a 10% fall not bring a price back to where it started? (2 lines)", "modelAnswer": "The fall is taken on the larger, increased price: 100 → 110 → 110 – 11 = 99, a net 1% fall (a + b + ab/100 = –1)." },
    { "id": "gmaari-p13", "type": "mcq", "label": "Practice (AI-generated)", "q": "A price falls from ₹50 to ₹40. What is the percentage fall?", "options": ["20%", "25%", "10%", "16.67%"], "answer": 0, "explain": "Fall of ₹10 on the original ₹50: 10/50 × 100 = 20%." },
    { "id": "gmaari-p14", "type": "mcq", "label": "Practice (AI-generated)", "q": "₹1000 at 10% a year, compounded yearly, amounts to how much after 2 years?", "options": ["₹1210", "₹1200", "₹1100", "₹1221"], "answer": 0, "explain": "1000 × 1.1 × 1.1 = 1210." },
    { "id": "gmaari-p15", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Covering equal distances at 30 km/h and 60 km/h gives an average speed of 45 km/h.", "answer": false, "explain": "2 × 30 × 60 ÷ 90 = 40 km/h." }
  ],
  "flashcards": [
    { "q": "'Per cent' literally means?", "a": "Out of a hundred (per centum)" },
    { "q": "Percentage-change formula?", "a": "Change ÷ original × 100" },
    { "q": "Net effect of a% then b%?", "a": "a + b + ab/100" },
    { "q": "Profit % is on which price?", "a": "Cost price" },
    { "q": "Discount % is on which price?", "a": "Marked price" },
    { "q": "Compound amount formula?", "a": "P(1 + R/100)ⁿ" },
    { "q": "Simple interest formula?", "a": "PRT/100" },
    { "q": "Inverse proportion means?", "a": "xy = constant" },
    { "q": "1/8 as a percentage?", "a": "12.5%" },
    { "q": "Two people together finish in?", "a": "ab/(a + b) days" },
    { "q": "km/h to m/s?", "a": "Multiply by 5/18" },
    { "q": "Average speed for equal distances at x and y?", "a": "2xy/(x + y)" },
    { "q": "Percentage change is on which value?", "a": "The original value" },
    { "q": "Net effect of +10% then –10%?", "a": "A 1% fall" },
    { "q": "Average speed for equal distances?", "a": "2xy/(x + y)" },
    { "q": "Two workers together: add what?", "a": "Their one-day rates" }
  ]
});
