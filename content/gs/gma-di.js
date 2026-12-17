/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/gma-di.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "gma-di",
  "subjectId": "gma",
  "unitId": "gma-u1",
  "title": "Data interpretation and statistics",
  "status": "complete",
  "estMinutes": 62,
  "sources": [
    { "label": "NCERT Class 11 – Statistics for Economics, Ch. 4 \"Presentation of Data\" (pp. 40–57)", "path": "02_NCERT_Books/English/Economy/Class 11 - Statistics for Economics/Chapter 04.pdf" },
    { "label": "NCERT Class 11 – Statistics for Economics, Ch. 5 \"Measures of Central Tendency\" (pp. 58–73)", "path": "02_NCERT_Books/English/Economy/Class 11 - Statistics for Economics/Chapter 05.pdf" },
    { "label": "NCERT Class 11 – Statistics for Economics, Ch. 7 \"Index Numbers\" (pp. 90–104)", "path": "02_NCERT_Books/English/Economy/Class 11 - Statistics for Economics/Chapter 07.pdf" },
    { "label": "NCERT Class 10 – Mathematics, Ch. 13 \"Statistics\" (pp. 171–201)", "path": "02_NCERT_Books/English/Mathematics/Class 10 - Mathematics/Chapter 13.pdf" },
    { "label": "NCERT Class 10 – Mathematics, Ch. 14 \"Probability\" (pp. 202–217)", "path": "02_NCERT_Books/English/Mathematics/Class 10 - Mathematics/Chapter 14.pdf" },
    { "label": "BPSC CCE Syllabus – Prelims and Mains (official; Mains GS Paper I, PDF p. 56)", "path": "00_Official_BPSC/BPSC CCE Syllabus - Prelims and Mains incl. Optionals (Official, updated).pdf" },
    { "label": "NCERT Class 8 – Ganita Prakash Part II, Ch. 5 \"Tales by Dots and Lines\" (pp. 103–134)", "path": "02_NCERT_Books/English/Mathematics/Class 08 - Ganita Prakash Part II/Chapter 05.pdf" }
  ],
  "verifiedNote": "Tables and diagrams, mean, median, mode and their relation, index numbers (Laspeyre, CPI, WPI) and probability follow NCERT Statistics for Economics Chs 4, 5 and 7, NCERT Class 10 Maths Chs 13–14 and Ganita Prakash 8 Part II Ch. 5 (printed pages shown). The DI solving routine, the growth-rate and share shortcuts and the current base years of India's price indices are not in these chapters and are marked 'added'. NCERT's CPI example (CPI-IW, base 2001) is old and is flagged. PYQ answers come only from official BPSC keys; 70th-exam answers are not shown. Practice questions are written for this platform. December 2026 expansion: diagrams follow the lesson's NCERT points; worked examples with made-up numbers are labelled illustrative.",
  "intro": {
    "about": "Reading tables and charts, the three averages (mean, median, mode), index numbers such as CPI and WPI, and basic probability – the statistics that BPSC tests in GMA and that Economy questions take for granted.",
    "why": "BPSC Prelims has not set long table-based DI sets in the 69th–71st papers. It does ask data-reasoning and rate questions (IMR per 1000 live births, 80% of runs vs 80% of players), and Economy questions on CPI, WPI and inflation. In Mains, GS Paper I has a section on \"Statistical analysis, graphs and diagrams\" that asks you to draw common-sense conclusions from statistical, graphical or diagrammatic data and to point out its deficiencies, limitations or inconsistencies (official syllabus, PDF p. 56).",
    "outcomes": [
      "Choose and read the right diagram: bar, pie, histogram, ogive, line graph",
      "Calculate mean, median and mode and know when each is better",
      "Use the empirical relation between mean, median and mode",
      "Explain index numbers, base year, Laspeyre's index, CPI and WPI",
      "Find simple probabilities and use complementary events"
    ]
  },
  "topics": [
    {
      "id": "presentation",
      "title": "1. Tables and diagrams",
      "source": "NCERT Stats Ch. 4, pp. 40–53; GP 8 Pt II Ch. 5, p. 116",
      "blocks": [
        { "t": "p", "text": "Data are presented in three ways: textual (descriptive), tabular and diagrammatic (NCERT p. 40). Diagrams fall into three groups: geometric diagrams (bar and pie), frequency diagrams, and arithmetic line graphs (p. 45)." },
        { "t": "tree", "title": "Ways to present data (NCERT pp. 40, 45)", "root": { "text": "Presentation of data", "children": [{ "text": "Textual", "note": "described in words" }, { "text": "Tabular", "note": "rows and columns" }, { "text": "Diagrammatic", "children": [{ "text": "Geometric", "note": "bar and pie diagrams" }, { "text": "Frequency", "note": "histogram, polygon, ogive" }, { "text": "Arithmetic line graph", "note": "change over time" }] }] } },
        { "t": "table", "head": ["Diagram", "What it shows (NCERT)"], "rows": [
          ["Bar diagram – simple, multiple, component", "Equal-width, equally spaced bars; height shows the value (p. 45)"],
          ["Pie diagram", "A circle divided in proportion to the components; also a component diagram (p. 49)"],
          ["Histogram", "Rectangles on class intervals with area proportional to frequency (p. 50)"],
          ["Frequency polygon and curve", "Lines or a smooth curve joining the class mid-points (pp. 50–53)"],
          ["Ogive", "Cumulative frequency curve – 'less than' and 'more than' types (p. 53)"],
          ["Line graph", "Change over time, e.g. monthly temperatures (GP 8 Pt II, p. 116)"]
        ] },
        { "t": "bars", "title": "Worked example (illustrative numbers): a family budget as a pie chart", "unit": "degrees of the circle", "items": [
          { "label": "Food, 40%", "parts": [["Angle", 144]] },
          { "label": "Rent, 25%", "parts": [["Angle", 90]] },
          { "label": "Others, 20%", "parts": [["Angle", 72]] },
          { "label": "Education, 15%", "parts": [["Angle", 54]] }
        ], "caption": "Each 1% of the total is 3.6°, so the angles add up to 360°." },
        { "t": "callout", "kind": "tip", "title": "Solving a DI set (added)", "text": "1) Read the title, units and totals first. 2) Approximate – options are usually far apart. 3) Share = part ÷ total × 100. 4) Growth = (new – old) ÷ old × 100. 5) In a pie chart, 1% = 3.6°. 6) Compare ratios by cross-multiplying instead of dividing." },
        { "t": "hinglish", "text": "Pie = hissa (share), bar = tulna (comparison), line = samay ke saath badlav, histogram = class-wise frequency." }
      ]
    },
    {
      "id": "central-tendency",
      "title": "2. Mean, median and mode",
      "source": "NCERT Stats Ch. 5, pp. 59–71; Cl. 10 Maths Ch. 13, pp. 171–197",
      "blocks": [
        { "t": "p", "text": "Measures of central tendency summarise data in one representative value. The three common ones are the arithmetic mean, the median and the mode; the geometric and harmonic means suit special cases (NCERT Stats p. 59)." },
        { "t": "tree", "title": "Measures of central tendency (NCERT Stats p. 59)", "root": { "text": "Averages", "children": [{ "text": "Mathematical", "children": [{ "text": "Arithmetic mean" }, { "text": "Geometric mean" }, { "text": "Harmonic mean" }] }, { "text": "Positional", "children": [{ "text": "Median", "note": "middle value" }, { "text": "Mode", "note": "most frequent value" }] }] } },
        { "t": "table", "head": ["Measure", "Definition", "Key property (NCERT)"], "rows": [
          ["Arithmetic mean", "Sum of values ÷ number of values (p. 59)", "Deviations from the mean add up to zero; it is pulled by extreme values (p. 63)"],
          ["Median", "Middle value after arranging in order; with an even count, the mean of the two middle values (p. 65)", "Not affected by extreme values (p. 65)"],
          ["Mode", "Value that occurs most often (p. 68)", "A series can be unimodal or have more than one mode (p. 68)"]
        ] },
        { "t": "bars", "title": "Worked example (illustrative numbers): 2, 3, 3, 4, 18", "unit": "value", "items": [
          { "label": "Mean", "parts": [["Value", 6]], "note": "pulled up by 18" },
          { "label": "Median", "parts": [["Value", 3]] },
          { "label": "Mode", "parts": [["Value", 3]] }
        ], "caption": "One extreme value moves the mean but not the median or mode (NCERT p. 65)." },
        { "t": "p", "text": "For grouped data, each class is represented by its class mark = (upper limit + lower limit) ÷ 2 (Cl. 10 Maths p. 173). The three averages are linked by the empirical relation 3 Median = Mode + 2 Mean (p. 197). Quartiles divide the data into four equal parts (Stats p. 71)." },
        { "t": "flow", "title": "Finding the median", "nodes": [
          { "id": "n0", "text": "Arrange the values in order", "kind": "start" },
          { "id": "n1", "text": "Count them: n" },
          { "id": "n2", "text": "n odd: the ((n + 1)/2)th value" },
          { "id": "n3", "text": "n even: the mean of the (n/2)th and (n/2 + 1)th values", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "From NCERT Stats p. 65." },
        { "t": "callout", "kind": "exam", "title": "Why the median for incomes?", "text": "A few very rich households pull the mean up, so the median better describes a 'typical' income. This is why poverty and income-distribution discussions often quote medians (added)." },
        { "t": "hinglish", "text": "Mean = sabka total ÷ ginti, Median = beech wala, Mode = sabse zyada baar wala. Yaad rakho: 3 Median = Mode + 2 Mean." }
      ]
    },
    {
      "id": "index",
      "title": "3. Index numbers – CPI and WPI",
      "source": "NCERT Stats Ch. 7, pp. 91–96",
      "blocks": [
        { "t": "p", "text": "An index number is a statistical device for measuring changes in a group of related variables (NCERT p. 91). The period of comparison is the base period, whose value is set at 100; an index of 250 means the value is two and a half times that of the base (p. 91)." },
        { "t": "flow", "title": "Building a simple price index", "nodes": [
          { "id": "n0", "text": "Pick a base year and set its value at 100", "kind": "start" },
          { "id": "n1", "text": "Index = current price ÷ base-year price × 100" },
          { "id": "n2", "text": "Above 100 means prices rose since the base year" },
          { "id": "n3", "text": "Inflation = percentage change in the index", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "From NCERT Stats p. 91." },
        { "t": "list", "items": [
          "Laspeyre's price index uses base-period quantities as weights; Paasche's uses current-period quantities (pp. 93–95)",
          "Consumer Price Index (CPI), the cost-of-living index, measures the average change in retail prices (p. 95)",
          "Wholesale Price Index (WPI) measures the change in the general price level and has no reference consumer group (p. 96)",
          "Inflation is commonly measured as the percentage change in a price index (p. 91)"
        ] },
        { "t": "tree", "title": "Index numbers in this lesson", "root": { "text": "Index numbers", "children": [{ "text": "Weighting method", "children": [{ "text": "Laspeyre's", "note": "base-period quantities" }, { "text": "Paasche's", "note": "current-period quantities" }] }, { "text": "Price indices in India", "children": [{ "text": "CPI", "note": "retail prices; cost of living" }, { "text": "WPI", "note": "wholesale prices; no reference consumer group" }] }] }, "caption": "From the list above." },
        { "t": "callout", "kind": "warn", "title": "NCERT's CPI example is old", "text": "NCERT explains 'CPI for industrial workers (2001 = 100) is 277' (p. 95). CPI-IW now uses base 2016, CPI (combined) base 2012 and WPI base 2011-12, and MoSPI has been moving to newer base years – check the current series before the exam (added)." },
        { "t": "callout", "kind": "exam", "title": "Rates per 1000", "text": "Demographic rates are ratios scaled to a base. The infant mortality rate is deaths under one year of age per 1000 live births – the official 69th key marks 'per 10000' as wrong." }
      ]
    },
    {
      "id": "probability",
      "title": "4. Probability",
      "source": "NCERT Cl. 10 Maths Ch. 14, pp. 203–217",
      "blocks": [
        { "t": "p", "text": "The theoretical (classical) probability of an event E is P(E) = number of outcomes favourable to E ÷ number of all possible outcomes, assuming the outcomes are equally likely (NCERT p. 203). The probability of an impossible event is 0 and of a sure event is 1, so 0 ≤ P(E) ≤ 1 (p. 207). For the complement 'not E', P(not E) = 1 – P(E) (p. 206)." },
        { "t": "flow", "title": "Finding a probability", "nodes": [
          { "id": "n0", "text": "List all equally likely outcomes", "kind": "start" },
          { "id": "n1", "text": "Count the outcomes favourable to the event" },
          { "id": "n2", "text": "P(E) = favourable ÷ total" },
          { "id": "n3", "text": "Check 0 ≤ P(E) ≤ 1; P(not E) = 1 – P(E)", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "From NCERT Class 10 pp. 203–207." },
        { "t": "table", "head": ["Experiment", "Outcomes", "Example"], "rows": [
          ["One coin", "2", "P(head) = 1/2"],
          ["One die", "6", "P(number less than 7) = 1 – a sure event (p. 207)"],
          ["Two coins", "4 (HH, HT, TH, TT)", "P(at least one head) = 3/4"],
          ["Two dice", "36", "P(sum 7) = 6/36 = 1/6"],
          ["A pack of cards", "52", "P(king) = 4/52 = 1/13"]
        ] },
        { "t": "bars", "title": "Two dice: how many of the 36 outcomes give each sum", "unit": "outcomes out of 36", "items": [
          { "label": "2", "parts": [["Outcomes", 1]] },
          { "label": "3", "parts": [["Outcomes", 2]] },
          { "label": "4", "parts": [["Outcomes", 3]] },
          { "label": "5", "parts": [["Outcomes", 4]] },
          { "label": "6", "parts": [["Outcomes", 5]] },
          { "label": "7", "parts": [["Outcomes", 6]], "note": "most likely" },
          { "label": "8", "parts": [["Outcomes", 5]] },
          { "label": "9", "parts": [["Outcomes", 4]] },
          { "label": "10", "parts": [["Outcomes", 3]] },
          { "label": "11", "parts": [["Outcomes", 2]] },
          { "label": "12", "parts": [["Outcomes", 1]] }
        ], "caption": "Sum 7 is the most likely (6/36 = 1/6); sums 2 and 12 are the least likely (1/36)." },
        { "t": "hinglish", "text": "Probability = favourable ÷ total. 'Kam se kam ek' wale sawaal mein 1 – (ek bhi nahi) nikaalo – jaldi hota hai." }
      ]
    },
    {
      "id": "traps",
      "title": "5. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'The mean is not affected by extreme values' → The median is not; the mean is.",
          "'In a pie chart 1% equals 1°' → 1% equals 3.6°.",
          "'Growth % is worked out on the new figure' → On the old figure: (new – old) ÷ old × 100.",
          "'A histogram's bar height always shows frequency' → Area is proportional to frequency (NCERT p. 50).",
          "'Laspeyre's index uses current quantities' → Laspeyre's uses base-period quantities; Paasche's uses current ones.",
          "'A probability can be more than 1' → It always lies between 0 and 1."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC's data questions test reading a table or chart, mean and median, percentage share and growth, and basic probability. Approximate first, since options are usually far apart." },
        { "t": "hinglish", "text": "Pie chart mein 1% = 3.6°. Extreme value se mean badalta hai, median nahi. Growth purane figure par. Probability 0 se 1 ke beech." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Diagram types and what they show; reading tables and pie charts",
      "Mean, median, mode; effect of extreme values; empirical relation",
      "Index numbers: base year, Laspeyre's, CPI vs WPI; inflation",
      "Rates per 1000 (IMR, birth rate); share and growth calculations",
      "Simple probability",
      "3 Median = Mode + 2 Mean is the empirical relation (NCERT Cl. 10, p. 197).",
      "With two dice, a sum of 7 is the most likely outcome at 6/36 (added)."
    ],
    "mains": [
      "Mains GS Paper I: from a given table or graph, draw conclusions and point out deficiencies, limitations or inconsistencies in the data."
    ],
    "pyqIds": ["69thcceprelims-q113", "70thcceprelimsreexam-q82", "69thcceprelims-q147"],
    "note": "Recent Prelims papers test data reasoning (rates, shares, what data do and do not prove) rather than long table sets. 70th-exam answers are not shown – there is no official key in the library."
  },
  "summary": {
    "points": [
      "Presentation: textual, tabular, diagrammatic.",
      "Bar and pie are geometric diagrams; histogram, polygon and ogive are frequency diagrams.",
      "Mean is pulled by extreme values; median is not.",
      "3 Median = Mode + 2 Mean.",
      "Index number: base = 100; Laspeyre = base-year weights.",
      "CPI = retail prices (cost of living); WPI = general price level.",
      "0 ≤ P(E) ≤ 1; P(not E) = 1 – P(E).",
      "In data questions, check the units, the base and the total before you calculate anything."
    ],
    "dates": [],
    "terms": [["Class mark", "(Upper + lower limit) ÷ 2"], ["Ogive", "Cumulative frequency curve"], ["Base period", "Reference period with index 100"], ["Laspeyre's index", "Weighted by base-period quantities"], ["Complementary events", "E and 'not E'; probabilities add to 1"], ["Positional average", "An average fixed by position in the ordered data, such as the median"], ["Base year", "The year whose index value is set at 100"]],
    "memory": ["'Mo-Me-Mi': Mode, Median, Mean – 'Mo + 2 Mi = 3 Me'.", "Laspeyre Looks back (base quantities); Paasche is Present (current quantities).", "1% = 3.6°; mean moves, median stays; 7 is the likeliest two-dice sum"]
  },
  "practice": [
    { "id": "gmadi-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "What is the mean of 4, 8, 6, 10 and 12?", "options": ["7", "8", "9", "10"], "answer": 1, "explain": "40 ÷ 5 = 8." },
    { "id": "gmadi-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "What is the median of 3, 9, 1, 7, 5, 11?", "options": ["5", "6", "7", "6.5"], "answer": 1, "explain": "Ordered 1, 3, 5, 7, 9, 11; mean of the two middle values (5 + 7) ÷ 2 = 6 (NCERT Stats p. 65)." },
    { "id": "gmadi-p3", "type": "mcq", "label": "Practice (AI-generated)", "q": "If the mean is 20 and the median is 18, the mode by the empirical relation is:", "options": ["14", "16", "22", "12"], "answer": 0, "explain": "Mode = 3 × 18 – 2 × 20 = 14 (NCERT Cl. 10, p. 197)." },
    { "id": "gmadi-p4", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: The arithmetic mean is not affected by extreme values.", "answer": false, "explain": "It is affected; the median is not (NCERT Stats pp. 63, 65)." },
    { "id": "gmadi-p5", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): In a pie chart, a component that is 25% of the total gets a 90° sector.\nReason (R): The whole circle of 360° represents 100%.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "25% of 360° = 90°." },
    { "id": "gmadi-p6", "type": "mcq", "label": "Practice (AI-generated)", "q": "A commodity cost ₹40 in the base year and ₹50 now. Its price index is:", "options": ["80", "110", "125", "150"], "answer": 2, "explain": "50 ÷ 40 × 100 = 125 (base = 100, NCERT Stats p. 91)." },
    { "id": "gmadi-p7", "type": "mcq", "label": "Practice (AI-generated)", "q": "A die is thrown once. What is the probability of getting a number greater than 4?", "options": ["1/6", "1/3", "1/2", "2/3"], "answer": 1, "explain": "Favourable 5, 6 = 2 of 6 outcomes." },
    { "id": "gmadi-p8", "type": "multi", "label": "Practice (AI-generated)", "q": "Which are frequency diagrams according to NCERT? (Select all that apply)", "options": ["Histogram", "Pie diagram", "Ogive", "Frequency polygon"], "answer": [0, 2, 3], "explain": "The pie diagram is a geometric diagram (NCERT Stats pp. 45, 50)." },
    { "id": "gmadi-p9", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. Laspeyre's index  B. Paasche's index  C. Ogive  D. Class mark\n1. Cumulative frequency  2. Current-period quantity weights  3. (Upper + lower limit) ÷ 2  4. Base-period quantity weights", "options": ["A-4, B-2, C-1, D-3", "A-2, B-4, C-1, D-3", "A-4, B-2, C-3, D-1", "A-1, B-2, C-4, D-3"], "answer": 0, "explain": "NCERT Stats pp. 53, 93–95; Cl. 10 p. 173." },
    { "id": "gmadi-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "Two coins are tossed. What is the probability of at least one head?", "options": ["1/4", "1/2", "3/4", "1"], "answer": 2, "explain": "1 – P(no head) = 1 – 1/4 = 3/4." },
    { "id": "gmadi-p12", "type": "mains", "label": "Practice (AI-generated)", "q": "A table shows that a district's literacy rate rose from 50% to 60% while its population doubled. List the conclusions you can draw and the limitations of this data, as Mains GS Paper I asks. (150 words)", "points": ["Rate rose 10 percentage points (a 20% relative rise)", "Number of literates rose 2.4 times (0.6 × 2 ÷ 0.5)", "Number of illiterates also rose (0.4 × 2 = 0.8 vs 0.5)", "Limitations: definition of literacy, age group, sample vs census, years not stated", "Need gender and rural-urban breakdown"] },
    { "id": "gmadi-p11", "type": "short", "label": "Practice (AI-generated)", "q": "Why is the median often a better 'average' than the mean for household incomes? (2 lines)", "modelAnswer": "A few very high incomes pull the mean up, while the median – the middle value – is not affected by such extreme values, so it describes the typical household better (NCERT Stats pp. 63, 65)." },
    { "id": "gmadi-p13", "type": "mcq", "label": "Practice (AI-generated)", "q": "In a pie chart, a sector of 72° shows what share of the total?", "options": ["20%", "25%", "72%", "18%"], "answer": 0, "explain": "72 ÷ 3.6 = 20%." },
    { "id": "gmadi-p14", "type": "mcq", "label": "Practice (AI-generated)", "q": "Two dice are thrown. In how many of the 36 outcomes is the sum 10?", "options": ["3", "2", "4", "6"], "answer": 0, "explain": "(4,6), (5,5), (6,4)." },
    { "id": "gmadi-p15", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Paasche's price index uses current-period quantities as weights.", "answer": true, "explain": "NCERT Stats pp. 93–95." }
  ],
  "flashcards": [
    { "q": "Three forms of presenting data?", "a": "Textual, tabular, diagrammatic" },
    { "q": "Bar and pie diagrams are which type?", "a": "Geometric diagrams" },
    { "q": "Ogive is also called?", "a": "Cumulative frequency curve" },
    { "q": "Which average is unaffected by extreme values?", "a": "Median" },
    { "q": "Empirical relation?", "a": "3 Median = Mode + 2 Mean" },
    { "q": "Class mark?", "a": "(Upper + lower limit) ÷ 2" },
    { "q": "Index value of the base period?", "a": "100" },
    { "q": "Laspeyre's index weights?", "a": "Base-period quantities" },
    { "q": "CPI measures?", "a": "Average change in retail prices (cost of living)" },
    { "q": "Range of a probability?", "a": "0 to 1" },
    { "q": "IMR is per how many live births?", "a": "1000" },
    { "q": "One per cent of a pie chart in degrees?", "a": "3.6°" },
    { "q": "1% of a pie chart in degrees?", "a": "3.6°" },
    { "q": "Which average ignores extreme values?", "a": "The median" },
    { "q": "Weights in Laspeyre's index?", "a": "Base-period quantities" },
    { "q": "Most likely sum with two dice?", "a": "7" }
  ]
});
