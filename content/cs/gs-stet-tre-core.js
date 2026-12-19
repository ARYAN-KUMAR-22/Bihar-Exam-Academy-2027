/* FULL CHAPTER — General Studies & Bihar Special (STET Paper II & BPSC TRE): Bihar History (Ancient Magadha, Nalanda &
   Vikramshila, Sher Shah Suri, 1857 Kunwar Singh, 1917 Champaran Satyagraha, Bihar Vidyapeeth, 1942 Quit India,
   Dr. Rajendra Prasad); Bihar Geography & Administration (38 districts, 9 divisions, Ganga dividing North/South Bihar,
   Himalayan vs Peninsular rivers, soils, minerals, Valmiki Tiger Reserve & Ramsar wetlands); Bihar Economy, Demographics
   & Key Schemes (Census 2011, agriculture & GI tags, Saat Nischay Part 1 & 2, JEEViKA, Jal-Jeevan-Hariyali, Kanya
   Utthan); Indian Polity (Constitution making, Preamble, Fundamental Rights, DPSP, Fundamental Duties, Parliament &
   Money Bill, President/PM, Supreme Court & High Courts, 73rd Amendment Panchayati Raj); Indian History & National
   Movement (IVC, Vedic, Buddhism & Jainism, Delhi Sultanate & Mughals, 1857–1947); Indian & World Geography Basics
   (physiography, rivers, monsoon, soils/crops, latitudes/longitudes & IST, atmosphere); Indian Economy Basics (GDP/GNP,
   sectors, RBI monetary policy, Union Budget & fiscal deficit, GST, NITI Aayog, FYPs, poverty & unemployment); General
   Science — Physics & Chemistry (SI units, Newton's laws, work/energy/power, optics & eye defects, electricity, sound,
   acids/bases/pH, metals/non-metals, alloys, common chemical names); General Science — Biology & Environment (cell
   organelles, human systems & vitamins, photosynthesis, 10% energy law, biodiversity, climate treaties, WPA 1972 &
   EPA 1986); Current Affairs Strategy & High-Yield STET/TRE Revision. Covers syllabus chapters GS.1 and GS.2.
   Written for Bihar Exam Academy 2027 (original explanations). Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

var biharGeoSvg = (function () {
  var o = '<svg viewBox="0 0 680 300" role="img" aria-label="Schematic map of Bihar showing the Ganga flowing west to east from Chausa in Buxar to Katihar, dividing North Bihar with five divisions (Saran, Tirhut, Darbhanga, Kosi, Purnia) and perennial Himalayan rivers from South Bihar with four divisions (Patna, Magadh, Munger, Bhagalpur) and seasonal Peninsular rivers." style="' + S + ';max-width:680px;width:100%">';
  o += rect(8, 8, 664, 284, 'var(--surface)', 8);
  o += t(340, 28, 'BIHAR: 9 ADMINISTRATIVE DIVISIONS (38 DISTRICTS) &amp; GANGA RIVER SYSTEM', { anchor: 'middle', size: 12, bold: true });
  o += t(340, 44, 'NORTH BIHAR — Perennial Himalayan Rivers (Flood-Prone Khadar Alluvium)', { anchor: 'middle', size: 11, fill: ACC, bold: true });
  // North divisions (5)
  var nd = [
    ['Saran (3)', 'HQ: Chhapra', 24],
    ['Tirhut (6)', 'HQ: Muzaffarpur', 152],
    ['Darbhanga (3)', 'HQ: Darbhanga', 280],
    ['Kosi (3)', 'HQ: Saharsa', 408],
    ['Purnia (4)', 'HQ: Purnia', 536]
  ];
  nd.forEach(function (d) {
    o += rect(d[2], 54, 120, 48, OK, 6);
    o += t(d[2] + 60, 74, d[0], { anchor: 'middle', size: 11, bold: true });
    o += t(d[2] + 60, 91, d[1], { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  });
  // North rivers flowing south into Ganga
  var nr = [[78, 'Ghaghara'], [190, 'Gandak'], [316, 'Bagmati'], [460, 'Kosi (Sorrow)'], [590, 'Mahananda']];
  nr.forEach(function (r) {
    o += arrow(r[0], 104, r[0] + 10, 140, ACC);
    o += t(r[0] + 14, 126, r[1], { size: 10, fill: 'var(--ink2)' });
  });
  // Ganga main stem
  o += rect(24, 142, 632, 26, HI, 13, ACC);
  o += t(340, 159, 'GANGA RIVER (~445 km in Bihar)  —  Enters at Chausa (Buxar)  →  Exits near Katihar', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  // South rivers flowing north into Ganga
  var sr = [[118, 'Son (Amarkantak)'], [260, 'Punpun'], [392, 'Phalgu (Gaya)'], [534, 'Kiul']];
  sr.forEach(function (r) {
    o += arrow(r[0], 204, r[0] + 6, 170, 'var(--ink2)');
    o += t(r[0] + 10, 193, r[1], { size: 10, fill: 'var(--ink2)' });
  });
  // South divisions (4)
  var sd = [
    ['Patna (6)', 'HQ: Patna', 44],
    ['Magadh (5)', 'HQ: Gaya', 202],
    ['Munger (6)', 'HQ: Munger', 360],
    ['Bhagalpur (2)', 'HQ: Bhagalpur', 518]
  ];
  sd.forEach(function (d) {
    o += rect(d[2], 208, 142, 48, DIM, 6);
    o += t(d[2] + 71, 228, d[0], { anchor: 'middle', size: 11, bold: true });
    o += t(d[2] + 71, 245, d[1], { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  });
  o += t(340, 276, 'SOUTH BIHAR — Rain-Fed Peninsular Rivers (Tal Lands &amp; Mineral Belt: Rohtas, Gaya, Jamui)', { anchor: 'middle', size: 11, fill: 'var(--ink2)', bold: true });
  return o + '</svg>';
})();

var politySvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Architecture of the Indian Constitution showing the Preamble at the top, three core citizen-state pillars (Part III Fundamental Rights Articles 12 to 35, Part IV Directive Principles Articles 36 to 51, Part IVA Fundamental Duties Article 51A), and the three governance tiers (Union Parliament, State Legislature, and 3-tier Panchayati Raj)." style="' + S + ';max-width:680px;width:100%">';
  o += rect(8, 8, 664, 249, 'var(--surface)', 8);
  o += rect(120, 18, 440, 36, HI, 6, ACC);
  o += t(340, 35, 'PREAMBLE — Sovereign, Socialist, Secular, Democratic, Republic', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(340, 49, 'Adopted: 26 Nov 1949  |  Enforced: 26 Jan 1950  |  42nd Amend (1976) added Socialist, Secular, Integrity', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  // Three Pillars
  var cols = [
    [22, 'Part III: Fundamental Rights', 'Art 12–35  (6 Rights)', 'Justiciable (Enforceable)', 'Art 32: 5 Writs (SC)', 'Borrowed from USA', OK],
    [238, 'Part IV: DPSP', 'Art 36–51  (Welfare State)', 'Non-Justiciable Guidelines', 'Art 40 Panchayats, Art 44 UCC', 'Borrowed from Ireland', DIM],
    [454, 'Part IVA: Fundamental Duties', 'Art 51A  (11 Duties)', 'Non-Justiciable Moral Code', '42nd (1976): 10 | 86th (2002): +1', 'Borrowed from USSR', HI]
  ];
  cols.forEach(function (c) {
    o += arrow(340, 54, c[0] + 102, 74, 'var(--ink2)');
    o += rect(c[0], 74, 204, 102, c[6], 6);
    o += t(c[0] + 102, 94, c[1], { anchor: 'middle', size: 11, bold: true });
    o += t(c[0] + 102, 112, c[2], { anchor: 'middle', size: 10, bold: true, fill: ACC });
    o += t(c[0] + 102, 130, c[3], { anchor: 'middle', size: 10 });
    o += t(c[0] + 102, 146, c[4], { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
    o += t(c[0] + 102, 163, c[5], { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  });
  // Governance strip
  o += rect(22, 192, 204, 52, 'var(--surface2, #eef0f3)', 6);
  o += t(124, 212, 'Union Parliament (Part V)', { anchor: 'middle', size: 11, bold: true });
  o += t(124, 229, 'President + Lok Sabha + Rajya Sabha', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += rect(238, 192, 204, 52, 'var(--surface2, #eef0f3)', 6);
  o += t(340, 212, 'Independent Judiciary', { anchor: 'middle', size: 11, bold: true });
  o += t(340, 229, 'SC (Art 124/32) &amp; HCs (Art 214/226)', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += rect(454, 192, 204, 52, OK, 6);
  o += t(556, 212, 'Panchayati Raj (73rd Amend)', { anchor: 'middle', size: 11, bold: true });
  o += t(556, 229, 'Part IX, 11th Sch (29 subjects), 3-Tier', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var freedomSvg = (function () {
  var o = '<svg viewBox="0 0 680 215" role="img" aria-label="Timeline of the Indian National Movement from 1857 to 1947 highlighting key milestones: 1857 Revolt, 1885 INC Founded, 1905 Swadeshi, 1917 Champaran Satyagraha in Bihar, 1920 Non-Cooperation, 1930 Dandi March, 1942 Quit India, and 1947 Independence." style="' + S + ';max-width:680px;width:100%">';
  o += rect(8, 8, 664, 199, 'var(--surface)', 8);
  o += t(340, 28, 'INDIAN NATIONAL MOVEMENT TIMELINE (1857–1947) — BIHAR MILESTONES HIGHLIGHTED', { anchor: 'middle', size: 11, bold: true });
  o += line(36, 112, 644, 112, ACC, 3);
  var evs = [
    [54, '1857', 'Revolt', 'Kunwar Singh', true, true],
    [136, '1885', 'INC Formed', 'A.O. Hume', false, false],
    [218, '1905', 'Swadeshi', 'Bengal Partition', true, false],
    [300, '1917', 'Champaran', 'Gandhi in Bihar', false, true],
    [382, '1920', 'Non-Coop', 'Chauri Chaura', true, false],
    [464, '1930', 'Dandi March', 'Civil Disobed.', false, false],
    [546, '1942', 'Quit India', 'JP &amp; 7 Martyrs', true, true],
    [626, '1947', 'Freedom', '15 Aug 1947', false, false]
  ];
  evs.forEach(function (e) {
    var x = e[0], up = e[4], bihar = e[5];
    o += circ(x, 112, 7, bihar ? ACC : OK, ACC);
    var yBox = up ? 44 : 134;
    o += line(x, 112 + (up ? -7 : 7), x, up ? 94 : 134, bihar ? ACC : 'var(--ink2)', 1.4);
    o += rect(x - 38, yBox, 76, 48, bihar ? HI : DIM, 5, bihar ? ACC : 'var(--line)');
    o += t(x, yBox + 15, e[1], { anchor: 'middle', size: 11, bold: true, fill: bihar ? ACC : 'var(--ink)' });
    o += t(x, yBox + 29, e[2], { anchor: 'middle', size: 10, bold: true });
    o += t(x, yBox + 42, e[3], { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  });
  return o + '</svg>';
})();

var opticsSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Comparison of Myopia (near-sightedness where rays focus in front of the retina and are corrected with a concave diverging lens of negative power) and Hypermetropia (far-sightedness where rays focus behind the retina and are corrected with a convex converging lens of positive power)." style="' + S + ';max-width:680px;width:100%">';
  o += rect(8, 8, 664, 214, 'var(--surface)', 8);
  o += t(340, 28, 'EYE DEFECTS &amp; CORRECTIVE LENSES (HIGH-YIELD PHYSICS)', { anchor: 'middle', size: 12, bold: true });
  // Left panel: Myopia
  o += rect(20, 40, 312, 168, DIM, 6);
  o += t(176, 60, 'MYOPIA (Near-Sightedness)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(176, 76, 'Distant objects blurred; image forms IN FRONT of retina', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Concave lens symbol
  o += '<path d="M92,98 L108,98 Q102,126 108,154 L92,154 Q98,126 92,98 Z" fill="' + OK + '" stroke="' + ACC + '" stroke-width="1.5"/>';
  // Eyeball circle
  o += circ(226, 126, 36, 'var(--surface)', 'var(--ink2)');
  o += '<ellipse cx="192" cy="126" rx="5" ry="18" fill="' + HI + '" stroke="' + ACC + '"/>';
  // Parallel rays diverging slightly then focusing on retina (x=262)
  o += line(38, 110, 100, 110, ACC, 1.6) + line(100, 110, 192, 106, ACC, 1.6) + line(192, 106, 262, 126, ACC, 1.6);
  o += line(38, 142, 100, 142, ACC, 1.6) + line(100, 142, 192, 146, ACC, 1.6) + line(192, 146, 262, 126, ACC, 1.6);
  o += circ(262, 126, 3.5, ACC, ACC);
  o += t(100, 174, 'Concave Lens (P < 0)', { anchor: 'middle', size: 10, bold: true });
  o += t(226, 174, 'Focused on Retina', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(176, 196, 'Mnemonic: My-Cave (Myopia → Concave, Diverging)', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  // Right panel: Hypermetropia
  o += rect(348, 40, 312, 168, DIM, 6);
  o += t(504, 60, 'HYPERMETROPIA (Far-Sightedness)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(504, 76, 'Near objects blurred; image forms BEHIND retina', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Convex lens symbol
  o += '<path d="M430,98 Q442,126 430,154 Q418,126 430,98 Z" fill="' + OK + '" stroke="' + ACC + '" stroke-width="1.5"/>';
  // Eyeball circle
  o += circ(556, 126, 36, 'var(--surface)', 'var(--ink2)');
  o += '<ellipse cx="522" cy="126" rx="5" ry="18" fill="' + HI + '" stroke="' + ACC + '"/>';
  // Diverging rays from near point converging onto retina (x=592)
  o += circ(372, 126, 3, 'var(--ink)', 'var(--ink)');
  o += line(372, 126, 430, 108, ACC, 1.6) + line(430, 108, 522, 114, ACC, 1.6) + line(522, 114, 592, 126, ACC, 1.6);
  o += line(372, 126, 430, 144, ACC, 1.6) + line(430, 144, 522, 138, ACC, 1.6) + line(522, 138, 592, 126, ACC, 1.6);
  o += circ(592, 126, 3.5, ACC, ACC);
  o += t(430, 174, 'Convex Lens (P > 0)', { anchor: 'middle', size: 10, bold: true });
  o += t(556, 174, 'Focused on Retina', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(504, 196, 'Convex = Converging (Near point > 25 cm)', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  return o + '</svg>';
})();

var atmoEcoSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Left: Five atmospheric layers from bottom to top — Troposphere (weather), Stratosphere (ozone layer and jets), Mesosphere (meteors burn), Thermosphere (radio waves and auroras), Exosphere. Right: Ecological 10 percent energy pyramid from Producers (10,000 J) to Primary Consumers (1,000 J), Secondary Consumers (100 J), and Tertiary Consumers (10 J)." style="' + S + ';max-width:680px;width:100%">';
  o += rect(8, 8, 664, 234, 'var(--surface)', 8);
  // Left: Atmosphere
  o += t(176, 28, 'ATMOSPHERIC LAYERS (Bottom → Top)', { anchor: 'middle', size: 11, bold: true });
  var layers = [
    ['Exosphere (>400 km)', 'Outer space transition', DIM, 38],
    ['Thermosphere (80–400 km)', 'Ionosphere: Radio &amp; Auroras', OK, 74],
    ['Mesosphere (50–80 km)', 'Coldest layer; meteors burn', DIM, 110],
    ['Stratosphere (12–50 km)', 'Ozone Layer (O3) &amp; Jet planes', HI, 146],
    ['Troposphere (0–12/18 km)', 'All weather, clouds, rainfall', OK, 182]
  ];
  layers.forEach(function (l) {
    o += rect(24, l[3], 304, 32, l[2], 5);
    o += t(34, l[3] + 20, l[0], { size: 10, bold: true });
    o += t(318, l[3] + 20, l[1], { anchor: 'end', size: 9, fill: 'var(--ink2)' });
  });
  o += t(176, 230, 'Mnemonic: Trust Me In The Exam (Tropo-Strato-Meso-Thermo-Exo)', { anchor: 'middle', size: 9, fill: ACC, bold: true });
  // Right: 10% Energy Pyramid
  o += t(508, 28, '10% ECOLOGICAL ENERGY PYRAMID (Lindeman)', { anchor: 'middle', size: 11, bold: true });
  var pyr = [
    [454, 48, 108, 34, 'Tertiary: 10 J', 'Hawk / Lion', HI],
    [424, 86, 168, 34, 'Secondary: 100 J', 'Snake / Frog', DIM],
    [394, 124, 228, 34, 'Primary: 1,000 J', 'Herbivores (Deer)', OK],
    [364, 162, 288, 38, 'Producers: 10,000 J', 'Green Plants (Autotrophs)', HI]
  ];
  pyr.forEach(function (p) {
    o += rect(p[0], p[1], p[2], p[3], p[6], 5, ACC);
    o += t(508, p[1] + 15, p[4], { anchor: 'middle', size: 10, bold: true });
    o += t(508, p[1] + 28, p[5], { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  });
  o += t(508, 218, '90% energy lost as heat/respiration at each step', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += t(508, 231, 'Pyramid of Energy is ALWAYS upright (unidirectional)', { anchor: 'middle', size: 9, fill: ACC, bold: true });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-gs-stet-tre-core',
  title: 'General Studies & Bihar Special (STET & TRE): History, Geography, Polity, Economy, Science and Environment',
  kind: 'full',
  verifiedNote: 'All historical dates, Bihar 38-district and 9-division administrative counts, Census 2011 figures, Constitutional Articles and Amendments, IST longitude calculations, national income and fiscal formulas, physics/chemistry numericals, and ecological laws have been verified against NCERT textbooks, Census of India 2011, M. Laxmikanth (Indian Polity), and official Bihar government publications. Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, textbook-standard General Studies and Bihar Special reference covering syllabus chapters GS.1 (Bihar History, Geography, Administration, Economy, Demographics and Welfare Schemes) and GS.2 (Indian Polity, Indian History and National Movement, Indian and World Geography, Indian Economy, General Science — Physics, Chemistry, Biology — Environment and Ecology, plus a disciplined Current Affairs and Revision Strategy).',
    why: 'In both Bihar STET Paper II (General Knowledge & Environmental Science component) and BPSC TRE Higher Secondary (Part II General Studies — 40 marks), General Studies and Bihar Special often decide the final merit rank among candidates with similar Computer Science scores. Mastering verified static fundamentals — Bihar history and rivers, Constitutional Articles, 1857–1947 chronology, RBI and GST basics, and NCERT Class 6–10 science — turns this section into a fast, high-accuracy score booster.',
    outcomes: [
      'Trace Bihar history chronologically from Ancient Magadha (Haryanka, Nanda, Maurya, Gupta) through Nalanda, Vikramshila, Sher Shah Suri, 1857 (Kunwar Singh), 1917 Champaran Satyagraha and 1942 Quit India.',
      'Map Bihar’s 9 administrative divisions (38 districts), North vs South Bihar river systems, alluvial/tal/terai soils, mineral belts, Valmiki Tiger Reserve and Ramsar wetlands.',
      'Recall verified Census 2011 Bihar metrics, Bihar’s GI-tagged agricultural products, and the exact pillars of Saat Nischay Part 1 & 2, JEEViKA, Jal-Jeevan-Hariyali and Mukhyamantri Kanya Utthan Yojana.',
      'Apply Constitutional Articles and Amendments across Preamble, Fundamental Rights (Art 12–35), DPSP (Art 36–51), Fundamental Duties (Art 51A), Parliament (Money Bill Art 110), Judiciary and 73rd Amendment Panchayati Raj.',
      'Solve numerical and conceptual problems in IST longitude time conversion, GDP/GNP and Fiscal/Primary Deficit, Ohm’s Law, lens power and eye defects, chemical names/alloys, vitamins and the 10% ecological energy law.',
      'Execute a disciplined 12-month current affairs tracking routine and high-yield elimination strategy tailored to STET and BPSC TRE.'
    ],
    prereq: [
      'School-level familiarity with Indian History, Geography, Civics and General Science (NCERT Classes 6–10)',
      'Basic arithmetic and percentage calculations (for longitude time, fiscal deficit, electricity and optics numericals)'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Bihar History: Ancient Magadha, Nalanda & Vikramshila, Sher Shah Suri, 1857 and the Freedom Struggle',
      level: 1,
      blocks: [
        { t: 'p', text: 'Modern Bihar sits at the heart of ancient **Magadha**, the political, intellectual and spiritual powerhouse that gave India its first pan-subcontinental empires, two world religions (**Buddhism** and **Jainism**), and its greatest ancient residential universities. For STET and BPSC TRE, Bihar History is the single highest-yield sub-topic inside Bihar Special because questions repeatedly test dynastic founders, capitals, Buddhist councils, medieval Bihar rulers, and Bihar’s pioneering role in 1857, 1917 and 1942.' },
        { t: 'h', text: 'Ancient Magadha: Haryanka, Shishunaga, Nanda, Maurya and Gupta' },
        { t: 'p', text: 'Among the sixteen *Mahajanapadas* of the 6th century BCE, three lay largely in Bihar: **Magadha** (south Bihar, capital Rajagriha/Pataliputra), **Vajji** (north Bihar, capital Vaishali — famed as one of the world’s earliest republics, led by the Lichchhavis), and **Anga** (east Bihar, capital Champa near Bhagalpur). Magadha’s rise rested on four natural advantages: fertile Gangetic alluvium, rich iron ore deposits in nearby Chotanagpur for weapons and ploughs, elephants from eastern forests for warfare, and riverine transport along the Ganga, Son and Punpun.' },
        { t: 'table', title: 'Major Dynasties of Ancient Magadha & Bihar', head: ['Dynasty & Period', 'Key Rulers', 'Capital(s)', 'High-Yield Exam Facts'], rows: [
          ['Haryanka (c. 544–413 BCE)', 'Bimbisara, Ajatashatru, Udayin', 'Rajagriha → Pataliputra', 'Bimbisara annexed Anga & was contemporary of Buddha; Ajatashatru hosted **1st Buddhist Council** at Rajagriha; **Udayin** founded Pataliputra at the Ganga–Son confluence.'],
          ['Shishunaga (c. 413–345 BCE)', 'Shishunaga, Kalashoka', 'Rajagriha / Vaishali / Pataliputra', 'Kalashoka convened the **2nd Buddhist Council** at Vaishali (383 BCE).'],
          ['Nanda (c. 345–322 BCE)', 'Mahapadma Nanda, Dhana Nanda', 'Pataliputra', 'First non-Kshatriya empire builders; Mahapadma Nanda called *Ekarat* (sole sovereign); Alexander’s army refused to cross the Beas facing Dhana Nanda’s massive force.'],
          ['Maurya (322–185 BCE)', 'Chandragupta Maurya, Bindusara, **Ashoka**', 'Pataliputra', 'Chandragupta overthrew Dhana Nanda with **Chanakya (Kautilya)**, author of *Arthashastra*; Megasthenes wrote *Indica*; **Ashoka** fought the **Kalinga War (261 BCE)**, embraced *Dhamma*, erected rock/pillar edicts (Lauriya Nandangarh, Rampurva in Bihar) and held the **3rd Buddhist Council** at Pataliputra (~250 BCE).'],
          ['Gupta (c. 320–550 CE)', 'Chandragupta I, Samudragupta, Chandragupta II, **Kumaragupta I**', 'Pataliputra', 'Golden Age of Indian science & culture; **Aryabhata** (born in Kusumapura/Pataliputra) wrote *Aryabhatiya*; **Kumaragupta I** founded **Nalanda Mahavihara**.']
        ] },
        { t: 'h', text: 'Ancient Universities of Bihar: Nalanda, Vikramshila and Odantapuri' },
        { t: 'p', text: 'Bihar housed three celebrated monastic universities that drew scholars from China, Tibet, Korea and Southeast Asia. **Nalanda Mahavihara** (in present-day Nalanda district) was founded in the 5th century CE by the Gupta emperor **Kumaragupta I** and patronised later by Harshavardhana and the Pala kings. The Chinese pilgrim **Xuanzang (Hiuen Tsang)** studied and taught there during Harsha’s reign, describing its massive nine-storey library complex (*Dharmaganja*: Ratnasagara, Ratnodadhi, Ratnaranjaka). **Vikramshila University** (at Antichak in **Bhagalpur** district) was founded in the late 8th–early 9th century CE by the Pala king **Dharmapala**; it specialised in Vajrayana Buddhism and produced the famous scholar **Atisha Dipankara**, who carried Buddhism to Tibet. **Odantapuri** (at Bihar Sharif) was founded earlier by the first Pala ruler **Gopala**. All three suffered destruction around the end of the 12th century CE during the raids of **Bakhtiyar Khilji**.' },
        { t: 'h', text: 'Medieval Bihar: Sher Shah Suri (1486–1545)' },
        { t: 'p', text: 'Born as **Farid Khan** and raised in Sasaram (Rohtas district), **Sher Shah Suri** rose from managing his father’s *jagir* to defeating the Mughal emperor **Humayun** twice — at the **Battle of Chausa (1539)** near Buxar and the **Battle of Kannauj/Bilgram (1540)** — establishing the Sur Empire (1540–1555). Though he ruled Delhi for only five years (1540–1545), his administrative genius became the blueprint for Akbar’s empire: he introduced the standardised silver coin **Rupiya** (178 grains), built the **Sadak-e-Azam** (later Grand Trunk Road) from Sonargaon in Bengal to Peshawar with shady trees and *sarais* (rest houses), reformed land revenue through **Patta** (title deed) and **Kabuliyat** (agreement), and rebuilt **Patna** as a major provincial capital. He died in 1545 during the siege of Kalinjar and lies buried in the magnificent octagonal sandstone **Tomb of Sher Shah Suri** set inside an artificial lake at **Sasaram**.' },
        { t: 'h', text: '1857 Revolt in Bihar: Babu Kunwar Singh and Pir Ali' },
        { t: 'p', text: 'In Bihar, the 1857 uprising began with the mutiny of the 32nd Native Infantry at **Rohini** (Deoghar, then in Bihar, 12 June 1857), followed by an urban uprising in **Patna** on **3 July 1857** led by a bookseller named **Pir Ali** (executed by Commissioner William Tayler). The iconic hero of Bihar’s 1857 struggle was **Babu Kunwar Singh**, the 80-year-old zamindar of **Jagdishpur** (Bhojpur/Shahabad district). When the Danapur sepoys mutinied in July 1857, Kunwar Singh assumed leadership, captured **Arrah**, fought brilliant guerrilla campaigns across Azamgarh, Rewa, Banda and Ballia, and defeated British forces under Captain Le Grand in April 1858 just before succumbing to battle wounds. After his death, his younger brother **Amar Singh** continued guerrilla resistance from the Kaimur hills.' },
        { t: 'h', text: 'Champaran Satyagraha (1917), Bihar Vidyapeeth, 1942 Quit India & Dr. Rajendra Prasad' },
        { t: 'list', items: [
          '**Champaran Satyagraha (1917):** Mahatma Gandhi’s **first Satyagraha on Indian soil** was launched in Champaran (North Bihar) against the exploitative **Tinkathia system**, which forced indigo farmers to cultivate indigo on **3/20th** (3 katthas per bigha) of their best land for European planters. Local peasant leader **Raj Kumar Shukla** persistently invited Gandhi at the 1916 Lucknow Congress session. Accompanied by **Rajendra Prasad, Brajkishore Prasad, Anugrah Narayan Sinha, Mazharul Haque** and **J.B. Kripalani**, Gandhi defied an expulsion order, prompting the government to appoint the Champaran Agrarian Committee and abolish Tinkathia.',
          '**Bihar Vidyapeeth (1921):** Founded on **6 February 1921** at Patna during the Non-Cooperation Movement (inaugurated by Mahatma Gandhi) to promote national education after boycotting British colleges. **Maulana Mazharul Haque** (who also founded **Sadakat Ashram** and the newspaper *The Motherland*) was its first Chancellor, **Brajkishore Prasad** Vice-Chancellor, and **Dr. Rajendra Prasad** Principal of Bihar National College.',
          '**1942 Quit India Movement in Bihar:** Bihar became one of the fiercest epicentres of the movement. On **11 August 1942**, seven young students (including Umakant Prasad Sinha, Ramanand Singh, Satish Prasad Jha, Jagatpati Kumar, Devipada Choudhary, Rajendra Singh and Ramgovind Singh) were shot dead while attempting to hoist the tricolour over the **Patna Secretariat** — immortalised today as the **Shaheed Smarak** (Martyrs’ Memorial). **Jayaprakash Narayan (JP)** made a daring escape from **Hazaribagh Central Jail** on Diwali night (9 November 1942) and organised the underground **Azad Dasta** in the Nepal Terai to disrupt British communications.',
          '**Dr. Rajendra Prasad (1884–1963):** Born at **Ziradei** (Siwan district), he was a brilliant lawyer who joined Gandhi in Champaran (1917), led relief after the devastating 1934 Bihar earthquake, served as **President of the Constituent Assembly** (1946–1950), and became the **first President of independent India** (1950–1962) — the only Indian President to serve two full terms. He received the Bharat Ratna in 1962.'
        ] },
        { t: 'callout', kind: 'bihar', title: 'Bihar Special High-Yield Anchor: Three Buddhist Councils in Bihar', text: 'Out of the four historic Buddhist Councils, the **first three** were held inside Bihar: **1st at Rajagriha** (483 BCE, Ajatashatru, Mahakassapa), **2nd at Vaishali** (383 BCE, Kalashoka, Sabakami), and **3rd at Pataliputra** (~250 BCE, Ashoka, Moggaliputta Tissa). Only the **4th** was held outside Bihar — at **Kundalvana in Kashmir** (1st century CE, Kanishka, Vasumitra).' },
        { t: 'callout', kind: 'trap', title: 'Common Trap: Nalanda vs Vikramshila Founders', text: 'Candidates frequently swap the founders of Bihar’s two great universities. Lock it down: **Nalanda** = **Kumaragupta I** (Gupta dynasty, 5th c. CE); **Vikramshila** = **Dharmapala** (Pala dynasty, 8th–9th c. CE, Bhagalpur); **Odantapuri** = **Gopala** (Pala founder).' },
        { t: 'example', n: '1.1', level: 1, title: 'Arranging Bihar historical milestones in chronological order', problem: 'Arrange the following five Bihar milestones from earliest to latest: (A) Establishment of Vikramshila University, (B) Battle of Chausa, (C) Champaran Satyagraha, (D) Founding of Pataliputra by Udayin, (E) Founding of Nalanda by Kumaragupta I.', recognise: 'Match each event to its dynasty or century before ordering.', method: 'Assign exact centuries/years: Udayin (5th c. BCE) → Kumaragupta I (5th c. CE) → Dharmapala (8th–9th c. CE) → Sher Shah (1539 CE) → Gandhi (1917 CE).', steps: [
          '(D) Udayin (Haryanka dynasty) founded Pataliputra in the 5th century BCE.',
          '(E) Kumaragupta I (Gupta dynasty) founded Nalanda Mahavihara in the 5th century CE.',
          '(A) Dharmapala (Pala dynasty) founded Vikramshila in the late 8th/early 9th century CE.',
          '(B) Sher Shah Suri defeated Humayun at the Battle of Chausa in 1539 CE.',
          '(C) Mahatma Gandhi launched the Champaran Satyagraha in April 1917.'
        ], answer: 'Correct chronological order: D → E → A → B → C.', verify: 'Notice the steady progression: Ancient Magadha (BCE) → Gupta (CE) → Pala → Medieval Sur → Modern Freedom Struggle.' },
        { t: 'example', n: '1.2', level: 2, title: 'Matching Bihar Freedom Struggle leaders to their events and places', problem: 'Match the leader to the exact event/place: (1) Raj Kumar Shukla, (2) Babu Kunwar Singh, (3) Jayaprakash Narayan, (4) Pir Ali.', recognise: 'Distinguish 1857 leaders (Patna vs Jagdishpur) from 1917 (Champaran) and 1942 (Hazaribagh/Azad Dasta).', method: 'Link each name to its unique anchor word.', steps: [
          'Raj Kumar Shukla → Invited Gandhi to **Champaran (1917)** against the Tinkathia indigo system.',
          'Babu Kunwar Singh → Led the **1857 Revolt** from **Jagdishpur (Bhojpur/Arrah)**.',
          'Jayaprakash Narayan → Escaped **Hazaribagh Jail (1942)** and formed **Azad Dasta** during Quit India.',
          'Pir Ali → Bookseller who led the **3 July 1857 Patna uprising**.'
        ], answer: '1–Champaran (1917); 2–Jagdishpur (1857); 3–Hazaribagh/Azad Dasta (1942); 4–Patna (1857).', verify: 'Do not confuse Pir Ali (Patna, 1857) with Kunwar Singh (Jagdishpur/Arrah, 1857).' },
        { t: 'hinglish', text: '**Hinglish recap:** Bihar ka itihaas exam ka sabse pakka scoring area hai — **Magadha** (Haryanka → Nanda → Maurya/Ashoka → Gupta), **Nalanda** (Kumaragupta I) aur **Vikramshila** (Dharmapala), **Sher Shah Suri** (Sasaram maqbara, Rupiya, GT Road), **1857** mein **Kunwar Singh** (Jagdishpur), **1917 Champaran** (Raj Kumar Shukla + Gandhi, Tinkathia 3/20), **1921 Bihar Vidyapeeth** (Mazharul Haque), aur **1942 Quit India** (Patna Secretariat ke 7 shaheed aur JP ka Azad Dasta) — in sabki dates aur names bilkul tips par rakho!' }
      ]
    },
    {
      id: 't2',
      title: '2. Bihar Geography & Administration: 38 Districts, 9 Divisions, Rivers, Soils, Minerals and Wildlife',
      level: 1,
      blocks: [
        { t: 'p', text: 'Situated in eastern India between **24°20′10″ N and 27°31′15″ N** latitude and **83°19′50″ E and 88°17′40″ E** longitude, Bihar covers **94,163 km^{2}** (about 2.86% of India’s geographical area, ranking **12th** among Indian states after the reorganisation of Jammu & Kashmir). It is a landlocked state bordered by **Nepal** to the north (7 border districts: West Champaran, East Champaran, Sitamarhi, Madhubani, Supaul, Araria, Kishanganj), **West Bengal** to the east (3 districts: Kishanganj, Purnia, Katihar), **Jharkhand** to the south (8 districts), and **Uttar Pradesh** to the west (8 districts).' },
        { t: 'h', text: 'Administrative Structure: 9 Divisions (Pramandal) and 38 Districts' },
        { t: 'p', text: 'For civil administration, Bihar is divided into **9 administrative divisions (Pramandals)**, **38 districts** (the 38th and newest district being **Arwal**, carved out of Jehanabad in 2001), 101 subdivisions (*Anchal/Anukhand*), and 534 Community Development Blocks. The **Ganga River** cuts cleanly across the middle of the state from west to east, placing 5 divisions predominantly in **North Bihar** and 4 divisions in **South Bihar**.' },
        { t: 'svg', svg: biharGeoSvg, title: 'Bihar’s 9 administrative divisions and North/South Ganga river system', caption: 'North Bihar receives perennial snow-fed Himalayan rivers prone to floods; South Bihar receives seasonal rain-fed Peninsular rivers.' },
        { t: 'table', title: 'All 9 Administrative Divisions and 38 Districts of Bihar', head: ['Division (Pramandal)', 'Headquarters', 'Districts', 'Count'], rows: [
          ['Patna', 'Patna', 'Patna, Nalanda, Bhojpur, Buxar, Rohtas, Kaimur', '6'],
          ['Tirhut', 'Muzaffarpur', 'Muzaffarpur, Vaishali, Sitamarhi, Sheohar, East Champaran, West Champaran', '6'],
          ['Munger', 'Munger', 'Munger, Begusarai, Khagaria, Lakhisarai, Sheikhpura, Jamui', '6'],
          ['Magadh', 'Gaya', 'Gaya, Nawada, Aurangabad, Jehanabad, Arwal', '5'],
          ['Purnia', 'Purnia', 'Purnia, Araria, Kishanganj, Katihar', '4'],
          ['Saran', 'Chhapra', 'Saran, Siwan, Gopalganj', '3'],
          ['Darbhanga', 'Darbhanga', 'Darbhanga, Madhubani, Samastipur', '3'],
          ['Kosi', 'Saharsa', 'Saharsa, Supaul, Madhepura', '3'],
          ['Bhagalpur', 'Bhagalpur', 'Bhagalpur, Banka', '2']
        ] },
        { t: 'h', text: 'The Ganga and Bihar’s Two Contrasting River Systems' },
        { t: 'p', text: 'The **Ganga** enters Bihar at **Chausa** (Buxar district) and flows eastward for roughly **445 km** across 12 districts (with the longest stretch in **Patna** district, ~99 km) before exiting near Katihar/Bhagalpur into Jharkhand and West Bengal. Its tributaries fall into two sharply distinct groups:' },
        { t: 'list', items: [
          '**North Bihar (Himalayan, Perennial Rivers):** Originating in the Nepal Himalayas, these rivers carry heavy snowmelt and monsoon sediment, braid across flat plains, and cause annual floods. Key rivers from west to east: **Ghaghara (Saryu)** (forms part of the UP–Bihar border, joins Ganga near Chhapra), **Gandak** (enters at Valmikinagar, joins Ganga at Hajipur/Sonpur), **Burhi Gandak** (originates from Someshwar hills in West Champaran), **Bagmati** (originates near Kathmandu), **Kamla**, **Kosi** (formed by seven streams — *Saptakoshi* — famous as the **"Sorrow of Bihar"** for its sudden westward channel shifts and devastating floods, joining the Ganga at Kursela in Katihar), and **Mahananda** (easternmost tributary, flowing through Kishanganj, Purnia and Katihar).',
          '**South Bihar (Peninsular, Rain-Fed/Seasonal Rivers):** Originating from the Vindhyan/Chotanagpur plateaus, these flow northward with steeper gradients and run nearly dry in summer. Key rivers: **Karmanasa** (UP–Bihar border), **Son** (originates at **Amarkantak** in MP, enters Rohtas, joins Ganga near Maner/Danapur), **Punpun** (originates in Palamu, joins Ganga at Fatuha), **Phalgu** (formed by the confluence of **Niranjana/Lilajan** and **Mohana** rivers at Bodh Gaya, revered for *Pind Daan* in Gaya), and **Kiul–Harohar**.'
        ] },
        { t: 'h', text: 'Soils, Minerals and Protected Biodiversity of Bihar' },
        { t: 'p', text: 'Nearly 90% of Bihar is covered by fertile **alluvial soils** deposited by the Ganga and its tributaries. **Khadar** is the new, light-coloured, annually renewed flood-plain alluvium of North Bihar (ideal for rice, jute, sugarcane and maize); **Bhangar** is older, slightly elevated upland alluvium with *kankar* nodules. Along the northern Nepal border (West Champaran to Kishanganj) lies the marshy, pebble-rich **Terai (Piedmont Swamp) soil**. Immediately south of the Ganga embankment from Buxar to Bhagalpur lies the low-lying **Tal soil** belt — submerged during monsoon and extraordinarily fertile for winter **rabi pulses** (lentil, gram) and wheat. Along the southern fringe from Kaimur to Banka lies reddish-yellow **Balthar soil**.' },
        { t: 'p', text: 'After Jharkhand separated on **15 November 2000**, Bihar retained limited but strategically important mineral pockets: **Rohtas** (and Kaimur) holds vast deposits of **limestone** (supporting cement plants) and **pyrite** (notably at **Amjhore** — Bihar is India’s leading pyrite producer); **Gaya** and **Nawada** are known for **mica** (the Bihar–Jharkhand mica belt) and feldspar; **Jamui** has gained national prominence for **gold ore reserves** (Sono/Karmatia area) and iron ore; **Munger** yields quartz, silica sand and soapstone; and **Bhagalpur/Banka** yield china clay and fire clay.' },
        { t: 'p', text: 'For wildlife and wetlands, remember four anchor names: **Valmiki Tiger Reserve** (West Champaran) is Bihar’s **only National Park and Tiger Reserve**, adjoining Nepal’s Chitwan National Park in the Terai foothills; **Kanwar (Kabar) Taal** in **Begusarai** is Bihar’s **first Ramsar wetland** (2020) and Asia’s largest freshwater oxbow lake; **Nagi** and **Nakti Bird Sanctuaries** in **Jamui** were designated as **Ramsar sites in 2024**; and the **Vikramshila Gangetic Dolphin Sanctuary** (Bhagalpur, 60 km stretch of the Ganga from Sultanganj to Kahalgaon) is India’s first sanctuary dedicated to the endangered Gangetic River Dolphin (*Platanista gangetica*, India’s National Aquatic Animal).' },
        { t: 'callout', kind: 'shortcut', title: 'Quick Check: Division Counts Always Sum to 38', text: 'Remember the pattern **6–6–6, 5, 4, 3–3–3, 2**: three divisions have 6 districts (Patna, Tirhut, Munger), one has 5 (Magadh), one has 4 (Purnia), three have 3 (Saran, Darbhanga, Kosi), and **Bhagalpur** is the smallest division with only **2 districts** (Bhagalpur and Banka). Sum: `18 + 5 + 4 + 9 + 2 = 38`.' },
        { t: 'example', n: '2.1', level: 1, title: 'Classifying North vs South Bihar rivers and Ganga entry/exit', problem: 'A candidate is asked to pick which river from the list {Gandak, Kosi, Son, Mahananda} originates in the Peninsular plateau, flows northward, and joins the Ganga near Patna/Maner. Identify the river and explain why the other three do not fit.', recognise: 'Peninsular origin + northward flow = South Bihar river; Himalayan origin + southward flow = North Bihar river.', method: 'Check the origin and flow direction of all four rivers.', steps: [
          'Gandak, Kosi and Mahananda all originate in the Himalayas (Nepal/Sikkim) and flow **southward** across North Bihar to meet the Ganga.',
          'Only the **Son** originates at **Amarkantak** (Madhya Pradesh, Peninsular plateau), flows **north-eastward** through Rohtas, Aurangabad, Arwal and Bhojpur, and joins the Ganga near **Maner/Danapur** (west of Patna).',
          'Remember: the Ganga itself enters Bihar at **Chausa (Buxar)** and exits near **Katihar**.'
        ], answer: 'The **Son** river.', verify: 'All three other options (Gandak, Kosi, Mahananda) are perennial left-bank Himalayan tributaries of the Ganga.' },
        { t: 'example', n: '2.2', level: 2, title: 'Matching Bihar districts to minerals, soils and Ramsar wetlands', problem: 'Match each Bihar district to its verified geographical specialty: (1) Rohtas, (2) Jamui, (3) Begusarai, (4) West Champaran.', recognise: 'Map each district to its most frequently tested mineral or protected area.', method: 'Recall Rohtas → pyrite/limestone; Jamui → gold & Nagi-Nakti Ramsar; Begusarai → Kanwar Taal; West Champaran → Valmiki Tiger Reserve.', steps: [
          'Rohtas → **Limestone and Pyrite** (Amjhore).',
          'Jamui → **Gold ore reserves** (and **Nagi & Nakti Bird Sanctuaries**, Ramsar wetlands).',
          'Begusarai → **Kanwar (Kabar) Taal**, Bihar’s first Ramsar site (freshwater oxbow lake).',
          'West Champaran → **Valmiki Tiger Reserve** (Bihar’s only National Park) and Someshwar hills.'
        ], answer: '1–Limestone/Pyrite; 2–Gold & Nagi-Nakti Ramsar; 3–Kanwar Taal Ramsar; 4–Valmiki Tiger Reserve.', verify: 'West Champaran is also Bihar’s largest district by geographical area (5,228 km^{2}).' },
        { t: 'hinglish', text: '**Hinglish recap:** Bihar mein **9 Pramandal** aur **38 Zile** hain (sabse chhota pramandal **Bhagalpur — 2 zile**). Ganga **Chausa (Buxar)** se ghuskar Bihar ko North aur South mein baantti hai: North mein barahmasi Himalayan nadiyan (**Kosi = Bihar ka shok**, Gandak, Ghaghara, Bagmati) aur South mein barish par nirbhar **Son, Punpun, Phalgu**. Minerals mein **Rohtas (pyrite/limestone)**, **Gaya–Nawada (mica)**, **Jamui (gold)** aur Wildlife mein **Valmiki Tiger Reserve (W. Champaran)** aur **Kanwar Taal (Begusarai)** zaroor yaad rakho.' }
      ]
    },
    {
      id: 't3',
      title: '3. Bihar Economy, Demographics (Census 2011) and Flagship Welfare Schemes',
      level: 2,
      blocks: [
        { t: 'p', text: 'Because the next national decennial census has not yet published updated state-level tables, **Census 2011** remains the official, authoritative statistical benchmark for every Bihar STET and BPSC TRE question on population, density, literacy and sex ratio. Alongside Census 2011, examiners heavily test Bihar’s **GI-tagged agricultural produce** and flagship state governance missions — especially **Saat Nischay Part 1 & Part 2**, **JEEViKA**, **Jal-Jeevan-Hariyali**, and **Mukhyamantri Kanya Utthan Yojana**.' },
        { t: 'h', text: 'Census 2011: Verified Bihar Demographic Facts' },
        { t: 'table', title: 'Census 2011 Key Indicators — Bihar vs India', head: ['Indicator', 'Bihar (Census 2011)', 'India (Census 2011)', 'Bihar District Extremes'], rows: [
          ['Total Population', '**10,40,99,452** (~10.41 crore; 3rd largest)', '121.09 crore', 'Highest: **Patna** (~58.38 lakh); Lowest: **Sheikhpura** (~6.36 lakh)'],
          ['Population Density', '**1,106 persons/km^{2}** (**1st among all states**)', '382 persons/km^{2}', 'Highest: **Sheohar** (1,880/km^{2}); Lowest: **Kaimur** (488/km^{2})'],
          ['Overall Literacy Rate', '**61.80%** (lowest among states)', '74.04% (73.0% revised)', 'Highest: **Rohtas** (73.37%); Lowest: **Purnia** (51.08%)'],
          ['Male / Female Literacy', 'Male **71.20%** | Female **51.50%**', 'Male 80.9% | Female 64.6%', 'Highest female: Rohtas (62.97%); Lowest female: **Saharsa** (41.68%)'],
          ['Sex Ratio (per 1,000 males)', '**918** (Child 0–6 sex ratio: **935**)', '943 (Child: 919)', 'Highest: **Gopalganj** (**1,021**); Lowest: **Munger** (**876**)'],
          ['Decadal Growth (2001–11)', '**25.42%**', '17.70%', 'Highest: **Madhepura** (31.12%); Lowest: **Gopalganj** (19.02%)'],
          ['Urbanisation', '**11.29%** (88.71% rural)', '31.16%', 'Most urbanised: **Patna** (~43.1%); Least: **Samastipur** (~3.5%)']
        ] },
        { t: 'h', text: 'Bihar Agriculture, Horticulture and GI-Tagged Products' },
        { t: 'p', text: 'Over 70% of Bihar’s workforce depends directly or indirectly on agriculture and allied sectors. Its three main crop seasons produce **rice** (paddy, dominant kharif crop), **wheat** (major rabi crop), and **maize** — Bihar has emerged as one of India’s top **rabi maize** producers, especially across the Kosi and Seemanchal belts (Katihar, Purnia, Khagaria, Begusarai). Bihar’s distinctive agro-climatic zones have earned prestigious **Geographical Indication (GI)** tags that are exam favourites:' },
        { t: 'list', items: [
          '**Mithila Makhana (Fox Nut):** Grown in the wetlands and ponds of Darbhanga, Madhubani, Saharsa, Supaul and Purnia; Bihar produces over **80% of India’s makhana**.',
          '**Shahi Litchi (Muzaffarpur):** Renowned for its juicy pulp and fragrance; Muzaffarpur and adjoining Vaishali/Samastipur account for the bulk of India’s litchi output.',
          '**Other Verified Bihar Agricultural GI Tags:** **Bhagalpuri Jardalu Mango**, **Katarni Rice** (Bhagalpur/Banka/Munger), **Magahi Paan** (Nawada, Gaya, Aurangabad, Nalanda), **Silao Khaja** (Nalanda), and **Marcha Rice** (West Champaran). Among handicrafts, **Madhubani (Mithila) Painting**, **Bhagalpuri Silk (Tussar)**, **Sujini Embroidery**, **Sikki Grass craft**, and **Khatwa applique** hold GI status.'
        ] },
        { t: 'h', text: 'Flagship Schemes of the Government of Bihar' },
        { t: 'p', text: 'State welfare and infrastructure missions form a core pillar of Bihar’s developmental economy. Examiners frequently ask you to distinguish **Saat Nischay Part 1 (2015–2020)** from **Saat Nischay Part 2 (2020–2025)** and identify the exact focus of JEEViKA, Jal-Jeevan-Hariyali and Kanya Utthan:' },
        { t: 'table', title: 'Saat Nischay Part 1 (2015–2020) vs Saat Nischay Part 2 (2020–2025)', head: ['No.', 'Saat Nischay Part 1 (2015–2020)', 'Saat Nischay Part 2 (2020–2025)'], rows: [
          ['1', '**Aarthik Hal, Yuvaon Ko Bal** (Student Credit Card up to ₹4 lakh, Swayam Sahayata Bhatta, Kushal Yuva Program)', '**Yuva Shakti — Bihar Ki Pragati** (Centre of Excellence in every ITI/Polytechnic, Mega Skill Centres, youth entrepreneurship)'],
          ['2', '**Aarakshit Rozgar, Mahilaon Ka Adhikar** (**35% horizontal reservation** for women in all Bihar state govt jobs)', '**Sashakt Mahila, Saksham Mahila** (interest-free/subsidised loans up to ₹5 lakh + ₹5 lakh grant under Mukhyamantri Mahila Udyami Yojana; higher incentives on 12th & graduation)'],
          ['3', '**Har Ghar Bijli** (universal household electricity connection)', '**Har Khet Tak Sinchai Ka Pani** (assured irrigation water to every agricultural field)'],
          ['4', '**Har Ghar Nal Ka Jal** (piped drinking water to every household)', '**Swachh Gaon, Samriddh Gaon** (solar street lights, solid & liquid waste management, animal/fishery resource development)'],
          ['5', '**Ghar Tak Pakki Gali-Naaliyan** (paved lanes and drains in every village/ward)', '**Swachh Shahar, Viksit Shahar** (urban waste management, old-age homes, shelter for urban homeless, electric crematoria)'],
          ['6', '**Shauchalaya Nirman, Ghar Ka Samman** (household toilet construction / ODF)', '**Sulabh Samparkta** (rural bypass roads, additional connectivity to major roads/markets)'],
          ['7', '**Avsar Badhe, Aage Padhein** (new engineering, polytechnic, medical, nursing and GNM colleges across districts)', '**Sabke Liye Atirikt Swasthya Suvidha** (upgraded PHCs, tele-medicine, heart care for children — Bal Hriday Yojana, veterinary hospitals)']
        ] },
        { t: 'list', items: [
          '**JEEViKA (Bihar Rural Livelihoods Promotion Society):** Launched in 2007 with World Bank support, JEEViKA organises rural women into **Self-Help Groups (SHGs)** (*Jeevika Didis*) to provide low-interest credit, financial literacy, Didi Ki Rasoi canteens, and micro-enterprise livelihoods — widely cited as a national model for the NRLM (Deendayal Antyodaya Yojana).',
          '**Jal-Jeevan-Hariyali Abhiyan:** Launched in **October 2019** to combat climate change and groundwater depletion across 11 components, including reviving traditional **Ahar–Pyne** irrigation systems, renovating public ponds/wells, rainwater harvesting on government buildings, massive tree plantation, and promoting solar energy.',
          '**Mukhyamantri Kanya Utthan Yojana:** A cradle-to-graduation conditional cash-transfer scheme aimed at ending female foeticide, preventing child marriage and promoting girls’ higher education — providing stage-wise financial assistance from birth, immunisation, school uniforms and sanitary napkins up to **₹25,000** for unmarried girls passing Class 12 and **₹50,000** upon completing graduation (irrespective of marital status).'
        ] },
        { t: 'callout', kind: 'mistake', title: 'Frequent Mistake: Highest Density vs Highest Population', text: 'In Census 2011, **Patna** has Bihar’s highest *total population* (~58.38 lakh), whereas **Sheohar** has Bihar’s highest *population density* (**1,880 persons/km^{2}**). Likewise, **West Champaran** is largest by *area*, while **Sheohar** is smallest by *area*.' },
        { t: 'example', n: '3.1', level: 1, title: 'Verifying Bihar’s Census 2011 literacy gap and density rank', problem: 'Using Census 2011 Bihar data (overall literacy 61.80%, male 71.20%, female 51.50%, population ~10.41 crore, area 94,163 km^{2}), compute: (a) the male–female literacy gap in percentage points, and (b) verify the state’s approximate population density.', recognise: 'Literacy gap = Male % − Female %; Density = Total Population / Area.', method: 'Subtract 51.50 from 71.20, and divide 104,099,452 by 94,163.', steps: [
          'Male–female literacy gap = 71.20% − 51.50% = **19.70 percentage points**.',
          'Population density = 10,40,99,452 / 94,163 ≈ **1,105.5**, officially rounded to **1,106 persons/km^{2}**.',
          'At 1,106/km^{2}, Bihar ranks **1st among all Indian states** (ahead of West Bengal at 1,028/km^{2} and Kerala at 860/km^{2}).'
        ], answer: 'Literacy gap = 19.70 percentage points; density = 1,106 persons/km^{2} (1st among Indian states).', verify: 'Note that Union Territories like Delhi (11,320/km^{2}) are higher, so read carefully whether a question says "states" or "states and UTs".' },
        { t: 'example', n: '3.2', level: 2, title: 'Distinguishing Saat Nischay Part 1 vs Part 2 initiatives', problem: 'Identify which of these four initiatives belongs to Saat Nischay Part 2 (not Part 1): (A) Har Ghar Nal Ka Jal, (B) Har Ghar Bijli, (C) Har Khet Tak Sinchai Ka Pani, (D) Aarakshit Rozgar Mahilaon Ka Adhikar.', recognise: 'Part 1 focused on basic household utilities (bijli, nal-jal, gali-naali, shauchalaya) and 35% women’s job reservation; Part 2 shifted to farm irrigation, solar street lights, waste management and entrepreneurship.', method: 'Check each option against the 7 resolves of Part 1 and Part 2.', steps: [
          '(A) Har Ghar Nal Ka Jal → Part 1 (Resolve 4).',
          '(B) Har Ghar Bijli → Part 1 (Resolve 3).',
          '(D) Aarakshit Rozgar Mahilaon Ka Adhikar → Part 1 (Resolve 2).',
          '(C) **Har Khet Tak Sinchai Ka Pani** → **Part 2** (Resolve 3).'
        ], answer: '(C) Har Khet Tak Sinchai Ka Pani belongs to Saat Nischay Part 2.', verify: 'Think of the progression: Part 1 brought water to every home (*Har Ghar Nal Ka Jal*); Part 2 took water to every field (*Har Khet Tak Sinchai Ka Pani*).' },
        { t: 'hinglish', text: '**Hinglish recap:** Census 2011 ke 5 golden numbers ratt lo — Population **10.41 crore**, Density **1,106/km^{2}** (sabhi rajyon mein number 1), Literacy **61.8%** (Rohtas sabse zyada, Purnia sabse kam), Sex Ratio **918** (Gopalganj 1,021 sabse zyada, Munger 876 sabse kam). GI tags mein **Mithila Makhana** aur **Shahi Litchi**, aur schemes mein **Saat Nischay 1 & 2**, **JEEViKA** (mahila SHGs), **Jal-Jeevan-Hariyali** (2019), aur **Kanya Utthan** (graduation par ₹50,000) exam ke favourite sawal hain.' }
      ]
    },
    {
      id: 't4',
      title: '4. Indian Polity: Constitution, Preamble, Rights, DPSP, Duties, Parliament, Judiciary & Panchayati Raj',
      level: 1,
      blocks: [
        { t: 'p', text: 'Indian Polity is one of the cleanest, most logical sections of General Studies because every answer maps directly to a Constitutional Part, Article, Schedule or Amendment. Unlike open-ended history questions, polity rewards precision: knowing the exact difference between **26 November 1949** and **26 January 1950**, between **Article 32** and **Article 226**, or between the **42nd**, **44th**, **73rd** and **86th Amendments** guarantees full marks.' },
        { t: 'h', text: 'Making of the Constitution & The Preamble' },
        { t: 'p', text: 'The **Constituent Assembly** was constituted in November 1946 under the **Cabinet Mission Plan**. Its first meeting took place on **9 December 1946**, with **Dr. Sachchidananda Sinha** (from Bihar) serving as temporary President. On **11 December 1946**, **Dr. Rajendra Prasad** was elected permanent President, and on **13 December 1946**, Jawaharlal Nehru moved the **Objectives Resolution** (which later shaped the Preamble). The **Drafting Committee** (7 members) was chaired by **Dr. B.R. Ambedkar**. After **2 years, 11 months and 18 days**, the Constitution was **adopted on 26 November 1949** (celebrated as Constitution Day / *Samvidhan Diwas*) and **enforced on 26 January 1950** (Republic Day, chosen to honour the 1930 *Purna Swaraj* declaration).' },
        { t: 'p', text: 'The **Preamble** declares India a **Sovereign, Socialist, Secular, Democratic, Republic** securing Justice (social, economic, political), Liberty, Equality and Fraternity. The Preamble has been amended **only once** — by the **42nd Constitutional Amendment Act, 1976**, which inserted three words: **Socialist**, **Secular**, and **Integrity**. In the landmark *Kesavananda Bharati v. State of Kerala* (1973) judgment, the Supreme Court held that the Preamble is an integral part of the Constitution and established the **Basic Structure Doctrine**: Parliament can amend the Constitution under Article 368, but cannot destroy its basic structure.' },
        { t: 'svg', svg: politySvg, title: 'Core architecture of the Indian Constitution', caption: 'Fundamental Rights (Part III) are enforceable in courts; DPSP (Part IV) and Fundamental Duties (Part IVA) guide state policy and citizen conduct.' },
        { t: 'h', text: 'Fundamental Rights (Part III), DPSP (Part IV) and Fundamental Duties (Part IVA)' },
        { t: 'p', text: 'Originally the Constitution provided seven Fundamental Rights, but the **44th Amendment Act (1978)** deleted the **Right to Property** (Art 31) as a Fundamental Right and placed it as a legal/constitutional right under **Article 300A**. Today, **Part III (Articles 12–35)** guarantees **6 Fundamental Rights** (borrowed from the USA):' },
        { t: 'list', items: [
          '**1. Right to Equality (Articles 14–18):** Equality before law (Art 14), no discrimination on religion/race/caste/sex/place of birth (Art 15), equality of opportunity in public employment (Art 16), **abolition of untouchability (Art 17)**, abolition of titles (Art 18).',
          '**2. Right to Freedom (Articles 19–22):** Six freedoms under Art 19 (speech, assembly, association, movement, residence, profession), protection in conviction (Art 20), **Right to Life and Personal Liberty (Art 21)**, **Right to Education for ages 6–14 (Art 21A, added by 86th Amendment 2002)**, protection against arrest and detention (Art 22). Note: Art 20 and Art 21 can **never** be suspended even during a National Emergency.',
          '**3. Right against Exploitation (Articles 23–24):** Prohibition of human trafficking and forced labour/*begar* (Art 23); prohibition of child labour below **14 years** in hazardous factories/mines (Art 24).',
          '**4. Right to Freedom of Religion (Articles 25–28):** Freedom of conscience, managing religious affairs, no compulsory tax for religion, no religious instruction in state-funded schools.',
          '**5. Cultural and Educational Rights (Articles 29–30):** Protection of minorities’ language, script and culture (Art 29) and their right to establish and administer educational institutions (Art 30).',
          '**6. Right to Constitutional Remedies (Article 32):** Called the **"Heart and Soul of the Constitution"** by Dr. B.R. Ambedkar. Empowers citizens to move the Supreme Court directly for **5 writs**: *Habeas Corpus* (produce the body — against illegal detention), *Mandamus* (we command — to a public official to perform a duty), *Prohibition* (higher court stops lower court exceeding jurisdiction), *Certiorari* (quash an order of a lower court/tribunal), and *Quo Warranto* (by what authority — challenges illegal holding of a public office).'
        ] },
        { t: 'p', text: '**Directive Principles of State Policy — DPSP (Part IV, Articles 36–51)** are borrowed from **Ireland** and aim to build a welfare state. They are **non-justiciable** (not directly enforceable by courts) but fundamental in governance. High-yield Articles: **Art 39A** (equal justice & free legal aid), **Art 40** (organisation of **Village Panchayats**), **Art 44** (**Uniform Civil Code**), **Art 45** (early childhood care below age 6), **Art 48A** (environment & wildlife protection), **Art 50** (separation of judiciary from executive), and **Art 51** (international peace). **Fundamental Duties (Part IVA, Article 51A)** were borrowed from the **USSR** on the recommendation of the **Swaran Singh Committee** and added via the **42nd Amendment Act (1976)** (initially 10 duties). The **11th Fundamental Duty** — requiring parents/guardians to provide educational opportunities to children aged 6–14 — was added by the **86th Amendment Act (2002)**.' },
        { t: 'h', text: 'Union Parliament, Executive, Judiciary and Panchayati Raj' },
        { t: 'table', title: 'Union Parliament, Executive, Judiciary & Local Self-Government at a Glance', head: ['Institution', 'Key Articles & Composition', 'Tenure / Min Age', 'High-Yield Constitutional Rules'], rows: [
          ['Lok Sabha (Lower House)', 'Art 81; max 550 (530 states + 20 UTs; Anglo-Indian nomination ended by 104th Amend), current 543', '5 years | Min age **25**', '**Money Bill (Art 110)** can be introduced *only* in Lok Sabha with President’s prior recommendation; **Speaker** certifies a Money Bill; Council of Ministers is collectively responsible *only* to Lok Sabha (Art 75).'],
          ['Rajya Sabha (Upper House)', 'Art 80; max 250 (238 states/UTs + 12 President-nominated)', 'Permanent (1/3 retire every 2 yrs, 6-yr term) | Min age **30**', 'Vice-President is ex-officio Chairman; can delay a Money Bill for max **14 days** (cannot reject/amend it); can create All-India Services (Art 312).'],
          ['President & Prime Minister', 'President: Art 52 (head of state, elected by Electoral College of elected MPs & MLAs); PM: Art 74–75 (head of govt)', 'President: 5 yrs | Min age **35**', 'President’s **Ordinance power (Art 123)**, **Pardoning power (Art 72)**, **Joint Sitting of Parliament (Art 108)** summoned by President & presided over by **Lok Sabha Speaker** (not for Money Bills or Constitutional Amendment Bills).'],
          ['Supreme Court & High Courts', 'SC: Art 124 (CJI + 33 judges); HCs: Art 214 (Patna High Court est. **1916**)', 'Retirement: SC **65 yrs**, HC **62 yrs**', 'SC issues writs under **Art 32** (for Fundamental Rights only); HCs issue writs under **Art 226** (for Fundamental Rights *and* other legal rights — wider writ jurisdiction).'],
          ['Panchayati Raj (73rd Amend, 1992)', 'Part IX (Art 243–243O), **11th Schedule (29 subjects)**; enforced 24 April 1993', '5 yrs | Min age **21**', '**3-tier system**: Gram Panchayat (village), Panchayat Samiti (block), Zila Parishad (district); 1/3rd seats reserved for women nationally (**Bihar grants 50% women’s reservation** in PRIs).']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Rights, DPSP and Duties as a School Contract', text: 'Think of **Fundamental Rights** as enforceable student guarantees (if violated, you can walk straight to the Principal/Court under Art 32). **DPSP** is the school’s long-term vision manifesto (build better labs, free meals, clean campus as funds allow). **Fundamental Duties** are the student code of conduct (respect the flag, protect school property, care for the environment).' },
        { t: 'callout', kind: 'exam', title: 'Four Constitutional Amendments You Must Never Forget', text: '**42nd (1976, Mini-Constitution):** Added Socialist, Secular, Integrity to Preamble + 10 Fundamental Duties (Art 51A). **44th (1978):** Moved Right to Property to Art 300A; replaced "internal disturbance" with "armed rebellion" for Art 352 Emergency. **73rd (1992):** Constitutional status to Panchayati Raj (11th Schedule). **86th (2002):** Added Art 21A (Right to Education) and the 11th Fundamental Duty.' },
        { t: 'example', n: '4.1', level: 2, title: 'Applying Money Bill (Art 110) and Writ (Art 32 vs 226) rules', problem: 'Suppose the Lok Sabha passes a Money Bill certified by the Speaker and sends it to the Rajya Sabha. The Rajya Sabha holds the bill for 20 days without returning it. What is the constitutional status of the bill? Also, if a citizen’s statutory (non-Fundamental) legal right is violated, should they approach the Supreme Court under Art 32 or the High Court under Art 226?', recognise: 'Apply Art 110/109 (14-day limit for Rajya Sabha on Money Bills) and compare Art 32 vs Art 226 writ scope.', method: 'Check the 14-day rule first, then compare SC vs HC writ jurisdiction.', steps: [
          'Under **Article 109**, the Rajya Sabha must return a Money Bill within **14 days**. Since 20 days have elapsed, the bill is **deemed to have been passed by both Houses** in the form originally passed by the Lok Sabha.',
          'Under **Article 32**, the Supreme Court can issue writs *only* for enforcing Fundamental Rights. Under **Article 226**, a **High Court** can issue writs for Fundamental Rights as well as "for any other purpose" (ordinary legal/statutory rights).'
        ], answer: 'The Money Bill is deemed passed after 14 days; the citizen should approach the **High Court under Article 226**.', verify: 'There is no Joint Sitting (Art 108) for a Money Bill because the Lok Sabha has overriding authority.' },
        { t: 'example', n: '4.2', level: 1, title: 'Checking minimum age eligibility across Indian constitutional offices', problem: 'A 28-year-old Indian citizen wants to contest elections. Which of the following offices is the citizen legally eligible to contest right now: (A) Gram Panchayat Mukhiya, (B) Lok Sabha MP, (C) Rajya Sabha MP, (D) President of India?', recognise: 'Compare age 28 against constitutional minimum ages: PRI = 21, Lok Sabha/Vidhan Sabha = 25, Rajya Sabha/Vidhan Parishad = 30, President/VP/Governor = 35.', method: 'Check each office threshold against 28.', steps: [
          'Gram Panchayat (min 21) → 28 ≥ 21 → **Eligible**.',
          'Lok Sabha MP (min 25) → 28 ≥ 25 → **Eligible**.',
          'Rajya Sabha MP (min 30) → 28 < 30 → Not eligible.',
          'President of India (min 35) → 28 < 35 → Not eligible.'
        ], answer: 'Eligible for **(A) Gram Panchayat** and **(B) Lok Sabha MP** only.', verify: 'Remember the clean ladder: **21** (Panchayat/Municipality) → **25** (LS/MLA) → **30** (RS/MLC) → **35** (President/VP/Governor).' },
        { t: 'hinglish', text: '**Hinglish recap:** Polity mein 4 pillars pakke kar lo — **Preamble** (42nd Amend 1976: Socialist, Secular, Integrity), **Fundamental Rights** (Part III, Art 12–35, 6 adhikar, Art 32 = 5 writs), **DPSP** (Part IV, Art 36–51, Ireland se, non-justiciable), aur **Fundamental Duties** (Art 51A, 11 duties — 10 aaye 42nd se, 11th aaya 86th se). **Money Bill (Art 110)** sirf Lok Sabha mein aata hai aur Rajya Sabha use sirf **14 din** rok sakti hai!' }
      ]
    },
    {
      id: 't5',
      title: '5. Indian History & the National Movement: Indus Valley to Independence (1947)',
      level: 2,
      blocks: [
        { t: 'p', text: 'General Studies papers in STET and BPSC TRE span three classical eras — **Ancient**, **Medieval**, and **Modern India** — with the heaviest weightage (often 50%–60% of history questions) on the **Indian National Movement (1857–1947)**. Mastering the core anchor facts of each era and locking down the exact sequence of nationalist movements lets you solve both direct recall and chronological ordering MCQs effortlessly.' },
        { t: 'h', text: 'Ancient India: Indus Valley, Vedic Age, Buddhism and Jainism' },
        { t: 'list', items: [
          '**Indus Valley Civilization (c. 2500–1750 BCE):** A Bronze Age urban civilisation discovered at **Harappa** (Ravi river, Daya Ram Sahni, 1921) and **Mohenjo-daro** (Indus river, R.D. Banerji, 1922). Distinguished by grid-pattern streets, burnt-brick houses, covered underground drainage, the **Great Bath** and Great Granary (Mohenjo-daro), the **dockyard at Lothal** (Gujarat), **ploughed field at Kalibangan** (Rajasthan), water reservoirs at **Dholavira** (UNESCO site), and Pashupati seals. Harappans knew copper, bronze, gold and silver, but **did not use iron**.',
          '**Vedic Age (c. 1500–600 BCE):** Composed in Sanskrit. The **Rigveda** (oldest, 10 mandalas, 1,028 hymns, contains the *Gayatri Mantra* in Mandala 3) reflects a pastoral Early Vedic society with tribal assemblies (**Sabha** and **Samiti**). The **Later Vedic** period (Samaveda — music, Yajurveda — rituals, Atharvaveda — charms/medicine, plus **Upanishads** — philosophical texts including *Satyameva Jayate* from **Mundaka Upanishad**) saw the spread of **iron** (*Shyama Ayas*), settled agriculture in the Ganga plains, and the rigidification of the four-fold *Varna* system.',
          '**Buddhism:** Founded by **Siddhartha Gautama (Buddha)**, born at **Lumbini** (Nepal, 563 BCE), attained enlightenment (*Nirvana*) under the Bodhi tree at **Bodh Gaya** (Bihar), delivered his first sermon (*Dharmachakrapravartana*) at **Sarnath** (near Varanasi), and attained *Mahaparinirvana* at **Kushinagar** (UP). Core teachings: **Four Noble Truths**, **Eightfold Path** (*Ashtangika Marga*), Middle Path, and rejection of caste/Vedic rituals. Early scriptures (**Tripitaka**: Vinaya, Sutta, Abhidhamma) were written in **Pali**.',
          '**Jainism:** Led by 24 *Tirthankaras* (1st **Rishabhadeva**, 23rd **Parshvanatha**, 24th **Vardhamana Mahavira**, born at **Kundagrama near Vaishali** in Bihar, attained *Kaivalya* at Jambhikagrama, and *Nirvana* at **Pavapuri** in Nalanda). Core teachings: **Triratna** (Right Faith, Right Knowledge, Right Conduct), five vows (*Ahimsa*, *Satya*, *Asteya*, *Aparigraha*, *Brahmacharya*), and **Anekantavada** (non-absolutism). Early texts (*Agamas*) were written in **Prakrit**.'
        ] },
        { t: 'h', text: 'Medieval India: Delhi Sultanate (1206–1526) and the Mughal Empire (1526–1857)' },
        { t: 'p', text: 'The **Delhi Sultanate (1206–1526)** comprised five successive dynasties: **Slave/Mamluk** (Qutb-ud-din Aibak — started Qutb Minar; Iltutmish — *Iqta* system, *Turkan-i-Chahalgani*, silver *Tanka*; **Razia Sultan** — first female Muslim ruler of Delhi; Balban — *Sijdah* & *Paibos*), **Khilji** (**Alauddin Khilji** — strict market price controls, *Dagh* horse-branding and *Chehra* soldier rolls), **Tughlaq** (Muhammad bin Tughlaq — token currency & capital shift to Daulatabad; Firoz Shah Tughlaq — canals and welfare bureaus), **Sayyid**, and **Lodi** (Sikandar Lodi founded Agra; Ibrahim Lodi defeated at the **First Battle of Panipat, 1526**).' },
        { t: 'p', text: 'The **Mughal Empire** began when **Babur** defeated Ibrahim Lodi at **Panipat (1526)** using artillery and *Tulughma* tactics. **Akbar** (1556–1605) consolidated the empire after the **Second Battle of Panipat (1556)**, introduced the **Mansabdari** military-civil ranking system, abolished *Jizya* (1564), built Fatehpur Sikri, and promoted religious harmony (*Sulh-i-Kul* and *Din-i-Ilahi*), supported by his revenue minister **Raja Todar Mal** (*Zabt/Dahsala* system). **Jahangir** patronised Mughal painting; **Shah Jahan** ushered in the golden age of architecture (Taj Mahal, Red Fort, Jama Masjid); and **Aurangzeb** expanded the empire to its maximum territorial extent before overextension weakened central authority.' },
        { t: 'h', text: 'The Indian National Movement (1857–1947)' },
        { t: 'svg', svg: freedomSvg, title: 'Indian National Movement timeline (1857–1947)', caption: 'Highlighted milestones (1857, 1917, 1942) mark pivotal moments where Bihar played a defining national role.' },
        { t: 'table', title: 'Landmark Phases of the Indian National Movement (1857–1947)', head: ['Year & Event', 'Key Leaders / Architects', 'Trigger & Core Outcome'], rows: [
          ['**1857 Revolt**', 'Mangal Pandey (Barrackpore), Bahadur Shah Zafar, Rani Lakshmibai (Jhansi), Nana Saheb & Tatya Tope (Kanpur), Begum Hazrat Mahal (Lucknow), **Kunwar Singh (Bihar)**', 'Began **10 May 1857** at Meerut over greased cartridges & annexation policies (Doctrine of Lapse). Ended East India Company rule via **Government of India Act 1858** (Crown rule & Viceroy).'],
          ['**1885 INC Founded**', 'A.O. Hume (founder), **W.C. Bonnerjee** (1st President), Dadabhai Naoroji', 'First session at Gokuldas Tejpal Sanskrit College, **Bombay** (72 delegates). Split into Moderates & Extremists at **Surat (1907)**, reunited at **Lucknow (1916)**.'],
          ['**1905 Swadeshi Movement**', 'Bal Gangadhar Tilak, Bipin Chandra Pal, Lala Lajpat Rai (**Lal–Bal–Pal**), Surendranath Banerjee', 'Triggered by **Lord Curzon’s Partition of Bengal (16 Oct 1905)**. Mass boycott of British goods, promotion of Indian industries & national schools; partition annulled in 1911.'],
          ['**1920–22 Non-Cooperation**', 'Mahatma Gandhi, Ali Brothers (Khilafat), C.R. Das, Motilal Nehru', 'Followed the **Rowlatt Act (1919)** and **Jallianwala Bagh Massacre (13 April 1919)**. Boycott of courts, colleges and foreign cloth; abruptly withdrawn by Gandhi after **Chauri Chaura (Feb 1922)**.'],
          ['**1930 Civil Disobedience / Dandi March**', 'Mahatma Gandhi, Sarojini Naidu, Khan Abdul Ghaffar Khan (Frontier Gandhi)', 'After **Lahore Session (1929)** declared *Purna Swaraj*, Gandhi marched **240 miles** from Sabarmati Ashram to **Dandi (12 March – 6 April 1930)** to break the Salt Law; led to Gandhi–Irwin Pact (1931).'],
          ['**1942 Quit India Movement**', 'Mahatma Gandhi ("Do or Die"), Aruna Asaf Ali, Usha Mehta (underground radio), **Jayaprakash Narayan**', 'Launched on **8 August 1942** at Gowalia Tank, Bombay after failure of the Cripps Mission. Leaderless mass uprising with parallel governments at Ballia, Tamluk and Satara.'],
          ['**1947 Independence**', 'Subhas Chandra Bose (INA/Azad Hind), Nehru, Patel, Gandhi, Mountbatten', 'Cabinet Mission (1946) → **Mountbatten Plan (3 June 1947)** → **Indian Independence Act 1947** → Independence on **15 August 1947** (with Partition).']
        ] },
        { t: 'callout', kind: 'recognise', title: 'Recognising the Four Phases of the Freedom Struggle', text: 'When a question asks for chronological order, mentally place events into four buckets: **(1) Pre-INC & Early Moderate (1857–1904)**, **(2) Extremist & Revolutionary (1905–1918)**, **(3) Gandhian Mass Movements (1919–1942: NCM 1920 → CDM 1930 → QIM 1942)**, and **(4) Transfer of Power (1945–1947: Wavell → Cabinet Mission → Mountbatten)**.' },
        { t: 'example', n: '5.1', level: 2, title: 'Chronological ordering of Modern Indian National Movement events', problem: 'Arrange the following five events in exact chronological order: (1) Jallianwala Bagh Massacre, (2) Partition of Bengal, (3) Dandi March, (4) Chauri Chaura incident, (5) Quit India Resolution.', recognise: 'Assign exact years to each landmark event.', method: '1905 → 1919 → 1922 → 1930 → 1942.', steps: [
          '(2) Partition of Bengal by Lord Curzon — **1905**.',
          '(1) Jallianwala Bagh Massacre, Amritsar — **13 April 1919**.',
          '(4) Chauri Chaura incident (Gorakhpur, leading to suspension of NCM) — **February 1922**.',
          '(3) Dandi March (Salt Satyagraha) — **12 March to 6 April 1930**.',
          '(5) Quit India Resolution ("Do or Die") — **8 August 1942**.'
        ], answer: 'Correct order: 2 → 1 → 4 → 3 → 5.', verify: 'Notice the gap between Gandhi’s three major pan-India movements: 1920 (NCM), 1930 (CDM), 1942 (Quit India).' },
        { t: 'hinglish', text: '**Hinglish recap:** Ancient India mein **IVC** (Lothal dockyard, iron nahi tha), **Buddhism** (Lumbini–Bodh Gaya–Sarnath–Kushinagar, Pali) aur **Jainism** (Mahavira Vaishali–Pavapuri, Prakrit) pakke karo. Modern India mein **1857** → **1885 INC** → **1905 Swadeshi** → **1919 Jallianwala Bagh** → **1920 Non-Cooperation** → **1930 Dandi March** → **1942 Quit India** → **1947 Azadi** — yeh poori timeline sequence mein yaad rakhna har exam mein 3–4 sawal seedha dilata hai.' }
      ]
    },
    {
      id: 't6',
      title: '6. Indian & World Geography Basics: Physiography, Rivers, Monsoon, Soils, Crops, IST and Atmosphere',
      level: 2,
      blocks: [
        { t: 'p', text: 'Geography questions in STET and BPSC TRE reward visual understanding rather than rote memorisation. Once you picture India’s three great physiographic blocks — the young **Himalayan fold mountains** in the north, the fertile **Northern Plains** in the middle, and the ancient **Peninsular Plateau** flanked by the **Western and Eastern Ghats** in the south — rivers, monsoon rainfall, soil belts and crop seasons all fall into place logically.' },
        { t: 'h', text: 'Physiographic Divisions of India & Himalayan vs Peninsular Rivers' },
        { t: 'list', items: [
          '**The Himalayas:** Young fold mountains formed by the collision of the Indian and Eurasian tectonic plates. Structured in three parallel longitudinal ranges from north to south: **Himadri (Greater Himalayas)** (highest peaks — Mount Everest 8,848.86 m in Nepal, Kanchenjunga 8,586 m in India), **Himachal (Lesser Himalayas)** (Pir Panjal, Dhauladhar, hill stations Shimla/Mussoorie), and **Shiwaliks (Outer Himalayas)** (foothills with flat longitudinal valleys called *Duns*, e.g. Dehradun). North of Himadri lie the **Trans-Himalayas** (Karakoram — K2/Godwin Austen 8,611 m, Ladakh, Zaskar).',
          '**The Northern Plains:** Formed by alluvial deposits of the **Indus, Ganga and Brahmaputra** rivers. From the Himalayan foothills southward, relief shifts through four belts: **Bhabar** (coarse pebbles where streams disappear underground), **Terai** (wet marshy re-emergence zone), **Bhangar** (older elevated alluvium), and **Khadar** (new flood-plain alluvium).',
          '**The Peninsular Plateau & Ghats:** India’s oldest, geologically stable landmass (part of ancient Gondwanaland), divided into the **Central Highlands** (Malwa, Bundelkhand, Chotanagpur) and the **Deccan Plateau** (volcanic basaltic Deccan Trap). The **Western Ghats (Sahyadri)** form a continuous, higher escarpment along the Arabian Sea (highest peak **Anamudi**, 2,695 m in Kerala; UNESCO biodiversity hotspot), whereas the **Eastern Ghats** are lower, discontinuous hills heavily eroded by east-flowing rivers (highest peak Jindhagada / Mahendragiri). Both Ghats meet at the **Nilgiri Hills** (Doda Betta).'
        ] },
        { t: 'table', title: 'Himalayan Rivers vs Peninsular Rivers', head: ['Feature', 'Himalayan Rivers', 'Peninsular Rivers'], rows: [
          ['Nature of Flow', '**Perennial** (fed by both Himalayan glaciers/snowmelt and monsoon rain)', '**Seasonal** (primarily rain-fed; sharp summer drop)'],
          ['Course & Landforms', 'Long courses, deep V-shaped gorges, meanders, **oxbow lakes**, vast deltas', 'Shorter, shallower, fixed courses over hard rock'],
          ['Major East-Flowing (Bay of Bengal)', 'Ganga (2,525 km), Brahmaputra (forms **Sundarbans Delta** with Ganga)', '**Mahanadi, Godavari ("Dakshin Ganga" / longest Peninsular river, 1,465 km), Krishna, Kaveri** — all form deltas'],
          ['Major West-Flowing (Arabian Sea)', 'Indus (with Jhelum, Chenab, Ravi, Beas, Sutlej)', '**Narmada** and **Tapi** (flow through **rift valleys** and form **estuaries**, not deltas)']
        ] },
        { t: 'h', text: 'Indian Monsoon, Major Soils and Cropping Seasons (Kharif, Rabi, Zaid)' },
        { t: 'p', text: 'India has a **tropical monsoon climate** driven by differential heating of land and sea and the seasonal shift of the **ITCZ** (Inter-Tropical Convergence Zone). The **Southwest Monsoon (June–September)** arrives around **1 June** in Kerala and splits into two branches: the **Arabian Sea branch** (brings heavy orographic rain to the windward Western Ghats while leaving the leeward Deccan rain-shadow dry) and the **Bay of Bengal branch** (strikes the Khasi Hills at **Mawsynram**, Meghalaya — the wettest place on Earth — before turning westward up the Ganga plain). During October–December, the **Retreating / Northeast Monsoon** picks up moisture over the Bay of Bengal and delivers vital winter rainfall to the **Coromandel Coast (Tamil Nadu)**. In winter (Dec–Feb), cyclonic **Western Disturbances** from the Mediterranean bring light rain to Punjab, Haryana and UP — essential for rabi wheat.' },
        { t: 'table', title: 'Major Indian Soils & Three Cropping Seasons', head: ['Soil / Season', 'Key Regions & Properties', 'Principal Crops'], rows: [
          ['**Alluvial Soil**', 'Northern Plains & coastal deltas (~40% of India); rich in potash, poor in nitrogen/phosphorus', 'Rice, wheat, sugarcane, maize, pulses'],
          ['**Black (Regur) Soil**', 'Deccan Trap (Maharashtra, MP, Gujarat); volcanic basaltic, **self-ploughing** (cracks when dry), high moisture retention', '**Cotton** (Black Cotton Soil), soybean, jowar'],
          ['**Red & Yellow Soil**', 'Crystalline igneous rocks of eastern/southern Deccan; red due to **iron oxide**', 'Millets, groundnut, pulses, tobacco'],
          ['**Laterite Soil**', 'High-temperature, heavy-rainfall areas (Western Ghats, Meghalaya); intense leaching, rich in iron/aluminium', 'Tea, coffee, **cashew**, rubber'],
          ['**Kharif** (Jun–Oct)', 'Sown with monsoon onset; harvested autumn', 'Rice (paddy), maize, cotton, jute, soybean, groundnut'],
          ['**Rabi** (Oct–Mar)', 'Sown in winter; harvested spring (needs cool growth + warm harvest)', 'Wheat, barley, gram, mustard, peas, linseed'],
          ['**Zaid** (Mar–Jun)', 'Short summer season between Rabi and Kharif', 'Watermelon, muskmelon, cucumber, vegetables, moong']
        ] },
        { t: 'h', text: 'Latitudes, Longitudes, IST (82.5°E) and Atmospheric Layers' },
        { t: 'p', text: '**Latitudes** are parallel east–west circles measuring distance north/south of the **Equator (0°)** (1° latitude ≈ 111 km). Key parallels: **Tropic of Cancer (23.5° N)** — passes through **8 Indian states** (*Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram*; note carefully: it does **NOT** pass through Bihar!) — and **Tropic of Capricorn (23.5° S)**. **Longitudes (Meridians)** run pole-to-pole from the **Prime Meridian (0° at Greenwich, London)**. Because Earth rotates **360° in 24 hours**, it turns **15° per hour**, or **1° every 4 minutes**. Moving east adds time; moving west subtracts time. **Indian Standard Time (IST)** is fixed at the **82°30′ E (82.5° E)** meridian passing near **Mirzapur (Prayagraj, UP)**, putting India exactly **+5 hours 30 minutes ahead of GMT/UTC**.' },
        { t: 'p', text: 'Earth’s atmosphere (78% Nitrogen, 21% Oxygen, 0.93% Argon, ~0.04% CO_{2}) is divided vertically into five layers (visualised alongside the ecological pyramid in Topic 9): **Troposphere** (0–18 km at Equator, 0–8 km at Poles; contains ~75% of air mass, **all weather phenomena**, temperature drops ~6.5 °C per km — normal lapse rate), **Stratosphere** (up to ~50 km; contains the protective **Ozone layer O_{3}** that absorbs UV radiation, temperature rises with height, calm air ideal for commercial jets), **Mesosphere** (50–80 km; **coldest layer**, burning up **meteors**), **Thermosphere** (80–400 km; contains the **Ionosphere** that reflects radio waves back to Earth and hosts auroras), and **Exosphere** (above 400 km, merging into space).' },
        { t: 'callout', kind: 'trap', title: 'Classic Exam Trap: Tropic of Cancer and Bihar', text: 'Students often assume the Tropic of Cancer (23.5° N) crosses Bihar because Bihar sits next to Jharkhand and West Bengal. **False!** After the 2000 bifurcation, the Tropic of Cancer passes through **Jharkhand** (near Ranchi), completely south of Bihar (Bihar starts at 24°20′ N).' },
        { t: 'example', n: '6.1', level: 1, title: 'IST Longitude Time Calculation (82.5° E) and East–West Time Lag', problem: '(a) Prove from Earth’s rotation rate why IST (82.5° E) is +5:30 ahead of GMT (0°). (b) If it is 12:00 noon at Greenwich (0°), what is the time in India? (c) Estimate the local solar time difference between eastern Arunachal Pradesh (~97° E) and western Gujarat (~68° E).', recognise: 'Earth rotates 360° in 24 hours → 15° = 1 hour → 1° = 4 minutes; East = Add (+), West = Subtract (−).', method: 'Multiply longitude difference in degrees by 4 minutes.', steps: [
          '(a) Longitude difference from GMT to IST = 82.5° − 0° = 82.5° East.',
          'Time difference = 82.5 × 4 minutes = **330 minutes** = 5 hours 30 minutes → **GMT +5:30**.',
          '(b) At 12:00 noon GMT, IST = 12:00 + 5 hr 30 min = **5:30 PM**.',
          '(c) Longitudinal span of India ≈ 97° E − 68° E = **29°** → 29 × 4 = **116 minutes** (1 hour 56 minutes, ~2 hours earlier sunrise in Arunachal Pradesh than Gujarat).'
        ], answer: 'IST = GMT +5:30 (5:30 PM when GMT is noon); Arunachal–Gujarat solar time lag ≈ 1 hr 56 min.', verify: 'Check reverse: 5.5 hours × 15°/hr = 82.5° E. Exact!' },
        { t: 'example', n: '6.2', level: 2, title: 'Classifying Indian rivers by flow direction and landform', problem: 'Among the four rivers {Godavari, Narmada, Mahanadi, Kaveri}, identify the odd one out based on drainage basin and coastal landform.', recognise: 'Check Arabian Sea (west-flowing, estuary) vs Bay of Bengal (east-flowing, delta).', method: 'Classify each river’s direction and mouth.', steps: [
          'Godavari, Mahanadi and Kaveri all flow **eastward** into the **Bay of Bengal** and build fertile **deltas**.',
          '**Narmada** originates at Amarkantak, flows **westward** through a **rift valley** between the Vindhya and Satpura ranges into the **Arabian Sea**, and forms an **estuary**.'
        ], answer: '**Narmada** is the odd one out (west-flowing rift-valley river forming an estuary).', verify: 'The other major west-flowing Peninsular river sharing this behaviour is the **Tapi (Tapti)**.' },
        { t: 'hinglish', text: '**Hinglish recap:** Geography mein 4 cheezein har paper mein aati hain — (1) **Narmada aur Tapi** west-flowing hain aur **estuary** banati hain (baaki Godavari/Krishna/Kaveri/Mahanadi east-flowing delta); (2) **Kharif** (June–Oct: rice, maize, cotton) vs **Rabi** (Oct–Mar: wheat, gram, mustard); (3) **IST = 82.5° E (+5:30 GMT)**, 1° = 4 minute, aur **Tropic of Cancer** Bihar se *nahi* guzarti; (4) **Ozone layer** **Stratosphere** mein aur saara mausam **Troposphere** mein hota hai!' }
      ]
    },
    {
      id: 't7',
      title: '7. Indian Economy Basics: GDP/GNP, Sectors, RBI Monetary Policy, Union Budget, GST, NITI Aayog & Unemployment',
      level: 2,
      blocks: [
        { t: 'p', text: 'Economics in STET and BPSC TRE focuses on clear definitions and policy mechanics rather than complex econometrics. If you understand **GDP vs GNP**, how **RBI** controls inflation using **Repo Rate, CRR and SLR**, how the **Union Budget** separates **Revenue vs Capital expenditure**, why **GST** was a landmark 101st Amendment reform, and how **disguised unemployment** differs from **cyclical or structural unemployment**, you will handle almost every economy question with ease.' },
        { t: 'h', text: 'National Income (GDP vs GNP) and Three Sectors of the Economy' },
        { t: 'p', text: '**Gross Domestic Product (GDP)** is the total monetary value of all *final* goods and services produced **within the domestic geographical boundaries** of a country during a financial year (1 April – 31 March in India), regardless of whether produced by Indian citizens or foreign companies operating in India. **Gross National Product (GNP)** measures output produced by a country’s **nationals (citizens)** anywhere in the world: `GNP = GDP + NFIA`, where **NFIA** (Net Factor Income from Abroad) = income earned by Indian nationals abroad minus income earned by foreigners inside India. Subtracting depreciation gives **NNP** (`NNP = GNP − Depreciation`), and **NNP at Factor Cost** is classically termed **National Income**. **Nominal GDP** is valued at current market prices (includes inflation), whereas **Real GDP** is adjusted to constant base-year prices to reflect true output growth.' },
        { t: 'list', items: [
          '**Primary Sector:** Direct extraction/use of natural resources — agriculture, forestry, fishing, animal husbandry, mining. Employs the largest share of India’s workforce (~40%–45%), though its share in GDP is under 20%.',
          '**Secondary Sector:** Processing raw materials into finished goods — manufacturing, construction, electricity/gas/water utilities.',
          '**Tertiary (Services) Sector:** Intangible services — IT, banking, insurance, transport, trade, tourism, education, healthcare. Contributes the **largest share (>50%) of India’s GDP**.'
        ] },
        { t: 'h', text: 'Reserve Bank of India (RBI) & Monetary Policy Tools' },
        { t: 'p', text: 'The **Reserve Bank of India (RBI)** — India’s central bank — was established on **1 April 1935** under the **RBI Act, 1934** (recommended by the **Hilton Young Commission**), nationalised on **1 January 1949**, and is headquartered in **Mumbai**. Monetary policy (controlling money supply, interest rates and inflation) is set by the 6-member **Monetary Policy Committee (MPC)** chaired by the RBI Governor, with a statutory inflation target of **4% ± 2% CPI** (2% to 6%).' },
        { t: 'table', title: 'Core RBI Monetary Policy Instruments', head: ['Instrument', 'Exact Meaning', 'Effect When RBI RAISES It (Dear Money)'], rows: [
          ['**Repo Rate**', 'Short-term interest rate at which **RBI lends to commercial banks** against government securities.', 'Borrowing becomes costlier → loans slow down → **money supply shrinks & inflation falls**.'],
          ['**Reverse Repo / SDF**', 'Rate at which **RBI absorbs excess liquidity** from commercial banks overnight.', 'Banks park more funds with RBI → less money for lending → liquidity tightens.'],
          ['**CRR (Cash Reserve Ratio)**', 'Minimum % of bank deposits (NDTL) banks must hold **as cash with RBI** (earns **zero interest**).', 'Less lendable cash left with banks → money supply contracts sharply.'],
          ['**SLR (Statutory Liquidity Ratio)**', 'Minimum % of NDTL banks must maintain **with themselves** in liquid assets (cash, gold, approved G-Secs).', 'Restricts commercial credit expansion; ensures bank solvency.'],
          ['**OMO (Open Market Operations)**', 'RBI buying or selling Government Securities (G-Secs) in the open market.', '**Selling** G-Secs absorbs cash (fights inflation); **Buying** G-Secs injects cash (boosts growth).']
        ] },
        { t: 'h', text: 'Fiscal Policy, Union Budget, GST, NITI Aayog, Five-Year Plans & Unemployment' },
        { t: 'p', text: 'While RBI runs *Monetary Policy*, the Government of India runs **Fiscal Policy** through taxation and public spending presented in the **Union Budget** (called the **Annual Financial Statement** under **Article 112** of the Constitution). Government spending splits into two categories: **Revenue Expenditure** is recurring operational spending that neither creates a physical/financial asset nor reduces liability (salaries, pensions, interest payments, subsidies, defence upkeep), whereas **Capital Expenditure (CapEx)** either creates durable productive assets (highways, railways, bridges, schools, hospitals) or reduces government debt. Three key deficits govern budget analysis: **Revenue Deficit** = `Revenue Expenditure − Revenue Receipts`; **Fiscal Deficit** = `Total Expenditure − Total Receipts (excluding borrowings)` (measures the government’s total borrowing requirement for the year); and **Primary Deficit** = `Fiscal Deficit − Interest Payments` (measures current-year borrowing excluding past debt interest).' },
        { t: 'list', items: [
          '**GST (Goods and Services Tax):** Enacted via the **101st Constitutional Amendment Act (2016)** and implemented on **1 July 2017** ("One Nation, One Tax"). It is a **destination-based, multi-stage indirect tax** replacing excise, VAT, service tax and octroi, with three components: **CGST** (Centre), **SGST** (State) for intra-state supply, and **IGST** for inter-state supply. Policy is decided by the **GST Council (Article 279A)** chaired by the Union Finance Minister.',
          '**NITI Aayog & Five-Year Plans:** India’s planned development ran across **12 Five-Year Plans** (1st FYP **1951–56**: Harrod–Domar model, agriculture & irrigation; 2nd FYP **1956–61**: **P.C. Mahalanobis** model, heavy industries; mid-1960s **Green Revolution** led by M.S. Swaminathan; 5th FYP: *Garibi Hatao*; **1991 LPG Reforms** — Liberalisation, Privatisation, Globalisation under PM P.V. Narasimha Rao & FM Dr. Manmohan Singh; 12th FYP **2012–17** was the last). On **1 January 2015**, the Planning Commission was replaced by **NITI Aayog** (*National Institution for Transforming India*) — a non-constitutional policy think tank fostering **cooperative federalism**, with the **Prime Minister as ex-officio Chairperson**.',
          '**Poverty & Unemployment Types:** Poverty is measured as **Absolute Poverty** (inability to meet basic minimum calorie/consumption threshold — Tendulkar & Rangarajan committees; NITI Aayog’s **Multidimensional Poverty Index** covering health, education & living standards) vs **Relative Poverty** (income inequality). Unemployment types frequently tested: **Disguised Unemployment** (more people working than needed, so **marginal productivity of extra workers is zero** — classic in Indian agriculture), **Seasonal Unemployment** (farm/tourism workers idle off-season), **Structural Unemployment** (skill mismatch due to technological/industrial shifts), **Frictional Unemployment** (temporary gap while switching jobs), and **Cyclical Unemployment** (caused by economic recession/downturn).'
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Memory Hook: Repo vs Reverse Repo & Primary Deficit', text: '**Repo** = Banks borrow from **R**BI (R = RBI lends). **Reverse Repo** = Money goes in *reverse* (banks park cash with RBI). For deficits: **Fiscal Deficit = Total Borrowing**; subtract **Interest Payments** from Fiscal Deficit to get **Primary Deficit**.' },
        { t: 'example', n: '7.1', level: 2, title: 'Computing GNP, Fiscal Deficit and Primary Deficit', problem: 'In a hypothetical economy: GDP = ₹200 lakh crore, income earned by citizens abroad = ₹4 lakh crore, income earned by foreigners inside the country = ₹7 lakh crore. In the government budget: Total Expenditure = ₹48 lakh crore, Total Non-Debt Receipts = ₹32 lakh crore, and Interest Payments = ₹11 lakh crore. Calculate: (a) GNP, (b) Fiscal Deficit, and (c) Primary Deficit.', recognise: 'Apply GNP = GDP + (Abroad − Foreigners inside); Fiscal Deficit = Total Exp − Non-Debt Receipts; Primary Deficit = Fiscal Deficit − Interest Payments.', method: 'Substitute exact values step-by-step.', steps: [
          'NFIA = ₹4 − ₹7 = **−₹3 lakh crore**.',
          '(a) GNP = GDP + NFIA = 200 + (−3) = **₹197 lakh crore**.',
          '(b) Fiscal Deficit = Total Expenditure − Total Non-Debt Receipts = 48 − 32 = **₹16 lakh crore**.',
          '(c) Primary Deficit = Fiscal Deficit − Interest Payments = 16 − 11 = **₹5 lakh crore**.'
        ], answer: 'GNP = ₹197 lakh crore; Fiscal Deficit = ₹16 lakh crore; Primary Deficit = ₹5 lakh crore.', verify: 'Check: Primary Deficit (5) + Interest Payments (11) = Fiscal Deficit (16). Exact!' },
        { t: 'example', n: '7.2', level: 1, title: 'Predicting the effect of an RBI monetary tightening move', problem: 'If consumer inflation (CPI) climbs above 6.5% and the RBI raises both the Repo Rate and CRR, what happens to commercial bank lending rates, money supply, and inflation?', recognise: 'Higher Repo Rate + Higher CRR = Contractionary ("Dear Money") monetary policy.', method: 'Trace the chain from RBI → commercial banks → borrowers → prices.', steps: [
          'Higher **CRR** locks up a larger fraction of bank deposits as idle cash with RBI, shrinking lendable funds.',
          'Higher **Repo Rate** raises banks’ cost of borrowing from RBI, so banks raise loan interest rates.',
          'Costlier loans reduce borrowing and spending, contracting **money supply** and cooling down **inflation**.'
        ], answer: 'Bank lending rates **rise**, money supply **decreases**, and inflation **moderates (falls)**.', verify: 'Notice the inverse link: **Higher Repo/CRR → Lower Money Supply → Lower Inflation**.' },
        { t: 'hinglish', text: '**Hinglish recap:** Economy ke 5 pakke sawal — (1) `GNP = GDP + NFIA`, aur India ki GDP mein sabse bada hissa **Tertiary (Services)** sector ka hai; (2) **RBI** (1 April 1935) mehangai rokne ke liye **Repo Rate aur CRR badhata hai**; (3) **Fiscal Deficit** = sarkaar ki kul udhaari (`Total Exp − Non-debt Receipts`), aur **Primary Deficit** = `Fiscal Deficit − Interest`; (4) **GST** = **101st Amendment**, **1 July 2017**, destination-based indirect tax; (5) Kheti mein **Disguised Unemployment** (chhipi berozgari) mein extra worker ki marginal productivity **zero** hoti hai.' }
      ]
    },
    {
      id: 't8',
      title: '8. General Science — Physics & Chemistry (School Level): Motion, Optics, Electricity, Acids, Alloys & Salts',
      level: 2,
      blocks: [
        { t: 'p', text: 'General Science (NCERT Classes 6–10 level) carries consistent, high-scoring weightage in both STET and BPSC TRE. In Physics and Chemistry, questions cluster tightly around six practical pillars: **SI units & Newton’s Laws**, **Work–Energy–Power**, **Mirrors, Lenses & Human Eye Defects**, **Ohm’s Law & Domestic Electricity**, **Sound**, and **Everyday Chemistry (pH, Metals, Alloys and Common Chemical Formulas)**.' },
        { t: 'h', text: 'Physics: SI Units, Newton’s Laws, Work, Energy, Power & Sound' },
        { t: 'p', text: 'The **International System of Units (SI)** rests on **7 base quantities**: length (**metre, m**), mass (**kilogram, kg**), time (**second, s**), electric current (**ampere, A**), thermodynamic temperature (**kelvin, K**), amount of substance (**mole, mol**), and luminous intensity (**candela, cd**). High-yield derived units: Force = **Newton (N)**, Work/Energy = **Joule (J)**, Power = **Watt (W)**, Pressure = **Pascal (Pa)**, Frequency = **Hertz (Hz)**, Charge = **Coulomb (C)**, Potential Difference = **Volt (V)**, Resistance = **Ohm (Ω)**, Power of a Lens = **Dioptre (D)**.' },
        { t: 'list', items: [
          '**Newton’s Three Laws of Motion:** **1st Law (Law of Inertia):** A body stays at rest or uniform motion unless acted on by an external unbalanced force (passengers lurch forward when a bus brakes suddenly; mass measures inertia). **2nd Law:** Force equals rate of change of momentum, `F = m a` (catching a cricket ball by pulling hands back increases time `t`, reducing impact force). **3rd Law:** Every action has an equal and opposite reaction acting on *two different bodies* (rocket propulsion, recoiling gun, swimming).',
          '**Work, Energy & Power:** `W = F s cos θ` (zero work when force is perpendicular to displacement, e.g., a coolie carrying a load horizontally on his head). **Kinetic Energy** `KE = ½ m v^{2}`; **Gravitational Potential Energy** `PE = m g h`; **Power** `P = W / t`. Commercial unit of electrical energy is **1 kilowatt-hour (1 kWh / 1 unit) = 3.6 × 10^{6} J**; **1 Horsepower (HP) = 746 W**.',
          '**Sound Waves:** Sound is a **longitudinal mechanical wave** requiring a material medium — it **cannot travel in a vacuum** (astronauts on the Moon use radio waves). Speed of sound is fastest in **solids > liquids > gases** (~343 m/s in air at 20 °C). Human audible range is **20 Hz to 20,000 Hz (20 kHz)**; below 20 Hz is **infrasonic** (elephants, earthquakes), above 20 kHz is **ultrasonic** (bats, **SONAR**, medical ultrasonography).'
        ] },
        { t: 'h', text: 'Optics (Mirrors, Lenses & Eye Defects) and Electricity' },
        { t: 'p', text: 'Spherical mirrors follow `1/f = 1/v + 1/u`, while thin lenses follow `1/f = 1/v − 1/u` and lens power `P = 1 / f` (with focal length `f` in **metres**, unit **Dioptre D**). A **Concave Mirror** (converging) forms magnified erect images when close and concentrates parallel rays — used in **shaving/makeup mirrors, dentist mirrors, vehicle headlights and solar furnaces**. A **Convex Mirror** (diverging) *always* forms a **virtual, erect and diminished** image with a wide field of view — ideal for **vehicle rear-view side mirrors**. For lenses, the roles reverse: a **Convex Lens** is converging (`f > 0, P > 0`) and corrects **Hypermetropia (far-sightedness)**, while a **Concave Lens** is diverging (`f < 0, P < 0`) and corrects **Myopia (near-sightedness)**. Old-age loss of lens flexibility (**Presbyopia**) is corrected with **bifocal lenses**.' },
        { t: 'svg', svg: opticsSvg, title: 'Myopia vs Hypermetropia and corrective lenses', caption: 'Myopia focuses light in front of the retina (fixed by a concave lens, P < 0); Hypermetropia focuses behind the retina (fixed by a convex lens, P > 0).' },
        { t: 'p', text: 'In **Electricity**, **Ohm’s Law** states `V = I R` (at constant temperature). Resistors in **Series** share the same current and add directly: `R_{eq} = R_{1} + R_{2} + …`. Resistors in **Parallel** share the same voltage (like household appliances!) and obey `1/R_{eq} = 1/R_{1} + 1/R_{2} + …`. Electric power is `P = V I = I^{2} R = V^{2} / R`, and **Joule’s Law of Heating** gives heat produced `H = I^{2} R t`. A safety **electric fuse** (tin–lead alloy) has **high resistance and low melting point** and is always wired in **series** on the live wire; a tungsten bulb filament has **high resistance and very high melting point** (~3,380 °C).' },
        { t: 'h', text: 'Chemistry: Acids/Bases/pH, Metals vs Non-Metals, Alloys & Common Chemical Names' },
        { t: 'p', text: 'The **pH scale (0–14)** measures `H^{+}` concentration: **pH < 7 is acidic** (turns blue litmus red; sour taste), **pH = 7 is neutral** (pure water), and **pH > 7 is basic/alkaline** (turns red litmus blue; bitter/soapy). Human blood is slightly alkaline (**pH 7.35–7.45**); acid rain has **pH < 5.6**. Natural acids tested often: Vinegar = **Acetic acid**, Lemon/Orange = **Citric acid**, Tamarind/Grapes = **Tartaric acid**, Tomato = **Oxalic acid**, Curd = **Lactic acid**, Ant/Nettle sting = **Formic (Methanoic) acid**, Gastric juice = **Hydrochloric acid (HCl)**. **Metals** are malleable, ductile, lustrous, sonorous conductors forming basic oxides, whereas **non-metals** are brittle insulators forming acidic oxides — watch the famous exam **exceptions**: **Mercury (Hg)** is the only liquid metal at room temp; **Bromine (Br)** is the only liquid non-metal; **Graphite** is a non-metal that conducts electricity; **Iodine** is a lustrous non-metal; **Sodium/Potassium** are soft metals cut with a knife and stored under kerosene.' },
        { t: 'table', title: 'Must-Memorise Alloys & Common Chemical Compounds', head: ['Common Name / Alloy', 'Chemical Name / Composition', 'Formula / Key Use'], rows: [
          ['**Brass**', 'Copper + Zinc (`Cu + Zn`)', 'Musical instruments, hardware, cartridges'],
          ['**Bronze**', 'Copper + Tin (`Cu + Sn`)', 'Statues, medals, bells, coins'],
          ['**Solder**', 'Lead + Tin (`Pb + Sn`)', 'Low melting point; joining electrical wires'],
          ['**Steel / Stainless Steel**', 'Steel: `Fe + C` | Stainless: `Fe + Cr + Ni + C`', 'Construction; Chromium prevents rusting'],
          ['**Baking Soda**', 'Sodium hydrogen carbonate (bicarbonate)', '`NaHCO_{3}` — baking, antacid, soda-acid fire extinguisher'],
          ['**Washing Soda**', 'Sodium carbonate decahydrate', '`Na_{2}CO_{3}·10H_{2}O` — removing permanent hardness of water, glass/soap'],
          ['**Bleaching Powder**', 'Calcium oxychloride', '`CaOCl_{2}` — disinfecting drinking water, bleaching cotton'],
          ['**Plaster of Paris (POP)**', 'Calcium sulphate hemihydrate', '`CaSO_{4}·½H_{2}O` — made by heating Gypsum (`CaSO_{4}·2H_{2}O`) at 373 K; casts & statues']
        ] },
        { t: 'example', n: '8.1', level: 2, title: 'Ohm’s Law, Parallel Circuit & Electrical Energy (kWh) Numerical', problem: 'Two resistors of `6 Ω` and `3 Ω` are connected in parallel across a `12 V` battery. Find: (a) equivalent resistance `R_{eq}`, (b) total current `I` drawn from the battery, (c) total power `P` consumed, and (d) energy consumed in **kWh** if the circuit runs for 5 hours.', recognise: 'Parallel formula `1/R_{eq} = 1/R_{1} + 1/R_{2}`, Ohm’s Law `I = V/R`, Power `P = VI`, Energy `E = P(kW) × t(h)`.', method: 'Compute `R_{eq}`, then `I`, then `P`, then convert W to kW and multiply by hours.', steps: [
          '(a) `1/R_{eq} = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2` → `R_{eq} = 2 Ω`.',
          '(b) `I = V / R_{eq} = 12 / 2 = 6 A`.',
          '(c) `P = V × I = 12 × 6 = 72 W = 0.072 kW`.',
          '(d) Energy `E = 0.072 kW × 5 h = 0.36 kWh` (which equals `0.36 × 3.6 × 10^{6} = 1.296 × 10^{6} J`).'
        ], answer: '`R_{eq} = 2 Ω`, `I = 6 A`, `P = 72 W`, Energy = `0.36 kWh`.', verify: 'Check branch currents: `I_{1} = 12/6 = 2 A`, `I_{2} = 12/3 = 4 A`; `2 + 4 = 6 A`. Exact!' },
        { t: 'example', n: '8.2', level: 1, title: 'Lens Power & Eye Defect Diagnostic Numerical', problem: 'An optician prescribes spectacles of power `−2.0 D` to Student A and `+2.5 D` to Student B. Identify the focal length (in cm), lens type, and eye defect for each student.', recognise: 'Use `f (in metres) = 1 / P`; negative power = concave lens = Myopia; positive power = convex lens = Hypermetropia.', method: 'Compute `1/P`, convert metres to cm (× 100), and match sign to lens/defect.', steps: [
          '**Student A (`P = −2.0 D`):** `f = 1 / (−2.0) = −0.5 m = −50 cm`. Negative sign → **Concave (diverging) lens** → corrects **Myopia** (near-sightedness).',
          '**Student B (`P = +2.5 D`):** `f = 1 / (+2.5) = +0.4 m = +40 cm`. Positive sign → **Convex (converging) lens** → corrects **Hypermetropia** (far-sightedness).'
        ], answer: 'Student A: `f = −50 cm`, Concave lens, Myopia. Student B: `f = +40 cm`, Convex lens, Hypermetropia.', verify: 'Check `1 / 0.4 = 2.5 D` and `1 / (−0.5) = −2.0 D`. Exact!' },
        { t: 'hinglish', text: '**Hinglish recap:** Physics mein **Myopia = Concave lens (−D)** aur **Hypermetropia = Convex lens (+D)**; gaadi ka side mirror **Convex mirror** aur headlight/dentist mirror **Concave mirror** hota hai. Electricity mein `V = IR`, `P = VI`, aur `1 kWh = 3.6 × 10^{6} J`. Chemistry mein **Brass (Cu+Zn)**, **Bronze (Cu+Sn)**, **Solder (Pb+Sn)** aur charo salts (**Baking `NaHCO_{3}`**, **Washing `Na_{2}CO_{3}·10H_{2}O`**, **Bleaching `CaOCl_{2}`**, **POP `CaSO_{4}·½H_{2}O`**) har exam mein pooche jaate hain!' }
      ]
    },
    {
      id: 't9',
      title: '9. General Science — Biology & Environment/Ecology: Cells, Human Body, Vitamins, Ecosystems & Environmental Acts',
      level: 2,
      blocks: [
        { t: 'p', text: 'Biology and Environment/Ecology together form the highest-frequency segment of General Science in Bihar STET Paper II and BPSC TRE. Questions reliably target four concrete areas: **Cell Organelles**, **Human Blood, Heart & Vitamin Deficiency Diseases**, **Photosynthesis & Ecological Energy Flow (10% Law)**, and **Biodiversity Conservation, Climate Treaties & Indian Environmental Acts**.' },
        { t: 'h', text: 'Cell Organelles & Photosynthesis' },
        { t: 'list', items: [
          '**Mitochondria:** Double-membraned **"Powerhouse of the cell"**; generates cellular energy as **ATP** (*Adenosine Triphosphate*) via aerobic respiration. Possesses its own circular DNA and ribosomes (semi-autonomous).',
          '**Ribosome:** Non-membranous **"Protein factory of the cell"** (site of protein synthesis / translation).',
          '**Lysosome:** Contains powerful hydrolytic digestive enzymes; called **"Suicidal bag of the cell"** because it digests worn-out organelles or bursts to destroy a damaged cell.',
          '**Chloroplast:** Present only in plant cells & algae; **"Kitchen of the cell"** containing green pigment **chlorophyll** (central metal atom: **Magnesium, Mg**). Also has its own DNA.',
          '**Nucleus, ER & Golgi:** **Nucleus** (discovered by Robert Brown) controls cellular activities and stores DNA; **Rough ER** (studded with ribosomes) makes proteins while **Smooth ER** synthesises lipids; **Golgi apparatus** packages and secretes materials.',
          '**Photosynthesis:** Green plants convert sunlight, `CO_{2}` and water into glucose and oxygen: `6 CO_{2} + 6 H_{2}O + light → C_{6}H_{12}O_{6} + 6 O_{2}` (in presence of chlorophyll). The **Light Reaction** occurs in the **grana/thylakoids** (splits water, releases `O_{2}`, makes ATP/NADPH); the **Dark Reaction (Calvin Cycle)** occurs in the **stroma** (fixes `CO_{2}` into glucose).'
        ] },
        { t: 'h', text: 'Human Systems: Blood Groups, Heart & Vitamins' },
        { t: 'p', text: 'Human blood consists of fluid **plasma** (~55%) and formed elements (~45%): **RBCs (Erythrocytes)** transport oxygen via iron-containing **haemoglobin** (lifespan ~120 days, no nucleus in mature mammalian RBCs), **WBCs (Leukocytes)** fight infections, and **Platelets (Thrombocytes)** initiate blood clotting (aided by Vitamin K and calcium). **ABO blood groups** were discovered by **Karl Landsteiner** (1900): **O− (O negative)** is the **Universal Donor** (lacks A, B and Rh antigens), and **AB+ (AB positive)** is the **Universal Recipient** (lacks anti-A, anti-B and anti-Rh antibodies). The **human heart** is a four-chambered muscular pump (**2 atria, 2 ventricles**) performing **double circulation** (pulmonary + systemic). **Arteries** carry blood *away* from the heart (oxygenated — **exception: Pulmonary Artery** carries deoxygenated blood to lungs); **Veins** carry blood *toward* the heart (deoxygenated — **exception: Pulmonary Vein** carries oxygenated blood from lungs to left atrium). Normal resting blood pressure is **120/80 mmHg**, measured by a **sphygmomanometer**.' },
        { t: 'table', title: 'Vitamins, Chemical Names & Deficiency Diseases (Guaranteed Exam Topic)', head: ['Vitamin & Solubility', 'Chemical Name', 'Deficiency Disease / Symptoms', 'Key Sources'], rows: [
          ['**Vitamin A** (Fat)', 'Retinol', '**Night blindness** (*Nyctalopia*), Xerophthalmia', 'Carrots, spinach, papaya, fish liver oil'],
          ['**Vitamin B_{1}** (Water)', 'Thiamine', '**Beriberi** (nerve/heart weakness)', 'Whole grains, pulses, nuts'],
          ['**Vitamin B_{3}** (Water)', 'Niacin', '**Pellagra** (3 Ds: dermatitis, diarrhoea, dementia)', 'Peanuts, meat, whole cereals'],
          ['**Vitamin B_{12}** (Water)', 'Cobalamin (contains **Cobalt**)', '**Pernicious anaemia**', 'Milk, eggs, meat, fish'],
          ['**Vitamin C** (Water)', 'Ascorbic Acid', '**Scurvy** (bleeding gums, slow healing)', 'Amla, lemon, orange, guava'],
          ['**Vitamin D** (Fat)', 'Calciferol', '**Rickets** (children), **Osteomalacia** (adults)', 'Sunlight on skin, fish oil, egg yolk'],
          ['**Vitamin E** (Fat)', 'Tocopherol', 'Reproductive/nerve & muscle weakness', 'Vegetable oils, almonds, sprouts'],
          ['**Vitamin K** (Fat)', 'Phylloquinone', '**Failure/delay of blood clotting** (haemorrhage)', 'Green leafy vegetables, gut bacteria']
        ] },
        { t: 'h', text: 'Ecosystems, 10% Energy Law, Climate Treaties & Indian Environmental Acts' },
        { t: 'p', text: 'An **ecosystem** integrates **biotic** (producers, consumers, decomposers) and **abiotic** (sunlight, water, soil, temperature) components. Energy flows **unidirectionally** from the Sun → **Producers** (green plants) → **Primary Consumers** (herbivores) → **Secondary Consumers** (small carnivores) → **Tertiary Consumers** (top carnivores). Under **Raymond Lindeman’s 10% Law (1942)**, only **10%** of the energy stored at one trophic level transfers to the next level; the remaining **90%** is lost as metabolic heat and respiration. Consequently, the **Pyramid of Energy is ALWAYS upright**, and food chains rarely exceed 4–5 trophic levels. Conversely, non-biodegradable toxins like **DDT** and **mercury** become *more* concentrated at higher trophic levels — a dangerous process called **Biomagnification**.' },
        { t: 'svg', svg: atmoEcoSvg, title: 'Atmospheric layers (left) and Lindeman’s 10% ecological energy pyramid (right)', caption: 'Stratospheric ozone shields life from UV rays; ecological energy drops by a factor of 10 at every trophic step.' },
        { t: 'list', items: [
          '**Biodiversity Conservation:** **In-situ** (conserving species in their natural habitat: National Parks, Wildlife Sanctuaries, Biosphere Reserves, Sacred Groves) vs **Ex-situ** (outside natural habitat: Zoos, Botanical Gardens, Seed/Gene Banks, Cryopreservation). India hosts **4 global Biodiversity Hotspots**: **Himalaya, Indo-Burma, Western Ghats**, and **Sundaland** (Nicobar Islands).',
          '**Greenhouse Gases & Climate Treaties:** Major greenhouse gases trapping outgoing infrared radiation are **Water vapour, `CO_{2}` (Carbon dioxide), `CH_{4}` (Methane), `N_{2}O` (Nitrous oxide)** and **CFCs/HFCs**. **Ozone depletion** in the stratosphere (measured in **Dobson Units**) is driven primarily by **CFCs** (chlorofluorocarbons) and is successfully curbed by the **Montreal Protocol (1987)** (World Ozone Day = **16 September**). Global climate treaties: **Kyoto Protocol (1997)** (binding GHG cuts for developed nations) and **Paris Agreement (2015, COP21)** (limit global warming well below **2 °C**, pursuing **1.5 °C** above pre-industrial levels). **Ramsar Convention (1971)** protects wetlands of international importance (World Wetlands Day = **2 February**).',
          '**Key Indian Environmental Acts & National Parks:** **Wildlife (Protection) Act, 1972** (statutory framework for protected areas, species schedules, and **Project Tiger 1973**); **Water Act (1974)**; **Forest (Conservation) Act (1980)**; **Air Act (1981)**; and **Environment (Protection) Act, 1986** (umbrella legislation enacted under Art 253 in the wake of the **1984 Bhopal Gas Tragedy** caused by **Methyl Isocyanate — MIC**). Iconic National Parks: **Jim Corbett** (Uttarakhand — India’s first NP, 1936), **Kaziranga** (Assam — one-horned rhinoceros), **Gir** (Gujarat — Asiatic lion), **Sundarbans** (West Bengal — Royal Bengal tiger & mangroves), **Keibul Lamjao** (Manipur — world’s only floating NP, Sangai deer), and **Valmiki** (West Champaran, Bihar).'
        ] },
        { t: 'callout', kind: 'mistake', title: 'Common Mistake: Fat-Soluble vs Water-Soluble Vitamins & Bhopal Gas', text: 'Only **A, D, E, K** are **fat-soluble** (remember **KEDA** — stored in liver/fat); **B-complex and C** are **water-soluble** (excreted in urine, must be taken daily). Also never confuse the 1984 Bhopal gas: it was **Methyl Isocyanate (`CH_{3}NCO`)**, *not* methyl isocyanide or cyanide.' },
        { t: 'example', n: '9.1', level: 1, title: 'Ecological 10% Energy Transfer Calculation (Forward & Reverse)', problem: '(a) In a grassland food chain `Grass → Grasshopper → Frog → Snake → Hawk`, if green grass captures **20,000 J** of chemical energy, how much energy reaches the **Hawk**? (b) In another food chain `Plants → Deer → Lion`, if the **Lion** receives **50 J** of energy, how much energy was available at the **Producer (Plants)** level?', recognise: 'Apply Lindeman’s 10% Law: divide by 10 for each upward trophic step; multiply by 10 for each downward step.', method: 'Count exact trophic steps carefully before dividing or multiplying.', steps: [
          '(a) Forward transfer (4 steps up from Grass to Hawk): Grass = `20,000 J` → Grasshopper (10%) = `2,000 J` → Frog (10%) = `200 J` → Snake (10%) = `20 J` → Hawk (10%) = **`2 J`**.',
          '(b) Reverse transfer (2 steps down from Lion to Plants): Lion = `50 J` → Deer = `50 × 10 = 500 J` → Plants = `500 × 10` = **`5,000 J`**.'
        ], answer: '(a) Hawk receives **2 J**; (b) Plants had **5,000 J**.', verify: 'Check (b) forward: 10% of 5,000 = 500 J (Deer); 10% of 500 = 50 J (Lion). Exact!' },
        { t: 'example', n: '9.2', level: 2, title: 'Diagnosing Vitamin Deficiencies and Cell Organelle Roles', problem: 'Match each clue to the exact biological answer: (1) Bleeding gums and poor wound healing, (2) Delayed blood clotting, (3) Site of ATP production with its own DNA, (4) Digests worn-out cell parts using hydrolytic enzymes.', recognise: 'Map clinical symptoms to Vitamins (C, K) and cellular functions to organelles (Mitochondria, Lysosome).', method: 'Check each of the four clues against standard NCERT Biology facts.', steps: [
          '(1) Bleeding gums = **Scurvy** → deficiency of **Vitamin C (Ascorbic acid)**.',
          '(2) Delayed blood clotting → deficiency of **Vitamin K (Phylloquinone)**.',
          '(3) ATP synthesis + own DNA → **Mitochondria** (powerhouse of the cell).',
          '(4) Hydrolytic digestion of cell waste → **Lysosome** (suicidal bag).'
        ], answer: '1–Vitamin C; 2–Vitamin K; 3–Mitochondria; 4–Lysosome.', verify: 'Remember: Vitamin C is water-soluble (lost easily on overcooking), while Vitamin K is fat-soluble.' },
        { t: 'hinglish', text: '**Hinglish recap:** Biology mein **Mitochondria (powerhouse)**, **Ribosome (protein)**, **Lysosome (suicidal bag)**, aur **Chloroplast (kitchen)** bilkul basic hain. **KEDA (Vitamins K, E, D, A)** fat-soluble aur **B, C** water-soluble — deficiency diseases (A-Night blindness, B_{1}-Beriberi, C-Scurvy, D-Rickets, K-Clotting) har exam mein aati hain. Environment mein **10% energy law**, **Montreal Protocol (1987 — Ozone/CFC)**, **Paris Agreement (2015)**, **WPA 1972** aur **EPA 1986** pakke kar lo!' }
      ]
    },
    {
      id: 't10',
      title: '10. Current Affairs Strategy & High-Yield STET/TRE Revision: 12-Month Tracker, GS Traps & Exam-Hall Playbook',
      level: 3,
      blocks: [
        { t: 'p', text: 'General Studies papers in Bihar STET Paper II and BPSC TRE typically combine **75%–80% static fundamentals** (covered in Topics 1–9) with **20%–25% recent current affairs** drawn from the **12 months immediately preceding the exam date**. Because current affairs change every exam cycle, you should never rely on outdated or unverified rumours — instead, build a disciplined, repeatable tracking system that locks down verified facts in 15–20 minutes a day while keeping your static core razor-sharp.' },
        { t: 'h', text: 'The 10-Bucket Last-12-Months Current Affairs Tracking Framework' },
        { t: 'p', text: 'Rather than reading random news feeds, maintain a single notebook (or digital sheet) divided into **10 exam-aligned buckets** covering the 12 months before your exam notification. Focus strictly on official, verifiable sources: **Press Information Bureau (PIB)**, **Bihar IPRD / Bihar Economic Survey & State Budget**, **Pratiyogita Darpan / Speedy / Eduteria Bihar Current Affairs** monthly compilations, and official sports/ISRO/award press releases.' },
        { t: 'table', title: '10-Bucket Current Affairs Tracker for STET & BPSC TRE', head: ['Bucket', 'Exact Facts to Log (Last 12 Months Before Exam)', 'Primary Official Source'], rows: [
          ['1. **Bihar Budget & Economic Survey**', 'Total budget outlay, GSDP growth rate, fiscal deficit % of GSDP, top sector allocations (education, health, rural works), per-capita income rankings', 'Bihar Finance Dept / State Budget Speech'],
          ['2. **Bihar Schemes, GI Tags & Infrastructure**', 'New/expanded state welfare schemes, new Ramsar wetlands, new GI tags, expressways/bridges/airports, sports awards (*Bihar Khel Samman*)', 'Bihar IPRD & GI Registry'],
          ['3. **National Appointments**', 'New CJI, CEC, CAG, Attorney General, RBI Governor, SEBI/ISRO/DRDO Chiefs, Governors (especially Bihar Governor) & Chief Ministers', 'PIB / Rashtrapati Bhavan releases'],
          ['4. **Awards & Honours**', 'Bharat Ratna, Padma Awards (especially awardees from Bihar!), Nobel Prizes (6 fields), Jnanpith, Sahitya Akademi, Booker, National Film Awards', 'MHA / Nobel Prize / PIB'],
          ['5. **Sports & Tournaments**', 'Olympics/Paralympics, Asian Games, Cricket World Cups/IPL, Grand Slams (Australian/French/Wimbledon/US Open), Chess & Badminton titles', 'Official federation releases'],
          ['6. **Science, Space & Defence**', 'ISRO launches (PSLV/GSLV/LVM3, Gaganyaan, Aditya-L1/Chandrayaan follow-ups), DRDO missile tests, bilateral military exercises (Yudh Abhyas, Malabar, etc.)', 'ISRO / DRDO / PIB'],
          ['7. **Environment & Summits**', 'UNFCCC COP host & key outcomes, G20/BRICS/SCO/ASEAN/QUAD host cities, newly added Indian Ramsar sites & Tiger Reserves', 'MoEFCC / MEA'],
          ['8. **Indices & Reports**', 'India’s rank and top country in HDI (UNDP), Global Hunger Index, Global Innovation Index, World Press Freedom, Climate Change Performance Index', 'Publishing agency summaries'],
          ['9. **Important Days & Themes**', 'World Environment Day (5 Jun), Yoga Day (21 Jun), Ozone Day (16 Sep), Wetlands Day (2 Feb), Constitution Day (26 Nov), Bihar Diwas (**22 March**) & current year themes', 'UN / Govt of India calendars'],
          ['10. **Books, Authors & Obituaries**', 'Notable autobiographies/books by public figures, major constitutional/scientific pioneers who passed away in the last 12 months', 'Monthly current affairs digest']
        ] },
        { t: 'h', text: 'Top 12 High-Yield STET & BPSC TRE Static Traps to Eliminate Before Exam Day' },
        { t: 'list', items: [
          '**Trap 1 — Bihar Diwas vs Jharkhand Separation:** **Bihar Diwas** is celebrated on **22 March** (marking Bihar & Orissa’s separation from Bengal Presidency on 22 March 1912), whereas **Jharkhand** separated from Bihar on **15 November 2000**.',
          '**Trap 2 — Tropic of Cancer:** Passes through **8 Indian states** (including Jharkhand and West Bengal), **NOT Bihar**.',
          '**Trap 3 — Nalanda vs Vikramshila:** Nalanda = **Kumaragupta I** (Gupta); Vikramshila = **Dharmapala** (Pala, Bhagalpur).',
          '**Trap 4 — 42nd vs 44th Constitutional Amendment:** 42nd (1976) *added* Socialist/Secular/Integrity + 10 Fundamental Duties; 44th (1978) *removed* Right to Property to Art 300A.',
          '**Trap 5 — 10 vs 11 Fundamental Duties:** 10 duties came in 1976 (42nd Amend); the **11th** (education for ages 6–14) came in 2002 (**86th Amend**).',
          '**Trap 6 — Art 32 vs Art 226:** Supreme Court (Art 32) issues writs *only* for Fundamental Rights; High Courts (Art 226) have **wider** writ jurisdiction (Fundamental + legal rights).',
          '**Trap 7 — Money Bill 14-Day Rule:** Certified by the **Lok Sabha Speaker** (Art 110); Rajya Sabha can hold it for max **14 days**; no Joint Sitting.',
          '**Trap 8 — Khadar vs Bhangar:** **Khadar** = new fertile flood-plain alluvium; **Bhangar** = old upland alluvium.',
          '**Trap 9 — Census 2011 Density vs Population:** Highest density in Bihar = **Sheohar** (1,880/km^{2}); highest total population = **Patna**; highest literacy = **Rohtas**; highest sex ratio = **Gopalganj** (1,021).',
          '**Trap 10 — Concave vs Convex Mirror/Lens:** Rear-view mirror = **Convex mirror**; Dentist/Headlight = **Concave mirror**; Myopia = **Concave lens (−D)**; Hypermetropia = **Convex lens (+D)**.',
          '**Trap 11 — Baking Soda vs Washing Soda:** Baking = `NaHCO_{3}` (bicarbonate, has **H**); Washing = `Na_{2}CO_{3}·10H_{2}O` (carbonate, has **10 water** molecules for washing!).',
          '**Trap 12 — Pulmonary Artery & Vein:** Pulmonary Artery carries **deoxygenated** blood (exception among arteries); Pulmonary Vein carries **oxygenated** blood (exception among veins).'
        ] },
        { t: 'h', text: '7-Day Final Revision Checklist & BPSC Multi-Option Playbook' },
        { t: 'p', text: 'In the final 7 days before your exam, stop chasing brand-new reference books and run a tight **3-pass revision loop**: **Days 1–2** — Bihar Special (Topics 1–3: Magadha–1942 timeline, 9 divisions & rivers, Census 2011 & Saat Nischay); **Days 3–4** — Polity & Modern History (Topics 4–5: Articles 12–51A, Parliament, Panchayati Raj, 1857–1947); **Days 5–6** — Geography, Economy & Science (Topics 6–9: IST, rivers/crops, RBI/GST, optics, electricity, chemical formulas, vitamins, 10% law, WPA/EPA); **Day 7** — Last-12-months Current Affairs 10-bucket sheet + 100 timed MCQs.' },
        { t: 'callout', kind: 'exam', title: 'Handling BPSC TRE 5-Option ("More than one" / "None of the above") Questions', text: 'BPSC papers frequently include options **(D) More than one of the above** and **(E) None of the above**. Never stop reading after spotting one true statement in Option (A)! Check (B) and (C) deliberately: if *two* options are factually true, the answer flips to **"More than one of the above"**. Similarly, verify dates and numbers precisely so you do not miss **"None of the above"**.' },
        { t: 'example', n: '10.1', level: 3, title: 'Applying BPSC 5-Option Elimination to a Mixed GS Question', problem: 'Consider the BPSC-style question: "Which of the following is/are Ramsar wetland site(s) located in Bihar?" (A) Kanwar Taal, (B) Nagi Bird Sanctuary, (C) Nakti Bird Sanctuary, (D) More than one of the above, (E) None of the above. Solve using systematic verification.', recognise: 'Check EVERY option (A), (B) and (C) independently before selecting — never stop at (A) alone.', method: 'Verify each site’s Ramsar status and district in Bihar.', steps: [
          'Check (A): **Kanwar (Kabar) Taal** in Begusarai is Bihar’s first Ramsar site (2020) → **True**.',
          'Check (B): **Nagi Bird Sanctuary** in Jamui was designated a Ramsar wetland in 2024 → **True**.',
          'Check (C): **Nakti Bird Sanctuary** in Jamui was also designated a Ramsar wetland in 2024 → **True**.',
          'Since all three (A, B and C) are true, selecting (A) alone would be a classic trap! The correct choice is **(D) More than one of the above**.'
        ], answer: '**(D) More than one of the above**.', verify: 'Always test at least two options before locking your OMR bubble whenever "More than one of the above" appears.' },
        { t: 'hinglish', text: '**Hinglish recap:** Current affairs ke liye roz sirf 15–20 minute kaafi hain — exam se pichhle **12 mahine** ki 10 buckets (Bihar Budget, Schemes, Appointments, Awards, Sports, ISRO, Environment, Indices, Days, Books) ek patli copy mein note karo. Aur BPSC TRE mein jab **"More than one of the above"** option dikhe, toh sirf (A) sahi dekh kar tick mat maarna — (B) aur (C) dono check karna!' }
      ]
    }
  ],
  summary: {
    points: [
      'Bihar History: Ancient Magadha (Haryanka → Shishunaga → Nanda → Maurya/Ashoka → Gupta), Nalanda (Kumaragupta I) & Vikramshila (Dharmapala), Sher Shah Suri (Sasaram, Rupiya, GT Road), 1857 (Kunwar Singh at Jagdishpur, Pir Ali at Patna), 1917 Champaran Satyagraha (Raj Kumar Shukla & Gandhi, Tinkathia 3/20), 1921 Bihar Vidyapeeth, 1942 Quit India (7 Patna Secretariat Martyrs, JP & Azad Dasta), Dr. Rajendra Prasad (1st President of India).',
      'Bihar Geography & Admin: 9 divisions (Patna, Tirhut, Saran, Darbhanga, Kosi, Purnia, Bhagalpur, Munger, Magadh) and 38 districts; Ganga enters at Chausa (Buxar) dividing perennial Himalayan rivers (Kosi "Sorrow of Bihar", Gandak, Ghaghara, Bagmati) from seasonal Peninsular rivers (Son, Punpun, Phalgu); Rohtas limestone/pyrite, Gaya–Nawada mica, Jamui gold; Valmiki Tiger Reserve & Kanwar/Nagi/Nakti Ramsar sites.',
      'Bihar Economy & Census 2011: Population ~10.41 crore, density 1,106/km^{2} (1st among states), literacy 61.80% (highest Rohtas, lowest Purnia), sex ratio 918 (highest Gopalganj 1,021, lowest Munger 876); GI tags (Mithila Makhana, Shahi Litchi); Saat Nischay Part 1 & 2, JEEViKA, Jal-Jeevan-Hariyali, Mukhyamantri Kanya Utthan Yojana.',
      'Indian Polity: Constitution adopted 26 Nov 1949, enforced 26 Jan 1950; Preamble amended once (42nd Amend 1976); 6 Fundamental Rights (Art 12–35, Art 32 5 writs); DPSP (Art 36–51, Ireland, non-justiciable); 11 Fundamental Duties (Art 51A, 42nd + 86th Amend); Money Bill (Art 110, Lok Sabha only, RS max 14 days); 73rd Amend 3-tier Panchayati Raj (Bihar: 50% women reservation).',
      'Indian History & Geography: IVC (Bronze Age, Lothal dockyard), Buddhism (Pali) & Jainism (Prakrit), Delhi Sultanate & Mughals, National Movement (1857 → 1885 INC → 1905 Swadeshi → 1920 NCM → 1930 Dandi → 1942 Quit India → 1947); Narmada/Tapi west-flowing estuaries; Kharif/Rabi/Zaid crops; IST = 82.5°E (+5:30 GMT); Troposphere (weather) & Stratosphere (Ozone).',
      'Indian Economy: GNP = GDP + NFIA; Services (>50% GDP); RBI (1935) controls inflation via Repo, Reverse Repo, CRR, SLR, OMO; Fiscal Deficit = Total Exp − Non-Debt Receipts; GST (101st Amend, 1 July 2017); NITI Aayog (1 Jan 2015); Disguised unemployment (zero marginal productivity).',
      'General Science & Environment: F = ma, V = IR, P = VI, 1 kWh = 3.6 × 10^{6} J, P = 1/f(m) (Myopia = Concave −D, Hypermetropia = Convex +D); Brass (Cu+Zn), Bronze (Cu+Sn), Solder (Pb+Sn), Baking Soda (NaHCO_{3}), Washing Soda (Na_{2}CO_{3}·10H_{2}O), Bleaching Powder (CaOCl_{2}), POP (CaSO_{4}·½H_{2}O); Mitochondria/Ribosome/Lysosome/Chloroplast; Vitamins A/B/C/D/E/K; 10% Energy Law; Montreal (1987), Paris (2015), WPA 1972 & EPA 1986.'
    ],
    terms: [
      ['Tinkathia System', 'Forced indigo cultivation on 3/20th of a peasant’s land in Champaran, abolished after Gandhi’s 1917 Satyagraha.'],
      ['Khadar vs Bhangar', 'New, annually renewed fertile flood-plain alluvium (Khadar) versus older, elevated upland alluvium (Bhangar).'],
      ['Art 32 vs Art 226', 'Supreme Court writ jurisdiction for Fundamental Rights only (Art 32) versus wider High Court writ jurisdiction (Art 226).'],
      ['Money Bill (Art 110)', 'Bill dealing exclusively with taxes/borrowing/Consolidated Fund; introduced only in Lok Sabha, certified by Speaker, held max 14 days by Rajya Sabha.'],
      ['IST (82.5° E)', 'Indian Standard Time meridian near Mirzapur (UP), exactly +5 hours 30 minutes ahead of GMT/UTC.'],
      ['Repo Rate & CRR', 'RBI’s short-term lending rate to banks (Repo) and mandatory zero-interest cash reserve banks keep with RBI (CRR).'],
      ['Fiscal & Primary Deficit', 'Total government borrowing requirement (Fiscal Deficit) and borrowing excluding past interest payments (Primary Deficit).'],
      ['Lindeman’s 10% Law', 'Only ~10% of energy transfers from one ecological trophic level to the next; energy pyramid is always upright.']
    ],
    mistakes: [
      'Swapping Nalanda (Kumaragupta I) and Vikramshila (Dharmapala) university founders.',
      'Assuming the Tropic of Cancer passes through Bihar (it passes through Jharkhand, south of Bihar).',
      'Confusing highest total population (Patna) with highest population density (Sheohar) in Bihar Census 2011.',
      'Mixing up 42nd Amendment (Preamble words + 10 Duties) with 44th Amendment (Right to Property → Art 300A) or 86th Amendment (Art 21A + 11th Duty).',
      'Reversing corrective lenses for eye defects: Myopia uses a Concave (−D) lens; Hypermetropia uses a Convex (+D) lens.',
      'Confusing Baking Soda (NaHCO_{3}) with Washing Soda (Na_{2}CO_{3}·10H_{2}O), or Brass (Cu+Zn) with Bronze (Cu+Sn).',
      'Stopping at Option (A) in BPSC TRE 5-option questions without checking whether "More than one of the above" applies.'
    ]
  },
  formulaSheet: [
    ['Earth rotation & IST longitude', '360° = 24 h → 15° = 1 h → 1° = 4 min | IST = 82.5° E = +330 min = GMT +5:30'],
    ['GNP & National Income', 'GNP = GDP + NFIA  |  NNP = GNP − Depreciation'],
    ['Budget Deficits', 'Fiscal Deficit = Total Exp − Non-Debt Receipts  |  Primary Deficit = Fiscal Deficit − Interest'],
    ['Newton’s 2nd Law & Energy', 'F = m a  |  KE = ½ m v^{2}  |  PE = m g h  |  1 kWh = 3.6 × 10^{6} J  |  1 HP = 746 W'],
    ['Optics (Mirror, Lens, Power)', 'Mirror: 1/f = 1/v + 1/u  |  Lens: 1/f = 1/v − 1/u  |  Power: P = 1 / f(in m) [Dioptre]'],
    ['Electricity & Heating', 'V = I R  |  P = V I = I^{2} R = V^{2}/R  |  H = I^{2} R t  |  Series: R_{1}+R_{2}  |  Parallel: 1/R_{1}+1/R_{2}'],
    ['Ecological 10% Law', 'Energy at level (n + 1) = 0.10 × Energy at level n  (90% lost as heat)'],
    ['Key Chemical Formulas', 'Baking: NaHCO_{3} | Washing: Na_{2}CO_{3}·10H_{2}O | Bleaching: CaOCl_{2} | POP: CaSO_{4}·½H_{2}O']
  ],
  exam: {
    focus: [
      'Bihar Special: Magadha/Maurya/Gupta/Pala, Nalanda & Vikramshila, Sher Shah, 1857 Kunwar Singh, 1917 Champaran, 1942 Quit India, 9 divisions/38 districts, Ganga & Kosi/Son rivers, Census 2011 numbers, Saat Nischay 1 & 2, JEEViKA and Kanya Utthan.',
      'Indian Polity: 26 Nov 1949 vs 26 Jan 1950, 42nd/44th/73rd/86th Amendments, Fundamental Rights (Art 14–32), DPSP (Art 40, 44), Fundamental Duties (Art 51A), Money Bill (Art 110, 14 days), and Panchayati Raj.',
      'Indian History & Geography: Chronology of 1857–1947 movements, Buddhist/Jain councils, Himalayan vs Peninsular rivers, Kharif/Rabi crops, IST 82.5° E, and Atmospheric layers.',
      'Indian Economy: GDP vs GNP, RBI Repo/CRR/SLR inflation control, Revenue vs Capital Expenditure, Fiscal Deficit, GST (101st Amend, 1 July 2017), NITI Aayog, and Disguised Unemployment.',
      'General Science & Environment: SI units, mirrors/lenses & Myopia/Hypermetropia, Ohm’s law & kWh, alloys & common salts, cell organelles, blood groups & vitamins, 10% energy law, Montreal/Paris treaties, WPA 1972 & EPA 1986.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'NCERT Textbooks — History, Geography, Democratic Politics, Economics & Science (Classes 6–10)' },
    { label: 'M. Laxmikanth, Indian Polity (Constitutional Framework, Parliament, Judiciary & Panchayati Raj)' },
    { label: 'Census of India 2011 — Primary Census Abstract & Bihar State Demographic Profile' },
    { label: 'Imtiaz Ahmad & Rajnish Kumar, Bihar Ek Parichay / Government of Bihar Official Portal (Saat Nischay, JEEViKA, Jal-Jeevan-Hariyali)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which ancient ruler founded the historic Nalanda Mahavihara in Bihar?', options: ['Ashoka', 'Kumaragupta I', 'Dharmapala', 'Harshavardhana'], answer: 1, explain: 'Nalanda Mahavihara was founded in the 5th century CE by the Gupta emperor Kumaragupta I.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'Vikramshila University in Bhagalpur district was founded by which Pala ruler?', options: ['Gopala', 'Dharmapala', 'Devapala', 'Mahipala'], answer: 1, explain: 'Dharmapala founded Vikramshila University; Gopala founded Odantapuri.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'Babu Kunwar Singh led the 1857 Revolt in Bihar primarily from:', options: ['Sasaram', 'Jagdishpur', 'Darbhanga', 'Bhagalpur'], answer: 1, explain: 'Babu Kunwar Singh was the 80-year-old zamindar of Jagdishpur (Bhojpur/Shahabad).', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'M', q: 'Who persuaded Mahatma Gandhi at the 1916 Lucknow Congress session to visit Champaran to fight the Tinkathia system?', options: ['Dr. Rajendra Prasad', 'Anugrah Narayan Sinha', 'Raj Kumar Shukla', 'Mazharul Haque'], answer: 2, explain: 'Champaran peasant leader Raj Kumar Shukla persistently invited Gandhi to Champaran in 1917.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'M', q: 'During the 1942 Quit India Movement, Jayaprakash Narayan escaped from which jail to organise the underground Azad Dasta?', options: ['Bankipore Jail', 'Hazaribagh Central Jail', 'Bhagalpur Central Jail', 'Buxar Jail'], answer: 1, explain: 'Jayaprakash Narayan escaped from Hazaribagh Central Jail on 9 November 1942 and formed Azad Dasta in the Nepal Terai.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'Where is the famous octagonal tomb of Sher Shah Suri located?', options: ['Patna', 'Rajgir', 'Sasaram', 'Munger'], answer: 2, explain: 'Sher Shah Suri’s red sandstone octagonal tomb stands inside an artificial lake at Sasaram (Rohtas district).', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'E', q: 'How many administrative divisions (Pramandals) and districts does Bihar currently have?', options: ['7 divisions, 36 districts', '8 divisions, 38 districts', '9 divisions, 38 districts', '10 divisions, 40 districts'], answer: 2, explain: 'Bihar has 9 administrative divisions (Patna, Tirhut, Saran, Darbhanga, Kosi, Purnia, Bhagalpur, Munger, Magadh) and 38 districts.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: 'Which is the smallest administrative division of Bihar by number of districts?', options: ['Saran', 'Kosi', 'Darbhanga', 'Bhagalpur'], answer: 3, explain: 'Bhagalpur division has only 2 districts (Bhagalpur and Banka), the fewest among all 9 divisions.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'At which point does the Ganga river enter Bihar from Uttar Pradesh?', options: ['Hajipur', 'Chausa (Buxar)', 'Maner', 'Katihar'], answer: 1, explain: 'The Ganga enters Bihar at Chausa in Buxar district and flows ~445 km eastward across the state.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'E', q: 'Which river is known as the "Sorrow of Bihar" due to its frequent westward channel shifts and floods?', options: ['Gandak', 'Son', 'Kosi', 'Punpun'], answer: 2, explain: 'The Himalayan Kosi river (Saptakoshi) shifts its course dramatically across North Bihar, causing devastating floods.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'Which district of Bihar is famous for pyrite (Amjhore) and limestone deposits?', options: ['Rohtas', 'Jamui', 'Begusarai', 'Purnia'], answer: 0, explain: 'Rohtas district holds major reserves of limestone and pyrite (Amjhore).', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'Kanwar (Kabar) Taal, Bihar’s first Ramsar wetland and Asia’s largest freshwater oxbow lake, is located in:', options: ['West Champaran', 'Begusarai', 'Jamui', 'Bhagalpur'], answer: 1, explain: 'Kanwar Taal is located in Begusarai district (designated a Ramsar site in 2020).', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'E', q: 'According to Census 2011, what is Bihar’s population density (the highest among all Indian states)?', options: ['860 persons/km^{2}', '1,028 persons/km^{2}', '1,106 persons/km^{2}', '1,240 persons/km^{2}'], answer: 2, explain: 'Bihar recorded a population density of 1,106 persons/km^{2} in Census 2011 — 1st among all Indian states.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'M', q: 'As per Census 2011, which Bihar districts recorded the highest literacy rate and highest sex ratio respectively?', options: ['Patna and Siwan', 'Rohtas and Gopalganj', 'Munger and Kishanganj', 'Bhojpur and Saran'], answer: 1, explain: 'Rohtas had the highest literacy (73.37%) and Gopalganj had the highest sex ratio (1,021) in Bihar in Census 2011.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'E', q: 'Which Bihar district is internationally famous for GI-tagged Shahi Litchi?', options: ['Darbhanga', 'Muzaffarpur', 'Bhagalpur', 'Gaya'], answer: 1, explain: 'Muzaffarpur is the heartland of GI-tagged Shahi Litchi, while Mithila (Darbhanga/Madhubani) is famous for Makhana.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'Under Bihar’s Saat Nischay Part 1, what percentage of reservation was granted to women in all state government jobs?', options: ['25%', '33%', '35%', '50%'], answer: 2, explain: 'Saat Nischay Part 1 (Aarakshit Rozgar, Mahilaon Ka Adhikar) granted 35% horizontal reservation to women in Bihar govt jobs (50% is for PRIs).', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'E', q: 'The Constitution of India was adopted by the Constituent Assembly on:', options: ['15 August 1947', '26 November 1949', '26 January 1950', '9 December 1946'], answer: 1, explain: 'The Constitution was adopted on 26 November 1949 (Constitution Day) and enforced on 26 January 1950.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'Which Article was described by Dr. B.R. Ambedkar as the "Heart and Soul of the Constitution"?', options: ['Article 14', 'Article 19', 'Article 21', 'Article 32'], answer: 3, explain: 'Article 32 (Right to Constitutional Remedies) enables citizens to move the Supreme Court directly for enforcement of Fundamental Rights.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'M', q: 'Which Constitutional Amendment added the words "Socialist", "Secular" and "Integrity" to the Preamble and introduced 10 Fundamental Duties?', options: ['42nd Amendment (1976)', '44th Amendment (1978)', '73rd Amendment (1992)', '86th Amendment (2002)'], answer: 0, explain: 'The 42nd Amendment Act (1976) amended the Preamble once and added Part IVA (Art 51A) with 10 Fundamental Duties.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'M', q: 'For how many maximum days can the Rajya Sabha delay a Money Bill (Article 110) passed by the Lok Sabha?', options: ['7 days', '14 days', '30 days', '6 months'], answer: 1, explain: 'Under Article 109, the Rajya Sabha must return a Money Bill within 14 days, after which it is deemed passed by both Houses.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'The 73rd Constitutional Amendment Act (1992) added which Schedule to the Indian Constitution for Panchayati Raj?', options: ['9th Schedule', '10th Schedule', '11th Schedule', '12th Schedule'], answer: 2, explain: 'The 73rd Amendment added Part IX and the 11th Schedule containing 29 functional subjects for Panchayati Raj Institutions.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'H', q: 'Which Fundamental Rights CANNOT be suspended even during a proclamation of National Emergency under Article 352?', options: ['Articles 14 and 15', 'Articles 19 and 20', 'Articles 20 and 21', 'Articles 21 and 32'], answer: 2, explain: 'After the 44th Amendment (1978), Articles 20 (conviction protection) and 21 (life and personal liberty) can never be suspended.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'E', q: 'The famous dockyard of the Indus Valley Civilization was excavated at:', options: ['Harappa', 'Mohenjo-daro', 'Lothal', 'Kalibangan'], answer: 2, explain: 'Lothal (in Gujarat) had an advanced tidal brick dockyard connected to the Bhogavo river.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'E', q: 'Gautama Buddha delivered his first sermon (Dharmachakrapravartana) at:', options: ['Bodh Gaya', 'Sarnath', 'Lumbini', 'Kushinagar'], answer: 1, explain: 'Buddha was born at Lumbini, enlightened at Bodh Gaya, gave his first sermon at Sarnath, and passed away at Kushinagar.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'Mahatma Gandhi abruptly withdrew the Non-Cooperation Movement in February 1922 following which incident?', options: ['Jallianwala Bagh Massacre', 'Chauri Chaura incident', 'Kakori Train Action', 'Simon Commission protest'], answer: 1, explain: 'After protesters set fire to a police station at Chauri Chaura (Gorakhpur) killing 22 policemen, Gandhi suspended NCM.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'M', q: 'The Dandi March (Salt Satyagraha) began from Sabarmati Ashram on:', options: ['26 January 1930', '12 March 1930', '6 April 1930', '8 August 1942'], answer: 1, explain: 'Gandhi started the 240-mile Dandi March on 12 March 1930 and broke the Salt Law at Dandi on 6 April 1930.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'E', q: 'Indian Standard Time (IST) is based on which meridian of longitude?', options: ['75° E', '80° E', '82.5° E', '90° E'], answer: 2, explain: 'IST is fixed at 82°30′ E (82.5° E) near Mirzapur (UP), which is 82.5 × 4 = 330 minutes (+5:30) ahead of GMT.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'M', q: 'Which of the following pairs of Peninsular Indian rivers flow westward through rift valleys and form estuaries?', options: ['Godavari and Krishna', 'Mahanadi and Kaveri', 'Narmada and Tapi', 'Son and Damodar'], answer: 2, explain: 'Narmada and Tapi flow westward into the Arabian Sea through rift valleys and form estuaries instead of deltas.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'E', q: 'In which layer of the Earth’s atmosphere is the protective Ozone layer (O_{3}) primarily concentrated?', options: ['Troposphere', 'Stratosphere', 'Mesosphere', 'Thermosphere'], answer: 1, explain: 'The Stratosphere (12–50 km) houses the Ozone layer that absorbs harmful ultraviolet radiation.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'H', q: 'If it is 10:00 AM at Greenwich (0° longitude), what is the exact Indian Standard Time (82.5° E)?', options: ['2:30 PM', '3:00 PM', '3:30 PM', '4:30 AM'], answer: 2, explain: 'IST is GMT +5:30; adding 5 hours 30 minutes to 10:00 AM gives 3:30 PM.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'E', q: 'Goods and Services Tax (GST) was implemented across India on 1 July 2017 via which Constitutional Amendment?', options: ['99th Amendment', '100th Amendment', '101st Amendment', '103rd Amendment'], answer: 2, explain: 'The 101st Constitutional Amendment Act (2016) enabled GST and created the GST Council under Article 279A.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'M', q: 'When the RBI wants to control high inflation by reducing money supply in the economy, it typically:', options: ['Lowers Repo Rate and CRR', 'Raises Repo Rate and CRR', 'Buys Government Securities in OMO', 'Abolishes SLR'], answer: 1, explain: 'Raising Repo Rate and CRR makes credit costlier and locks up bank liquidity, curbing excess demand and inflation.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'H', q: 'If a government’s Fiscal Deficit is ₹18 lakh crore and its Interest Payments are ₹11.5 lakh crore, what is its Primary Deficit?', options: ['₹29.5 lakh crore', '₹11.5 lakh crore', '₹6.5 lakh crore', '₹18.0 lakh crore'], answer: 2, explain: 'Primary Deficit = Fiscal Deficit − Interest Payments = 18 − 11.5 = ₹6.5 lakh crore.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'E', q: 'Which type of mirror is used as a rear-view mirror in vehicles because it always forms an erect, diminished image with a wide field of view?', options: ['Plane mirror', 'Concave mirror', 'Convex mirror', 'Parabolic mirror'], answer: 2, explain: 'A convex (diverging) mirror always forms a virtual, erect and diminished image, covering a wide rear view.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'A person has Myopia (near-sightedness) and uses a spectacle lens of power −2.5 D. What is the focal length and nature of the lens?', options: ['+40 cm, Convex', '−40 cm, Concave', '−25 cm, Concave', '+25 cm, Convex'], answer: 1, explain: 'f = 1 / P = 1 / (−2.5) = −0.4 m = −40 cm; negative power indicates a concave (diverging) lens.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'M', q: 'Two resistors of 4 Ω and 12 Ω are connected in parallel across a 6 V battery. What total current flows from the battery?', options: ['0.375 A', '1.5 A', '2.0 A', '3.0 A'], answer: 2, explain: '1/R_{eq} = 1/4 + 1/12 = 4/12 = 1/3 → R_{eq} = 3 Ω; I = V / R_{eq} = 6 / 3 = 2.0 A.', label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'E', q: 'What is the chemical formula of Baking Soda (sodium hydrogen carbonate)?', options: ['Na_{2}CO_{3}·10H_{2}O', 'NaHCO_{3}', 'CaOCl_{2}', 'CaSO_{4}·½H_{2}O'], answer: 1, explain: 'Baking soda is NaHCO_{3}; Na_{2}CO_{3}·10H_{2}O is washing soda, CaOCl_{2} is bleaching powder, and CaSO_{4}·½H_{2}O is Plaster of Paris.', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'E', q: 'Which alloy is a mixture of Copper (Cu) and Tin (Sn)?', options: ['Brass', 'Bronze', 'Solder', 'Nichrome'], answer: 1, explain: 'Bronze = Cu + Sn; Brass = Cu + Zn; Solder = Pb + Sn.', label: 'AI-generated practice' },
    { id: 'p39', type: 'mcq', difficulty: 'E', q: 'Deficiency of Vitamin C (Ascorbic Acid) causes which disease?', options: ['Rickets', 'Beriberi', 'Scurvy', 'Night blindness'], answer: 2, explain: 'Vitamin C deficiency causes Scurvy (bleeding gums); Vit D → Rickets, Vit B_{1} → Beriberi, Vit A → Night blindness.', label: 'AI-generated practice' },
    { id: 'p40', type: 'mcq', difficulty: 'H', q: 'In a food chain Grass → Deer → Tiger, if Grass stores 15,000 J of energy, how much energy reaches the Tiger under Lindeman’s 10% Law?', options: ['1,500 J', '150 J', '15 J', '1.5 J'], answer: 1, explain: 'Grass (15,000 J) → Deer (10% = 1,500 J) → Tiger (10% = 150 J).', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Who founded Nalanda and Vikramshila universities in Bihar?', a: 'Nalanda = Kumaragupta I (Gupta, 5th c. CE); Vikramshila = Dharmapala (Pala, Bhagalpur).' },
    { q: 'What was the Tinkathia system abolished after Champaran Satyagraha (1917)?', a: 'Compulsory indigo cultivation on 3/20th (3 katthas per bigha) of peasant land; Raj Kumar Shukla invited Gandhi.' },
    { q: 'How many divisions and districts does Bihar have, and which is the smallest division?', a: '9 administrative divisions and 38 districts; Bhagalpur is the smallest division (2 districts: Bhagalpur & Banka).' },
    { q: 'Where does the Ganga enter Bihar, and which rivers are North vs South tributaries?', a: 'Enters at Chausa (Buxar); North (Himalayan): Ghaghara, Gandak, Bagmati, Kosi, Mahananda; South (Peninsular): Son, Punpun, Phalgu.' },
    { q: 'Key Census 2011 Bihar numbers: Population, Density, Literacy, Sex Ratio?', a: 'Population ~10.41 crore; Density 1,106/km^{2} (1st among states); Literacy 61.80% (Rohtas max, Purnia min); Sex Ratio 918 (Gopalganj 1,021 max).' },
    { q: 'Where are Valmiki Tiger Reserve and Bihar’s Ramsar wetlands located?', a: 'Valmiki Tiger Reserve = West Champaran; Ramsar wetlands = Kanwar Taal (Begusarai) and Nagi & Nakti Bird Sanctuaries (Jamui).' },
    { q: 'Difference between 26 November 1949 and 26 January 1950 in Indian Polity?', a: '26 Nov 1949 = Constitution adopted (Constitution Day); 26 Jan 1950 = Constitution enforced (Republic Day).' },
    { q: 'What did the 42nd (1976), 44th (1978), 73rd (1992) and 86th (2002) Amendments do?', a: '42nd: Socialist/Secular/Integrity + 10 Duties; 44th: Property → Art 300A; 73rd: Panchayati Raj (11th Sch); 86th: Art 21A RTE + 11th Duty.' },
    { q: 'Core rules of a Money Bill (Article 110)?', a: 'Introduced only in Lok Sabha with President’s prior recommendation; certified by Speaker; Rajya Sabha can hold max 14 days; no Joint Sitting.' },
    { q: 'Sequence of Gandhian mass movements (years)?', a: 'Champaran (1917) → Non-Cooperation (1920–22) → Civil Disobedience / Dandi March (1930) → Quit India (8 Aug 1942).' },
    { q: 'Why is IST (82.5° E) +5:30 ahead of GMT, and does Tropic of Cancer cross Bihar?', a: '82.5° × 4 min/° = 330 min = 5 h 30 min; Tropic of Cancer crosses 8 states (including Jharkhand) — NOT Bihar.' },
    { q: 'Difference between Revenue Expenditure and Capital Expenditure?', a: 'Revenue Exp is recurring with no asset creation (salaries, subsidies, interest); Capital Exp creates assets (roads, schools) or cuts debt.' },
    { q: 'When was GST implemented and under which Constitutional Amendment?', a: '1 July 2017 under the 101st Constitutional Amendment Act (2016); GST Council is under Article 279A.' },
    { q: 'Corrective lenses for Myopia and Hypermetropia (with power sign)?', a: 'Myopia (near-sighted) = Concave lens (negative power −D); Hypermetropia (far-sighted) = Convex lens (positive power +D).' },
    { q: 'Compositions of Brass, Bronze and Solder?', a: 'Brass = Cu + Zn; Bronze = Cu + Sn; Solder = Pb + Sn.' },
    { q: 'Chemical formulas of Baking Soda, Washing Soda, Bleaching Powder and POP?', a: 'Baking: NaHCO_{3}; Washing: Na_{2}CO_{3}·10H_{2}O; Bleaching: CaOCl_{2}; Plaster of Paris: CaSO_{4}·½H_{2}O.' },
    { q: 'Fat-soluble vs Water-soluble vitamins and their flagship deficiency diseases?', a: 'Fat-soluble: A (Night blindness), D (Rickets), E, K (Clotting); Water-soluble: B_{1} (Beriberi), B_{12} (Anaemia), C (Scurvy).' },
    { q: 'Key Environmental Protocols & Indian Acts (years)?', a: 'Montreal Protocol 1987 (Ozone/CFCs), Paris Agreement 2015 (1.5–2 °C), Wildlife Protection Act 1972, Environment Protection Act 1986.' }
  ]
});
})();
