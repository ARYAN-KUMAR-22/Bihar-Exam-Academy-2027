(function () {
  var cases = [
  [
    "Introduce yourself",
    "How has your education prepared you to serve residents?",
    "A student built a venue booking tool. How might that experience help a district office?",
    [
      "Describe a specific problem. Two groups could reserve the same hall.",
      "Explain your own contribution, such as adding an availability check and issuing a receipt.",
      "Address a limitation. Offer an assisted counter using the same shared register."
    ],
    "I learnt why an applicant needs proof of a booking and why staff need reliable records. I would observe how the office handles exceptions before proposing a replacement.",
    "Team ka kaam aur apna contribution alag rakho.",
    "What strengthens an introduction?",
    [
      "A list of tools",
      "One decision you made and how you checked it",
      "A promise to digitise everything",
      "An unverified estimate"
    ],
    1,
    "A specific decision can be examined through follow-up questions.",
    "What would you change if you built it again?"
  ],
  [
    "Prepare a Bihar district brief",
    "Which local issue would you investigate first?",
    "Two wards report 30 and 18 unresolved water complaints. Should all staff go to the first ward?",
    [
      "Suppose the wards serve 3,000 and 900 households respectively.",
      "Compare rates per 1,000 households. Multiply each count by 1,000 and divide by households. The rates are 10 and 20.",
      "Check severity, reporting barriers, duplicate complaints and repair delays."
    ],
    "The first ward has more reports. The second has twice the rate. Prioritise urgent failures and use both measures to plan inspections.",
    "Total ke saath har hazaar ghar ka rate bhi dekho.",
    "A block has 24 complaints from 1,200 households. What is the rate per 1,000?",
    [
      "2",
      "5",
      "20",
      "50"
    ],
    2,
    "24 × 1,000 ÷ 1,200 = 20.",
    "How would you identify households that cannot report a fault?"
  ],
  [
    "Discuss a current event",
    "How do you know a scheme is working?",
    "A training programme approves 200 places. The register shows 120 enrolments and 90 completions.",
    [
      "State the decision date and issuing authority from the notice before describing its effect.",
      "Distinguish the denominators. Enrolment fills 60% of places. Completion among enrolled learners is 75%.",
      "An outcome such as improved earnings needs follow-up data on graduates."
    ],
    "The register supports 90 completions. To judge livelihood impact I would check employment, earnings and the follow-up period.",
    "Approval, delivery aur outcome alag rakho.",
    "What share of approved capacity produced a completion?",
    [
      "45%",
      "60%",
      "75%",
      "90%"
    ],
    0,
    "90 divided by 200 equals 45%.",
    "What would you check before comparing two districts?"
  ],
  [
    "Explain a technical project",
    "Should a more accurate model always be deployed?",
    "A traffic model predicts speeds more accurately. A pilot finds no reduction in journey times.",
    [
      "Forecast error measures model quality. Minutes saved measures the traveller’s experience.",
      "If both routing tools select the same route, more accurate estimates may leave journey times unchanged.",
      "Compare current-speed and predictive routing on matched trips. Check how often routes change and whether peak periods differ."
    ],
    "I would report both results and run a limited evaluation before recommending a district-wide purchase.",
    "Accuracy badhi toh bhi public ko kitna fayda hua, alag se measure karo.",
    "Which comparison best tests routing benefit?",
    [
      "Parameter count",
      "Training time",
      "Map colours",
      "Matched journey times against current routing"
    ],
    3,
    "Matched journeys directly test the intended benefit.",
    "What evidence would make you stop the pilot?"
  ],
  [
    "Handle pressure fairly",
    "How would you respond to a request for special treatment?",
    "A scholarship portal fails near a deadline. A caller asks staff to take a relative’s form privately.",
    [
      "Log the outage, preserve timestamps and determine who was affected.",
      "Decline preferential handling. Ask the competent authority for a common remedy and use approved fallback procedures.",
      "Publish instructions through accessible channels. Issue receipts and reconcile duplicates afterwards."
    ],
    "I would document the outage, request equal arrangements and communicate only approved decisions. I would track unresolved cases until closure.",
    "Sabke liye same process. Jo authority nahi hai uska promise mat karo.",
    "What best protects equal access?",
    [
      "Accept only the caller’s form",
      "Seek a documented remedy for everyone affected",
      "Promise an extension without approval",
      "Delete the record"
    ],
    1,
    "A common process protects people who lack personal contacts.",
    "Which records would let a reviewer reconstruct your decision?"
  ]
];
  BEA.reg.lesson({
    id:'cce-interview', title:'Bihar CCE interview practice', kind:'full',
    intro:{about:'Practise five oral answers. Take a first attempt aloud before reading each example. Use your own experience and dated evidence.',why:'Clear reasoning helps you respond to follow-up questions.',prereq:['A blank page and a timer'],outcomes:['Explain your role','Compare rates with totals','Defend a fair decision']},
    verifiedNote:'These hypothetical scenarios are original coaching material. They are not official interview questions or model answers.',
    topics:cases.map(function(x,i){return {id:'viva'+i,title:x[0],level:1,blocks:[
      {t:'p',text:'Give a 45-second answer to this question. '+x[1]+' Keep one concrete example ready.'},
      {t:'example',level:2,title:'Panel follow-up',problem:x[2],steps:x[3],answer:x[4]},
      {t:'hinglish',text:x[5]},
      {t:'callout',kind:'tip',title:'Second attempt',text:x[10]+' Give yourself 30 seconds. In Notes, record one claim to verify and the source you would consult.'}
    ]};}),
    practice:cases.map(function(x,i){return {id:'case'+i,topicId:'viva'+i,type:'mcq',label:'AI-generated practice',difficulty:'M',q:x[6],options:x[7],answer:x[8],explain:x[9]};}),
    flashcards:cases.map(function(x){return {q:x[1],a:x[4]};}),
    summary:{points:['Describe your contribution accurately.','State a denominator and time period.','Compare approval, service delivery and measured results.','Give an immediate action and a follow-up.']},
    exam:{focus:['Prepare a district example and an honest project limitation.']},
    sources:[{label:'Original hypothetical practice. Use your BPSC call letter for actual interview instructions.'}]
  });
})();
