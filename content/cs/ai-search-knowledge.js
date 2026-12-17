/* FULL CHAPTER — Artificial Intelligence: search, games, knowledge, reasoning under uncertainty, planning and expert systems.
   STET Paper II CS unit "Artificial Intelligence" (as reported): problem solving and search; knowledge representation;
   inference; Bayesian networks; planning; machine learning; expert systems.
   Written for Bihar Exam Academy 2027 (original explanations; standard textbook examples re-worked step by step).
   Every example or question with an `engine` spec is recomputed by tests/tests.html ("AI chapter") with app/js/engines.js.
   Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '"' + (o.italic ? ' font-style="italic"' : '') + '>' + s + '</text>'; }
function arrowDefs(id, col) { return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + col + '"/></marker></defs>'; }
function edge(a, b, r, lab, id, col, dash, lx, ly) {
  var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
  var x1 = a[0] + ux * r, y1 = a[1] + uy * r, x2 = b[0] - ux * (r + 2), y2 = b[1] - uy * (r + 2);
  var o = '<path d="M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' L' + x2.toFixed(1) + ',' + y2.toFixed(1) + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="1.8"' + (dash ? ' stroke-dasharray="5 4"' : '') + ' marker-end="url(#' + id + ')"/>';
  if (lab != null) { var mx = (a[0] + b[0]) / 2 + (lx || 0), my = (a[1] + b[1]) / 2 + (ly || 0); o += '<rect x="' + (mx - 11) + '" y="' + (my - 10) + '" width="22" height="17" rx="4" fill="var(--surface)"/>' + t(mx, my + 3, lab, { anchor: 'middle', size: 12, bold: true, fill: 'var(--accent)' }); }
  return o;
}

/* 1. The weighted search graph used for UCS, greedy and A* */
var graphSvg = (function () {
  var P = { S: [60, 160], A: [200, 80], B: [340, 40], C: [340, 160], D: [480, 90], G: [590, 220] }, H = { S: 4, A: 2, B: 6, C: 2, D: 3, G: 0 };
  var o = '<svg viewBox="0 0 660 290" role="img" aria-label="Directed weighted graph used in the examples. Edges with costs: S to A 1, S to G 12, A to B 3, A to C 1, B to D 3, C to D 1, C to G 2, D to G 3. Heuristic estimates h: S 4, A 2, B 6, C 2, D 3, G 0. The cheapest path is S, A, C, G with cost 4." style="' + S + '">' + arrowDefs('aiA', 'var(--ink2)');
  [['S', 'A', 1, 0, -4], ['S', 'G', 12, -120, -14], ['A', 'B', 3, -6, -2], ['A', 'C', 1, -8, 0], ['B', 'D', 3, 8, -4], ['C', 'D', 1, 0, 6], ['C', 'G', 2, 4, -6], ['D', 'G', 3, 10, 0]].forEach(function (e) { o += edge(P[e[0]], P[e[1]], 22, e[2], 'aiA', 'var(--ink2)', false, e[3], e[4]); });
  Object.keys(P).forEach(function (k) { var p = P[k], goal = k === 'G', st = k === 'S';
    o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="22" fill="' + (goal ? 'var(--accent-soft)' : st ? 'var(--brand-soft)' : 'var(--surface2)') + '" stroke="' + (goal ? 'var(--accent)' : st ? 'var(--brand)' : 'var(--line)') + '" stroke-width="2"/>' + t(p[0], p[1] + 5, k, { anchor: 'middle', bold: true, size: 15 }) + (k === 'C' ? t(p[0] - 50, p[1] + 4, 'h = ' + H[k], { anchor: 'middle', size: 11, fill: 'var(--ink2)' }) : t(p[0], p[1] + 40, 'h = ' + H[k], { anchor: 'middle', size: 11, fill: 'var(--ink2)' })); });
  o += t(330, 282, 'Start S, goal G. Edge numbers are costs; h is the estimated cost still to go.', { anchor: 'middle', size: 11, fill: 'var(--muted)' });
  return o + '</svg>';
})();

/* 2. Minimax and alpha-beta on the classic three-move tree */
var gameSvg = (function () {
  var o = '<svg viewBox="0 0 660 300" role="img" aria-label="Game tree. Root MAX node with value 3. Three MIN children: the first has leaves 3, 12, 8 and value 3; the second has leaf 2 and then two leaves 4 and 6 that are pruned (dashed), value at most 2; the third has leaves 14, 5, 2 and value 2. MAX chooses the first move, value 3. Alpha-beta looks at 7 of the 9 leaves." style="' + S + '">';
  var root = [330, 40], mins = [[120, 130], [330, 130], [540, 130]], L = [[3, 12, 8], [2, 4, 6], [14, 5, 2]], mv = [3, '≤2', 2];
  function tri(x, y, up, fill, stroke) { return up ? '<path d="M' + x + ',' + (y - 20) + ' L' + (x + 22) + ',' + (y + 16) + ' L' + (x - 22) + ',' + (y + 16) + ' Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' : '<path d="M' + x + ',' + (y + 20) + ' L' + (x + 22) + ',' + (y - 16) + ' L' + (x - 22) + ',' + (y - 16) + ' Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }
  mins.forEach(function (m, i) { o += '<path d="M' + root[0] + ',' + (root[1] + 16) + ' L' + m[0] + ',' + (m[1] - 16) + '" stroke="' + (i === 0 ? 'var(--accent)' : 'var(--ink2)') + '" stroke-width="' + (i === 0 ? 3 : 1.6) + '"/>'; });
  o += tri(root[0], root[1], true, 'var(--brand-soft)', 'var(--brand)') + t(root[0], root[1] + 9, '3', { anchor: 'middle', bold: true, size: 15 }) + t(root[0] + 34, root[1] + 5, 'MAX', { size: 12, bold: true, fill: 'var(--brand)' });
  mins.forEach(function (m, i) {
    o += tri(m[0], m[1], false, 'var(--accent-soft)', 'var(--accent)') + t(m[0], m[1] - 2, mv[i], { anchor: 'middle', bold: true, size: 14 });
    L[i].forEach(function (v, j) { var x = m[0] - 60 + j * 60, y = 230, pr = i === 1 && j > 0;
      o += '<path d="M' + m[0] + ',' + (m[1] + 20) + ' L' + x + ',' + (y - 16) + '" stroke="var(--ink2)" stroke-width="1.4"' + (pr ? ' stroke-dasharray="4 4" opacity="0.6"' : '') + '/>';
      o += '<rect x="' + (x - 17) + '" y="' + (y - 16) + '" width="34" height="30" rx="5" fill="' + (pr ? 'none' : 'var(--surface2)') + '" stroke="var(--line)"' + (pr ? ' stroke-dasharray="4 3"' : '') + '/>' + t(x, y + 5, v, { anchor: 'middle', bold: !pr, size: 14, fill: pr ? 'var(--muted)' : 'var(--ink)' }); });
  });
  o += t(46, 134, 'MIN', { size: 12, bold: true, fill: 'var(--accent)' });
  o += t(390, 272, 'pruned', { anchor: 'middle', size: 11, fill: 'var(--muted)', italic: true });
  o += t(330, 292, 'After seeing 2 in the middle branch, MIN there will give at most 2, less than 3, so 4 and 6 need not be looked at.', { anchor: 'middle', size: 11, fill: 'var(--muted)' });
  return o + '</svg>';
})();

/* 3. Semantic network with inheritance and an exception */
var semSvg = (function () {
  var o = '<svg viewBox="0 0 660 300" role="img" aria-label="Semantic network. Canary is-a Bird; Penguin is-a Bird; Bird is-a Animal. Animal has-skin true and can breathe. Bird has-part wings and can fly. Canary colour yellow and can sing. Penguin can fly: no, an exception that overrides the value inherited from Bird. Tweety is an instance of Canary." style="' + S + '">' + arrowDefs('aiS', 'var(--ink2)');
  function nd(x, y, w, label, fill) { return '<rect x="' + (x - w / 2) + '" y="' + (y - 17) + '" width="' + w + '" height="34" rx="17" fill="' + fill + '" stroke="var(--line)"/>' + t(x, y + 5, label, { anchor: 'middle', bold: true }); }
  function at(x, y, label) { return '<rect x="' + (x - 52) + '" y="' + (y - 13) + '" width="104" height="26" rx="5" fill="var(--surface)" stroke="var(--line)" stroke-dasharray="3 3"/>' + t(x, y + 4, label, { anchor: 'middle', size: 12 }); }
  function ln(x1, y1, x2, y2, lab, lx, ly, col) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="1.6" marker-end="url(#aiS)"/>' + t((x1 + x2) / 2 + (lx || 0), (y1 + y2) / 2 + (ly || 0), lab, { anchor: 'middle', size: 11, italic: true, fill: col || 'var(--ink2)' }); }
  o += ln(170, 240, 300, 120, 'is-a', -26, 6) + ln(490, 240, 360, 120, 'is-a', 28, 6) + ln(330, 88, 330, 48, 'is-a', 22, 4);
  o += ln(60, 240, 120, 240, 'instance', 0, -8);
  o += nd(330, 30, 110, 'Animal', 'var(--surface2)') + nd(330, 104, 100, 'Bird', 'var(--brand-soft)') + nd(170, 256, 110, 'Canary', 'var(--surface2)') + nd(490, 256, 110, 'Penguin', 'var(--surface2)') + nd(30, 256, 56, 'Tweety', 'var(--accent-soft)');
  o += ln(385, 30, 470, 30, 'breathes', 0, -8) + at(525, 30, 'yes');
  o += ln(380, 104, 470, 104, 'has-part', 0, -8) + at(525, 104, 'wings');
  o += ln(280, 104, 190, 104, 'can-fly', 0, -8) + at(135, 104, 'yes');
  o += t(170, 292, 'colour: yellow; can-sing: yes', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += '<path d="M545,256 L600,256" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#aiS)"/>' + t(575, 246, 'can-fly', { anchor: 'middle', size: 11, italic: true, fill: 'var(--ink2)' }) + t(624, 260, 'no', { anchor: 'middle', bold: true, size: 13, fill: 'var(--accent)' }) + t(560, 292, 'exception overrides Bird', { anchor: 'middle', size: 11, fill: 'var(--accent)' });
  return o + '</svg>';
})();

/* 4. Bayesian network: burglary alarm */
var bnSvg = (function () {
  var o = '<svg viewBox="0 0 660 300" role="img" aria-label="Bayesian network. Burglary and Earthquake both point to Alarm. Alarm points to JohnCalls and MaryCalls. Tables: P(Burglary) = 0.001; P(Earthquake) = 0.002; P(Alarm given B and E) = 0.95, given B and not E 0.94, given not B and E 0.29, given neither 0.001; P(JohnCalls given Alarm) 0.90, given no alarm 0.05; P(MaryCalls given Alarm) 0.70, given no alarm 0.01." style="' + S + '">' + arrowDefs('aiB', 'var(--ink2)');
  var N = { B: [150, 45, 'Burglary'], E: [510, 45, 'Earthquake'], A: [330, 140, 'Alarm'], J: [170, 235, 'JohnCalls'], M: [490, 235, 'MaryCalls'] };
  [['B', 'A'], ['E', 'A'], ['A', 'J'], ['A', 'M']].forEach(function (e) { var a = N[e[0]], b = N[e[1]]; o += '<path d="M' + a[0] + ',' + (a[1] + 18) + ' L' + b[0] + ',' + (b[1] - 20) + '" stroke="var(--ink2)" stroke-width="1.8" marker-end="url(#aiB)"/>'; });
  Object.keys(N).forEach(function (k) { var n = N[k]; o += '<ellipse cx="' + n[0] + '" cy="' + n[1] + '" rx="62" ry="19" fill="' + (k === 'A' ? 'var(--accent-soft)' : 'var(--brand-soft)') + '" stroke="var(--line)" stroke-width="1.5"/>' + t(n[0], n[1] + 5, n[2], { anchor: 'middle', bold: true }); });
  function tb(x, y, lines) { var w = 150, h = 16 * lines.length + 10, s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="var(--surface)" stroke="var(--line)"/>'; lines.forEach(function (l, i) { s += t(x + 8, y + 19 + i * 16, l, { size: 11, fill: 'var(--ink2)' }); }); return s; }
  o += tb(10, 75, ['P(B) = 0.001']) + tb(500, 75, ['P(E) = 0.002']);
  o += tb(10, 122, ['P(A | B, E) = 0.95', 'P(A | B, ¬E) = 0.94', 'P(A | ¬B, E) = 0.29', 'P(A | ¬B, ¬E) = 0.001']);
  o += tb(10, 262, ['P(J | A) = 0.90, P(J | ¬A) = 0.05']).replace('width="150"', 'width="230"') + tb(420, 262, ['P(M | A) = 0.70, P(M | ¬A) = 0.01']).replace('width="150"', 'width="230"');
  return o + '</svg>';
})();

/* 5. Expert system architecture */
var esSvg = (function () {
  var o = '<svg viewBox="0 0 660 270" role="img" aria-label="Expert system architecture. The user talks to the user interface. The user interface connects to the inference engine, which uses the knowledge base of rules and facts, and the working memory of facts about the current case. An explanation facility tells the user why a question is asked and how a conclusion was reached. A knowledge engineer, working with a human expert, fills the knowledge base through the knowledge acquisition module." style="' + S + '">' + arrowDefs('aiE', 'var(--ink2)');
  function bx(x, y, w, h, title, sub, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + fill + '" stroke="var(--line)"/>' + t(x + w / 2, y + (sub ? 24 : h / 2 + 5), title, { anchor: 'middle', bold: true }) + (sub ? t(x + w / 2, y + 42, sub, { anchor: 'middle', size: 11, fill: 'var(--ink2)' }) : ''); }
  function ar(x1, y1, x2, y2, two) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="var(--ink2)" stroke-width="1.8" marker-end="url(#aiE)"' + (two ? ' marker-start="url(#aiE)"' : '') + '/>'; }
  o += bx(10, 100, 90, 56, 'User', '', 'var(--surface2)') + bx(140, 100, 120, 56, 'User interface', 'questions, answers', 'var(--surface2)');
  o += bx(300, 100, 140, 56, 'Inference engine', 'forward / backward', 'var(--accent-soft)');
  o += bx(490, 20, 160, 60, 'Knowledge base', 'rules and facts', 'var(--brand-soft)') + bx(490, 176, 160, 60, 'Working memory', 'facts of this case', 'var(--surface2)');
  o += bx(300, 200, 140, 52, 'Explanation', 'why? how?', 'var(--surface2)') + bx(285, 14, 170, 52, 'Knowledge acquisition', '', 'var(--surface2)');
  o += ar(100, 128, 138, 128, true) + ar(260, 128, 298, 128, true) + ar(440, 116, 488, 64, true) + ar(440, 140, 488, 192, true) + ar(370, 158, 370, 198) + ar(300, 226, 200, 158) + ar(455, 40, 488, 46);
  o += t(150, 30, 'Expert + knowledge engineer', { anchor: 'middle', size: 12, bold: true, fill: 'var(--ink2)' }) + ar(240, 38, 283, 40);
  return o + '</svg>';
})();

var GR = 'S A 1\nS G 12\nA B 3\nA C 1\nB D 3\nC D 1\nC G 2\nD G 3', HV = 'S 4, A 2, B 6, C 2, D 3, G 0', TREE = 'A B\nA C\nB D\nB E\nC F\nC G\nE H\nF I';
var NET = { B: { parents: [], p: 0.001 }, E: { parents: [], p: 0.002 }, A: { parents: ['B', 'E'], p: { TT: 0.95, TF: 0.94, FT: 0.29, FF: 0.001 } }, J: { parents: ['A'], p: { T: 0.9, F: 0.05 } }, M: { parents: ['A'], p: { T: 0.7, F: 0.01 } } };
var KB = 'P -> Q\nL & M -> P\nB & L -> M\nA & P -> L\nA & B -> L';

BEA.reg.lesson({
  id: 'cs-ai-search', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 360,
  title: 'Artificial Intelligence: Search, Game Playing, Knowledge, Reasoning, Planning and Expert Systems',
  sources: [
    { label: 'Standard texts this chapter is aligned with (concepts, not copied text): Stuart Russell & Peter Norvig, Artificial Intelligence: A Modern Approach (agents, search, A*, minimax and alpha-beta, logic, Bayesian networks, planning); Elaine Rich, Kevin Knight & S. B. Nair, Artificial Intelligence (knowledge representation, semantic nets, frames, expert systems); Tom Mitchell, Machine Learning (decision trees and information gain).' },
    { label: 'Worked examples use the well-known textbook instances: the three-move minimax tree with leaves 3, 12, 8 / 2, 4, 6 / 14, 5, 2; the 8-puzzle state 7 2 4 / 5 _ 6 / 8 3 1; the burglary–earthquake alarm network; the propositional Horn knowledge base P ⇒ Q, L ∧ M ⇒ P, B ∧ L ⇒ M, A ∧ P ⇒ L, A ∧ B ⇒ L; the 14-day “play tennis” split on Outlook. All numbers are recomputed by the engine.' },
    { label: 'Syllabus: STET Computer Science (Paper II) unit “Artificial Intelligence” as reported (docs/OFFICIAL_SYLLABUS_REGISTER.md).' },
    { label: 'Calculation engine: app/js/engines.js (E.search, E.treeNodes, E.minimax, E.puzzleH, E.queensH, E.bayes, E.bnJoint, E.bnQuery, E.forwardChain, E.entropy, E.infoGain, E.cfCombine). Every engine-tagged example is recomputed by tests/tests.html → “AI chapter”.' }
  ],
  verifiedNote: 'Original explanations written for this platform. Search orders depend on conventions (which child is taken first, when the goal is tested); the chapter states the conventions it uses, and the lab follows the same ones. Historical facts (Dartmouth 1956, A* 1968, STRIPS 1971, MYCIN, DENDRAL, XCON) are standard textbook facts. No verified previous-year question text on these topics is available in this project’s sources, so none is shown as a PYQ; all practice questions are labelled AI-generated.',
  intro: {
    about: 'The Emerging Technologies notes explain what AI and machine learning are. This chapter teaches the classical AI that the STET syllabus lists: how an agent solves a problem by **searching** a state space (BFS, DFS, uniform-cost, greedy, A*, hill climbing), how a program plays a **game** (minimax and alpha-beta pruning), how **knowledge** is represented (semantic networks, frames, rules, first-order logic) and **inferred** (forward and backward chaining, unification, resolution), how to reason with **uncertainty** (Bayes’ rule and Bayesian networks), how a **planner** finds a sequence of actions (STRIPS), how a decision tree **learns** (entropy and information gain), and how **expert systems** are built. Each method has a worked example with every step shown.',
    why: 'Exam questions on this unit are often small problems: give the BFS or DFS visiting order, the path A* finds, the minimax value of a tree, how many leaves alpha-beta prunes, a heuristic value for an 8-puzzle state, a posterior probability with Bayes’ rule, or which chaining an expert system used. Theory questions ask for properties (complete? optimal? time and space), definitions (admissible heuristic, frame, slot, unification) and history (MYCIN, DENDRAL, Turing test). Solving these needs a fixed method, which this chapter gives.',
    outcomes: [
      'Describe an intelligent agent with PEAS and classify environments',
      'Formulate a problem as a state space (states, actions, goal test, path cost) and count search-tree nodes',
      'Trace BFS, DFS, iterative deepening and uniform-cost search and compare their properties',
      'Trace greedy best-first and A* search; test a heuristic for admissibility and consistency; compute 8-puzzle heuristics',
      'Explain hill climbing, its problems and fixes, and simulated annealing',
      'Find the minimax value of a game tree and the leaves pruned by alpha-beta',
      'Represent knowledge with semantic networks, frames and production rules',
      'Translate English into first-order logic; apply unification, forward and backward chaining, and resolution',
      'Apply Bayes’ rule and compute joint and posterior probabilities in a Bayesian network',
      'Write STRIPS actions and find a simple plan in the blocks world',
      'Compute entropy and information gain for a decision-tree split',
      'Describe the architecture of an expert system and combine certainty factors'
    ],
    prereq: ['Graphs, trees, queues and stacks (Data Structures chapters)', 'Propositional logic and basic probability (Discrete Mathematics chapters)', 'What AI and machine learning are (chapter EMG.1)']
  },
  topics: [
  /* ------------------------------------------------------------ 1 */
  { id: 'a1', title: '1. Intelligent agents and environments', level: 1, blocks: [
    { t: 'p', text: '**Artificial intelligence** is the study of building systems that act rationally: they choose actions expected to achieve their goals, given what they perceive and know. John McCarthy named the field at the **Dartmouth** workshop in **1956**. Alan Turing’s **Turing test** (1950) asks whether a person chatting by text can tell the machine from a human. In this chapter we follow the **agent** view: an **agent** perceives its environment through **sensors** and acts on it through **actuators**. Its behaviour is described by an **agent function** that maps the history of percepts to an action.' },
    { t: 'p', text: 'A task is described with **PEAS**: **P**erformance measure, **E**nvironment, **A**ctuators, **S**ensors. For a self-driving taxi: performance = safe, fast, legal, comfortable trip; environment = roads, traffic, pedestrians, weather; actuators = steering, accelerator, brake, horn, display; sensors = cameras, GPS, speedometer, sonar/lidar.' },
    { t: 'table', title: 'Kinds of environment', head: ['Property', 'Meaning', 'Example'], rows: [
      ['Fully vs partially observable', 'can the sensors see the complete state?', 'chess (fully) vs poker (partially)'],
      ['Deterministic vs stochastic', 'is the next state fixed by the current state and action?', '8-puzzle (deterministic) vs dice games (stochastic)'],
      ['Episodic vs sequential', 'does each decision stand alone, or affect later ones?', 'sorting parts on a belt (episodic) vs chess (sequential)'],
      ['Static vs dynamic', 'does the world change while the agent thinks?', 'crossword (static) vs taxi driving (dynamic)'],
      ['Discrete vs continuous', 'finite distinct states and actions?', 'chess (discrete) vs steering angle (continuous)'],
      ['Single vs multi-agent', 'are there other agents?', 'puzzle (single) vs chess (competitive multi-agent)']] },
    { t: 'table', title: 'Agent types (simplest to most capable)', head: ['Type', 'Decides by', 'Example'], rows: [
      ['Simple reflex', 'condition–action rules on the current percept only', 'thermostat: if temperature < 20 then heater on'],
      ['Model-based reflex', 'rules plus an internal model of the parts of the world it cannot see', 'car that remembers a vehicle in its blind spot'],
      ['Goal-based', 'searching or planning for actions that reach a goal', 'route finder'],
      ['Utility-based', 'choosing the action with the highest expected utility (how good)', 'taxi trading off speed, safety and cost'],
      ['Learning agent', 'any of the above plus a learning element that improves it from feedback', 'spam filter that improves with each report']] },
    { t: 'hinglish', text: 'Agent = jo dekhta hai (sensors) aur karta hai (actuators). PEAS se kaam ka description: Performance, Environment, Actuators, Sensors. Simple reflex sirf abhi ka percept dekhta hai; goal-based aage ka plan banata hai; utility-based “kitna achha” bhi tolta hai.' },
    { t: 'check', id: 'a1c', q: { type: 'mcq', q: 'A crossword-solving program works in an environment that is:', options: ['dynamic and stochastic', 'static and deterministic', 'partially observable and multi-agent', 'continuous'], answer: 1, explain: 'The grid does not change while it thinks, and actions have fixed results.' } }
  ] },
  /* ------------------------------------------------------------ 2 */
  { id: 'a2', title: '2. Problem solving as search: state spaces', level: 2, blocks: [
    { t: 'p', text: 'A goal-based agent solves a problem by **searching** for a sequence of actions. First the problem is **formulated** with five parts: the **initial state**; the **actions** possible in each state; the **transition model** (the state that results from an action); the **goal test**; and the **path cost** (sum of step costs). The set of all states reachable from the initial state is the **state space**; a solution is a path from the initial state to a goal state, and an **optimal** solution has the lowest path cost.' },
    { t: 'table', title: 'Classic formulations', head: ['Problem', 'State', 'Actions', 'Goal'], rows: [
      ['8-puzzle', 'position of 8 tiles and the blank on a 3 × 3 board (9!/2 = 181 440 reachable states)', 'move the blank left, right, up, down', 'tiles in the goal order'],
      ['Water jug (4 L and 3 L jugs)', '(x, y) litres in the jugs', 'fill a jug, empty a jug, pour one into the other', 'exactly 2 L in the 4 L jug'],
      ['Missionaries and cannibals', '(missionaries, cannibals, boat) on the left bank', 'carry 1 or 2 people across', 'all on the right bank, never more cannibals than missionaries on a bank with missionaries'],
      ['Route finding', 'current city', 'drive along a road', 'reach the destination city'],
      ['8-queens', 'queens placed so far', 'add a queen to the next column', '8 queens, none attacking']] },
    { t: 'p', text: 'A search algorithm builds a **search tree**: the root is the initial state; **expanding** a node generates its children (successors). The set of generated but not yet expanded nodes is the **frontier** (also called the fringe or open list). A **graph search** also remembers the expanded states (the **explored** or closed list) so it never expands the same state twice. Algorithms are judged by four criteria: **completeness** (finds a solution when one exists), **optimality** (finds the cheapest solution), **time complexity** and **space complexity**, measured with **b** = branching factor (maximum children of a node), **d** = depth of the shallowest goal, and **m** = maximum depth of the space.' },
    { t: 'formula', html: 'nodes in a full tree to depth d = 1 + b + b<sup>2</sup> + … + b<sup>d</sup> = O(b<sup>d</sup>)', name: 'Size of a search tree', vars: [['b', 'branching factor'], ['d', 'depth']] },
    { t: 'example', n: '2.1', level: 2, title: 'Why blind search explodes',
      engine: { fn: 'treeNodes', args: [10, 5], expect: { total: 111111, lastLevel: 100000 } },
      problem: 'A problem has branching factor 10 and the goal lies at depth 5. How many nodes are in the full search tree down to depth 5? How many are at depth 5 alone?',
      steps: ['Level sizes: 1, 10, 100, 1000, 10 000, 100 000.', 'Total = 1 + 10 + 100 + 1000 + 10 000 + 100 000 = **111 111**.', 'The last level alone has **100 000** nodes, about 90 % of the tree.'],
      answer: '111 111 nodes in all; 100 000 at depth 5.', verify: 'For large b the last level dominates, so the work is O(b^d) ✓. At 10 000 nodes a second, depth 10 would need about 1.1 × 10¹⁰ nodes ≈ 13 days.' },
    { t: 'example', n: '2.2', level: 1, title: 'A binary tree of depth 10',
      engine: { fn: 'treeNodes', args: [2, 10], expect: { total: 2047 } },
      problem: 'How many nodes does a complete binary search tree of depth 10 have?',
      steps: ['b = 2, d = 10: total = 2⁰ + 2¹ + … + 2¹⁰.', 'This geometric sum equals 2¹¹ − 1 = **2047**.'],
      answer: '2047 nodes.', verify: '(b^(d+1) − 1)/(b − 1) = (2048 − 1)/1 = 2047 ✓.' },
    { t: 'check', id: 'a2c', q: { type: 'mcq', q: 'In search, the set of generated nodes waiting to be expanded is the:', options: ['explored set', 'frontier', 'goal set', 'heuristic'], answer: 1, explain: 'Also called the fringe or open list.' } }
  ] },
  /* ------------------------------------------------------------ 3 */
  { id: 'a3', title: '3. Uninformed (blind) search: BFS, DFS, IDDFS, UCS', level: 2, blocks: [
    { t: 'p', text: '**Uninformed** strategies know nothing about how close a state is to the goal; they differ only in the **order** in which they expand nodes. In this chapter: children are generated in **alphabetical order**, the goal test is made when a node is **taken out** of the frontier (expanded), and a graph search never expands a state twice. Books differ slightly on these conventions, so read the question carefully.' },
    { t: 'list', items: ['**Breadth-first search (BFS)**: frontier is a **FIFO queue**; expands all nodes at depth 1, then depth 2, and so on. Complete (if b is finite) and optimal when all steps cost the same; time and space O(b^d) — memory is its weak point.', '**Depth-first search (DFS)**: frontier is a **LIFO stack** (or recursion); goes as deep as possible along one branch, then backtracks. Space only O(bm), but not optimal, and not complete in infinite spaces or with loops (unless it checks repeated states).', '**Depth-limited search (DLS)**: DFS with a depth limit ℓ; cannot loop forever, but misses goals deeper than ℓ.', '**Iterative deepening DFS (IDDFS)**: runs DLS with ℓ = 0, 1, 2, … until the goal is found. It combines BFS’s completeness and optimality (for equal step costs) with DFS’s small memory O(bd). The repeated upper levels cost little because most nodes are at the bottom level.', '**Uniform-cost search (UCS)**: frontier is a **priority queue ordered by path cost g(n)**; expands the cheapest node first. Optimal for any non-negative step costs (it is Dijkstra’s algorithm with a goal test).', '**Bidirectional search**: searches forward from the start and backward from the goal until the two meet; about O(b^(d/2)) each way.'] },
    { t: 'table', title: 'Comparison (b branching factor, d depth of shallowest goal, m maximum depth, ℓ depth limit)', head: ['Algorithm', 'Complete?', 'Optimal?', 'Time', 'Space'], rows: [
      ['BFS', 'yes', 'yes, for equal step costs', 'O(b^d)', 'O(b^d)'], ['UCS', 'yes (step costs > 0)', 'yes', 'O(b^(1+C*/ε))', 'O(b^(1+C*/ε))'], ['DFS', 'no (infinite or looping spaces)', 'no', 'O(b^m)', 'O(bm)'],
      ['Depth-limited', 'no (if goal deeper than ℓ)', 'no', 'O(b^ℓ)', 'O(bℓ)'], ['IDDFS', 'yes', 'yes, for equal step costs', 'O(b^d)', 'O(bd)'], ['Bidirectional', 'yes', 'yes, for equal step costs', 'O(b^(d/2))', 'O(b^(d/2))']] },
    { t: 'callout', kind: 'analogy', text: 'BFS is like ripples spreading from a stone dropped in a pond: every point 1 m away is reached before any point 2 m away. DFS is like exploring a maze by following one corridor to its end before coming back to try the next turning. UCS is like a delivery rider who always extends the cheapest route found so far. A heuristic is like a milestone saying “Gaya 40 km”: not the exact road distance, but a useful guide.' },
    { t: 'p', text: 'For the examples below, take this directed graph: A → B, A → C, B → D, B → E, C → F, C → G, E → H, F → I. Start A, goal G.' },
    { t: 'example', n: '3.1', level: 2, title: 'BFS visiting order',
      engine: { fn: 'search', args: [TREE, 'A', 'G', 'BFS'], expect: { order: ['A', 'B', 'C', 'D', 'E', 'F', 'G'], path: ['A', 'C', 'G'] } },
      problem: 'Trace BFS from A to G on the graph above. Give the order of expansion and the path found.',
      recognise: 'BFS = queue: first in, first out; level by level.',
      steps: ['Queue [A]. Expand A → add B, C. Queue [B, C].', 'Expand B → add D, E. Queue [C, D, E].', 'Expand C → add F, G. Queue [D, E, F, G].', 'Expand D (no children), then E → add H. Queue [F, G, H].', 'Expand F → add I. Queue [G, H, I].', 'Take G: goal test succeeds.'],
      answer: 'Order A, B, C, D, E, F, G; path A → C → G.', verify: 'Every node at depth 1 and 2 before G (also at depth 2) is expanded first, as BFS should ✓.' },
    { t: 'example', n: '3.2', level: 2, title: 'DFS visiting order',
      engine: { fn: 'search', args: [TREE, 'A', 'G', 'DFS'], expect: { order: ['A', 'B', 'D', 'E', 'H', 'C', 'F', 'I', 'G'], path: ['A', 'C', 'G'] } },
      problem: 'Trace DFS from A to G on the same graph (left child first).',
      recognise: 'DFS = stack: last in, first out; deepest first, then backtrack.',
      steps: ['Expand A; push C, then B so B is on top. Stack (top first) [B, C].', 'Expand B → push E, D → [D, E, C]. Expand D (leaf).', 'Expand E → push H → [H, C]. Expand H (leaf).', 'Back to C: expand C → push G, F → [F, G].', 'Expand F → push I → [I, G]. Expand I (leaf).', 'Take G: goal.'],
      answer: 'Order A, B, D, E, H, C, F, I, G; path A → C → G.', verify: 'DFS explored the whole left subtree before C, so it expanded 9 nodes against BFS’s 7 here ✓.' },
    { t: 'example', n: '3.3', level: 3, title: 'Uniform-cost search on a weighted graph',
      engine: { fn: 'search', args: [GR, 'S', 'G', 'UCS'], expect: { order: ['S', 'A', 'C', 'D', 'B', 'G'], path: ['S', 'A', 'C', 'G'], cost: 4 } },
      problem: 'Use the weighted graph in the diagram of Section 4 (S → A 1, S → G 12, A → B 3, A → C 1, B → D 3, C → D 1, C → G 2, D → G 3). Run UCS from S to G.',
      steps: ['Frontier {S:0}. Expand S → A:1, G:12.', 'Expand A (1) → B:4, C:2.', 'Expand C (2) → D:3, G: min(12, 4) = 4.', 'Expand D (3) → G via D would be 6, worse than 4: ignore.', 'Expand B (4; ties broken by name, B before G) → D via B 7, worse.', 'Expand G (4): goal.'],
      answer: 'Order S, A, C, D, B, G; path S → A → C → G with cost 4.', verify: 'BFS would return S → G (one step) with cost 12; UCS is the one that finds the cheapest path ✓.' },
    { t: 'callout', kind: 'trap', text: 'BFS is optimal only when every step costs the same. With different costs, use UCS (or A*). And DFS uses little memory but is neither complete in infinite spaces nor optimal.' },
    { t: 'check', id: 'a3c', q: { type: 'mcq', q: 'Which uninformed search combines the small memory of DFS with the completeness of BFS?', options: ['Uniform-cost', 'Iterative deepening DFS', 'Greedy best-first', 'Depth-limited'], answer: 1, explain: 'IDDFS uses O(bd) memory and is complete and optimal for equal step costs.' } }
  ] },
  /* ------------------------------------------------------------ 4 */
  { id: 'a4', title: '4. Informed (heuristic) search: greedy best-first and A*', level: 3, blocks: [
    { t: 'p', text: 'An **informed** search uses a **heuristic function h(n)**: an estimate of the cheapest cost from node n to a goal, from problem knowledge (for a road map, the straight-line distance to the destination). **g(n)** is the actual cost from the start to n. **Greedy best-first search** expands the node with the lowest **h(n)** — fast, but neither optimal nor complete in general. **A\\*** (Hart, Nilsson and Raphael, 1968) expands the node with the lowest **f(n) = g(n) + h(n)**, the estimated cost of the cheapest solution through n.' },
    { t: 'svg', title: 'The weighted graph used in Examples 3.3, 4.1 and 4.2', svg: graphSvg, caption: 'Costs on the edges; h beside each node.' },
    { t: 'example', n: '4.1', level: 2, title: 'Greedy best-first search',
      engine: { fn: 'search', args: [GR, 'S', 'G', 'GREEDY', HV], expect: { order: ['S', 'G'], path: ['S', 'G'], cost: 12 } },
      problem: 'Run greedy best-first search from S to G using the h values in the diagram.',
      steps: ['Expand S → A (h 2), G (h 0).', 'Lowest h is G (0): expand G, goal.'],
      answer: 'Path S → G with cost 12 — found at once, but 3 times the optimal cost.', verify: 'Greedy looks only at h, never at the cost already paid, so it is not optimal ✓.' },
    { t: 'example', n: '4.2', level: 3, title: 'A* search step by step',
      engine: { fn: 'search', args: [GR, 'S', 'G', 'ASTAR', HV], expect: { order: ['S', 'A', 'C', 'G'], path: ['S', 'A', 'C', 'G'], cost: 4 } },
      problem: 'Run A* from S to G on the same graph and h values. Show f = g + h for each node in the frontier.',
      recognise: 'Always expand the smallest f; stop when the goal is taken out.',
      steps: ['Expand S (f = 0 + 4). Frontier: A (1 + 2 = 3), G (12 + 0 = 12).', 'Expand A (3). Add C (2 + 2 = 4), B (4 + 6 = 10). Frontier: C 4, B 10, G 12.', 'Expand C (4). Add D (3 + 3 = 6); G improves to 4 + 0 = 4. Frontier: G 4, D 6, B 10.', 'Expand G (4): goal.'],
      answer: 'Expansion order S, A, C, G; path S → A → C → G, cost 4 (optimal), after only 4 expansions.', verify: 'UCS needed 6 expansions for the same answer; the heuristic saved work ✓.' },
    { t: 'p', text: 'A heuristic is **admissible** if it never overestimates: h(n) ≤ h*(n), the true cheapest cost to a goal. With an admissible heuristic, A* tree search is **optimal**. A heuristic is **consistent** (monotone) if for every edge n → n′ with cost c, **h(n) ≤ c + h(n′)** (a triangle inequality), and h(goal) = 0. Every consistent heuristic is admissible; with a consistent heuristic, A* graph search is optimal and never needs to re-open an expanded node. h = 0 everywhere is admissible and turns A* into UCS.' },
    { t: 'example', n: '4.3', level: 3, title: 'Is the heuristic admissible? Consistent?',
      problem: 'For the graph in the diagram, check whether h is admissible and whether it is consistent.',
      steps: ['True cheapest costs to G: h*(S) = 4 (S-A-C-G), h*(A) = 3, h*(B) = 6 (B-D-G), h*(C) = 2, h*(D) = 3, h*(G) = 0.', 'Compare: h(S) 4 ≤ 4, h(A) 2 ≤ 3, h(B) 6 ≤ 6, h(C) 2 ≤ 2, h(D) 3 ≤ 3. No overestimate → **admissible**.', 'Consistency on edge S → A (cost 1): need h(S) ≤ 1 + h(A) = 3, but h(S) = 4. **Not consistent.**'],
      answer: 'Admissible but not consistent (it fails on the edge S → A).', verify: 'A* still found the optimal path; with an inconsistent heuristic, graph-search A* may need to re-open nodes, which this chapter’s A* does ✓.' },
    { t: 'p', text: '**8-puzzle heuristics.** h₁ = number of **misplaced tiles** (blank not counted). h₂ = sum of the **Manhattan distances** of the tiles from their goal squares (rows + columns moved). Both are admissible, because every misplaced tile needs at least one move and at least its Manhattan distance in moves. h₂ ≥ h₁ for every state, so h₂ **dominates** h₁ and A* with h₂ expands fewer nodes.' },
    { t: 'example', n: '4.4', level: 2, title: 'h₁ and h₂ for an 8-puzzle state',
      engine: { fn: 'puzzleH', args: ['724506831', '012345678'], expect: { misplaced: 8, manhattan: 18 } },
      problem: 'Start state (rows): 7 2 4 / 5 _ 6 / 8 3 1. Goal: _ 1 2 / 3 4 5 / 6 7 8. Find h₁ and h₂.',
      steps: ['Misplaced: every tile 1–8 is out of place → h₁ = **8**.', 'Manhattan: 1 needs 3, 2 → 1, 3 → 2, 4 → 2, 5 → 2, 6 → 3, 7 → 3, 8 → 2 (count rows plus columns from the tile’s square to its goal square).', 'Sum = 3 + 1 + 2 + 2 + 2 + 3 + 3 + 2 = **18**.'],
      answer: 'h₁ = 8, h₂ = 18.', verify: 'h₂ ≥ h₁, as dominance says ✓. (This state’s true solution length is 26, so both underestimate, as admissible heuristics must.)' },
    { t: 'check', id: 'a4c', q: { type: 'mcq', q: 'A* expands the node with the smallest:', options: ['g(n)', 'h(n)', 'g(n) + h(n)', 'depth'], answer: 2, explain: 'f(n) = g(n) + h(n).' } }
  ] },
  /* ------------------------------------------------------------ 5 */
  { id: 'a5', title: '5. Local search: hill climbing and its relatives', level: 2, blocks: [
    { t: 'p', text: 'In many problems only the **final state** matters, not the path: placing 8 queens, timetabling, chip layout. **Local search** keeps just one (or a few) current states and moves to neighbouring states, using very little memory. Picture a landscape where the height of each point is the value of the objective function: we look for the highest peak (or the lowest valley if we minimise cost).' },
    { t: 'p', text: '**Hill climbing** (steepest ascent) looks at all neighbours and moves to the best one; it stops when no neighbour is better. It is greedy and quick but can get stuck: at a **local maximum** (a peak lower than the highest peak), on a **plateau** (a flat area where all neighbours are equal) or on a **ridge** (a sequence of local maxima that is hard to climb with single moves). Fixes: **sideways moves** (allowed a limited number of times on plateaus), **stochastic** hill climbing (random uphill move), **first-choice** (take the first better neighbour), and **random-restart** hill climbing (restart from random states and keep the best result — complete with probability approaching 1).' },
    { t: 'p', text: '**Simulated annealing** sometimes accepts a **worse** move, with probability **e^(ΔE/T)** where ΔE < 0 is how much worse it is and T is the “temperature”. T starts high (many bad moves accepted, so the search can escape local maxima) and is lowered slowly (towards pure hill climbing). **Local beam search** keeps k states and picks the k best successors of all of them. **Genetic algorithms** keep a population and create new states by **selection**, **crossover** and **mutation**.' },
    { t: 'p', text: 'For **8-queens**, a state puts one queen in each column; the cost h = number of pairs of queens that **attack** each other (same row or same diagonal). A solution has h = 0; at most 8 × 7 / 2 = 28 pairs can attack.' },
    { t: 'example', n: '5.1', level: 2, title: 'Counting attacking pairs',
      engine: { fn: 'queensH', args: ['4 3 2 5 4 3 2 3'], expect: { attacking: 17 } },
      problem: 'Queens in columns 1–8 are in rows 4, 3, 2, 5, 4, 3, 2, 3. How many pairs attack each other?',
      recognise: 'Same row: equal numbers. Same diagonal: |row difference| = column difference.',
      steps: ['Check every pair (i, j) with i < j: 28 pairs in all.', 'Same row: (1,5) row 4; (2,6),(2,8),(6,8) row 3; (3,7) row 2 → 5 pairs.', 'Diagonal: (1,2),(1,3),(2,3),(2,4),(3,5),(4,5),(4,6),(4,7),(5,6),(5,7),(6,7),(7,8) → 12 pairs.', 'Total h = 5 + 12 = **17**.'],
      answer: 'h = 17 attacking pairs.', verify: '17 ≤ 28, and hill climbing would try moving one queen within its column to lower h ✓.' },
    { t: 'example', n: '5.2', level: 2, title: 'Simulated annealing acceptance',
      problem: 'A move makes the value worse by 2 (ΔE = −2). What is the probability of accepting it when T = 10 and when T = 1?',
      steps: ['P = e^(ΔE/T).', 'T = 10: e^(−0.2) ≈ **0.819**.', 'T = 1: e^(−2) ≈ **0.135**.'],
      answer: 'About 82 % at high temperature, about 14 % at low temperature.', verify: 'As T falls, bad moves are accepted less often, so the search settles ✓.' },
    { t: 'check', id: 'a5c', q: { type: 'mcq', q: 'Hill climbing stops at a peak that is not the highest. This is called:', options: ['a plateau', 'a local maximum', 'a ridge', 'the global maximum'], answer: 1, explain: 'A local maximum is better than its neighbours but not the best overall.' } }
  ] },
  /* ------------------------------------------------------------ 6 */
  { id: 'a6', title: '6. Game playing: minimax and alpha-beta pruning', level: 3, blocks: [
    { t: 'p', text: 'In a two-player, **zero-sum**, perfect-information game (chess, tic-tac-toe), one player’s gain is the other’s loss. We call the players **MAX** (us) and **MIN** (the opponent). A **game tree** has MAX and MIN levels alternately; leaves carry a **utility** (or, when the tree is cut off at a depth, an **evaluation function** estimate). **Minimax** assumes both play perfectly: a MAX node takes the **maximum** of its children’s values, a MIN node the **minimum**. Minimax is a depth-first search: time O(b^m), space O(bm).' },
    { t: 'svg', title: 'Minimax and alpha-beta on a two-ply tree', svg: gameSvg, caption: 'MAX moves first; MIN replies; the leaf numbers are utilities for MAX.' },
    { t: 'example', n: '6.1', level: 2, title: 'Minimax value',
      engine: { fn: 'minimax', args: [[[3, 12, 8], [2, 4, 6], [14, 5, 2]], false], expect: { value: 3, childValues: [3, 2, 2], bestMove: 1 } },
      problem: 'Root is MAX with three moves; each leads to a MIN node with leaves (3, 12, 8), (2, 4, 6), (14, 5, 2). Find the minimax value and MAX’s best move.',
      steps: ['MIN 1 = min(3, 12, 8) = 3.', 'MIN 2 = min(2, 4, 6) = 2.', 'MIN 3 = min(14, 5, 2) = 2.', 'MAX = max(3, 2, 2) = **3**, by move 1.'],
      answer: 'Value 3; MAX should take the first move.', verify: 'The third branch has the largest leaf (14), but MIN would never let MAX get it ✓.' },
    { t: 'p', text: '**Alpha-beta pruning** gives the same value as minimax while skipping branches that cannot change the decision. It carries two bounds: **α** = the best value MAX can already guarantee on the path so far (starts at −∞) and **β** = the best value MIN can guarantee (starts at +∞). At a MAX node, α rises; at a MIN node, β falls. As soon as **α ≥ β** at a node, its remaining children are **pruned**. Leaves are visited left to right. With perfect move ordering alpha-beta looks at about O(b^(m/2)) nodes, so it can search roughly twice as deep in the same time; with random ordering about O(b^(3m/4)).' },
    { t: 'example', n: '6.2', level: 3, title: 'Alpha-beta on the same tree',
      engine: { fn: 'minimax', args: [[[3, 12, 8], [2, 4, 6], [14, 5, 2]], true], expect: { value: 3, leavesVisited: 7, leavesPruned: 2 } },
      problem: 'Apply alpha-beta to the tree of Example 6.1. Which leaves are pruned?',
      steps: ['MIN 1 sees 3, 12, 8 → value 3. At the root α = 3.', 'MIN 2 (α = 3, β = ∞) sees 2 → β = 2. Now α 3 ≥ β 2: prune leaves **4 and 6**.', 'MIN 3 (α = 3) sees 14 → β = 14, then 5 → β = 5, then 2 → β = 2 (it had to look at all three, because 14 and 5 were above α).', 'Root value = 3.'],
      answer: 'Value 3; 2 leaves (4 and 6) pruned; 7 of 9 leaves examined.', verify: 'Had the third branch been ordered (2, 5, 14), alpha-beta would also prune 5 and 14 — move ordering matters ✓.' },
    { t: 'example', n: '6.3', level: 3, title: 'Alpha-beta on a three-ply tree',
      engine: { fn: 'minimax', args: [[[[3, 5], [6, 9]], [[1, 2], [0, -1]]], true], expect: { value: 5, leavesVisited: 5, leavesPruned: 3 } },
      problem: 'MAX root; two MIN children; each MIN has two MAX children with two leaves: left MIN → (3, 5), (6, 9); right MIN → (1, 2), (0, −1). Find the value and the pruned leaves.',
      steps: ['Left MIN: first MAX child = max(3, 5) = 5, so β = 5.', 'Second MAX child: sees 6 → its α = 6 ≥ β 5 → prune 9. Left MIN = 5. Root α = 5.', 'Right MIN (α = 5): first MAX child = max(1, 2) = 2 → β = 2 ≤ α 5 → prune the whole second MAX child (0 and −1).', 'Root = 5.'],
      answer: 'Value 5; 3 leaves pruned (9, 0, −1); 5 of 8 leaves examined.', verify: 'Plain minimax: left MIN = min(5, 9) = 5, right MIN = min(2, 0) = 0, root = 5 — same value ✓.' },
    { t: 'callout', kind: 'fact', text: 'Milestones: Deep Blue (IBM) beat world chess champion Garry Kasparov in 1997 using alpha-beta search on special hardware. AlphaGo (DeepMind) beat Lee Sedol at Go in 2016 using Monte Carlo tree search with neural networks.' },
    { t: 'check', id: 'a6c', q: { type: 'mcq', q: 'In alpha-beta pruning, the remaining children of a node are pruned when:', options: ['α ≤ β', 'α ≥ β', 'α = 0', 'β = ∞'], answer: 1, explain: 'Once α ≥ β no further child can affect the decision.' } }
  ] },
  /* ------------------------------------------------------------ 7 */
  { id: 'a7', title: '7. Knowledge representation: semantic networks, frames and rules', level: 2, blocks: [
    { t: 'p', text: 'An intelligent system needs knowledge about its world in a form a program can use. A good **knowledge representation** should be able to express what is needed (**representational adequacy**), allow new knowledge to be derived (**inferential adequacy**), make inference efficient (**inferential efficiency**), and allow knowledge to be added easily (**acquisitional efficiency**). Knowledge may be **declarative** (facts: “Patna is the capital of Bihar”) or **procedural** (how to do something). Four common schemes are semantic networks, frames, production rules and logic.' },
    { t: 'svg', title: 'A semantic network with inheritance', svg: semSvg, caption: 'Tweety inherits “breathes” from Animal and “has wings” from Bird. Penguin’s own can-fly: no overrides the inherited yes.' },
    { t: 'p', text: 'A **semantic network** (Quillian, 1960s) is a graph: **nodes** are objects or concepts; labelled **arcs** are relations. Two arcs are special: **is-a** (subclass of, e.g. Bird is-a Animal) and **instance** (member of, e.g. Tweety instance-of Canary). Properties are **inherited** down is-a and instance links, so “can Tweety breathe?” is answered by following the links up to Animal. A value stored lower down overrides an inherited one (**exceptions**, such as penguins that cannot fly). Semantic networks are easy to read, but plain networks cannot express quantifiers (“every”, “some”) and negation well.' },
    { t: 'p', text: 'A **frame** (Marvin Minsky, 1974) is a record-like structure for a stereotyped object or situation. It has **slots** (attributes) and **fillers** (values). A slot may hold a **default** value (used unless told otherwise), a **range** of allowed values, or a **procedure** attached to it: an **if-needed** demon computes a value when it is asked for; an **if-added** demon runs when a value is put in. Frames are linked by is-a and instance slots, so they inherit like semantic networks. A **script** (Schank) is a frame for a sequence of events, like going to a restaurant: entry, ordering, eating, paying, leaving.' },
    { t: 'code', lang: 'text', code: 'Frame: Hotel-Room\n  is-a:      Room\n  contains:  bed, chair, phone\n  bed-count: default 1\n  price:     if-needed: look up tariff for date\n\nFrame: Room-204\n  instance:  Hotel-Room\n  bed-count: 2          (overrides the default)\n  floor:     2' },
    { t: 'p', text: '**Production rules** have the form **IF condition THEN action/conclusion**, e.g. IF temperature > 38 °C AND rash THEN suspect measles. A **production system** has a **rule base**, a **working memory** of current facts, and a **control strategy** (the interpreter) that repeatedly matches rules against working memory, chooses one when several fire (**conflict resolution**: most specific rule first, most recent facts first, rule order, do not fire the same rule twice) and applies it. Rules are modular and easy to explain, which is why expert systems use them.' },
    { t: 'table', title: 'Comparing schemes', head: ['Scheme', 'Strength', 'Weakness'], rows: [['Semantic network', 'visual; inheritance', 'weak on quantifiers and negation; meaning of links can be vague'], ['Frame', 'groups all facts about an object; defaults; procedures', 'exceptions and multiple inheritance can conflict'], ['Production rules', 'modular; natural for expert know-how; explainable', 'large rule sets are hard to keep consistent; slow matching'], ['First-order logic', 'precise meaning; sound inference', 'hard to express defaults and uncertainty; inference can be slow']] },
    { t: 'check', id: 'a7c', q: { type: 'mcq', q: 'In a frame, a procedure that computes a slot value only when the value is asked for is called:', options: ['an if-added demon', 'an if-needed demon', 'a default', 'a script'], answer: 1, explain: 'If-needed runs on demand; if-added runs when a value is stored.' } }
  ] },
  /* ------------------------------------------------------------ 8 */
  { id: 'a8', title: '8. Logic and inference: FOL, unification, chaining and resolution', level: 3, blocks: [
    { t: 'p', text: '**Propositional logic** uses whole statements (P, Q) joined by ¬, ∧, ∨, ⇒, ⇔. It cannot talk about objects inside statements. **First-order logic (FOL, predicate logic)** adds **constants** (Ram, Patna), **variables** (x, y), **predicates** (Student(x), Loves(x, y)), **functions** (Mother(x)), and the **quantifiers** ∀ (for all) and ∃ (there exists). Two rules of thumb for translation: ∀ goes with ⇒ (“all students are clever”: ∀x Student(x) ⇒ Clever(x)); ∃ goes with ∧ (“some student is clever”: ∃x Student(x) ∧ Clever(x)).' },
    { t: 'example', n: '8.1', level: 2, title: 'English to first-order logic',
      problem: 'Translate: (a) Every teacher in Bihar loves some student. (b) No student failed the exam. (c) Only toppers get a scholarship.',
      steps: ['(a) ∀x (Teacher(x) ∧ In(x, Bihar)) ⇒ ∃y (Student(y) ∧ Loves(x, y)).', '(b) ¬∃x (Student(x) ∧ Failed(x)), which is the same as ∀x Student(x) ⇒ ¬Failed(x).', '(c) “Only toppers get it” means getting it implies being a topper: ∀x GetsScholarship(x) ⇒ Topper(x).'],
      answer: 'As above; note “only A are B” is ∀x B(x) ⇒ A(x).', verify: 'Writing ∀x Student(x) ∧ Clever(x) would wrongly say everything is a clever student — a classic mistake ✓.' },
    { t: 'p', text: 'Inference rules: **modus ponens** (from P and P ⇒ Q, infer Q), **modus tollens** (from ¬Q and P ⇒ Q, infer ¬P), **and-elimination**, **universal instantiation** (from ∀x P(x) infer P(Ram)), **existential instantiation** (from ∃x P(x) infer P(C₁) for a new constant C₁, a Skolem constant). **Unification** finds a substitution that makes two expressions identical. UNIFY(Knows(John, x), Knows(John, Jane)) = {x/Jane}. **Generalised modus ponens** = modus ponens + unification.' },
    { t: 'example', n: '8.2', level: 2, title: 'Unification',
      problem: 'Find the most general unifier (MGU), if any: (a) Knows(John, x) and Knows(y, Mother(y)); (b) Knows(John, x) and Knows(x, Elizabeth).',
      steps: ['(a) First arguments: John and y → y/John. Second: x and Mother(y) = Mother(John) → x/Mother(John).', 'MGU = {y/John, x/Mother(John)}; both become Knows(John, Mother(John)).', '(b) First arguments give x/John; then the second needs John = Elizabeth, two different constants → **fail**. (Renaming the variable in one sentence apart, e.g. x₁, would let it succeed.)'],
      answer: '(a) {y/John, x/Mother(John)}; (b) no unifier as written.', verify: 'The occurs check stops x unifying with a term that contains x, like x and F(x) ✓.' },
    { t: 'p', text: '**Forward chaining** is **data-driven**: start from the known facts, fire every rule whose conditions are all known, add its conclusion, and repeat until the goal appears or nothing new can be added. **Backward chaining** is **goal-driven**: start from the goal; find rules that conclude it; make each of their conditions a sub-goal; continue until every sub-goal is a known fact (Prolog works this way). Forward chaining suits monitoring and planning from data (what follows from these readings?); backward chaining suits diagnosis and question answering (is this hypothesis true?). Both are complete for **Horn clauses** (at most one positive literal, i.e. rules with a single conclusion).' },
    { t: 'example', n: '8.3', level: 3, title: 'Forward chaining with Horn rules',
      engine: { fn: 'forwardChain', args: [KB, 'A, B', 'Q'], expect: { inferred: ['L', 'M', 'P', 'Q'], proved: true } },
      problem: 'Rules: (1) P ⇒ Q, (2) L ∧ M ⇒ P, (3) B ∧ L ⇒ M, (4) A ∧ P ⇒ L, (5) A ∧ B ⇒ L. Facts: A, B. Prove Q by forward chaining.',
      steps: ['Known {A, B}. Rule 5 fires (A, B known) → add **L**.', 'Rule 3 fires (B, L) → add **M**.', 'Rule 2 fires (L, M) → add **P**.', 'Rule 1 fires (P) → add **Q**. Goal reached.'],
      answer: 'Q is proved; facts added in the order L, M, P, Q.', verify: 'Backward chaining from Q would ask: P? → L and M? → L from A, B ✓; M from B, L ✓ — same proof, built from the goal down ✓.' },
    { t: 'p', text: '**Resolution** is one complete rule for proof by contradiction (**refutation**). Steps: (1) convert all sentences to **conjunctive normal form** (CNF: an AND of clauses, each an OR of literals), removing ⇒, moving ¬ inwards, standardising variables apart, **Skolemising** ∃ away, dropping ∀; (2) add the **negation of the goal**; (3) repeatedly resolve two clauses that contain a literal and its negation (after unification), producing a new clause without that pair; (4) if the **empty clause** □ appears, the goal is proved.' },
    { t: 'example', n: '8.4', level: 3, title: 'Proof by resolution',
      problem: 'Given: (i) All men are mortal. (ii) Socrates is a man. Prove: Socrates is mortal.',
      steps: ['CNF: (i) ¬Man(x) ∨ Mortal(x); (ii) Man(Socrates).', 'Negated goal: (iii) ¬Mortal(Socrates).', 'Resolve (i) and (ii) with {x/Socrates}: Mortal(Socrates).', 'Resolve that with (iii): □ (empty clause).'],
      answer: 'The empty clause appears, so “Socrates is mortal” follows.', verify: 'Resolution derived a contradiction from the negated goal, which is what refutation needs ✓.' },
    { t: 'check', id: 'a8c', q: { type: 'mcq', q: 'Which inference strategy starts from the goal and works backwards to known facts?', options: ['Forward chaining', 'Backward chaining', 'Hill climbing', 'Breadth-first search'], answer: 1, explain: 'Backward chaining is goal-driven, as in Prolog and MYCIN.' } }
  ] },
  /* ------------------------------------------------------------ 9 */
  { id: 'a9', title: '9. Reasoning under uncertainty: Bayes’ rule and Bayesian networks', level: 3, blocks: [
    { t: 'p', text: 'Real knowledge is uncertain: symptoms suggest diseases but do not prove them. Probability theory handles this. Key facts: P(A ∧ B) = P(A | B) P(B) (product rule); if A and B are **independent**, P(A ∧ B) = P(A) P(B); **total probability** P(E) = P(E | H) P(H) + P(E | ¬H) P(¬H). **Bayes’ rule** turns a cause-to-effect probability into the effect-to-cause probability that diagnosis needs:' },
    { t: 'formula', html: 'P(H | E) = P(E | H) · P(H) / P(E)', name: 'Bayes’ rule', vars: [['P(H)', 'prior probability of the hypothesis'], ['P(E | H)', 'likelihood of the evidence if H is true'], ['P(H | E)', 'posterior: updated belief after seeing E']] },
    { t: 'example', n: '9.1', level: 3, title: 'A positive test result',
      engine: { fn: 'bayes', args: [0.01, 0.9, 0.08], expect: { pPositive: 0.0882, posterior: 0.102040816 } },
      problem: '1 % of people in a district have a disease. A test detects it in 90 % of people who have it, but also shows positive for 8 % of healthy people. A person tests positive. What is the probability that they have the disease?',
      recognise: 'Prior, sensitivity and false-positive rate given; posterior asked → Bayes.',
      steps: ['P(D) = 0.01, P(+ | D) = 0.9, P(+ | ¬D) = 0.08.', 'P(+) = 0.9 × 0.01 + 0.08 × 0.99 = 0.009 + 0.0792 = 0.0882.', 'P(D | +) = 0.009 / 0.0882 ≈ **0.102**.'],
      answer: 'About 10 % — most positives are false positives, because the disease is rare.', verify: 'Out of 10 000 people: 100 sick → 90 positive; 9900 healthy → 792 positive; 90/882 ≈ 10.2 % ✓.' },
    { t: 'p', text: 'A **Bayesian network** (belief network) is a **directed acyclic graph**: each node is a random variable; an arrow X → Y means X directly influences Y; each node has a **conditional probability table (CPT)** giving P(node | its parents). The network encodes that **each variable is conditionally independent of its non-descendants given its parents**, so the full joint distribution factorises:' },
    { t: 'formula', html: 'P(x<sub>1</sub>, …, x<sub>n</sub>) = ∏<sub>i</sub> P(x<sub>i</sub> | parents(X<sub>i</sub>))', name: 'Joint probability from a Bayesian network', vars: [['∏', 'product over all variables']] },
    { t: 'svg', title: 'The burglary alarm network', svg: bnSvg, caption: 'A burglary or an earthquake can set off the alarm; John and Mary each may call when they hear it.' },
    { t: 'p', text: 'This network needs 1 + 1 + 4 + 2 + 2 = 10 numbers, while a full joint table over 5 Boolean variables needs 2⁵ − 1 = 31. The saving grows quickly with more variables — that compactness is the point of Bayesian networks.' },
    { t: 'example', n: '9.2', level: 3, title: 'One entry of the joint distribution',
      engine: { fn: 'bnJoint', args: [NET, { J: true, M: true, A: true, B: false, E: false }], expect: { p: 0.000628111 } },
      problem: 'Find the probability that the alarm sounds, both John and Mary call, but there is neither a burglary nor an earthquake: P(j, m, a, ¬b, ¬e).',
      steps: ['Multiply one CPT entry per node: P(j | a) P(m | a) P(a | ¬b, ¬e) P(¬b) P(¬e).', '= 0.90 × 0.70 × 0.001 × 0.999 × 0.998.', '= **0.000628** (about 0.063 %).'],
      answer: '≈ 0.000628.', verify: 'Each factor is read straight from the tables; no other numbers are needed ✓.' },
    { t: 'example', n: '9.3', level: 3, title: 'Inference by enumeration',
      engine: { fn: 'bnQuery', args: [NET, 'B', { J: true, M: true }], expect: { pTrue: 0.284171835 } },
      problem: 'John and Mary both call. What is the probability of a burglary, P(B | j, m)?',
      steps: ['P(B | j, m) = α Σₑ Σₐ P(B) P(e) P(a | B, e) P(j | a) P(m | a), summing over the hidden variables E and A.', 'For B = true the sum is ≈ 0.000592; for B = false it is ≈ 0.001492.', 'Normalise: 0.000592 / (0.000592 + 0.001492) ≈ **0.284**.'],
      answer: 'About 28 %.', verify: 'Two calls raise the burglary belief from 0.1 % to 28 %, but false alarms and earthquakes keep it below one half ✓.' },
    { t: 'callout', kind: 'tip', text: 'Other ways to handle uncertainty that may appear in questions: certainty factors (MYCIN, Section 12), Dempster–Shafer theory (belief and plausibility intervals), and fuzzy logic (degrees of membership between 0 and 1 for vague words like “tall”).' },
    { t: 'check', id: 'a9c', q: { type: 'mcq', q: 'In a Bayesian network, each node stores:', options: ['the full joint distribution', 'a conditional probability table given its parents', 'only its prior', 'a heuristic value'], answer: 1, explain: 'A CPT P(X | parents(X)).' } }
  ] },
  /* ------------------------------------------------------------ 10 */
  { id: 'a10', title: '10. Planning', level: 2, blocks: [
    { t: 'p', text: '**Planning** means finding a sequence of actions that turns an initial state into one that satisfies a goal. Unlike plain search, a planner uses a **structured description** of states and actions, so it can reason about which actions are relevant. The classic language is **STRIPS** (Stanford Research Institute Problem Solver; Fikes and Nilsson, 1971, used by the robot Shakey). A state is a set of true facts (anything not listed is false). An action schema has: **preconditions** (facts that must hold), an **add list** (facts made true) and a **delete list** (facts made false). PDDL is the modern standard language that grew from STRIPS.' },
    { t: 'code', lang: 'text', code: 'Action: Stack(x, y)          ; put block x (held) on block y\n  Pre: Holding(x), Clear(y)\n  Add: On(x, y), Clear(x), HandEmpty\n  Del: Holding(x), Clear(y)\n\nAction: Unstack(x, y)        ; pick block x up from block y\n  Pre: On(x, y), Clear(x), HandEmpty\n  Add: Holding(x), Clear(y)\n  Del: On(x, y), Clear(x), HandEmpty\n\nAction: PickUp(x)  Pre: OnTable(x), Clear(x), HandEmpty  Add: Holding(x)  Del: OnTable(x), Clear(x), HandEmpty\nAction: PutDown(x) Pre: Holding(x)  Add: OnTable(x), Clear(x), HandEmpty  Del: Holding(x)' },
    { t: 'example', n: '10.1', level: 3, title: 'A blocks-world plan',
      problem: 'Initial: On(C, A), OnTable(A), OnTable(B), Clear(C), Clear(B), HandEmpty. Goal: On(A, B) ∧ On(B, C). Find a plan.',
      steps: ['A is under C, so first clear A: **Unstack(C, A)** → Holding(C), Clear(A).', '**PutDown(C)** → C on the table, Clear(C), HandEmpty.', 'Build from the bottom: **PickUp(B)**, **Stack(B, C)** → On(B, C), Clear(B).', '**PickUp(A)**, **Stack(A, B)** → On(A, B).', 'Check each precondition held when used, and the final state satisfies both goals.'],
      answer: 'Unstack(C, A), PutDown(C), PickUp(B), Stack(B, C), PickUp(A), Stack(A, B) — 6 actions.', verify: 'Trying to achieve On(A, B) first would later need to undo it to put B on C — the **Sussman anomaly**, which shows why goals cannot always be solved one after another ✓.' },
    { t: 'list', items: ['**Forward (progression) planning**: search from the initial state, applying actions whose preconditions hold; needs good heuristics because many actions are irrelevant.', '**Backward (regression) planning**: start from the goal and choose actions that achieve part of it; the new sub-goal is (goal − add list) + preconditions; considers only relevant actions.', '**Partial-order planning**: builds a plan as a set of actions with only the ordering constraints that are needed (the least-commitment idea), resolving threats (an action that would delete a needed precondition) by ordering it before or after.', '**Hierarchical planning (HTN)**: breaks high-level tasks into lower-level ones (Plan trip → book train, book hotel …).', '**Graphplan** builds a layered planning graph and searches it backwards; it can also give admissible heuristics.'] },
    { t: 'check', id: 'a10c', q: { type: 'mcq', q: 'In STRIPS, the facts an action makes false are listed in its:', options: ['precondition list', 'add list', 'delete list', 'goal list'], answer: 2, explain: 'Preconditions must hold; add list becomes true; delete list becomes false.' } }
  ] },
  /* ------------------------------------------------------------ 11 */
  { id: 'a11', title: '11. Learning: decision trees, entropy and information gain', level: 3, blocks: [
    { t: 'p', text: 'The machine-learning basics (supervised, unsupervised, reinforcement learning; training and test data; overfitting) are in chapter EMG.1. Here is the one learning method that most often appears as a numerical: the **decision tree**. A decision tree classifies an example by testing one attribute at each internal node and following the branch for its value until a leaf gives the class. **ID3** (Ross Quinlan, 1986) builds the tree top-down: at each node it chooses the attribute with the highest **information gain**, splits the data by that attribute, and repeats on each branch until the examples in a branch all have the same class.' },
    { t: 'formula', html: 'Entropy H(S) = − Σ p<sub>i</sub> log<sub>2</sub> p<sub>i</sub> &nbsp;&nbsp; Gain(S, A) = H(S) − Σ<sub>v</sub> (|S<sub>v</sub>| / |S|) · H(S<sub>v</sub>)', name: 'Entropy and information gain', vars: [['p_i', 'fraction of examples in class i'], ['S_v', 'examples where attribute A has value v']] },
    { t: 'p', text: 'Entropy measures impurity: 0 when all examples are in one class; 1 bit when two classes are split 50–50. Information gain is how much a split reduces entropy. (C4.5, ID3’s successor, uses the gain ratio to avoid favouring attributes with many values; CART uses the Gini index.)' },
    { t: 'example', n: '11.1', level: 3, title: 'Information gain of a split',
      engine: { fn: 'infoGain', args: [[9, 5], [[2, 3], [4, 0], [3, 2]]], expect: { parentEntropy: 0.940285959, gain: 0.24674982 } },
      problem: 'A data set of 14 days has 9 “play” and 5 “don’t play”. Splitting on Outlook gives Sunny (2 play, 3 don’t), Overcast (4, 0) and Rain (3, 2). Find the information gain of Outlook.',
      steps: ['H(S) = −(9/14) log₂(9/14) − (5/14) log₂(5/14) = 0.410 + 0.530 = **0.940**.', 'H(Sunny) = H(2, 3) = 0.971; H(Overcast) = H(4, 0) = 0; H(Rain) = H(3, 2) = 0.971.', 'Weighted remainder = (5/14)(0.971) + (4/14)(0) + (5/14)(0.971) = 0.694.', 'Gain = 0.940 − 0.694 = **0.247**.'],
      answer: 'Gain(Outlook) ≈ 0.247 bits.', verify: 'In the standard data set, Outlook has the highest gain, so ID3 puts it at the root ✓.' },
    { t: 'example', n: '11.2', level: 1, title: 'Entropy of a pure and an even set',
      engine: { fn: 'entropy', args: [[8, 8]], expect: { entropy: 1 } },
      problem: 'Find the entropy of a set with 8 positive and 8 negative examples, and of a set with 8 positive and 0 negative.',
      steps: ['8, 8: p = ½ each → −½ log₂ ½ − ½ log₂ ½ = ½ + ½ = **1 bit**.', '8, 0: one class only → **0**.'],
      answer: '1 bit and 0 bits.', verify: 'These are the maximum and minimum for two classes ✓.' },
    { t: 'check', id: 'a11c', q: { type: 'mcq', q: 'ID3 chooses the attribute at each node that has the highest:', options: ['entropy', 'information gain', 'number of values', 'Gini impurity'], answer: 1, explain: 'It picks the split that reduces entropy the most.' } }
  ] },
  /* ------------------------------------------------------------ 12 */
  { id: 'a12', title: '12. Expert systems', level: 2, blocks: [
    { t: 'p', text: 'An **expert system** is a program that solves problems in a narrow field at the level of a human expert, using a large body of specialised knowledge, usually as IF-THEN rules. Its defining idea is the separation of **knowledge** (the knowledge base) from **reasoning** (the inference engine), so the same engine can work with different knowledge. An empty expert system — engine, interface and tools without a knowledge base — is an **expert system shell** (examples: EMYCIN, CLIPS, Jess).' },
    { t: 'svg', title: 'Architecture of an expert system', svg: esSvg, caption: 'The knowledge engineer turns the expert’s know-how into rules; the inference engine applies them to the facts of the case.' },
    { t: 'table', head: ['Component', 'Role'], rows: [['Knowledge base', 'domain facts and rules (long-term knowledge)'], ['Working memory', 'facts of the current case (short-term)'], ['Inference engine', 'applies rules to working memory by forward or backward chaining; resolves conflicts'], ['Explanation facility', 'answers “why do you ask this?” and “how did you conclude that?”'], ['Knowledge acquisition module', 'helps add and edit knowledge'], ['User interface', 'dialogue with the user'], ['Knowledge engineer', 'the person who interviews experts and encodes their knowledge — this step is the “knowledge acquisition bottleneck”']] },
    { t: 'table', title: 'Famous systems', head: ['System', 'Where / when', 'Task', 'Note'], rows: [
      ['DENDRAL', 'Stanford, from 1965', 'inferring molecular structure from mass-spectrometry data', 'often called the first expert system'],
      ['MYCIN', 'Stanford, 1970s', 'diagnosing bacterial blood infections and recommending antibiotics', 'backward chaining; certainty factors; about 600 rules'],
      ['XCON (R1)', 'Digital Equipment Corporation, about 1980', 'configuring VAX computer orders', 'forward chaining (written in OPS5)'],
      ['PROSPECTOR', 'SRI, late 1970s', 'mineral exploration', 'probabilistic (Bayesian-style) reasoning']] },
    { t: 'p', text: 'MYCIN expressed uncertainty with **certainty factors** from −1 (definitely false) through 0 (unknown) to +1 (definitely true). When two rules support the same conclusion, their CFs are combined so that the belief grows but never exceeds 1.' },
    { t: 'formula', html: 'both ≥ 0: CF = CF<sub>1</sub> + CF<sub>2</sub>(1 − CF<sub>1</sub>) &nbsp;&nbsp; both &lt; 0: CF = CF<sub>1</sub> + CF<sub>2</sub>(1 + CF<sub>1</sub>) &nbsp;&nbsp; opposite signs: CF = (CF<sub>1</sub> + CF<sub>2</sub>) / (1 − min(|CF<sub>1</sub>|, |CF<sub>2</sub>|))', name: 'Combining certainty factors (MYCIN)', vars: [['CF', 'certainty factor between −1 and 1']] },
    { t: 'example', n: '12.1', level: 2, title: 'Two rules agree',
      engine: { fn: 'cfCombine', args: [0.6, 0.4], expect: { cf: 0.76 } },
      problem: 'Rule 1 supports “infection is bacterial” with CF 0.6; rule 2 supports it with CF 0.4. What is the combined CF?',
      steps: ['Both positive: CF = 0.6 + 0.4 × (1 − 0.6).', '= 0.6 + 0.16 = **0.76**.'],
      answer: '0.76.', verify: 'Higher than either alone, but below 1 ✓.' },
    { t: 'example', n: '12.2', level: 2, title: 'Evidence for and against',
      engine: { fn: 'cfCombine', args: [0.8, -0.3], expect: { cf: 0.714285714 } },
      problem: 'One rule supports a conclusion with CF 0.8; another argues against it with CF −0.3. Combine them.',
      steps: ['Opposite signs: CF = (0.8 + (−0.3)) / (1 − min(0.8, 0.3)).', '= 0.5 / 0.7 ≈ **0.714**.'],
      answer: 'About 0.71.', verify: 'The counter-evidence lowers the belief from 0.8 but leaves it clearly positive ✓.' },
    { t: 'list', title: 'Advantages and limits', items: ['Advantages: consistent answers; available any time and in many places; preserves scarce expertise; explains its reasoning; can be updated rule by rule.', 'Limits: narrow domain; no common sense; brittle outside its rules (fails badly on unusual cases); knowledge acquisition is slow and costly; large rule bases are hard to maintain; cannot learn by itself (unless combined with machine learning).'] },
    { t: 'check', id: 'a12c', q: { type: 'mcq', q: 'MYCIN was designed to:', options: ['configure computers', 'diagnose blood infections and suggest antibiotics', 'find minerals', 'play chess'], answer: 1, explain: 'XCON configured computers; PROSPECTOR found minerals.' } }
  ] },
  /* ------------------------------------------------------------ 13 */
  { id: 'a13', title: '13. Exam facts, traps and revision', level: 1, blocks: [
    { t: 'table', title: 'One-line facts', head: ['Question', 'Answer'], rows: [
      ['AI named at', 'Dartmouth workshop, 1956 (John McCarthy)'], ['Turing test proposed', '1950, Alan Turing'], ['PEAS', 'Performance, Environment, Actuators, Sensors'],
      ['BFS frontier / DFS frontier', 'FIFO queue / LIFO stack'], ['UCS orders by', 'path cost g(n)'], ['Greedy best-first orders by', 'h(n)'], ['A* orders by', 'f(n) = g(n) + h(n)'],
      ['Admissible heuristic', 'never overestimates the true cost'], ['Consistent heuristic', 'h(n) ≤ c(n, n′) + h(n′)'], ['IDDFS space', 'O(bd)'], ['Alpha-beta best case', 'O(b^(m/2))'],
      ['Semantic nets / frames', 'Quillian / Minsky (1974)'], ['Prolog inference', 'backward chaining'], ['Bayesian network graph', 'directed acyclic graph with CPTs'], ['STRIPS action', 'preconditions, add list, delete list'],
      ['ID3 split criterion', 'information gain'], ['First expert system', 'DENDRAL'], ['MYCIN', 'medical diagnosis, backward chaining, certainty factors'], ['XCON / R1', 'computer configuration, forward chaining']] },
    { t: 'callout', kind: 'trap', text: 'Five traps: (1) BFS is optimal only for equal step costs; (2) greedy best-first is not optimal; (3) admissible does not imply consistent (the reverse is true); (4) alpha-beta never changes the minimax value, only the work; (5) ∀ pairs with ⇒, ∃ pairs with ∧.' },
    { t: 'steps', title: 'Method summary for numericals', items: ['BFS/DFS order: queue or stack, children alphabetically, mark visited, goal test when expanded.', 'UCS/A*: list the frontier with g (or g + h) after each expansion; expand the smallest; stop when the goal is taken out.', 'Minimax: work up from the leaves: MIN takes the minimum, MAX the maximum.', 'Alpha-beta: carry α (MAX’s best) and β (MIN’s best) down; prune when α ≥ β.', 'Bayes: P(H|E) = P(E|H)P(H) / [P(E|H)P(H) + P(E|¬H)P(¬H)].', 'Bayesian network joint: multiply one CPT entry per node.', 'Gain = H(parent) − weighted H(children).'] },
    { t: 'hinglish', text: 'Yaad rakho: BFS = queue, DFS = stack, UCS = g, Greedy = h, A* = g + h. Minimax mein MAX bada lega, MIN chhota. Alpha-beta: α ≥ β hote hi baaki bachche kaat do — value wahi rahegi. Bayes: rare bimari mein positive test ka matlab zyada tar false positive.' }
  ] }
  ],
  exam: {
    prelims: ['Agents, PEAS and environment types', 'State-space formulation; search tree size', 'BFS, DFS, DLS, IDDFS, UCS, bidirectional: orders and properties', 'Heuristics; greedy and A*; admissible and consistent', 'Hill climbing, simulated annealing, genetic algorithms', 'Minimax and alpha-beta numericals', 'Semantic networks, frames, scripts, production rules', 'FOL translation, unification, forward/backward chaining, resolution', 'Bayes’ rule and Bayesian networks', 'STRIPS planning', 'Decision trees: entropy and information gain', 'Expert systems: components, MYCIN, DENDRAL, XCON, certainty factors'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on these topics is available in this project’s verified sources, so none is shown as a PYQ. Artificial Intelligence is a unit of the STET Computer Science syllabus (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['An agent maps percepts to actions; describe tasks with PEAS; environments vary in observability, determinism, dynamics and number of agents.', 'A problem = initial state, actions, transition model, goal test, path cost; search trees grow as O(b^d).', 'BFS (queue) is complete and optimal for equal costs but memory-hungry; DFS (stack) is light but not optimal; IDDFS gets the best of both; UCS (by g) is optimal for any non-negative costs.', 'Greedy best-first uses h only and is not optimal; A* uses f = g + h and is optimal with an admissible (tree search) or consistent (graph search) heuristic.', '8-puzzle: misplaced tiles h₁ ≤ Manhattan distance h₂; h₂ dominates.', 'Hill climbing gets stuck at local maxima, plateaus and ridges; random restarts and simulated annealing help.', 'Minimax: MAX takes the maximum, MIN the minimum; alpha-beta prunes when α ≥ β and gives the same value, at best in O(b^(m/2)).', 'Semantic networks and frames support inheritance with defaults and exceptions; production systems use IF-THEN rules with conflict resolution.', 'FOL: ∀ with ⇒, ∃ with ∧; unification finds substitutions; forward chaining is data-driven, backward chaining goal-driven; resolution proves by refutation.', 'Bayes’ rule updates beliefs; a Bayesian network factorises the joint into one CPT entry per node.', 'STRIPS actions have preconditions, add and delete lists.', 'ID3 picks the attribute with the highest information gain.', 'Expert system = knowledge base + inference engine + working memory + explanation; MYCIN used backward chaining and certainty factors.'],
    dates: [['1950', 'Turing test proposed'], ['1956', 'Dartmouth workshop names AI'], ['1965', 'DENDRAL project begins'], ['1968', 'A* published'], ['1971', 'STRIPS planner'], ['1974', 'Minsky’s frames'], ['1970s', 'MYCIN'], ['1986', 'ID3 decision trees (Quinlan)'], ['1997', 'Deep Blue beats Kasparov']],
    terms: [['Heuristic', 'estimate of the cost from a node to the goal'], ['Admissible', 'never overestimates'], ['Frontier', 'generated nodes not yet expanded'], ['Ply', 'one move by one player'], ['Unification', 'finding a substitution that makes two expressions equal'], ['Skolem constant', 'new constant replacing an ∃ variable'], ['CPT', 'conditional probability table'], ['Shell', 'expert system without its knowledge base'], ['Entropy', 'impurity of a set, in bits']],
    memory: ['Queue → BFS, Stack → DFS, g → UCS, h → Greedy, g + h → A*.', 'α for MAX rises, β for MIN falls; cut when they cross.', 'DENDRAL Discovers molecules, MYCIN Medicates, XCON configures.']
  },
  formulaSheet: [['Search-tree size', '1 + b + … + b^d'], ['A* evaluation', 'f(n) = g(n) + h(n)'], ['Consistency', 'h(n) ≤ c(n, n′) + h(n′)'], ['Bayes’ rule', 'P(H|E) = P(E|H)P(H)/P(E)'], ['BN joint', '∏ P(xᵢ | parents)'], ['Entropy', '−Σ pᵢ log₂ pᵢ'], ['Information gain', 'H(S) − Σ |Sᵥ|/|S| H(Sᵥ)'], ['Simulated annealing', 'accept worse move with e^(ΔE/T)'], ['CF (both +)', 'CF₁ + CF₂(1 − CF₁)']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'In PEAS, the letter A stands for:', options: ['Agents', 'Actuators', 'Algorithms', 'Accuracy'], answer: 1, explain: 'Performance, Environment, Actuators, Sensors.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'An agent that acts only on the current percept using condition–action rules is a:', options: ['utility-based agent', 'simple reflex agent', 'learning agent', 'goal-based agent'], answer: 1, explain: 'It keeps no history or model.', label: 'AI-generated practice' },
    { id: 'q3', type: 'mcq', difficulty: 'M', q: 'Poker is best described as:', options: ['fully observable', 'partially observable', 'single-agent', 'static and deterministic'], answer: 1, explain: 'You cannot see the other players’ cards.', label: 'AI-generated practice' },
    { id: 'q4', type: 'mcq', difficulty: 'E', q: 'BFS uses which data structure for its frontier?', options: ['Stack', 'Queue', 'Priority queue on h', 'Hash table'], answer: 1, explain: 'FIFO queue.', label: 'AI-generated practice' },
    { id: 'q5', type: 'mcq', difficulty: 'M', q: 'Space complexity of DFS (b branching factor, m maximum depth) is:', options: ['O(b^m)', 'O(bm)', 'O(b^d)', 'O(1)'], answer: 1, explain: 'It stores one path plus the siblings along it.', label: 'AI-generated practice' },
    { id: 'q6', type: 'mcq', difficulty: 'H', q: 'Graph: A→B, A→C, B→D, B→E, C→F, C→G, E→H, F→I. The BFS expansion order from A until G is expanded is:', options: ['A B D E H C F I G', 'A B C D E F G', 'A C G', 'A B C G'], answer: 1, explain: 'Level by level, alphabetical within a level.', label: 'AI-generated practice', engine: { fn: 'search', args: [TREE, 'A', 'G', 'BFS'], expect: { order: ['A', 'B', 'C', 'D', 'E', 'F', 'G'] } } },
    { id: 'q7', type: 'mcq', difficulty: 'H', q: 'On the same graph, DFS (left child first) expands how many nodes up to and including G?', options: ['3', '7', '9', '10'], answer: 2, explain: 'A B D E H C F I G = 9.', label: 'AI-generated practice', engine: { fn: 'search', args: [TREE, 'A', 'G', 'DFS'], expect: { expanded: 9 } } },
    { id: 'q8', type: 'mcq', difficulty: 'M', q: 'Which search is optimal for any non-negative step costs?', options: ['BFS', 'DFS', 'Uniform-cost search', 'Greedy best-first'], answer: 2, explain: 'UCS expands in order of path cost.', label: 'AI-generated practice' },
    { id: 'q9', type: 'mcq', difficulty: 'H', q: 'Edges S→A 1, S→G 12, A→B 3, A→C 1, B→D 3, C→D 1, C→G 2, D→G 3. The cost of the path UCS finds from S to G is:', options: ['4', '6', '10', '12'], answer: 0, explain: 'S-A-C-G = 1 + 1 + 2 = 4.', label: 'AI-generated practice', engine: { fn: 'search', args: [GR, 'S', 'G', 'UCS'], expect: { cost: 4 } } },
    { id: 'q10', type: 'mcq', difficulty: 'H', q: 'On that graph with h(S)=4, h(A)=2, h(B)=6, h(C)=2, h(D)=3, h(G)=0, greedy best-first search returns a path of cost:', options: ['4', '6', '10', '12'], answer: 3, explain: 'It jumps to G (h = 0) directly: cost 12.', label: 'AI-generated practice', engine: { fn: 'search', args: [GR, 'S', 'G', 'GREEDY', HV], expect: { cost: 12 } } },
    { id: 'q11', type: 'mcq', difficulty: 'H', q: 'On the same graph and heuristic, A* expands nodes in the order:', options: ['S A C G', 'S A B C D G', 'S G', 'S A C D G'], answer: 0, explain: 'f values: A 3, C 4, G 4 → S, A, C, G.', label: 'AI-generated practice', engine: { fn: 'search', args: [GR, 'S', 'G', 'ASTAR', HV], expect: { order: ['S', 'A', 'C', 'G'] } } },
    { id: 'q12', type: 'mcq', difficulty: 'M', q: 'A heuristic that never overestimates the true remaining cost is:', options: ['consistent', 'admissible', 'dominant', 'greedy'], answer: 1, explain: 'Admissible: h(n) ≤ h*(n).', label: 'AI-generated practice' },
    { id: 'q13', type: 'mcq', difficulty: 'H', q: 'For the 8-puzzle state 1 2 3 / 4 _ 5 / 6 7 8 and goal 1 2 3 / 4 5 6 / 7 8 _, the number of misplaced tiles is:', options: ['2', '3', '4', '5'], answer: 2, explain: '5, 6, 7 and 8 are out of place.', label: 'AI-generated practice', engine: { fn: 'puzzleH', args: ['123405678', '123456780'], expect: { misplaced: 4 } } },
    { id: 'q14', type: 'mcq', difficulty: 'H', q: 'For the same state, the Manhattan-distance heuristic is:', options: ['4', '5', '6', '8'], answer: 2, explain: '5 → 1, 6 → 3, 7 → 1, 8 → 1: total 6.', label: 'AI-generated practice', engine: { fn: 'puzzleH', args: ['123405678', '123456780'], expect: { manhattan: 6 } } },
    { id: 'q15', type: 'mcq', difficulty: 'M', q: 'If h₂(n) ≥ h₁(n) for all n and both are admissible, then:', options: ['h₁ dominates h₂', 'h₂ dominates h₁ and A* with h₂ expands no more nodes', 'both give the same search', 'h₂ is not admissible'], answer: 1, explain: 'A larger admissible heuristic is better informed.', label: 'AI-generated practice' },
    { id: 'q16', type: 'mcq', difficulty: 'E', q: 'Which is NOT a problem for hill climbing?', options: ['local maxima', 'plateaus', 'ridges', 'admissibility'], answer: 3, explain: 'Admissibility is a property of heuristics for A*.', label: 'AI-generated practice' },
    { id: 'q17', type: 'mcq', difficulty: 'H', q: 'Eight queens are in rows 1 1 1 1 1 1 1 1 (all in row 1). How many pairs attack?', options: ['7', '8', '28', '56'], answer: 2, explain: 'All 8 × 7 / 2 = 28 pairs share the row.', label: 'AI-generated practice', engine: { fn: 'queensH', args: ['1 1 1 1 1 1 1 1'], expect: { attacking: 28 } } },
    { id: 'q18', type: 'mcq', difficulty: 'M', q: 'Simulated annealing accepts a worse move with a probability that:', options: ['increases as temperature falls', 'decreases as temperature falls', 'is always 0', 'is always 1'], answer: 1, explain: 'e^(ΔE/T) shrinks as T decreases.', label: 'AI-generated practice' },
    { id: 'q19', type: 'mcq', difficulty: 'H', q: 'MAX root with two MIN children having leaves (4, 7) and (2, 9). The minimax value is:', options: ['2', '4', '7', '9'], answer: 1, explain: 'MIN values 4 and 2; MAX picks 4.', label: 'AI-generated practice', engine: { fn: 'minimax', args: [[[4, 7], [2, 9]], false], expect: { value: 4 } } },
    { id: 'q20', type: 'mcq', difficulty: 'H', q: 'With alpha-beta on that tree, how many leaves are pruned?', options: ['0', '1', '2', '3'], answer: 1, explain: 'After 2 in the second branch, β 2 ≤ α 4: 9 is pruned.', label: 'AI-generated practice', engine: { fn: 'minimax', args: [[[4, 7], [2, 9]], true], expect: { leavesPruned: 1 } } },
    { id: 'q21', type: 'mcq', difficulty: 'M', q: 'Alpha-beta pruning compared with minimax:', options: ['can give a different value', 'gives the same value with less work', 'always visits more nodes', 'works only for one-player games'], answer: 1, explain: 'It is exact; only the work drops.', label: 'AI-generated practice' },
    { id: 'q22', type: 'mcq', difficulty: 'E', q: 'In a semantic network, inheritance of properties normally follows which links?', options: ['has-part', 'is-a and instance', 'colour', 'can-fly'], answer: 1, explain: 'Properties pass down class links.', label: 'AI-generated practice' },
    { id: 'q23', type: 'mcq', difficulty: 'M', q: 'Frames were proposed by:', options: ['Alan Turing', 'Marvin Minsky', 'John McCarthy', 'Ross Quinlan'], answer: 1, explain: 'Minsky, 1974.', label: 'AI-generated practice' },
    { id: 'q24', type: 'mcq', difficulty: 'M', q: '“Some students are clever” in FOL is:', options: ['∀x Student(x) ⇒ Clever(x)', '∃x Student(x) ∧ Clever(x)', '∃x Student(x) ⇒ Clever(x)', '∀x Student(x) ∧ Clever(x)'], answer: 1, explain: '∃ goes with ∧.', label: 'AI-generated practice' },
    { id: 'q25', type: 'mcq', difficulty: 'H', q: 'The most general unifier of P(x, f(y)) and P(a, f(b)) is:', options: ['{x/a}', '{x/a, y/b}', '{y/b}', 'no unifier'], answer: 1, explain: 'x must become a and y must become b.', label: 'AI-generated practice' },
    { id: 'q26', type: 'mcq', difficulty: 'H', q: 'Rules: A ⇒ B, B ∧ C ⇒ D, D ⇒ E. Facts: A, C. Forward chaining infers facts in the order:', options: ['B, D, E', 'D, B, E', 'E, D, B', 'B, E'], answer: 0, explain: 'A gives B; B and C give D; D gives E.', label: 'AI-generated practice', engine: { fn: 'forwardChain', args: ['A -> B\nB & C -> D\nD -> E', 'A, C', 'E'], expect: { inferred: ['B', 'D', 'E'] } } },
    { id: 'q27', type: 'mcq', difficulty: 'M', q: 'Resolution proves a goal by:', options: ['adding the goal and finding a model', 'adding the negated goal and deriving the empty clause', 'forward chaining only', 'counting clauses'], answer: 1, explain: 'Proof by refutation.', label: 'AI-generated practice' },
    { id: 'q28', type: 'mcq', difficulty: 'H', q: 'P(D) = 0.02, P(+|D) = 0.95, P(+|¬D) = 0.05. Then P(D|+) is closest to:', options: ['0.95', '0.50', '0.28', '0.02'], answer: 2, explain: '0.019 / (0.019 + 0.049) ≈ 0.279.', label: 'AI-generated practice', engine: { fn: 'bayes', args: [0.02, 0.95, 0.05], expect: { posterior: 0.279411765 } } },
    { id: 'q29', type: 'mcq', difficulty: 'M', q: 'The graph of a Bayesian network must be:', options: ['undirected', 'directed and acyclic', 'a complete graph', 'a tree'], answer: 1, explain: 'A DAG; cycles are not allowed.', label: 'AI-generated practice' },
    { id: 'q30', type: 'mcq', difficulty: 'H', q: 'In the burglary network, P(¬j, ¬m, ¬a, ¬b, ¬e) = 0.95 × 0.99 × 0.999 × 0.999 × 0.998 is about:', options: ['0.0006', '0.50', '0.936', '0.999'], answer: 2, explain: '≈ 0.9367: on most days nothing happens.', label: 'AI-generated practice', engine: { fn: 'bnJoint', args: [NET, { J: false, M: false, A: false, B: false, E: false }], expect: { p: 0.936742701 } } },
    { id: 'q31', type: 'mcq', difficulty: 'M', q: 'In STRIPS, an action can be applied only if its ____ hold.', options: ['add list facts', 'delete list facts', 'preconditions', 'goals'], answer: 2, explain: 'Preconditions must be true in the current state.', label: 'AI-generated practice' },
    { id: 'q32', type: 'mcq', difficulty: 'H', q: 'A set has 6 positive and 2 negative examples. Its entropy is closest to:', options: ['0.50', '0.81', '1.00', '0.25'], answer: 1, explain: '−0.75 log₂ 0.75 − 0.25 log₂ 0.25 = 0.311 + 0.5 = 0.811.', label: 'AI-generated practice', engine: { fn: 'entropy', args: [[6, 2]], expect: { entropy: 0.811278124 } } },
    { id: 'q33', type: 'mcq', difficulty: 'M', q: 'The first expert system is usually said to be:', options: ['MYCIN', 'DENDRAL', 'XCON', 'ELIZA'], answer: 1, explain: 'DENDRAL (Stanford, 1965) analysed mass-spectrometry data.', label: 'AI-generated practice' },
    { id: 'q34', type: 'mcq', difficulty: 'M', q: 'An expert system shell is:', options: ['a knowledge base without an engine', 'an expert system without its domain knowledge', 'a user interface only', 'an operating system'], answer: 1, explain: 'Engine and tools ready for new knowledge.', label: 'AI-generated practice' },
    { id: 'q35', type: 'mcq', difficulty: 'H', q: 'Two rules give CF 0.5 and CF 0.5 for the same conclusion. Combined CF is:', options: ['0.50', '0.75', '1.00', '0.25'], answer: 1, explain: '0.5 + 0.5 × 0.5 = 0.75.', label: 'AI-generated practice', engine: { fn: 'cfCombine', args: [0.5, 0.5], expect: { cf: 0.75 } } }
  ],
  flashcards: [
    { q: 'PEAS?', a: 'Performance measure, Environment, Actuators, Sensors.' }, { q: 'Five parts of a search problem?', a: 'Initial state, actions, transition model, goal test, path cost.' },
    { q: 'BFS properties?', a: 'Queue; complete; optimal for equal costs; time and space O(b^d).' }, { q: 'DFS properties?', a: 'Stack; space O(bm); not optimal; incomplete in infinite spaces.' },
    { q: 'IDDFS?', a: 'Repeated depth-limited DFS with limits 0, 1, 2…; complete, optimal for equal costs, space O(bd).' }, { q: 'UCS?', a: 'Expands lowest g(n); optimal for non-negative costs.' },
    { q: 'A*?', a: 'Expands lowest f = g + h; optimal with an admissible (tree) or consistent (graph) heuristic.' }, { q: 'Admissible vs consistent?', a: 'h ≤ true cost vs h(n) ≤ c(n,n′) + h(n′); consistent ⇒ admissible.' },
    { q: '8-puzzle heuristics?', a: 'h₁ misplaced tiles; h₂ Manhattan distance; h₂ dominates h₁.' }, { q: 'Hill-climbing problems?', a: 'Local maxima, plateaus, ridges; fix with random restarts, sideways moves, annealing.' },
    { q: 'Minimax?', a: 'MAX takes max of children, MIN takes min; depth-first, O(b^m).' }, { q: 'Alpha-beta?', a: 'Prune when α ≥ β; same value; best case O(b^(m/2)).' },
    { q: 'Frame parts?', a: 'Slots with fillers, defaults, if-needed and if-added procedures; is-a links.' }, { q: 'Forward vs backward chaining?', a: 'Data-driven from facts vs goal-driven from the hypothesis.' },
    { q: 'Resolution steps?', a: 'Convert to CNF, add negated goal, resolve, look for the empty clause.' }, { q: 'Bayesian network joint?', a: 'Product of P(each node | its parents).' },
    { q: 'STRIPS action?', a: 'Preconditions; add list; delete list.' }, { q: 'Expert system parts?', a: 'Knowledge base, inference engine, working memory, explanation facility, knowledge acquisition, user interface.' }
  ]
});
})();
