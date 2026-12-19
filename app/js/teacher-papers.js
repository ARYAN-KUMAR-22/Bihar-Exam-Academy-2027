/* TRE 3.0, advertisement 22/2024, 22 July. Only subject questions 71–150.
   Each string follows question-number order within its own booklet. */
(function () {
  var keys = {
    "E": "DEDCAAADBBACDEEDAECBEBEBEBCCBEBBDCCADCDBABAAABDACCABCCBEBBDBDCCEBDACAAECBACDAEBC",
    "F": "DAACDADBCBCCCBDCAACBAABEBBDBDAAEBDCACCEABCADCEBADEDACCCDBBCADEEDCEABEBEBEBAABEBB",
    "G": "CCDCDBBECDABAAEBCABDAECBDEDBAAADCCABDEEDAEBCECECECBBCECCDBBADBDCACAAACDABBACBBCE",
    "H": "ABCDBEACDEDCBBBDAABCDEEDBECAEAEAEACCAEAADCCBDCDABABBBADBCCBACCAEAADADCCEADBCBBEC"
};
  var sources = [
    "https://www.adda247.com/jobs/wp-content/uploads/sites/22/2025/11/29151624/Bihar-STET-Class-11-12-Computer-Science-Official-Paper-II-Held-On_-03-Nov-2025-Shift-2-Eng..pdf",
    "https://www.adda247.com/jobs/wp-content/uploads/sites/22/2025/11/29151627/Bihar-STET-Class-11-12-Computer-Science-Official-Paper-II-Held-On_-04-Nov-2025-Shift-2-Eng..pdf",
    "https://cdn-images.prepp.in/public/image/paper4-general-studies-and-computer-science-1787208700.pdf",
    "https://cdn-images.prepp.in/public/image/language-general-studies-and-computer-science-1787208935.pdf",
    "https://cdn-images.prepp.in/public/image/BPSC_TRE_3_0_Senior_Secondary_Teachers_Computer_Science_Question_Paper_2024_59266e32f0afd5ee246fde3df1e3ff15.pdf"
];
  var labels = ['STET · 3 Nov 2025 · Shift 2', 'STET · 4 Nov 2025 · Shift 2', 'TRE 1.0', 'TRE 2.0', 'TRE 3.0 · CS scan'];
  var topics = [
  "DL.3 Universal gates",
  "DL.1 Discrete signal levels",
  "DL.1 Digital devices",
  "DL.3 Truth-table size",
  "DL.5 Active-low triggering",
  "DL.3 Bitwise AND",
  "DL.4 Half adder",
  "COA.3 ROM families",
  "DL.4 Programmable arrays",
  "DL.4 Multiplexer selection",
  "DL.1 Base conversion",
  "cs-coa-alu-mcu Booth multiplication",
  "DL.2 Error detection",
  "DL.2 BCD correction",
  "DL.1 Binary fractions",
  "DL.3 De Morgan laws",
  "DL.3 Optional K-map cells",
  "DS.4 Nonlinear structures",
  "DS.6 Lookup performance",
  "DS.4 BST ordering",
  "DS.3 Postfix evaluation",
  "DS.4 Height balance",
  "C.5 Array pointers",
  "DS.3 Queue order",
  "ALG.2 Binary search",
  "DS.4 BST traversal",
  "DS.4 Counting tree shapes",
  "C.1 Unevaluated operands",
  "ALG.1 Upper bounds",
  "ALG.3 Divide and conquer",
  "ALG.2 Merge sort",
  "DS.5 Spanning trees",
  "DS.5 Graph traversal",
  "ALG.4 Complexity classes",
  "DS.1 Indexed access",
  "DS.1 Data operations",
  "OS.1 OS categories",
  "OS.4 Memory allocation",
  "OS.5 File systems",
  "COA.4 Interrupt categories",
  "OS.4 Page units",
  "OS.4 Offset bits",
  "OS.4 Segment bases",
  "OS.4 Thrashing",
  "OS.4 Address spaces",
  "OS.4 TLB lookup",
  "OS.5 File operations",
  "OS.5 FCFS disk movement",
  "OS.2 Thread resources",
  "DB.1 Database models",
  "DB.3 Primary keys",
  "DB.5 Normal forms",
  "DB.4 Inserting rows",
  "DB.1 Distributed databases",
  "CN.4 Routers",
  "CN.2 OSI forwarding",
  "CN.2 LAN equipment",
  "CN.5 Outgoing mail",
  "CN.4 Subnet masks",
  "CN.1 Bluetooth speeds",
  "SE.1 Process models",
  "SE.2 Requirements",
  "SE.4 Verification and validation",
  "SE.1 Prototyping",
  "SE.1 Engineering objectives",
  "OOP.1 Object orientation",
  "OOP.3 Java inheritance",
  "OOP.3 Package access",
  "OOP.1 Inherited behaviour",
  "WEB.2 Page structure",
  "WEB.3 Server scripts",
  "TOC.2 Decidability",
  "TOC.2 Machine components",
  "EMG.2 Short-range IoT",
  "EMG.2 Device messaging",
  "EMG.1 AI domains",
  "EMG.1 Supervised models",
  "cs-ecommerce Commerce models",
  "cs-ecommerce Retail platforms",
  "EMG.3 Authoring software"
];
  var recall = [
  [
    "CN.1",
    "Ethernet cabling",
    "Why is a category number alone insufficient to establish shielding?",
    "The category describes transmission performance. Check the shielding designation separately."
  ],
  [
    "ALG.4",
    "Minimum spanning trees",
    "A cut has edge weights 2, 6 and 9. Which crossing edge is forced in every MST?",
    "The unique lightest edge, weight 2. Replacing a heavier crossing edge reduces total weight."
  ],
  [
    "DB.4",
    "SQL aggregation",
    "How do you keep departments with at least five employees?",
    "Group by department, then use HAVING COUNT(*) >= 5. WHERE filters input rows before grouping."
  ],
  [
    "ALG.4",
    "Complexity",
    "What two claims establish NP-completeness?",
    "Membership in NP and NP-hardness. To prove hardness, reduce a known NP-hard problem to the candidate."
  ],
  [
    "SE.5",
    "Quality",
    "How does a process maturity model help a team?",
    "It identifies which practices are repeatable and which processes still depend on individual effort."
  ],
  [
    "cs-iot",
    "Zigbee",
    "Why consider Zigbee for battery-operated sensors?",
    "Low power usage and modest data rates suit short sensor updates."
  ],
  [
    "DS.5",
    "Tree edges",
    "A connected network has 24 vertices. How many links remain in a spanning tree?",
    "23. A tree on n vertices has n minus one edges."
  ],
  [
    "ALG.3",
    "Recursive design",
    "Where does merge sort do the work of combining?",
    "After sorting the halves, it merges their ordered elements."
  ],
  [
    "OOP.3",
    "Abstract methods",
    "What must a concrete Java subclass do with inherited abstract methods?",
    "Provide or inherit concrete implementations for all of them."
  ],
  [
    "DB.4",
    "Data changes",
    "Which SQL command edits existing rows without replacing the table?",
    "UPDATE changes matching rows. Check the WHERE condition before applying it."
  ],
  [
    "TOC.1",
    "Binary automata",
    "How can an automaton track divisibility by three?",
    "Keep remainders 0, 1 and 2 as states. For bit b, move from r to (2r + b) modulo 3."
  ],
  [
    "OS.3",
    "Monitors",
    "Why does a monitor protect shared state?",
    "It enforces mutually exclusive entry into protected operations and provides condition synchronization."
  ],
  [
    "DL.3",
    "Logic",
    "How do you complement A OR B?",
    "AND the complements of A and B. The result is true only if both inputs are false."
  ],
  [
    "DB.4",
    "SQL",
    "What language does SQL abbreviate?",
    "Structured Query Language."
  ],
  [
    "WEB.1",
    "HTTPS",
    "Does a secure connection guarantee the truth of page content?",
    "No. TLS protects the connection and authenticates the endpoint under certificate checks. It does not fact-check the site."
  ],
  [
    "WEB.3",
    "XML",
    "What does a named internal entity let a document reuse?",
    "Replacement text declared once in the document type definition."
  ]
];
  var hints = {71:'NAND and NOR are each universal. Either can construct the other basic gates.', 74:'Four independent binary inputs produce 2⁴ = 16 combinations.',76:'Keep only positions containing a one in both operands. The result is 1000.',77:'XOR gives the sum bit. AND gives the carry.',80:'Three select bits encode eight choices.',81:'1234 = 4 × 256 + 13 × 16 + 2. Its hexadecimal form is 4D2.',85:'The fractional part contributes 1/2 + 1/4 + 1/16. The full value is 11.8125.',91:'The commission flagged the question as incomplete. Use the published key for this paper.',97:'Four distinct keys allow 14 tree shapes, the fourth Catalan number.',102:'Removing a leaf from a tree removes one vertex and one edge. This gives n − 1 edges.',112:'A 4 KiB page contains 4096 bytes, so the low 12 bits index its bytes.',118:'Absolute movements in arrival order are 45, 85, 146, 85, 108, 110, 59 and 2. Their sum is 640.'};
  BEA.teacherPapers = function (main) {
    var S = BEA.state;
    if (!S.teacherAnswers || typeof S.teacherAnswers !== 'object' || Array.isArray(S.teacherAnswers)) S.teacherAnswers = {};
    var saved = S.teacherAnswers || (S.teacherAnswers = {});
    main.innerHTML = '<div class="page narrow"><a href="#/pyq">&larr; CCE papers</a><h1>STET &amp; TRE papers</h1>' +
      '<section class="card"><h2>Computer Science paper copies</h2><p>Open a paper online. These third-party copies are for practice. A candidate’s selected responses are not verified answers.</p><div class="row">' +
      sources.map(function (url,i) { return '<a class="btn quiet sm" target="_blank" rel="noopener noreferrer" href="'+url+'">'+labels[i]+' ↗</a>'; }).join('') +
      '</div><p><a target="_blank" rel="noopener noreferrer" href="https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/QuestionBooklets/NB-2024-08-09-49.pdf#page=22">Official TRE 3.0 Set E booklet · CS section ↗</a></p>' +
      '<details class="recall-step"><summary>STET · 16 recall drills</summary><p>Original exercises based on topics in the two 2025 papers. These are unscored and have no official answer key here.</p>' +
      recall.map(function(x,i){return '<details class="recall-step"><summary>'+ (i<8?'3':'4')+' Nov · Q'+(1+i%8)+' · '+x[1]+'</summary><p>'+x[2]+'</p><details><summary>Reveal explanation</summary><p>'+x[3]+'</p></details><a href="#/learn/'+x[0]+'">Revise topic</a></details>';}).join('') +
      '</details></section><section class="card tre-key"><h2>TRE 3.0 · Check your responses</h2><p>Class 11–12 Computer Science · 22 July 2024 · Questions 71–150</p>' +
      '<p>Match the printed set and question numbers before entering answers. If the scan has no set code, use your labelled booklet. The checker works offline. It counts correct responses without predicting exam marks.</p>' +
      '<div class="row"><label for="treSet">Booklet set</label><select id="treSet"><option value="">Choose set</option>'+Object.keys(keys).map(function(k){return '<option>'+k+'</option>';}).join('')+'</select>' +
      '<a href="https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/NB-2024-10-17-26.pdf" target="_blank" rel="noopener noreferrer">BPSC final key ↗</a></div>' +
      '<div id="treWork"></div></section></div>';
    var set = document.getElementById('treSet'), work = document.getElementById('treWork');
    set.onchange = function () {
      var code=set.value, key=keys[code];
      if (!key) { work.innerHTML=''; return; }
      var answers=saved[code] || (saved[code]={}), revealed=false;
      work.innerHTML='<div class="tre-grid">'+key.split('').map(function(_,i){
        var n=i+71;
        return '<label>Q'+n+' <select data-n="'+n+'"><option value="">—</option>'+['A','B','C','D','E'].map(function(a){return '<option'+(answers[n]===a?' selected':'')+'>'+a+'</option>';}).join('')+'</select><small></small></label>';
      }).join('')+'</div><div class="row"><button class="btn">Check answers</button><output aria-live="polite"></output></div>';
      if (code==='E') work.insertAdjacentHTML('beforeend','<details class="recall-step"><summary>Set E · Review all 80 topics</summary><p>Study links and explanations are written for this academy. The answer letters come from BPSC.</p><ol start="71">'+topics.map(function(x,i){
        var split=x.indexOf(' '), n=i+71;
        return '<li><a href="#/learn/'+x.slice(0,split)+'">'+x.slice(split+1)+'</a>'+(hints[n]?'<details><summary>How to solve</summary><p>'+hints[n]+'</p></details>':'')+'</li>';
      }).join('')+'</ol></details>');
      function refresh() {
        var correct=0, done=0;
        work.querySelectorAll('select').forEach(function(s,i){
          if(s.value) done++;
          if(s.value===key[i]) correct++;
          s.nextElementSibling.textContent = revealed ? (s.value===key[i]?'✓ Correct':(s.value?'✗ ':'Blank · ')+key[i]) : '';
        });
        work.querySelector('output').textContent = revealed ? correct+' correct · '+(done-correct)+' wrong · '+(80-done)+' blank' : done+' of 80 answered';
      }
      work.onchange=function(e){ answers[e.target.dataset.n]=e.target.value; BEA.save(); refresh(); };
      work.querySelector('button').onclick=function(){revealed=!revealed;this.textContent=revealed?'Hide key':'Check answers';refresh();};
      refresh();
    };
  };
})();
