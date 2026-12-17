/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/gma-reasoning.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "gma-reasoning",
  "subjectId": "gma",
  "unitId": "gma-u1",
  "title": "Series, coding, relations, directions",
  "status": "complete",
  "estMinutes": 72,
  "sources": [
    { "label": "NCERT Class 10 – Mathematics, Ch. 5 \"Arithmetic Progressions\" (pp. 49–72)", "path": "02_NCERT_Books/English/Mathematics/Class 10 - Mathematics/Chapter 05.pdf" },
    { "label": "NCERT Class 8 – Ganita Prakash Part I, Ch. 5 \"Number Play\" (pp. 112–135)", "path": "02_NCERT_Books/English/Mathematics/Class 08 - Ganita Prakash Part I/Chapter 05.pdf" },
    { "label": "BPSC 71st CCE Prelims GS (English) – question paper", "path": "01_Previous_Year_Papers/Prelims/71st CCE 2025 Prelims GS (English).pdf" },
    { "label": "BPSC 71st CCE Prelims – Final Answer Key", "path": "01_Previous_Year_Papers/Answer_Keys/71st CCE Prelims - Final Answer Key (BPSC).pdf" },
    { "label": "BPSC 69th CCE Prelims GS (English) – question paper", "path": "01_Previous_Year_Papers/Prelims/69th CCE 2023 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "Arithmetic progressions follow NCERT Class 10 Maths Ch. 5 and divisibility follows NCERT Class 8 Ganita Prakash Part I Ch. 5 (printed pages shown). NCERT does not teach coding-decoding, blood relations, directions, ranking, clocks or calendars, so those methods are written for this platform and checked against the official BPSC keys. Every worked example is a real PYQ with its official answer; the step-by-step working is ours unless an official remark is quoted. 70th-exam answers are not shown – there is no official key in the library. Practice questions are written for this platform. December 2026 expansion: diagrams follow the lesson's own methods and official PYQ keys; worked examples with made-up numbers are labelled illustrative.",
  "intro": {
    "about": "The verbal and non-verbal reasoning BPSC asks every year: number and letter series, odd one out, coding-decoding, symbol substitution, blood relations, directions and distances, ranking and order, clocks and calendars, and statement–conclusion logic.",
    "why": "General Mental Ability carries roughly 10–15 of the 150 Prelims questions. In the 69th–71st papers most of these were reasoning items, not long arithmetic. They are the fastest marks in the paper if you know the patterns.",
    "outcomes": [
      "Find the rule behind number and letter series, including AP and n(n+1) patterns",
      "Decode letter-shift, letter-to-number and symbol codes",
      "Draw family trees and direction maps quickly and without errors",
      "Use the rank formula, the clock-angle formula and odd days",
      "Judge whether a conclusion definitely follows from a statement"
    ]
  },
  "topics": [
    {
      "id": "series",
      "title": "1. Number series, letter series and odd one out",
      "source": "NCERT Cl. 10 Maths Ch. 5, pp. 51–64; BPSC PYQs",
      "blocks": [
        { "t": "p", "text": "An arithmetic progression is a list of numbers in which each term is obtained by adding a fixed number – the common difference d – to the previous term; d can be positive, negative or zero (NCERT p. 51). The nth term is a + (n – 1)d (p. 64) and the sum of the first n terms is S = n/2 [2a + (n – 1)d] (p. 64)." },
        { "t": "table", "head": ["Pattern", "How to spot it", "Example"], "rows": [
          ["Constant difference (AP)", "Differences are equal", "5, 9, 13, 17 … (d = 4)"],
          ["Second differences", "Differences themselves form an AP", "132, 156, 182, 210, 240, 272 → differences 24, 26, 28, 30, 32"],
          ["n(n + 1) or n² ± k", "Terms near squares or products of neighbours", "132 = 11×12, 156 = 12×13 …"],
          ["Ratio (GP)", "Each term × fixed number", "3, 6, 12, 24 …"],
          ["Alternating", "Two series interleaved", "Check odd and even positions separately"],
          ["Letter series", "Convert letters to positions A = 1 … Z = 26", "Q, W, Z, B → +6, +3, +2"]
        ], "caption": "Method table written for this platform" },
        { "t": "flow", "title": "Cracking a number series", "nodes": [
          { "id": "n0", "text": "Find the differences between terms", "kind": "start" },
          { "id": "n1", "text": "If they are not equal, find second differences or ratios" },
          { "id": "n2", "text": "Check squares, cubes and n(n + 1)" },
          { "id": "n3", "text": "Check alternate terms as two separate series" },
          { "id": "n4", "text": "Test the rule on every term before answering", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "Method written for this platform." },
        { "t": "callout", "kind": "exam", "title": "Worked PYQ – 69th: 132, 156, ?, 210, 240, 272", "text": "Each term is n(n + 1): 11×12, 12×13, 13×14 = 182, 14×15, 15×16, 16×17. Official key: 182." },
        { "t": "bars", "title": "Differences in the 69th PYQ series 132, 156, ?, 210, 240, 272", "unit": "difference", "items": [
          { "label": "156 – 132", "parts": [["Gap", 24]] },
          { "label": "182 – 156", "parts": [["Gap", 26]] },
          { "label": "210 – 182", "parts": [["Gap", 28]] },
          { "label": "240 – 210", "parts": [["Gap", 30]] },
          { "label": "272 – 240", "parts": [["Gap", 32]] }
        ], "caption": "The gaps grow by 2 each time, which confirms 182." },
        { "t": "callout", "kind": "exam", "title": "Worked PYQ – 69th odd one out: Q,W,Z,B · B,H,K,M · W,C,G,J · M,S,V,X", "text": "Three groups move +6, +3, +2 (Q→W→Z→B wraps past Z). W,C,G,J moves +6, +4, +3, so it is the odd one. Official key: W,C,G,J." },
        { "t": "callout", "kind": "exam", "title": "Worked PYQ – 69th missing number grid", "text": "Rows 44 49 37 · 52 ? 41 · 58 35 53. The official remark: the middle number is 7 × the difference of the outer two – 7 × (44 – 37) = 49, 7 × (58 – 53) = 35, so 7 × (52 – 41) = 77. The 71st grid (28 20 7 · 84 ? 12 · 45 25 9) uses (first ÷ third) × 5: 84 ÷ 12 × 5 = 35 (official key)." },
        { "t": "p", "text": "NCERT also shows why divisibility tests work: write a number as … d×1000 + c×100 + b×10 + a, so a number ending in 0 is divisible by 10, and the units digit decides divisibility by 2 and 5 (Ganita Prakash 8, Part I, p. 123). If M and N are multiples of a, then M + N and M – N are also multiples of a (p. 119)." },
        { "t": "hinglish", "text": "Series dekhte hi pehle difference nikalo; difference bhi badal raha ho to doosra difference ya n(n+1) try karo. Letters ko number bana lo – A=1, Z=26, aur reverse ke liye 27 se ghatao." }
      ]
    },
    {
      "id": "coding",
      "title": "2. Coding-decoding and symbol substitution",
      "source": "Method written for this platform; BPSC PYQs",
      "blocks": [
        { "t": "list", "items": [
          "Write the alphabet positions once at the top of your rough sheet: A1 B2 C3 D4 E5 F6 G7 H8 I9 J10 K11 L12 M13 N14 O15 P16 Q17 R18 S19 T20 U21 V22 W23 X24 Y25 Z26",
          "Reverse position = 27 – position (A↔26, M↔14, O↔12)",
          "Letter-shift codes: compare each letter with its code letter and note the +/– shift; shifts often alternate or grow",
          "Letter-to-symbol codes: match common letters between the two given words",
          "Symbol substitution: rewrite the expression with real signs first, then apply BODMAS"
        ] },
        { "t": "flow", "title": "Decoding a letter-shift code", "nodes": [
          { "id": "n0", "text": "Write the position of each word letter and code letter", "kind": "start" },
          { "id": "n1", "text": "Note each shift (+ or –)" },
          { "id": "n2", "text": "Look for the pattern in the shifts" },
          { "id": "n3", "text": "Apply the same shifts to the new word", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "Method used for the 71st SPRING → UNUFRC PYQ below." },
        { "t": "table", "head": ["PYQ (official key)", "Rule found", "Answer"], "rows": [
          ["71st: SPRING → UNUFRC; MOBILE → ?", "+2, –2, +3, –3, +4, –4", "OMEFPA"],
          ["71st: RAIN = 8$%6, MORE = 7#8@; REMAIN = ?", "Letter-by-letter: R8 A$ I% N6 M7 O# E@", "8@7$%6"],
          ["69th: GAME = $÷*%, BEAD = #%÷×; MADE = ?", "G$ A÷ M* E% B# D×", "*÷×%"],
          ["69th: GREAT = 718222620, MONK = 13121411; VIGOROUS = ?", "Consonants forward, vowels reverse (E = 22, A = 26, O = 12)", "22187121812619"]
        ], "caption": "Rules worked out here; the official 69th remark only says letters are numbered 'either forward or in reverse' and suggests eliminating by the repeated 12 for O" },
        { "t": "callout", "kind": "exam", "title": "Worked PYQ – 71st symbol substitution", "text": "If + means ×, × means –, ÷ means + and – means ÷, then 175 – 25 ÷ 5 + 20 × 3 + 10 becomes 175 ÷ 25 + 5 × 20 – 3 × 10 = 7 + 100 – 30 = 77. Official key: 77." },
        { "t": "hinglish", "text": "Code ka shortcut: options mein jo letter do baar aata hai (jaise VIGOROUS mein O), uska code bhi do baar hona chahiye – elimination se 20 second mein answer." }
      ]
    },
    {
      "id": "relations",
      "title": "3. Blood relations",
      "source": "Method written for this platform; BPSC PYQs",
      "blocks": [
        { "t": "p", "text": "Draw a family tree: males as squares (or +), females as circles (or –), a horizontal line for a married couple and a vertical line for parent–child. Break long sentences from the end: 'my son's wife's daughter' = my son's wife's daughter = my granddaughter." },
        { "t": "tree", "title": "Relation names by generation", "root": { "text": "Generations from 'you'", "children": [{ "text": "One up", "note": "father, mother, uncle, aunt, father-in-law" }, { "text": "Same", "note": "brother, sister, cousin, husband, wife" }, { "text": "One down", "note": "son, daughter, nephew, niece, daughter-in-law" }, { "text": "Two down", "note": "grandson, granddaughter" }] } },
        { "t": "callout", "kind": "exam", "title": "Worked PYQ – 71st", "text": "Mukesh: 'Rita is the mother of my son's wife's daughter.' My son's wife's daughter is my granddaughter; her mother is my son's wife. So Rita is Mukesh's daughter-in-law, and Mukesh is Rita's father-in-law. Official key: Father-in-law." },
        { "t": "flow", "title": "Reading the 71st PYQ from the speaker outwards", "nodes": [
          { "id": "n0", "text": "Start at the speaker, Mukesh", "kind": "start" },
          { "id": "n1", "text": "My son → Mukesh's son" },
          { "id": "n2", "text": "Son's wife → Mukesh's daughter-in-law" },
          { "id": "n3", "text": "Her daughter → Mukesh's granddaughter" },
          { "id": "n4", "text": "Rita is that girl's mother → Rita is the daughter-in-law; Mukesh is her father-in-law", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "Official key: Father-in-law." },
        { "t": "callout", "kind": "warn", "title": "Gender trap", "text": "Never assume gender from a name. Use only words like son, brother, wife or 'is female'. If gender is not given, the relation is 'cannot be determined'." }
      ]
    },
    {
      "id": "directions",
      "title": "4. Directions and distances",
      "source": "Method written for this platform; BPSC PYQs",
      "blocks": [
        { "t": "p", "text": "Draw a compass first: North up, East right. A right turn is 90° clockwise, a left turn is 90° anticlockwise. For distances, add the north–south moves and the east–west moves separately and use Pythagoras: distance = √(x² + y²)." },
        { "t": "flow", "title": "Straight-line distance after a walk", "nodes": [
          { "id": "n0", "text": "Add all north–south moves (net y)", "kind": "start" },
          { "id": "n1", "text": "Add all east–west moves (net x)" },
          { "id": "n2", "text": "Distance = √(x² + y²)" },
          { "id": "n3", "text": "Worked example (illustrative numbers): 3 km east, 4 km north → 5 km", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ] },
        { "t": "callout", "kind": "exam", "title": "Worked PYQ – 71st", "text": "Ram goes North, turns right (East), turns right again (South), then turns left (East). Official key: East." },
        { "t": "flow", "title": "The 71st PYQ, turn by turn", "nodes": [
          { "id": "n0", "text": "Starts facing North", "kind": "start" },
          { "id": "n1", "text": "Right turn → East" },
          { "id": "n2", "text": "Right turn → South" },
          { "id": "n3", "text": "Left turn → East", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "A right turn is clockwise, a left turn anticlockwise. Official key: East." },
        { "t": "callout", "kind": "exam", "title": "Worked PYQ – 69th distance", "text": "M is 4 km north of N; P is 2 km south of O; N is 1 km south-east of O. Put O at (0, 0): N = (0.707, –0.707), M = (0.707, 3.293), P = (0, –2). MP = √(0.707² + 5.293²) = √28.5 ≈ 5.34 km. Official key: 5.34 (the official remark uses the same 1/√2 split)." },
        { "t": "callout", "kind": "exam", "title": "Worked PYQ – 69th relative directions", "text": "Q goes East, M goes North, T goes to Q's right (South), and S is opposite T (North). So M and S travel in the same direction. Official key: 'M and S travel in the same direction'." },
        { "t": "hinglish", "text": "Directions mein dimaag pe bharosa mat karo – 5 second ka chhota sketch banao. Right = clockwise, Left = anticlockwise." }
      ]
    },
    {
      "id": "ranking",
      "title": "5. Ranking, order and alphabetical arrangement",
      "source": "Method written for this platform; BPSC PYQs",
      "blocks": [
        { "t": "p", "text": "In a single row: total = (position from one end) + (position from the other end) – 1. So position from the left = total – position from the right + 1. For people between two persons, subtract their positions and then subtract 1." },
        { "t": "tree", "title": "Row formulas", "root": { "text": "Single row", "children": [{ "text": "Total", "note": "left position + right position – 1" }, { "text": "Left position", "note": "total – right position + 1" }, { "text": "People between A and B", "note": "difference of positions – 1" }] }, "caption": "From the paragraph below." },
        { "t": "callout", "kind": "exam", "title": "Worked PYQ – 71st rank", "text": "Class of 39; Joginder is 17th from the last; Nitin is 7 ranks ahead, so he is 24th from the last. From the beginning: 39 – 24 + 1 = 16th. Official key and remark: 16th." },
        { "t": "flow", "title": "The 71st rank PYQ", "nodes": [
          { "id": "n0", "text": "Joginder: 17th from the last", "kind": "start" },
          { "id": "n1", "text": "Nitin is 7 ranks ahead: 24th from the last" },
          { "id": "n2", "text": "From the top: 39 – 24 + 1" },
          { "id": "n3", "text": "Nitin is 16th", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "Official key: 16th." },
        { "t": "callout", "kind": "exam", "title": "Worked PYQ – 71st dictionary order", "text": "Mahendra, Mahinder, Mohender, Mohinder: compare letter by letter – 'Ma' comes before 'Mo'; among 'Mohe' and 'Mohi', e comes before i. Last word: Mohinder (official key)." }
      ]
    },
    {
      "id": "clock-calendar-logic",
      "title": "6. Clocks, calendars and statement–conclusion",
      "source": "Method written for this platform; BPSC PYQs",
      "blocks": [
        { "t": "table", "head": ["Topic", "Rule"], "rows": [
          ["Clock angle", "Angle between hands at H:M = |30H – 5.5M| degrees (use 360 minus this if it is above 180)"],
          ["Hands together", "The minute hand gains 5.5° per minute on the hour hand, so the hands coincide 11 times in every 12 hours, once every 65 5/11 minutes"],
          ["Odd days", "Ordinary year = 365 days = 52 weeks + 1 odd day; leap year = 2 odd days"],
          ["Leap year", "Divisible by 4; a century year only if divisible by 400 (2000 yes, 1900 no)"],
          ["Day after n days", "Add the remainder of n ÷ 7 to today's day"]
        ], "caption": "Formulas written for this platform" },
        { "t": "flow", "title": "Odd-days method for the day of the week", "nodes": [
          { "id": "n0", "text": "Count odd days for whole years: 1 per ordinary year, 2 per leap year", "kind": "start" },
          { "id": "n1", "text": "Add the odd days of the remaining months and days" },
          { "id": "n2", "text": "Divide the total by 7 and keep the remainder" },
          { "id": "n3", "text": "Move forward that many days from the known day", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "From the table below." },
        { "t": "p", "text": "In statement–conclusion questions, a conclusion follows only if it must be true from the statement alone, with no outside assumptions. Words like 'all', 'only' and 'definitely' are traps." },
        { "t": "tree", "title": "Does the conclusion follow?", "root": { "text": "Read the statement alone", "children": [{ "text": "It must be true", "note": "follows" }, { "text": "It may be true", "note": "does not follow" }, { "text": "It needs outside facts", "note": "does not follow" }] }, "caption": "From the paragraph above." },
        { "t": "callout", "kind": "exam", "title": "Worked PYQ – 69th statement–conclusion", "text": "Statement: of 200 runs, spinners made 160. Conclusion 1 says 80% of the team were spinners – runs are not players, so it does not follow. Conclusion 2 says the openers were spinners – nothing supports it. Official key: neither follows." },
        { "t": "hinglish", "text": "Conclusion tabhi follow karega jab statement se 100% pakka ho – 'shayad' wala answer reject." }
      ]
    },
    {
      "id": "traps",
      "title": "7. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'Assume gender from a name' → Use only words like son, wife or brother; otherwise it cannot be determined.",
          "'Every century year divisible by 4 is a leap year' → Only if divisible by 400: 2000 yes, 1900 no.",
          "'The hands of a clock coincide 12 times in 12 hours' → 11 times.",
          "'A left turn is clockwise' → Left is anticlockwise; right is clockwise.",
          "'Total in a row = left position + right position' → Subtract 1.",
          "'A conclusion follows if it is likely' → It follows only if it must be true from the statement."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC prelims includes series, coding, blood relations, directions, ranking, clocks and statement–conclusion items. Draw a quick sketch for relations and directions." },
        { "t": "hinglish", "text": "Naam se gender mat maano. 1900 leap year nahi, 2000 hai. Ghadi ki suiyan 12 ghante mein 11 baar milti hain. Row mein total = left + right – 1." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Number series (n(n+1), squares, AP) and letter series by position",
      "Odd one out and missing number in a grid",
      "Letter-shift, letter-to-number and symbol codes; sign substitution with BODMAS",
      "Blood relations, directions and distances, ranking",
      "Clocks, calendars, statement–conclusion",
      "A century year is a leap year only if it is divisible by 400 (added).",
      "The 69th odd-one-out PYQ hinged on shifts of +6, +3, +2 (official key)."
    ],
    "mains": [],
    "pyqIds": ["69thcceprelims-q145", "70thcceprelimsreexam-q3", "69thcceprelims-q149", "69thcceprelims-q146", "71stcceprelims-q9", "71stcceprelims-q2", "71stcceprelims-q10", "69thcceprelims-q141", "69thcceprelims-q148", "70thcceprelims-q99", "71stcceprelims-q7", "70thcceprelims-q83", "71stcceprelims-q3", "70thcceprelimsreexam-q144", "71stcceprelims-q4", "69thcceprelims-q142", "69thcceprelims-q150", "70thcceprelims-q60", "71stcceprelims-q5", "71stcceprelims-q6", "70thcceprelimsreexam-q149", "70thcceprelims-q121", "70thcceprelimsreexam-q42", "70thcceprelimsreexam-q105", "69thcceprelims-q147"],
    "note": "Reasoning is about two-thirds of GMA in the 69th–71st papers. Some are filed under General Studies in the bank. Questions that need a figure (counting triangles, Venn diagrams) are left out because the figures are not in the bank. 70th-exam answers are not shown – there is no official key in the library; try them with the methods above."
  },
  "summary": {
    "points": [
      "AP: nth term a + (n – 1)d; sum n/2 [2a + (n – 1)d].",
      "Check differences, then second differences, then n(n + 1) / n² patterns.",
      "Letters: A = 1 … Z = 26; reverse = 27 – position.",
      "Blood relations: break the sentence from the end; draw the tree.",
      "Directions: right = clockwise; distance by Pythagoras.",
      "Rank: total = left + right – 1.",
      "Clock angle |30H – 5.5M|; ordinary year 1 odd day, leap year 2.",
      "Sketch first: a family tree for relations, a compass for directions, a number line for ranks."
    ],
    "dates": [],
    "terms": [["Common difference", "Fixed number added in an AP"], ["Odd days", "Days left over after complete weeks"], ["Reverse position", "27 minus alphabet position"], ["BODMAS", "Brackets, Of, Division, Multiplication, Addition, Subtraction"], ["Odd days", "Days left over after counting whole weeks, used to find the day of the week"], ["Second difference", "The difference between successive differences in a series"]],
    "memory": ["'EJOTY' marks positions 5, 10, 15, 20, 25 – count from the nearest one.", "Clock: '30H – 11M/2' – thirty times hours, minus eleven-halves of minutes.", "Sketch first; left = anticlockwise; total = L + R – 1; 400 rule for centuries"]
  },
  "practice": [
    { "id": "gmares-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "Find the next term: 3, 8, 15, 24, 35, ?", "options": ["46", "48", "49", "50"], "answer": 1, "explain": "n² – 1 for n = 2, 3, 4 …: 7² – 1 = 48." },
    { "id": "gmares-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "If CAT is written as DBU, how is DOG written?", "options": ["EPH", "ENF", "CPH", "EPI"], "answer": 0, "explain": "Each letter moves +1: D→E, O→P, G→H." },
    { "id": "gmares-p3", "type": "mcq", "label": "Practice (AI-generated)", "q": "Pointing to a man, Anu says, 'His mother is the only daughter of my mother.' How is Anu related to the man?", "options": ["Sister", "Mother", "Aunt", "Grandmother"], "answer": 1, "explain": "The only daughter of Anu's mother is Anu herself, so Anu is his mother." },
    { "id": "gmares-p4", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: A person facing North turns 90° clockwise twice and then 90° anticlockwise once; he now faces East.", "answer": true, "explain": "North → East → South → (anticlockwise) East." },
    { "id": "gmares-p5", "type": "mcq", "label": "Practice (AI-generated)", "q": "In a row of 40 students, Ravi is 12th from the left. What is his position from the right?", "options": ["28th", "29th", "30th", "27th"], "answer": 1, "explain": "40 – 12 + 1 = 29." },
    { "id": "gmares-p6", "type": "mcq", "label": "Practice (AI-generated)", "q": "What is the angle between the hands of a clock at 3:40?", "options": ["120°", "130°", "140°", "150°"], "answer": 1, "explain": "|30 × 3 – 5.5 × 40| = |90 – 220| = 130°." },
    { "id": "gmares-p7", "type": "mcq", "label": "Practice (AI-generated)", "q": "If today is Wednesday, what day will it be after 100 days?", "options": ["Thursday", "Friday", "Saturday", "Sunday"], "answer": 1, "explain": "100 = 14 × 7 + 2, so 2 days after Wednesday = Friday." },
    { "id": "gmares-p8", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): In the 69th PYQ, W,C,G,J is the odd group.\nReason (R): The other three groups all move +6, +3, +2, while W,C,G,J moves +6, +4, +3.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "Official key confirms A; R is the reason." },
    { "id": "gmares-p9", "type": "multi", "label": "Practice (AI-generated)", "q": "Statements: All dogs are animals. Some animals are wild. Which conclusions definitely follow? (Select all that apply)", "options": ["All dogs are animals", "Some animals are dogs", "Some dogs are wild", "All animals are dogs"], "answer": [0, 1], "explain": "'Some dogs are wild' is possible but not certain; 'all animals are dogs' is false." },
    { "id": "gmares-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "Find the 20th term of the AP 7, 11, 15, …", "options": ["79", "83", "87", "75"], "answer": 1, "explain": "a + 19d = 7 + 19 × 4 = 83 (NCERT Cl. 10, p. 64)." },
    { "id": "gmares-p11", "type": "short", "label": "Practice (AI-generated)", "q": "How do you find the reverse alphabet position of a letter? Give the value for M. (2 lines)", "modelAnswer": "Reverse position = 27 – forward position. M is 13th, so its reverse position is 27 – 13 = 14." },
    { "id": "gmares-p12", "type": "mcq", "label": "Practice (AI-generated)", "q": "Find the next term: 2, 6, 12, 20, 30, ?", "options": ["42", "40", "36", "44"], "answer": 0, "explain": "n(n + 1): 1×2, 2×3, 3×4, 4×5, 5×6, 6×7 = 42." },
    { "id": "gmares-p13", "type": "mcq", "label": "Practice (AI-generated)", "q": "A man walks 6 km east and then 8 km north. How far is he from the start?", "options": ["10 km", "14 km", "12 km", "8 km"], "answer": 0, "explain": "√(6² + 8²) = √100 = 10 km." },
    { "id": "gmares-p14", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: 1900 was a leap year.", "answer": false, "explain": "A century year must be divisible by 400." }
  ],
  "flashcards": [
    { "q": "nth term of an AP?", "a": "a + (n – 1)d" },
    { "q": "Sum of first n terms of an AP?", "a": "n/2 [2a + (n – 1)d]" },
    { "q": "Reverse position of a letter?", "a": "27 – forward position" },
    { "q": "Position of R / O / T?", "a": "18 / 15 / 20" },
    { "q": "Right turn means?", "a": "90° clockwise" },
    { "q": "Rank formula in a row?", "a": "Total = left + right – 1" },
    { "q": "Clock-angle formula?", "a": "|30H – 5.5M|" },
    { "q": "Hands coincide how often in 12 hours?", "a": "11 times" },
    { "q": "Odd days in an ordinary / leap year?", "a": "1 / 2" },
    { "q": "Is 1900 a leap year?", "a": "No – century years must be divisible by 400" },
    { "q": "132, 156, 182 … follow which rule?", "a": "n(n + 1): 11×12, 12×13, 13×14" },
    { "q": "Is 1900 a leap year?", "a": "No – century years need 400" },
    { "q": "Times hands coincide in 12 hours?", "a": "11" },
    { "q": "Row total from both positions?", "a": "Left + right – 1" },
    { "q": "Which way is a left turn?", "a": "Anticlockwise" }
  ]
});
