/* FULL CHAPTER — Logical & Analytical Reasoning (RE.1 Verbal reasoning & RE.2 Non-verbal and analytical):
   Coding-decoding (EJOTY, opposite-letter pairs, letter-shift, number coding, substitution/Chinese coding);
   Blood relations (family-tree notation, pointing-to-a-person backtracking, coded relations);
   Direction sense & shadow problems (8-direction compass, 90/45 deg turns, Pythagoras shortest distance, morning/evening shadows);
   Order & ranking (Total = L + R - 1, interchange, overlapping vs non-overlapping between-count), alphabet/number series, analogy & odd one out;
   Syllogism (Venn diagram method, All/Some/No/Some-Not, Either-Or conditions) & Statement-Conclusion/Assumption;
   Mirror images & water images (11 mirror-symmetric and 9 water-symmetric capital letters, 11:60 clock mirror trick);
   Figure series & counting figures (vertex-partitioned triangles, diagonal squares, m x n grid squares & rectangles);
   Seating arrangement & analytical puzzles (linear North/South, circular inward/outward, anchor method, floor/box puzzles);
   Calendar (leap year rule, century odd days 5/3/1/0, day of week) & Clock (|30H - 5.5M|, coinciding & right-angle counts);
   Exam facts, high-frequency reasoning traps and revision strategy.
   Covers syllabus chapters RE.1 and RE.2 for Bihar Exam Academy 2027 (original explanations).
   Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

var familyTreeSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Blood relation family tree notation showing plus for male, minus for female, equals for married couple, horizontal line for siblings, and vertical line for parent-to-child across three generations." style="' + S + ';max-width:680px;width:100%">';
  // Left legend box
  o += rect(14, 16, 232, 218, 'var(--surface)', 8);
  o += t(130, 40, 'Standard Tree Notation', { anchor: 'middle', size: 13, bold: true });
  o += circ(44, 72, 13, HI, ACC) + t(44, 76, '+', { anchor: 'middle', size: 14, bold: true, fill: ACC }) + t(70, 76, 'Male member (e.g. A+)', { size: 12 });
  o += circ(44, 108, 13, OK) + t(44, 112, '−', { anchor: 'middle', size: 14, bold: true }) + t(70, 112, 'Female member (e.g. B−)', { size: 12 });
  o += line(30, 140, 58, 140, ACC, 2) + line(30, 146, 58, 146, ACC, 2) + t(70, 147, 'Married couple (=)', { size: 12 });
  o += line(30, 178, 58, 178, 'var(--ink2)', 2) + t(70, 182, 'Siblings (same gen)', { size: 12 });
  o += arrow(44, 198, 44, 224, 'var(--ink2)') + t(70, 215, 'Parent → Child (1 gen down)', { size: 12 });
  // Right 3-generation sample tree
  o += rect(264, 16, 402, 218, 'var(--surface)', 8);
  o += t(465, 38, 'Sample 3-Generation Family Tree', { anchor: 'middle', size: 13, bold: true });
  // Gen 1
  o += t(282, 74, 'Gen +1', { size: 11, fill: 'var(--ink2)' });
  o += rect(350, 54, 62, 28, HI, 6, ACC) + t(381, 72, 'A (+)', { anchor: 'middle', size: 12, bold: true });
  o += line(412, 65, 446, 65, ACC, 2) + line(412, 71, 446, 71, ACC, 2);
  o += rect(446, 54, 62, 28, OK, 6) + t(477, 72, 'B (−)', { anchor: 'middle', size: 12, bold: true });
  // Vertical down from A=B to C and E
  o += line(429, 71, 429, 102) + line(390, 102, 574, 102) + line(390, 102, 390, 118) + line(574, 102, 574, 118);
  // Gen 2
  o += t(282, 138, 'Gen 0', { size: 11, fill: 'var(--ink2)' });
  o += rect(359, 118, 62, 28, HI, 6, ACC) + t(390, 136, 'C (+)', { anchor: 'middle', size: 12, bold: true });
  o += line(421, 129, 453, 129, ACC, 2) + line(421, 135, 453, 135, ACC, 2);
  o += rect(453, 118, 62, 28, OK, 6) + t(484, 136, 'D (−)', { anchor: 'middle', size: 12, bold: true });
  o += rect(543, 118, 62, 28, OK, 6) + t(574, 136, 'E (−)', { anchor: 'middle', size: 12, bold: true });
  o += t(574, 160, 'Aunt of F, G', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Vertical down from C=D to F and G
  o += line(437, 135, 437, 166) + line(386, 166, 488, 166) + line(386, 166, 386, 182) + line(488, 166, 488, 182);
  // Gen 3
  o += t(282, 202, 'Gen −1', { size: 11, fill: 'var(--ink2)' });
  o += rect(355, 182, 62, 28, HI, 6, ACC) + t(386, 200, 'F (+)', { anchor: 'middle', size: 12, bold: true });
  o += rect(457, 182, 62, 28, OK, 6) + t(488, 200, 'G (−)', { anchor: 'middle', size: 12, bold: true });
  o += t(437, 224, 'A is paternal grandfather of F & G; D is daughter-in-law of A', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var compassSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Left: 8-direction compass showing N, NE, E, SE, S, SW, W, NW at 45 degree intervals with clockwise right turn and anticlockwise left turn. Right: Pythagoras shortest distance right triangle showing 8 km North and 6 km East giving 10 km North-East." style="' + S + ';max-width:680px;width:100%">';
  // Left: 8-direction compass
  o += rect(14, 14, 306, 222, 'var(--surface)', 8);
  o += t(167, 36, '8-Direction Compass (45° steps)', { anchor: 'middle', size: 13, bold: true });
  var cx = 167, cy = 132, r = 64;
  o += circ(cx, cy, r, DIM, 'var(--line)');
  // Cardinal & ordinal axes
  o += line(cx, cy - r - 12, cx, cy + r + 12, ACC, 2);
  o += line(cx - r - 12, cy, cx + r + 12, cy, ACC, 2);
  var d = 52;
  o += line(cx - d, cy - d, cx + d, cy + d, 'var(--ink2)', 1.2, true);
  o += line(cx + d, cy - d, cx - d, cy + d, 'var(--ink2)', 1.2, true);
  o += t(cx, cy - r - 18, 'N (0°)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(cx, cy + r + 26, 'S (180°)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(cx + r + 22, cy + 4, 'E', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(cx - r - 22, cy + 4, 'W', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(cx + 58, cy - 54, 'NE', { anchor: 'middle', size: 11, bold: true });
  o += t(cx + 58, cy + 62, 'SE', { anchor: 'middle', size: 11, bold: true });
  o += t(cx - 58, cy + 62, 'SW', { anchor: 'middle', size: 11, bold: true });
  o += t(cx - 58, cy - 54, 'NW', { anchor: 'middle', size: 11, bold: true });
  o += t(167, 224, 'Right = 90° CW  |  Left = 90° ACW', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  // Right: Pythagoras shortest path
  o += rect(340, 14, 326, 222, 'var(--surface)', 8);
  o += t(503, 36, 'Shortest Distance (Pythagoras)', { anchor: 'middle', size: 13, bold: true });
  var sx = 410, sy = 192, mx = 410, my = 72, ex = 560, ey = 72;
  o += arrow(sx, sy, mx, my, 'var(--ink2)');
  o += arrow(mx, my, ex, ey, 'var(--ink2)');
  o += arrow(sx, sy, ex, ey, ACC, true);
  o += rect(410, 72, 14, 14, 'none', 0, 'var(--ink2)');
  o += circ(sx, sy, 5, OK, ACC) + t(sx - 6, sy + 18, 'Start (0, 0)', { anchor: 'middle', size: 11, bold: true });
  o += circ(ex, ey, 5, HI, ACC) + t(ex + 22, ey - 8, 'End (6, 8)', { anchor: 'middle', size: 11, bold: true });
  o += t(376, 134, 'dy = 8 km', { anchor: 'middle', size: 11, bold: true });
  o += t(485, 62, 'dx = 6 km (East)', { anchor: 'middle', size: 11, bold: true });
  o += t(516, 150, 'd = √(6² + 8²) = 10 km', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(516, 168, 'Direction from Start: NE', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(503, 224, 'Walked = 14 km  |  Shortest = 10 km', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var syllogismSvg = (function () {
  var o = '<svg viewBox="0 0 680 215" role="img" aria-label="Four standard Syllogism Venn diagrams: All A are B with circle A inside circle B, Some A are B with overlapping circles, No A is B with disjoint circles, and Some A are not B with part of A shaded outside B." style="' + S + ';max-width:680px;width:100%">';
  // Panel 1: All A are B
  o += rect(10, 14, 158, 186, 'var(--surface)', 8) + t(89, 36, '1. All A are B', { anchor: 'middle', size: 12, bold: true });
  o += circ(89, 108, 48, DIM) + circ(89, 114, 24, HI, ACC);
  o += t(89, 118, 'A', { anchor: 'middle', size: 13, bold: true, fill: ACC }) + t(89, 76, 'B', { anchor: 'middle', size: 13, bold: true });
  o += t(89, 174, 'Valid: Some B are A', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(89, 190, 'Not: All B are A', { anchor: 'middle', size: 10, fill: ACC });
  // Panel 2: Some A are B
  o += rect(178, 14, 158, 186, 'var(--surface)', 8) + t(257, 36, '2. Some A are B', { anchor: 'middle', size: 12, bold: true });
  o += circ(236, 108, 36, HI, ACC) + circ(278, 108, 36, OK);
  o += circ(236, 108, 36, 'none', ACC);
  o += t(220, 112, 'A', { anchor: 'middle', size: 13, bold: true }) + t(294, 112, 'B', { anchor: 'middle', size: 13, bold: true });
  o += t(257, 112, '∩', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(257, 174, 'Valid: Some B are A', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(257, 190, 'Not: Some A are not B', { anchor: 'middle', size: 10, fill: ACC });
  // Panel 3: No A is B
  o += rect(346, 14, 158, 186, 'var(--surface)', 8) + t(425, 36, '3. No A is B', { anchor: 'middle', size: 12, bold: true });
  o += circ(388, 108, 30, HI, ACC) + circ(462, 108, 30, DIM);
  o += line(418, 108, 432, 108, ACC, 2) + t(425, 102, '×', { anchor: 'middle', size: 14, bold: true, fill: ACC });
  o += t(388, 112, 'A', { anchor: 'middle', size: 13, bold: true }) + t(462, 112, 'B', { anchor: 'middle', size: 13, bold: true });
  o += t(425, 174, 'Valid: No B is A', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(425, 190, 'Also: Some A are not B', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Panel 4: Some A are not B
  o += rect(514, 14, 156, 186, 'var(--surface)', 8) + t(592, 36, '4. Some A are not B', { anchor: 'middle', size: 12, bold: true });
  o += circ(570, 108, 34, HI, ACC) + circ(612, 108, 34, DIM);
  o += circ(570, 108, 34, 'none', ACC);
  o += circ(554, 108, 5, ACC, ACC);
  o += t(566, 92, 'A', { anchor: 'middle', size: 12, bold: true }) + t(624, 112, 'B', { anchor: 'middle', size: 12, bold: true });
  o += t(592, 174, 'Dot = A outside B', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(592, 190, 'Not: Some B are not A', { anchor: 'middle', size: 10, fill: ACC });
  return o + '</svg>';
})();

var mirrorClockSvg = (function () {
  var o = '<svg viewBox="0 0 680 245" role="img" aria-label="Left: Mirror image horizontal flip and Water image vertical flip comparison. Right: Clock showing 3:15 reflecting across the vertical 12-6 mirror axis to 8:45, illustrating 11:60 minus actual time." style="' + S + ';max-width:680px;width:100%">';
  // Left panel: Mirror vs Water
  o += rect(14, 14, 316, 218, 'var(--surface)', 8);
  o += t(172, 36, 'Mirror (Left ↔ Right) vs Water (Top ↔ Bottom)', { anchor: 'middle', size: 12, bold: true });
  // Mirror sub-box
  o += rect(28, 48, 288, 76, DIM, 6);
  o += t(76, 68, 'Object', { anchor: 'middle', size: 10, fill: 'var(--ink2)' }) + t(268, 68, 'Mirror Image', { anchor: 'middle', size: 10, fill: ACC });
  o += t(106, 102, 'E  A  R', { anchor: 'middle', size: 18, bold: true, mono: true });
  o += line(172, 54, 172, 118, ACC, 2.2, true);
  o += t(172, 115, 'Mirror', { anchor: 'middle', size: 9, fill: ACC });
  o += t(238, 102, 'Я  A  Ǝ', { anchor: 'middle', size: 18, bold: true, mono: true, fill: ACC });
  // Water sub-box
  o += rect(28, 134, 288, 86, OK, 6);
  o += t(172, 158, 'B  O  X  (Order stays L → R)', { anchor: 'middle', size: 13, bold: true, mono: true });
  o += line(44, 174, 300, 174, ACC, 2, true) + t(282, 170, 'Water', { anchor: 'middle', size: 9, fill: ACC });
  o += t(172, 200, 'B  O  X  (Vertical flip only)', { anchor: 'middle', size: 13, bold: true, mono: true, fill: ACC });
  // Right panel: Clock mirror time (3:15 <-> 8:45)
  o += rect(346, 14, 320, 218, 'var(--surface)', 8);
  o += t(506, 36, 'Clock Mirror Trick: 11:60 − Time', { anchor: 'middle', size: 12, bold: true });
  // Clock 1: 3:15
  var c1x = 420, c1y = 118, cr = 54;
  o += circ(c1x, c1y, cr, 'var(--surface)', 'var(--ink2)');
  o += t(c1x, c1y - 40, '12', { anchor: 'middle', size: 10, bold: true }) + t(c1x + 42, c1y + 4, '3', { anchor: 'middle', size: 10, bold: true });
  o += t(c1x, c1y + 48, '6', { anchor: 'middle', size: 10, bold: true }) + t(c1x - 42, c1y + 4, '9', { anchor: 'middle', size: 10, bold: true });
  // 3:15 hands: hour at 97.5 deg (slightly past 3), min at 90 deg (at 3)
  o += line(c1x, c1y, c1x + 30, c1y + 5, ACC, 3);
  o += line(c1x, c1y, c1x + 42, c1y, 'var(--ink)', 2);
  o += circ(c1x, c1y, 3, ACC, ACC);
  o += t(c1x, 194, 'Actual: 3:15', { anchor: 'middle', size: 12, bold: true });
  // Mirror line between clocks
  o += line(506, 52, 506, 184, ACC, 2.2, true);
  // Clock 2: 8:45
  var c2x = 592, c2y = 118;
  o += circ(c2x, c2y, cr, 'var(--surface)', 'var(--ink2)');
  o += t(c2x, c2y - 40, '12', { anchor: 'middle', size: 10, bold: true }) + t(c2x + 42, c2y + 4, '3', { anchor: 'middle', size: 10, bold: true });
  o += t(c2x, c2y + 48, '6', { anchor: 'middle', size: 10, bold: true }) + t(c2x - 42, c2y + 4, '9', { anchor: 'middle', size: 10, bold: true });
  // 8:45 hands: hour at 262.5 deg (just before 9), min at 270 deg (at 9)
  o += line(c2x, c2y, c2x - 30, c2y + 5, ACC, 3);
  o += line(c2x, c2y, c2x - 42, c2y, 'var(--ink)', 2);
  o += circ(c2x, c2y, 3, ACC, ACC);
  o += t(c2x, 194, 'Mirror: 8:45', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(506, 220, '11:60 − 3:15 = 8:45  |  Angle at 3:15 = |90 − 82.5| = 7.5°', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var countingGridSvg = (function () {
  var o = '<svg viewBox="0 0 680 220" role="img" aria-label="Three counting figure templates: a triangle split into 4 base parts giving 10 triangles, a square with both diagonals giving 8 triangles, and a 3 by 3 grid giving 14 squares and 36 rectangles." style="' + S + ';max-width:680px;width:100%">';
  // Panel 1: Partitioned triangle
  o += rect(12, 14, 210, 192, 'var(--surface)', 8);
  o += t(117, 36, '1. Partitioned Triangle', { anchor: 'middle', size: 12, bold: true });
  o += '<path d="M117,52 L32,158 L202,158 Z" fill="' + HI + '" stroke="' + ACC + '" stroke-width="1.8"/>';
  o += line(117, 52, 74, 158, ACC, 1.4) + line(117, 52, 117, 158, ACC, 1.4) + line(117, 52, 160, 158, ACC, 1.4);
  o += t(56, 152, '1', { anchor: 'middle', size: 11, bold: true }) + t(96, 152, '2', { anchor: 'middle', size: 11, bold: true });
  o += t(138, 152, '3', { anchor: 'middle', size: 11, bold: true }) + t(178, 152, '4', { anchor: 'middle', size: 11, bold: true });
  o += t(117, 180, 'k = 4 parts → 4×5/2 = 10', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(117, 196, '(1 + 2 + 3 + 4 = 10 triangles)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Panel 2: Square with diagonals
  o += rect(236, 14, 208, 192, 'var(--surface)', 8);
  o += t(340, 36, '2. Diagonal Square', { anchor: 'middle', size: 12, bold: true });
  o += rect(290, 56, 100, 100, OK, 0, ACC);
  o += line(290, 56, 390, 156, ACC, 1.6) + line(390, 56, 290, 156, ACC, 1.6);
  o += t(340, 82, '1', { anchor: 'middle', size: 11, bold: true }) + t(368, 110, '2', { anchor: 'middle', size: 11, bold: true });
  o += t(340, 142, '3', { anchor: 'middle', size: 11, bold: true }) + t(312, 110, '4', { anchor: 'middle', size: 11, bold: true });
  o += t(340, 180, '4 small × 2 = 8 triangles', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(340, 196, '(4 single + 4 double-part)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Panel 3: 3x3 Grid
  o += rect(458, 14, 210, 192, 'var(--surface)', 8);
  o += t(563, 36, '3. 3 × 3 Grid Counting', { anchor: 'middle', size: 12, bold: true });
  var gx = 515, gy = 56, gs = 32;
  for (var r = 0; r < 3; r++) {
    for (var c = 0; c < 3; c++) {
      o += rect(gx + c * gs, gy + r * gs, gs, gs, (r + c) % 2 === 0 ? DIM : 'var(--surface)', 0, 'var(--ink2)');
    }
  }
  o += t(563, 176, 'Squares: 1²+2²+3² = 14', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(563, 194, 'Rectangles: 6 × 6 = 36', { anchor: 'middle', size: 11, bold: true });
  return o + '</svg>';
})();

var seatingSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Left: Circular seating facing the centre where Left is Clockwise and Right is Anticlockwise. Right: Linear seating comparing North-facing and South-facing left and right directions." style="' + S + ';max-width:680px;width:100%">';
  // Left: Circular facing centre
  o += rect(14, 14, 320, 202, 'var(--surface)', 8);
  o += t(174, 36, 'Circular Table (Facing Centre)', { anchor: 'middle', size: 12, bold: true });
  var cx = 174, cy = 118, R = 52;
  o += circ(cx, cy, R, DIM, 'var(--line)');
  o += t(cx, cy + 4, 'CENTRE', { anchor: 'middle', size: 10, bold: true, fill: 'var(--ink2)' });
  var seats = [
    [cx, cy - R - 14, 'C'],
    [cx + 56, cy - 28, 'B'],
    [cx + 56, cy + 28, 'D'],
    [cx, cy + R + 14, 'A'],
    [cx - 56, cy + 28, 'E'],
    [cx - 56, cy - 28, 'F']
  ];
  seats.forEach(function (p) {
    o += circ(p[0], p[1], 12, p[2] === 'A' ? HI : OK, ACC);
    o += t(p[0], p[1] + 4, p[2], { anchor: 'middle', size: 11, bold: true });
  });
  o += arrow(cx - 24, cy + R + 14, cx - 44, cy + 40, ACC);
  o += t(80, 198, 'Left = Clockwise', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(258, 198, 'Right = Anticlockwise', { anchor: 'middle', size: 11, bold: true });
  // Right: Linear North vs South
  o += rect(348, 14, 318, 202, 'var(--surface)', 8);
  o += t(507, 36, 'Linear Row: Facing North vs South', { anchor: 'middle', size: 12, bold: true });
  // North row
  o += t(507, 62, 'Facing NORTH (↑) — matches your own hands', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  [410, 460, 510, 560, 610].forEach(function (x, i) {
    o += rect(x - 16, 72, 32, 26, OK, 4) + t(x, 89, 'P' + (i + 1), { anchor: 'middle', size: 11, bold: true });
  });
  o += arrow(455, 108, 395, 108, ACC) + t(425, 122, 'Left (W)', { anchor: 'middle', size: 10, fill: ACC });
  o += arrow(555, 108, 615, 108, 'var(--ink2)') + t(585, 122, 'Right (E)', { anchor: 'middle', size: 10 });
  // South row
  o += t(507, 148, 'Facing SOUTH (↓) — opposite of your hands', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  [410, 460, 510, 560, 610].forEach(function (x, i) {
    o += rect(x - 16, 156, 32, 26, HI, 4) + t(x, 173, 'Q' + (i + 1), { anchor: 'middle', size: 11, bold: true });
  });
  o += arrow(455, 192, 395, 192, 'var(--ink2)') + t(425, 206, 'Right (W)', { anchor: 'middle', size: 10 });
  o += arrow(555, 192, 615, 192, ACC) + t(585, 206, 'Left (E)', { anchor: 'middle', size: 10, fill: ACC });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-re-reasoning-aptitude',
  title: 'Logical & Analytical Reasoning: Verbal, Non-Verbal, Puzzles, Calendar and Clock',
  kind: 'full',
  verifiedNote: 'Every arithmetic, coding-shift, Pythagoras, ranking, counting-figure, calendar odd-day and clock-angle worked example and practice answer has been independently verified against standard mathematical formulas. Concepts align with Bihar STET Paper II and BPSC TRE syllabus units RE.1 (Verbal reasoning) and RE.2 (Non-verbal and analytical). Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, exam-ready chapter covering both Verbal Reasoning (RE.1) and Non-Verbal & Analytical Reasoning (RE.2): Coding–Decoding with EJOTY and opposite-letter pairs, Blood Relations with family-tree notation, Direction Sense and shadow tricks, Order & Ranking (including overlapping traps), Series, Analogy, Odd One Out, Syllogism Venn diagrams and Either–Or rules, Mirror & Water Images, Figure Series & Counting Figures, Linear/Circular Seating & Floor Puzzles, and Calendar Odd Days & Clock Angles.',
    why: 'Logical and analytical reasoning carries guaranteed, high-accuracy marks across Bihar STET Paper II, BPSC TRE, and general competitive papers. Unlike memorisation-heavy GK, reasoning relies on roughly twenty repeatable formulas and visual templates — once you lock in EJOTY, family-tree symbols, Venn diagrams, counting formulas, odd days and the clock angle formula, you can solve almost every reasoning question in under 40 seconds with near-100 % accuracy.',
    outcomes: [
      'Decode letter-shift, opposite-letter, number and substitution (Chinese) codes rapidly using EJOTY and the sum-27 rule.',
      'Draw error-free family trees to solve pointing-to-a-person, puzzle and coded blood-relation problems without guessing gender.',
      'Compute shortest distances using Pythagoras, track 90°/45° clockwise and anticlockwise turns, and solve sunrise/sunset shadow problems.',
      'Apply ranking formulas for total count, position interchange, and non-overlapping vs overlapping between-count, alongside series, analogy and classification rules.',
      'Test syllogism conclusions with Venn diagrams, identify valid Either–Or complementary pairs, and evaluate Statement–Conclusion/Assumption items without outside bias.',
      'Determine mirror and water images of letters, words and clocks, count triangles/squares/rectangles in partitioned grids, solve linear/circular/floor puzzles, and compute exact calendar days and clock angles.'
    ],
    prereq: [
      'Basic arithmetic: addition, subtraction, multiplication, division and remainders (modulo 7)',
      'Squares of integers up to 25 and familiarity with right-angled triangles (Pythagoras theorem)',
      'English alphabet order from A to Z'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Coding–Decoding: EJOTY, opposite pairs, letter-shift, number and substitution coding',
      level: 1,
      blocks: [
        { t: 'p', text: '**Coding** is the process of transforming a meaningful word, number or sentence into an encrypted form using a fixed, hidden rule. **Decoding** is the reverse process: discovering that hidden rule from one or two given examples and applying it cleanly to a target word. Every coding question in Bihar STET and BPSC TRE is deterministic — there is never any guesswork once you write down the numerical positions of the letters.' },
        { t: 'p', text: 'The single biggest speed multiplier in verbal reasoning is knowing the forward alphabetical position of every letter from **A = 1** to **Z = 26** without counting on your fingers. Instead of memorising 26 isolated numbers, anchor your memory on **EJOTY**, which marks every 5th letter: **E = 5, J = 10, O = 15, T = 20, Y = 25**. Any neighbour is at most two steps away — for instance, **M** is two steps before O (`15 − 2 = 13`), **R** is two steps before T (`20 − 2 = 18`), and **W** is two steps before Y (`25 − 2 = 23`). A secondary anchor, **CFILORUX** (`3, 6, 9, 12, 15, 18, 21, 24`), gives every 3rd letter if you prefer finer spacing.' },
        { t: 'p', text: 'Equally vital is the **opposite-letter (reverse-position) rule**. If you count backward from Z = 1 to A = 26, the forward position and reverse position of any letter always add up to **27**. Two letters whose forward positions sum to 27 are called **opposite-letter pairs**: `A ↔ Z (1+26)`, `B ↔ Y (2+25)`, `C ↔ X (3+24)`, `D ↔ W (4+23)`, `E ↔ V (5+22)`, `F ↔ U (6+21)`, `G ↔ T (7+20)`, `H ↔ S (8+19)`, `I ↔ R (9+18)`, `J ↔ Q (10+17)`, `K ↔ P (11+16)`, `L ↔ O (12+15)`, and `M ↔ N (13+14)`. Memorising them with everyday pairs — *AZad, BoY, CruX, DeW, EVen, FUll, GT Road, High School, Indian Railway, Jungle Queen, KanPur, LOve, MaN* — lets you spot an opposite-letter code in two seconds flat.' },
        { t: 'formula', name: 'Reverse position & opposite-letter rule', html: 'Reverse position = 27 − Forward position   |   Opposite pair: pos(L₁) + pos(L₂) = 27', vars: [['Forward position', 'A = 1, B = 2, …, Z = 26 (anchored by EJOTY: 5, 10, 15, 20, 25)'], ['Reverse position', 'Z = 1, Y = 2, …, A = 26']] },
        { t: 'table', title: 'The six high-frequency coding–decoding patterns', head: ['Pattern type', 'How it works', 'Quick example', 'How to spot it'], rows: [
          ['Constant letter shift', 'Every letter shifts by the same `+k` or `−k` (wrapping Z → A).', '`BIHAR` (+2) → `DKJCT`', 'Differences between paired letters are identical'],
          ['Progressive / alternating shift', 'Shifts grow (`+1, +2, +3…`) or alternate (`+2, −1, +2, −1`).', '`CODE` (+1,+2,+3,+4) → `DQGI`', 'Differences form a simple arithmetic pattern'],
          ['Opposite-letter coding', 'Each letter is replaced by its sum-27 partner (`A↔Z`, `M↔N`).', '`PATNA` → `KZGMZ` (P↔K, A↔Z, T↔G, N↔M, A↔Z)', 'Forward positions of input + output pairs always sum to 27'],
          ['Reversal + shift / cross-pair', 'Word is reversed first, or split into halves / pairs and swapped, then shifted.', '`MIND` reversed `DNIM` (+1) → `EOJN`', 'First letter of input matches last letter of output'],
          ['Number / symbol coding', 'Letters map to forward positions, reverse positions, sum of digits, or total letter sum.', '`CAT` = `3 + 1 + 20 = 24`', 'Output is a single number or digit string'],
          ['Substitution / Chinese coding', 'Sentences are coded into nonsense words; eliminate common words across 2–3 sentences.', '`"pic vic"` = `"cold tea"`, `"pic nic"` = `"hot tea"` → `pic = tea`', '3–4 short coded phrases given together; order is usually scrambled']
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Eliminate options from the last letter first', text: 'In MCQ exams, many distractors share the exact same first two letters. After decoding the first letter to narrow down choices, immediately decode the **last letter** (or the one position where the remaining options differ). You often confirm the right option after decoding only 2 of 8 letters.' },
        { t: 'callout', kind: 'trap', title: 'Order trap in Chinese (substitution) coding', text: 'In sentence coding like `"pic vic nic"` means `"winter is cold"`, **never assume** the first code word matches the first English word (`pic ≠ winter` automatically). Words are almost always shuffled. Always intersect two sentences that share **exactly one** English word and **exactly one** code word.' },
        { t: 'example', n: '1.1', level: 1, title: 'Opposite-letter and progressive-shift decoding', problem: '(a) In a certain code, `COMPUTER` is written as `XLNKFGVI`. How is `KEYBOARD` written in that code? (b) In another code, `PATNA` is written as `RDXSG`. How is `BIHAR` written?', recognise: 'Check sums of corresponding positions first (sum = 27 → opposite letters); if not, check differences.', method: 'Write forward positions via EJOTY and compare input vs output letter by letter.', steps: [
          '(a) Positions of `COMPUTER`: C(3), O(15), M(13), P(16), U(21), T(20), E(5), R(18). Positions of `XLNKFGVI`: X(24), L(12), N(14), K(11), F(6), G(7), V(22), I(9). Every pair sums to 27 (`3+24`, `15+12`, `13+14`, `16+11`, `21+6`, `20+7`, `5+22`, `18+9`).',
          'Apply the opposite-letter rule (`27 − pos`) to `KEYBOARD`: K(11)→P(16), E(5)→V(22), Y(25)→B(2), B(2)→Y(25), O(15)→L(12), A(1)→Z(26), R(18)→I(9), D(4)→W(23) → `PVBYLZIW`.',
          '(b) Positions of `PATNA`: P(16), A(1), T(20), N(14), A(1). Positions of `RDXSG`: R(18), D(4), X(24), S(19), G(7). Differences: `+2, +3, +4, +5, +6` (a clean progressive shift). Apply `+2, +3, +4, +5, +6` to `BIHAR` (`2, 9, 8, 1, 18`): B+2=D(4), I+3=L(12), H+4=L(12), A+5=F(6), R+6=X(24) → `DLLFX`.'
        ], answer: '(a) `PVBYLZIW`; (b) Using progressive shift `+2, +3, +4, +5, +6`, `BIHAR` → `DLLFX`.', verify: 'For (a), K(11)+P(16)=27 and D(4)+W(23)=27. For (b), `2+2=4(D)`, `9+3=12(L)`, `8+4=12(L)`, `1+5=6(F)`, `18+6=24(X)`.' },
        { t: 'example', n: '1.2', level: 2, title: 'Number coding and Chinese (substitution) coding', problem: '(a) If `CAT = 24` and `DOG = 26`, what is the code for `TIGER`? (b) In a language, `"pic vic nic"` means `"winter is cold"`, `"to nic re"` means `"summer is hot"`, and `"re pic boo"` means `"winter and summer"`. Find the code for `"cold"` and `"and"`.', recognise: '(a) Small integer output → sum of forward letter positions. (b) Three coded sentences → common-word elimination.', method: 'Compute letter sums for (a); intersect pairs of sentences for (b).', steps: [
          '(a) Check `CAT`: C(3) + A(1) + T(20) = 24. Check `DOG`: D(4) + O(15) + G(7) = 26. Both match the exact sum of forward positions.',
          'Compute `TIGER`: T(20) + I(9) + G(7) + E(5) + R(18) = 59.',
          '(b) Compare Sentence 1 (`"pic vic nic"` = `"winter is cold"`) and Sentence 2 (`"to nic re"` = `"summer is hot"`). The only common English word is `"is"` and the only common code word is `"nic"`, so **`nic = is`**.',
          'Compare Sentence 1 and Sentence 3 (`"re pic boo"` = `"winter and summer"`). Common English word = `"winter"`, common code = `"pic"`, so **`pic = winter`**.',
          'From Sentence 1, removing `pic` (winter) and `nic` (is) leaves **`vic = cold`**.',
          'Compare Sentence 2 and Sentence 3: common word = `"summer"`, common code = `"re"`, so **`re = summer`**. Removing `re` and `pic` from Sentence 3 leaves **`boo = and`**.'
        ], answer: '(a) `TIGER = 59`; (b) `"cold" = vic` and `"and" = boo`.', verify: 'Every word in all three sentences is uniquely mapped: `pic=winter, nic=is, vic=cold, re=summer, to=hot, boo=and`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Coding–Decoding mein sabse pehle **EJOTY (`5, 10, 15, 20, 25`)** aur **Opposite pairs (sum = 27, jaise A–Z, B–Y, M–N)** pakke kar lo. Jab bhi letter code dikhe, pehle positions likh kar difference ya sum = 27 check karo. Chinese coding mein kabhi order mat maan lena — hamesha do sentences mein **common word** kaat kar code nikalo.' }
      ]
    },
    {
      id: 't2',
      title: '2. Blood Relations: family-tree notation, pointing problems and coded relations',
      level: 1,
      blocks: [
        { t: 'p', text: '**Blood Relations** tests your ability to map kinship links accurately across two, three or even four generations. Attempting to solve a long relationship sentence purely in your head is the #1 cause of silly mistakes under exam time pressure. The professional method is to translate every sentence into a tiny **family tree** using five universal symbols.' },
        { t: 'p', text: 'In standard family-tree notation, we mark a **male** with `+` (or a square), a **female** with `−` (or a circle), a **married couple** with `=` (double horizontal line), **siblings** with a single horizontal line `—`, and a **parent-to-child** step with a vertical downward line `|`. People on the same horizontal row belong to the same generation (siblings, cousins, spouses, brothers/sisters-in-law), people one level up belong to the parents’ generation (father, mother, uncle, aunt, in-laws), and people two levels up belong to the grandparents’ generation.' },
        { t: 'svg', svg: familyTreeSvg, title: 'Blood relation family-tree symbols and a 3-generation example', caption: 'Every generation occupies its own horizontal level; gender is marked explicitly only when stated or logically forced (e.g., spouse of a male is female).' },
        { t: 'p', text: 'Blood-relation questions appear in three classic exam formats: (1) **Pointing / Dialogue problems** ("Pointing to a photograph, Ravi says…"), (2) **Puzzle / Statement-chain problems** (5–6 clues describing a family of 6–8 members), and (3) **Coded relations** (`A + B` means A is the father of B). Each format has a fast, foolproof solving strategy.' },
        { t: 'list', items: [
          '**Pointing problems (Backtracking method):** Find the word **"my"** (the speaker) inside the quotation. Start from **"my"** and walk backward or outward one phrase at a time. For example, `"my father’s mother"` = my paternal grandmother; `"her only son"` = my father; `"his daughter"` = my sister (or myself if the speaker is female).',
          '**Puzzle problems (Anchor + Gender lock):** Never assume a person’s gender from their name (names like *Kiran, Suman, Harjot, Sonu* or letters `A, B, C` are gender-neutral). Only mark `+` or `−` when a clue explicitly states it (`"A is the brother of B"` fixes A as `+`, but leaves B’s gender unknown!) or when a married couple forces the partner’s gender.',
          '**Coded relations (Direction + Generation-Gap filter):** First check whether `A + B` describes **A** (left-to-right: "A is father of B") or **B** (right-to-left: "B is father of A" — a classic exam trap!). Next, use **gender** and **generation gap** (`+1` for parent, `0` for sibling/spouse, `−1` for child) to eliminate 2–3 MCQ options instantly before drawing any tree.'
        ] },
        { t: 'table', title: 'Essential kinship terminology (English & Hindi equivalents)', head: ['English term', 'Exact meaning', 'Generation relative to self'], rows: [
          ['Paternal uncle / aunt', 'Father’s brother (*Chacha/Tau*) or father’s sister (*Bua*)', '+1 (Parents’ gen)'],
          ['Maternal uncle / aunt', 'Mother’s brother (*Mama*) or mother’s sister (*Mausi*)', '+1 (Parents’ gen)'],
          ['Brother-in-law', 'Spouse’s brother (*Sala/Devar/Jeth*) OR sister’s husband (*Jija*)', '0 (Same gen)'],
          ['Sister-in-law', 'Spouse’s sister (*Sali/Nanad*) OR brother’s wife (*Bhabhi*)', '0 (Same gen)'],
          ['Nephew / Niece', 'Brother’s or sister’s son (*Bhatija/Bhanja*) / daughter (*Bhatiji/Bhanji*)', '−1 (Children’s gen)'],
          ['Cousin', 'Child of any paternal or maternal uncle or aunt (gender-neutral in English)', '0 (Same gen)']
        ] },
        { t: 'callout', kind: 'trap', title: '"Only son" vs "Only child" — and the gender trap', text: 'If someone says `"only son of my grandfather"`, that person is **my father** (or paternal uncle if maternal grandfather). However, `"only son"` does **not** rule out daughters — the grandfather can still have daughters! By contrast, `"only child"` means zero siblings of any gender. Also remember: `"A is the father of B"` tells you A is male (`+`), NOT that B is male.' },
        { t: 'callout', kind: 'shortcut', title: 'Generation-gap shortcut for coded relations', text: 'Assign `+1` to parent codes (father/mother), `0` to sibling/spouse codes (brother/sister/husband/wife), and `−1` to child codes (son/daughter). If an MCQ asks *"Which expression shows P is the maternal grandfather of Q?"*, P must be **male (`+`)** and the sum of generation gaps from P to Q must equal **`+2`**. Any option where P is female or the gap is not `+2` is eliminated in 3 seconds.' },
        { t: 'example', n: '2.1', level: 1, title: 'Pointing-to-a-person backtracking problem', problem: 'Pointing to a photograph of a boy, Ravi says, "He is the only son of the only daughter of my father’s mother." How is the boy in the photograph related to Ravi?', recognise: 'Dialogue/pointing problem with "my" → break at "my" (Ravi) and step outward phrase by phrase.', method: 'Replace each nested phrase with a single kinship term relative to Ravi.', steps: [
          'Start at **"my"** = Ravi (`+`).',
          'Step 1: **"my father’s mother"** = Ravi’s paternal grandmother (`−`).',
          'Step 2: **"the only daughter of [paternal grandmother]"** = Ravi’s father’s sister = Ravi’s **paternal aunt** (*Bua*, `−`).',
          'Step 3: **"the only son of [Ravi’s paternal aunt]"** = Ravi’s aunt’s son = Ravi’s **cousin** (`+`).'
        ], answer: 'The boy is Ravi’s **cousin**.', verify: 'Ravi and the boy share the same paternal grandmother (Gen +2) through different parents (brother and sister in Gen +1), so they are first cousins in Gen 0.' },
        { t: 'example', n: '2.2', level: 2, title: 'Decoding a multi-operator coded blood relation', problem: 'If `A + B` means A is the father of B, `A − B` means A is the sister of B, `A ÷ B` means A is the mother of B, and `A × B` means A is the brother of B, how is `P` related to `T` in the expression `P + Q − R ÷ S × T`?', recognise: 'Coded blood relation (left-to-right definitions) → check generation sum and draw the mini tree.', method: 'Translate each adjacent pair from left to right and stack generations vertically.', steps: [
          '`P + Q`: P (`+`) is the father of Q (P is in Gen +1, Q in Gen 0).',
          '`Q − R`: Q (`−`) is the sister of R (Q and R are siblings in Gen 0; both are children of P).',
          '`R ÷ S`: R (`−`) is the mother of S (R is in Gen 0, S is in Gen −1).',
          '`S × T`: S (`+`) is the brother of T (S and T are siblings in Gen −1; T’s gender is unknown, and R is T’s mother too).',
          'Trace from T up to P: T’s mother is R, and R’s father is P. Therefore, P is T’s **maternal grandfather** (*Nana*).'
        ], answer: 'P is the **maternal grandfather** of T.', verify: 'Generation gap from P to T = `(+1) + 0 + (+1) + 0 = +2`, and P is male (`+`) through T’s mother R (`−`).' },
        { t: 'hinglish', text: '**Hinglish recap:** Blood relation ke sawal dimaag mein mat uljhao — chhota sa **family tree** banao (`+` male, `−` female, `=` shaadi, horizontal = bhai-behen, vertical = maa-baap/bacche). Pointing wale sawal mein hamesha **"my"** se peeche ki taraf break karo, aur naam dekh kar kabhi gender assume mat karo!' }
      ]
    },
    {
      id: 't3',
      title: '3. Direction Sense & Shadow Problems: 8-direction compass, turns and Pythagoras',
      level: 1,
      blocks: [
        { t: 'p', text: '**Direction Sense** problems track a person or vehicle moving through a sequence of straight segments and turns, then ask for one of three things: (1) the **final facing direction**, (2) the **shortest (straight-line) distance** between start and end, or (3) the **direction of the end point relative to the start point** (or vice versa). Always orient your rough sketch with **North pointing straight up**, **South down**, **East to the right**, and **West to the left**.' },
        { t: 'p', text: 'Between the four **cardinal directions** (N, E, S, W — spaced 90° apart) sit four **ordinal (inter-cardinal) directions**: **North-East (NE)**, **South-East (SE)**, **South-West (SW)**, and **North-West (NW)**, making eight directions spaced **45°** apart. Every **right turn** means rotating **90° clockwise (CW)**, and every **left turn** means rotating **90° anticlockwise (ACW)**. Two consecutive right turns (180°) reverse your direction; four right turns (360°) bring you back to your original facing direction; three right turns (270° CW) equal one left turn (90° ACW).' },
        { t: 'svg', svg: compassSvg, title: '8-direction compass and Pythagoras shortest-distance triangle', caption: 'Track North–South (dy) and East–West (dx) displacements separately; the shortest distance is always the hypotenuse √(dx² + dy²).' },
        { t: 'p', text: 'For **facing-direction-only** questions (where distances do not matter), skip drawing altogether and use the **Net Turn Cancellation** method: add all clockwise angles (Right = +90°), add all anticlockwise angles (Left = −90°), take the net angle, and apply that single rotation to the initial direction. For **shortest-distance** questions, track coordinates `(dx, dy)` where East is `+x`, West is `−x`, North is `+y`, and South is `−y`. Once you have the net horizontal displacement `dx` and net vertical displacement `dy`, Pythagoras gives the exact straight-line distance.' },
        { t: 'formula', name: 'Shortest (crow-flies) distance & net displacement', html: 'd = √(dx² + dy²)   where   dx = East − West,   dy = North − South', vars: [['dx', 'net East–West displacement (positive = East, negative = West)'], ['dy', 'net North–South displacement (positive = North, negative = South)'], ['d', 'shortest straight-line distance between start and end']] },
        { t: 'p', text: 'Memorising the five most common **Pythagorean triplets** saves square-root arithmetic in the exam hall: **(3, 4, 5)**, **(5, 12, 13)**, **(8, 15, 17)**, **(7, 24, 25)**, and scaled versions like **(6, 8, 10)**, **(9, 12, 15)**, **(12, 16, 20)**, and **(10, 24, 26)**. If `dx = 5` and `dy = 12`, you immediately know `d = 13` without squaring and adding.' },
        { t: 'h', text: 'Morning and evening shadow problems' },
        { t: 'p', text: 'Shadow problems look tricky until you anchor on one physical law: **a shadow always falls directly opposite the Sun**. In the **morning (after sunrise)**, the Sun is in the **East**, so every object’s shadow falls toward the **West**. In the **evening (before sunset)**, the Sun is in the **West**, so every shadow falls toward the **East**. At **12:00 noon** (Sun directly overhead), there is effectively no directional shadow.' },
        { t: 'table', title: 'Shadow side by facing direction (Morning vs Evening)', head: ['Person is facing', 'Morning shadow (falls West)', 'Evening shadow (falls East)'], rows: [
          ['North', 'To their **Left**', 'To their **Right**'],
          ['South', 'To their **Right**', 'To their **Left**'],
          ['East', '**Behind** them', 'In **Front** of them'],
          ['West', 'In **Front** of them', '**Behind** them']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Odometer vs GPS straight line', text: 'Total distance walked is what a bike’s **odometer** records (every metre travelled along every turn). Shortest distance is what a **GPS straight line** (as the crow flies) measures between the start pin and end pin — always less than or equal to the total distance walked.' },
        { t: 'callout', kind: 'mistake', title: 'Mixing up "from start" vs "from end" and "facing"', text: 'Read the last sentence twice! If you walk 8 km North and 6 km East, you are **facing East**, you are in the **North-East** direction *from the starting point*, and the starting point is in the **South-West** direction *from you*. Reversing the reference point is the single most common direction-sense error.' },
        { t: 'example', n: '3.1', level: 1, title: 'Multi-turn walk: shortest distance, direction from start and final facing', problem: 'Priya walks 10 m North from her home, turns right and walks 6 m, then turns right again and walks 2 m. How far is she from her home (shortest distance), in which direction is she from her home, and which direction is she facing now?', recognise: 'Sequence of cardinal moves and 90° turns → track `(dx, dy)` components and apply Pythagoras.', method: 'Update facing direction after each turn, accumulate N/S and E/W components, then compute `√(dx² + dy²)`.', steps: [
          'Leg 1: 10 m **North** → `dy = +10`, `dx = 0`, facing North.',
          'Turn right (90° CW from North) → now facing **East**. Leg 2: 6 m East → `dx = +6`, `dy = +10`.',
          'Turn right (90° CW from East) → now facing **South**. Leg 3: 2 m South → `dy = 10 − 2 = +8` (North), `dx = +6` (East).',
          'Shortest distance: `d = √(dx² + dy²) = √(6² + 8²) = √(36 + 64) = √100 = 10 m`.',
          'Since `dx > 0` (East) and `dy > 0` (North), she is **North-East** of her home, while currently **facing South**.'
        ], answer: 'Shortest distance = **10 m**; direction from home = **North-East**; currently facing **South**.', verify: 'Total walked = `10 + 6 + 2 = 18 m`, while straight-line hypotenuse of `(6, 8)` is the `(6, 8, 10)` Pythagorean triplet.' },
        { t: 'example', n: '3.2', level: 2, title: 'Morning face-to-face shadow problem', problem: 'One morning after sunrise, Amit and Sumit were talking to each other face-to-face in a park. If Sumit’s shadow fell exactly to Amit’s right, which direction was Amit facing?', recognise: 'Morning + shadow to left/right → fix shadow direction as West first, then map to the named person’s hand.', method: 'Identify shadow direction (West), match it to Amit’s right hand, and deduce Amit’s facing direction.', steps: [
          'It is **morning** (after sunrise), so the Sun is in the **East** and **every** shadow — including Sumit’s — falls toward the **West**.',
          'The problem states that this shadow (West) lies to **Amit’s right**.',
          'Imagine standing so that **West is to your right** (and East is to your left): you must be facing **South**.',
          'Since Amit and Sumit are face-to-face, Amit faces **South** and Sumit faces **North**.'
        ], answer: 'Amit was facing **South** (and Sumit was facing North).', verify: 'From the shadow table: facing South in the morning puts West (the shadow) on your right.' },
        { t: 'hinglish', text: '**Hinglish recap:** North hamesha upar rakho. Right turn = **90° clockwise**, Left turn = **90° anticlockwise**. Shortest distance ke liye bas `East − West` aur `North − South` nikaal kar `√(dx² + dy²)` laga do. Shadow wale sawal mein bas itna yaad rakho: **subah shadow West mein**, **shaam ko shadow East mein** — phir dekh lo woh direction kis haath par pad rahi hai!' }
      ]
    },
    {
      id: 't4',
      title: '4. Order & Ranking, Alphabet/Number Series, Analogy and Odd One Out',
      level: 1,
      blocks: [
        { t: 'p', text: 'Unit RE.1.2 groups four rapid-fire verbal aptitude skills that appear in virtually every Bihar STET and BPSC TRE paper: **Order & Ranking**, **Alphabet & Number Series**, **Analogy**, and **Odd One Out (Classification)**. Each rewards crisp formula discipline rather than slow trial-and-error.' },
        { t: 'h', text: 'Order and Ranking: core formulas, interchange and overlapping traps' },
        { t: 'p', text: 'When a single person’s rank is known from both ends of a row (left and right, or top and bottom), adding the two ranks counts that person **twice**. Subtracting 1 gives the exact total: **`Total = Left + Right − 1`**. Rearranging gives the rank from the opposite end: **`Right = Total − Left + 1`**.' },
        { t: 'formula', name: 'Ranking: Total, Interchange & Between-Count', html: 'Total = L + R − 1   |   Max Total = L + R + B   |   Min Total (overlap) = L + R − B − 2', vars: [['L, R', 'ranks from Left (or Top) and Right (or Bottom)'], ['B', 'number of people strictly between the two persons (overlap valid only if B ≤ min(L, R) − 2)']] },
        { t: 'p', text: 'Two advanced ranking variations trap unprepared students: **Position Interchange** and **Between-Count (Non-Overlapping vs Overlapping)**. In an interchange problem, A starts at `L₁` from the left and B starts at `R₁` from the right; after swapping seats, A’s new position from the left is `L₂`. Because A now sits in B’s old seat, we know that exact seat’s rank from both ends (`L₂` from left and `R₁` from right), so **`Total = L₂ + R₁ − 1`**. The number of people strictly between them is **`|L₂ − L₁| − 1`**, and B’s new rank from the right shifts by the exact same delta: **`R₂ = R₁ + (L₂ − L₁)`**.' },
        { t: 'p', text: 'In a **between-count** problem, you are given A’s rank `L` from the left, B’s rank `R` from the right, and `B` people strictly between them. There are **two** possible arrangements: (1) **Non-overlapping (Maximum total)**: A sits to the left of B, so **`Total_max = L + R + B`**; (2) **Overlapping (Minimum total)**: A crosses past B so A is to the right of B, counting the `B` middle people plus both A and B twice, giving **`Total_min = L + R − B − 2`**. Always check the feasibility guard: overlapping is possible **only if `B ≤ min(L, R) − 2`** (otherwise one person would fall past the end of the row!).' },
        { t: 'h', text: 'Alphabet & Number Series, Analogy and Odd One Out' },
        { t: 'p', text: 'For **Number Series**, follow a fixed 4-step inspection hierarchy instead of staring randomly: (1) take **first differences** between consecutive terms; if constant, it is an arithmetic progression; (2) if first differences vary smoothly, take **second differences** (difference of differences); (3) if numbers grow rapidly, check **multiplication + offset** (`×2 + 1`, `×3 − 2`), **squares (`n² ± 1, n² ± n`)**, **cubes (`n³ ± 1`)**, or **prime numbers** (`2, 3, 5, 7, 11, 13, 17, 19, 23, 29`); (4) if numbers rise and fall irregularly, split into **two alternating (odd/even position) series**. For **Alphabet Series**, convert letters to numbers (`A = 1…Z = 26`) and apply the same difference check; for **repeated letter-group series** (like `a_ba_b_ab`), count the total length (say 12 or 16) and factor it into equal repeating blocks (`3×4` or `4×4`).' },
        { t: 'table', title: 'Common Analogy and Odd-One-Out classification lenses', head: ['Category', 'Relationship / Property to check', 'Illustrative pair or group'], rows: [
          ['Semantic analogy', 'Worker : Workplace, Tool : Function, Country : Capital, Quantity : Unit, Study : Subject', '`Doctor : Hospital :: Teacher : School`; `Volt : Potential :: Watt : Power`'],
          ['Numeric analogy', '`n : n²`, `n : n² + n`, `n : n³ ± 1`, digit sum, prime shift', '`4 : 64 :: 5 : 125` (cubes); `6 : 42 :: 7 : 56` (`n(n+1)`)'],
          ['Numeric Odd One Out', 'Check in priority order: Prime vs Composite → Square/Cube → Divisibility → Digit sum', '`17, 23, 29, 27` → `27` (only composite / cube)'],
          ['Letter Odd One Out', 'Uniform gap between letters, vowel/consonant count, opposite-letter pairs', '`ACE, GIK, MOQ, RTW` → `RTW` (gaps `+2,+3` instead of `+2,+2`)']
        ] },
        { t: 'callout', kind: 'trap', title: 'The Overlapping Rank feasibility guard', text: 'Students blindly plug into `L + R − B − 2` even when overlapping is impossible! Suppose A is 5th from left, B is 8th from right, and 4 people sit between them. Because `min(5, 8) − 2 = 3`, and `4 > 3`, A cannot cross past B with 4 people between them (there are only 4 seats to A’s left!). Here, **only** the non-overlapping total `5 + 8 + 4 = 17` is valid.' },
        { t: 'callout', kind: 'shortcut', title: 'Difference-of-differences cracks 70 % of number series', text: 'Whenever a number series grows steadily without doubling, write the gaps below the terms, and if those gaps still grow, write the gaps of the gaps. Almost every polynomial series (`n² + c`, `n² + n`, triangular numbers) reveals a constant row by the second difference.' },
        { t: 'example', n: '4.1', level: 2, title: 'Position interchange in a row', problem: 'In a row of students facing North, Riya is 12th from the left and Aman is 17th from the right. When they interchange their positions, Riya becomes 20th from the left. Find: (a) total students in the row, (b) number of students between Riya and Aman, and (c) Aman’s new position from the right.', recognise: 'Two people swap seats and one person’s new rank is given → use `Total = New_A + Old_B − 1`.', method: 'Identify the shared seat (Aman’s old seat = Riya’s new seat) and apply the three interchange formulas.', steps: [
          '(a) After swapping, Riya sits in Aman’s old seat, which is 20th from the left and 17th from the right. `Total = 20 + 17 − 1 = 36` students.',
          '(b) Riya moved from 12th to 20th from the left (a jump of `20 − 12 = 8` seats). Strictly between them sit `8 − 1 = 7` students.',
          '(c) Aman shifts by the exact same `+8` seats toward the left, so his new rank from the right = `17 + 8 = 25th`.'
        ], answer: 'Total = **36**; between them = **7**; Aman’s new rank from the right = **25th**.', verify: 'Aman now sits in Riya’s old seat (12th from left): `12 + 25 − 1 = 36`, matching the total.' },
        { t: 'example', n: '4.2', level: 2, title: 'Maximum vs minimum total (overlapping between-count)', problem: 'In a queue, A is 14th from the front, B is 18th from the back, and there are 6 people strictly between them. Find the maximum and minimum possible number of people in the queue.', recognise: 'Two ranks + between-count with no order stated → compute both non-overlapping (max) and overlapping (min) after checking the feasibility guard.', method: 'Apply `L + R + B` for max; verify `B ≤ min(L, R) − 2`, then apply `L + R − B − 2` for min.', steps: [
          'Maximum (non-overlapping): `Total_max = 14 + 18 + 6 = 38`.',
          'Check overlap feasibility: `min(14, 18) − 2 = 12`. Since `6 ≤ 12`, overlapping is completely valid.',
          'Minimum (overlapping): `Total_min = 14 + 18 − 6 − 2 = 24`.'
        ], answer: 'Maximum = **38**; Minimum = **24**.', verify: 'In a queue of 24, B (18th from back) is `24 − 18 + 1 = 7th` from the front. Between 7th (B) and 14th (A) sit positions 8, 9, 10, 11, 12, 13 — exactly 6 people!' },
        { t: 'example', n: '4.3', level: 1, title: 'Number series and mixed alphanumeric series', problem: 'Find the next term in: (a) `3, 8, 18, 33, 53, ?` and (b) `B2D, E5H, H8L, K11P, ?`.', recognise: '(a) Steady growth → first/second differences. (b) Three-slot alphanumeric code → track each slot independently.', method: 'Compute consecutive differences for (a); split (b) into First letter, Middle number, Last letter.', steps: [
          '(a) First differences: `8 − 3 = 5`, `18 − 8 = 10`, `33 − 18 = 15`, `53 − 33 = 20`. Each gap increases by `+5`, so the next gap is `+25`. Next term = `53 + 25 = 78`.',
          '(b) First letters: `B(2), E(5), H(8), K(11)` → `+3` each time → `11 + 3 = 14 = N`.',
          'Middle numbers: `2, 5, 8, 11` → `+3` each time → `14`.',
          'Last letters: `D(4), H(8), L(12), P(16)` → `+4` each time → `16 + 4 = 20 = T`. Combined term: `N14T`.'
        ], answer: '(a) **78**; (b) **`N14T`**.', verify: 'Second difference of (a) is constant `+5`; each slot of (b) is an exact arithmetic progression.' },
        { t: 'hinglish', text: '**Hinglish recap:** Ranking ka basic formula hai `Total = Left + Right − 1`. Jab do log apni jagah **interchange** karein, toh ek ki nayi rank + doosre ki purani rank − 1 seedha total de deta hai. Between-count mein **Maximum** ke liye `L + R + B` aur **Minimum (overlap)** ke liye `L + R − B − 2` lagao — bas pehle check kar lena ki `B ≤ min(L, R) − 2` ho!' }
      ]
    },
    {
      id: 't5',
      title: '5. Syllogism & Statement–Conclusion: Venn diagrams, Either–Or and assumptions',
      level: 2,
      blocks: [
        { t: 'p', text: '**Syllogism** is deductive logic in its purest exam form. You are given two or three **Statements** (premises) and asked which **Conclusions** logically follow. The golden rule of syllogism is **formal validity**: treat every given statement as 100 % true even if it contradicts real life (for instance, *"All cats are mountains"*). A definite conclusion follows **if and only if it is true in EVERY valid Venn diagram** that satisfies all given statements. If you can draw even one valid diagram where a definite conclusion fails, that conclusion is **false**.' },
        { t: 'p', text: 'Every syllogism statement falls into one of four categorical types: **All A are B** (Universal Affirmative, `A`), **Some A are B** (Particular Affirmative, `I`), **No A is B** (Universal Negative, `E`), and **Some A are not B** (Particular Negative, `O`). Start by drawing the **minimal (basic) Venn diagram** — keeping circles as separate as the statements allow — and then mentally test whether overlapping or coinciding circles could break a conclusion.' },
        { t: 'svg', svg: syllogismSvg, title: 'The four categorical syllogism Venn diagrams', caption: 'A definite conclusion must hold across all possible diagrams, whereas a "possibility" conclusion only needs one valid diagram.' },
        { t: 'table', title: 'Immediate inferences and multi-premise syllogism laws', head: ['Given premise(s)', 'Definitely follows', 'Does NOT definitely follow (common trap)'], rows: [
          ['All A are B', 'Some B are A; Some A are B', 'All B are A (B can be larger than A)'],
          ['Some A are B', 'Some B are A', 'Some A are not B (all A could actually be inside B!)'],
          ['No A is B', 'No B is A; Some A are not B; Some B are not A', 'Any positive link between A and B'],
          ['Some A are not B', '(No reversed definite inference)', 'Some B are not A; No A is B'],
          ['Some A are B + Some B are C', 'No definite link between A and C', 'Some A are C (A and C may not touch at all)'],
          ['No A is B + No B is C', 'No definite link between A and C', 'No A is C (A and C could overlap or even be equal!)']
        ] },
        { t: 'h', text: 'The Either–Or complementary-pair rule' },
        { t: 'p', text: 'When two conclusions individually fail because the premises leave a relationship uncertain (for example, A and C might overlap or might be disjoint), **one of the two may still be guaranteed to be true**. You mark **"Either I or II follows"** if and only if **all three conditions** hold simultaneously:' },
        { t: 'list', items: [
          '**Condition 1 (Both individually false):** Neither Conclusion I nor Conclusion II follows definitely on its own.',
          '**Condition 2 (Same subject and predicate terms):** Both conclusions talk about the exact same pair of terms (say `A` and `C`).',
          '**Condition 3 (Valid complementary pair — one positive, one negative):** The pair must be either **`Some A are C` + `No A is C`** (order of terms can swap in both), OR **`All A are C` + `Some A are not C`** (subject and predicate order must stay identical for `All + Some not`).'
        ] },
        { t: 'h', text: 'Statement–Conclusion and Statement–Assumption rules' },
        { t: 'p', text: 'Outside formal syllogism, verbal reasoning papers test short real-world passages in **Statement–Conclusion** and **Statement–Assumption** questions. A **Conclusion** is what follows *after* the statement as a direct, necessary consequence — reject any option that imports outside knowledge, makes a huge leap, or inserts extreme words like **`only`, `all`, `never`, `always`, `every`, `best`** unless the statement itself justifies them. An **Assumption** is the hidden belief the speaker took for granted *before* making the statement. Valid assumptions are practical, positive, and directly linked to the statement’s intent: an advertisement assumes readers may be interested and respond; a public warning ("Do not lean out of the train door") assumes passengers might otherwise lean out and that warnings influence behaviour.' },
        { t: 'callout', kind: 'trap', title: '"All + No" is NOT an Either–Or pair!', text: 'Many students mistakenly mark Either–Or for `I. All A are C` and `II. No A is C`. Test the middle case where **some A are C and some A are not C**: in that diagram, **both** "All A are C" and "No A is C" are simultaneously false! Therefore `All + No` is **Neither I nor II follows**, NEVER Either–Or.' },
        { t: 'callout', kind: 'exam', title: 'Definite vs Possibility conclusions', text: 'In modern exams, watch for the keyword **"is a possibility"** or **"can be"**. While `"Some pens are pencils"` is FALSE when pens and pencils merely *might* overlap, `"Some pens being pencils is a possibility"` is **TRUE** because at least one valid diagram allows them to overlap.' },
        { t: 'example', n: '5.1', level: 2, title: 'Syllogism with complementary Either–Or check', problem: 'Statements: (1) Some pens are books. (2) Some books are pencils. Conclusions: I. Some pens are pencils. II. No pen is a pencil. Determine which conclusion(s) follow.', recognise: 'Two "Some" statements joined by middle term `books` → no definite link between `pens` and `pencils`; check the 3 Either–Or conditions.', method: 'Test basic (disjoint) and possible (overlapping) diagrams for pens and pencils, then verify the Either–Or checklist.', steps: [
          'Draw basic Venn diagram: `Pens` overlaps `Books`, and `Books` overlaps `Pencils`, with `Pens` and `Pencils` kept disjoint. In this valid diagram, Conclusion I ("Some pens are pencils") is **false**.',
          'Draw a second valid diagram where `Pens` and `Pencils` also overlap inside or outside `Books`. In this diagram, Conclusion II ("No pen is a pencil") is **false**.',
          'Check Either–Or conditions: (1) Both I and II are individually false ✓; (2) Both share the exact same terms (`pens`, `pencils`) ✓; (3) They form a valid complementary pair (`Some + No`) ✓.',
          'Because pens and pencils must either share at least one element (`Some`) or share zero elements (`No`), one of the two conclusions is guaranteed to hold.'
        ], answer: '**Either Conclusion I or Conclusion II follows.**', verify: 'No third state exists between "at least one overlap" (`Some`) and "zero overlap" (`No`).' },
        { t: 'example', n: '5.2', level: 2, title: 'Evaluating Statement–Assumption without outside bias', problem: 'Statement: "Install our solar water heater and reduce your winter electricity bill by up to 40 %," says an advertisement by Company X. Assumptions: I. People want to reduce their winter electricity bills. II. No other company manufactures solar water heaters.', recognise: 'Advertisement statement → check what the advertiser implicitly assumes vs extreme unsupported claims.', method: 'Test each assumption for direct necessity and watch for extreme words like "no other" or "only".', steps: [
          'Assumption I: Company X highlights "reduce your winter electricity bill by up to 40 %" as its main selling point. That makes sense only if the advertiser assumes customers care about lowering electricity bills → **Implicit (Valid)**.',
          'Assumption II: Uses the extreme phrase **"No other company"**. The advertisement never claims a monopoly, nor is a monopoly needed for the ad to work → **Not implicit (Invalid)**.'
        ], answer: '**Only Assumption I is implicit.**', verify: 'Assumption I directly motivates the ad’s claim; Assumption II introduces an unsupported extreme absolute.' },
        { t: 'hinglish', text: '**Hinglish recap:** Syllogism mein real-life logic mat lagao — jo statement mein likha hai wahi 100 % sach hai. Definite conclusion tabhi sahi hoga jab woh **har possible Venn diagram** mein sahi ho. **Either–Or** ke 3 rule yaad rakho: dono akela galat, same terms, aur pair **`Some + No`** ya **`All + Some not`** (`All + No` kabhi Either–Or nahi hota!).' }
      ]
    },
    {
      id: 't6',
      title: '6. Mirror Images & Water Images: symmetric letters, words and clock shortcuts',
      level: 2,
      blocks: [
        { t: 'p', text: 'Non-verbal reasoning (RE.2) begins with spatial reflections: **Mirror Images** and **Water Images**. Both follow rigid geometric rules that eliminate guessing once you separate the horizontal axis from the vertical axis.' },
        { t: 'p', text: 'A **Mirror Image** assumes a vertical mirror placed to the right (or left) of an object, unless the question draws the mirror line horizontally. In a vertical mirror reflection, **Left and Right swap completely**, while **Top and Bottom remain unchanged**. When you reflect a multi-character word or number like `BIHAR`, two things happen together: (1) the **order of characters reverses** (the last letter `R` appears closest to the mirror, becoming the first character on the left of the reflection), and (2) **each individual character flips left-to-right**.' },
        { t: 'p', text: 'A **Water Image** is a reflection across a horizontal surface placed directly below the object. Here, **Top and Bottom swap completely**, while **Left and Right remain unchanged**. Crucially, for a word like `BIHAR` reflected in water, the **letter order stays left-to-right** (`B` stays under `B`, `R` stays under `R`), and only each individual character flips upside down.' },
        { t: 'svg', svg: mirrorClockSvg, title: 'Mirror flip vs Water flip and the 11:60 Clock Mirror shortcut', caption: 'In a vertical mirror, left and right swap (reversing word order and reflecting clocks across the 12–6 axis). In water, only top and bottom swap.' },
        { t: 'table', title: 'Mirror-symmetric vs Water-symmetric capital letters and digits', head: ['Reflection type', 'Axis flipped', 'Unchanged capital letters', 'Count', 'Memory aid'], rows: [
          ['Mirror Image (vertical mirror)', 'Left ↔ Right (Top/Bottom fixed)', '`A, H, I, M, O, T, U, V, W, X, Y`', '11 letters', '*A HIM O TUVWXY*'],
          ['Water Image (horizontal below)', 'Top ↔ Bottom (Left/Right fixed)', '`B, C, D, E, H, I, K, O, X`', '9 letters', '*BCDE HIK OX*'],
          ['Both Mirror AND Water', 'Both axes symmetric', '`H, I, O, X`', '4 letters', '*HIOX*'],
          ['Digits (standard symmetric font)', 'Mirror: `0, 8`; Water: `0, 3, 8`', 'Lowercase mirror: `i, l, o, v, w, x`', '—', 'Check asymmetric hooks on `2, 4, 5, 6, 7, 9`']
        ] },
        { t: 'h', text: 'Clock Mirror-Time and Water-Time shortcuts' },
        { t: 'p', text: 'When an unnumbered analog clock is viewed in a vertical mirror, the 12–6 vertical diameter stays fixed while every other hour reflects across it (`1 ↔ 11`, `2 ↔ 10`, `3 ↔ 9`, `4 ↔ 8`, `5 ↔ 7`). Because opposite reflected times always sum to **12:00** (written as **`11:60`** for easy minute subtraction), you never need to draw a clock face:' },
        { t: 'formula', name: 'Clock Mirror-Time & Water-Time Shortcuts', html: 'Mirror Time = 11:60 − Actual Time  (use 23:60 for 12:xx)   |   Water Time = 18:30 − Actual (or 17:90 if M > 30)', vars: [['11:60', 'equivalent to 12:00; use for times from 1:00 to 11:59'], ['23:60', 'equivalent to 24:00; use for times from 12:01 to 12:59'], ['18:30 / 17:90', 'standard exam convention for horizontal water-reflection time']] },
        { t: 'callout', kind: 'shortcut', title: 'Two-second check on MCQ mirror/water options', text: 'For a word mirror image, immediately inspect the **first character** of each option (which must be the horizontally flipped **last** letter of the original word) — this usually kills 2–3 options on sight. For a water image, inspect the **first letter** directly below the original first letter (vertical flip, same position).' },
        { t: 'callout', kind: 'mistake', title: 'Reversing word order in a water image', text: 'The most frequent RE.2 mistake is reversing the order of letters in a **water image** (`EXAM` turned into `MAXE` upside down). Remember: water sits **underneath** the word, like a lake reflecting a signboard — the left end of the board stays on the left in the water!' },
        { t: 'example', n: '6.1', level: 1, title: 'Counting symmetric letters in Mirror vs Water images', problem: 'How many capital letters in the word `MATHS` remain completely unchanged in (a) a vertical Mirror Image, and (b) a Water Image? Also state which letter appears first from the left in each reflection.', recognise: 'Compare each letter of `MATHS` against the 11 mirror-symmetric and 9 water-symmetric sets.', method: 'Test `M, A, T, H, S` one by one against `A, H, I, M, O, T, U, V, W, X, Y` and `B, C, D, E, H, I, K, O, X`.', steps: [
          '(a) Mirror check: `M` (yes), `A` (yes), `T` (yes), `H` (yes), `S` (no — flips left-to-right). Count = **4 unchanged letters**.',
          'In the vertical mirror image, the word order reverses, so the flipped **`S`** appears first on the left.',
          '(b) Water check: `M` (no, becomes W-like), `A` (no, becomes V-like), `T` (no, inverted), `H` (yes), `S` (no). Count = **1 unchanged letter (`H`)**.',
          'In the water image, left-to-right order stays intact, so the vertically flipped **`M`** appears first on the left.'
        ], answer: '(a) **4 letters** (`M, A, T, H`), starts with flipped `S`; (b) **1 letter** (`H`), starts with flipped `M`.', verify: '`H` is in `{H, I, O, X}`, the only 4 letters unchanged in both mirror and water.' },
        { t: 'example', n: '6.2', level: 2, title: 'Clock mirror-time and water-time calculations', problem: 'Find the mirror image time of (a) `4:42` and (b) `12:35`. Also find the standard exam water-image time of (c) `7:20`.', recognise: 'Clock reflection times → apply `11:60 − T`, `23:60 − T`, and `18:30 − T`.', method: 'Subtract hours from hours and minutes from minutes directly.', steps: [
          '(a) `4:42` lies between 1:00 and 11:59 → `11:60 − 4:42`: hours `11 − 4 = 7`, minutes `60 − 42 = 18` → **`7:18`**.',
          '(b) `12:35` is in the 12 o’clock hour → use `23:60 − 12:35`: hours `23 − 12 = 11`, minutes `60 − 35 = 25` → **`11:25`**.',
          '(c) Water time for `7:20` (since `M = 20 ≤ 30`, use `18:30`): `18:30 − 7:20` = hours `11`, minutes `10` → **`11:10`**.'
        ], answer: '(a) **`7:18`**; (b) **`11:25`**; (c) **`11:10`**.', verify: 'Check mirror sums: `4:42 + 7:18 = 11:60 = 12:00`; `12:35 + 11:25 = 23:60 = 24:00`.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Mirror image** mein Left–Right palat jaata hai aur word ka order ulta ho jaata hai (**11 letters** same rehte hain: *A HIM O TUVWXY*). **Water image** mein Top–Bottom palat jaata hai par word ka order wahi rehta hai (**9 letters** same: *BCDE HIK OX*). Clock mirror time ke liye bas **`11:60`** (ya 12 bajne par **`23:60`**) se ghata do!' }
      ]
    },
    {
      id: 't7',
      title: '7. Figure Series & Counting Figures: rotation rules and exact grid formulas',
      level: 2,
      blocks: [
        { t: 'p', text: '**Figure Series** questions present 4 or 5 boxes showing a progressive visual transformation and ask for the next box. Rather than trying to absorb the whole picture at once, isolate **one element at a time** (say, a dot, an arrow, or a shaded corner) and track its movement across frames 1 → 2 → 3 → 4. Five transformation mechanisms cover virtually every exam series: (1) **Rotation** (`45°, 90°, 135°, 180°` CW or ACW, either constant or increasing like `+45°, +90°, +135°`), (2) **Perimeter shift** (moving half-side or one-side along the box border), (3) **Element addition or deletion** (adding one line segment or dot per step), (4) **Alternating flip/shading** (black ↔ white or mirror flip every step), and (5) **Cyclic symbol shift** (three symbols rotating places across corners).' },
        { t: 'h', text: 'Counting Figures: exact formulas for triangles, squares and rectangles' },
        { t: 'p', text: 'Manual counting of overlapping triangles, squares and rectangles under time pressure almost always misses 1 or 2 hidden composite shapes. Instead, break every standard exam figure into known **base templates** with exact closed-form formulas.' },
        { t: 'svg', svg: countingGridSvg, title: 'Core counting-figure templates: partitioned triangle, diagonal square and 3 × 3 grid', caption: 'Sum elementary base numbers for vertex-partitioned triangles, double the elementary regions in a diagonal square, and use Σi² for grid squares.' },
        { t: 'table', title: 'Master counting-figures formula reference', head: ['Figure type', 'Exact formula', 'Quick benchmark values'], rows: [
          ['Triangle with `n` lines from apex to base (`k = n + 1` base parts)', '`k(k + 1) / 2 = (n + 1)(n + 2) / 2`', '`k=3 → 6`; `k=4 → 10`; `k=5 → 15`'],
          ['Same triangle + `h` horizontal cuts (`H = h + 1` levels)', '`H × k(k + 1) / 2`', '`k=4, H=3 → 30` triangles'],
          ['Square / quadrilateral with both diagonals (4 elementary parts)', '`4 × 2 = 8` triangles', 'With 2 midlines too (8 parts): `8 × 2 = 16`'],
          ['`p` diagonal-squares joined side by side in a row', '`8p + 2(p − 1) = 10p − 2` triangles', '`p=2 → 18`; `p=3 → 28` triangles'],
          ['Squares in an `n × n` square grid', '`Σ i² = n(n + 1)(2n + 1) / 6`', '`2×2 → 5`; `3×3 → 14`; `4×4 → 30`; `5×5 → 55`'],
          ['Squares in an `m × n` rectangular grid (`m ≤ n`)', '`m·n + (m−1)(n−1) + …` down to factor `1`', '`3×4 → 12 + 6 + 2 = 20` squares'],
          ['Total rectangles in an `m × n` grid (including squares)', '`[m(m + 1) / 2] × [n(n + 1) / 2]`', '`3×3 → 36`; `3×4 → 60`; `4×4 → 100`'],
          ['Only non-square rectangles in an `m × n` grid', '`Total rectangles − Total squares`', '`3×3 → 36 − 14 = 22`; `4×4 → 100 − 30 = 70`']
        ] },
        { t: 'formula', name: 'Grid Squares & Rectangles (m × n grid)', html: 'Squares (n×n) = n(n+1)(2n+1)/6   |   Rectangles (m×n) = [m(m+1)/2] × [n(n+1)/2]', vars: [['m, n', 'number of rows and columns of elementary unit cells'], ['Rectangles', 'counts every axis-aligned rectangle, including all squares']] },
        { t: 'p', text: 'Why does the rectangle formula work? An `m × n` grid of unit cells is bounded by **`m + 1` horizontal grid lines** and **`n + 1` vertical grid lines**. Choosing **any 2** horizontal lines (`C(m+1, 2) = m(m+1)/2`) and **any 2** vertical lines (`C(n+1, 2) = n(n+1)/2`) uniquely defines one axis-aligned rectangle! That combinatorial proof guarantees you will never forget the formula under pressure.' },
        { t: 'callout', kind: 'trap', title: '"How many rectangles?" vs "How many ONLY rectangles?"', text: 'In geometry and competitive exams, **every square is a rectangle**. So a `3 × 3` grid has **36 rectangles** in total (`6 × 6`). Only if the question explicitly asks for *"rectangles that are NOT squares"* (or *"only rectangles"*) do you subtract the 14 squares to answer **`36 − 14 = 22`**.' },
        { t: 'callout', kind: 'shortcut', title: 'Decompose composite figures into blocks + junctions', text: 'When a figure joins two diagonal squares side by side, count each square separately (`8 + 8 = 16`), then count **only the new triangles that cross the shared boundary** (`2` large junction triangles) → `18`. Always count `Parts + Junctions` so nothing is double-counted or missed.' },
        { t: 'example', n: '7.1', level: 2, title: 'Counting triangles with vertical partitions and horizontal cuts', problem: 'A triangle has 4 straight lines drawn from its top vertex to its base, and 2 horizontal lines drawn parallel to the base cutting across all vertical lines. Find the total number of triangles.', recognise: 'Apex-to-base lines + parallel horizontal cuts → use `H × k(k + 1) / 2`.', method: 'Convert lines to segments (`k = n + 1`) and horizontal cuts to levels (`H = h + 1`), then multiply.', steps: [
          'Number of lines from apex to base `n = 4` → base is divided into `k = 4 + 1 = 5` elementary segments.',
          'Triangles standing on one horizontal base = `k(k + 1) / 2 = 5 × 6 / 2 = 15`.',
          'Number of horizontal cuts `h = 2` → together with the original base, there are `H = 2 + 1 = 3` horizontal bases (levels).',
          'Total triangles = `3 × 15 = 45`.'
        ], answer: '**45 triangles** in total.', verify: 'Each of the 3 horizontal bases supports `1 + 2 + 3 + 4 + 5 = 15` distinct triangles sharing the top apex; `3 × 15 = 45`.' },
        { t: 'example', n: '7.2', level: 2, title: 'Counting squares, rectangles and non-square rectangles in a 4 × 5 grid', problem: 'In a `4 × 5` rectangular grid (4 rows and 5 columns of unit squares), find: (a) the total number of squares, (b) the total number of rectangles, and (c) the number of rectangles that are NOT squares.', recognise: 'Non-square `m × n` grid (`m = 4, n = 5`) → use decreasing-product sum for squares and `[m(m+1)/2]×[n(n+1)/2]` for rectangles.', method: 'Compute squares by size (`1×1` up to `4×4`), then compute total rectangles and subtract.', steps: [
          '(a) Squares in `4 × 5`: `4×5` (`1×1`) + `3×4` (`2×2`) + `2×3` (`3×3`) + `1×2` (`4×4`) = `20 + 12 + 6 + 2 = 40` squares.',
          '(b) Row combinations = `4 × 5 / 2 = 10`. Column combinations = `5 × 6 / 2 = 15`. Total rectangles = `10 × 15 = 150`.',
          '(c) Non-square rectangles = `Total rectangles − Total squares = 150 − 40 = 110`.'
        ], answer: '(a) **40 squares**; (b) **150 total rectangles**; (c) **110 non-square rectangles**.', verify: 'For a `4 × 5` grid, `C(5,2) × C(6,2) = 10 × 15 = 150`, and `40 + 110 = 150`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Figure series mein ek-ek element (arrow, dot, shading) ko alag track karo. Counting figures ke teen golden formulas yaad rakho: (1) Vertex se base tak `k` parts wale triangle mein `k(k+1)/2` triangles; (2) Diagonal square mein **8** triangles; (3) `m × n` grid mein squares ke liye `m×n + (m−1)(n−1) + …` aur rectangles ke liye `[m(m+1)/2] × [n(n+1)/2]`.' }
      ]
    },
    {
      id: 't8',
      title: '8. Seating Arrangement & Analytical Puzzles: linear, circular and floor puzzles',
      level: 2,
      blocks: [
        { t: 'p', text: '**Seating Arrangement and Analytical Puzzles** (RE.2.2) often carry 3 to 5 linked questions from a single paragraph — get the layout right and you score a whole block of marks at once. The secret is never to read clues blindly from top to bottom; instead, follow the **4-Step Anchor Method**: (1) scan all clues and separate **definite (fixed) clues** (ends, middle, fixed floor) from **relative clues** (`A` is 2nd left of `B`) and **negative clues** (`E` is not adjacent to `C`); (2) place the **strongest anchor** first (either a fixed end/floor or the person mentioned in the most clues); (3) if a clue allows two placements, draw **two parallel mini-cases** side by side and strike out the invalid case as soon as a clue contradicts it; (4) verify every single clue against your finished diagram.' },
        { t: 'svg', svg: seatingSvg, title: 'Circular seating (facing centre) and Linear seating (North vs South)', caption: 'When facing the centre of a circle, Left is Clockwise and Right is Anticlockwise. Facing outward reverses both.' },
        { t: 'h', text: 'Linear vs Circular Left–Right rules' },
        { t: 'table', title: 'Left and Right orientation across every seating type', head: ['Arrangement & Facing', 'Person’s Left', 'Person’s Right', 'Key watch-out'], rows: [
          ['Linear row — **Facing North** (default if unstated)', 'Your Left (West)', 'Your Right (East)', 'Matches your own hands naturally'],
          ['Linear row — **Facing South**', 'Your Right (East)', 'Your Left (West)', 'Exact opposite of your hands!'],
          ['Circular — **Facing Centre (Inward)**', '**Clockwise (CW)**', '**Anticlockwise (ACW)**', 'Place your anchor at the bottom (6 o’clock) facing up'],
          ['Circular — **Facing Outward**', '**Anticlockwise (ACW)**', '**Clockwise (CW)**', 'Exact opposite of facing centre']
        ] },
        { t: 'p', text: 'In **circular seating**, placing your first anchor person at the **bottom of the circle (6 o’clock)** when facing the centre is a huge practical trick: because a person at 6 o’clock faces straight up (North), their left and right match your own left and right immediately! Remember also that an **exact opposite seat** exists only when the total number of people `N` is **even** (`N / 2` seats away in either direction).' },
        { t: 'h', text: 'Floor, Box and Multi-Attribute Puzzles' },
        { t: 'p', text: 'For **floor puzzles** (e.g., 5 or 7 people living on floors 1 to 5, ground = 1, top = 5), immediately draw a fixed numbered vertical table from top floor down to floor 1. For **box puzzles** (stacked boxes without fixed floor numbers), build relative vertical chains (`A — _ — B`) first and merge them once the total stack height is reached. Watch two linguistic precision points that appear in almost every puzzle:' },
        { t: 'list', items: [
          '**"Who / Which" vs "And / But":** In `"A sits second to the left of B, who sits opposite C"`, the word **"who"** refers to the **immediately preceding person (`B`)**. In `"A sits second to the left of B, and sits opposite C"`, the word **"and"** (or **"but"**) refers to the **first person (`A`)**.',
          '**"Two floors above" vs "Two floors between":** `"A lives two floors above B"` means `Floor(A) = Floor(B) + 2` (only **one** floor lies strictly between them, e.g. Floor 4 and Floor 2). `"Two floors are between A and B"` means `|Floor(A) − Floor(B)| = 3` (e.g. Floor 4 and Floor 1).'
        ] },
        { t: 'callout', kind: 'analogy', title: 'Sit at the round dining table yourself', text: 'If you ever freeze on clockwise vs anticlockwise in a circular puzzle, imagine sitting in the chair at the bottom of the circle looking at the middle of the table: your left hand points to the chair on your left (moving **clockwise** around the rim) and your right hand points **anticlockwise**.' },
        { t: 'callout', kind: 'trap', title: 'Misreading "second to the right" as "two people between"', text: '`"B sits second to the right of A"` means there is **1 person** between A and B (count steps: 1st right, 2nd right). Similarly, `"third to the left"` means **2 people** between them. Always count **k − 1** seats between two people separated by "k-th to the left/right".' },
        { t: 'example', n: '8.1', level: 2, title: '6-person circular seating arrangement facing the centre', problem: 'Six friends A, B, C, D, E and F sit around a circular table facing the centre. B sits second to the right of A. C sits directly opposite A. D sits to the immediate left of B. E does not sit adjacent to C. (a) Who sits opposite B? (b) Who sits to the immediate right of F?', recognise: 'Even circular table (6 seats) facing centre → place anchor A at 6 o’clock; use Left = CW, Right = ACW.', method: 'Number seats 1 to 6 clockwise (1 = 12 o’clock, 2 = 2 o’clock, 3 = 4 o’clock, 4 = 6 o’clock, 5 = 8 o’clock, 6 = 10 o’clock) and place each clue in order.', steps: [
          'Place anchor **A at Seat 4** (6 o’clock, facing up/centre).',
          'B is 2nd to the **right (ACW)** of A(4): 1st right is Seat 3, 2nd right is **Seat 2** → **B = 2**.',
          'C sits directly opposite A(4): opposite of Seat 4 is **Seat 1** → **C = 1**.',
          'D sits to the immediate **left (CW)** of B(2): moving clockwise from Seat 2 reaches **Seat 3** → **D = 3**.',
          'Only Seats 5 and 6 remain for E and F. Since E cannot sit adjacent to C(1) — whose neighbours are Seat 6 and Seat 2 — E must take **Seat 5**, leaving **F = 6**.',
          'Final clockwise order: `1: C, 2: B, 3: D, 4: A, 5: E, 6: F`. Opposite B(2) is **E(5)**. Immediate right (ACW) of F(6) is **E(5)**.'
        ], answer: '(a) **E** sits opposite B; (b) **E** sits to the immediate right of F.', verify: 'Check every clue on `1:C, 2:B, 3:D, 4:A, 5:E, 6:F`: B is 2nd ACW of A ✓; C opposite A ✓; D is CW of B ✓; E not next to C ✓.' },
        { t: 'example', n: '8.2', level: 2, title: '5-floor building puzzle', problem: 'Five people P, Q, R, S and T live on floors 1 to 5 of a building (ground floor = 1, top floor = 5). R lives on floor 4. Exactly two people live between R and P. Q lives immediately above T. S lives on an odd-numbered floor above R. Determine who lives on each floor.', recognise: 'Fixed numbered floors (1 to 5) → draw a vertical 5-row table and place fixed clues first.', method: 'Fix R and S, deduce P from the between-count, then fit the adjacent `(Q, T)` block.', steps: [
          'Fixed clue: **R = Floor 4**.',
          'Exactly two people live between R(4) and P → P must be 3 floors away (`4 − 3 = 1`, since `4 + 3 = 7` is impossible) → **P = Floor 1**.',
          'S lives on an odd-numbered floor above R(4) → the only floor above 4 is 5 (which is odd) → **S = Floor 5**.',
          'Remaining floors are 3 and 2. Since Q lives immediately above T, **Q = Floor 3** and **T = Floor 2**.'
        ], answer: 'Floor 5: **S**, Floor 4: **R**, Floor 3: **Q**, Floor 2: **T**, Floor 1: **P**.', verify: 'Between R(4) and P(1) live Q(3) and T(2) — exactly 2 people; Q is immediately above T; S(5) is odd and above R(4).' },
        { t: 'hinglish', text: '**Hinglish recap:** Seating puzzle mein sabse pehle **fixed clue (anchor)** bithao. Circular table par agar sab **centre** ki taraf dekh rahe hain, toh **Left = Clockwise** aur **Right = Anticlockwise**; outward dekh rahe hon toh bilkul ulta. Sentence mein **"who"** paas wale bande ke liye aata hai aur **"and"** pehle bande ke liye!' }
      ]
    },
    {
      id: 't9',
      title: '9. Calendar & Clock: leap years, odd days, day of week and clock angles',
      level: 3,
      blocks: [
        { t: 'p', text: '**Calendar** and **Clock** problems are pure applied arithmetic — zero ambiguity once you master two foundational ideas: **Odd Days** (remainders modulo 7) for calendars, and **Relative Angular Speed (`5.5°/min`)** for clocks.' },
        { t: 'h', text: 'Calendar: Leap Years, Odd Days and finding the exact Day of the Week' },
        { t: 'p', text: 'A Gregorian year is a **leap year (366 days, February = 29)** if it satisfies one of two rules: (1) a **non-century year** (not ending in `00`) must be divisible by **4** (e.g., 2024, 2028 = leap; 2026 = ordinary); (2) a **century year** (ending in `00`) must be divisible by **400** (e.g., 1600, 2000, 2400 = leap; **1700, 1800, 1900, 2100 = NOT leap**!).' },
        { t: 'p', text: 'The number of days left over after forming complete 7-day weeks (`days mod 7`) is called the count of **Odd Days**. An **ordinary year** has `365 = 52 × 7 + 1` → **1 odd day** (so if 1 Jan is Monday in an ordinary year, 31 Dec of that same year is also Monday, and 1 Jan next year shifts to Tuesday). A **leap year** has `366 = 52 × 7 + 2` → **2 odd days** (1 Jan next year jumps forward by 2 days, provided 29 Feb falls between the two dates).' },
        { t: 'table', title: 'Century, Month and Day-of-Week Odd-Day reference', head: ['Block', 'Exact calculation', 'Odd days (`mod 7`)', 'Day code (for final sum)'], rows: [
          ['100 years', '76 ordinary + 24 leap = `76 + 48 = 124`', '**5** (Friday)', '`0` = Sunday'],
          ['200 years', '`2 × 5 = 10 ≡ 3`', '**3** (Wednesday)', '`1` = Monday'],
          ['300 years', '`3 × 5 = 15 ≡ 1`', '**1** (Monday)', '`2` = Tuesday'],
          ['400 years', '`4 × 5 + 1` (year 400 is leap) `= 21 ≡ 0`', '**0** (Sunday)', '`3` = Wednesday'],
          ['31-day months', 'Jan, Mar, May, Jul, Aug, Oct, Dec (`31 = 4×7 + 3`)', '**3**', '`4` = Thursday'],
          ['30-day months', 'Apr, Jun, Sep, Nov (`30 = 4×7 + 2`)', '**2**', '`5` = Friday'],
          ['February', 'Ordinary `28 → 0`; Leap `29 → 1`', '**0** or **1**', '`6` = Saturday']
        ] },
        { t: 'p', text: 'Notice a famous exam deduction directly from the century table: because 100, 200, 300 and 400 years give 5, 3, 1 and 0 odd days respectively, the **last day of any century** (31 Dec 1900, 2000, 2100…) can ONLY be **Friday, Wednesday, Monday or Sunday** — it can **never** be Tuesday, Thursday or Saturday! Also remember the **calendar repetition rule** (within a century without crossing a non-leap century like 1900 or 2100): a **leap year** repeats its entire calendar after **+28 years**; a **Leap + 1** year repeats after **+6 years**; **Leap + 2** and **Leap + 3** years repeat after **+11 years**.' },
        { t: 'h', text: 'Clock: Angular Speed, Angle Formula and Coinciding / Right-Angle Counts' },
        { t: 'p', text: 'A clock dial is a full **360°** circle divided into 12 hour spaces (`30°` each) and 60 minute spaces (`6°` each). The **minute hand** travels `360° / 60 = 6° per minute`. The **hour hand** travels `360° / 12 = 30° per hour = 0.5° per minute`. Therefore, the minute hand gains **`6° − 0.5° = 5.5°` (or `11/2` degrees) per minute** on the hour hand. At time `H:M`, the hour hand sits at `30H + 0.5M` degrees from 12, and the minute hand sits at `6M` degrees from 12. Subtracting gives the universal **Clock Angle Formula**:' },
        { t: 'formula', name: 'Clock Angle & Exact Hand-Position Time', html: 'θ = |30H − 5.5M|   (if θ > 180°, smaller angle = 360° − θ)   |   M = (2/11)(30H ± θ)', vars: [['H', 'hour (1 to 12; use 0 for 12 o’clock if preferred)'], ['M', 'minutes past the hour (0 to 59)'], ['θ', 'angle in degrees between the hour and minute hands']] },
        { t: 'table', title: 'Special clock hand positions in 12 hours vs 24 hours (1 day)', head: ['Hand position', 'Angle', 'In 12 hours', 'In 24 hours (1 day)', 'Why not 12 / 24?'], rows: [
          ['Coincide (together)', '`0°`', '**11 times**', '**22 times**', 'Between 11 and 1 they coincide only once (at 12:00); gap = `65 5/11` min'],
          ['Opposite (180° apart)', '`180°`', '**11 times**', '**22 times**', 'Between 5 and 7 they are opposite only once (at 6:00)'],
          ['Straight line (0° OR 180°)', '`0°` or `180°`', '**22 times**', '**44 times**', 'Combines both coinciding (11) and opposite (11) positions'],
          ['Right angle (perpendicular)', '`90°`', '**22 times**', '**44 times**', 'Normally twice/hour, but loses 1 during 2–4 (shared 3:00) and 1 during 8–10 (shared 9:00)']
        ] },
        { t: 'callout', kind: 'trap', title: 'Straight line vs Opposite — and Reflex vs Smaller angle', text: 'Read carefully: hands are **opposite** `22` times a day, but in a **straight line** `44` times a day (because coinciding hands at `0°` also form a straight line!). Likewise, if `|30H − 5.5M|` gives `210°`, that is the **reflex angle**; the smaller angle between the hands is `360° − 210° = 150°`.' },
        { t: 'callout', kind: 'shortcut', title: 'Why 100 years has 24 leap years, not 25', text: 'Dividing 100 by 4 gives 25, but the 100th year itself is a century year not divisible by 400 — so it is ordinary! That leaves **24 leap years** and **76 ordinary years** (`76 + 24×2 = 124 ≡ 5` odd days).' },
        { t: 'example', n: '9.1', level: 3, title: 'Finding the exact day of the week: 15 August 1947', problem: 'What day of the week was **15 August 1947** (India’s Independence Day)?', recognise: 'Exact calendar date → split completed years into `400k + century + remaining years`, add current-year months, and reduce modulo 7.', method: 'Compute odd days up to 31 Dec 1946, then add odd days from 1 Jan 1947 to 15 Aug 1947.', steps: [
          'Completed years before 1947 = `1946 = 1600 + 300 + 46`.',
          '`1600 years` (multiple of 400) = **0 odd days**; `300 years` = **1 odd day**.',
          'In `46 years`, leap years = `floor(46 / 4) = 11`, ordinary years = `46 − 11 = 35`. Odd days = `11×2 + 35×1 = 57`. Remainder `57 mod 7 = 1` odd day.',
          'In 1947 (ordinary year, Feb = 28 → 0), odd days up to 15 Aug: Jan(3) + Feb(0) + Mar(3) + Apr(2) + May(3) + Jun(2) + Jul(3) + 15 = `31`. Remainder `31 mod 7 = 3` odd days.',
          'Total odd days = `0 + 1 + 1 + 3 = 5`. In the day code (`0 = Sun … 5 = Fri`), `5` corresponds to **Friday**.'
        ], answer: '**Friday**.', verify: 'Historical calendar record confirms 15 August 1947 was a Friday.' },
        { t: 'example', n: '9.2', level: 2, title: 'Clock angle calculation (direct vs reflex subtraction)', problem: 'Find the smaller angle between the hour and minute hands at (a) `3:40` and (b) `10:20`.', recognise: 'Given `H:M` → plug directly into `θ = |30H − 5.5M|` and subtract from `360°` if `θ > 180°`.', method: 'Evaluate `30H` and `5.5M`, take absolute difference, check against `180°`.', steps: [
          '(a) At `3:40`: `θ = |30(3) − 5.5(40)| = |90 − 220| = 130°`. Since `130° ≤ 180°`, the smaller angle is **`130°`** (reflex angle = `230°`).',
          '(b) At `10:20`: `θ = |30(10) − 5.5(20)| = |300 − 110| = 190°`. Since `190° > 180°`, `190°` is the reflex angle; the smaller angle is `360° − 190° = 170°`.'
        ], answer: '(a) **`130°`**; (b) **`170°`**.', verify: 'At 10:20, the hour hand is 1/3 past 10 (`310°`) and the minute hand is at 4 (`120°`): clockwise from 4 to 10:20 is `190°`, so the shorter arc through 12 is `170°`.' },
        { t: 'example', n: '9.3', level: 3, title: 'Exact time when clock hands coincide between 4 and 5 o’clock', problem: 'At what exact time between 4 and 5 o’clock will the hour and minute hands of a clock coincide (form a 0° angle)?', recognise: 'Finding exact minute `M` for angle `θ = 0°` → use `M = (2/11)(30H ± θ)`.', method: 'Set `H = 4` and `θ = 0` in the exact-time formula.', steps: [
          'Substitute `H = 4, θ = 0`: `M = (2/11)(30 × 4) = 240 / 11` minutes.',
          'Convert to a mixed fraction: `240 = 11 × 21 + 9`, so `M = 21 9/11` minutes.'
        ], answer: '**`21 9/11` minutes past 4** (i.e., `4:21 9/11`).', verify: 'Plug `H = 4, M = 240/11` back into `|30H − 5.5M|`: `|120 − (11/2)(240/11)| = |120 − 120| = 0°`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Calendar mein **100, 200, 300, 400 saal ke odd days = `5, 3, 1, 0`** ratt lo, aur yaad rakho **1900 leap year nahi hai** (century ko 400 se divide karna padta hai). Clock ka brahmastra formula hai **`|30H − 5.5M|`** — agar jawab `180°` se bada aaye toh `360°` se ghata do. 12 ghante mein hands **11 baar coincide** aur **22 baar right angle** banate hain (24 ghante mein 22 aur 44 baar)!' }
      ]
    },
    {
      id: 't10',
      title: '10. Exam facts, high-frequency reasoning traps and revision strategy',
      level: 3,
      blocks: [
        { t: 'p', text: 'In Bihar STET Paper II and BPSC TRE exams, students rarely lose reasoning marks because a concept is unknown — they lose marks to **predictable, 10-second wording traps** planted specifically to catch hurried readers. Reviewing the master trap table below before every mock test turns those traps into free marks.' },
        { t: 'table', title: 'High-frequency STET / BPSC TRE reasoning traps', head: ['Common exam trap', 'Exact truth & safeguard'], rows: [
          ['Treating **1900** (or 1700, 1800, 2100) as a leap year', 'False — century years must be divisible by **400**. Only 1600, 2000, 2400 are leap years; **1900 had 28 days in February** (1 odd day).'],
          ['Marking **Either–Or** for `All A are C` + `No A is C`', 'False — `All + No` can both be false simultaneously! Valid Either–Or pairs are only **`Some + No`** and **`All + Some not`** (same terms, both individually false).'],
          ['Forgetting **overlapping rank** when asked for "minimum total"', 'Non-overlapping gives Maximum (`L + R + B`); overlapping gives **Minimum (`L + R − B − 2`)**, valid whenever `B ≤ min(L, R) − 2`.'],
          ['Reporting the **reflex angle** (> 180°) as the clock angle', 'When `|30H − 5.5M| > 180°`, subtract from **360°** unless the question explicitly asks for the *reflex* angle.'],
          ['Confusing **Opposite (22/day)** with **Straight line (44/day)**', 'Opposite (`180°`) happens 11 times in 12 h (22/day); Straight line (`0°` OR `180°`) happens **22 times in 12 h (44/day)**!'],
          ['Reversing letter order in a **Water Image**', 'Water reflects vertically below — left-to-right letter order stays **unchanged**! Only a vertical mirror reverses word order.'],
          ['Assuming **gender from a name** or reversing **who / and**', 'Never assign `+`/`−` from a name alone; in seating puzzles, **"who"** refers to the second (adjacent) person while **"and/but"** refers to the first person.'],
          ['Counting **non-square rectangles** when asked for "rectangles"', 'Every square is a rectangle. Total rectangles in `m × n` = `[m(m+1)/2] × [n(n+1)/2]`. Subtract squares only if asked for *"only rectangles / non-square rectangles"*.']
        ] },
        { t: 'callout', kind: 'recognise', title: '5-Second Question Recognition Guide (RE.1 & RE.2)', text: 'See **word → code** → check EJOTY shifts or sum-27 opposites. See **pointing / `A + B` symbols** → draw 3-gen tree (`+`, `−`, `=`, `|`) & backtrack from "my". See **N/E/S/W + shortest distance** → `√(dx² + dy²)`; **sunrise/sunset** → shadow West/East. See **rank + swap / between** → `L+R−1`, `L+R+B`, `L+R−B−2`. See **All/Some/No** → Venn diagrams + 3 Either–Or checks. See **mirror clock** → `11:60 − T`. See **grid / triangle cuts** → `k(k+1)/2`, `Σi²`, `[m(m+1)/2]×[n(n+1)/2]`. See **date / clock angle** → odd days (`5,3,1,0`) / `|30H − 5.5M|`.' },
        { t: 'h', text: 'Three-pass exam execution and revision plan' },
        { t: 'list', items: [
          '**Pass 1 — Instant 20-second scorers (do first):** Direct Coding–Decoding, Mirror/Water Images, Clock Mirror-Time, Simple Ranking, Analogy, Odd One Out, and Direction-facing questions. Bank these marks quickly to build momentum.',
          '**Pass 2 — Formula & Diagram scorers (30–45 seconds):** Clock Angles, Calendar Odd Days, Counting Figures, Syllogism Venn Diagrams, Coded Blood Relations, and Multi-turn Pythagoras Direction problems.',
          '**Pass 3 — Multi-clue Puzzles (60–90 seconds):** Linear/Circular Seating Arrangements and Floor/Box Puzzles. Never spend 3 minutes stuck on one tricky number series in Pass 1 — flag it and return with a fresh eye in Pass 3.',
          '**Weekly 15-minute memory drill:** Write EJOTY (`5, 10, 15, 20, 25`), all 13 opposite-letter pairs, the 11 mirror letters, the 9 water letters, the 5 Pythagorean triplets, century odd days (`5, 3, 1, 0`), and the 4 clock-frequency counts (`11/22/22/44`) on one blank sheet from memory once a week.'
        ] },
        { t: 'example', n: '10.1', level: 3, title: 'Capstone trap-busting drill (Calendar, Clock & Overlapping Rank)', problem: 'Solve all three rapid-fire trap questions: (a) If 1 January 1900 was a Monday, what day of the week was 1 January 1901? (b) What is the smaller angle between the clock hands at `11:10`? (c) In a line, Ravi is 10th from the left, Meera is 12th from the right, and 3 people sit between them; what is the minimum possible number of people in the line?', recognise: 'Three classic exam traps: century non-leap year (`1900`), reflex clock angle (`> 180°`), and overlapping minimum rank.', method: 'Apply the century-400 rule, `360° − |30H − 5.5M|`, and `L + R − B − 2` (with feasibility check).', steps: [
          '(a) Is 1900 a leap year? `1900 / 400 = 4.75` (not divisible by 400) → **NO**, 1900 is an ordinary year with **1 odd day**! Therefore 1 Jan 1901 = Monday + 1 day = **Tuesday** (NOT Wednesday).',
          '(b) At `11:10`: `|30(11) − 5.5(10)| = |330 − 55| = 275°`. Since `275° > 180°`, subtract from `360°`: `360° − 275° = 85°`. Smaller angle = **`85°`**.',
          '(c) Check overlap feasibility: `min(10, 12) − 2 = 8`. Since `3 ≤ 8`, overlap is valid. Minimum total = `10 + 12 − 3 − 2 = 17`.'
        ], answer: '(a) **Tuesday**; (b) **`85°`**; (c) **17 people**.', verify: '(a) 1900 had 365 days; (b) From 11:10 (`335°`) to 2 (`60°`) clockwise is `25° + 60° = 85°`; (c) In a line of 17, Meera (12th from right) is `17 − 12 + 1 = 6th` from left, leaving positions 7, 8, 9 (3 people) between her and Ravi (10th).' },
        { t: 'hinglish', text: '**Hinglish recap:** Reasoning mein 100 % score ka raaz speed se zyada **traps se bachna** hai — 1900 leap year nahi hai, `All + No` Either–Or nahi hai, `180°` se bada clock angle `360°` se ghatana hai, aur water image mein word ulta nahi karna hai. Roz 10 minute formula sheet revise karo, RE.1 aur RE.2 dono bilkul pakke ho jaayenge!' }
      ]
    }
  ],
  summary: {
    points: [
      'Coding–Decoding: anchor forward positions on EJOTY (`5, 10, 15, 20, 25`); opposite-letter pairs always sum to 27 (`A↔Z … M↔N`); solve Chinese coding strictly by common-word elimination.',
      'Blood Relations: use `+` (male), `−` (female), `=` (married), `—` (siblings), `|` (parent→child); backtrack pointing questions from "my"; never assume gender from a name.',
      'Direction & Shadows: Right = 90° CW, Left = 90° ACW; shortest distance = `√(dx² + dy²)`; morning shadows fall West, evening shadows fall East.',
      'Ranking: `Total = L + R − 1`; Interchange `Total = New_A + Old_B − 1`; Between-count Max = `L + R + B`, Min (overlap) = `L + R − B − 2` (valid only when `B ≤ min(L, R) − 2`).',
      'Syllogism: a definite conclusion must hold in EVERY valid Venn diagram. Either–Or requires both false + same terms + complementary pair (`Some + No` or `All + Some not`, NEVER `All + No`).',
      'Reflections: Mirror swaps Left↔Right (11 unchanged capitals: `A, H, I, M, O, T, U, V, W, X, Y`; reverses word order; clock mirror = `11:60 − T`). Water swaps Top↔Bottom (9 unchanged capitals: `B, C, D, E, H, I, K, O, X`; keeps word order).',
      'Counting Figures: vertex-partitioned triangle = `k(k+1)/2`; diagonal square = `8` triangles; `n × n` squares = `n(n+1)(2n+1)/6`; `m × n` total rectangles = `[m(m+1)/2] × [n(n+1)/2]`.',
      'Seating & Puzzles: fix the anchor first; facing centre in a circle means Left = CW, Right = ACW (reversed if facing outward); "who" = adjacent person, "and" = first person.',
      'Calendar & Clock: century leap years must be divisible by 400 (1900 is NOT leap); odd days for 100/200/300/400 years = `5, 3, 1, 0`; clock angle = `|30H − 5.5M|`; hands coincide 11 times in 12 h (22/day) and form right angles 22 times in 12 h (44/day).'
    ],
    terms: [
      ['EJOTY', 'Mnemonic for every 5th alphabet position: E=5, J=10, O=15, T=20, Y=25.'],
      ['Opposite-letter pair', 'Two letters whose forward alphabetical positions sum to 27 (e.g., A–Z, G–T, M–N).'],
      ['Odd days', 'Remainder when total calendar days are divided by 7 (ordinary year = 1, leap year = 2).'],
      ['Complementary pair (Either–Or)', 'Two individually false syllogism conclusions on the same terms (`Some + No` or `All + Some not`) where at least one must hold.'],
      ['Mirror vs Water image', 'Vertical-axis reflection (Left↔Right swap) versus horizontal-axis reflection (Top↔Bottom swap).'],
      ['Reflex angle (Clock)', 'Angle strictly greater than 180°; subtract from 360° to obtain the smaller angle between clock hands.']
    ],
    mistakes: [
      'Treating 1900 as a leap year instead of checking divisibility by 400 for century years.',
      'Marking Either–Or for `All A are C` and `No A is C` (they are contraries, not contradictories).',
      'Applying `L + R − B − 2` without checking the overlap feasibility guard `B ≤ min(L, R) − 2`.',
      'Reversing the left-to-right order of letters in a water image.',
      'Forgetting to subtract `|30H − 5.5M|` from 360° when the formula yields a reflex angle (> 180°).',
      'Mixing up "facing direction", "direction from start" and "direction of start from end" in direction-sense questions.'
    ]
  },
  formulaSheet: [
    ['Opposite-letter position', 'Reverse pos = 27 − Forward pos (EJOTY = 5, 10, 15, 20, 25)'],
    ['Pythagoras shortest distance', 'd = √(dx² + dy²), where dx = East − West, dy = North − South'],
    ['Ranking (single person)', 'Total = L + R − 1  |  R = Total − L + 1'],
    ['Ranking (between-count)', 'Max = L + R + B  |  Min (overlap) = L + R − B − 2  (if B ≤ min(L, R) − 2)'],
    ['Clock mirror-time', '11:60 − Actual Time  (use 23:60 for 12:01–12:59)'],
    ['Partitioned triangle count', 'H × k(k + 1) / 2  (k = base segments = n + 1, H = horizontal levels)'],
    ['Grid squares (n × n / m × n)', 'n(n + 1)(2n + 1) / 6   |   m·n + (m−1)(n−1) + …'],
    ['Grid total rectangles (m × n)', '[m(m + 1) / 2] × [n(n + 1) / 2]  (non-square = Rectangles − Squares)'],
    ['Calendar century odd days', '100 yrs = 5, 200 yrs = 3, 300 yrs = 1, 400 yrs = 0'],
    ['Clock angle & exact time', 'θ = |30H − 5.5M| (if > 180°, use 360° − θ)  |  M = (2/11)(30H ± θ)'],
    ['Clock hand frequencies (12 h / 24 h)', 'Coincide (0°): 11 / 22  |  Opposite (180°): 11 / 22  |  Right angle (90°): 22 / 44']
  ],
  exam: {
    focus: [
      'Coding–decoding (letter shifts, opposite pairs, number sums and Chinese sentence coding) and Blood Relations (pointing + coded expressions).',
      'Direction Sense with Pythagoras triplets and morning/evening shadow problems.',
      'Order & Ranking (interchange and overlapping minimum), Number/Letter Series, Analogy and Odd One Out.',
      'Syllogism Venn diagrams (including Either–Or complementary pairs) and Statement–Conclusion/Assumption.',
      'Mirror/Water symmetric letter counts, Clock mirror-time (`11:60 − T`), Counting Figures (triangles, squares, rectangles), Linear/Circular Seating, Calendar Odd Days and Clock Angles (`|30H − 5.5M|`).'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'Bihar STET Paper II & BPSC TRE Syllabus — Reasoning Units RE.1 (Verbal) and RE.2 (Non-Verbal & Analytical)' },
    { label: 'R. S. Aggarwal, A Modern Approach to Verbal & Non-Verbal Reasoning (Coding, Blood Relations, Syllogism, Mirror/Water, Calendar & Clock)' },
    { label: 'M. K. Pandey, Analytical Reasoning (Syllogism, Statement–Assumption/Conclusion, Seating & Floor Puzzles)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'In the EJOTY anchor system, what are the forward alphabetical positions of M and R respectively?', options: ['13 and 18', '12 and 17', '13 and 19', '14 and 18'], answer: 0, explain: 'O = 15, so M is two before O (13); T = 20, so R is two before T (18).', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'Which letter is the opposite-letter pair (sum = 27) of G?', options: ['S', 'T', 'U', 'R'], answer: 1, explain: 'G = 7; opposite position = 27 − 7 = 20, which is T (GT Road).', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'If `BIHAR` is coded as `DKJCT`, how is `PATNA` coded using the same rule?', options: ['RCVPC', 'QBUOB', 'RDWQD', 'RCUPB'], answer: 0, explain: 'Each letter shifts by +2: P+2=R, A+2=C, T+2=V, N+2=P, A+2=C → RCVPC.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'M', q: 'If `DOG = 26` and `PEN = 35`, what is the numerical code for `BOOK`?', options: ['41', '43', '45', '47'], answer: 1, explain: 'Forward sums: D(4)+O(15)+G(7)=26, P(16)+E(5)+N(14)=35. BOOK = B(2)+O(15)+O(15)+K(11) = 43.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'M', q: 'In a code language, `"ka pa na"` means `"sky is blue"` and `"na la ta"` means `"blue and green"`. What is the code for `"blue"`?', options: ['ka', 'pa', 'na', 'la'], answer: 2, explain: 'The only common English word is "blue" and the only common code word is "na".', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'Pointing to a man in a photograph, a woman says, "His mother is the only daughter of my mother." How is the woman related to the man?', options: ['Sister', 'Aunt', 'Mother', 'Grandmother'], answer: 2, explain: '"Only daughter of my mother" is the woman herself; therefore she is the man’s mother.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'A is the brother of B. B is the daughter of C. D is the husband of C. How is A related to D?', options: ['Son', 'Nephew', 'Brother', 'Father'], answer: 0, explain: 'C and D are married parents of B, and A is B’s brother, so A is D’s son.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'H', q: 'If `P × Q` means P is the father of Q, `P − Q` means P is the sister of Q, and `P + Q` means P is the mother of Q, how is M related to R in `M − N + O × R`?', options: ['Paternal grandmother', 'Maternal grandaunt', 'Paternal grandaunt', 'Maternal aunt'], answer: 2, explain: 'O is father of R; N is mother of O (R’s paternal grandmother); M is sister of N → R’s paternal grandaunt.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'A person facing North turns 90° clockwise, then 180° anticlockwise, and finally 90° clockwise. Which direction is the person facing now?', options: ['North', 'East', 'South', 'West'], answer: 0, explain: 'Net rotation = +90° − 180° + 90° = 0°, so the person is still facing North.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'E', q: 'Rohan walks 5 km East and then turns left and walks 12 km. What is his shortest distance from the starting point?', options: ['13 km', '17 km', '15 km', '11 km'], answer: 0, explain: 'dx = 5 km East, dy = 12 km North. Shortest distance = √(5² + 12²) = √169 = 13 km.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'Sita walks 8 km South, turns left and walks 6 km, then turns left and walks 8 km. How far and in which direction is she from the starting point?', options: ['6 km East', '6 km West', '14 km North-East', '10 km South-East'], answer: 0, explain: 'South 8 and North 8 cancel (dy = 0); turning left from South moves East by 6 km → 6 km East of start.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'One evening before sunset, Kavita and Neha were talking face-to-face. If Neha’s shadow fell directly to Kavita’s right, which direction was Kavita facing?', options: ['North', 'South', 'East', 'West'], answer: 0, explain: 'In the evening, the Sun is West, so shadows fall East. East is to Kavita’s right only when Kavita faces North.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'E', q: 'In a class list, Aditya is 15th from the top and 22nd from the bottom. How many students are in the class?', options: ['35', '36', '37', '38'], answer: 1, explain: 'Total = Top + Bottom − 1 = 15 + 22 − 1 = 36.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'M', q: 'In a row of 45 students, Mohan is 19th from the left. What is his rank from the right?', options: ['26th', '27th', '25th', '28th'], answer: 1, explain: 'Right = Total − Left + 1 = 45 − 19 + 1 = 27th.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'In a row, A is 11th from the left and B is 14th from the right. When they swap positions, A becomes 18th from the left. How many people are in the row?', options: ['30', '31', '32', '29'], answer: 1, explain: 'Total = A’s new rank + B’s old rank − 1 = 18 + 14 − 1 = 31.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'H', q: 'In a queue, P is 12th from the front, Q is 15th from the back, and 5 people stand between them. What is the minimum possible number of people in the queue?', options: ['20', '22', '32', '21'], answer: 0, explain: 'Overlap is valid since 5 ≤ min(12, 15) − 2 = 10. Min total = 12 + 15 − 5 − 2 = 20.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'E', q: 'Find the next number in the series: `4, 9, 19, 34, 54, ?`', options: ['74', '79', '84', '69'], answer: 1, explain: 'Differences are +5, +10, +15, +20, so the next difference is +25: 54 + 25 = 79.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'Select the odd one out: `13, 17, 23, 27`', options: ['13', '17', '23', '27'], answer: 3, explain: '13, 17 and 23 are prime numbers; 27 (= 3³) is the only composite number.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'M', q: 'Complete the numeric analogy: `6 : 42 :: 9 : ?`', options: ['72', '81', '90', '99'], answer: 2, explain: 'Rule is n : n(n + 1). Since 6 × 7 = 42, we get 9 × 10 = 90.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'E', q: 'Statements: All apples are fruits. All fruits are sweet. Which conclusion definitely follows?', options: ['All sweet things are apples', 'All apples are sweet', 'No apple is sweet', 'Some fruits are not apples'], answer: 1, explain: 'Apples ⊂ Fruits ⊂ Sweet, so All apples are definitely sweet.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'Statements: Some chairs are tables. Some tables are desks. Conclusions: I. Some chairs are desks. II. No chair is a desk. Which option is correct?', options: ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither I nor II follows'], answer: 2, explain: 'Neither follows alone; both share the same terms (chairs, desks) and form a complementary Some + No pair → Either I or II.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'H', q: 'Statements: Some dogs are cats. Some cats are birds. Conclusions: I. All dogs are birds. II. No dog is a bird. Which option is correct?', options: ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither I nor II follows'], answer: 3, explain: 'All + No is NOT a complementary Either–Or pair (when some dogs are birds and some are not, both I and II are false) → Neither follows.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'M', q: 'Statement: "Do not use the lift in case of fire," reads a notice in an office building. Assumption I: People read notices and may otherwise use the lift during a fire. Assumption II: The building has no staircase. Which assumption is implicit?', options: ['Only I is implicit', 'Only II is implicit', 'Both I and II are implicit', 'Neither I nor II is implicit'], answer: 0, explain: 'A safety warning assumes readers may otherwise take the unsafe action; Assumption II contradicts the very purpose of avoiding the lift.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'E', q: 'How many capital English letters look completely identical in a vertical mirror image?', options: ['9', '10', '11', '12'], answer: 2, explain: 'Exactly 11 capital letters are horizontally symmetric: A, H, I, M, O, T, U, V, W, X, Y.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'E', q: 'Which of the following capital letters looks identical in BOTH a vertical mirror image and a water image?', options: ['A', 'M', 'E', 'H'], answer: 3, explain: 'Only H, I, O and X are symmetric across both vertical and horizontal axes.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'E', q: 'If an analog clock shows `3:25`, what time will it show in a vertical mirror?', options: ['8:35', '8:25', '9:35', '7:35'], answer: 0, explain: 'Mirror time = 11:60 − 3:25 = 8:35.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'M', q: 'If an analog clock shows `12:40`, what time does it appear to show in a vertical mirror?', options: ['12:20', '11:20', '1:20', '10:20'], answer: 1, explain: 'For 12:xx times, subtract from 23:60: 23:60 − 12:40 = 11:20.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'E', q: 'A square has both of its diagonals drawn. How many triangles are formed in total?', options: ['4', '6', '8', '10'], answer: 2, explain: '4 elementary triangles × 2 = 8 triangles (4 single + 4 formed by pairing adjacent halves).', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'M', q: 'A triangle has 5 straight lines drawn from its top vertex to its base (creating 6 elementary base parts). How many triangles are in the figure?', options: ['15', '21', '28', '18'], answer: 1, explain: 'k = 5 + 1 = 6 base segments → k(k + 1)/2 = 6 × 7 / 2 = 21 triangles.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'How many total squares and total rectangles (including squares) exist in a `3 × 3` grid?', options: ['9 squares, 36 rectangles', '14 squares, 36 rectangles', '14 squares, 22 rectangles', '13 squares, 36 rectangles'], answer: 1, explain: 'Squares = 1² + 2² + 3² = 14; Rectangles = (3×4/2) × (3×4/2) = 6 × 6 = 36.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'H', q: 'How many rectangles that are NOT squares exist in a `4 × 4` grid?', options: ['30', '70', '100', '64'], answer: 1, explain: 'Total rectangles = (4×5/2)² = 10² = 100. Total squares = 1² + 2² + 3² + 4² = 30. Non-square rectangles = 100 − 30 = 70.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'E', q: 'Six people sit around a circular table facing the centre. Moving to a person’s immediate left means moving in which direction?', options: ['Clockwise', 'Anticlockwise', 'Diagonally opposite', 'Depends on the person’s seat'], answer: 0, explain: 'When everyone faces the centre of a circle, Left is always Clockwise and Right is always Anticlockwise.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'M', q: 'Five friends A, B, C, D and E sit in a straight row facing North. C is in the exact middle. A sits at the extreme left end, and B sits immediately to the right of C. D is not next to A. Who sits immediately to the right of A?', options: ['B', 'D', 'E', 'C'], answer: 2, explain: 'Positions 1..5: 1=A, 3=C, 4=B. Remaining seats for D and E are 2 and 5. Since D is not next to A(1), D=5 and E=2 (immediately right of A).', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'E', q: 'Which of the following years was NOT a leap year?', options: ['1600', '1900', '2000', '2024'], answer: 1, explain: 'Century years must be divisible by 400 to be leap years. 1900 is not divisible by 400.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'How many odd days are there in 300 consecutive years?', options: ['5', '3', '1', '0'], answer: 2, explain: '100 years = 5 odd days, 200 years = 3, 300 years = 15 mod 7 = 1 odd day, 400 years = 0.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'M', q: 'What is the smaller angle between the hour hand and minute hand of a clock at `4:20`?', options: ['0°', '10°', '20°', '15°'], answer: 1, explain: 'θ = |30(4) − 5.5(20)| = |120 − 110| = 10°.', label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'H', q: 'What is the smaller angle between the hour hand and minute hand at `9:10`?', options: ['215°', '145°', '155°', '135°'], answer: 1, explain: '|30(9) − 5.5(10)| = |270 − 55| = 215° (reflex). Smaller angle = 360° − 215° = 145°.', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'M', q: 'How many times in 24 hours (one full day) do the hands of a clock form a right angle (90°)?', options: ['22', '24', '44', '48'], answer: 2, explain: 'Hands form a right angle 22 times in 12 hours, so 44 times in 24 hours.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'What is EJOTY in Coding–Decoding?', a: 'Forward positions of every 5th letter: E = 5, J = 10, O = 15, T = 20, Y = 25.' },
    { q: 'What do the forward positions of opposite-letter pairs sum to?', a: 'Always 27 (e.g., A=1 & Z=26, G=7 & T=20, M=13 & N=14).' },
    { q: 'Five standard family-tree symbols in Blood Relations?', a: '+ (male), − (female), = (married), — (siblings), | (parent to child).' },
    { q: 'Shortest distance formula in Direction Sense?', a: 'd = √(dx² + dy²), where dx = East − West and dy = North − South.' },
    { q: 'Where do shadows fall in the morning vs evening?', a: 'Morning (Sun in East) → shadows fall West; Evening (Sun in West) → shadows fall East.' },
    { q: 'Total people in a row when one person’s Left (L) and Right (R) ranks are known?', a: 'Total = L + R − 1.' },
    { q: 'Minimum (overlapping) total formula when B people sit between L and R?', a: 'Total_min = L + R − B − 2 (valid only when B ≤ min(L, R) − 2).' },
    { q: 'Three conditions for an Either–Or pair in Syllogism?', a: '(1) Both individually false, (2) Same two terms, (3) Complementary pair: Some + No, or All + Some not (never All + No).' },
    { q: 'Which 11 capital letters stay unchanged in a vertical mirror image?', a: 'A, H, I, M, O, T, U, V, W, X, Y.' },
    { q: 'Which 9 capital letters stay unchanged in a water image?', a: 'B, C, D, E, H, I, K, O, X (and H, I, O, X stay unchanged in both mirror and water).' },
    { q: 'Shortcut for clock mirror-time?', a: 'Subtract actual time from 11:60 (or from 23:60 for times between 12:01 and 12:59).' },
    { q: 'Triangles in a triangle with n apex-to-base lines (k = n + 1 base parts)?', a: 'k(k + 1) / 2 = (n + 1)(n + 2) / 2.' },
    { q: 'Squares and total rectangles in a 3 × 3 grid?', a: '14 squares (1² + 2² + 3²) and 36 rectangles (6 × 6); 22 non-square rectangles.' },
    { q: 'Left and Right directions in circular seating facing the centre?', a: 'Left = Clockwise; Right = Anticlockwise (reversed if facing outward).' },
    { q: 'Leap year rule for century years (like 1900 vs 2000)?', a: 'Century years must be divisible by 400 (2000 is leap; 1900 is NOT leap).' },
    { q: 'Odd days in 100, 200, 300 and 400 years?', a: '100 yrs = 5, 200 yrs = 3, 300 yrs = 1, 400 yrs = 0.' },
    { q: 'Clock angle formula between hour hand (H) and minute hand (M)?', a: 'θ = |30H − 5.5M|; if θ > 180°, the smaller angle is 360° − θ.' },
    { q: 'How many times do clock hands coincide and form right angles in 12 h / 24 h?', a: 'Coincide: 11 times in 12 h (22 in 24 h). Right angles: 22 times in 12 h (44 in 24 h).' }
  ]
});
})();
