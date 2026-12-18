/* FULL CHAPTER — Searching and sorting: linear search (with sentinel and averages); binary search (tracing low, mid and
   high, the maximum and average number of comparisons, first and last occurrence); interpolation, jump and exponential
   search; sorting vocabulary (stable, in place, adaptive, internal and external, inversions); bubble, selection,
   insertion and Shell sort with pass-by-pass traces; merge sort; quick sort with the Lomuto and first-element partition;
   heap sort with heap building; the Ω(n log n) lower bound for comparison sorts; counting, radix and bucket sort; and a
   comparison table for choosing a sort.
   Covers syllabus chapter ALG.2 (STET Paper II and BPSC TRE CS units on algorithms: searching and sorting — linear and
   binary search; bubble, selection and insertion sort; merge, quick and heap sort; counting, radix and bucket sort;
   comparison of sorting methods).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("Searching and sorting chapter") with app/js/engines.js. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)';
function cells(x, y, vals, w, fills, opts) { opts = opts || {}; var o = '';
  vals.forEach(function (v, i) { o += rect(x + i * w, y, w, 28, (fills && fills[i]) || 'var(--surface)', 0, 'var(--ink2)') + t(x + i * w + w / 2, y + 19, String(v), { anchor: 'middle', size: opts.size || 13, bold: !!(opts.bold && opts.bold[i]) }); });
  return o; }

/* 1. Binary search trace */
var bsSvg = (function () {
  var A = [3, 8, 12, 17, 23, 31, 42, 56, 64, 77], steps = [[0, 9, 4], [5, 9, 7], [5, 6, 5], [6, 6, 6]], x0 = 150, w = 44;
  var o = '<svg viewBox="0 0 680 300" role="img" aria-label="Binary search for 42 in the sorted array 3, 8, 12, 17, 23, 31, 42, 56, 64, 77. Step 1: low 0, high 9, mid 4 holds 23, go right. Step 2: low 5, high 9, mid 7 holds 56, go left. Step 3: low 5, high 6, mid 5 holds 31, go right. Step 4: low 6, high 6, mid 6 holds 42, found after 4 comparisons." style="' + S + '">';
  o += t(340, 20, 'Binary search for 42: the range halves at every step', { anchor: 'middle', bold: true, size: 14 });
  for (var i = 0; i < 10; i++) o += t(x0 + i * w + w / 2, 44, String(i), { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(x0 - 10, 44, 'index', { anchor: 'end', size: 11, fill: 'var(--ink2)' });
  var notes = ['23 &lt; 42 → go right', '56 > 42 → go left', '31 &lt; 42 → go right', '42 = 42 → found'];
  steps.forEach(function (s, r) { var y = 52 + r * 56, f = A.map(function (_, k) { return k === s[2] ? HI : (k < s[0] || k > s[1]) ? DIM : 'var(--surface)'; });
    o += t(x0 - 10, y + 19, 'Step ' + (r + 1), { anchor: 'end', size: 12, bold: true }) + cells(x0, y, A, w, f, { bold: A.map(function (_, k) { return k === s[2]; }) });
    var lab = {}; [[s[0], 'low'], [s[2], 'mid'], [s[1], 'high']].forEach(function (p) { lab[p[0]] = lab[p[0]] ? lab[p[0]] + ' = ' + p[1] : p[1]; });
    Object.keys(lab).forEach(function (k) { o += t(x0 + k * w + w / 2, y + 42, lab[k], { anchor: 'middle', size: 10, bold: lab[k].indexOf('mid') >= 0 }); });
    o += t(x0 + 10 * w + 10, y + 19, notes[r], { size: 12 }); });
  o += t(340, 292, 'Grey cells are already ruled out. mid = ⌊(low + high) / 2⌋.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 2. Bubble sort passes */
var bubbleSvg = (function () {
  var rows = [['Start', [5, 1, 4, 2, 8], 0], ['Pass 1', [1, 4, 2, 5, 8], 1], ['Pass 2', [1, 2, 4, 5, 8], 2], ['Pass 3', [1, 2, 4, 5, 8], 3]], x0 = 200, w = 50;
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="Bubble sort of 5, 1, 4, 2, 8. After pass 1: 1, 4, 2, 5, 8 with 8 in place. After pass 2: 1, 2, 4, 5, 8. Pass 3 makes no swap, so the sort stops early." style="' + S + '">';
  o += t(340, 20, 'Bubble sort: after pass k the k largest values are in place', { anchor: 'middle', bold: true, size: 14 });
  var notes = ['', '4 swaps; 8 reaches the end', '1 swap', 'no swap → stop'];
  rows.forEach(function (r, i) { var y = 40 + i * 48, n = r[1].length, f = r[1].map(function (_, k) { return k >= n - r[2] ? OK : 'var(--surface)'; });
    o += t(x0 - 12, y + 19, r[0], { anchor: 'end', size: 12, bold: true }) + cells(x0, y, r[1], w, f) + t(x0 + n * w + 14, y + 19, notes[i], { size: 12 }); });
  o += rect(200, 232, 16, 12, OK, 2) + t(222, 242, 'green = in its final place', { size: 12 });
  return o + '</svg>';
})();

/* 3. Merge sort: split and merge */
var mergeSvg = (function () {
  var rows = [[[38, 27, 43, 3, 9, 82, 10]], [[38, 27, 43, 3], [9, 82, 10]], [[38, 27], [43, 3], [9, 82], [10]], [[27, 38], [3, 43], [9, 82], [10]], [[3, 27, 38, 43], [9, 10, 82]], [[3, 9, 10, 27, 38, 43, 82]]];
  var o = '<svg viewBox="0 0 680 340" role="img" aria-label="Merge sort of 38, 27, 43, 3, 9, 82, 10. Split into 38 27 43 3 and 9 82 10, then into pairs, then merge: 27 38, 3 43, 9 82, 10; then 3 27 38 43 and 9 10 82; finally 3 9 10 27 38 43 82." style="' + S + '">';
  o += t(340, 20, 'Merge sort: split down to single items, then merge back up', { anchor: 'middle', bold: true, size: 14 });
  var w = 34;
  rows.forEach(function (groups, r) { var y = 36 + r * 48, total = 0; groups.forEach(function (g) { total += g.length * w; });
    var gap = (520 - total) / (groups.length + 1), x = 80 + gap;
    groups.forEach(function (g) { o += cells(x, y, g, w, g.map(function () { return r >= 3 ? OK : r === 0 ? 'var(--surface)' : HI; })); x += g.length * w + gap; });
    o += t(70, y + 19, r < 3 ? (r === 0 ? 'input' : 'split') : 'merge', { anchor: 'end', size: 11, fill: 'var(--ink2)' }); });
  o += line(70, 36 + 2.5 * 48 + 14, 610, 36 + 2.5 * 48 + 14, 'var(--line)', 1, true);
  o += t(340, 334, '3 levels of splitting for 7 items; each level of merging does at most n − 1 comparisons.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 4. Lomuto partition */
var partSvg = (function () {
  var x0 = 150, w = 50;
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Lomuto partition of 7, 2, 1, 6, 8, 5, 3, 4 with the last element 4 as pivot. After partition: 2, 1, 3, then 4 in its final place at index 3, then 8, 5, 7, 6. Everything left of the pivot is at most 4 and everything right is larger." style="' + S + '">';
  o += t(340, 20, 'Partition (Lomuto): the pivot lands in its final place', { anchor: 'middle', bold: true, size: 14 });
  o += t(x0 - 12, 62, 'Before', { anchor: 'end', size: 12, bold: true }) + cells(x0, 43, [7, 2, 1, 6, 8, 5, 3, 4], w, [0, 0, 0, 0, 0, 0, 0, HI]);
  o += t(x0 + 7 * w + w / 2, 88, 'pivot', { anchor: 'middle', size: 11, bold: true });
  o += t(x0 - 12, 142, 'After', { anchor: 'end', size: 12, bold: true }) + cells(x0, 123, [2, 1, 3, 4, 8, 5, 7, 6], w, [OK, OK, OK, HI, DIM, DIM, DIM, DIM]);
  for (var i = 0; i < 8; i++) o += t(x0 + i * w + w / 2, 168, String(i), { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += line(x0, 182, x0 + 3 * w - 4, 182, 'var(--ink2)') + t(x0 + 1.5 * w, 200, '≤ 4 (sorted later)', { anchor: 'middle', size: 12 });
  o += t(x0 + 3.5 * w, 200, 'final', { anchor: 'middle', size: 12, bold: true });
  o += line(x0 + 4 * w + 4, 182, x0 + 8 * w, 182, 'var(--ink2)') + t(x0 + 6 * w, 200, '> 4 (sorted later)', { anchor: 'middle', size: 12 });
  o += t(340, 236, '7 comparisons (one per element except the pivot); then quick sort repeats on each side.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 5. Heap as a tree and as an array */
var heapSvg = (function () {
  var H = [10, 5, 3, 4, 1], P = [[200, 60], [130, 130], [270, 130], [90, 200], [170, 200]];
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="The max-heap 10, 5, 3, 4, 1 drawn as a tree and stored as an array. Index 0 holds the root 10; its children 5 and 3 are at indexes 1 and 2; the children of 5 are 4 and 1 at indexes 3 and 4. For index i the children are at 2i + 1 and 2i + 2 and the parent at the floor of (i − 1) / 2." style="' + S + '">';
  o += t(340, 20, 'A max-heap is a complete binary tree stored in an array', { anchor: 'middle', bold: true, size: 14 });
  [[0, 1], [0, 2], [1, 3], [1, 4]].forEach(function (e) { o += line(P[e[0]][0], P[e[0]][1], P[e[1]][0], P[e[1]][1]); });
  H.forEach(function (v, i) { o += '<circle cx="' + P[i][0] + '" cy="' + P[i][1] + '" r="20" fill="' + (i === 0 ? HI : 'var(--surface)') + '" stroke="var(--ink2)"/>' + t(P[i][0], P[i][1] + 5, String(v), { anchor: 'middle', bold: true }) + t(P[i][0] + 24, P[i][1] - 14, '[' + i + ']', { size: 10, fill: 'var(--ink2)' }); });
  o += cells(380, 90, H, 50, [HI]); for (var i = 0; i < 5; i++) o += t(380 + i * 50 + 25, 136, String(i), { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(505, 170, 'children of i: 2i + 1 and 2i + 2', { anchor: 'middle', size: 12 }) + t(505, 190, 'parent of i: ⌊(i − 1) / 2⌋', { anchor: 'middle', size: 12 }) + t(505, 210, '(1-based: 2i, 2i + 1 and ⌊i / 2⌋)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(340, 250, 'Every parent is at least as large as its children, so the maximum sits at index 0.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 6. Decision tree for three elements */
var decisionSvg = (function () {
  var o = '<svg viewBox="0 0 680 290" role="img" aria-label="Decision tree for sorting three elements a, b, c by comparisons. The root asks a less than b. Each path of yes and no answers ends in one of the six possible orders. The tree has 6 leaves and height 3, so some input needs 3 comparisons." style="' + S + '">';
  o += t(340, 20, 'Decision tree for sorting a, b, c: 3! = 6 leaves', { anchor: 'middle', bold: true, size: 14 });
  var node = function (x, y, s) { return rect(x - 40, y - 15, 80, 28, HI, 6, 'var(--ink2)') + t(x, y + 4, s, { anchor: 'middle', size: 12, bold: true }); };
  var leaf = function (x, y, s) { return rect(x - 34, y - 13, 68, 24, OK, 4, 'var(--ink2)') + t(x, y + 4, s, { anchor: 'middle', size: 11 }); };
  var E2 = [[340, 50, 180, 110], [340, 50, 500, 110], [180, 110, 100, 170], [180, 110, 260, 170], [500, 110, 420, 170], [500, 110, 580, 170], [260, 170, 210, 230], [260, 170, 310, 230], [580, 170, 530, 230], [580, 170, 630, 230]];
  E2.forEach(function (e, k) { o += line(e[0], e[1], e[2], e[3]); o += t((e[0] + e[2]) / 2 + (k % 2 ? 8 : -8), (e[1] + e[3]) / 2 - 2, k % 2 ? 'no' : 'yes', { anchor: k % 2 ? 'start' : 'end', size: 10, fill: 'var(--ink2)' }); });
  o += node(340, 50, 'a &lt; b ?') + node(180, 110, 'b &lt; c ?') + node(500, 110, 'a &lt; c ?') + leaf(100, 170, 'a b c') + node(260, 170, 'a &lt; c ?') + leaf(420, 170, 'b a c') + node(580, 170, 'b &lt; c ?');
  o += leaf(210, 230, 'a c b') + leaf(310, 230, 'c a b') + leaf(530, 230, 'b c a') + leaf(630, 230, 'c b a');
  o += t(340, 278, 'Left branch = yes, right branch = no. Each leaf is one final order; the deepest leaves need 3 comparisons.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 7. Counting sort arrays */
var countSvg = (function () {
  var x0 = 180, w = 44;
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="Counting sort of 2, 5, 3, 0, 2, 3, 0, 3 with keys 0 to 5. Count array: 2, 0, 2, 3, 0, 1. Cumulative counts: 2, 2, 4, 7, 7, 8. Output, filled from right to left: 0, 0, 2, 2, 3, 3, 3, 5." style="' + S + '">';
  o += t(340, 20, 'Counting sort: count, add up, then place from the right', { anchor: 'middle', bold: true, size: 14 });
  var rows = [['Input A', [2, 5, 3, 0, 2, 3, 0, 3], 'var(--surface)'], ['Count C', [2, 0, 2, 3, 0, 1], HI], ['Cumulative', [2, 2, 4, 7, 7, 8], HI], ['Output B', [0, 0, 2, 2, 3, 3, 3, 5], OK]];
  rows.forEach(function (r, i) { var y = 40 + i * 52; o += t(x0 - 12, y + 19, r[0], { anchor: 'end', size: 12, bold: true }) + cells(x0, y, r[1], w, r[1].map(function () { return r[2]; }));
    if (i === 1 || i === 2) for (var k = 0; k < 6; k++) o += t(x0 + k * w + w / 2, y + 42, 'key ' + k, { anchor: 'middle', size: 10, fill: 'var(--ink2)' }); });
  o += t(340, 258, 'Cumulative C[k] = how many keys are ≤ k, so the last k goes to position C[k] − 1.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-alg-search-sort', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 480,
  title: 'Searching and Sorting: Linear, Binary and Interpolation Search; Bubble, Selection, Insertion, Shell, Merge, Quick, Heap, Counting, Radix and Bucket Sort',
  sources: [
    { label: 'Standard textbooks this chapter is aligned with (concepts, not copied text): Cormen, Leiserson, Rivest & Stein, Introduction to Algorithms (insertion sort, merge sort, heapsort, quicksort with the Lomuto partition, the lower bound for comparison sorting, counting, radix and bucket sort); Horowitz, Sahni & Rajasekaran, Fundamentals of Computer Algorithms (binary search, quick sort with a first-element pivot); Knuth, The Art of Computer Programming, Volume 3: Sorting and Searching; Lipschutz, Data Structures (Schaum’s Outline); NCERT Class 12 Computer Science chapters on searching and sorting.' },
    { label: 'Standard facts named in this chapter: binary search needs at most ⌊log₂ n⌋ + 1 comparisons; bubble, selection and insertion sort take n(n − 1)/2 comparisons in their worst case; merge sort is Θ(n log n) and stable; quick sort is Θ(n log n) on average and Θ(n²) in the worst case; heap sort builds a heap in O(n) and sorts in Θ(n log n) in place; any comparison sort needs Ω(n log n) comparisons in the worst case; counting sort is O(n + k), radix sort O(d(n + k)). Every trace, count and position in the examples is recomputed by the engine, not copied.' },
    { label: 'Syllabus: STET Computer Science (Paper II) and BPSC TRE Computer Science units on algorithms and data structures, and the project’s chapter list ALG.2 “Searching and sorting” (linear and binary search; bubble, selection and insertion sort; merge, quick and heap sort; counting, radix and bucket sort; comparison table). See docs/OFFICIAL_SYLLABUS_REGISTER.md.' },
    { label: 'Calculation engine: app/js/engines.js (E.linSearch, E.binSearch, E.binStats, E.interpSearch, E.jumpSearch, E.inversions, E.sortTrace, E.shellSort, E.mergeTwo, E.mergeTrace, E.partition, E.quickTrace, E.heapBuild, E.heapSort, E.countingSort, E.radixSort, E.bucketSort, E.sortBound). Every engine-tagged example is recomputed by tests/tests.html → “Searching and sorting chapter”.' }
  ],
  verifiedNote: 'Original explanations written for this platform. Every search trace (low, mid, high and the number of comparisons), interpolation probe, jump-search block, inversion count, array after each pass of bubble, selection, insertion and Shell sort, merge step, partition result, quick-sort call, heap, heap-sort pass, counting array, radix pass, bucket and lower-bound figure in the worked examples is recomputed by the platform’s own engines. Array indexes start at 0, as in C, Java and Python, unless a line says otherwise. Textbooks count comparisons and swaps in slightly different ways and use several partition schemes; each example says which counting rule and which scheme it uses. No verified previous-year question on this topic is available in this project’s sources, so none is shown as a PYQ; the practice questions are AI-generated and labelled.',
  intro: {
    about: 'Searching finds an item in a collection; sorting puts a collection in order. They are the two jobs a computer does most often, and almost every other algorithm leans on them: a sorted list can be searched in log n steps instead of n, duplicates are found by sorting, and databases, search engines and spreadsheets sort all day. This chapter traces every standard method by hand, pass by pass, because exam questions ask exactly that (“the array after the second pass”, “the pivot position after the first partition”, “comparisons to find 42”). It also explains why each method costs what it costs, which methods are stable or in place, why no comparison sort can beat n log n, and how counting, radix and bucket sort get round that limit.',
    why: 'Searching and sorting are among the most predictable topics in STET and TRE Computer Science: traces of bubble, insertion and selection sort, the best and worst case of quick sort, binary search comparisons, stability, the complexity table and which sort suits which situation. Each is a quick mark once you can trace the algorithm without hesitation, and the same ideas reappear in data structures, databases and algorithm design.',
    outcomes: ['Search an array linearly, count comparisons and use a sentinel', 'Trace binary search with low, mid and high, and work out its maximum and average comparisons', 'Find the first or last occurrence of a repeated key with binary search', 'Use interpolation, jump and exponential search, and say when each is worth it', 'Explain stable, in place, adaptive, internal and external sorting, and count inversions', 'Trace bubble, selection and insertion sort pass by pass, with comparison and swap counts', 'Trace Shell sort with a given gap sequence', 'Merge two sorted lists, trace merge sort and count its comparisons', 'Partition an array with the Lomuto and the first-element scheme and trace quick sort', 'Build a heap bottom-up or by insertion and trace heap sort', 'Explain the Ω(n log n) lower bound with a decision tree', 'Trace counting, radix and bucket sort, and choose the right sort for a situation'],
    prereq: ['Arrays and indexes starting at 0 (C.4, DS.1)', 'Loops and simple recursion (C.2, C.3)', 'Big-O, best and worst case, and the Master theorem (ALG.1)']
  },
  topics: [
  { id: 's1', title: '1. Searching and linear search', level: 1, blocks: [
    { t: 'p', text: '**Searching** means finding whether a given value, the **key**, is present in a collection and, if it is, where. The answer is usually an index (position), or a special value such as −1 meaning “not found”. The cost of a search is measured by the number of **key comparisons** it makes, because comparing the key with an element is the basic step repeated again and again.' },
    { t: 'p', text: '**Linear search** (also called sequential search) is the simplest method: start at the first element and compare each element with the key in turn until the key is found or the array ends. It needs no preparation and works on any list, sorted or not, stored in an array or a linked list. Its weakness is speed: in the worst case it looks at every element.' },
    { t: 'steps', title: 'Linear search on A[0 … n − 1] for key', items: ['Set i = 0.', 'While i < n: if A[i] = key, return i; otherwise increase i by 1.', 'If the loop ends, return −1 (not found).'] },
    { t: 'example', n: '1.1', level: 1, title: 'A successful search',
      engine: { fn: 'linSearch', args: [[12, 7, 25, 3, 18], 3], expect: { index: 3, comparisons: 4 } },
      problem: 'Search for 3 in A = [12, 7, 25, 3, 18]. How many comparisons are made?',
      steps: ['Compare 12 with 3: no. Compare 7: no. Compare 25: no.', 'Compare 3 with 3: yes, at index 3.', 'Four comparisons were needed.'],
      answer: 'Found at index 3 after 4 comparisons', verify: 'A key at index i needs i + 1 comparisons: 3 + 1 = 4 ✓.' },
    { t: 'example', n: '1.2', level: 1, title: 'An unsuccessful search',
      engine: { fn: 'linSearch', args: [[12, 7, 25, 3, 18], 9], expect: { index: -1, comparisons: 5 } },
      problem: 'Search for 9 in the same array.',
      steps: ['9 is compared with all 5 elements and matches none.', 'The search ends at the end of the array and returns −1.'],
      answer: 'Not found (−1) after 5 comparisons', verify: 'An unsuccessful linear search always makes n comparisons ✓.' },
    { t: 'table', title: 'Cost of linear search on n elements', head: ['Case', 'Comparisons', 'When'], rows: [['Best', '1', 'the key is the first element'], ['Worst (found)', 'n', 'the key is the last element'], ['Unsuccessful', 'n', 'the key is absent'], ['Average (found, every position equally likely)', '(n + 1)/2', '(1 + 2 + … + n) ÷ n'], ['Order', 'Θ(n)', 'worst and average case']] },
    { t: 'p', text: 'Each step of the simple loop actually makes **two** tests: “is i still less than n?” and “is A[i] equal to the key?”. A **sentinel** removes the first test. Put a copy of the key at the end, in position n. The loop now only checks A[i] = key, because it is certain to stop at the sentinel at the latest. After the loop, if the stopping position is n, the key was not really there. The number of key comparisons becomes n + 1 for a miss, but the bound checks disappear, so the loop runs faster in practice.' },
    { t: 'example', n: '1.3', level: 2, title: 'Linear search with a sentinel',
      engine: { fn: 'linSearch', args: [[12, 7, 25, 3, 18], 9, true], expect: { index: -1, comparisons: 6, boundChecks: 0 } },
      problem: 'Repeat the search for 9 with a sentinel. Count key comparisons and index-bound checks.',
      steps: ['Store 9 at position 5: [12, 7, 25, 3, 18, 9].', 'Compare from the start: 12, 7, 25, 3, 18 all differ; the sixth comparison matches the sentinel at index 5.', 'Since 5 = n, the key is not in the original array.', 'Key comparisons 6; bound checks 0 (the plain loop would make 6 bound checks and 5 key comparisons).'],
      answer: 'Not found; 6 key comparisons and no bound checks', verify: 'The sentinel trades n + 1 bound checks for one extra key comparison ✓.' },
    { t: 'p', text: 'Two improvements help when some keys are searched far more often than others. In **move-to-front**, an element that is found is moved to the front of the list; in **transposition**, it is swapped one place forward. Both make popular keys cheaper to find over time. If the list is **sorted**, a linear search can also stop early as soon as it meets an element larger than the key, but for sorted arrays binary search (next topic) is far better.' },
    { t: 'callout', kind: 'analogy', text: 'Linear search is looking for a friend’s name in an attendance register that is not in alphabetical order. You have no choice but to read the names one by one from the top. If the friend is absent, you read the whole register before you can say so.' },
    { t: 'callout', kind: 'warn', text: 'The average (n + 1)/2 applies only to successful searches with every position equally likely. If the key may be missing, the average is larger: with probability q that it is present, the average is q(n + 1)/2 + (1 − q)n.' },
    { t: 'callout', kind: 'tip', text: 'Linear search is the right choice when the list is small, unsorted and searched only once, or when the data is in a linked list. If you will search the same data many times, sort it once and use binary search.' },
    { t: 'hinglish', text: 'Linear search: shuru se ek-ek element ko key se compare karo. Best 1, worst n, average (n + 1)/2. Sorted ya unsorted, array ya linked list, sab pe chalta hai. Sentinel: key ko end mein rakh do, phir “i < n” wala check nahi lagta.' },
    { t: 'check', id: 's1c', q: { type: 'mcq', q: 'Linear search in an array of 50 elements finds the key at index 19. Comparisons made:', options: ['19', '20', '25', '50'], answer: 1, explain: 'Index i needs i + 1 comparisons.' } }
  ] },
  { id: 's2', title: '2. Binary search', level: 2, blocks: [
    { t: 'p', text: '**Binary search** finds a key in a **sorted** array by repeatedly halving the part that can still hold it. Compare the key with the **middle** element. If they are equal, the search is over. If the key is smaller, it can only be in the left half; if larger, only in the right half. One comparison throws away half of the remaining elements, so even a million elements need only about 20 comparisons.' },
    { t: 'steps', title: 'Iterative binary search on sorted A[0 … n − 1]', items: ['Set low = 0 and high = n − 1.', 'While low ≤ high: mid = ⌊(low + high)/2⌋.', 'If A[mid] = key, return mid.', 'If A[mid] < key, set low = mid + 1 (search the right part).', 'Otherwise set high = mid − 1 (search the left part).', 'If the loop ends (low > high), return −1.'] },
    { t: 'svg', title: 'Tracing binary search', svg: bsSvg, caption: 'Each step keeps only the half that can contain the key.' },
    { t: 'example', n: '2.1', level: 1, title: 'Tracing a successful search',
      engine: { fn: 'binSearch', args: [[3, 8, 12, 17, 23, 31, 42, 56, 64, 77], 42], expect: { index: 6, comparisons: 4 } },
      problem: 'A = [3, 8, 12, 17, 23, 31, 42, 56, 64, 77]. Trace a binary search for 42.',
      steps: ['low 0, high 9 → mid 4, A[4] = 23 < 42 → low = 5.', 'low 5, high 9 → mid 7, A[7] = 56 > 42 → high = 6.', 'low 5, high 6 → mid 5, A[5] = 31 < 42 → low = 6.', 'low 6, high 6 → mid 6, A[6] = 42: found.'],
      answer: 'Found at index 6 after 4 comparisons', verify: 'The maximum for n = 10 is ⌊log₂ 10⌋ + 1 = 4 ✓.' },
    { t: 'example', n: '2.2', level: 1, title: 'An unsuccessful search',
      engine: { fn: 'binSearch', args: [[3, 8, 12, 17, 23, 31, 42, 56, 64, 77], 5], expect: { index: -1, comparisons: 3 } },
      problem: 'In the same array, trace a search for 5.',
      steps: ['mid 4 (23) > 5 → high = 3.', 'mid 1 (8) > 5 → high = 0.', 'mid 0 (3) < 5 → low = 1.', 'Now low 1 > high 0: stop, not found.'],
      answer: 'Not found after 3 comparisons', verify: 'The search ended between 3 and 8, exactly where 5 would be inserted ✓.' },
    { t: 'formula', name: 'Comparisons in binary search', html: 'Maximum (worst case) = ⌊log₂ n⌋ + 1 &nbsp;&nbsp; Order: Θ(log n); best case 1', vars: [['n', 'number of elements'], ['⌊x⌋', 'floor: the whole-number part']] },
    { t: 'example', n: '2.3', level: 2, title: 'Average comparisons for n = 10',
      engine: { fn: 'binStats', args: [10], expect: { max: 4, avgSuccess: 2.9 } },
      problem: 'For a sorted array of 10 elements, find the maximum and the average number of comparisons for a successful search, every element being equally likely.',
      steps: ['Draw the comparison tree: 1 element is found with 1 comparison (index 4), 2 with 2 (indexes 1 and 7), 4 with 3, and the remaining 3 with 4.', 'Total = 1 × 1 + 2 × 2 + 4 × 3 + 3 × 4 = 1 + 4 + 12 + 12 = 29.', 'Average = 29 ÷ 10 = 2.9; maximum = 4.'],
      answer: 'Maximum 4, average 2.9', verify: 'The average is about log₂ n − 1 for large n: close to the maximum, because half the elements sit on the last level ✓.' },
    { t: 'example', n: '2.4', level: 2, title: 'How many comparisons for a million items?',
      engine: { fn: 'binStats', args: [100000], expect: { max: 17 } },
      problem: 'What is the worst case for n = 100,000? And for n = 1,000,000?',
      steps: ['2¹⁶ = 65,536 ≤ 100,000 < 2¹⁷, so ⌊log₂ 100,000⌋ = 16 and the maximum is 17.', '2¹⁹ = 524,288 ≤ 1,000,000 < 2²⁰, so the maximum is 20.', 'Linear search would need up to 100,000 and 1,000,000 comparisons.'],
      answer: '17 and 20 comparisons', verify: 'Each extra comparison doubles the size that can be searched ✓.' },
    { t: 'p', text: 'When the key appears several times, plain binary search returns whichever copy it meets first, which may be any of them. To find the **first occurrence**, do not stop on a match: record the index and continue in the left half (high = mid − 1). For the **last occurrence**, record it and continue in the right half (low = mid + 1). The number of copies of a key is last − first + 1, found in O(log n).' },
    { t: 'example', n: '2.5', level: 3, title: 'First and last occurrence',
      engine: { fn: 'binSearch', args: [[2, 4, 4, 4, 7, 9], 4, 'first'], expect: { index: 1, comparisons: 3 } },
      problem: 'In A = [2, 4, 4, 4, 7, 9], find the first and last positions of 4 and the number of 4s.',
      steps: ['First: mid 2 (4) → record 2, high = 1; mid 0 (2) < 4 → low = 1; mid 1 (4) → record 1, high = 0; stop. First = 1.', 'Last: mid 2 (4) → record 2, low = 3; mid 4 (7) > 4 → high = 3; mid 3 (4) → record 3, low = 4; stop. Last = 3.', 'Count = 3 − 1 + 1 = 3.'],
      answer: 'First at 1, last at 3, three copies', verify: 'Each search took 3 comparisons ✓.' },
    { t: 'p', text: 'The **recursive** version calls itself on one half: BS(A, low, high) checks mid and returns BS(A, low, mid − 1) or BS(A, mid + 1, high). Its recurrence is T(n) = T(n/2) + 1 = Θ(log n), and its stack depth is O(log n), while the iterative version uses O(1) extra space. Computing mid as low + (high − low)/2 instead of (low + high)/2 avoids overflow when low and high are very large integers. Binary search needs **random access**: on a linked list, reaching the middle already costs n/2 steps, so it loses its advantage.' },
    { t: 'callout', kind: 'analogy', text: 'Binary search is how you find a word in a dictionary. You open near the middle, see that your word comes later, and ignore the whole first half; you open the middle of what is left, and so on. Nobody reads a dictionary from page one.' },
    { t: 'callout', kind: 'warn', text: 'Binary search on an unsorted array gives wrong answers, not just slow ones. And remember the “+ 1”: the maximum is ⌊log₂ n⌋ + 1, so 16 elements need up to 5 comparisons, not 4.' },
    { t: 'callout', kind: 'tip', text: 'For “maximum comparisons” questions find the power of 2 just above n: if 2ᵏ⁻¹ ≤ n < 2ᵏ the answer is k. For n = 100: 64 ≤ 100 < 128 = 2⁷, so 7.' },
    { t: 'hinglish', text: 'Binary search sirf sorted array pe. mid = (low + high)/2; key chhoti → left (high = mid − 1), badi → right (low = mid + 1). Har step mein aadha hissa khatam. Worst ⌊log₂ n⌋ + 1, yaani 1000 elements mein sirf 10. Linked list pe faayda nahi.' },
    { t: 'check', id: 's2c', q: { type: 'mcq', q: 'The maximum number of comparisons for binary search on 100 sorted elements is:', options: ['6', '7', '50', '100'], answer: 1, explain: '⌊log₂ 100⌋ + 1 = 6 + 1 = 7.' } }
  ] },
  { id: 's3', title: '3. Interpolation, jump and exponential search', level: 3, blocks: [
    { t: 'p', text: 'Binary search always probes the middle, whatever the key. **Interpolation search** guesses smarter: if the values are spread fairly evenly, a key close to the top value is probably near the top of the array, just as you open a dictionary near the end for a word starting with “t”. It estimates the position by a straight-line (linear interpolation) formula and probes there.' },
    { t: 'formula', name: 'Interpolation search probe', html: 'pos = low + ⌊(key − A[low]) × (high − low) ÷ (A[high] − A[low])⌋', vars: [['low, high', 'ends of the current range'], ['A[low], A[high]', 'smallest and largest values in the range'], ['pos', 'the position probed']] },
    { t: 'example', n: '3.1', level: 2, title: 'Evenly spread values',
      engine: { fn: 'interpSearch', args: [[10, 20, 30, 40, 50, 60, 70, 80, 90, 100], 70], expect: { index: 6, probes: 1 } },
      problem: 'Search for 70 in [10, 20, …, 100] (10 values) by interpolation search.',
      steps: ['low 0, high 9: pos = 0 + ⌊(70 − 10) × 9 ÷ (100 − 10)⌋ = ⌊60 × 9 ÷ 90⌋ = 6.', 'A[6] = 70: found with one probe.', 'Binary search would probe index 4 (50), then 7 (80), then 5 (60), then 6: 4 probes.'],
      answer: 'Found at index 6 in 1 probe', verify: 'With perfectly even spacing the formula lands exactly on the key ✓.' },
    { t: 'example', n: '3.2', level: 3, title: 'Unevenly spread values',
      engine: { fn: 'interpSearch', args: [[1, 2, 4, 8, 16, 32, 64, 128], 64], expect: { index: 6, probes: 3 } },
      problem: 'Search for 64 in [1, 2, 4, 8, 16, 32, 64, 128].',
      steps: ['Probe 1: pos = 0 + ⌊63 × 7 ÷ 127⌋ = ⌊3.47⌋ = 3 (value 8) → low = 4.', 'Probe 2: pos = 4 + ⌊(64 − 16) × 3 ÷ (128 − 16)⌋ = 4 + ⌊1.29⌋ = 5 (value 32) → low = 6.', 'Probe 3: pos = 6 + ⌊0 × 1 ÷ 64⌋ = 6 (value 64): found.'],
      answer: '3 probes', verify: 'Binary search also needs 3 here; on doubling values the straight-line guess is poor ✓.' },
    { t: 'p', text: 'On **uniformly distributed** data interpolation search takes about **log log n** probes on average, which is tiny (for a million items, about 4 or 5). But its worst case is **O(n)**: on badly skewed data such as 1, 2, 3, …, 99, 1,000,000 each probe may move only one place. Each probe also costs a multiplication and a division, more than binary search’s one addition.' },
    { t: 'p', text: '**Jump search** (block search) works on a sorted array by jumping ahead m positions at a time, checking the last element of each block, until it reaches a block whose last element is ≥ key; it then searches that block linearly. With m = √n it makes at most about 2√n comparisons, so it is **O(√n)**: better than linear, worse than binary. It is useful when jumping backwards is expensive, for example on tape or in some external storage, because it only moves back once.' },
    { t: 'example', n: '3.3', level: 2, title: 'Jump search with block size 4',
      engine: { fn: 'jumpSearch', args: [[0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610], 55], expect: { index: 10, jumps: 3, linear: 3, comparisons: 6 } },
      problem: 'Search for 55 in the 16 Fibonacci numbers 0, 1, 1, 2, …, 610 with block size √16 = 4.',
      steps: ['Check A[3] = 2 < 55, jump; check A[7] = 13 < 55, jump; check A[11] = 89 ≥ 55: the key is in block 8 … 11.', 'Linear search in that block: A[8] = 21, A[9] = 34, A[10] = 55: found.', 'Comparisons: 3 jumps + 3 linear = 6.'],
      answer: 'Found at index 10 with 6 comparisons', verify: 'At most n/m + m − 1 = 4 + 3 = 7 comparisons for n = 16, m = 4 ✓.' },
    { t: 'p', text: '**Exponential search** checks positions 1, 2, 4, 8, … until it passes the key, then runs binary search inside the last range. It costs O(log i), where i is the key’s position, so it is ideal when the key is near the beginning or when the array is unbounded (its length is unknown). **Ternary search** splits the range into three parts with two midpoints; it still takes Θ(log n) steps but makes more comparisons than binary search, so it is not faster for searching a sorted array.' },
    { t: 'table', title: 'Search methods compared', head: ['Method', 'Needs', 'Best', 'Average', 'Worst'], rows: [['Linear', 'nothing', '1', 'n/2', 'n'], ['Binary', 'sorted, random access', '1', '≈ log₂ n', '⌊log₂ n⌋ + 1'], ['Interpolation', 'sorted, numeric, fairly uniform', '1', 'log log n', 'n'], ['Jump', 'sorted', '1', '≈ √n', '≈ 2√n'], ['Exponential', 'sorted', '1', 'log i', 'log n'], ['Hashing (DS chapter)', 'hash table', '1', 'O(1)', 'n']] },
    { t: 'callout', kind: 'analogy', text: 'Interpolation search is opening a telephone directory near the back for “Yadav” and near the front for “Agarwal”. Jump search is a security guard checking a long row of lockers by looking at every fourth number first, then walking back a few lockers to the right one.' },
    { t: 'callout', kind: 'warn', text: 'Interpolation search is not always faster: its O(log log n) average holds only for evenly spread keys, and its worst case is O(n), worse than binary search. If A[high] = A[low] the formula divides by zero, so that case must be handled separately.' },
    { t: 'callout', kind: 'tip', text: 'Remember the three orders: linear n, jump √n, binary log n, interpolation log log n (average, uniform data). The optimal jump size is √n.' },
    { t: 'hinglish', text: 'Interpolation search: key ki value dekh ke andaza lagao ki woh kahan hogi, formula pos = low + (key − A[low])(high − low)/(A[high] − A[low]). Uniform data pe log log n, worst n. Jump search: √n ke blocks mein kudo, phir block ke andar linear. Exponential: 1, 2, 4, 8… phir binary.' },
    { t: 'check', id: 's3c', q: { type: 'mcq', q: 'The optimal block size for jump search on n elements is:', options: ['log n', '√n', 'n/2', '2'], answer: 1, explain: 'Total cost n/m + m is smallest when m = √n.' } }
  ] },
  { id: 's4', title: '4. Sorting: the vocabulary', level: 1, blocks: [
    { t: 'p', text: '**Sorting** arranges items in increasing (ascending) or decreasing (descending) order of a **key**. The key may be the whole item, such as a number, or one field of a record, such as a student’s roll number or marks. Before tracing individual algorithms, you need the words that exam questions use to compare them, because “which of these is stable and in place?” is as common as a trace.' },
    { t: 'table', title: 'Properties of sorting algorithms', head: ['Term', 'Meaning', 'Examples'], rows: [['In place', 'uses only O(1) extra memory (a few variables) besides the array; quick sort is usually counted as in place despite its O(log n) stack', 'bubble, selection, insertion, Shell, heap, quick'], ['Not in place', 'needs extra memory that grows with n', 'merge sort (O(n)), counting sort (O(n + k))'], ['Stable', 'equal keys stay in their original relative order', 'bubble, insertion, merge, counting, radix'], ['Unstable', 'equal keys may change order', 'selection, Shell, quick, heap'], ['Adaptive', 'runs faster when the input is already nearly sorted', 'insertion, bubble (with a flag), Shell'], ['Comparison sort', 'decides order only by comparing two keys', 'all except counting, radix, bucket'], ['Internal sort', 'all data fits in main memory', 'all the methods here'], ['External sort', 'data is on disk; sorted in chunks and merged', 'external merge sort']] },
    { t: 'p', text: '**Why stability matters.** Suppose a list of students is already sorted by name, and you now sort it by class. With a stable sort, students of the same class remain in name order, so the result is sorted by class and then by name. With an unstable sort, the name order inside each class may be lost. Radix sort depends on this: it sorts by the last digit first and relies on each later pass being stable.' },
    { t: 'p', text: 'An **inversion** is a pair of positions i < j with A[i] > A[j], that is, two items in the wrong order. A sorted array has 0 inversions; a reverse-sorted array of n items has the maximum, n(n − 1)/2. Inversions measure how unsorted an array is, and they give exact counts for the simple sorts: every swap of **adjacent** elements removes exactly one inversion, so bubble sort makes exactly as many swaps as there are inversions, and insertion sort makes exactly as many shifts.' },
    { t: 'example', n: '4.1', level: 2, title: 'Counting inversions',
      engine: { fn: 'inversions', args: [[1, 20, 6, 4, 5]], expect: { count: 5 } },
      problem: 'Count the inversions in [1, 20, 6, 4, 5].',
      steps: ['1 is smaller than everything after it: 0.', '20 is larger than 6, 4 and 5: 3 inversions.', '6 is larger than 4 and 5: 2 inversions.', '4 is smaller than 5: 0. Total 3 + 2 = 5.'],
      answer: '5 inversions', verify: 'Insertion sort on this array makes exactly 5 shifts (Example 4.2) ✓.' },
    { t: 'example', n: '4.2', level: 2, title: 'Inversions predict the work of insertion sort',
      engine: { fn: 'sortTrace', args: [[1, 20, 6, 4, 5], 'insertion'], expect: { swaps: 5, comparisons: 9 } },
      problem: 'Sort [1, 20, 6, 4, 5] by insertion sort. Count shifts and comparisons.',
      steps: ['Each shift moves one element one place right past a smaller element, removing one inversion.', 'There are 5 inversions, so exactly 5 shifts.', 'Comparisons = shifts plus one “stop” comparison for each inserted element that does not reach the front: 5 + 4 = 9 here.'],
      answer: '5 shifts, 9 comparisons', verify: 'Comparisons lie between the number of inversions and inversions + n − 1 ✓.' },
    { t: 'example', n: '4.3', level: 1, title: 'The most unsorted array',
      engine: { fn: 'inversions', args: [[5, 4, 3, 2, 1]], expect: { count: 10, max: 10 } },
      problem: 'How many inversions does [5, 4, 3, 2, 1] have, and is that the maximum for 5 items?',
      steps: ['Every pair is out of order.', 'Number of pairs = 5 × 4 ÷ 2 = 10.'],
      answer: '10, the maximum', verify: 'n(n − 1)/2 for n = 5 is 10 ✓.' },
    { t: 'p', text: 'A sorting algorithm’s cost is described by its **comparisons** and its **moves** (swaps or shifts) in the best, average and worst case, and by the extra memory it needs. Moves matter when records are large, because moving a big record is expensive; that is why selection sort, with at most n − 1 swaps, is sometimes preferred despite its many comparisons.' },
    { t: 'callout', kind: 'analogy', text: 'Stability is like a queue at a railway ticket counter where ladies and senior citizens are served first. A stable rule keeps everyone in the order they arrived within each group; an unstable rule might shuffle people who arrived earlier behind people who came later.' },
    { t: 'callout', kind: 'warn', text: 'Do not confuse “in place” with “stable”. Heap sort is in place but not stable; merge sort is stable but not in place. Insertion and bubble sort are both.' },
    { t: 'callout', kind: 'tip', text: 'A quick way to remember the unstable ones: “Quick Heap Selection Shell” are unstable (QHSS). The common stable ones are bubble, insertion, merge, counting and radix.' },
    { t: 'hinglish', text: 'Stable: barabar keys ka purana order bana rahe. In place: extra memory O(1). Adaptive: lagbhag sorted input pe tez. Inversion: ek pair jo galat order mein hai; reverse array mein n(n − 1)/2. Bubble ke swaps aur insertion ke shifts = inversions.' },
    { t: 'check', id: 's4c', q: { type: 'mcq', q: 'Which sorting algorithm is stable but NOT in place?', options: ['Heap sort', 'Merge sort', 'Insertion sort', 'Quick sort'], answer: 1, explain: 'Merge sort keeps equal keys in order but needs an O(n) buffer.' } }
  ] },
  { id: 's5', title: '5. Bubble sort', level: 1, blocks: [
    { t: 'p', text: '**Bubble sort** walks through the array comparing each pair of **adjacent** elements and swapping them if they are in the wrong order. After the first pass the largest element has “bubbled” to the last position; after the second pass the second largest is in the second-last position, and so on. So pass k needs to look only at the first n − k + 1 elements, and n − 1 passes are always enough.' },
    { t: 'steps', title: 'Bubble sort with an early-exit flag', items: ['For pass = 1 to n − 1:', '  set swapped = false;', '  for j = 0 to n − 1 − pass: if A[j] > A[j + 1], swap them and set swapped = true;', '  if swapped is still false, stop: the array is sorted.'] },
    { t: 'svg', title: 'Passes of bubble sort', svg: bubbleSvg, caption: 'Each pass fixes one more element at the right end; a pass with no swaps ends the sort.' },
    { t: 'example', n: '5.1', level: 1, title: 'Tracing bubble sort',
      engine: { fn: 'sortTrace', args: [[5, 1, 4, 2, 8], 'bubble'], expect: { passes: [[1, 4, 2, 5, 8], [1, 2, 4, 5, 8], [1, 2, 4, 5, 8]], comparisons: 9, swaps: 4 } },
      problem: 'Sort [5, 1, 4, 2, 8] with bubble sort (with the flag). Show each pass.',
      steps: ['Pass 1 (4 comparisons): 5↔1 → [1, 5, 4, 2, 8]; 5↔4 → [1, 4, 5, 2, 8]; 5↔2 → [1, 4, 2, 5, 8]; 5 < 8 no swap. Result [1, 4, 2, 5, 8].', 'Pass 2 (3 comparisons): 1 < 4; 4↔2 → [1, 2, 4, 5, 8]; 4 < 5.', 'Pass 3 (2 comparisons): no swaps, so stop.', 'Total 4 + 3 + 2 = 9 comparisons and 3 + 1 = 4 swaps.'],
      answer: 'Passes: [1, 4, 2, 5, 8], [1, 2, 4, 5, 8], no-swap pass; 9 comparisons, 4 swaps', verify: 'The array has 4 inversions (5-1, 5-4, 5-2, 4-2), matching the 4 swaps ✓.' },
    { t: 'example', n: '5.2', level: 2, title: 'The worst case: reverse order',
      engine: { fn: 'sortTrace', args: [[5, 4, 3, 2, 1], 'bubble'], expect: { comparisons: 10, swaps: 10 } },
      problem: 'How many comparisons and swaps does bubble sort make on [5, 4, 3, 2, 1]?',
      steps: ['Every comparison finds a pair out of order, so every comparison is a swap.', 'Comparisons = 4 + 3 + 2 + 1 = 10 = n(n − 1)/2.', 'Swaps = 10 = the number of inversions.'],
      answer: '10 comparisons and 10 swaps', verify: 'n(n − 1)/2 with n = 5 is 10 ✓.' },
    { t: 'example', n: '5.3', level: 2, title: 'The best case: already sorted',
      engine: { fn: 'sortTrace', args: [[1, 2, 3, 4, 5], 'bubble'], expect: { comparisons: 4, swaps: 0 } },
      problem: 'How much work does bubble sort with the flag do on [1, 2, 3, 4, 5]?',
      steps: ['Pass 1 compares 4 adjacent pairs and swaps none.', 'swapped stays false, so the algorithm stops after one pass.'],
      answer: '4 comparisons, 0 swaps: Θ(n)', verify: 'Without the flag it would still make all 10 comparisons ✓.' },
    { t: 'example', n: '5.4', level: 2, title: 'The array after a given pass',
      engine: { fn: 'sortTrace', args: [[64, 34, 25, 12, 22, 11, 90], 'bubble'], expect: { comparisons: 21, swaps: 14 } },
      problem: 'For [64, 34, 25, 12, 22, 11, 90], give the array after pass 2 and the totals.',
      steps: ['Pass 1: 64 moves right past 34, 25, 12, 22, 11 (5 swaps) and stops before 90 → [34, 25, 12, 22, 11, 64, 90].', 'Pass 2: 34 moves past 25, 12, 22, 11 (4 swaps) → [25, 12, 22, 11, 34, 64, 90].', 'Passes 3 to 5 finish the sort; pass 6 makes no swap. Comparisons 6 + 5 + 4 + 3 + 2 + 1 = 21; swaps 14.'],
      answer: 'After pass 2: [25, 12, 22, 11, 34, 64, 90]; 21 comparisons, 14 swaps', verify: 'Here every pass was needed, so the flag saved nothing ✓.' },
    { t: 'p', text: 'Bubble sort is **stable** (it swaps only when A[j] > A[j + 1], never equal keys) and **in place**. Its worst and average case are Θ(n²); with the flag its best case is Θ(n). Small elements move left only one place per pass (“turtles”), which is why bubble sort is slow on arrays like [2, 3, 4, 5, 1]. **Cocktail shaker sort** passes alternately left-to-right and right-to-left to move such turtles faster, but it is still Θ(n²).' },
    { t: 'callout', kind: 'analogy', text: 'Bubble sort is like lining up students by height by letting each pair of neighbours swap places if the taller one is in front. After one walk along the line, the tallest student has reached the back; after the next walk, the second tallest, and so on.' },
    { t: 'callout', kind: 'warn', text: 'Questions differ on whether bubble sort has the flag. Without it, every case makes n(n − 1)/2 comparisons and the best case is Θ(n²). With it, the best case is Θ(n). Read the question, or state your assumption.' },
    { t: 'callout', kind: 'tip', text: 'To get “the array after pass k” quickly: in each pass, carry the larger element to the right like a bubble, swapping as you go. Check yourself: after pass k, the last k positions must hold the k largest values in order.' },
    { t: 'hinglish', text: 'Bubble sort: bagal wale do element compare karo, galat ho to swap. Har pass mein sabse bada element end mein. Comparisons n(n − 1)/2, swaps = inversions. Flag ho to sorted input pe ek hi pass (best n). Stable aur in place.' },
    { t: 'check', id: 's5c', q: { type: 'mcq', q: 'Bubble sort on [3, 1, 2]: the array after the first pass is:', options: ['[1, 3, 2]', '[1, 2, 3]', '[3, 2, 1]', '[2, 1, 3]'], answer: 1, explain: '3↔1 gives [1, 3, 2]; 3↔2 gives [1, 2, 3].' } }
  ] },
  { id: 's6', title: '6. Selection sort', level: 1, blocks: [
    { t: 'p', text: '**Selection sort** divides the array into a sorted part on the left (initially empty) and an unsorted part on the right. In each pass it **selects** the smallest element of the unsorted part and swaps it into the first unsorted position, extending the sorted part by one. After n − 1 passes the array is sorted.' },
    { t: 'steps', title: 'Selection sort', items: ['For i = 0 to n − 2:', '  min = i; for j = i + 1 to n − 1: if A[j] < A[min], min = j;', '  if min ≠ i, swap A[i] and A[min].'] },
    { t: 'example', n: '6.1', level: 1, title: 'Tracing selection sort',
      engine: { fn: 'sortTrace', args: [[29, 10, 14, 37, 13], 'selection'], expect: { passes: [[10, 29, 14, 37, 13], [10, 13, 14, 37, 29], [10, 13, 14, 37, 29], [10, 13, 14, 29, 37]], comparisons: 10, swaps: 3 } },
      problem: 'Sort [29, 10, 14, 37, 13] by selection sort.',
      steps: ['Pass 1: minimum of all five is 10 (index 1); swap with 29 → [10, 29, 14, 37, 13].', 'Pass 2: minimum of 29, 14, 37, 13 is 13; swap with 29 → [10, 13, 14, 37, 29].', 'Pass 3: minimum of 14, 37, 29 is 14, already in place: no swap.', 'Pass 4: minimum of 37, 29 is 29; swap → [10, 13, 14, 29, 37].', 'Comparisons 4 + 3 + 2 + 1 = 10; swaps 3.'],
      answer: '[10, 13, 14, 29, 37]; 10 comparisons, 3 swaps', verify: 'Selection sort never needs more than n − 1 = 4 swaps ✓.' },
    { t: 'example', n: '6.2', level: 2, title: 'Selection sort does not care about order',
      engine: { fn: 'sortTrace', args: [[1, 2, 3, 4, 5], 'selection'], expect: { comparisons: 10, swaps: 0 } },
      problem: 'How many comparisons does selection sort make on the already sorted [1, 2, 3, 4, 5]?',
      steps: ['It still has to scan the whole unsorted part each time to be sure of the minimum.', 'Comparisons 4 + 3 + 2 + 1 = 10; no swap is needed.'],
      answer: '10 comparisons, 0 swaps', verify: 'Selection sort is Θ(n²) in every case; it is not adaptive ✓.' },
    { t: 'example', n: '6.3', level: 3, title: 'Why selection sort is unstable',
      engine: { fn: 'sortTrace', args: [[4, 2, 4, 1], 'selection'], expect: { sorted: [1, 2, 4, 4], swaps: 1 } },
      problem: 'Label the two 4s as 4a and 4b in [4a, 2, 4b, 1]. Do they stay in order?',
      steps: ['Pass 1: the minimum 1 (index 3) is swapped with 4a (index 0): [1, 2, 4b, 4a].', 'Passes 2 and 3 find the minimum already in place.', 'The final order is 1, 2, 4b, 4a: the two 4s have changed places.'],
      answer: 'No: 4b now comes before 4a, so selection sort is not stable', verify: 'A long-distance swap can jump an element over an equal one ✓.' },
    { t: 'p', text: 'Selection sort always makes **n(n − 1)/2 comparisons**, whatever the input, so it is Θ(n²) in the best, average and worst case. Its strength is the small number of **swaps**: at most n − 1, the fewest of the simple sorts. That makes it useful when writing to memory is much more expensive than reading, as with flash memory, or when records are large. It is in place but, in its usual array form, **not stable**. A variant that inserts the minimum by shifting instead of swapping is stable but does more moves.' },
    { t: 'table', title: 'Selection sort at a glance', head: ['Quantity', 'Value'], rows: [['Comparisons (every case)', 'n(n − 1)/2'], ['Swaps', 'between 0 and n − 1'], ['Time', 'Θ(n²) best, average and worst'], ['Extra space', 'O(1)'], ['Stable?', 'no (usual array version)'], ['Adaptive?', 'no']] },
    { t: 'callout', kind: 'analogy', text: 'Selection sort is how a teacher returns answer sheets in order of marks: she looks through the whole pile for the lowest score, hands it out, then searches the remaining pile again for the next lowest. Each search looks at every remaining sheet, even if the pile happened to be in order already.' },
    { t: 'callout', kind: 'warn', text: 'Do not confuse selection and insertion sort. Selection sort looks for the minimum in the unsorted part (many comparisons, few swaps); insertion sort takes the next element and inserts it into the sorted part (few comparisons on nearly sorted data, many shifts on reverse data).' },
    { t: 'callout', kind: 'tip', text: 'In a selection-sort trace, after pass k the first k positions hold the k smallest values in order, and the rest of the array is in its original order except where swaps moved elements.' },
    { t: 'hinglish', text: 'Selection sort: unsorted hisse ka minimum dhoondho aur aage swap kar do. Comparisons hamesha n(n − 1)/2, chahe input sorted ho; swaps sirf n − 1 tak. In place hai, par stable nahi.' },
    { t: 'check', id: 's6c', q: { type: 'mcq', q: 'The maximum number of swaps made by selection sort on n elements is:', options: ['n − 1', 'n(n − 1)/2', 'n log n', 'n²'], answer: 0, explain: 'At most one swap per pass.' } }
  ] },
  { id: 's7', title: '7. Insertion sort', level: 1, blocks: [
    { t: 'p', text: '**Insertion sort** builds the sorted part one element at a time. It takes the next element (the **key**) from the unsorted part and **inserts** it into its correct place in the sorted part on the left, by shifting every larger element one place to the right. It is exactly how most people sort a hand of playing cards.' },
    { t: 'steps', title: 'Insertion sort', items: ['For i = 1 to n − 1:', '  key = A[i]; j = i − 1;', '  while j ≥ 0 and A[j] > key: A[j + 1] = A[j] (shift right) and j = j − 1;', '  A[j + 1] = key.'] },
    { t: 'example', n: '7.1', level: 1, title: 'Tracing insertion sort',
      engine: { fn: 'sortTrace', args: [[12, 11, 13, 5, 6], 'insertion'], expect: { passes: [[11, 12, 13, 5, 6], [11, 12, 13, 5, 6], [5, 11, 12, 13, 6], [5, 6, 11, 12, 13]], comparisons: 9, swaps: 7 } },
      problem: 'Sort [12, 11, 13, 5, 6] by insertion sort, showing the array after each insertion.',
      steps: ['i = 1, key 11: 12 > 11, shift; insert at 0 → [11, 12, 13, 5, 6].', 'i = 2, key 13: 12 < 13, stays → [11, 12, 13, 5, 6].', 'i = 3, key 5: shift 13, 12, 11; insert at 0 → [5, 11, 12, 13, 6].', 'i = 4, key 6: shift 13, 12, 11; 5 < 6 stops; insert at 1 → [5, 6, 11, 12, 13].', 'Shifts 1 + 0 + 3 + 3 = 7; comparisons 1 + 1 + 3 + 4 = 9.'],
      answer: '[5, 6, 11, 12, 13]; 9 comparisons, 7 shifts', verify: 'The array has 7 inversions, one per shift ✓.' },
    { t: 'example', n: '7.2', level: 2, title: 'Best case: already sorted',
      engine: { fn: 'sortTrace', args: [[1, 2, 3, 4, 5], 'insertion'], expect: { comparisons: 4, swaps: 0 } },
      problem: 'Count the work on [1, 2, 3, 4, 5].',
      steps: ['Each key is compared once with its left neighbour, which is smaller, and stays.', 'Comparisons n − 1 = 4; shifts 0.'],
      answer: '4 comparisons, 0 shifts: Θ(n)', verify: 'Insertion sort is adaptive: no extra flag is needed ✓.' },
    { t: 'example', n: '7.3', level: 2, title: 'Equal keys stay in order',
      engine: { fn: 'sortTrace', args: [[31, 41, 59, 26, 41, 58], 'insertion'], expect: { sorted: [26, 31, 41, 41, 58, 59], swaps: 5 } },
      problem: 'Sort [31, 41a, 59, 26, 41b, 58] and check whether 41a stays ahead of 41b.',
      steps: ['26 is shifted to the front past 59, 41a and 31 (3 shifts).', 'When 41b is inserted, it shifts only past 59; it stops at 41a because 41a > 41b is false.', 'Then 58 shifts past 59. Total 5 shifts; 41a is still ahead of 41b.'],
      answer: '[26, 31, 41a, 41b, 58, 59]: stable', verify: 'The test A[j] > key (not ≥) is what makes insertion sort stable ✓.' },
    { t: 'p', text: 'Insertion sort is **stable**, **in place**, **adaptive** and **online** (it can sort items as they arrive). Its cost is tied directly to the number of inversions I: it makes exactly I shifts and between I and I + n − 1 comparisons, so it runs in **Θ(n + I)** time. On sorted data I = 0 and the time is Θ(n); on reverse data I = n(n − 1)/2 and it is Θ(n²); on random data I is about n(n − 1)/4 on average, still Θ(n²). Because of its tiny overhead it is the fastest method for small arrays (roughly under 10 to 20 items), which is why practical merge and quick sorts switch to insertion sort for small pieces.' },
    { t: 'p', text: '**Binary insertion sort** finds the insertion point by binary search, cutting comparisons to O(n log n), but the shifts are still Θ(n²) in the worst case, so the time stays Θ(n²). Insertion sort can also sort a linked list without any shifting: each node is simply relinked into place.' },
    { t: 'callout', kind: 'analogy', text: 'Insertion sort is sorting playing cards in your hand. You pick up one card at a time from the table and slide it left past the bigger cards until it sits in the right place; the cards in your hand are always in order.' },
    { t: 'callout', kind: 'warn', text: 'For insertion sort, many books count element shifts as “swaps” or “moves”. A shift is one assignment, not a full three-step swap. Check which the question means; the engine counts shifts.' },
    { t: 'callout', kind: 'tip', text: 'In exam traces, after the i-th insertion the first i + 1 elements are sorted among themselves (but not necessarily in their final positions), and the rest of the array is untouched.' },
    { t: 'hinglish', text: 'Insertion sort: agla element utha ke left wale sorted hisse mein sahi jagah daalo, bade elements ko ek-ek right shift karke. Sorted input pe n (best), reverse pe n². Shifts = inversions. Stable, in place, adaptive, chhote arrays ke liye sabse achha.' },
    { t: 'check', id: 's7c', q: { type: 'mcq', q: 'Which sort runs in Θ(n) on an already sorted array without any extra flag?', options: ['Selection sort', 'Insertion sort', 'Heap sort', 'Merge sort'], answer: 1, explain: 'Each key is compared once and stays.' } }
  ] },
  { id: 's8', title: '8. Shell sort', level: 3, blocks: [
    { t: 'p', text: 'Insertion sort is slow on random data because each element moves only one place per shift. **Shell sort** (Donald Shell, 1959) fixes this by first insertion-sorting elements that are far apart. It picks a **gap** h and sorts each of the h sub-lists made of every h-th element (an “h-sort”); then it repeats with smaller gaps, ending with gap 1, which is an ordinary insertion sort on an array that is by now nearly sorted.' },
    { t: 'steps', title: 'Shell sort with gap sequence h₁ > h₂ > … > 1', items: ['For each gap h in the sequence:', '  for i = h to n − 1: key = A[i]; j = i;', '  while j ≥ h and A[j − h] > key: A[j] = A[j − h], j = j − h;', '  A[j] = key.', 'The last gap must be 1.'] },
    { t: 'example', n: '8.1', level: 3, title: 'Shell sort with gaps 4, 2, 1',
      engine: { fn: 'shellSort', args: [[35, 33, 42, 10, 14, 19, 27, 44]], expect: { gaps: [4, 2, 1], comparisons: 19, moves: 7 } },
      problem: 'Sort [35, 33, 42, 10, 14, 19, 27, 44] with Shell’s gaps n/2, n/4, …, 1.',
      steps: ['Gap 4: sub-lists (35, 14), (33, 19), (42, 27), (10, 44). Sort each: (14, 35), (19, 33), (27, 42), (10, 44) → [14, 19, 27, 10, 35, 33, 42, 44].', 'Gap 2: sub-lists at even indexes (14, 27, 35, 42) are sorted; odd indexes (19, 10, 33, 44) become (10, 19, 33, 44) → [14, 10, 27, 19, 35, 33, 42, 44].', 'Gap 1: an insertion sort with only 3 shifts gives [10, 14, 19, 27, 33, 35, 42, 44].', 'Total moves 7, comparisons 19.'],
      answer: '[10, 14, 19, 27, 33, 35, 42, 44]', verify: 'Plain insertion sort on the same input needs 13 shifts, one per inversion; Shell sort used 7 ✓.' },
    { t: 'example', n: '8.2', level: 3, title: 'A different gap sequence',
      engine: { fn: 'shellSort', args: [[23, 29, 15, 19, 31, 7, 9, 5, 2], [5, 3, 1]], expect: { passes: [{ gap: 5, array: [7, 9, 5, 2, 31, 23, 29, 15, 19] }, { gap: 3, array: [2, 9, 5, 7, 15, 19, 29, 31, 23] }, { gap: 1, array: [2, 5, 7, 9, 15, 19, 23, 29, 31] }] } },
      problem: 'Sort [23, 29, 15, 19, 31, 7, 9, 5, 2] with gaps 5, 3, 1. Give the array after each gap.',
      steps: ['Gap 5: pairs (23, 7), (29, 9), (15, 5), (19, 2) are swapped; 31 is alone → [7, 9, 5, 2, 31, 23, 29, 15, 19].', 'Gap 3: sub-lists (7, 2, 29) → (2, 7, 29); (9, 31, 15) → (9, 15, 31); (5, 23, 19) → (5, 19, 23) → [2, 9, 5, 7, 15, 19, 29, 31, 23].', 'Gap 1: a nearly sorted array is finished by insertion sort → [2, 5, 7, 9, 15, 19, 23, 29, 31].'],
      answer: 'After gap 5: [7, 9, 5, 2, 31, 23, 29, 15, 19]; after gap 3: [2, 9, 5, 7, 15, 19, 29, 31, 23]; sorted', verify: 'The final pass is ordinary insertion sort, so the result is certainly sorted ✓.' },
    { t: 'p', text: 'The running time of Shell sort depends on the gap sequence, and its exact analysis is still partly open. With Shell’s original gaps n/2, n/4, …, 1 the worst case is Θ(n²); with Hibbard’s gaps 1, 3, 7, 15, …, 2ᵏ − 1 it is O(n^1.5); better sequences (such as Pratt’s, using numbers 2ᵖ3^q) give O(n log² n). In practice it is quick for medium-sized arrays and needs no extra memory. It is **in place**, **adaptive** and **not stable**, because a gapped move can jump an element over an equal one.' },
    { t: 'callout', kind: 'analogy', text: 'Shell sort is like arranging a long line of students by height. First you let students five places apart swap, which moves the very tall and very short ones a long way in one go; then three places apart; finally neighbours. By the last round only small corrections are left.' },
    { t: 'callout', kind: 'warn', text: 'Shell sort is not stable and its complexity is not a single formula: always say which gap sequence you mean. Any sequence works as long as it ends with 1.' },
    { t: 'callout', kind: 'tip', text: 'To trace an h-sort quickly, write out each sub-list (elements at positions i, i + h, i + 2h, …), sort each one separately, and put the values back in the same positions.' },
    { t: 'hinglish', text: 'Shell sort: pehle door-door ke elements (gap h) ko insertion sort karo, phir gap chhota karte jao, aakhir mein gap 1. Bade jump se element jaldi sahi jagah pahunchte hain. In place, stable nahi; time gap sequence pe nirbhar.' },
    { t: 'check', id: 's8c', q: { type: 'mcq', q: 'The last gap used in Shell sort must be:', options: ['0', '1', '2', 'n/2'], answer: 1, explain: 'Gap 1 is ordinary insertion sort, which guarantees a sorted result.' } }
  ] },
  { id: 's9', title: '9. Merge sort', level: 2, blocks: [
    { t: 'p', text: '**Merge sort** is the classic divide-and-conquer sort (John von Neumann, 1945). **Divide** the array into two halves, **conquer** by sorting each half recursively, and **combine** by **merging** the two sorted halves into one sorted array. A one-element array is already sorted, which stops the recursion. All the real work happens in the merge step.' },
    { t: 'steps', title: 'Merging two sorted lists L and R', items: ['Keep a pointer at the front of each list.', 'Compare the two front elements; copy the smaller one to the output and advance its pointer (on a tie, take from L, which keeps the sort stable).', 'When one list is used up, copy the rest of the other list without comparing.'] },
    { t: 'example', n: '9.1', level: 1, title: 'Merging two sorted lists',
      engine: { fn: 'mergeTwo', args: [[3, 27, 38], [9, 10, 43, 82]], expect: { result: [3, 9, 10, 27, 38, 43, 82], comparisons: 5 } },
      problem: 'Merge [3, 27, 38] and [9, 10, 43, 82]. Count comparisons.',
      steps: ['3 vs 9 → 3. 27 vs 9 → 9. 27 vs 10 → 10. 27 vs 43 → 27. 38 vs 43 → 38.', 'The left list is used up; copy 43 and 82 without comparing.', 'Result [3, 9, 10, 27, 38, 43, 82] after 5 comparisons.'],
      answer: '[3, 9, 10, 27, 38, 43, 82] with 5 comparisons', verify: 'Merging m and n items takes at most m + n − 1 = 6 comparisons ✓.' },
    { t: 'example', n: '9.2', level: 2, title: 'The fewest comparisons in a merge',
      engine: { fn: 'mergeTwo', args: [[1, 2, 3], [4, 5, 6]], expect: { comparisons: 3 } },
      problem: 'How many comparisons to merge [1, 2, 3] with [4, 5, 6]? And [1, 3, 5] with [2, 4, 6]?',
      steps: ['First pair: 1, 2, 3 are each compared with 4 and taken; then the right list is copied: 3 comparisons = min(m, n).', 'Second pair: the lists interleave, so the comparisons continue until one element is left: 5 = m + n − 1.'],
      answer: '3 (the minimum, min(m, n)) and 5 (the maximum, m + n − 1)', verify: 'Every merge of 3 + 3 items needs between 3 and 5 comparisons ✓.' },
    { t: 'svg', title: 'Merge sort on seven numbers', svg: mergeSvg, caption: 'Splitting costs nothing but index arithmetic; merging does the sorting.' },
    { t: 'example', n: '9.3', level: 2, title: 'Tracing merge sort',
      engine: { fn: 'mergeTrace', args: [[38, 27, 43, 3, 9, 82, 10]], expect: { sorted: [3, 9, 10, 27, 38, 43, 82], comparisons: 14, levels: 3 } },
      problem: 'Sort [38, 27, 43, 3, 9, 82, 10] by merge sort (the left half gets the extra element). Count all comparisons.',
      steps: ['Split: [38, 27, 43, 3] and [9, 82, 10]; then [38, 27], [43, 3], [9, 82], [10]; then single elements.', 'Merge pairs: [27, 38] (1), [3, 43] (1), [9, 82] (1); then [9, 82] with [10] → [9, 10, 82] (2).', 'Merge [27, 38] with [3, 43] → [3, 27, 38, 43] (3).', 'Merge [3, 27, 38, 43] with [9, 10, 82] → [3, 9, 10, 27, 38, 43, 82] (6).', 'Total 1 + 1 + 1 + 2 + 3 + 6 = 14.'],
      answer: '[3, 9, 10, 27, 38, 43, 82] after 14 comparisons', verify: 'Merge sort on n items never needs more than n⌈log₂ n⌉ − 2^⌈log₂ n⌉ + 1 = 21 − 8 + 1 = 14 comparisons for n = 7, so this input is a worst case ✓.' },
    { t: 'example', n: '9.4', level: 3, title: 'Sorted input does not help much',
      engine: { fn: 'mergeTrace', args: [[1, 2, 3, 4, 5, 6, 7, 8]], expect: { comparisons: 12 } },
      problem: 'How many comparisons does merge sort make on [1, 2, …, 8]?',
      steps: ['Level 1: 4 merges of 1 + 1 items, 1 comparison each = 4.', 'Level 2: 2 merges of 2 + 2 where the left list runs out first: 2 comparisons each = 4.', 'Level 3: 1 merge of 4 + 4: 4 comparisons.', 'Total 12 = (n/2) log₂ n, the minimum; the worst case would be 17.'],
      answer: '12 comparisons; still Θ(n log n)', verify: 'Merge sort is not adaptive: the best and worst cases differ only by a constant factor ✓.' },
    { t: 'p', text: 'The recurrence is **T(n) = 2T(n/2) + Θ(n)**, which by the Master theorem (ALG.1) is **Θ(n log n)** in the best, average and worst case alike: there are about log₂ n levels and each level merges n elements. Merge sort is **stable** and predictable, but the usual array version is **not in place**: the merge needs a temporary array of size n, so the extra space is Θ(n). It is the method of choice for **linked lists** (merging only relinks nodes, needing no extra array) and for **external sorting** of files larger than memory, where sorted runs are merged from disk.' },
    { t: 'p', text: '**Bottom-up merge sort** avoids recursion: first merge pairs of single elements into runs of 2, then runs of 2 into runs of 4, and so on, doubling the run length each pass; it needs ⌈log₂ n⌉ passes. **Natural merge sort** first detects runs that are already sorted in the input and merges those, so it is fast on nearly sorted data. A **k-way merge** combines k sorted lists at once using a heap, which is how external sorting works.' },
    { t: 'callout', kind: 'analogy', text: 'Merging is like two sorted queues of students joining one queue in height order at a school gate. The teacher looks only at the two students at the front, sends the shorter one through, and repeats; when one queue is empty, the rest of the other simply walks through.' },
    { t: 'callout', kind: 'warn', text: 'Merge sort’s Θ(n log n) holds in every case, but it costs Θ(n) extra memory. Exam options that call merge sort “in place” or “O(n²) in the worst case” are wrong.' },
    { t: 'callout', kind: 'tip', text: 'Merge sort does its work in the combine step (merge); quick sort does its work in the divide step (partition). This one line answers several conceptual questions.' },
    { t: 'hinglish', text: 'Merge sort: aadha-aadha baanto, dono ko sort karo, phir merge karo. Merge mein dono list ke aage wale element compare karo, chhota bahar. T(n) = 2T(n/2) + n = n log n har case mein. Stable, par extra memory n. Linked list aur external sorting ke liye best.' },
    { t: 'check', id: 's9c', q: { type: 'mcq', q: 'The maximum number of comparisons to merge sorted lists of sizes 5 and 7 is:', options: ['5', '7', '11', '12'], answer: 2, explain: 'm + n − 1 = 11.' } }
  ] },
  { id: 's10', title: '10. Quick sort', level: 3, blocks: [
    { t: 'p', text: '**Quick sort** (Tony Hoare, 1959–61) is also divide and conquer, but it does its work before the recursion. It chooses a **pivot**, then **partitions** the array so that every element on the pivot’s left is ≤ the pivot and every element on its right is greater. The pivot is now in its **final position**. Quick sort then sorts the left and right parts recursively; no combining step is needed.' },
    { t: 'steps', title: 'Lomuto partition (pivot = last element)', items: ['pivot = A[high]; i = low − 1.', 'For j = low to high − 1: if A[j] ≤ pivot, increase i and swap A[i] with A[j].', 'Finally swap A[i + 1] with A[high]; the pivot is now at index i + 1.', 'Comparisons in one partition: high − low (every element except the pivot once).'] },
    { t: 'svg', title: 'One partition step', svg: partSvg, caption: 'After partitioning, the pivot never moves again.' },
    { t: 'example', n: '10.1', level: 2, title: 'Lomuto partition',
      engine: { fn: 'partition', args: [[7, 2, 1, 6, 8, 5, 3, 4], 'lomuto'], expect: { array: [2, 1, 3, 4, 8, 5, 7, 6], pivotIndex: 3, comparisons: 7 } },
      problem: 'Partition [7, 2, 1, 6, 8, 5, 3, 4] with the last element as pivot (Lomuto).',
      steps: ['pivot 4, i = −1. j = 0: 7 > 4. j = 1: 2 ≤ 4 → i = 0, swap A[0], A[1] → [2, 7, 1, 6, 8, 5, 3, 4].', 'j = 2: 1 ≤ 4 → i = 1, swap → [2, 1, 7, 6, 8, 5, 3, 4]. j = 3, 4, 5: 6, 8, 5 > 4.', 'j = 6: 3 ≤ 4 → i = 2, swap A[2], A[6] → [2, 1, 3, 6, 8, 5, 7, 4].', 'Swap A[3] with the pivot → [2, 1, 3, 4, 8, 5, 7, 6]. Pivot at index 3; 7 comparisons.'],
      answer: '[2, 1, 3, 4, 8, 5, 7, 6]; pivot 4 at index 3', verify: 'Three elements (2, 1, 3) are ≤ 4, so the pivot must end at index 3 ✓.' },
    { t: 'p', text: 'Many Indian textbooks use a **first-element pivot** with two pointers (Hoare’s idea, as in Horowitz and Sahni): i moves right from low + 1 while A[i] ≤ pivot; j moves left from high while A[j] > pivot; if i < j, swap A[i] and A[j] and continue; when the pointers cross, swap the pivot A[low] with A[j]. The pivot ends at index j. Both schemes give a correct partition, but the arrangement inside each side differs, so always use the scheme the question names.' },
    { t: 'example', n: '10.2', level: 3, title: 'First-element pivot partition',
      engine: { fn: 'partition', args: [[35, 50, 15, 25, 80, 20, 90, 45], 'first'], expect: { array: [25, 20, 15, 35, 80, 50, 90, 45], pivotIndex: 3 } },
      problem: 'Partition [35, 50, 15, 25, 80, 20, 90, 45] using the first element 35 as pivot.',
      steps: ['i stops at 50 (index 1); j moves left past 45 and 90 and stops at 20 (index 5). i < j: swap → [35, 20, 15, 25, 80, 50, 90, 45].', 'i moves past 20, 15, 25 and stops at 80 (index 4); j moves past 50 and 80 and stops at 25 (index 3). Now i > j: stop.', 'Swap the pivot with A[3] → [25, 20, 15, 35, 80, 50, 90, 45]. Pivot 35 is at index 3.'],
      answer: '[25, 20, 15, 35, 80, 50, 90, 45]; pivot at index 3', verify: 'Left part {25, 20, 15} ≤ 35 and right part {80, 50, 90, 45} > 35 ✓.' },
    { t: 'example', n: '10.3', level: 3, title: 'Tracing the whole quick sort',
      engine: { fn: 'quickTrace', args: [[10, 80, 30, 90, 40, 50, 70], 'lomuto'], expect: { sorted: [10, 30, 40, 50, 70, 80, 90], partitions: 5, comparisons: 13 } },
      problem: 'Quick-sort [10, 80, 30, 90, 40, 50, 70] with the Lomuto scheme. How many partition calls and comparisons?',
      steps: ['Partition all 7 (pivot 70): [10, 30, 40, 50, 70, 90, 80], pivot at 4; 6 comparisons.', 'Left part [10, 30, 40, 50], pivot 50: stays, pivot at 3; 3 comparisons. Then [10, 30, 40], pivot 40: 2 comparisons; then [10, 30], pivot 30: 1 comparison.', 'Right part [90, 80], pivot 80: swap → [80, 90]; 1 comparison.', 'Partitions 5; comparisons 6 + 3 + 2 + 1 + 1 = 13.'],
      answer: 'Sorted after 5 partitions and 13 comparisons', verify: 'The left side was already sorted, so its partitions were lopsided, costing more than a balanced split would ✓.' },
    { t: 'example', n: '10.4', level: 2, title: 'The worst case: sorted input',
      engine: { fn: 'quickTrace', args: [[1, 2, 3, 4, 5], 'lomuto'], expect: { comparisons: 10, partitions: 4, depth: 4 } },
      problem: 'Quick-sort the sorted array [1, 2, 3, 4, 5] with the last element as pivot.',
      steps: ['Each pivot is the largest remaining element, so the right part is always empty and the left part has n − 1 elements.', 'Comparisons 4 + 3 + 2 + 1 = 10 = n(n − 1)/2; recursion depth 4 = n − 1.'],
      answer: '10 comparisons: Θ(n²)', verify: 'T(n) = T(n − 1) + (n − 1), which sums to n(n − 1)/2 ✓.' },
    { t: 'table', title: 'Quick sort cases', head: ['Case', 'When', 'Recurrence', 'Time'], rows: [['Best', 'pivot always the median', 'T(n) = 2T(n/2) + n', 'Θ(n log n)'], ['Average', 'random input or random pivot', '≈ 1.39 n log₂ n comparisons', 'Θ(n log n)'], ['Worst', 'pivot always smallest or largest (sorted or reverse input with a first or last pivot; all keys equal in Lomuto)', 'T(n) = T(n − 1) + n', 'Θ(n²)'], ['Any fixed split, e.g. 1 : 9', 'pivot always leaves 10% on one side', 'T(n) = T(n/10) + T(9n/10) + n', 'Θ(n log n)']] },
    { t: 'p', text: 'Quick sort is **in place** apart from its recursion stack, which is O(log n) on average and O(n) in the worst case (recursing on the smaller part first keeps it O(log n) always). It is **not stable**. Despite the Θ(n²) worst case it is usually the fastest comparison sort in practice, because its inner loop is very simple and it uses the cache well. The worst case is avoided by choosing the pivot well: a **random pivot** (randomised quick sort, expected Θ(n log n) on every input) or the **median of three** (first, middle and last). Many libraries use **introsort**, which switches to heap sort if the recursion becomes too deep.' },
    { t: 'callout', kind: 'analogy', text: 'Partitioning is like a class teacher saying “everyone shorter than Ravi to the left of him, everyone taller to the right”. Ravi is now exactly where he will stand in the final line, and each side can be arranged separately.' },
    { t: 'callout', kind: 'warn', text: 'Sorted input is the best case for insertion sort but the worst case for quick sort with a first or last pivot. Exam questions love this contrast.' },
    { t: 'callout', kind: 'tip', text: 'After any partition, check two things: the pivot’s index equals the number of elements ≤ pivot (minus one for the pivot itself, counting from 0), and nothing on the left is larger than the pivot.' },
    { t: 'hinglish', text: 'Quick sort: pivot chuno, partition karo (chhote left, bade right), pivot apni final jagah pe. Phir dono taraf recursion. Average n log n, worst n² (sorted input aur first/last pivot). In place, stable nahi. Random pivot ya median-of-three se worst case se bacho.' },
    { t: 'check', id: 's10c', q: { type: 'mcq', q: 'Quick sort with the first element as pivot performs worst on:', options: ['random data', 'an already sorted array', 'an array with all distinct elements', 'a small array'], answer: 1, explain: 'Every partition leaves one side empty.' } }
  ] },
  { id: 's11', title: '11. Heap sort', level: 3, blocks: [
    { t: 'p', text: 'A **binary heap** is a **complete binary tree** (every level full except possibly the last, which fills from the left) with the **heap property**: in a **max-heap** every parent is ≥ its children, so the largest key is at the root; in a **min-heap** every parent is ≤ its children. Because the tree is complete, it is stored in an ordinary array with no pointers.' },
    { t: 'svg', title: 'Heap as a tree and an array', svg: heapSvg, caption: 'Index arithmetic replaces pointers.' },
    { t: 'p', text: 'Two operations keep the heap property. **Sift-down (heapify)** fixes a node that may be smaller than its children: swap it with its larger child and repeat further down, costing O(log n). **Sift-up** fixes a node that may be larger than its parent (after inserting at the end): swap it with its parent and repeat upwards, also O(log n). A heap can be **built** in two ways: insert the keys one by one with sift-up (O(n log n)), or place them all in the array and sift down every internal node from the last one, index ⌊n/2⌋ − 1, back to the root. The bottom-up method costs only **O(n)**, because most nodes are near the bottom and move very little.' },
    { t: 'example', n: '11.1', level: 2, title: 'Building a max-heap bottom-up',
      engine: { fn: 'heapBuild', args: [[4, 10, 3, 5, 1]], expect: { heap: [10, 5, 3, 4, 1], swaps: 2 } },
      problem: 'Build a max-heap from [4, 10, 3, 5, 1] by the bottom-up method.',
      steps: ['n = 5; the last internal node is index ⌊5/2⌋ − 1 = 1 (value 10). Its children 5 and 1 are smaller: no change.', 'Index 0 (value 4): larger child is 10 → swap → [10, 4, 3, 5, 1]. Continue at index 1: children 5 and 1; 5 > 4 → swap → [10, 5, 3, 4, 1].', 'Done: 2 swaps.'],
      answer: '[10, 5, 3, 4, 1]', verify: 'Check: 10 ≥ 5, 3; 5 ≥ 4, 1 ✓.' },
    { t: 'example', n: '11.2', level: 3, title: 'Building by insertion gives a different heap',
      engine: { fn: 'heapBuild', args: [[10, 20, 15, 30, 40], 'max', 'insert'], expect: { heap: [40, 30, 15, 10, 20], swaps: 5 } },
      problem: 'Insert 10, 20, 15, 30, 40 one by one into an empty max-heap.',
      steps: ['10 → [10]. 20 → [10, 20], sift up → [20, 10].', '15 → [20, 10, 15] (15 < 20, stays).', '30 → [20, 10, 15, 30]; 30 > 10 swap → [20, 30, 15, 10]; 30 > 20 swap → [30, 20, 15, 10].', '40 → [30, 20, 15, 10, 40]; 40 > 20 swap; 40 > 30 swap → [40, 30, 15, 10, 20]. Total 5 swaps.'],
      answer: '[40, 30, 15, 10, 20]', verify: 'The bottom-up method on [10, 20, 15, 30, 40] gives [40, 30, 15, 10, 20] too here, but in general the two methods can give different valid heaps ✓.' },
    { t: 'example', n: '11.3', level: 3, title: 'A larger bottom-up build',
      engine: { fn: 'heapBuild', args: [[1, 3, 5, 4, 6, 13, 10, 9, 8, 15, 17]], expect: { heap: [17, 15, 13, 9, 6, 5, 10, 4, 8, 3, 1] } },
      problem: 'Build a max-heap from [1, 3, 5, 4, 6, 13, 10, 9, 8, 15, 17].',
      steps: ['Internal nodes are indexes 4 down to 0 (n = 11).', 'Index 4 (6): child 17 → swap. Index 3 (4): children 9, 8 → swap with 9. Index 2 (5): children 13, 10 → swap with 13.', 'Index 1 (3): children 9 and 17 → swap with 17; continue: children 15 and 6 → swap with 15.', 'Index 0 (1): sift down past 17, 15 and 6 → final [17, 15, 13, 9, 6, 5, 10, 4, 8, 3, 1].'],
      answer: '[17, 15, 13, 9, 6, 5, 10, 4, 8, 3, 1]', verify: 'Every parent is at least as large as its children, e.g. index 1 (15) ≥ 9 and 6 ✓.' },
    { t: 'p', text: '**Heap sort** (J. W. J. Williams, 1964) first builds a max-heap. Then it repeatedly swaps the root (the maximum) with the last element of the heap, shrinks the heap by one so that the maximum is now fixed at the end, and sifts the new root down. After n − 1 such steps the array is sorted in ascending order. Building costs O(n) and each of the n − 1 extractions costs O(log n), so heap sort is **Θ(n log n) in every case**, **in place** (O(1) extra space) and **not stable**.' },
    { t: 'example', n: '11.4', level: 3, title: 'Tracing heap sort',
      engine: { fn: 'heapSort', args: [[4, 10, 3, 5, 1]], expect: { built: [10, 5, 3, 4, 1], passes: [[5, 4, 3, 1, 10], [4, 1, 3, 5, 10], [3, 1, 4, 5, 10], [1, 3, 4, 5, 10]], sorted: [1, 3, 4, 5, 10] } },
      problem: 'Heap-sort [4, 10, 3, 5, 1]. Show the array after each extraction.',
      steps: ['Build: [10, 5, 3, 4, 1].', 'Swap 10 and 1, heap size 4, sift 1 down → [5, 4, 3, 1, 10].', 'Swap 5 and 1, size 3, sift → [4, 1, 3, 5, 10].', 'Swap 4 and 3, size 2, sift (3 > 1, stays) → [3, 1, 4, 5, 10].', 'Swap 3 and 1 → [1, 3, 4, 5, 10].'],
      answer: '[1, 3, 4, 5, 10]', verify: 'After extraction k the last k positions hold the k largest values ✓.' },
    { t: 'callout', kind: 'analogy', text: 'A max-heap is like a company’s chain of command where every manager earns more than the people directly under them. The top earner is always the director at the root. Heap sort repeatedly retires the director, promotes people to refill the chain, and lines the retirees up from the back.' },
    { t: 'callout', kind: 'warn', text: 'A heap is not a binary search tree: there is no order between left and right children, so a heap cannot be searched quickly. And building bottom-up is O(n), not O(n log n); only the insertion method is O(n log n).' },
    { t: 'callout', kind: 'tip', text: 'In a heap of n nodes stored from index 0, the leaves are indexes ⌊n/2⌋ to n − 1, and the height is ⌊log₂ n⌋. With 1-based indexing, children are 2i and 2i + 1 and the parent is ⌊i/2⌋.' },
    { t: 'hinglish', text: 'Heap: complete binary tree, max-heap mein parent ≥ bachche. Array mein: i ke bachche 2i + 1, 2i + 2. Bottom-up build O(n). Heap sort: root (maximum) ko end se swap, heap chhota, root ko neeche sift karo. Har case n log n, in place, stable nahi.' },
    { t: 'check', id: 's11c', q: { type: 'mcq', q: 'In a 0-based array heap, the children of index 3 are at:', options: ['6 and 7', '7 and 8', '4 and 5', '1 and 2'], answer: 1, explain: '2 × 3 + 1 = 7 and 2 × 3 + 2 = 8.' } }
  ] },
  { id: 's12', title: '12. The Ω(n log n) lower bound and counting sort', level: 3, blocks: [
    { t: 'p', text: 'Merge sort and heap sort take Θ(n log n) and quick sort takes Θ(n log n) on average. Can any cleverer algorithm do better? For a whole family of sorts the answer is no. A **comparison sort** is any sort that learns about the order of the elements **only by comparing two of them** (a[i] < a[j]?). Bubble, selection, insertion, Shell, merge, quick and heap sort are all comparison sorts. Every comparison sort needs **Ω(n log n) comparisons in the worst case**. This is a lower bound on the problem, not on one algorithm: no comparison sort, however clever, can beat it.' },
    { t: 'p', text: 'The proof uses a **decision tree**. Picture every comparison the algorithm might make as a node; its two branches are the answers yes and no. A path from the root to a leaf is one run of the algorithm on one input, and each leaf is the final order the algorithm reports. Because the algorithm must be correct on every input, each of the **n! possible orders** of n distinct elements must reach a different leaf, so the tree has at least n! leaves. A binary tree of height h has at most 2ʰ leaves, so 2ʰ ≥ n!, which gives **h ≥ log₂(n!)**. The height is the number of comparisons on the longest path, that is, the worst case.' },
    { t: 'svg', title: 'Decision tree for three elements', svg: decisionSvg, caption: 'Six orders of a, b, c need six leaves, so at least one path makes 3 comparisons.' },
    { t: 'formula', name: 'Lower bound for comparison sorting', html: 'Worst-case comparisons ≥ ⌈log₂(n!)⌉ &nbsp;&nbsp; and &nbsp;&nbsp; log₂(n!) = Θ(n log n)', vars: [['n!', 'number of possible orders of n distinct elements'], ['⌈x⌉', 'ceiling: round up to a whole number']] },
    { t: 'p', text: 'Why is log₂(n!) about n log n? Upper side: n! ≤ nⁿ, so log₂(n!) ≤ n log₂ n. Lower side: the larger half of the factors n, n − 1, …, n/2 are each at least n/2, so n! ≥ (n/2)^(n/2) and log₂(n!) ≥ (n/2) log₂(n/2), which is also of order n log n. Together, log₂(n!) = Θ(n log n). This is why merge sort and heap sort are called **asymptotically optimal** comparison sorts.' },
    { t: 'example', n: '12.1', level: 2, title: 'The bound for three elements',
      engine: { fn: 'sortBound', args: [3], expect: { perms: 6, minHeight: 3 } },
      problem: 'How many comparisons must any comparison sort make, in the worst case, to sort 3 distinct elements?',
      steps: ['Number of possible orders = 3! = 6.', 'The decision tree needs at least 6 leaves.', '2² = 4 is less than 6, but 2³ = 8 ≥ 6, so the height is at least 3.', 'Equivalently ⌈log₂ 6⌉ = ⌈2.585⌉ = 3.'],
      answer: 'At least 3 comparisons in the worst case', verify: 'Insertion sort on 3 elements makes at most 3 comparisons, so the bound is reached ✓.' },
    { t: 'example', n: '12.2', level: 3, title: 'The bound for ten elements',
      engine: { fn: 'sortBound', args: [10], expect: { perms: 3628800, minHeight: 22 } },
      problem: 'Find the minimum worst-case number of comparisons for sorting 10 distinct elements.',
      steps: ['10! = 3,628,800 orders.', 'log₂ 3,628,800 ≈ 21.79 (2²¹ = 2,097,152 is too small; 2²² = 4,194,304 is enough).', 'Round up: 22.'],
      answer: 'At least 22 comparisons', verify: 'Merge sort of 10 elements can need about 25 comparisons in its worst case, a little above the bound, as expected for a general algorithm ✓.' },
    { t: 'p', text: 'The bound applies only to comparison sorts. If we know more about the keys, for example that they are small whole numbers, we can sort **without comparing** and beat n log n. **Counting sort** sorts n integers in the range 0 to k in **Θ(n + k)** time. It counts how many times each value occurs, turns the counts into positions, and copies each element straight to its place.' },
    { t: 'steps', title: 'Counting sort of A[0 … n − 1] with keys 0 to k', items: ['Make a count array C[0 … k] filled with 0.', 'For each element x of A, increase C[x] by 1. Now C[x] = how many times x occurs.', 'Add up: for x = 1 to k, C[x] = C[x] + C[x − 1]. Now C[x] = how many keys are ≤ x.', 'Go through A from right to left: for element x, decrease C[x] by 1 and put x at B[C[x]].', 'B is the sorted output.'] },
    { t: 'svg', title: 'The three arrays of counting sort', svg: countSvg, caption: 'Count, then cumulative count, then place each element from the right.' },
    { t: 'example', n: '12.3', level: 2, title: 'Counting sort step by step',
      engine: { fn: 'countingSort', args: [[2, 5, 3, 0, 2, 3, 0, 3], 5], expect: { count: [2, 0, 2, 3, 0, 1], cumulative: [2, 2, 4, 7, 7, 8], output: [0, 0, 2, 2, 3, 3, 3, 5] } },
      problem: 'Sort A = [2, 5, 3, 0, 2, 3, 0, 3] (keys 0 to 5) with counting sort. Show the count array, the cumulative array and the output.',
      steps: ['Count: value 0 occurs 2 times, 1 occurs 0, 2 occurs 2, 3 occurs 3, 4 occurs 0, 5 occurs 1 → C = [2, 0, 2, 3, 0, 1].', 'Cumulative: 2, 2 + 0 = 2, 2 + 2 = 4, 4 + 3 = 7, 7 + 0 = 7, 7 + 1 = 8 → C = [2, 2, 4, 7, 7, 8].', 'Right to left: A[7] = 3 → C[3] becomes 6, B[6] = 3. A[6] = 0 → C[0] = 1, B[1] = 0. A[5] = 3 → B[5] = 3. A[4] = 2 → C[2] = 3, B[3] = 2.', 'Continue: A[3] = 0 → B[0] = 0; A[2] = 3 → B[4] = 3; A[1] = 5 → C[5] = 7, B[7] = 5; A[0] = 2 → B[2] = 2.'],
      answer: 'B = [0, 0, 2, 2, 3, 3, 3, 5]', verify: 'The last cumulative value equals n = 8, and the output has the same multiset of values as the input ✓.' },
    { t: 'p', text: 'Placing elements from **right to left** makes counting sort **stable**: of two equal keys, the one that came later in the input is placed first into the later slot, so equal keys keep their input order. Stability matters because radix sort (next topic) uses counting sort on one digit at a time and relies on it. Counting sort is **not in place**: it needs the count array of size k + 1 and an output array of size n, so its extra space is Θ(n + k). It is worth using only when **k = O(n)**; sorting 10 numbers that range up to a billion would need a count array of a billion entries.' },
    { t: 'table', title: 'Comparison sorts and non-comparison sorts', head: ['Point', 'Comparison sorts', 'Counting, radix, bucket'], rows: [['How order is learnt', 'only by comparing two keys', 'by using the key’s value as an index or digit'], ['Best possible worst case', 'Ω(n log n)', 'can be linear, Θ(n + k)'], ['Works on', 'any keys that can be compared', 'integers in a small range, digits, or uniformly spread reals'], ['Examples', 'bubble, insertion, merge, quick, heap', 'counting, radix, bucket']] },
    { t: 'callout', kind: 'analogy', text: 'Counting sort is a teacher returning answer sheets by roll number. Instead of comparing sheets, she counts how many students have each roll number, works out where each roll number’s pile starts on the table, and drops every sheet straight into its pile.' },
    { t: 'callout', kind: 'warn', text: 'The Ω(n log n) bound is for comparison sorts only. Saying “no sort can beat n log n” is wrong: counting sort and radix sort do, by not comparing. And log₂(n!) is not n²; it is Θ(n log n).' },
    { t: 'callout', kind: 'tip', text: 'For exam numbers, remember ⌈log₂(n!)⌉: n = 3 → 3, n = 4 → 5, n = 5 → 7, n = 10 → 22.' },
    { t: 'hinglish', text: 'Comparison sort sirf do elements compare karke order seekhta hai; decision tree mein n! leaves chahiye, isliye height ≥ log₂(n!) = Θ(n log n). Counting sort compare nahi karta: count karo, cumulative banao, right se place karo. Time Θ(n + k), stable, lekin extra space chahiye.' },
    { t: 'check', id: 's12c', q: { type: 'mcq', q: 'Counting sort runs in linear time because:', options: ['It uses the key value as an array index instead of comparing keys', 'It compares only adjacent keys', 'It uses a heap to find the minimum', 'It works only on already sorted input'], answer: 0, explain: 'The Ω(n log n) bound covers comparison sorts; counting sort never compares two keys.' } }
  ] },
  { id: 's13', title: '13. Radix sort, bucket sort and choosing a sort', level: 2, blocks: [
    { t: 'p', text: '**Radix sort** sorts numbers digit by digit. The usual version for exams is **LSD (least significant digit first)**: sort all numbers by their units digit, then by their tens digit, then by their hundreds digit, and so on, using a **stable** sort (usually counting sort) for each digit. After the pass on the most significant digit, the whole list is sorted. It works because each pass is stable: numbers with the same tens digit stay in the order the units pass gave them.' },
    { t: 'example', n: '13.1', level: 2, title: 'LSD radix sort, three passes',
      engine: { fn: 'radixSort', args: [[170, 45, 75, 90, 802, 24, 2, 66]], expect: { passes: [[170, 90, 802, 2, 24, 45, 75, 66], [802, 2, 24, 45, 66, 170, 75, 90], [2, 24, 45, 66, 75, 90, 170, 802]], digits: 3 } },
      problem: 'Sort [170, 45, 75, 90, 802, 24, 2, 66] with LSD radix sort (base 10). Show the list after each pass.',
      steps: ['The largest number, 802, has 3 digits, so 3 passes.', 'Units digit (0, 5, 5, 0, 2, 4, 2, 6), stable: 170, 90 (0); 802, 2 (2); 24 (4); 45, 75 (5); 66 (6) → [170, 90, 802, 2, 24, 45, 75, 66].', 'Tens digit (7, 9, 0, 0, 2, 4, 7, 6): 802, 2 (0); 24 (2); 45 (4); 66 (6); 170, 75 (7); 90 (9) → [802, 2, 24, 45, 66, 170, 75, 90].', 'Hundreds digit (8, 0, 0, 0, 0, 1, 0, 0): 2, 24, 45, 66, 75, 90 (0); 170 (1); 802 (8) → [2, 24, 45, 66, 75, 90, 170, 802].'],
      answer: '[2, 24, 45, 66, 75, 90, 170, 802]', verify: 'In pass 2, 170 stays before 75 (both have tens digit 7) because 170 came first after pass 1; stability is what makes the last pass correct ✓.' },
    { t: 'formula', name: 'Time of LSD radix sort', html: 'T = Θ(d × (n + b))', vars: [['d', 'number of digits in the largest key'], ['n', 'number of keys'], ['b', 'base (10 for decimal digits, 2 for bits)']] },
    { t: 'p', text: 'With d and b fixed (for example, 32-bit integers sorted one byte at a time), radix sort runs in **linear time Θ(n)**. Like counting sort, it is **stable** and **not in place**. It sorts integers, fixed-length strings and dates; it does not apply directly to arbitrary real numbers.' },
    { t: 'p', text: '**Bucket sort** suits real numbers spread **uniformly** over a range, usually [0, 1). Make n empty buckets, put each value x into bucket ⌊n × x⌋, sort each bucket with insertion sort, and join the buckets in order. If the input really is uniform, each bucket gets about one element and the **average time is Θ(n)**. If all values fall into one bucket, it becomes insertion sort, so the **worst case is Θ(n²)**.' },
    { t: 'example', n: '13.2', level: 2, title: 'Bucket sort with ten buckets',
      engine: { fn: 'bucketSort', args: [[0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12, 0.23, 0.68], 10], expect: { buckets: [[], [0.12, 0.17], [0.21, 0.23, 0.26], [0.39], [], [], [0.68], [0.72, 0.78], [], [0.94]], sorted: [0.12, 0.17, 0.21, 0.23, 0.26, 0.39, 0.68, 0.72, 0.78, 0.94] } },
      problem: 'Sort 0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12, 0.23, 0.68 with 10 buckets.',
      steps: ['Bucket index = ⌊10 × x⌋: 0.78 → 7, 0.17 → 1, 0.39 → 3, 0.26 → 2, 0.72 → 7, 0.94 → 9, 0.21 → 2, 0.12 → 1, 0.23 → 2, 0.68 → 6.', 'Sort inside each bucket: B1 = [0.12, 0.17], B2 = [0.21, 0.23, 0.26], B3 = [0.39], B6 = [0.68], B7 = [0.72, 0.78], B9 = [0.94]; the rest are empty.', 'Join buckets 0 to 9 in order.'],
      answer: '[0.12, 0.17, 0.21, 0.23, 0.26, 0.39, 0.68, 0.72, 0.78, 0.94]', verify: 'Ten values, ten in the output, and every bucket’s values are below the next bucket’s ✓.' },
    { t: 'table', title: 'All the sorts of this chapter', head: ['Sort', 'Best', 'Average', 'Worst', 'Extra space', 'Stable', 'In place'], rows: [
      ['Bubble (with swap flag)', 'Θ(n)', 'Θ(n²)', 'Θ(n²)', 'O(1)', 'Yes', 'Yes'],
      ['Selection', 'Θ(n²)', 'Θ(n²)', 'Θ(n²)', 'O(1)', 'No', 'Yes'],
      ['Insertion', 'Θ(n)', 'Θ(n²)', 'Θ(n²)', 'O(1)', 'Yes', 'Yes'],
      ['Shell (n/2 gaps)', 'Θ(n log n)', 'depends on gaps', 'Θ(n²)', 'O(1)', 'No', 'Yes'],
      ['Merge', 'Θ(n log n)', 'Θ(n log n)', 'Θ(n log n)', 'Θ(n)', 'Yes', 'No'],
      ['Quick', 'Θ(n log n)', 'Θ(n log n)', 'Θ(n²)', 'O(log n) stack on average', 'No', 'Yes'],
      ['Heap', 'Θ(n log n)', 'Θ(n log n)', 'Θ(n log n)', 'O(1)', 'No', 'Yes'],
      ['Counting (keys 0 … k)', 'Θ(n + k)', 'Θ(n + k)', 'Θ(n + k)', 'Θ(n + k)', 'Yes', 'No'],
      ['Radix (d digits, base b)', 'Θ(d(n + b))', 'Θ(d(n + b))', 'Θ(d(n + b))', 'Θ(n + b)', 'Yes', 'No'],
      ['Bucket (n buckets)', 'Θ(n)', 'Θ(n) if uniform', 'Θ(n²)', 'Θ(n)', 'Yes (with insertion sort)', 'No']] },
    { t: 'p', text: 'How to choose. For a **small** array (a few dozen items) or one that is **almost sorted**, insertion sort is the best: little code, Θ(n) on sorted input. When **memory is tight** and the worst case must stay n log n, use heap sort. When you need a **stable** n log n sort, or are sorting a **linked list** or a file too big for memory (**external sorting**), use merge sort. For general in-memory arrays, **quick sort** with a random or median-of-three pivot is usually fastest in practice. For integers in a small range use counting sort, for fixed-width integers or strings radix sort, and for uniformly spread reals bucket sort. Many library sorts are hybrids, for example quick sort that switches to insertion sort for small parts and to heap sort if the recursion gets too deep.' },
    { t: 'steps', title: 'Quick way to answer “which sort?” questions', items: ['Is the input small or nearly sorted? → insertion sort.', 'Must the worst case be n log n with O(1) extra memory? → heap sort.', 'Must it be stable, or is it a linked list or external file? → merge sort.', 'Are the keys small integers, digits, or uniform reals? → counting, radix or bucket sort.', 'Otherwise, the usual fastest in practice → quick sort.'] },
    { t: 'callout', kind: 'analogy', text: 'Radix sort is how a post office sorts letters by PIN code: first into heaps by the last digit, then each heap is restacked by the next digit, keeping the order from the previous round, until the first digit is done.' },
    { t: 'callout', kind: 'warn', text: 'LSD radix sort must go from the least significant digit to the most significant one, and each pass must be stable. Using an unstable sort for a pass, or starting from the left digit, gives a wrong result.' },
    { t: 'callout', kind: 'tip', text: 'Exam favourites: the stable sorts are bubble, insertion, merge, counting and radix; the n log n worst-case sorts are merge and heap; quick sort’s worst case is n² on sorted input with the first or last element as pivot.' },
    { t: 'hinglish', text: 'Radix sort: units digit se shuru, har digit par stable counting sort, d passes, time Θ(d(n + b)). Bucket sort: uniform reals ko buckets mein daalo, har bucket insertion sort se, average Θ(n), worst n². Chhota ya almost sorted → insertion; memory kam aur guarantee chahiye → heap; stable ya linked list → merge; general → quick.' },
    { t: 'lab', lab: 'sort', name: 'Sorting and searching lab', text: 'Type your own numbers and watch the array after every pass of bubble, selection, insertion, Shell, merge, quick, heap, counting, radix or bucket sort, or trace linear, binary, interpolation and jump search with a key of your choice. The lab also counts inversions. Use it to check the traces you do by hand.' },
    { t: 'check', id: 's13c', q: { type: 'mcq', q: 'Which sort should you choose to sort a linked list stably in Θ(n log n) time?', options: ['Merge sort', 'Heap sort', 'Quick sort', 'Selection sort'], answer: 0, explain: 'Merge sort needs only sequential access, is stable and is Θ(n log n) in every case.' } }
  ] }
  ],
  exam: {
    prelims: ['Linear search: best, worst and average comparisons; sentinel search', 'Binary search: the trace with low, mid and high; maximum ⌊log₂ n⌋ + 1 comparisons; average comparisons; first and last occurrence', 'Interpolation search (O(log log n) on uniform data) and jump search (step √n)', 'Stable, in-place, adaptive and online sorts; inversions', 'Array after the k-th pass of bubble, selection and insertion sort; comparison and swap counts', 'Shell sort with a given gap sequence', 'Merge sort: merging, recurrence 2T(n/2) + n, Θ(n) extra space', 'Quick sort: Lomuto and first-element partition; best, average and worst case; worst case on sorted input', 'Heap: array indexes, bottom-up build in O(n), heap sort', 'Ω(n log n) lower bound for comparison sorts; counting, radix and bucket sort', 'Comparison table of time, space, stability and in-place property'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this topic is available in this project’s verified sources, so none is shown as a PYQ. Searching (linear and binary) and sorting (bubble, selection, insertion, merge, quick and heap sort) are listed under data structures and algorithms in the STET and TRE Computer Science syllabi (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['Linear search works on any list: 1 comparison at best, n at worst or when the key is absent, (n + 1)/2 on average; Θ(n).', 'Binary search needs a sorted array: compare with the middle, keep one half; at most ⌊log₂ n⌋ + 1 comparisons, Θ(log n).', 'Interpolation search guesses the position from the value: O(log log n) on uniform data, O(n) at worst. Jump search jumps √n at a time: O(√n).', 'A sort is stable if equal keys keep their input order, in place if it needs O(1) extra memory, adaptive if it is faster on nearly sorted input.', 'An inversion is a pair out of order; insertion sort does exactly one shift per inversion; the maximum is n(n − 1)/2.', 'Bubble sort swaps neighbours; each pass fixes the largest remaining element at the end; with a swap flag it stops early (Θ(n) best).', 'Selection sort picks the minimum each pass: always n(n − 1)/2 comparisons, at most n − 1 swaps, not stable.', 'Insertion sort inserts each element into the sorted prefix: Θ(n) best, Θ(n²) worst, stable, adaptive, online.', 'Shell sort runs insertion sort on elements a gap apart, shrinking the gap to 1.', 'Merge sort: split, sort halves, merge; T(n) = 2T(n/2) + n = Θ(n log n) always; stable; Θ(n) extra space.', 'Quick sort: partition around a pivot, recurse; Θ(n log n) best and average, Θ(n²) worst (sorted input with first or last pivot); in place; not stable.', 'Heap sort: build a max-heap bottom-up in O(n), then swap the root to the end n − 1 times; Θ(n log n) always, in place, not stable.', 'Every comparison sort needs Ω(n log n) comparisons in the worst case, because the decision tree has n! leaves.', 'Counting sort Θ(n + k), radix sort Θ(d(n + b)) and bucket sort Θ(n) on average beat n log n by not comparing keys.'],
    dates: [['1945', 'Merge sort described by John von Neumann'], ['1946', 'Binary search first mentioned by John Mauchly'], ['1959', 'Shell sort published by Donald Shell'], ['1961', 'Quick sort published by Tony Hoare'], ['1964', 'Heap sort published by J. W. J. Williams']],
    terms: [['Comparison', 'checking the order of two keys'], ['Sentinel', 'the key placed at the end so the loop needs no bound check'], ['Inversion', 'a pair i < j with A[i] > A[j]'], ['Stable sort', 'equal keys keep their input order'], ['In-place sort', 'needs only O(1) extra memory'], ['Adaptive sort', 'faster on nearly sorted input'], ['Pass', 'one sweep through the unsorted part'], ['Pivot', 'the element quick sort partitions around'], ['Partition', 'rearranging so smaller keys come before the pivot and larger after'], ['Heap', 'complete binary tree where each parent ≥ its children (max-heap)'], ['Sift down', 'move a key down a heap until both children are smaller'], ['Decision tree', 'tree of all comparisons a comparison sort can make'], ['Radix', 'the base of the digits (10 for decimal)'], ['Bucket', 'a sub-range of values collected together']],
    memory: ['Linear: 1, n, (n + 1)/2. Binary: ⌊log₂ n⌋ + 1.', 'Binary search needs sorted; interpolation needs uniform too.', 'Stable: bubble, insertion, merge, counting, radix. Unstable: selection, Shell, quick, heap.', 'Always n log n: merge and heap. Quick: n² on sorted with an end pivot.', 'Selection: fewest swaps (n − 1). Insertion: shifts = inversions.', 'Heap: children 2i + 1, 2i + 2; parent ⌊(i − 1)/2⌋; build O(n).', 'Lower bound ⌈log₂ n!⌉: 3 → 3, 4 → 5, 5 → 7, 10 → 22.', 'Radix: right digit first, stable pass every time.']
  },
  formulaSheet: [['Linear search', 'best 1, worst n, average (n + 1)/2'], ['Binary search maximum', '⌊log₂ n⌋ + 1 comparisons'], ['Binary search middle', 'mid = ⌊(low + high)/2⌋'], ['Interpolation position', 'pos = low + (key − A[low]) × (high − low) ÷ (A[high] − A[low])'], ['Jump search', 'step √n, about 2√n comparisons'], ['Maximum inversions', 'n(n − 1)/2'], ['Bubble, selection, insertion worst', 'n(n − 1)/2 comparisons'], ['Merge two lists of m and n', 'min(m, n) to m + n − 1 comparisons'], ['Merge sort', 'T(n) = 2T(n/2) + n = Θ(n log n)'], ['Quick sort worst', 'T(n) = T(n − 1) + n = Θ(n²)'], ['Heap indexes (from 0)', 'children 2i + 1, 2i + 2; parent ⌊(i − 1)/2⌋'], ['Comparison-sort bound', '⌈log₂(n!)⌉ = Θ(n log n)'], ['Counting sort', 'Θ(n + k)'], ['Radix sort', 'Θ(d(n + b))']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'Linear search for 25 in [12, 7, 25, 3, 18] makes how many comparisons?', options: ['2', '3', '5', '1'], answer: 1, explain: '12, 7, then 25 matches at index 2: three comparisons.', label: 'AI-generated practice', engine: { fn: 'linSearch', args: [[12, 7, 25, 3, 18], 25], expect: { index: 2, comparisons: 3 } } },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'Binary search can be used only when the array is:', options: ['sorted', 'stored in a linked list', 'small', 'free of duplicates'], answer: 0, explain: 'Discarding half the array is safe only when the array is in order.', label: 'AI-generated practice' },
    { id: 'q3', type: 'mcq', difficulty: 'M', q: 'The maximum number of comparisons binary search makes on 1000 sorted elements is:', options: ['9', '10', '11', '500'], answer: 1, explain: '⌊log₂ 1000⌋ + 1 = 9 + 1 = 10.', label: 'AI-generated practice', engine: { fn: 'binStats', args: [1000], expect: { max: 10 } } },
    { id: 'q4', type: 'mcq', difficulty: 'M', q: 'A = [3, 8, 12, 17, 23, 31, 42, 56, 64, 77]. Binary search for 77 makes how many comparisons?', options: ['3', '4', '5', '10'], answer: 1, explain: 'mid 4 (23), mid 7 (56), mid 8 (64), mid 9 (77): four.', label: 'AI-generated practice', engine: { fn: 'binSearch', args: [[3, 8, 12, 17, 23, 31, 42, 56, 64, 77], 77], expect: { index: 9, comparisons: 4 } } },
    { id: 'q5', type: 'mcq', difficulty: 'H', q: 'The average number of comparisons for a successful binary search in a sorted array of 10 elements (each equally likely) is:', options: ['2.5', '2.9', '3.4', '4'], answer: 1, explain: '1 element needs 1, 2 need 2, 4 need 3, 3 need 4: total 29, divided by 10 = 2.9.', label: 'AI-generated practice', engine: { fn: 'binStats', args: [10], expect: { avgSuccess: 2.9, totalSuccess: 29 } } },
    { id: 'q6', type: 'mcq', difficulty: 'E', q: 'The worst-case time of binary search on n elements is:', options: ['Θ(1)', 'Θ(log n)', 'Θ(n)', 'Θ(n log n)'], answer: 1, explain: 'The range halves at each step.', label: 'AI-generated practice' },
    { id: 'q7', type: 'mcq', difficulty: 'M', q: 'Interpolation search on uniformly distributed sorted data takes on average:', options: ['O(log log n)', 'O(log n)', 'O(√n)', 'O(n)'], answer: 0, explain: 'Its guesses land very close to the key when values are evenly spread.', label: 'AI-generated practice' },
    { id: 'q8', type: 'mcq', difficulty: 'M', q: 'The best jump size for jump search on n sorted elements is:', options: ['n/2', '√n', 'log n', '2'], answer: 1, explain: 'n/m jumps plus m − 1 linear steps is smallest when m = √n.', label: 'AI-generated practice' },
    { id: 'q9', type: 'mcq', difficulty: 'E', q: 'Which of these sorts is stable?', options: ['Selection sort', 'Heap sort', 'Insertion sort', 'Quick sort'], answer: 2, explain: 'Insertion sort never moves an element past an equal one.', label: 'AI-generated practice' },
    { id: 'q10', type: 'mcq', difficulty: 'M', q: 'How many inversions does [8, 4, 2, 1] have?', options: ['3', '4', '6', '8'], answer: 2, explain: 'It is in reverse order, so every one of the 4 × 3 ÷ 2 = 6 pairs is inverted.', label: 'AI-generated practice', engine: { fn: 'inversions', args: [[8, 4, 2, 1]], expect: { count: 6 } } },
    { id: 'q11', type: 'mcq', difficulty: 'E', q: 'After the first pass of bubble sort (ascending), [5, 1, 4, 2, 8] becomes:', options: ['[1, 4, 2, 5, 8]', '[1, 2, 4, 5, 8]', '[1, 5, 4, 2, 8]', '[5, 1, 2, 4, 8]'], answer: 0, explain: '5 is swapped right past 1, 4 and 2, then 5 and 8 are in order.', label: 'AI-generated practice', engine: { fn: 'sortTrace', args: [[5, 1, 4, 2, 8], 'bubble'], expect: { passes: [[1, 4, 2, 5, 8], [1, 2, 4, 5, 8], [1, 2, 4, 5, 8]], comparisons: 9, swaps: 4 } } },
    { id: 'q12', type: 'mcq', difficulty: 'M', q: 'Bubble sort on [64, 34, 25, 12, 22, 11, 90]. The array after the second pass is:', options: ['[34, 25, 12, 22, 11, 64, 90]', '[25, 12, 22, 11, 34, 64, 90]', '[12, 22, 11, 25, 34, 64, 90]', '[11, 12, 22, 25, 34, 64, 90]'], answer: 1, explain: 'Pass 1 fixes 90 (it was already last) and moves 64 to its place; pass 2 moves 34 next to it.', label: 'AI-generated practice', engine: { fn: 'sortTrace', args: [[64, 34, 25, 12, 22, 11, 90], 'bubble'], expect: { comparisons: 21, swaps: 14, sorted: [11, 12, 22, 25, 34, 64, 90] } } },
    { id: 'q13', type: 'mcq', difficulty: 'M', q: 'Bubble sort with a “no swap, stop” flag is given an already sorted array of 5 elements. Comparisons made:', options: ['4', '5', '10', '0'], answer: 0, explain: 'One pass of n − 1 = 4 comparisons finds no swap and stops.', label: 'AI-generated practice', engine: { fn: 'sortTrace', args: [[1, 2, 3, 4, 5], 'bubble'], expect: { comparisons: 4, swaps: 0 } } },
    { id: 'q14', type: 'mcq', difficulty: 'E', q: 'Selection sort on [29, 10, 14, 37, 13] makes how many actual swaps?', options: ['2', '3', '4', '5'], answer: 1, explain: 'Pass 3 finds 14 already in place, so only 3 of the 4 passes swap.', label: 'AI-generated practice', engine: { fn: 'sortTrace', args: [[29, 10, 14, 37, 13], 'selection'], expect: { comparisons: 10, swaps: 3 } } },
    { id: 'q15', type: 'mcq', difficulty: 'M', q: 'Which sort makes the same number of comparisons whether the input is sorted or not?', options: ['Bubble sort with a swap flag', 'Insertion sort', 'Selection sort', 'None of these'], answer: 2, explain: 'Selection sort always scans the whole unsorted part: n(n − 1)/2 comparisons.', label: 'AI-generated practice' },
    { id: 'q16', type: 'mcq', difficulty: 'M', q: 'Insertion sort on [12, 11, 13, 5, 6] makes how many shifts?', options: ['5', '6', '7', '9'], answer: 2, explain: 'Shifts equal inversions: (12,11), (12,5), (12,6), (11,5), (11,6), (13,5), (13,6) = 7.', label: 'AI-generated practice', engine: { fn: 'sortTrace', args: [[12, 11, 13, 5, 6], 'insertion'], expect: { comparisons: 9, swaps: 7 } } },
    { id: 'q17', type: 'mcq', difficulty: 'E', q: 'The best-case time of insertion sort is:', options: ['Θ(1)', 'Θ(n)', 'Θ(n log n)', 'Θ(n²)'], answer: 1, explain: 'On sorted input each element needs one comparison.', label: 'AI-generated practice' },
    { id: 'q18', type: 'mcq', difficulty: 'H', q: 'Shell sort on [35, 33, 42, 10, 14, 19, 27, 44] with gaps 4, 2, 1. The array after the gap-4 pass is:', options: ['[14, 19, 27, 10, 35, 33, 42, 44]', '[14, 10, 27, 19, 35, 33, 42, 44]', '[10, 14, 19, 27, 33, 35, 42, 44]', '[35, 19, 27, 10, 14, 33, 42, 44]'], answer: 0, explain: 'Pairs 4 apart: (35, 14) swap, (33, 19) swap, (42, 27) swap, (10, 44) stay.', label: 'AI-generated practice', engine: { fn: 'shellSort', args: [[35, 33, 42, 10, 14, 19, 27, 44]], expect: { gaps: [4, 2, 1], passes: [{ gap: 4, array: [14, 19, 27, 10, 35, 33, 42, 44] }, { gap: 2, array: [14, 10, 27, 19, 35, 33, 42, 44] }, { gap: 1, array: [10, 14, 19, 27, 33, 35, 42, 44] }] } } },
    { id: 'q19', type: 'mcq', difficulty: 'E', q: 'The recurrence of merge sort is:', options: ['T(n) = T(n − 1) + n', 'T(n) = 2T(n/2) + n', 'T(n) = T(n/2) + 1', 'T(n) = 2T(n − 1) + 1'], answer: 1, explain: 'Two halves sorted recursively plus a linear merge; it solves to Θ(n log n).', label: 'AI-generated practice' },
    { id: 'q20', type: 'mcq', difficulty: 'M', q: 'Merging [1, 3, 5] and [2, 4, 6] takes how many comparisons?', options: ['3', '4', '5', '6'], answer: 2, explain: 'The lists interleave, so the worst case m + n − 1 = 5 is reached.', label: 'AI-generated practice', engine: { fn: 'mergeTwo', args: [[1, 3, 5], [2, 4, 6]], expect: { result: [1, 2, 3, 4, 5, 6], comparisons: 5 } } },
    { id: 'q21', type: 'mcq', difficulty: 'M', q: 'Merging [1, 2, 3] and [4, 5, 6] takes how many comparisons?', options: ['3', '5', '6', '9'], answer: 0, explain: 'Each of 1, 2, 3 is compared with 4; then the rest is copied. The minimum is min(m, n) = 3.', label: 'AI-generated practice', engine: { fn: 'mergeTwo', args: [[1, 2, 3], [4, 5, 6]], expect: { comparisons: 3 } } },
    { id: 'q22', type: 'mcq', difficulty: 'H', q: 'Merge sort (left half gets the extra element) on [38, 27, 43, 3, 9, 82, 10] makes how many comparisons in total?', options: ['12', '13', '14', '21'], answer: 2, explain: 'Merges: [27, 38] 1, [3, 43] 1, [9, 82] 1, [9, 10, 82] 2, [3, 27, 38, 43] 3, and the final merge 6. Total 14.', label: 'AI-generated practice', engine: { fn: 'mergeTrace', args: [[38, 27, 43, 3, 9, 82, 10]], expect: { sorted: [3, 9, 10, 27, 38, 43, 82], comparisons: 14 } } },
    { id: 'q23', type: 'mcq', difficulty: 'E', q: 'The extra memory needed by merge sort on an array of n elements is:', options: ['O(1)', 'O(log n)', 'Θ(n)', 'Θ(n²)'], answer: 2, explain: 'Merging needs a temporary array as large as the part being merged.', label: 'AI-generated practice' },
    { id: 'q24', type: 'mcq', difficulty: 'M', q: 'Lomuto partition of [7, 2, 1, 6, 8, 5, 3, 4] (last element as pivot). The pivot ends at index:', options: ['2', '3', '4', '7'], answer: 1, explain: 'Three elements (2, 1, 3) are smaller than 4, so 4 goes to index 3.', label: 'AI-generated practice', engine: { fn: 'partition', args: [[7, 2, 1, 6, 8, 5, 3, 4], 'lomuto'], expect: { array: [2, 1, 3, 4, 8, 5, 7, 6], pivotIndex: 3 } } },
    { id: 'q25', type: 'mcq', difficulty: 'H', q: 'Partition [35, 50, 15, 25, 80, 20, 90, 45] with the first element as pivot (two pointers from both ends). The result is:', options: ['[25, 20, 15, 35, 80, 50, 90, 45]', '[15, 20, 25, 35, 45, 50, 80, 90]', '[20, 15, 25, 35, 50, 80, 90, 45]', '[25, 15, 20, 35, 80, 50, 45, 90]'], answer: 0, explain: '50 swaps with 20, 80 swaps with 25 … then the pivot 35 swaps with 25, landing at index 3.', label: 'AI-generated practice', engine: { fn: 'partition', args: [[35, 50, 15, 25, 80, 20, 90, 45], 'first'], expect: { array: [25, 20, 15, 35, 80, 50, 90, 45], pivotIndex: 3 } } },
    { id: 'q26', type: 'mcq', difficulty: 'E', q: 'Quick sort with the last element as pivot takes Θ(n²) time when the input is:', options: ['random', 'already sorted', 'all distinct', 'of even length'], answer: 1, explain: 'Every partition is 0 and n − 1, so the sizes shrink by only one each time.', label: 'AI-generated practice' },
    { id: 'q27', type: 'mcq', difficulty: 'M', q: 'Quick sort (Lomuto, last-element pivot) on [1, 2, 3, 4, 5] makes how many comparisons?', options: ['4', '8', '10', '25'], answer: 2, explain: '4 + 3 + 2 + 1 = 10 = n(n − 1)/2.', label: 'AI-generated practice', engine: { fn: 'quickTrace', args: [[1, 2, 3, 4, 5], 'lomuto'], expect: { comparisons: 10, partitions: 4 } } },
    { id: 'q28', type: 'mcq', difficulty: 'M', q: 'In the same run on [1, 2, 3, 4, 5], how deep does the recursion of partitions go?', options: ['2', '3', '4', '5'], answer: 2, explain: 'Each call removes only the pivot: sizes 5, 4, 3, 2 give four nested partitions.', label: 'AI-generated practice', engine: { fn: 'quickTrace', args: [[1, 2, 3, 4, 5], 'lomuto'], expect: { depth: 4 } } },
    { id: 'q29', type: 'mcq', difficulty: 'E', q: 'Building a max-heap bottom-up from [4, 10, 3, 5, 1] gives:', options: ['[10, 5, 3, 4, 1]', '[10, 4, 3, 5, 1]', '[1, 3, 4, 5, 10]', '[10, 5, 4, 3, 1]'], answer: 0, explain: 'Sift index 1 (10 stays above 5 and 1), then index 0: 4 swaps with 10, then with 5.', label: 'AI-generated practice', engine: { fn: 'heapBuild', args: [[4, 10, 3, 5, 1]], expect: { heap: [10, 5, 3, 4, 1] } } },
    { id: 'q30', type: 'mcq', difficulty: 'M', q: 'Building a min-heap bottom-up from [9, 4, 7, 1, 8, 2] gives:', options: ['[1, 4, 2, 9, 8, 7]', '[1, 2, 4, 7, 8, 9]', '[1, 4, 7, 9, 8, 2]', '[2, 1, 4, 9, 8, 7]'], answer: 0, explain: 'Index 2: 7 swaps with 2. Index 1: 4 swaps with 1. Index 0: 9 swaps with 1, then with 4.', label: 'AI-generated practice', engine: { fn: 'heapBuild', args: [[9, 4, 7, 1, 8, 2], 'min'], expect: { heap: [1, 4, 2, 9, 8, 7] } } },
    { id: 'q31', type: 'mcq', difficulty: 'H', q: 'Heap sort on [12, 11, 13, 5, 6, 7]. The max-heap built first is:', options: ['[13, 11, 12, 5, 6, 7]', '[13, 12, 11, 7, 6, 5]', '[12, 11, 13, 5, 6, 7]', '[13, 11, 7, 5, 6, 12]'], answer: 0, explain: 'Only index 0 needs work: 12 swaps with its larger child 13; 12 then has child 7 and stays.', label: 'AI-generated practice', engine: { fn: 'heapSort', args: [[12, 11, 13, 5, 6, 7]], expect: { built: [13, 11, 12, 5, 6, 7], sorted: [5, 6, 7, 11, 12, 13] } } },
    { id: 'q32', type: 'mcq', difficulty: 'E', q: 'Building a heap bottom-up from n elements takes:', options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'], answer: 1, explain: 'Most nodes are near the leaves and sift down only a little; the sum is less than 2n.', label: 'AI-generated practice' },
    { id: 'q33', type: 'mcq', difficulty: 'M', q: 'Which statement about heap sort is true?', options: ['It is Θ(n log n) in every case and in place, but not stable', 'It is stable and needs Θ(n) extra space', 'Its worst case is Θ(n²)', 'It is fastest on already sorted input'], answer: 0, explain: 'Build O(n) plus n − 1 sift-downs of O(log n), all inside the array; long-distance swaps break stability.', label: 'AI-generated practice' },
    { id: 'q34', type: 'mcq', difficulty: 'M', q: 'At least how many comparisons must any comparison sort make, in the worst case, to sort 4 distinct elements?', options: ['4', '5', '6', '24'], answer: 1, explain: '4! = 24 orders; 2⁴ = 16 is too few leaves, 2⁵ = 32 is enough, so ⌈log₂ 24⌉ = 5.', label: 'AI-generated practice', engine: { fn: 'sortBound', args: [4], expect: { perms: 24, minHeight: 5 } } },
    { id: 'q35', type: 'mcq', difficulty: 'E', q: 'Counting sort of n integers with values 0 to k takes:', options: ['Θ(n log n)', 'Θ(n + k)', 'Θ(nk)', 'Θ(k log n)'], answer: 1, explain: 'One pass to count (n), one to add up (k), one to place (n).', label: 'AI-generated practice' },
    { id: 'q36', type: 'mcq', difficulty: 'M', q: 'Counting sort of [2, 5, 3, 0, 2, 3, 0, 3] (keys 0 to 5). The cumulative count array is:', options: ['[2, 0, 2, 3, 0, 1]', '[2, 2, 4, 7, 7, 8]', '[0, 2, 2, 4, 7, 7]', '[2, 2, 4, 6, 7, 8]'], answer: 1, explain: 'Counts 2, 0, 2, 3, 0, 1 added up: 2, 2, 4, 7, 7, 8.', label: 'AI-generated practice', engine: { fn: 'countingSort', args: [[2, 5, 3, 0, 2, 3, 0, 3], 5], expect: { cumulative: [2, 2, 4, 7, 7, 8], output: [0, 0, 2, 2, 3, 3, 3, 5] } } },
    { id: 'q37', type: 'mcq', difficulty: 'H', q: 'LSD radix sort on [329, 457, 657, 839, 436, 720, 355]. The list after the second pass (tens digit) is:', options: ['[720, 329, 436, 839, 355, 457, 657]', '[720, 355, 436, 457, 657, 329, 839]', '[329, 355, 436, 457, 657, 720, 839]', '[329, 720, 436, 839, 355, 457, 657]'], answer: 0, explain: 'Pass 1 (units): 720, 355, 436, 457, 657, 329, 839. Pass 2 (tens, stable): 720, 329 (2); 436, 839 (3); 355, 457, 657 (5).', label: 'AI-generated practice', engine: { fn: 'radixSort', args: [[329, 457, 657, 839, 436, 720, 355]], expect: { passes: [[720, 355, 436, 457, 657, 329, 839], [720, 329, 436, 839, 355, 457, 657], [329, 355, 436, 457, 657, 720, 839]], digits: 3 } } },
    { id: 'q38', type: 'mcq', difficulty: 'M', q: 'The worst-case time of bucket sort (insertion sort inside each bucket) is:', options: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(2ⁿ)'], answer: 2, explain: 'If every value lands in one bucket, the whole job is one insertion sort.', label: 'AI-generated practice' },
    { id: 'q39', type: 'mcq', difficulty: 'H', q: 'Which sort is in place and still guarantees Θ(n log n) time in the worst case?', options: ['Merge sort', 'Quick sort', 'Heap sort', 'Insertion sort'], answer: 2, explain: 'Merge sort needs Θ(n) extra space, quick sort can fall to n², insertion sort is n².', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Linear search: best, worst and average comparisons?', a: '1, n, and (n + 1)/2 when found; n when absent.' },
    { q: 'Maximum comparisons in binary search on n elements?', a: '⌊log₂ n⌋ + 1 (10 for n = 1000, 20 for one million).' },
    { q: 'Binary search mid formula?', a: 'mid = ⌊(low + high)/2⌋; overflow-safe form low + (high − low)/2.' },
    { q: 'Interpolation search average and worst?', a: 'O(log log n) on uniform data; O(n) at worst.' },
    { q: 'Best step for jump search?', a: '√n, giving O(√n) time.' },
    { q: 'What is an inversion?', a: 'A pair i < j with A[i] > A[j]; at most n(n − 1)/2.' },
    { q: 'Stable sorts?', a: 'Bubble, insertion, merge, counting, radix (and bucket with insertion sort).' },
    { q: 'Unstable sorts?', a: 'Selection, Shell, quick, heap.' },
    { q: 'What does one pass of bubble sort guarantee?', a: 'The largest remaining element reaches its final place at the end.' },
    { q: 'Swaps made by selection sort?', a: 'At most n − 1; comparisons always n(n − 1)/2.' },
    { q: 'Shifts made by insertion sort?', a: 'Exactly the number of inversions; best case Θ(n).' },
    { q: 'Shell sort idea?', a: 'Insertion sort on elements a gap apart, with the gap shrinking to 1.' },
    { q: 'Merge sort time and space?', a: 'Θ(n log n) in every case; Θ(n) extra space; stable.' },
    { q: 'Quick sort cases?', a: 'Best and average Θ(n log n); worst Θ(n²) on sorted input with an end pivot.' },
    { q: 'Heap indexes from 0?', a: 'Children 2i + 1 and 2i + 2; parent ⌊(i − 1)/2⌋.' },
    { q: 'Heap sort properties?', a: 'Build O(n), total Θ(n log n) always, in place, not stable.' },
    { q: 'Lower bound for comparison sorting?', a: '⌈log₂(n!)⌉ = Ω(n log n) comparisons in the worst case.' },
    { q: 'Counting, radix and bucket sort times?', a: 'Θ(n + k); Θ(d(n + b)); Θ(n) on average for uniform data.' }
  ]
});
})();
