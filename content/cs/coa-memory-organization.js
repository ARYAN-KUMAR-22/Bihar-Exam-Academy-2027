/* FULL CHAPTER — Memory organization: the memory hierarchy and its characteristics; RAM (SRAM, DRAM, refresh) and
   ROM (PROM, EPROM, EEPROM, flash); memory chips and their address and data lines; building a larger memory from chips
   with a decoder and an address map; interleaving (low-order and high-order); locality of reference, hits, misses and
   the three Cs; average access time (simultaneous and hierarchical), the hit ratio needed and the miss penalty;
   multilevel caches; direct mapping; fully associative and set-associative mapping with the tag directory; replacement
   policies and simulating a cache; write policies and cache coherence; the link with virtual memory, associative memory
   and the cost of a hierarchy.
   Covers syllabus chapter COA.3 (STET Paper II and BPSC TRE CS units on computer organization: memory organization —
   cache memory, locality, hit ratio, average access time; mapping; replacement and write policies; virtual memory link;
   main memory organisation and interleaving).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("Memory organization chapter") with app/js/engines.js. Practice questions are AI-generated
   (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { col = col || 'var(--ink2)'; var a = Math.atan2(y2 - y1, x2 - x1), h = 9;
  return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + col + '" stroke-width="1.6" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>' +
    '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + col + '"/>'; }
var HI = 'var(--accent-soft, #fde8c8)';

/* 1. Memory hierarchy */
var hierSvg = (function () {
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="The memory hierarchy as a pyramid: registers at the top, then cache (L1, L2, L3), main memory, secondary storage (SSD and hard disk) and tertiary storage (tape, optical) at the bottom. Going down, capacity grows, while speed and cost per bit fall." style="' + S + '">';
  o += t(340, 22, 'The memory hierarchy', { anchor: 'middle', bold: true, size: 14 });
  var L = [['Registers', 'inside the CPU, &lt; 1 ns'], ['Cache L1, L2, L3 (SRAM)', 'about 1 to 20 ns'], ['Main memory (DRAM)', 'about 50 to 100 ns'], ['Secondary: SSD, hard disk', 'μs (SSD) to ms (disk)'], ['Tertiary: tape, optical', 'seconds']];
  L.forEach(function (l, i) { var w = 120 + i * 70, x = 230 - w / 2 + 10, y = 36 + i * 42;
    o += '<path d="M' + (x + 20) + ',' + y + ' H' + (x + w - 20) + ' L' + (x + w) + ',' + (y + 38) + ' H' + x + ' Z" fill="' + (i < 2 ? HI : 'var(--surface)') + '" stroke="var(--ink2)"/>' + t(x + w / 2, y + 24, l[0], { anchor: 'middle', size: 12, bold: true }) + t(480, y + 24, l[1], { size: 12 }); });
  o += arrow(620, 50, 620, 230, 'var(--ink)') + t(632, 140, 'bigger,', { size: 11 }) + t(632, 154, 'slower,', { size: 11 }) + t(632, 168, 'cheaper', { size: 11 });
  return o + '</svg>';
})();

/* 2. Memory from chips */
var chipSvg = (function () {
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="A 64K by 16 memory built from 16K by 8 chips. Two chips side by side give a 16-bit word, and four such rows give 64K words, so 8 chips in all. The 16 address lines split: the low 14 lines go to every chip, and the top 2 lines drive a 2-to-4 decoder whose outputs select one row through the chip-select inputs." style="' + S + '">';
  o += t(340, 22, '64K × 16 memory from eight 16K × 8 chips', { anchor: 'middle', bold: true, size: 14 });
  o += rect(30, 90, 90, 90, 'var(--surface2)', 6, 'var(--ink)') + t(75, 125, '2 × 4', { anchor: 'middle', bold: true }) + t(75, 143, 'decoder', { anchor: 'middle', size: 12 });
  o += arrow(10, 60, 40, 90, 'var(--ink)') + t(10, 52, 'A15 A14', { size: 11, mono: true });
  for (var r = 0; r < 4; r++) { var y = 45 + r * 52;
    o += arrow(120, 105 + r * 20, 200, y + 20, 'var(--ink2)') + t(150, 102 + r * 20, 'CS' + r, { size: 10, fill: 'var(--ink2)' });
    o += rect(200, y, 150, 40, 'var(--surface)', 4, 'var(--ink)') + t(275, y + 25, '16K × 8 (D15–D8)', { anchor: 'middle', size: 11 });
    o += rect(360, y, 150, 40, 'var(--surface)', 4, 'var(--ink)') + t(435, y + 25, '16K × 8 (D7–D0)', { anchor: 'middle', size: 11 }); }
  o += t(530, 60, 'A13–A0 go to', { size: 12 }) + t(530, 76, 'every chip', { size: 12 });
  o += t(530, 120, 'Rows: 64K ÷ 16K = 4', { size: 12 }) + t(530, 138, 'Per row: 16 ÷ 8 = 2', { size: 12 }) + t(530, 156, 'Chips: 4 × 2 = 8', { size: 12, bold: true });
  o += t(530, 196, 'Decoder: 16 − 14', { size: 12 }) + t(530, 214, '= 2 inputs', { size: 12 });
  o += t(340, 262, 'One row answers each address; the two chips of that row give the high and low bytes.', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 3. Interleaving */
var intSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Interleaving with 4 modules and 16 words. Low-order interleaving puts consecutive addresses in different modules: module 0 holds 0, 4, 8, 12; module 1 holds 1, 5, 9, 13 and so on, so the module number is the address mod 4. High-order interleaving gives each module a block of consecutive addresses: module 0 holds 0 to 3, module 1 holds 4 to 7." style="' + S + '">';
  o += t(340, 22, 'Four modules, 16 words', { anchor: 'middle', bold: true, size: 14 });
  function grid(x0, title, f, note) { var q = t(x0 + 140, 50, title, { anchor: 'middle', bold: true });
    for (var m = 0; m < 4; m++) { q += t(x0 + 35 + m * 70, 72, 'M' + m, { anchor: 'middle', size: 12, bold: true });
      for (var w = 0; w < 4; w++) { var a = f(m, w); q += rect(x0 + 10 + m * 70, 80 + w * 28, 50, 24, a === 13 ? HI : 'var(--surface)', 3, 'var(--ink2)') + t(x0 + 35 + m * 70, 97 + w * 28, String(a), { anchor: 'middle', mono: true, size: 12 }); } }
    return q + t(x0 + 140, 212, note, { anchor: 'middle', size: 12 }); }
  o += grid(20, 'Low-order', function (m, w) { return w * 4 + m; }, 'module = A mod 4 (address 13 → M1)');
  o += grid(360, 'High-order', function (m, w) { return m * 4 + w; }, 'module = ⌊A ÷ 4⌋ (address 13 → M3)');
  return o + '</svg>';
})();

/* 4. Cache read flow */
var flowSvg = (function () {
  var o = '<svg viewBox="0 0 680 210" role="img" aria-label="A cache read. The CPU sends an address to the cache. On a hit the word comes straight from the cache in time Tc. On a miss the whole block containing the word is brought from main memory into the cache, and the word is passed to the CPU, costing Tc plus Tm in the hierarchical model." style="' + S + '">';
  o += t(340, 22, 'A cache read: hit or miss', { anchor: 'middle', bold: true, size: 14 });
  o += rect(30, 80, 110, 60, 'var(--surface2)', 8, 'var(--ink)') + t(85, 115, 'CPU', { anchor: 'middle', bold: true });
  o += rect(270, 70, 140, 80, HI, 8, 'var(--ink)') + t(340, 105, 'Cache (SRAM)', { anchor: 'middle', bold: true }) + t(340, 124, 'small, fast: Tc', { anchor: 'middle', size: 12 });
  o += rect(540, 60, 120, 100, 'var(--surface)', 8, 'var(--ink)') + t(600, 105, 'Main memory', { anchor: 'middle', bold: true }) + t(600, 124, 'large, slow: Tm', { anchor: 'middle', size: 12 });
  o += arrow(140, 95, 270, 95, 'var(--ink)') + t(205, 88, 'address', { anchor: 'middle', size: 12 });
  o += arrow(270, 125, 140, 125, 'var(--ink)') + t(205, 142, 'word (hit)', { anchor: 'middle', size: 12 });
  o += arrow(410, 90, 540, 90, 'var(--ink2)', true) + t(475, 83, 'miss: ask', { anchor: 'middle', size: 12 });
  o += arrow(540, 130, 410, 130, 'var(--ink2)') + t(475, 147, 'whole block', { anchor: 'middle', size: 12 });
  o += t(340, 190, 'hit ratio h = hits ÷ accesses; hierarchical Tavg = h·Tc + (1 − h)(Tc + Tm)', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 5. Direct mapping */
var dmSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Direct mapping. A 16-bit address splits into a 5-bit tag, a 7-bit line number and a 4-bit offset for a 2 KB cache with 16-byte blocks (128 lines). The line field picks one line; the tag stored there is compared with the address tag; equal and valid means a hit. Blocks 0, 128, 256 and so on all compete for line 0." style="' + S + '">';
  o += t(340, 22, 'Direct mapping: 64 KB memory, 2 KB cache, 16-byte blocks', { anchor: 'middle', bold: true, size: 14 });
  o += rect(60, 40, 120, 34, HI, 0, 'var(--ink)') + t(120, 62, 'Tag 5', { anchor: 'middle', bold: true });
  o += rect(180, 40, 170, 34, 'var(--surface2)', 0, 'var(--ink)') + t(265, 62, 'Line 7', { anchor: 'middle', bold: true });
  o += rect(350, 40, 100, 34, 'var(--surface)', 0, 'var(--ink)') + t(400, 62, 'Offset 4', { anchor: 'middle', bold: true });
  o += t(470, 62, '= 16 bits', { size: 12 });
  o += rect(160, 110, 210, 120, 'var(--surface)', 6, 'var(--ink)');
  ['line 0', 'line 1', '…', 'line 127'].forEach(function (l, i) { o += t(175, 133 + i * 28, l, { size: 12 }) + rect(240, 118 + i * 28, 50, 22, HI, 2) + t(265, 133 + i * 28, 'tag', { anchor: 'middle', size: 11 }) + rect(295, 118 + i * 28, 65, 22, 'var(--surface2)', 2) + t(327, 133 + i * 28, 'data 16 B', { anchor: 'middle', size: 11 }); });
  o += arrow(265, 74, 230, 128, 'var(--ink)');
  o += rect(430, 120, 210, 60, 'var(--surface2)', 6, 'var(--ink)') + t(535, 145, 'stored tag = address tag', { anchor: 'middle', size: 12 }) + t(535, 163, 'and valid → hit', { anchor: 'middle', size: 12, bold: true });
  o += arrow(370, 140, 430, 150, 'var(--ink2)');
  o += t(430, 210, 'line = block mod 128: blocks 0, 128, 256 …', { size: 12 }) + t(430, 226, 'all fight for line 0 (conflict misses)', { size: 12 });
  return o + '</svg>';
})();

/* 6. Set-associative */
var saSvg = (function () {
  var o = '<svg viewBox="0 0 680 240" role="img" aria-label="A 4-way set-associative cache with 128 lines grouped into 32 sets of 4. The address splits into a 7-bit tag, a 5-bit set number and a 4-bit offset. The set field picks one set, and the address tag is compared with all four tags of that set at once using four comparators. Direct mapping is 1-way; fully associative is one set holding every line." style="' + S + '">';
  o += t(340, 22, '4-way set associative: 128 lines in 32 sets', { anchor: 'middle', bold: true, size: 14 });
  o += rect(60, 40, 160, 34, HI, 0, 'var(--ink)') + t(140, 62, 'Tag 7', { anchor: 'middle', bold: true });
  o += rect(220, 40, 120, 34, 'var(--surface2)', 0, 'var(--ink)') + t(280, 62, 'Set 5', { anchor: 'middle', bold: true });
  o += rect(340, 40, 100, 34, 'var(--surface)', 0, 'var(--ink)') + t(390, 62, 'Offset 4', { anchor: 'middle', bold: true });
  o += t(60, 110, 'set s:', { size: 12, bold: true });
  for (var w = 0; w < 4; w++) o += rect(110 + w * 110, 92, 100, 30, 'var(--surface)', 3, 'var(--ink)') + t(160 + w * 110, 112, 'way ' + w + ': tag, data', { anchor: 'middle', size: 11 }) + rect(130 + w * 110, 140, 60, 24, HI, 12, 'var(--ink2)') + t(160 + w * 110, 156, '=?', { anchor: 'middle', size: 12, bold: true }) + '<path d="M' + (160 + w * 110) + ',122 V140" stroke="var(--ink2)"/>';
  o += arrow(280, 74, 280, 92, 'var(--ink)');
  o += t(340, 190, 'Four comparators check the address tag against the four tags of the set at once.', { anchor: 'middle', size: 12 });
  o += t(340, 212, 'set = block mod (number of sets); the block may sit in any of the 4 ways of that set', { anchor: 'middle', size: 12 });
  o += t(340, 232, '1-way = direct mapped · one set of all lines = fully associative', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 7. Write policies */
var wpSvg = (function () {
  var o = '<svg viewBox="0 0 680 220" role="img" aria-label="Write policies. Write-through: every write updates the cache and main memory together, so memory is always current but traffic is high. Write-back: a write updates only the cache and sets the dirty bit; main memory is updated only when the dirty block is replaced." style="' + S + '">';
  o += t(340, 22, 'Write-through and write-back', { anchor: 'middle', bold: true, size: 14 });
  function side(x0, title, back) { var q = t(x0 + 150, 50, title, { anchor: 'middle', bold: true });
    q += rect(x0, 70, 80, 40, 'var(--surface2)', 6, 'var(--ink)') + t(x0 + 40, 95, 'CPU', { anchor: 'middle', bold: true });
    q += rect(x0 + 120, 70, 80, 40, HI, 6, 'var(--ink)') + t(x0 + 160, 95, 'cache', { anchor: 'middle', bold: true });
    q += rect(x0 + 230, 70, 80, 40, 'var(--surface)', 6, 'var(--ink)') + t(x0 + 270, 95, 'memory', { anchor: 'middle', bold: true });
    q += arrow(x0 + 80, 90, x0 + 120, 90, 'var(--ink)');
    q += back ? arrow(x0 + 200, 90, x0 + 230, 90, 'var(--ink2)', true) : arrow(x0 + 200, 90, x0 + 230, 90, 'var(--ink)');
    return q; }
  o += side(20, 'Write-through', false) + side(360, 'Write-back', true);
  o += t(30, 140, 'every write goes to memory too', { size: 12 }) + t(30, 158, 'memory always up to date', { size: 12 }) + t(30, 176, 'more memory traffic; no dirty bit', { size: 12 }) + t(30, 194, 'usually with no-write-allocate', { size: 12 });
  o += t(370, 140, 'writes stay in the cache; dirty bit = 1', { size: 12 }) + t(370, 158, 'memory written only when a dirty', { size: 12 }) + t(370, 176, 'block is replaced (dashed)', { size: 12 }) + t(370, 194, 'usually with write-allocate', { size: 12 });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-coa-memory-organization', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 420,
  title: 'Memory Organization: Hierarchy, RAM and ROM, Chips, Interleaving, Cache Memory (Mapping, Replacement, Write Policies) and Virtual Memory',
  sources: [
    { label: 'Standard textbooks this chapter is aligned with (concepts, not copied text): M. Morris Mano, Computer System Architecture (memory organization); Carl Hamacher, Zvonko Vranesic & Safwat Zaky, Computer Organization (the memory system); William Stallings, Computer Organization and Architecture (internal memory, cache memory); David Patterson & John Hennessy, Computer Organization and Design (exploiting memory hierarchy).' },
    { label: 'Standard facts named in this chapter: SRAM and DRAM, ROM, PROM, EPROM, EEPROM and flash; locality of reference; the three Cs of misses (compulsory, capacity, conflict); direct, fully associative and set-associative mapping; LRU, FIFO, LFU, random and optimal replacement; write-through and write-back with write-allocate and no-write-allocate; MESI as a coherence protocol name. The numbers are recomputed by the engine, not copied.' },
    { label: 'Syllabus: STET Computer Science (Paper II) and BPSC TRE Computer Science units on computer organization, and the project’s chapter list COA.3 “Memory organization” (cache memory, locality of reference, hit ratio, average access time; mapping with the tag, index and offset split; replacement and write policies; virtual memory link with the OS; main memory organisation and interleaving). See docs/OFFICIAL_SYLLABUS_REGISTER.md.' },
    { label: 'Calculation engine: app/js/engines.js (E.chipLines, E.memChips, E.interleave, E.interleaveTime, E.hitRatio, E.cacheTime, E.hitRatioFor, E.missPenalty, E.amat2, E.cacheSplit, E.cacheMap, E.tagDirectory, E.cacheSim, E.writeThroughTime, E.writeBackTime, E.memCost). Every engine-tagged example is recomputed by tests/tests.html → “Memory organization chapter”.' }
  ],
  verifiedNote: 'Original explanations written for this platform. Every line count, chip count, decoder size, module number, block time, hit ratio, average access time, miss penalty, address split, tag, line or set number, tag-directory size, hit and miss sequence, write-policy time and cost per bit in the worked examples is recomputed by the platform’s own engines. No verified previous-year question on this topic is available in this project’s sources, so none is shown as a PYQ; the practice set is AI-generated and labelled.',
  intro: {
    about: 'A processor can only run as fast as it gets instructions and data. Memory that is fast enough is expensive and small, and memory that is big and cheap is slow, so computers use a hierarchy: a few very fast registers, small fast caches, a large main memory and huge secondary storage. This chapter explains each level, how main memory is built from chips and made faster with interleaving, and above all how a cache works: why locality makes it effective, how to compute its average access time, how a memory address is split into tag, index and offset for each mapping method, which block is replaced, and how writes are handled.',
    why: 'Memory organization gives some of the most dependable numericals in computer organization: average access time from a hit ratio, the hit ratio needed for a target, the tag, index and offset bits, which line or set an address goes to, the size of the tag memory, hits and misses for a reference string, the number of chips and the decoder needed to build a memory, and which module an interleaved address falls in. Each has a fixed method, shown step by step here.',
    outcomes: ['Describe the memory hierarchy and the characteristics of each level', 'Compare SRAM, DRAM and the ROM family', 'Find address and data lines of a chip and build a memory from chips with a decoder', 'Place addresses in low-order and high-order interleaved modules', 'Explain locality, hits, misses and the three Cs', 'Compute average access time (simultaneous and hierarchical), the hit ratio needed and the effect of a miss penalty', 'Compute the average time of a two-level cache', 'Split an address into tag, index and offset for direct, fully associative and set-associative caches, and size the tag memory', 'Trace hits and misses with LRU and FIFO replacement', 'Compare write-through and write-back and compute their average times', 'Relate caches to virtual memory and associative memory'],
    prereq: ['CPU structure and registers (COA.1)', 'Binary numbers and powers of 2 (DL.1)']
  },
  topics: [
  { id: 'm1', title: '1. The memory hierarchy', level: 1, blocks: [
    { t: 'p', text: 'No single memory is at once fast, large and cheap. So a computer uses several kinds of memory in **levels**. The CPU works with the top level; when data is not there it is fetched from the level below. Going **down** the hierarchy, **capacity increases**, **access time increases** and **cost per bit decreases**. Going down also means the CPU uses the level **less often**, which is exactly what makes the arrangement pay off.' },
    { t: 'svg', title: 'Levels of memory', svg: hierSvg, caption: 'The top levels (shaded) are inside or right next to the processor chip. The times are typical orders of size, not exact figures.' },
    { t: 'table', title: 'Characteristics used to compare memories', head: ['Characteristic', 'Meaning'], rows: [['Access time (latency)', 'time from giving an address to getting the data'], ['Cycle time', 'access time plus any recovery time before the next access can start (DRAM needs this)'], ['Transfer rate (bandwidth)', 'how much data per second can be moved'], ['Volatility', 'volatile memory loses its contents when the power goes (RAM); non-volatile keeps them (ROM, flash, disk)'], ['Cost per bit', 'falls as we go down the hierarchy'], ['Access method', 'random (any location in the same time: RAM), sequential (in order: tape), direct (jump near, then search: disk), associative (by content: cache tags)']] },
    { t: 'p', text: 'Memories that the CPU addresses directly (registers, cache, main memory) are **primary** or internal memory. Disks and SSDs are **secondary** memory; they are reached through I/O and hold data permanently. Tape and optical discs used for backup and archives are **tertiary** memory.' },
    { t: 'example', n: '1.1', level: 1, title: 'Average cost per bit',
      engine: { fn: 'memCost', args: [[[1024, 0.1], [65536, 0.001]]], expect: { total: 167.936, size: 66560 } },
      problem: 'A system has 1024 bits of fast memory at 0.1 paise per bit and 65,536 bits of slow memory at 0.001 paise per bit. Find the average cost per bit.',
      steps: ['Total cost = 1024 × 0.1 + 65,536 × 0.001 = 102.4 + 65.536 = 167.936 paise.', 'Total size = 1024 + 65,536 = 66,560 bits.', 'Average = 167.936 ÷ 66,560 ≈ 0.00252 paise per bit.'],
      answer: '≈ 0.0025 paise per bit', verify: 'Close to the cheap memory’s cost, because almost all bits are cheap: the hierarchy gives a big memory at nearly the low price ✓.' },
    { t: 'callout', kind: 'analogy', text: 'Think of a student’s study material. The page open on the desk is like a register: tiny but used every second. The books on the desk are like the cache, the shelf in the room is main memory, and the library across town is the disk. You keep on the desk what you are using now, and fetch from farther away only when you must. Each trip farther away costs more time, so you bring back a whole chapter, not one line.' },
    { t: 'p', text: 'Why does a hierarchy work at all? Because the CPU uses the upper levels far more often than the lower ones. If 95 out of 100 accesses are served by a fast level, the slow level hardly affects the average. Each level holds a **subset** of the level below it (this is called **inclusion** in many designs), and data moves between neighbouring levels in fixed units: words between registers and cache, **blocks** between cache and main memory, **pages** between main memory and disk.' },
    { t: 'callout', kind: 'warn', text: 'Do not confuse access time with cycle time. A DRAM chip may deliver data in 50 ns but need another 40 ns before it can start the next access, so its cycle time is 90 ns. Questions on bandwidth use cycle time.' },
    { t: 'hinglish', text: 'Koi ek memory tez, badi aur sasti teeno nahi hoti, isliye levels banate hain: registers, cache, main memory, secondary (SSD, HDD), tertiary (tape). Neeche jaate hue size badhta hai, speed ghatti hai, cost per bit ghatti hai. RAM volatile hai, ROM/flash/disk non-volatile.' },
    { t: 'check', id: 'm1c', q: { type: 'mcq', q: 'Going down the memory hierarchy, which of these increases?', options: ['speed', 'cost per bit', 'capacity', 'frequency of use by the CPU'], answer: 2, explain: 'Lower levels are bigger, slower and cheaper.' } }
  ] },
  { id: 'm2', title: '2. RAM and ROM', level: 1, blocks: [
    { t: 'p', text: '**RAM (random access memory)** can be read and written, and any location takes the same time. It is **volatile**. There are two kinds. **SRAM (static RAM)** stores each bit in a flip-flop of about six transistors: it is fast and needs no refresh, but it is large and costly per bit, so it is used for **cache**. **DRAM (dynamic RAM)** stores each bit as charge on a tiny **capacitor** with one transistor: it is dense and cheap, so it is used for **main memory**, but the charge leaks away and every row must be **refreshed** (read and rewritten) every few milliseconds.' },
    { t: 'table', title: 'SRAM and DRAM', head: ['', 'SRAM', 'DRAM'], rows: [['Cell', 'flip-flop (about 6 transistors)', '1 transistor + 1 capacitor'], ['Refresh', 'not needed', 'needed every few ms'], ['Speed', 'faster', 'slower'], ['Density, cost per bit', 'lower density, costly', 'high density, cheap'], ['Use', 'cache memory', 'main memory']] },
    { t: 'p', text: '**ROM (read-only memory)** is **non-volatile**; it holds the boot program (BIOS or firmware). Its family: **mask ROM** (written at the factory), **PROM** (programmable once by the user, by blowing fuses), **EPROM** (erasable by **ultraviolet** light through a quartz window, then reprogrammed), **EEPROM** (erased **electrically**, byte by byte, in the circuit) and **flash** memory (a kind of EEPROM erased in large **blocks**, used in pen drives, SSDs and memory cards).' },
    { t: 'example', n: '2.1', level: 2, title: 'DRAM refresh',
      problem: 'A DRAM chip has 4096 rows, and every row must be refreshed once every 64 ms. How often must a row be refreshed if the refreshes are spread evenly?',
      steps: ['Time per row = 64 ms ÷ 4096.', '= 64,000 μs ÷ 4096 = 15.625 μs.'],
      answer: 'One row every 15.625 μs', verify: '4096 × 15.625 μs = 64 ms ✓.' },
    { t: 'callout', kind: 'analogy', text: 'An SRAM cell is like a light switch: once set, it stays on or off as long as the power is there. A DRAM cell is like a glass of water with a tiny leak: it holds a 1 as long as you keep topping it up, which is what refresh does.' },
    { t: 'p', text: 'DRAM chips are organised as a grid of rows and columns. To save pins, the row address and the column address are sent on the **same** lines one after the other, controlled by the signals **RAS** (row address strobe) and **CAS** (column address strobe). Modern main memory is **SDRAM** (synchronous DRAM, timed by the system clock); **DDR** SDRAM transfers data on both the rising and falling edges of the clock, doubling the rate.' },
    { t: 'callout', kind: 'warn', text: 'ROM is random access too: “random access” describes how locations are reached, not whether you can write. The real difference between RAM and ROM is that ROM is non-volatile and is not normally written during operation.' },
    { t: 'hinglish', text: 'SRAM flip-flop se banta hai: tez, refresh nahi chahiye, mehenga; cache mein use hota hai. DRAM capacitor se: sasta, ghana, par refresh chahiye; main memory mein. ROM non-volatile hai: PROM ek baar, EPROM UV se mitao, EEPROM bijli se, flash blocks mein mitata hai.' },
    { t: 'check', id: 'm2c', q: { type: 'mcq', q: 'Which memory must be refreshed periodically?', options: ['SRAM', 'DRAM', 'EPROM', 'mask ROM'], answer: 1, explain: 'Its capacitors leak charge.' } }
  ] },
  { id: 'm3', title: '3. Memory chips: address and data lines', level: 1, blocks: [
    { t: 'p', text: 'A memory chip is described as **W × w**: W words (locations), each w bits wide. To choose one of W words it needs **log₂ W address lines**; it has **w data lines** to carry one word. It also has control inputs such as **chip select (CS)**, which switches the chip on, and **read/write (R/W)**. So a 1K × 8 chip holds 1024 bytes and needs 10 address lines and 8 data lines.' },
    { t: 'formula', name: 'Lines of a W × w chip', html: 'address lines = log<sub>2</sub> W; &nbsp; data lines = w; &nbsp; capacity = W × w bits', vars: [['W', 'number of words (a power of 2)'], ['w', 'bits per word']] },
    { t: 'example', n: '3.1', level: 1, title: 'A 1K × 8 chip',
      engine: { fn: 'chipLines', args: ['1K', 8], expect: { addressLines: 10, dataLines: 8, capacityBytes: 1024 } },
      problem: 'How many address and data lines does a 1K × 8 memory chip need? What is its capacity?',
      steps: ['1K = 1024 = 2¹⁰ words → 10 address lines.', 'Each word is 8 bits → 8 data lines.', 'Capacity = 1024 × 8 = 8192 bits = 1 KB.'],
      answer: '10 address, 8 data; 1 KB', verify: '2¹⁰ = 1024 ✓.' },
    { t: 'example', n: '3.2', level: 1, title: 'A 64K × 8 chip',
      engine: { fn: 'chipLines', args: ['64K', 8], expect: { addressLines: 16, pins: 24 } },
      problem: 'A 64K × 8 chip: how many address lines, and how many address plus data pins?',
      steps: ['64K = 2⁶ × 2¹⁰ = 2¹⁶ → 16 address lines.', '8 data lines; 16 + 8 = 24 pins (plus power and control).'],
      answer: '16 address lines; 24 address + data pins', verify: '64 × 1024 = 65,536 = 2¹⁶ ✓.' },
    { t: 'example', n: '3.3', level: 2, title: 'A 256K × 4 chip',
      engine: { fn: 'chipLines', args: ['256K', 4], expect: { addressLines: 18, capacityBytes: 131072 } },
      problem: 'Find the address lines and the capacity in bytes of a 256K × 4 chip.',
      steps: ['256K = 2⁸ × 2¹⁰ = 2¹⁸ → 18 address lines.', 'Capacity = 2¹⁸ × 4 bits = 2²⁰ bits = 131,072 bytes (128 KB).'],
      answer: '18 lines; 128 KB', verify: '4 data lines, so two chips side by side make one byte ✓.' },
    { t: 'callout', kind: 'analogy', text: 'A chip is like a block of flats. The number of flats decides how long the flat number must be: 1024 flats need a 10-digit binary flat number, just as 1000 flats would need a 3-digit decimal number. The width of each flat decides how many items come out together, which is the number of data lines.' },
    { t: 'p', text: 'The working always comes back to powers of two: K = 2¹⁰, M = 2²⁰ and G = 2³⁰. So 64K = 2⁶ × 2¹⁰ = 2¹⁶ and 4M = 2² × 2²⁰ = 2²². Write the size as a power of two first, and the number of address lines is just the exponent. When a chip has W words of w bits, its capacity is W × w bits; divide by 8 for bytes.' },
    { t: 'callout', kind: 'warn', text: 'The number of address lines depends only on the number of words, not on the word width. A 1K × 1 chip and a 1K × 16 chip both need 10 address lines; only their data lines differ.' },
    { t: 'hinglish', text: 'W × w chip mein log₂ W address lines aur w data lines. 1K × 8 → 10 address, 8 data. 64K × 8 → 16 address. Capacity = W × w bits. Chip select (CS) chip ko chalu karta hai.' },
    { t: 'check', id: 'm3c', q: { type: 'mcq', q: 'A 4K × 16 chip needs how many address lines?', options: ['10', '12', '14', '16'], answer: 1, explain: '4K = 2¹².' } }
  ] },
  { id: 'm4', title: '4. Building a larger memory from chips', level: 2, blocks: [
    { t: 'p', text: 'A main memory is usually larger than one chip, in **words** (more locations), in **width** (more bits per word), or both. To make words **wider**, place chips **side by side**: they share the same address lines and each supplies part of the word. To make **more words**, add **rows** of chips; the extra high-order address bits go to a **decoder** whose outputs drive the chip-select inputs, so exactly one row answers each address.' },
    { t: 'formula', name: 'Chips and decoder', html: 'chips per row = w ÷ chip width; &nbsp; rows = W ÷ chip words; &nbsp; total chips = rows × chips per row; &nbsp; decoder inputs = log<sub>2</sub> W − log<sub>2</sub> (chip words)', vars: [['decoder', 'n × 2ⁿ, with n = the decoder inputs']] },
    { t: 'svg', title: 'Eight chips make a 64K × 16 memory', svg: chipSvg, caption: 'The low 14 address bits select the word inside every chip; the top 2 bits choose the row.' },
    { t: 'example', n: '4.1', level: 2, title: '2K × 8 from 128 × 8 chips',
      engine: { fn: 'memChips', args: ['2K', 8, 128, 8], expect: { chips: 16, rows: 16, addressLines: 11, chipAddressLines: 7, decoder: '4 × 16' } },
      problem: 'How many 128 × 8 chips are needed for a 2K × 8 memory? How many address lines go to every chip, and what decoder is needed?',
      steps: ['Width matches (8 bits), so 1 chip per row.', 'Rows = 2048 ÷ 128 = 16 → 16 chips.', 'Total address lines = log₂ 2048 = 11; each chip takes log₂ 128 = 7.', 'Decoder inputs = 11 − 7 = 4 → a 4 × 16 decoder.'],
      answer: '16 chips; 7 common lines; 4 × 16 decoder', verify: '16 rows × 128 = 2048 ✓ (this is the classic Mano example).' },
    { t: 'example', n: '4.2', level: 2, title: '64K × 16 from 16K × 8 chips',
      engine: { fn: 'memChips', args: ['64K', 16, '16K', 8], expect: { chips: 8, rows: 4, perRow: 2, decoder: '2 × 4' } },
      problem: 'Build a 64K × 16 memory from 16K × 8 chips.',
      steps: ['Per row: 16 ÷ 8 = 2 chips (high byte and low byte).', 'Rows: 64K ÷ 16K = 4.', 'Chips = 4 × 2 = 8.', 'Address lines: 16 in all, 14 per chip → 2 × 4 decoder.'],
      answer: '8 chips in 4 rows of 2; 2 × 4 decoder', verify: 'Matches the diagram ✓.' },
    { t: 'example', n: '4.3', level: 3, title: '1M × 32 from 256K × 8 chips',
      engine: { fn: 'memChips', args: ['1M', 32, '256K', 8], expect: { chips: 16, rows: 4, perRow: 4, addressLines: 20, decoderInputs: 2 } },
      problem: 'How many 256K × 8 chips make a 1M × 32 memory, arranged how, with how many address lines?',
      steps: ['Per row: 32 ÷ 8 = 4; rows: 1M ÷ 256K = 4; chips = 16.', 'Address lines: log₂ 1M = 20; each chip 18; decoder inputs 2.'],
      answer: '16 chips (4 × 4); 20 address lines', verify: 'Capacity 16 × 256 KB = 4 MB = 1M × 4 bytes ✓.' },
    { t: 'p', text: 'An **address map** lists which addresses each row covers. For Example 4.1, row 0 covers 0–127 (0000 to 007F in hex), row 1 covers 128–255 (0080 to 00FF), and so on: the top 4 address bits (A10–A7) are the row number.' },
    { t: 'callout', kind: 'analogy', text: 'Building memory from chips is like seating a large class in small rooms. If each room has too few seats in a row, you put rooms side by side (more bits per word). If there are too few rows, you add more floors (more words). The decoder is the receptionist who reads the first part of the room number and sends you to the right floor.' },
    { t: 'p', text: 'In Example 4.1, address A10 A9 A8 A7 goes to the 4 × 16 decoder, and A6 to A0 go to all sixteen chips. Exactly one decoder output is active at a time, so exactly one chip is enabled; all the others float their data lines, so they do not interfere on the shared data bus. The chip that is enabled uses the low seven address bits to pick one of its 128 bytes.' },
    { t: 'callout', kind: 'tip', text: 'For any “how many chips” question, do two divisions: memory width ÷ chip width gives chips per row, memory words ÷ chip words gives rows. Multiply them. Then subtract the chip’s address lines from the memory’s to size the decoder.' },
    { t: 'hinglish', text: 'Word chauda karna ho to chips ko bagal mein rakho (same address lines). Zyada words chahiye to rows badhao aur upar ke address bits ko decoder mein do, jo ek row ka chip select chalu kare. Chips = rows × per row; decoder inputs = kul address lines − chip ki address lines.' },
    { t: 'check', id: 'm4c', q: { type: 'mcq', q: 'How many 1K × 4 chips make a 4K × 8 memory?', options: ['4', '8', '16', '32'], answer: 1, explain: '4 rows × 2 per row.' } }
  ] },
  { id: 'm5', title: '5. Memory interleaving', level: 2, blocks: [
    { t: 'p', text: 'Main memory is slow compared with the CPU. **Interleaving** divides it into m independent **modules** (banks) so that several accesses can proceed at the same time. In **low-order interleaving**, the **low** bits of the address choose the module, so **consecutive addresses lie in different modules**: module = address mod m. Fetching a block of consecutive words then keeps all modules busy at once, raising bandwidth. In **high-order interleaving**, the **high** bits choose the module, so each module holds a continuous range of addresses; this helps when different programs use different modules, but consecutive words still come from one module.' },
    { t: 'svg', title: 'Low-order and high-order', svg: intSvg, caption: 'Address 13 (shaded) is in module 1 with low-order interleaving and in module 3 with high-order interleaving.' },
    { t: 'example', n: '5.1', level: 1, title: 'Which module, low-order?',
      engine: { fn: 'interleave', args: [13, 4, 'low'], expect: { module: 1, word: 3, moduleBits: 2 } },
      problem: 'With 4-way low-order interleaving, where is address 13?',
      steps: ['Module = 13 mod 4 = 1.', 'Word inside the module = ⌊13 ÷ 4⌋ = 3.', 'The 2 low address bits choose the module.'],
      answer: 'Module 1, word 3', verify: 'Module 1 holds 1, 5, 9, 13: the fourth one (word 3) ✓.' },
    { t: 'example', n: '5.2', level: 2, title: 'High-order interleaving',
      engine: { fn: 'interleave', args: [37, 4, 'high', 64], expect: { module: 2, word: 5, moduleWords: 16 } },
      problem: 'A 64-word memory has 4 high-order interleaved modules. Where is address 37? Compare with low-order.',
      steps: ['Each module holds 64 ÷ 4 = 16 words.', 'Module = ⌊37 ÷ 16⌋ = 2; word = 37 mod 16 = 5.', 'Low-order: 37 mod 4 = 1, word 9.'],
      answer: 'High-order: module 2, word 5 (low-order: module 1, word 9)', verify: 'Module 2 covers 32–47 ✓.' },
    { t: 'example', n: '5.3', level: 2, title: 'Time to fetch a block',
      engine: { fn: 'interleaveTime', args: [8, 4, 100], expect: { without: 800, with: 200, speedup: 4 } },
      problem: 'Each memory access takes 100 ns. How long does it take to read an 8-word block from one module, and with 4-way low-order interleaving (accesses to different modules overlap fully)?',
      steps: ['One module: 8 × 100 = 800 ns.', 'Interleaved: the 8 words fall in 4 modules, 2 each; each round of 4 parallel accesses takes 100 ns → 2 × 100 = 200 ns.'],
      answer: '800 ns and 200 ns', verify: 'Speed-up 4, the number of modules (this simple model ignores bus transfer time) ✓.' },
    { t: 'callout', kind: 'analogy', text: 'Interleaving is like a bank with four cash counters. If one cashier had to serve every customer, each would wait for the one before. If customers are sent to counters in turn (1, 2, 3, 4, 1, 2 …), four are served at once. Low-order interleaving sends consecutive addresses to counters in turn in the same way.' },
    { t: 'p', text: 'Low-order interleaving suits caches, because a cache miss asks for a block of **consecutive** words, and those words then sit in different modules and can be read together. High-order interleaving does not speed up such block reads, but it is simpler to expand (add a module for more memory) and a fault in one module affects only one address range.' },
    { t: 'callout', kind: 'warn', text: 'In low-order interleaving the module number comes from the lowest bits, so the number of modules must be a power of two for the split to be a clean bit field. With 4 modules the 2 lowest address bits pick the module; the rest pick the word inside it.' },
    { t: 'hinglish', text: 'Interleaving mein memory ko m modules mein baantte hain. Low-order: module = address mod m, isliye lagataar addresses alag modules mein, parallel access, zyada bandwidth. High-order: upar ke bits module chunte hain, har module mein lagataar range.' },
    { t: 'check', id: 'm5c', q: { type: 'mcq', q: 'In 8-way low-order interleaving, address 21 is in module:', options: ['2', '5', '21', '0'], answer: 1, explain: '21 mod 8 = 5.' } }
  ] },
  { id: 'm6', title: '6. Locality of reference and cache basics', level: 1, blocks: [
    { t: 'p', text: 'A **cache** is a small, fast memory (SRAM) between the CPU and main memory that holds copies of recently used **blocks** (also called lines). It works because programs show **locality of reference**: in any short period they use only a small part of their memory.' },
    { t: 'table', title: 'Two kinds of locality', head: ['Locality', 'Meaning', 'Example', 'How the cache uses it'], rows: [['Temporal', 'an item used now is likely to be used again soon', 'loop counter, a function called repeatedly', 'keep recently used blocks'], ['Spatial', 'items near a used item are likely to be used soon', 'array elements, the next instructions', 'bring a whole block, not one word']] },
    { t: 'p', text: 'If the CPU finds the word in the cache it is a **hit**; otherwise a **miss**, and the block holding the word is copied from main memory. The **hit ratio** h = hits ÷ total accesses; the **miss ratio** = 1 − h. Misses have three causes, the **three Cs**: **compulsory** (cold) misses on the very first use of a block; **capacity** misses because the cache cannot hold everything the program needs; and **conflict** misses when blocks compete for the same line or set although other places are free.' },
    { t: 'svg', title: 'Hit or miss', svg: flowSvg, caption: 'On a miss the whole block (several words) comes in, so the next nearby accesses are hits.' },
    { t: 'example', n: '6.1', level: 1, title: 'Hit ratio from counts',
      engine: { fn: 'hitRatio', args: [950, 1000], expect: { h: 0.95, miss: 0.05, misses: 50 } },
      problem: 'In 1000 memory accesses, 950 are found in the cache. Find the hit and miss ratios.',
      steps: ['h = 950 ÷ 1000 = 0.95.', 'Miss ratio = 1 − 0.95 = 0.05 (50 misses).'],
      answer: 'h = 0.95; miss ratio 0.05', verify: '950 + 50 = 1000 ✓.' },
    { t: 'example', n: '6.2', level: 2, title: 'Spatial locality in a loop',
      problem: 'A loop reads an array of 64 integers (4 bytes each) once, in order, from an empty cache with 16-byte blocks. How many misses occur, and what is the hit ratio?',
      steps: ['Each block holds 16 ÷ 4 = 4 integers.', 'The array fills 64 ÷ 4 = 16 blocks; the first access to each block misses → 16 misses.', 'The other 48 reads hit → h = 48 ÷ 64 = 0.75.'],
      answer: '16 misses; h = 0.75', verify: 'All 16 are compulsory misses; bigger blocks would cut them further ✓.' },
    { t: 'callout', kind: 'analogy', text: 'When you cook, the spices you just used stay on the counter because you will probably use them again (temporal locality). When you take out the salt you also take out the pepper next to it (spatial locality). A cache does the same with memory.' },
    { t: 'p', text: 'Locality is a property of programs, not of hardware. Loops repeat the same instructions (temporal), instructions are stored one after another (spatial), and arrays are walked element by element (spatial). A program that jumps randomly through a huge data set has poor locality, and no cache can help it much.' },
    { t: 'p', text: 'Each kind of miss has its own cure. **Compulsory** misses fall when blocks are bigger (more neighbours come in per miss) or with prefetching. **Capacity** misses fall when the cache is bigger. **Conflict** misses fall with more associativity. Very large blocks, though, mean fewer blocks fit and each miss takes longer, so block size is a balance.' },
    { t: 'hinglish', text: 'Cache chhoti tez SRAM hai jo haal mein use hue blocks rakhti hai. Temporal locality: jo abhi use hua woh phir hoga. Spatial: paas wala bhi jaldi use hoga, isliye poora block laate hain. Hit ratio = hits ÷ total. Miss ke teen kaaran: compulsory, capacity, conflict.' },
    { t: 'check', id: 'm6c', q: { type: 'mcq', q: 'Bringing a whole block into the cache on a miss takes advantage of:', options: ['temporal locality', 'spatial locality', 'write-back', 'interleaving'], answer: 1, explain: 'Neighbouring words will probably be needed soon.' } }
  ] },
  { id: 'm7', title: '7. Average access time', level: 2, blocks: [
    { t: 'p', text: 'With hit ratio h, cache time Tc and main-memory time Tm, the **average (effective) access time** depends on how the two are searched. In the **simultaneous** (parallel, look-aside) model, the cache and memory are started together; a miss costs just Tm. In the **hierarchical** (look-through, sequential) model, memory is reached only after the cache misses; a miss costs Tc + Tm. Read the question carefully: if it does not say, books usually mean the hierarchical model.' },
    { t: 'formula', name: 'Average access time', html: 'simultaneous: T = h·Tc + (1 − h)·Tm; &nbsp; hierarchical: T = h·Tc + (1 − h)(Tc + Tm) = Tc + (1 − h)·Tm; &nbsp; speed-up = Tm ÷ T', vars: [['h', 'hit ratio'], ['Tc, Tm', 'cache and main-memory access times']] },
    { t: 'example', n: '7.1', level: 1, title: 'Both models',
      engine: { fn: 'cacheTime', args: [0.9, 10, 100], expect: { tavg: 20, speedup: 5 } },
      problem: 'Tc = 10 ns, Tm = 100 ns, h = 0.9. Find the average access time in the hierarchical and the simultaneous models.',
      steps: ['Hierarchical: 10 + 0.1 × 100 = 10 + 10 = 20 ns.', 'Simultaneous: 0.9 × 10 + 0.1 × 100 = 9 + 10 = 19 ns.', 'Speed-up over memory alone (hierarchical) = 100 ÷ 20 = 5.'],
      answer: '20 ns and 19 ns', verify: 'The simultaneous model saves the Tc on each miss: 0.1 × 10 = 1 ns ✓.' },
    { t: 'example', n: '7.2', level: 1, title: 'Simultaneous access',
      engine: { fn: 'cacheTime', args: [0.8, 20, 200, 'simultaneous'], expect: { tavg: 56 } },
      problem: 'Tc = 20 ns, Tm = 200 ns, h = 0.8, cache and memory accessed simultaneously. Find the average access time.',
      steps: ['0.8 × 20 + 0.2 × 200 = 16 + 40 = 56 ns.'],
      answer: '56 ns', verify: 'Between 20 and 200, close to 20 because most accesses hit ✓.' },
    { t: 'example', n: '7.3', level: 2, title: 'Hit ratio needed',
      engine: { fn: 'hitRatioFor', args: [20, 10, 100], expect: { h: 0.9 } },
      problem: 'Tc = 10 ns and Tm = 100 ns (hierarchical). What hit ratio gives an average of 20 ns?',
      steps: ['20 = 10 + (1 − h) × 100.', '(1 − h) × 100 = 10 → 1 − h = 0.1 → h = 0.9.'],
      answer: 'h = 0.9 (90 percent)', verify: 'Example 7.1 gives 20 ns at h = 0.9 ✓.' },
    { t: 'example', n: '7.4', level: 2, title: 'Hit ratio needed, simultaneous',
      engine: { fn: 'hitRatioFor', args: [30, 10, 210, 'simultaneous'], expect: { h: 0.9 } },
      problem: 'Tc = 10 ns, Tm = 210 ns, simultaneous access. What hit ratio gives 30 ns?',
      steps: ['30 = 10h + 210(1 − h) = 210 − 200h.', '200h = 180 → h = 0.9.'],
      answer: 'h = 0.9', verify: '0.9 × 10 + 0.1 × 210 = 9 + 21 = 30 ✓.' },
    { t: 'p', text: 'When a miss brings in a whole block, the time lost is the **miss penalty**. The average time is then often written **AMAT = hit time + miss rate × miss penalty**. If each of b words takes t to transfer, the penalty is b × t; if the first word takes longer (the memory latency) and the rest follow faster, the penalty is first + (b − 1) × t.' },
    { t: 'example', n: '7.5', level: 2, title: 'Miss penalty for a block',
      engine: { fn: 'missPenalty', args: [1, 0.05, 8, 10], expect: { penalty: 80, amat: 5 } },
      problem: 'Hit time 1 cycle, miss rate 5 percent, an 8-word block, 10 cycles per word. Find the miss penalty and AMAT.',
      steps: ['Penalty = 8 × 10 = 80 cycles.', 'AMAT = 1 + 0.05 × 80 = 1 + 4 = 5 cycles.'],
      answer: 'Penalty 80; AMAT 5 cycles', verify: 'The misses add 4 cycles to every access on average ✓.' },
    { t: 'example', n: '7.6', level: 3, title: 'Penalty with a slow first word',
      engine: { fn: 'missPenalty', args: [1, 0.05, 8, 2, 20], expect: { penalty: 34, amat: 2.7 } },
      problem: 'As in Example 7.5, but the first word arrives after 20 cycles and each later word after 2 more cycles (as with a burst or interleaved memory).',
      steps: ['Penalty = 20 + 7 × 2 = 34 cycles.', 'AMAT = 1 + 0.05 × 34 = 2.7 cycles.'],
      answer: 'Penalty 34; AMAT 2.7 cycles', verify: 'Faster block transfer nearly halves the AMAT ✓.' },
    { t: 'callout', kind: 'analogy', text: 'If 9 days out of 10 you find your keys on the hook in 10 seconds, and on the tenth day you must search the house for 100 seconds after first checking the hook, your average is 10 + 0.1 × 100 = 20 seconds. That is the hierarchical formula. If someone searched the house at the same time as you checked the hook, the tenth day would cost only 100, giving 19 seconds: the simultaneous formula.' },
    { t: 'p', text: 'The two models differ only in what a miss costs: Tm in the simultaneous model, Tc + Tm in the hierarchical one. That is why the hierarchical formula simplifies to Tc + (1 − h)Tm: every access pays Tc, and only misses pay Tm as well. When you solve for h, rearrange the same formula. Always check your h lies between 0 and 1; if it does not, the target time cannot be reached with that cache.' },
    { t: 'callout', kind: 'warn', text: 'Many students mix the models. Look for words like “simultaneously”, “in parallel” or “look-aside” (use h·Tc + (1 − h)Tm) and “first the cache is searched”, “hierarchical” or “look-through” (use Tc + (1 − h)Tm). If the question gives no hint, state the model you use in your answer.' },
    { t: 'hinglish', text: 'Simultaneous model: T = h·Tc + (1 − h)·Tm. Hierarchical (pehle cache, phir memory): T = Tc + (1 − h)·Tm. Sawal mein model dhyaan se padho. Required hit ratio ke liye isi formula ko h ke liye hal karo. AMAT = hit time + miss rate × miss penalty.' },
    { t: 'check', id: 'm7c', q: { type: 'mcq', q: 'Tc = 5 ns, Tm = 50 ns, h = 0.95, hierarchical. The average access time is:', options: ['5 ns', '7.25 ns', '7.5 ns', '50 ns'], answer: 2, explain: '5 + 0.05 × 50 = 7.5.' } }
  ] },
  { id: 'm8', title: '8. Multilevel caches', level: 3, blocks: [
    { t: 'p', text: 'Modern processors have two or three levels of cache: a small, very fast **L1** (often split into an instruction cache and a data cache) on each core, a larger **L2**, and often a shared **L3**. An L1 miss looks in L2, and an L2 miss goes to main memory. A miss rate measured at one level for the accesses that reach that level is its **local** miss rate; the fraction of **all** CPU accesses that miss in every cache is the **global** miss rate, the product of the local rates.' },
    { t: 'formula', name: 'Two-level average time', html: 'AMAT = t<sub>1</sub> + m<sub>1</sub> × (t<sub>2</sub> + m<sub>2</sub> × T<sub>m</sub>); &nbsp; global miss rate = m<sub>1</sub> × m<sub>2</sub>', vars: [['t₁, t₂', 'hit times of L1 and L2'], ['m₁, m₂', 'local miss rates']] },
    { t: 'example', n: '8.1', level: 2, title: 'Adding an L2 cache',
      engine: { fn: 'amat2', args: [1, 0.05, 10, 0.2, 100], expect: { amat: 2.5, globalMiss: 0.01, withoutL2: 6 } },
      problem: 'L1 hit time 1 cycle, L1 miss rate 5 percent; L2 hit time 10 cycles, local miss rate 20 percent; memory 100 cycles. Find the AMAT with and without the L2, and the global miss rate.',
      steps: ['Time of an L1 miss = 10 + 0.2 × 100 = 30 cycles.', 'AMAT = 1 + 0.05 × 30 = 2.5 cycles.', 'Without L2: 1 + 0.05 × 100 = 6 cycles.', 'Global miss rate = 0.05 × 0.2 = 0.01 (1 percent).'],
      answer: 'AMAT 2.5 (6 without L2); global miss 1 percent', verify: 'The L2 cuts the average time by more than half ✓.' },
    { t: 'example', n: '8.2', level: 3, title: 'Another two-level system',
      engine: { fn: 'amat2', args: [2, 0.1, 15, 0.25, 200], expect: { amat: 8.5, l2Time: 65 } },
      problem: 'L1: 2 ns, miss rate 10 percent. L2: 15 ns, local miss rate 25 percent. Memory 200 ns. Find the AMAT.',
      steps: ['L1-miss time = 15 + 0.25 × 200 = 65 ns.', 'AMAT = 2 + 0.1 × 65 = 8.5 ns.'],
      answer: '8.5 ns', verify: 'Global miss rate 0.025, so only 2.5 percent of accesses reach memory ✓.' },
    { t: 'callout', kind: 'analogy', text: 'An L2 cache is like a cupboard in the same room as your desk. Checking it is slower than looking on the desk, but much faster than going to the library. Most things not on the desk are found in the cupboard, so trips to the library become rare.' },
    { t: 'p', text: 'The trick in two-level questions is to treat L2 plus memory as one “slow memory” behind L1. Its time is t₂ + m₂·Tm, and then the usual formula gives AMAT = t₁ + m₁ × (that time). Be careful whether a question gives the **local** or the **global** miss rate of L2: if it gives the global rate g, the local rate is g ÷ m₁.' },
    { t: 'callout', kind: 'tip', text: 'Sanity check: the two-level AMAT must lie between t₁ and the AMAT without L2. In Example 8.1, 1 < 2.5 < 6, as expected.' },
    { t: 'hinglish', text: 'L1 chhota aur sabse tez, L2 bada, L3 aksar sab cores ke beech shared. AMAT = t1 + m1 × (t2 + m2 × Tm). Local miss rate ek level ka, global = m1 × m2 (kitne access memory tak pahunche).' },
    { t: 'check', id: 'm8c', q: { type: 'mcq', q: 'L1 local miss rate 4 percent and L2 local miss rate 25 percent. The global miss rate is:', options: ['29 percent', '1 percent', '4 percent', '21 percent'], answer: 1, explain: '0.04 × 0.25 = 0.01.' } }
  ] },
  { id: 'm9', title: '9. Direct mapping', level: 2, blocks: [
    { t: 'p', text: 'Main memory and cache are divided into **blocks** of the same size. A **mapping** function says where a memory block may be placed. In **direct mapping** each block has exactly **one** possible line: **line = block number mod number of lines**. The address is split into three fields: **offset** (which byte in the block), **line** or **index** (which line), and **tag** (which of the many blocks that share the line is there). Each line stores its tag and a **valid bit**; a hit means the stored tag equals the address tag and the line is valid.' },
    { t: 'formula', name: 'Address split', html: 'offset = log<sub>2</sub>(block size); &nbsp; lines = cache size ÷ block size; &nbsp; index = log<sub>2</sub>(lines); &nbsp; tag = address bits − index − offset', vars: [['block number', '⌊address ÷ block size⌋']] },
    { t: 'svg', title: 'Direct-mapped lookup', svg: dmSvg, caption: 'Simple and cheap (one comparator), but two busy blocks that share a line keep evicting each other.' },
    { t: 'example', n: '9.1', level: 1, title: 'Field sizes',
      engine: { fn: 'cacheSplit', args: [{ memBytes: 65536, cacheBytes: 2048, blockBytes: 16, ways: 1 }], expect: { lines: 128, offset: 4, index: 7, tag: 5 } },
      problem: 'Main memory 64 KB (byte addressed), cache 2 KB, blocks of 16 bytes, direct mapped. Find the tag, line and offset bits.',
      steps: ['Address bits = log₂ 65,536 = 16.', 'Offset = log₂ 16 = 4.', 'Lines = 2048 ÷ 16 = 128 → index 7.', 'Tag = 16 − 7 − 4 = 5.'],
      answer: 'Tag 5, line 7, offset 4', verify: '5 + 7 + 4 = 16 ✓.' },
    { t: 'example', n: '9.2', level: 2, title: 'Where does an address go?',
      engine: { fn: 'cacheMap', args: ['0x1A2B', { addrBits: 16, cacheBytes: 2048, blockBytes: 16, ways: 1 }], expect: { block: 418, index: 34, tag: 3, offset: 11 } },
      problem: 'In the cache of Example 9.1, which line holds address 1A2B (hex), with what tag and offset?',
      steps: ['Binary: 0001 1010 0010 1011.', 'Tag = first 5 bits 00011 = 3.', 'Line = next 7 bits 0100010 = 34.', 'Offset = last 4 bits 1011 = 11.'],
      answer: 'Line 34, tag 3, offset 11', verify: 'Block = 0x1A2B ÷ 16 = 418, and 418 mod 128 = 34 ✓.' },
    { t: 'example', n: '9.3', level: 2, title: 'A 32-bit address',
      engine: { fn: 'cacheSplit', args: [{ addrBits: 32, cacheBytes: 16384, blockBytes: 16, ways: 1 }], expect: { lines: 1024, index: 10, tag: 18 } },
      problem: '32-bit addresses, a direct-mapped cache of 1024 lines with 16-byte blocks. How many tag bits?',
      steps: ['Offset 4; index log₂ 1024 = 10.', 'Tag = 32 − 10 − 4 = 18.'],
      answer: '18 tag bits', verify: 'Cache = 1024 × 16 = 16 KB ✓.' },
    { t: 'example', n: '9.4', level: 3, title: 'Size of the tag memory',
      engine: { fn: 'tagDirectory', args: [{ addrBits: 32, cacheBytes: 65536, blockBytes: 16, ways: 1 }, 2], expect: { tagBits: 16, perLine: 18, totalBits: 73728 } },
      problem: 'A 64 KB direct-mapped cache with 16-byte blocks and 32-bit addresses keeps a valid bit and a dirty bit with each tag. How many bits of tag memory are needed?',
      steps: ['Lines = 65,536 ÷ 16 = 4096 → index 12; offset 4; tag = 32 − 12 − 4 = 16.', 'Per line: 16 + 2 = 18 bits.', 'Total = 4096 × 18 = 73,728 bits (9 KB).'],
      answer: '73,728 bits', verify: 'Overhead is 9 KB on top of 64 KB of data ✓.' },
    { t: 'callout', kind: 'analogy', text: 'Direct mapping is like a hostel where your room number is fixed by the last digits of your roll number. Roll numbers 101, 201 and 301 all get room 01. Finding someone is quick (go to one room and check the name on the door, which is the tag), but if two friends with the same last digits both live there, they keep pushing each other out.' },
    { t: 'p', text: 'To find the line by hand without binary, divide: block = ⌊address ÷ block size⌋, line = block mod number of lines, tag = ⌊block ÷ number of lines⌋, offset = address mod block size. Writing the address in binary and cutting it into fields gives exactly the same numbers, as Example 9.2 checks. Use whichever is faster in the exam.' },
    { t: 'callout', kind: 'warn', text: 'Check whether memory is byte-addressed or word-addressed. If addresses name words of 4 bytes, a 16-byte block holds 4 addresses and the offset is 2 bits, not 4. All the formulas work in the unit that the address counts.' },
    { t: 'hinglish', text: 'Direct mapping mein har block ki ek hi line: line = block mod lines. Address = tag | line | offset. Offset = log₂ block size, line = log₂ lines, tag = baaki. Ek comparator kaafi, par ek line par lade blocks conflict miss dete hain.' },
    { t: 'check', id: 'm9c', q: { type: 'mcq', q: 'In a direct-mapped cache with 16 lines, block 37 goes to line:', options: ['2', '5', '16', '37'], answer: 1, explain: '37 mod 16 = 5.' } }
  ] },
  { id: 'm10', title: '10. Fully associative and set-associative mapping', level: 3, blocks: [
    { t: 'p', text: 'In **fully associative** mapping a block may go in **any** line. The address has only **tag** and **offset**; on every access the tag is compared with **all** stored tags at once, which needs one comparator per line (an associative memory). There are no conflict misses, but the hardware is costly, so it suits only small caches such as a TLB.' },
    { t: 'p', text: '**k-way set-associative** mapping is the compromise. The lines are grouped into **sets** of k lines; a block goes to **set = block mod number of sets**, and may use any of the k lines of that set. The address is **tag | set | offset**, and k comparators check the set. Direct mapping is **1-way**; fully associative is **one set** containing all lines. More ways means fewer conflict misses but more comparators, longer tags and a slower hit.' },
    { t: 'svg', title: 'A 4-way set', svg: saSvg, caption: 'The index now names a set, not a line, so the index has fewer bits and the tag has more.' },
    { t: 'example', n: '10.1', level: 2, title: '4-way set associative',
      engine: { fn: 'cacheSplit', args: [{ memBytes: 65536, cacheBytes: 2048, blockBytes: 16, ways: 4 }], expect: { sets: 32, index: 5, tag: 7 } },
      problem: 'The cache of Example 9.1 is made 4-way set associative. Find the field sizes.',
      steps: ['Lines = 128; sets = 128 ÷ 4 = 32 → set field 5 bits.', 'Offset 4; tag = 16 − 5 − 4 = 7.'],
      answer: 'Tag 7, set 5, offset 4', verify: 'Two more tag bits than direct mapping, because there are 4 times fewer sets ✓.' },
    { t: 'example', n: '10.2', level: 1, title: 'Fully associative',
      engine: { fn: 'cacheSplit', args: [{ memBytes: 65536, cacheBytes: 2048, blockBytes: 16, ways: 0 }], expect: { sets: 1, index: 0, tag: 12 } },
      problem: 'The same cache made fully associative: find the field sizes.',
      steps: ['One set; no index field.', 'Offset 4; tag = 16 − 4 = 12.'],
      answer: 'Tag 12, offset 4', verify: '128 comparators of 12 bits are needed ✓.' },
    { t: 'example', n: '10.3', level: 2, title: 'Which set?',
      engine: { fn: 'cacheMap', args: [1000, { addrBits: 16, cacheBytes: 2048, blockBytes: 16, ways: 4 }], expect: { block: 62, index: 30, tag: 1, offset: 8 } },
      problem: 'In the 4-way cache of Example 10.1, which set holds byte address 1000, and with what tag?',
      steps: ['Block = ⌊1000 ÷ 16⌋ = 62; offset = 1000 mod 16 = 8.', 'Set = 62 mod 32 = 30.', 'Tag = ⌊62 ÷ 32⌋ = 1.'],
      answer: 'Set 30, tag 1, offset 8', verify: 'Binary 0000001 | 11110 | 1000 ✓.' },
    { t: 'example', n: '10.4', level: 3, title: 'Tag memory and comparators',
      engine: { fn: 'tagDirectory', args: [{ addrBits: 32, cacheBytes: 65536, blockBytes: 16, ways: 4 }, 1], expect: { tagBits: 18, totalBits: 77824, comparators: 4 } },
      problem: 'A 64 KB, 4-way set-associative cache with 16-byte blocks and 32-bit addresses stores a valid bit with each tag. Find the tag bits, the tag memory and the number of comparators.',
      steps: ['Lines 4096; sets 1024 → set field 10; offset 4; tag 32 − 14 = 18.', 'Tag memory = 4096 × (18 + 1) = 77,824 bits.', 'Comparators = 4 (one per way), each 18 bits wide.'],
      answer: 'Tag 18; 77,824 bits; 4 comparators', verify: 'Direct mapping needed 16-bit tags and 1 comparator ✓.' },
    { t: 'table', title: 'Three mapping methods', head: ['', 'Direct', 'k-way set associative', 'Fully associative'], rows: [['A block can go in', 'one line', 'any of k lines in one set', 'any line'], ['Address fields', 'tag, line, offset', 'tag, set, offset', 'tag, offset'], ['Comparators', '1', 'k', 'one per line'], ['Conflict misses', 'most', 'fewer', 'none'], ['Replacement policy needed', 'no', 'yes', 'yes']] },
    { t: 'callout', kind: 'analogy', text: 'Set-associative mapping is like a hostel where your roll number fixes your floor, but on that floor you may take any of the 4 rooms. Finding you means checking four doors, not one, but two friends with the same floor number can now live there together.' },
    { t: 'p', text: 'Each doubling of the ways halves the number of sets, so the set field loses one bit and the tag gains one. From direct mapped to 2-way to 4-way, the tag grows by one bit each time, until fully associative mapping, where the whole block number is the tag. The comparators grow from 1 to k to one per line, which is why large caches are rarely fully associative.' },
    { t: 'callout', kind: 'tip', text: 'For the tag-memory question, total bits = number of lines × (tag bits + valid bit + any dirty or LRU bits). The number of lines is the same for every mapping; only the tag width changes.' },
    { t: 'hinglish', text: 'Fully associative: block kahin bhi; address = tag | offset; har line ka comparator, mehenga. k-way set associative: set = block mod sets, set ki k lines mein kahin bhi; address = tag | set | offset; k comparators. Direct = 1-way, fully = ek set.' },
    { t: 'check', id: 'm10c', q: { type: 'mcq', q: 'A cache has 64 lines and is 4-way set associative. The number of sets is:', options: ['4', '16', '64', '256'], answer: 1, explain: '64 ÷ 4 = 16.' } }
  ] },
  { id: 'm11', title: '11. Replacement policies and tracing a cache', level: 3, blocks: [
    { t: 'p', text: 'When a block must enter a full set (or a full fully associative cache), a **replacement policy** chooses the victim. A direct-mapped cache needs **no** policy, because each block has only one place. The common policies are **LRU** (least recently used: evict the block unused for the longest time), **FIFO** (evict the block that came in first), **LFU** (least frequently used), **random**, and **optimal** (evict the block whose next use is furthest in the future; best possible, but it needs the future, so it is only a yardstick). LRU usually performs best in practice; for 2 ways a single bit per set is enough to track it.' },
    { t: 'steps', title: 'Method: trace a reference string', items: ['Find the set of each block: block mod number of sets (direct: mod lines; fully associative: one set).', 'Go through the references in order. If the block is in its set: hit (for LRU, mark it most recent).', 'If not: miss. If the set has a free line, put it there; otherwise evict by the policy.', 'Count hits; hit ratio = hits ÷ references.'] },
    { t: 'example', n: '11.1', level: 2, title: 'Direct mapped',
      engine: { fn: 'cacheSim', args: ['0 8 0 6 8', 4, 1], expect: { hits: 0, misses: 5, pattern: 'MMMMM' } },
      problem: 'A cache of 4 one-block lines, direct mapped. Trace block references 0, 8, 0, 6, 8.',
      steps: ['0 → line 0: miss. 8 → line 0: miss, evicts 0.', '0 → line 0: miss, evicts 8. 6 → line 2: miss.', '8 → line 0: miss, evicts 0.'],
      answer: '5 misses, 0 hits', verify: 'Blocks 0 and 8 both map to line 0 and keep evicting each other (conflict misses) ✓.' },
    { t: 'example', n: '11.2', level: 2, title: '2-way set associative, LRU',
      engine: { fn: 'cacheSim', args: ['0 8 0 6 8', 4, 2, 'LRU'], expect: { hits: 1, misses: 4, pattern: 'MMHMM' } },
      problem: 'The same 4 lines as 2 sets of 2, LRU. Trace 0, 8, 0, 6, 8.',
      steps: ['All five blocks are even, so all go to set 0.', '0 miss; 8 miss (set full: 0, 8); 0 hit (0 now most recent).', '6 miss: evict LRU 8 → {0, 6}. 8 miss: evict LRU 0 → {6, 8}.'],
      answer: '4 misses, 1 hit', verify: 'One hit better than direct mapping ✓.' },
    { t: 'example', n: '11.3', level: 2, title: 'Fully associative, LRU',
      engine: { fn: 'cacheSim', args: ['0 8 0 6 8', 4, 4, 'LRU'], expect: { hits: 2, misses: 3, compulsory: 3 } },
      problem: 'The same 4 lines, fully associative, LRU. Trace 0, 8, 0, 6, 8.',
      steps: ['0, 8 miss; 0 hit; 6 miss (a free line remains); 8 hit.', 'Only the three first-time (compulsory) misses remain.'],
      answer: '3 misses, 2 hits', verify: 'More associativity removed the conflict misses ✓.' },
    { t: 'example', n: '11.4', level: 3, title: 'LRU and FIFO compared',
      engine: { fn: 'cacheSim', args: ['7 0 1 2 0 3 0 4', 4, 4, 'LRU'], expect: { hits: 2, final: [[3, 0, 4, 2]] } },
      problem: 'A 4-line fully associative cache gets blocks 7, 0, 1, 2, 0, 3, 0, 4. Show the final contents with LRU and with FIFO.',
      steps: ['7, 0, 1, 2 fill the cache; 0 hits.', 'LRU: 3 evicts 7 (least recent); 0 hits; 4 evicts 1 → {3, 0, 4, 2}.', 'FIFO: 3 evicts 7 (oldest); 0 hits; 4 evicts 0 (the next oldest, even though it was just used) → {3, 4, 1, 2}.'],
      answer: 'LRU: 3, 0, 4, 2; FIFO: 3, 4, 1, 2', verify: 'Both give 2 hits here, but FIFO threw out the busy block 0 ✓.' },
    { t: 'example', n: '11.5', level: 3, title: 'A longer string',
      engine: { fn: 'cacheSim', args: ['1 2 3 4 1 2 5 1 2 3 4 5', 3, 3, 'FIFO'], expect: { hits: 3 } },
      problem: 'A fully associative cache with 3 lines uses FIFO for the blocks 1 2 3 4 1 2 5 1 2 3 4 5. How many hits?',
      steps: ['1 2 3 miss; 4 evicts 1; 1 evicts 2; 2 evicts 3; 5 evicts 4.', '1 hit, 2 hit; 3 evicts 1; 4 evicts 2; 5 hit.'],
      answer: '3 hits (9 misses)', verify: 'This is the same string that shows Belady’s anomaly in page replacement (OS.4) ✓.' },
    { t: 'callout', kind: 'analogy', text: 'LRU is like clearing your desk by removing the book you have not opened for the longest time. FIFO removes the book that came onto the desk first, even if you opened it a minute ago. Optimal removes the book you will need furthest in the future, which only a fortune-teller could do.' },
    { t: 'p', text: 'When tracing by hand, draw one column per set and write the blocks in it as they arrive; for LRU, move a block to the “most recent” end each time it is used, and evict from the other end. Count compulsory misses separately: they are the first appearance of each block, and no policy can avoid them. The remaining misses are what the mapping and the policy decide.' },
    { t: 'callout', kind: 'warn', text: 'Replacement only happens inside a set. In a 2-way cache a block can never evict a block of another set, even if that one is older. Find the set first, then apply the policy within it.' },
    { t: 'hinglish', text: 'Set bhara ho to replacement policy victim chunti hai: LRU (sabse purana use hua), FIFO (sabse pehle aaya), LFU, random, optimal (bhavishya dekhkar, sirf tulna ke liye). Direct mapped mein policy ki zaroorat nahi. Trace karte samay har block ka set nikaalo, hit/miss likho.' },
    { t: 'check', id: 'm11c', q: { type: 'mcq', q: 'Which cache never needs a replacement policy?', options: ['fully associative', 'direct mapped', '2-way set associative', '4-way set associative'], answer: 1, explain: 'Each block has only one possible line.' } }
  ] },
  { id: 'm12', title: '12. Write policies and cache coherence', level: 2, blocks: [
    { t: 'p', text: 'Reads are easy; writes need a rule, because a written block has two copies. In **write-through**, every write updates the cache **and** main memory at once: memory is always current, which is simple and safe, but every write costs memory traffic (a **write buffer** hides much of the delay). In **write-back** (copy-back), a write updates only the cache and sets the block’s **dirty bit**; memory is written only when a dirty block is **replaced**. This saves traffic when a block is written many times, but a replacement may cost two memory transfers.' },
    { t: 'p', text: 'On a **write miss**, **write-allocate** (fetch on write) first loads the block into the cache and then writes it; this usually goes with write-back. **No-write-allocate** (write around) writes straight to memory without loading the block; this usually goes with write-through.' },
    { t: 'svg', title: 'Two write policies', svg: wpSvg, caption: 'The dirty bit tells write-back which blocks must be copied to memory before they are evicted.' },
    { t: 'example', n: '12.1', level: 3, title: 'Write-through average time',
      engine: { fn: 'writeThroughTime', args: [0.8, 0.9, 10, 100], expect: { read: 20, write: 100, tavg: 36 } },
      problem: '80 percent of accesses are reads. Reads use the hierarchical model with h = 0.9, Tc = 10 ns, Tm = 100 ns. With write-through and no write buffer, each write takes Tm. Find the average access time.',
      steps: ['Average read = 10 + 0.1 × 100 = 20 ns.', 'Each write = 100 ns.', 'Average = 0.8 × 20 + 0.2 × 100 = 16 + 20 = 36 ns.'],
      answer: '36 ns', verify: 'Writes are only 20 percent of accesses but over half the time, which is why write buffers exist ✓.' },
    { t: 'example', n: '12.2', level: 3, title: 'Write-back with dirty blocks',
      engine: { fn: 'writeBackTime', args: [0.9, 10, 100, 0.3], expect: { missPenalty: 130, tavg: 23 } },
      problem: 'Write-back cache: h = 0.9, Tc = 10 ns, Tm = 100 ns. On 30 percent of misses the evicted block is dirty and must be written back first. Find the average access time.',
      steps: ['Average miss penalty = 100 + 0.3 × 100 = 130 ns (a dirty miss needs two transfers).', 'Average = 10 + 0.1 × 130 = 23 ns.'],
      answer: '23 ns', verify: 'With no dirty blocks it would be 20 ns, as in Example 7.1 ✓.' },
    { t: 'p', text: 'In a **multiprocessor** each core has its own cache, so one variable may have several copies; if one core writes, the others hold stale data. Keeping copies consistent is **cache coherence**. Hardware does this with **snooping** protocols on a shared bus (each cache watches the bus and invalidates or updates its copy) or with **directory** protocols. A common snooping protocol is **MESI**, named after its four line states: Modified, Exclusive, Shared, Invalid.' },
    { t: 'callout', kind: 'analogy', text: 'Write-through is like updating a shared register book every time you change your notes: the book is always correct but you walk to it often. Write-back is like changing only your notes and marking the page with a sticker; you copy it into the book only when you hand the notes back.' },
    { t: 'p', text: 'Write-through caches are simpler and keep memory consistent, which helps with I/O devices that read memory directly (DMA). Write-back caches cut memory traffic, which matters most in multicore chips where the bus is shared. Most modern processors use write-back with write-allocate for their data caches, and use a write buffer when write-through is chosen.' },
    { t: 'callout', kind: 'warn', text: 'Coherence is not the same as consistency between cache and main memory in a single-processor system. Coherence is about several caches holding copies of the same block; write-through alone does not solve it, because the other caches still hold old copies until they are invalidated or updated.' },
    { t: 'hinglish', text: 'Write-through: har write cache aur memory dono mein; memory hamesha sahi, par traffic zyada. Write-back: sirf cache mein, dirty bit lagao; block hatate samay memory mein likho. Write miss par write-allocate (block laao) ya no-write-allocate (seedha memory). Multicore mein cache coherence: snooping, MESI.' },
    { t: 'check', id: 'm12c', q: { type: 'mcq', q: 'A dirty bit is needed in a:', options: ['write-through cache', 'write-back cache', 'ROM', 'direct-mapped cache only'], answer: 1, explain: 'It marks blocks changed only in the cache.' } }
  ] },
  { id: 'm13', title: '13. Virtual memory, associative memory and the full picture', level: 2, blocks: [
    { t: 'p', text: '**Virtual memory** applies the same idea one level lower: main memory acts as a cache for the disk. Programs use **logical (virtual) addresses**; the **MMU** translates them to physical addresses through a **page table**, and a **TLB** (translation lookaside buffer), a small fully associative cache, keeps recent translations. A missing page causes a **page fault**, handled by the operating system. The details (paging, TLB access time, page replacement) are in the Operating Systems chapter OS.4.' },
    { t: 'table', title: 'Cache and virtual memory compared', head: ['', 'Cache', 'Virtual memory'], rows: [['Sits between', 'CPU and main memory', 'main memory and disk'], ['Unit', 'block (line), tens of bytes', 'page, a few KB'], ['Miss handled by', 'hardware', 'operating system (page fault)'], ['Miss penalty', 'tens to hundreds of cycles', 'millions of cycles'], ['Placement', 'direct, set or fully associative', 'fully associative (any frame)'], ['Writes', 'write-through or write-back', 'always write-back (dirty bit)']] },
    { t: 'p', text: '**Associative memory**, also called **content-addressable memory (CAM)**, is searched by **content** rather than by address: a key is compared with every stored word in parallel, and matching words are flagged in a match register. It is fast for searching but expensive, which is why it is used only for small structures such as TLBs and fully associative cache tags.' },
    { t: 'example', n: '13.1', level: 2, title: 'Address fields for a small cache',
      engine: { fn: 'cacheMap', args: [1012, { addrBits: 12, cacheBytes: 64, blockBytes: 4, ways: 1 }], expect: { tag: 15, index: 13, offset: 0, fields: '001111 | 1101 | 00' } },
      problem: 'A 12-bit address, a 64-byte direct-mapped cache with 4-byte blocks. Split the address 3F4 (hex, = 1012).',
      steps: ['Offset 2 bits; lines 16 → index 4 bits; tag 6 bits.', '3F4 = 0011 1111 0100 → 001111 | 1101 | 00.', 'Tag 15, line 13, offset 0.'],
      answer: 'Tag 15, line 13, offset 0', verify: 'Block 1012 ÷ 4 = 253; 253 mod 16 = 13 ✓.' },
    { t: 'example', n: '13.2', level: 1, title: 'Effect of the cache',
      engine: { fn: 'cacheTime', args: [0.95, 5, 50], expect: { tavg: 7.5, speedup: 6.666666667 } },
      problem: 'A cache of 5 ns in front of a 50 ns memory has a 95 percent hit ratio (hierarchical). How much faster is the memory system with the cache?',
      steps: ['Average = 5 + 0.05 × 50 = 7.5 ns.', 'Speed-up = 50 ÷ 7.5 ≈ 6.67.'],
      answer: 'About 6.7 times faster', verify: 'The system behaves almost like a 5 ns memory as big as main memory ✓.' },
    { t: 'callout', kind: 'analogy', text: 'Virtual memory is the cache idea one floor down: main memory is the desk and the disk is the library. The TLB is a small notebook of “which book is on which shelf”, kept close at hand so you do not have to look up the full catalogue each time.' },
    { t: 'p', text: 'The two systems use different words for similar ideas. A cache **block** corresponds to a **page**; a cache **miss** to a **page fault**; the **tag** to the **page number** in the page table. The big difference is the miss penalty: a page fault costs millions of cycles, so it is handled by software (the operating system) and placement is fully associative to keep faults as rare as possible.' },
    { t: 'callout', kind: 'tip', text: 'A typical exam chain: a CPU address goes to the TLB (associative) to get a physical address, which then goes to the cache (set associative) to get the data. Each step has its own hit ratio and time; OS.4 covers the TLB step and this chapter covers the cache step.' },
    { t: 'hinglish', text: 'Virtual memory mein main memory disk ka cache ban jaati hai: page, page table, MMU, TLB aur page fault (OS sambhalta hai; vistar OS.4 mein). Associative memory (CAM) content se dhoondhti hai, sab words se ek saath tulna; TLB aur fully associative cache tags mein use hoti hai.' },
    { t: 'check', id: 'm13c', q: { type: 'mcq', q: 'Content-addressable memory is searched by:', options: ['address', 'content', 'page number only', 'sequential order'], answer: 1, explain: 'A key is matched against all words in parallel.' } },
    { t: 'lab', lab: 'memorg', name: 'Memory organization lab', text: 'Chip lines, building memory from chips, interleaving, average access time, the hit ratio needed, two-level caches, address splitting and a cache simulator with LRU or FIFO.' },
    { t: 'lab', lab: 'cache', name: 'Cache mapping & CPU performance', text: 'Tag, index and offset split for any cache and the effective memory access time.' }
  ] }
  ],
  exam: {
    prelims: ['Memory hierarchy and characteristics; access methods', 'SRAM vs DRAM, refresh; ROM, PROM, EPROM, EEPROM, flash', 'Chip address and data lines; building memory from chips; decoders', 'Low-order and high-order interleaving', 'Locality of reference; hit ratio; the three Cs', 'Average access time: simultaneous and hierarchical; hit ratio needed; miss penalty', 'Multilevel caches; local and global miss rates', 'Direct mapping: tag, line, offset; tag memory', 'Fully associative and set-associative mapping; comparators', 'Replacement policies (LRU, FIFO, LFU, random, optimal); tracing hits and misses', 'Write-through, write-back, write-allocate; dirty bit; cache coherence', 'Virtual memory link, TLB, associative memory'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this topic is available in this project’s verified sources, so none is shown as a PYQ. Cache memory, mapping, replacement and write policies, interleaving and the virtual memory link are listed under memory organization in the STET and TRE Computer Science syllabi (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['Memory is arranged in a hierarchy: registers, cache, main memory, secondary, tertiary; lower is bigger, slower, cheaper.', 'SRAM (flip-flops, no refresh) is used for cache; DRAM (capacitors, refresh) for main memory; ROM family is non-volatile.', 'A W × w chip needs log₂ W address lines and w data lines.', 'Wider words: chips side by side; more words: rows of chips with a decoder on the high address bits.', 'Low-order interleaving puts consecutive addresses in different modules (module = A mod m).', 'Caches work because of temporal and spatial locality; misses are compulsory, capacity or conflict.', 'Simultaneous T = hTc + (1 − h)Tm; hierarchical T = Tc + (1 − h)Tm.', 'AMAT = hit time + miss rate × miss penalty; two levels: t1 + m1(t2 + m2·Tm).', 'Offset = log₂ block; index = log₂ lines (direct) or log₂ sets (set associative); tag = the rest.', 'Direct = 1-way; fully associative = 1 set; k-way needs k comparators.', 'LRU evicts the least recently used block; direct mapping needs no policy.', 'Write-through updates memory on every write; write-back uses a dirty bit.', 'Virtual memory makes main memory a cache for disk; the TLB is a small associative cache of translations.'],
    dates: [],
    terms: [['Hit ratio', 'hits ÷ total accesses'], ['Miss penalty', 'time to bring a block in on a miss'], ['Block (line)', 'unit moved between cache and memory'], ['Tag', 'high address bits stored to identify the block in a line'], ['Valid bit', 'shows that a line holds real data'], ['Dirty bit', 'shows that a line was changed (write-back)'], ['Set', 'group of k lines in a k-way cache'], ['Interleaving', 'spreading addresses over parallel modules'], ['Refresh', 'rewriting DRAM rows before the charge leaks'], ['Coherence', 'keeping several cached copies consistent'], ['CAM', 'content-addressable (associative) memory'], ['AMAT', 'average memory access time']],
    memory: ['Down the pyramid: bigger, slower, cheaper.', 'SRAM = Speed (cache); DRAM = Dense (main memory).', 'Lines W × w: log W address, w data.', 'Low-order: A mod m.', 'Hier: Tc + (1 − h)Tm.', 'T | I | O: tag, index, offset.', 'Direct needs no policy; write-back needs a dirty bit.']
  },
  formulaSheet: [['Chip lines', 'address = log₂ W, data = w'], ['Chips', '(W ÷ chip words) × (w ÷ chip width)'], ['Decoder inputs', 'log₂ W − log₂ chip words'], ['Low-order module', 'A mod m'], ['Hit ratio', 'hits ÷ accesses'], ['Simultaneous', 'h·Tc + (1 − h)·Tm'], ['Hierarchical', 'Tc + (1 − h)·Tm'], ['AMAT', 'hit time + miss rate × penalty'], ['Two-level', 't1 + m1(t2 + m2·Tm)'], ['Offset bits', 'log₂ block size'], ['Index bits', 'log₂ lines or log₂ sets'], ['Tag bits', 'address − index − offset'], ['Tag memory', 'lines × (tag + valid + dirty …)']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'Which memory is the fastest?', options: ['cache', 'registers', 'main memory', 'SSD'], answer: 1, explain: 'Registers are inside the CPU.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'Cache memory is usually built from:', options: ['DRAM', 'SRAM', 'flash', 'magnetic disk'], answer: 1, explain: 'SRAM is faster and needs no refresh.', label: 'AI-generated practice' },
    { id: 'q3', type: 'mcq', difficulty: 'E', q: 'EPROM is erased by:', options: ['electricity, byte by byte', 'ultraviolet light', 'it cannot be erased', 'magnetism'], answer: 1, explain: 'Through a quartz window.', label: 'AI-generated practice' },
    { id: 'q4', type: 'mcq', difficulty: 'E', q: 'Tape is an example of which access method?', options: ['random', 'sequential', 'direct', 'associative'], answer: 1, explain: 'Data is read in order.', label: 'AI-generated practice' },
    { id: 'q5', type: 'mcq', difficulty: 'E', q: 'A 512 × 8 chip needs how many address lines?', options: ['8', '9', '10', '512'], answer: 1, explain: '2⁹ = 512.', label: 'AI-generated practice', engine: { fn: 'chipLines', args: [512, 8], expect: { addressLines: 9 } } },
    { id: 'q6', type: 'mcq', difficulty: 'M', q: 'A 16K × 4 chip has a capacity of:', options: ['8 KB', '16 KB', '64 KB', '4 KB'], answer: 0, explain: '16K × 4 bits = 64K bits = 8 KB.', label: 'AI-generated practice', engine: { fn: 'chipLines', args: ['16K', 4], expect: { capacityBytes: 8192 } } },
    { id: 'q7', type: 'mcq', difficulty: 'M', q: 'How many 1K × 4 chips make a 4K × 8 memory?', options: ['4', '8', '16', '32'], answer: 1, explain: '4 rows × 2 per row.', label: 'AI-generated practice', engine: { fn: 'memChips', args: ['4K', 8, '1K', 4], expect: { chips: 8 } } },
    { id: 'q8', type: 'mcq', difficulty: 'M', q: 'A 32K × 8 memory from 4K × 8 chips needs a decoder of size:', options: ['2 × 4', '3 × 8', '4 × 16', '5 × 32'], answer: 1, explain: '15 − 12 = 3 inputs.', label: 'AI-generated practice', engine: { fn: 'memChips', args: ['32K', 8, '4K', 8], expect: { decoder: '3 × 8' } } },
    { id: 'q9', type: 'mcq', difficulty: 'M', q: 'With 4-way low-order interleaving, address 26 is in module:', options: ['0', '1', '2', '6'], answer: 2, explain: '26 mod 4 = 2.', label: 'AI-generated practice', engine: { fn: 'interleave', args: [26, 4, 'low'], expect: { module: 2 } } },
    { id: 'q10', type: 'mcq', difficulty: 'M', q: 'A 64-word memory has 4 high-order interleaved modules. Address 50 is in module:', options: ['0', '1', '2', '3'], answer: 3, explain: '⌊50 ÷ 16⌋ = 3.', label: 'AI-generated practice', engine: { fn: 'interleave', args: [50, 4, 'high', 64], expect: { module: 3 } } },
    { id: 'q11', type: 'mcq', difficulty: 'M', q: 'Reading 16 consecutive words with 50 ns accesses from 8-way low-order interleaved memory (full overlap) takes:', options: ['800 ns', '400 ns', '100 ns', '50 ns'], answer: 2, explain: '⌈16 ÷ 8⌉ × 50 = 100.', label: 'AI-generated practice', engine: { fn: 'interleaveTime', args: [16, 8, 50], expect: { with: 100 } } },
    { id: 'q12', type: 'mcq', difficulty: 'E', q: 'Repeatedly using a loop counter shows:', options: ['spatial locality', 'temporal locality', 'no locality', 'thrashing'], answer: 1, explain: 'The same item is reused soon.', label: 'AI-generated practice' },
    { id: 'q13', type: 'mcq', difficulty: 'E', q: 'Out of 500 accesses, 400 are hits. The miss ratio is:', options: ['0.8', '0.2', '0.4', '100'], answer: 1, explain: '100 ÷ 500.', label: 'AI-generated practice', engine: { fn: 'hitRatio', args: [400, 500], expect: { miss: 0.2 } } },
    { id: 'q14', type: 'mcq', difficulty: 'M', q: 'A miss on the very first use of a block is a:', options: ['capacity miss', 'conflict miss', 'compulsory miss', 'coherence miss'], answer: 2, explain: 'Also called a cold miss.', label: 'AI-generated practice' },
    { id: 'q15', type: 'mcq', difficulty: 'M', q: 'Tc = 20 ns, Tm = 200 ns, h = 0.8, simultaneous access. The average access time is:', options: ['56 ns', '60 ns', '40 ns', '36 ns'], answer: 0, explain: '16 + 40.', label: 'AI-generated practice', engine: { fn: 'cacheTime', args: [0.8, 20, 200, 'simultaneous'], expect: { tavg: 56 } } },
    { id: 'q16', type: 'mcq', difficulty: 'M', q: 'Same values, hierarchical access. The average access time is:', options: ['56 ns', '60 ns', '76 ns', '44 ns'], answer: 1, explain: '20 + 0.2 × 200 = 60.', label: 'AI-generated practice', engine: { fn: 'cacheTime', args: [0.8, 20, 200], expect: { tavg: 60 } } },
    { id: 'q17', type: 'mcq', difficulty: 'H', q: 'Tc = 10 ns, Tm = 100 ns (hierarchical). For an average of 15 ns the hit ratio must be:', options: ['0.85', '0.9', '0.95', '0.99'], answer: 2, explain: '15 = 10 + (1 − h) × 100 → h = 0.95.', label: 'AI-generated practice', engine: { fn: 'hitRatioFor', args: [15, 10, 100], expect: { h: 0.95 } } },
    { id: 'q18', type: 'mcq', difficulty: 'M', q: 'Hit time 2 cycles, miss rate 10 percent, miss penalty 50 cycles. AMAT =', options: ['5 cycles', '7 cycles', '52 cycles', '6.8 cycles'], answer: 1, explain: '2 + 0.1 × 50.', label: 'AI-generated practice', engine: { fn: 'missPenalty', args: [2, 0.1, 5, 10], expect: { penalty: 50, amat: 7 } } },
    { id: 'q19', type: 'mcq', difficulty: 'H', q: 'L1 1 cycle, miss 10 percent; L2 8 cycles, local miss 50 percent; memory 100 cycles. AMAT =', options: ['5.8', '6.8', '11', '15'], answer: 1, explain: '1 + 0.1 × (8 + 50) = 6.8.', label: 'AI-generated practice', engine: { fn: 'amat2', args: [1, 0.1, 8, 0.5, 100], expect: { amat: 6.8 } } },
    { id: 'q20', type: 'mcq', difficulty: 'M', q: 'L1 local miss rate 10 percent, L2 local miss rate 20 percent. The global miss rate is:', options: ['30 percent', '2 percent', '10 percent', '20 percent'], answer: 1, explain: '0.1 × 0.2.', label: 'AI-generated practice', engine: { fn: 'amat2', args: [1, 0.1, 10, 0.2, 100], expect: { globalMiss: 0.02 } } },
    { id: 'q21', type: 'mcq', difficulty: 'E', q: 'Block size 32 bytes. The offset field needs:', options: ['4 bits', '5 bits', '6 bits', '32 bits'], answer: 1, explain: '2⁵ = 32.', label: 'AI-generated practice' },
    { id: 'q22', type: 'mcq', difficulty: 'M', q: '32-bit address, direct-mapped cache of 1024 lines of 16 bytes. Tag bits:', options: ['18', '20', '22', '16'], answer: 0, explain: '32 − 10 − 4.', label: 'AI-generated practice', engine: { fn: 'cacheSplit', args: [{ addrBits: 32, cacheBytes: 16384, blockBytes: 16, ways: 1 }], expect: { tag: 18 } } },
    { id: 'q23', type: 'mcq', difficulty: 'M', q: '32-bit address, 8 KB 2-way set-associative cache, 32-byte blocks. Set bits:', options: ['6', '7', '8', '13'], answer: 1, explain: '256 lines, 128 sets → 7.', label: 'AI-generated practice', engine: { fn: 'cacheSplit', args: [{ addrBits: 32, cacheBytes: 8192, blockBytes: 32, ways: 2 }], expect: { sets: 128, index: 7, tag: 20 } } },
    { id: 'q24', type: 'mcq', difficulty: 'M', q: 'Which mapping has no index field?', options: ['direct', 'fully associative', '2-way', '4-way'], answer: 1, explain: 'Any block can go in any line.', label: 'AI-generated practice' },
    { id: 'q25', type: 'mcq', difficulty: 'M', q: '16-bit address, fully associative 1 KB cache with 8-byte blocks. Tag bits:', options: ['10', '13', '7', '16'], answer: 1, explain: '16 − 3.', label: 'AI-generated practice', engine: { fn: 'cacheSplit', args: [{ addrBits: 16, cacheBytes: 1024, blockBytes: 8, ways: 0 }], expect: { tag: 13 } } },
    { id: 'q26', type: 'mcq', difficulty: 'H', q: '16-bit addresses, 2 KB direct-mapped cache, 16-byte blocks. Address 0x0F35 goes to line:', options: ['115', '51', '3', '15'], answer: 0, explain: 'Block 0xF3 = 243; 243 mod 128 = 115.', label: 'AI-generated practice', engine: { fn: 'cacheMap', args: ['0x0F35', { addrBits: 16, cacheBytes: 2048, blockBytes: 16, ways: 1 }], expect: { index: 115, tag: 1 } } },
    { id: 'q27', type: 'mcq', difficulty: 'H', q: 'In the same cache made 4-way, byte address 600 goes to set:', options: ['5', '37', '6', '18'], answer: 0, explain: 'Block 37; 37 mod 32 = 5.', label: 'AI-generated practice', engine: { fn: 'cacheMap', args: [600, { addrBits: 16, cacheBytes: 2048, blockBytes: 16, ways: 4 }], expect: { block: 37, index: 5 } } },
    { id: 'q28', type: 'mcq', difficulty: 'H', q: 'A 32 KB direct-mapped cache, 32-byte blocks, 32-bit addresses, 1 valid bit per line. Tag memory in bits:', options: ['17 × 1024', '18 × 1024', '17 × 512', '18 × 2048'], answer: 1, explain: '1024 lines; tag 32 − 10 − 5 = 17; per line 18.', label: 'AI-generated practice', engine: { fn: 'tagDirectory', args: [{ addrBits: 32, cacheBytes: 32768, blockBytes: 32, ways: 1 }, 1], expect: { perLine: 18, totalBits: 18432 } } },
    { id: 'q29', type: 'mcq', difficulty: 'M', q: 'An 8-way set-associative cache needs how many tag comparators?', options: ['1', '8', 'one per line', '3'], answer: 1, explain: 'One per way.', label: 'AI-generated practice' },
    { id: 'q30', type: 'mcq', difficulty: 'M', q: 'A direct-mapped cache of 4 lines gets blocks 0, 4, 0, 4. Number of hits:', options: ['0', '1', '2', '3'], answer: 0, explain: 'Both map to line 0.', label: 'AI-generated practice', engine: { fn: 'cacheSim', args: ['0 4 0 4', 4, 1], expect: { hits: 0 } } },
    { id: 'q31', type: 'mcq', difficulty: 'M', q: 'The same string with a 2-way set-associative cache of 4 lines (LRU). Number of hits:', options: ['0', '1', '2', '3'], answer: 2, explain: 'Both fit in set 0.', label: 'AI-generated practice', engine: { fn: 'cacheSim', args: ['0 4 0 4', 4, 2], expect: { hits: 2 } } },
    { id: 'q32', type: 'mcq', difficulty: 'H', q: 'A fully associative 3-line LRU cache gets 1 2 3 4 1 2 5 1 2 3 4 5. Number of misses:', options: ['8', '9', '10', '12'], answer: 2, explain: 'Only two hits (1 and 2 after 5).', label: 'AI-generated practice', engine: { fn: 'cacheSim', args: ['1 2 3 4 1 2 5 1 2 3 4 5', 3, 3, 'LRU'], expect: { misses: 10 } } },
    { id: 'q33', type: 'mcq', difficulty: 'E', q: 'Which replacement policy is used only as a benchmark?', options: ['LRU', 'FIFO', 'optimal', 'random'], answer: 2, explain: 'It needs the future.', label: 'AI-generated practice' },
    { id: 'q34', type: 'mcq', difficulty: 'E', q: 'In write-through, main memory is updated:', options: ['on every write', 'only on replacement', 'never', 'only on reads'], answer: 0, explain: 'Cache and memory are written together.', label: 'AI-generated practice' },
    { id: 'q35', type: 'mcq', difficulty: 'M', q: 'Write-allocate is usually paired with:', options: ['write-through', 'write-back', 'ROM', 'direct mapping only'], answer: 1, explain: 'The block is loaded, then written in the cache.', label: 'AI-generated practice' },
    { id: 'q36', type: 'mcq', difficulty: 'H', q: 'Write-back, h = 0.95, Tc = 5 ns, Tm = 100 ns, half of the misses evict a dirty block. Average access time:', options: ['10 ns', '12.5 ns', '15 ns', '7.5 ns'], answer: 1, explain: 'Penalty 150; 5 + 0.05 × 150 = 12.5.', label: 'AI-generated practice', engine: { fn: 'writeBackTime', args: [0.95, 5, 100, 0.5], expect: { tavg: 12.5 } } },
    { id: 'q37', type: 'mcq', difficulty: 'M', q: 'MESI is a protocol for:', options: ['page replacement', 'cache coherence', 'bus arbitration', 'DRAM refresh'], answer: 1, explain: 'Modified, Exclusive, Shared, Invalid.', label: 'AI-generated practice' },
    { id: 'q38', type: 'mcq', difficulty: 'E', q: 'The TLB is a kind of:', options: ['main memory', 'associative cache of address translations', 'ROM', 'disk buffer'], answer: 1, explain: 'It caches recent page-table entries.', label: 'AI-generated practice' },
    { id: 'q39', type: 'mcq', difficulty: 'M', q: 'A 4 ns cache with a 98 percent hit ratio in front of a 100 ns memory (hierarchical) gives an average of:', options: ['4 ns', '6 ns', '5.92 ns', '102 ns'], answer: 1, explain: '4 + 0.02 × 100.', label: 'AI-generated practice', engine: { fn: 'cacheTime', args: [0.98, 4, 100], expect: { tavg: 6 } } }
  ],
  flashcards: [
    { q: 'Hierarchy order?', a: 'Registers, cache, main memory, secondary, tertiary.' }, { q: 'SRAM vs DRAM?', a: 'SRAM: flip-flops, fast, cache. DRAM: capacitors, refresh, main memory.' },
    { q: 'EPROM vs EEPROM?', a: 'UV erase vs electrical erase.' }, { q: 'Chip W × w lines?', a: 'log₂ W address, w data.' },
    { q: 'Decoder inputs when building memory?', a: 'Total address bits − chip address bits.' }, { q: 'Low-order interleaving?', a: 'Module = address mod m; consecutive words in different modules.' },
    { q: 'Two localities?', a: 'Temporal (reuse soon) and spatial (nearby soon).' }, { q: 'Three Cs?', a: 'Compulsory, capacity, conflict misses.' },
    { q: 'Simultaneous Tavg?', a: 'h·Tc + (1 − h)·Tm.' }, { q: 'Hierarchical Tavg?', a: 'Tc + (1 − h)·Tm.' },
    { q: 'Two-level AMAT?', a: 't1 + m1(t2 + m2·Tm).' }, { q: 'Address split?', a: 'Tag | index (line or set) | offset.' },
    { q: 'Set of a block?', a: 'Block number mod number of sets.' }, { q: 'Comparators in k-way?', a: 'k.' },
    { q: 'LRU?', a: 'Evict the block unused for the longest time.' }, { q: 'Write-back?', a: 'Write cache only; dirty bit; memory on eviction.' },
    { q: 'Cache coherence?', a: 'Keeping copies in several caches consistent (snooping, MESI).' }, { q: 'CAM?', a: 'Associative memory searched by content; used in TLBs.' }
  ]
});
})();
