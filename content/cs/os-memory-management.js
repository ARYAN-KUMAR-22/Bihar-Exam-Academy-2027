/* FULL CHAPTER — Memory management and virtual memory: address binding, logical and physical addresses, the MMU,
   relocation and limit registers, swapping, contiguous allocation with fixed and variable partitions, first/best/
   worst/next fit, internal and external fragmentation and compaction, paging hardware and address translation, sizes
   of a paging system, the TLB and effective access time, hierarchical, hashed and inverted page tables, protection and
   shared pages, segmentation, virtual memory and demand paging, page faults and their cost, page replacement (FIFO,
   OPT, LRU and the clock approximations), Belady's anomaly, frame allocation, thrashing and the working-set model.
   Covers syllabus chapter OS.4 (STET Paper II and BPSC TRE CS units on operating systems: memory management and
   virtual memory).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("Memory management chapter") with app/js/engines.js. Practice questions are AI-generated
   (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { col = col || 'var(--ink2)'; var a = Math.atan2(y2 - y1, x2 - x1), h = 9;
  return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + col + '" stroke-width="1.6" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>' +
    '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + col + '"/>'; }
var HI = 'var(--accent-soft, #fde8c8)';

/* 1. MMU with relocation and limit registers */
var mmuSvg = (function () {
  var o = '<svg viewBox="0 0 680 262" role="img" aria-label="The CPU produces logical address 346. It is first compared with the limit register 12000: if it is not smaller, the hardware traps to the operating system with an addressing error. If it is smaller, it is added to the relocation register 14000, giving physical address 14346, which goes to memory." style="' + S + '">';
  o += t(340, 22, 'Memory-management unit: limit check, then relocation', { anchor: 'middle', bold: true, size: 14 });
  o += rect(20, 80, 80, 60, 'var(--surface2)', 6, 'var(--ink)') + t(60, 115, 'CPU', { anchor: 'middle', bold: true });
  o += arrow(100, 110, 170, 110) + t(135, 100, '346', { anchor: 'middle', mono: true }) + t(135, 132, 'logical', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += '<path d="M170,110 L205,75 L240,110 L205,145 Z" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.5"/>' + t(205, 114, '&lt;', { anchor: 'middle', bold: true, size: 16 });
  o += rect(160, 36, 90, 26, 'var(--surface2)', 4) + t(205, 54, 'limit 12000', { anchor: 'middle', size: 12, mono: true }) + arrow(205, 62, 205, 75);
  o += arrow(240, 110, 330, 110) + t(285, 100, 'yes', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += arrow(205, 145, 205, 195) + t(215, 175, 'no', { size: 11, fill: 'var(--ink2)' }) + rect(130, 195, 150, 32, HI, 4, 'var(--ink)') + t(205, 216, 'trap: address error', { anchor: 'middle', size: 12 });
  o += '<circle cx="350" cy="110" r="20" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.5"/>' + t(350, 116, '+', { anchor: 'middle', bold: true, size: 18 });
  o += rect(300, 36, 100, 26, 'var(--surface2)', 4) + t(350, 54, 'relocation 14000', { anchor: 'middle', size: 11, mono: true }) + arrow(350, 62, 350, 89);
  o += arrow(370, 110, 470, 110) + t(420, 100, '14346', { anchor: 'middle', mono: true }) + t(420, 132, 'physical', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += rect(470, 60, 120, 110, 'var(--surface2)', 6, 'var(--ink)') + t(530, 118, 'Memory', { anchor: 'middle', bold: true });
  o += t(340, 254, 'The process sees addresses 0 to 11999; the hardware adds 14000 to every address at run time.', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 2. Contiguous memory with holes and three fits */
var fitSvg = (function () {
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="Memory shown as a column with the OS at the bottom, processes and five holes of 100K, 500K, 200K, 300K and 600K. A request of 212K goes to the 500K hole with first fit (the first big enough), to the 300K hole with best fit (the smallest big enough), and to the 600K hole with worst fit (the largest)." style="' + S + '">';
  o += t(340, 22, 'Variable partitions: where does a 212K request go?', { anchor: 'middle', bold: true, size: 14 });
  var parts = [['OS', 0, 'var(--surface2)'], ['100K hole', 1, 'var(--surface)'], ['P1', 0, 'var(--surface2)'], ['500K hole', 1, 'var(--surface)'], ['P2', 0, 'var(--surface2)'], ['200K hole', 1, 'var(--surface)'], ['P3', 0, 'var(--surface2)'], ['300K hole', 1, 'var(--surface)'], ['P4', 0, 'var(--surface2)'], ['600K hole', 1, 'var(--surface)']];
  parts.forEach(function (p, i) { var x = 30 + i * 62; o += rect(x, 50, 60, 80, p[2], 2, p[1] ? 'var(--ink2)' : 'var(--ink)') + t(x + 30, 95, p[0].split(' ')[0], { anchor: 'middle', size: 12, bold: !p[1] }) + (p[1] ? t(x + 30, 112, 'hole', { anchor: 'middle', size: 10, fill: 'var(--ink2)' }) : ''); });
  o += t(30, 145, 'low addresses →', { size: 11, fill: 'var(--ink2)' });
  var fits = [['First fit', 3, 'first hole big enough', '500K → leaves 288K'], ['Best fit', 7, 'smallest hole big enough', '300K → leaves 88K'], ['Worst fit', 9, 'largest hole', '600K → leaves 388K']];
  fits.forEach(function (f, k) { var x = 30 + f[1] * 62 + 30; o += arrow(x, 168, x, 134, 'var(--ink)') + t(x, 184, f[0].toLowerCase(), { anchor: 'middle', size: 12, bold: true }); o += t(30, 212 + k * 20, f[0] + ': ' + f[2] + ' → ' + f[3], { size: 12 }); });
  return o + '</svg>';
})();

/* 3. Paging hardware */
var pagingSvg = (function () {
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="Paging hardware. The CPU produces a logical address split into page number p equal to 2 and offset d equal to 452. The page number indexes the page table, where entry 2 holds frame 5. The frame number f equal to 5 is joined with the unchanged offset 452 to form the physical address, which is 5 times 1024 plus 452 equal to 5572." style="' + S + '">';
  o += t(340, 22, 'Paging: logical (p, d) → physical (f, d)   page size 1 KB', { anchor: 'middle', bold: true, size: 14 });
  o += rect(20, 60, 60, 50, 'var(--surface2)', 6, 'var(--ink)') + t(50, 90, 'CPU', { anchor: 'middle', bold: true });
  o += rect(100, 65, 60, 40, HI, 2, 'var(--ink)') + t(130, 90, 'p = 2', { anchor: 'middle', mono: true, size: 12 });
  o += rect(160, 65, 70, 40, 'var(--surface)', 2, 'var(--ink)') + t(195, 90, 'd = 452', { anchor: 'middle', mono: true, size: 12 });
  o += arrow(80, 85, 98, 85) + t(165, 56, 'logical 2500', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  var y0 = 130; o += t(285, y0 - 8, 'page table', { anchor: 'middle', size: 12, bold: true });
  [['0', '1'], ['1', '4'], ['2', '5'], ['3', '7']].forEach(function (r, i) { o += rect(250, y0 + i * 28, 24, 28, 'var(--surface2)', 0, 'var(--ink)') + t(262, y0 + 19 + i * 28, r[0], { anchor: 'middle', size: 11, fill: 'var(--ink2)' }) + rect(274, y0 + i * 28, 46, 28, i === 2 ? HI : 'var(--surface)', 0, 'var(--ink)') + t(297, y0 + 19 + i * 28, r[1], { anchor: 'middle', mono: true }); });
  o += '<path d="M130,105 V200 H248" stroke="var(--ink2)" stroke-width="1.6" fill="none"/>' + arrow(240, 200, 248, 200);
  o += arrow(320, 200, 400, 200) + t(360, 192, 'f = 5', { anchor: 'middle', mono: true, size: 12 });
  o += rect(400, 180, 60, 40, HI, 2, 'var(--ink)') + t(430, 205, 'f = 5', { anchor: 'middle', mono: true, size: 12 });
  o += rect(460, 180, 70, 40, 'var(--surface)', 2, 'var(--ink)') + t(495, 205, 'd = 452', { anchor: 'middle', mono: true, size: 12 });
  o += '<path d="M230,85 H495 V178" stroke="var(--ink2)" stroke-width="1.6" fill="none" stroke-dasharray="5 4"/>' + arrow(495, 170, 495, 178);
  o += t(380, 78, 'offset copied unchanged', { size: 11, fill: 'var(--ink2)' });
  o += t(465, 245, 'physical = 5 × 1024 + 452 = 5572', { anchor: 'middle', size: 12, bold: true });
  o += rect(560, 60, 100, 170, 'var(--surface2)', 6, 'var(--ink)') + t(610, 95, 'physical', { anchor: 'middle', size: 12 }) + t(610, 111, 'memory', { anchor: 'middle', size: 12 }) + rect(575, 150, 70, 26, HI, 2, 'var(--ink)') + t(610, 168, 'frame 5', { anchor: 'middle', size: 11 });
  o += arrow(530, 200, 573, 166);
  return o + '</svg>';
})();

/* 4. TLB lookup */
var tlbSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Address translation with a TLB. The page number is looked up in the TLB. On a TLB hit the frame number comes straight from the TLB and only one memory access is needed for the data. On a TLB miss the page table in memory is read first, which costs one extra memory access, and the TLB is updated." style="' + S + '">';
  o += t(340, 22, 'TLB hit: 1 memory access · TLB miss: 2 memory accesses', { anchor: 'middle', bold: true, size: 14 });
  o += rect(20, 90, 90, 44, 'var(--surface2)', 6, 'var(--ink)') + t(65, 117, 'page p', { anchor: 'middle', bold: true });
  o += rect(170, 60, 130, 104, 'var(--surface)', 6, 'var(--ink)') + t(235, 80, 'TLB (fast, small)', { anchor: 'middle', size: 12, bold: true });
  [['p', 'f'], ['3', '7'], ['2', '5'], ['9', '1']].forEach(function (r, i) { o += t(205, 102 + i * 18, r[0], { anchor: 'middle', mono: true, size: 12, bold: i === 0 }) + t(265, 102 + i * 18, r[1], { anchor: 'middle', mono: true, size: 12, bold: i === 0 }); });
  o += arrow(110, 112, 168, 112);
  o += arrow(300, 90, 430, 90, 'var(--ink)') + t(365, 82, 'hit: f', { anchor: 'middle', size: 12 });
  o += rect(430, 70, 110, 44, HI, 6, 'var(--ink)') + t(485, 97, 'f, d → data', { anchor: 'middle', size: 12 });
  o += t(515, 134, '1 memory access', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += arrow(235, 164, 235, 196, 'var(--ink)') + t(245, 186, 'miss', { size: 12 });
  o += rect(170, 196, 130, 40, 'var(--surface2)', 6, 'var(--ink)') + t(235, 220, 'page table (RAM)', { anchor: 'middle', size: 12 });
  o += arrow(300, 216, 448, 116, 'var(--ink)') + t(400, 200, '+1 memory access, then', { size: 11, fill: 'var(--ink2)' }) + t(400, 214, 'copy the entry into the TLB', { size: 11, fill: 'var(--ink2)' });
  o += t(560, 160, 'EAT = h(t + m)', { size: 12, mono: true }) + t(560, 178, '+ (1 − h)(t + 2m)', { size: 12, mono: true });
  return o + '</svg>';
})();

/* 5. Two-level page table */
var twoLevelSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Two-level paging for a 32-bit address with 4 KB pages. The address splits into p1 of 10 bits, p2 of 10 bits and offset d of 12 bits. p1 indexes the outer page table, whose entry points to one page of the inner page table. p2 indexes that inner page, whose entry gives the frame. The frame is joined with d." style="' + S + '">';
  o += t(340, 22, 'Two-level page table: 32-bit address, 4 KB pages, 4-byte entries', { anchor: 'middle', bold: true, size: 14 });
  o += rect(30, 50, 100, 36, HI, 2, 'var(--ink)') + t(80, 73, 'p1 (10)', { anchor: 'middle', mono: true, size: 12 });
  o += rect(130, 50, 100, 36, 'var(--surface2)', 2, 'var(--ink)') + t(180, 73, 'p2 (10)', { anchor: 'middle', mono: true, size: 12 });
  o += rect(230, 50, 120, 36, 'var(--surface)', 2, 'var(--ink)') + t(290, 73, 'd (12)', { anchor: 'middle', mono: true, size: 12 });
  o += rect(60, 120, 80, 110, 'var(--surface)', 4, 'var(--ink)') + t(100, 140, 'outer', { anchor: 'middle', size: 12, bold: true }) + t(100, 156, '1024 entries', { anchor: 'middle', size: 10, fill: 'var(--ink2)' }) + rect(70, 176, 60, 18, HI, 0);
  o += arrow(80, 86, 80, 118);
  o += rect(250, 120, 90, 110, 'var(--surface)', 4, 'var(--ink)') + t(295, 140, 'inner page', { anchor: 'middle', size: 12, bold: true }) + t(295, 156, '1024 entries', { anchor: 'middle', size: 10, fill: 'var(--ink2)' }) + rect(260, 196, 70, 18, 'var(--surface2)', 0);
  o += arrow(130, 185, 248, 185) + '<path d="M180,86 V105 H230 V205 H258" stroke="var(--ink2)" stroke-width="1.4" fill="none" stroke-dasharray="5 4"/>';
  o += arrow(340, 205, 430, 205) + rect(430, 185, 70, 40, HI, 2, 'var(--ink)') + t(465, 210, 'frame', { anchor: 'middle', size: 12 }) + rect(500, 185, 70, 40, 'var(--surface)', 2, 'var(--ink)') + t(535, 210, 'd', { anchor: 'middle', size: 12 });
  o += t(370, 72, '2²⁰ entries × 4 B = 4 MB if flat;', { size: 12 }) + t(370, 90, 'one page holds 4096 / 4 = 1024 entries,', { size: 12 }) + t(370, 108, 'so 20 page bits need 2 levels of 10.', { size: 12 });
  o += t(510, 160, 'TLB miss: 3 memory accesses', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 6. Page-fault handling */
var faultSvg = (function () {
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="Steps of a page fault. 1: the instruction references a page whose page-table entry is marked invalid. 2: the hardware traps to the operating system. 3: the OS finds the page on the backing store (disk). 4: it brings the page into a free frame (choosing a victim if none is free). 5: it updates the page table, marking the entry valid. 6: it restarts the instruction." style="' + S + '">';
  o += t(340, 22, 'Handling a page fault', { anchor: 'middle', bold: true, size: 14 });
  o += rect(20, 50, 130, 50, 'var(--surface2)', 6, 'var(--ink)') + t(85, 72, 'load M', { anchor: 'middle', mono: true }) + t(85, 90, 'process', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += rect(210, 50, 120, 70, 'var(--surface)', 4, 'var(--ink)') + t(270, 68, 'page table', { anchor: 'middle', size: 12, bold: true }) + rect(225, 80, 90, 22, HI, 0) + t(270, 96, 'M: invalid (i)', { anchor: 'middle', size: 11 });
  o += rect(420, 50, 120, 50, 'var(--surface2)', 6, 'var(--ink)') + t(480, 80, 'OS', { anchor: 'middle', bold: true });
  o += rect(560, 150, 100, 70, 'var(--surface2)', 6, 'var(--ink)') + t(610, 180, 'disk', { anchor: 'middle', bold: true }) + t(610, 198, '(backing store)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += rect(260, 170, 140, 80, 'var(--surface)', 6, 'var(--ink)') + t(330, 190, 'physical memory', { anchor: 'middle', size: 12 }) + rect(290, 205, 80, 24, HI, 0) + t(330, 222, 'free frame', { anchor: 'middle', size: 11 });
  o += arrow(150, 75, 208, 88) + t(178, 66, '1', { bold: true });
  o += arrow(330, 75, 418, 75) + t(372, 66, '2 trap', { anchor: 'middle', size: 12, bold: true });
  o += arrow(530, 100, 590, 148) + t(575, 118, '3 find page', { size: 12, bold: true });
  o += arrow(560, 200, 372, 216) + t(470, 236, '4 read into frame', { anchor: 'middle', size: 12, bold: true });
  o += arrow(290, 205, 270, 122) + t(170, 160, '5 set entry valid', { size: 12, bold: true });
  o += arrow(85, 150, 85, 102) + t(20, 170, '6 restart the instruction', { size: 12, bold: true });
  return o + '</svg>';
})();

/* 7. Thrashing curve */
var thrashSvg = (function () {
  var o = '<svg viewBox="0 0 560 260" role="img" aria-label="Graph of CPU utilisation against the degree of multiprogramming. Utilisation rises as more processes are added, reaches a peak, and then falls sharply: this fall is thrashing, where processes spend their time waiting for pages." style="' + S + '">';
  o += t(280, 22, 'Thrashing', { anchor: 'middle', bold: true, size: 14 });
  o += arrow(70, 220, 70, 40, 'var(--ink)') + arrow(70, 220, 520, 220, 'var(--ink)');
  o += t(64, 130, 'CPU', { size: 12, anchor: 'end' }) + t(64, 146, 'utilisation', { size: 12, anchor: 'end' }) + t(300, 248, 'degree of multiprogramming →', { anchor: 'middle', size: 12 });
  o += arrow(430, 86, 392, 150, 'var(--ink2)') + '<path d="M72,210 C150,120 220,70 290,62 C330,60 350,80 380,140 C400,180 420,200 480,208" stroke="var(--ink)" stroke-width="2.5" fill="none"/>';
  o += '<path d="M290,62 V220" stroke="var(--ink2)" stroke-dasharray="4 4"/>' + t(290, 52, 'best point', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += rect(400, 40, 140, 44, HI, 6, 'var(--ink)') + t(470, 58, 'thrashing:', { anchor: 'middle', size: 12, bold: true }) + t(470, 74, 'busy paging, idle CPU', { anchor: 'middle', size: 11 });
  return o + '</svg>';
})();

var GAL = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1], BEL = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];
var WS = [2, 6, 1, 5, 7, 7, 7, 7, 5, 1, 6, 2, 3, 4, 1, 2, 3, 4, 4, 4, 3, 4, 3, 4, 4, 4, 1, 3, 2, 3, 4, 4, 4, 3, 4, 4, 4];

BEA.reg.lesson({
  id: 'cs-os-memory-management', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 450,
  title: 'Memory Management and Virtual Memory: Allocation, Paging, TLB, Segmentation, Demand Paging and Page Replacement',
  sources: [
    { label: 'Standard textbooks this chapter is aligned with (concepts, not copied text): Abraham Silberschatz, Peter B. Galvin & Greg Gagne, Operating System Concepts (main memory; virtual memory); William Stallings, Operating Systems: Internals and Design Principles (memory management; virtual memory); Andrew S. Tanenbaum, Modern Operating Systems (memory management).' },
    { label: 'Standard facts named in this chapter: Belady’s anomaly (L. A. Belady and colleagues, 1969); the working-set model (P. J. Denning, 1968); the 50-percent rule for first fit; the textbook reference string 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1 with 3 frames giving 15, 12 and 9 faults for FIFO, LRU and OPT. The numbers are recomputed by the engine, not copied.' },
    { label: 'Syllabus: STET Computer Science (Paper II) and BPSC TRE Computer Science units on operating systems, and the project’s chapter list OS.4 “Memory management” (contiguous allocation and fitting strategies; fragmentation and compaction; paging, page table, TLB and effective access time; segmentation; virtual memory, demand paging and page faults; FIFO, optimal and LRU replacement; Belady’s anomaly; thrashing and the working set). See docs/OFFICIAL_SYLLABUS_REGISTER.md.' },
    { label: 'Calculation engine: app/js/engines.js (E.memFit, E.pageFrag, E.pageAddress, E.pagingSizes, E.tlbEat, E.faultEat, E.maxFaultRate, E.segAddress, E.pageReplace, E.propAlloc, E.workingSet). Every engine-tagged example is recomputed by tests/tests.html → “Memory management chapter”.' }
  ],
  verifiedNote: 'Original explanations written for this platform. Every hole choice, fragmentation figure, page number, offset, physical address, bit count, page-table size, effective access time, fault rate, segment address, page-fault count, frame allocation and working set in the worked examples is recomputed by the platform’s own engines. No verified previous-year question on this topic is available in this project’s sources, so none is shown as a PYQ; the practice set is AI-generated and labelled.',
  intro: {
    about: 'Every running program needs main memory, and there is never enough of it. This chapter explains how the operating system shares memory between processes and protects them from one another. It starts with addresses (logical and physical) and the hardware that translates them, then compares the two big ideas for placing processes: contiguous allocation with holes, and paging with fixed-size frames. It then covers the TLB, the shapes of page tables, segmentation, and finally virtual memory, where only part of a program is in memory and the rest waits on disk. You will learn the page-replacement algorithms, Belady’s anomaly, thrashing and the working set, each with fully worked numericals.',
    why: 'Memory management produces more numerical questions than any other operating-system topic: which hole first, best and worst fit choose; the page number, offset and physical address of a logical address; how many bits are in the page number; the size of a page table; the effective access time with a TLB or with page faults; and the number of page faults for FIFO, LRU and OPT on a reference string. Each one follows a fixed method, given here step by step.',
    outcomes: ['Explain address binding, logical vs physical addresses and the MMU', 'Place requests with first, best, worst and next fit', 'Tell internal from external fragmentation and compute both', 'Translate a logical address with a page table or a segment table', 'Find the bits, page count, frame count and page-table size of a paging system', 'Compute effective access time with a TLB and with page faults', 'Explain hierarchical, hashed and inverted page tables', 'Describe demand paging and the steps of a page fault', 'Count page faults for FIFO, OPT and LRU and show Belady’s anomaly', 'Allocate frames and explain thrashing and the working-set model'],
    prereq: ['Processes and CPU scheduling (OS.2)', 'Powers of two and binary place value (DL.1)']
  },
  topics: [
  { id: 'm1', title: '1. Addresses, binding and the memory-management unit', level: 1, blocks: [
    { t: 'p', text: 'A program on disk is a file. To run, it must be loaded into main memory (RAM), because the CPU can fetch instructions and data only from registers and main memory. Many processes are in memory at the same time, so the operating system must decide **where** each one goes, keep track of free space, and make sure that no process can read or overwrite another process’s memory or the operating system itself.' },
    { t: 'p', text: '**Address binding** is the step where the symbolic or relative addresses in a program are tied to real memory addresses. It can happen at three times. At **compile time**, if the final location is known, the compiler produces absolute code; if the location changes, the program must be recompiled. At **load time**, the compiler produces relocatable code and the loader fixes the addresses when it loads the program. At **execution time**, the binding is done by hardware on every memory access, so the process can be moved in memory while it runs. All modern general-purpose systems use execution-time binding.' },
    { t: 'table', title: 'Logical and physical addresses', head: ['', 'Logical (virtual) address', 'Physical address'], rows: [['Produced by', 'the CPU, as the program runs', 'the memory unit, after translation'], ['Seen by', 'the process', 'the memory hardware'], ['Range', '0 to the size of the process − 1', 'wherever the process actually sits'], ['Same as the other?', 'yes with compile- or load-time binding; different with execution-time binding', '']] },
    { t: 'p', text: 'The hardware that turns logical addresses into physical ones is the **memory-management unit (MMU)**. The simplest MMU has two registers. The **relocation (base) register** holds the smallest physical address of the process; the **limit register** holds the size of its logical address range. Every logical address is first compared with the limit (for protection), and then the relocation value is added. The operating system loads both registers in kernel mode at each context switch, so a user process cannot change them.' },
    { t: 'svg', title: 'Limit check and relocation', svg: mmuSvg, caption: 'An address outside the process’s range never reaches memory; the CPU traps to the operating system instead.' },
    { t: 'formula', name: 'Relocation with a limit check', html: 'if (logical &lt; limit) physical = relocation + logical; &nbsp; else trap (addressing error)', vars: [['relocation', 'start of the process in physical memory'], ['limit', 'size of the process’s logical address space']] },
    { t: 'p', text: 'Two more ideas help memory use. **Dynamic loading** loads a routine only when it is first called, so unused code (such as rare error handlers) never takes space. **Dynamic linking** delays linking a library until run time, so one copy of a shared library (a DLL on Windows, a .so file on Linux) serves every process that uses it.' },
    { t: 'example', n: '1.1', level: 1, title: 'Relocate an address',
      problem: 'The relocation register holds 14000 and the limit register holds 12000. Translate logical addresses 346 and 12500.',
      steps: ['346 < 12000, so it is legal: physical = 14000 + 346 = 14346.', '12500 is not less than 12000, so the MMU traps to the operating system with an addressing error.'],
      answer: '346 → 14346; 12500 → trap', verify: 'The process may use physical addresses 14000 to 25999 only ✓.' },
    { t: 'example', n: '1.2', level: 1, title: 'Base and limit given as an address range',
      problem: 'A process occupies physical addresses 300040 to 420939 inclusive. What are its base and limit registers?',
      steps: ['Base = first address = 300040.', 'Limit = size = 420939 − 300040 + 1 = 120900.'],
      answer: 'Base 300040, limit 120900', verify: '300040 + 120900 − 1 = 420939 ✓.' },
    { t: 'hinglish', text: 'CPU jo address banata hai woh logical address hai; memory mein jo asli jagah hai woh physical address. MMU dono ko jodta hai: pehle limit se check, phir relocation register jodo. Limit se bahar ka address trap karta hai. Binding teen samay par ho sakti hai: compile, load ya execution time.' },
    { t: 'check', id: 'm1c', q: { type: 'mcq', q: 'Relocation register 5000, limit 2000. Logical address 1500 maps to:', options: ['1500', '3500', '6500', 'trap'], answer: 2, explain: '1500 < 2000, so 5000 + 1500 = 6500.' } }
  ] },
  { id: 'm2', title: '2. Swapping and contiguous allocation', level: 1, blocks: [
    { t: 'p', text: '**Swapping** moves a whole process out of memory to a fast disk area (the **backing store**) and later brings it back, so that the total memory of all processes can exceed the physical memory. Most of the time taken is **transfer time**, which grows with the size of the process. A process waiting for I/O into its own memory buffer should not be swapped out. Modern systems swap pages rather than whole processes, but the idea is the same.' },
    { t: 'formula', name: 'Swap time', html: 'transfer time = process size ÷ transfer rate; &nbsp; total swap = swap out + swap in (+ latency)', vars: [['transfer rate', 'disk speed, e.g. 50 MB/s']] },
    { t: 'example', n: '2.1', level: 1, title: 'Cost of a swap',
      problem: 'A 100 MB process is swapped out and another 100 MB process swapped in. The disk transfers 50 MB per second. Ignore latency. How long does the swap take?',
      steps: ['Swap out: 100 / 50 = 2 s.', 'Swap in: 100 / 50 = 2 s.', 'Total: 4 s.'],
      answer: '4 seconds', verify: 'That is far longer than a time slice, which is why whole-process swapping is rare today ✓.' },
    { t: 'p', text: 'In **contiguous allocation**, each process gets one continuous block of memory. Memory is usually split into two parts: one for the operating system (often in low memory, with the interrupt vector) and one for user processes. There are two ways to divide the user part.' },
    { t: 'table', title: 'Fixed and variable partitions', head: ['Scheme', 'How it works', 'Waste'], rows: [['Fixed partitions (MFT)', 'memory is cut into partitions of fixed sizes at boot; each holds at most one process; the number of partitions limits multiprogramming', 'internal fragmentation: a 6 KB process in an 8 KB partition wastes 2 KB'], ['Variable partitions (MVT)', 'each process gets exactly the size it asks for; free blocks (holes) of many sizes appear as processes leave', 'external fragmentation: many small holes that no request fits']] },
    { t: 'p', text: 'With variable partitions the OS keeps a list of **holes**. When a process arrives, it picks a hole that is big enough, gives the process what it needs and returns the rest to the hole list. When a process ends, its block becomes a hole and is **merged** with any hole next to it. Which hole to pick is the **dynamic storage-allocation problem**, solved in the next topic.' },
    { t: 'callout', kind: 'tip', text: 'MFT and MVT are the old IBM OS/360 names: Multiprogramming with a Fixed number of Tasks and with a Variable number of Tasks. Exam questions use them as fixed and variable partitioning.' },
    { t: 'example', n: '2.2', level: 2, title: 'Fixed partitions waste space',
      engine: { fn: 'memFit', args: ['100 200 300', '90 180 250', 'first'], expect: { placed: [100, 200, 300] } },
      problem: 'Fixed partitions of 100K, 200K and 300K hold processes of 90K, 180K and 250K (one per partition, in order). How much is wasted inside the partitions?',
      steps: ['Each process fits its own partition in order: 90 in 100, 180 in 200, 250 in 300.', 'Waste: (100 − 90) + (200 − 180) + (300 − 250) = 10 + 20 + 50 = 80K.', 'This waste inside allocated blocks is internal fragmentation.'],
      answer: '80K of internal fragmentation', verify: '600K of partitions − 520K used = 80K ✓.' },
    { t: 'hinglish', text: 'Swapping mein poora process disk par bhejte hain aur baad mein wapas laate hain; samay = size ÷ transfer rate. Contiguous allocation mein har process ko ek lagatar block milta hai. Fixed partition mein andar ki barbadi (internal fragmentation), variable partition mein chhote-chhote holes (external fragmentation).' },
    { t: 'check', id: 'm2c', q: { type: 'mcq', q: 'Variable partitioning mainly suffers from:', options: ['internal fragmentation', 'external fragmentation', 'Belady’s anomaly', 'thrashing'], answer: 1, explain: 'Holes of many sizes are left between processes.' } }
  ] },
  { id: 'm3', title: '3. First fit, best fit, worst fit and next fit', level: 2, blocks: [
    { t: 'p', text: 'When a request arrives and several holes are big enough, the OS needs a rule to choose. The four standard rules are below. Exam questions give a list of holes in memory order and a list of requests, and ask where each request goes. Remember that after a request is placed, the **leftover part of the hole stays in the list** and can take a later request.' },
    { t: 'table', title: 'Placement strategies', head: ['Strategy', 'Rule', 'Notes'], rows: [['First fit', 'scan from the start; take the first hole that is big enough', 'fast; generally as good as best fit in storage use'], ['Next fit', 'like first fit, but start scanning where the last search stopped', 'spreads allocations through memory'], ['Best fit', 'take the smallest hole that is big enough', 'must search the whole list (unless sorted); leaves tiny leftover holes'], ['Worst fit', 'take the largest hole', 'leaves big leftovers that may be useful; usually the worst in practice']] },
    { t: 'svg', title: 'The three fits for one request', svg: fitSvg, caption: 'The same 212K request lands in three different holes. First fit stops early; best fit searches everything for the tightest fit; worst fit takes the biggest hole.' },
    { t: 'steps', title: 'Method: placement questions', items: ['Write the holes in memory order and keep their current sizes.', 'For each request in turn, apply the rule to the current sizes.', 'Subtract the request from the chosen hole; the remainder stays in the same place in the list.', 'If no hole is big enough, the request must wait.', 'At the end, compare: which strategy placed every request?'] },
    { t: 'example', n: '3.1', level: 2, title: 'The standard textbook question',
      engine: { fn: 'memFit', args: ['100 500 200 300 600', '212 417 112 426', 'first'], expect: { placed: [500, 600, 288, 'wait'], unallocated: [426] } },
      problem: 'Holes (in order): 100K, 500K, 200K, 300K, 600K. Requests in order: 212K, 417K, 112K, 426K. Where does each go with first fit?',
      steps: ['212K: 100 too small; 500 fits → 500K hole, leaves 288K.', '417K: 100, 288, 200, 300 too small; 600 fits → leaves 183K.', '112K: 100 too small; 288 (leftover of the 500K hole) fits → leaves 176K.', '426K: holes are now 100, 176, 200, 300, 183; none fits → it must wait.'],
      answer: '212 → 500K, 417 → 600K, 112 → 288K (rest of 500K), 426K waits', verify: 'Free total 959K, more than 426K, but in pieces: external fragmentation ✓.' },
    { t: 'example', n: '3.2', level: 2, title: 'Best fit on the same data',
      engine: { fn: 'memFit', args: ['100 500 200 300 600', '212 417 112 426', 'best'], expect: { placed: [300, 500, 200, 600], unallocated: [] } },
      problem: 'Same holes and requests, using best fit.',
      steps: ['212K: holes that fit are 500, 300, 600; smallest is 300 → leaves 88K.', '417K: fits 500 and 600; smallest 500 → leaves 83K.', '112K: fits 200 and 600; smallest 200 → leaves 88K.', '426K: only 600 fits → leaves 174K.'],
      answer: '212 → 300K, 417 → 500K, 112 → 200K, 426 → 600K (all placed)', verify: 'Here best fit is the only one of the three that places all four ✓.' },
    { t: 'example', n: '3.3', level: 2, title: 'Worst fit on the same data',
      engine: { fn: 'memFit', args: ['100 500 200 300 600', '212 417 112 426', 'worst'], expect: { placed: [600, 500, 388, 'wait'] } },
      problem: 'Same holes and requests, using worst fit.',
      steps: ['212K → largest hole 600 → leaves 388K.', '417K → largest is now 500 → leaves 83K.', '112K → largest is 388 → leaves 276K.', '426K: largest is 300 → too small → waits.'],
      answer: '212 → 600K, 417 → 500K, 112 → 388K, 426K waits', verify: 'Worst fit used up the big holes first ✓.' },
    { t: 'example', n: '3.4', level: 3, title: 'Next fit',
      engine: { fn: 'memFit', args: ['100 500 200 300 600', '212 417 112 426', 'next'], expect: { placed: [500, 600, 183, 'wait'] } },
      problem: 'Same data with next fit (each search starts at the hole where the last one ended, wrapping round).',
      steps: ['212K: search from the start → 500K hole (index 1), leaves 288K.', '417K: start at index 1: 288 no, 200 no, 300 no, 600 yes → leaves 183K.', '112K: start at index 4 (the leftover 183K) → fits → leaves 71K.', '426K: no hole is large enough → waits.'],
      answer: '212 → 500K, 417 → 600K, 112 → 183K (rest of 600K), 426K waits', verify: 'Next fit picked the 600K leftover where first fit went back to the 500K leftover ✓.' },
    { t: 'callout', kind: 'key', text: '**50-percent rule:** statistical analysis of first fit shows that for N allocated blocks, about 0.5N blocks are lost to fragmentation, so about one-third of memory may be unusable. This is a standard result quoted in textbooks.' },
    { t: 'hinglish', text: 'First fit: pehla bada-enough hole. Best fit: sabse chhota jo fit ho. Worst fit: sabse bada hole. Next fit: jahan pichli baar ruke wahin se aage dhoondho. Hole ka bacha hissa list mein wahin rehta hai aur agli request le sakta hai. Koi hole fit na ho to request wait karegi.' },
    { t: 'check', id: 'm3c', q: { type: 'mcq', q: 'Holes 200K, 400K, 600K, 500K, 300K, 250K. Best fit places a 357K request in:', options: ['400K', '500K', '600K', '250K'], answer: 0, explain: 'The smallest hole of at least 357K is 400K.' } }
  ] },
  { id: 'm4', title: '4. Fragmentation and compaction', level: 1, blocks: [
    { t: 'p', text: '**Fragmentation** is memory that exists but cannot be used. There are two kinds, and examiners often ask which scheme suffers from which.' },
    { t: 'table', title: 'Internal and external fragmentation', head: ['', 'Internal fragmentation', 'External fragmentation'], rows: [['Where', 'inside an allocated block', 'between allocated blocks'], ['Cause', 'the block given is larger than the request (fixed sizes, rounding)', 'free memory is split into many small holes'], ['Found in', 'fixed partitions, paging (last page), allocation in fixed units', 'variable partitions, segmentation'], ['Cure', 'smaller units (smaller pages)', 'compaction, paging, segmentation with paging']] },
    { t: 'p', text: '**Compaction** shuffles the processes so that all free memory forms one big block. It is possible only with execution-time (dynamic) relocation, because every moved process must keep working at its new address. It is expensive: moving memory takes time, and while it happens the processes involved cannot run. The other cure is to let a process use memory that is **not** contiguous, which is exactly what paging and segmentation do.' },
    { t: 'p', text: '**Internal fragmentation with paging.** A process is given whole pages. Its last page is usually only partly used, so on average about half a page per process is wasted. The worst case is a process one byte larger than a whole number of pages, which wastes almost a full page. This is one reason not to make pages too large.' },
    { t: 'formula', name: 'Waste in the last page', html: 'pages = ⌈size ÷ page size⌉; &nbsp; waste = pages × page size − size', vars: [['⌈ ⌉', 'round up to the next whole number']] },
    { t: 'example', n: '4.1', level: 1, title: 'Internal fragmentation of a process',
      engine: { fn: 'pageFrag', args: [72766, 2048], expect: { pages: 36, waste: 962 } },
      problem: 'Page size 2048 bytes. A process needs 72,766 bytes. How many pages, and how much internal fragmentation?',
      steps: ['72766 ÷ 2048 = 35.53…, so 36 pages.', '36 × 2048 = 73,728 bytes allocated.', 'Waste = 73,728 − 72,766 = 962 bytes.'],
      answer: '36 pages; 962 bytes wasted', verify: '35 full pages = 71,680; last page uses 1,086 bytes; 2,048 − 1,086 = 962 ✓.' },
    { t: 'example', n: '4.2', level: 2, title: 'The worst case',
      engine: { fn: 'pageFrag', args: [2049, 2048], expect: { pages: 2, waste: 2047 } },
      problem: 'With 2 KB pages, what is the internal fragmentation of a 2049-byte process?',
      steps: ['2049 ÷ 2048 rounds up to 2 pages = 4096 bytes.', 'Waste = 4096 − 2049 = 2047 bytes, almost a whole page.'],
      answer: '2047 bytes', verify: 'Worst case = page size − 1 ✓.' },
    { t: 'example', n: '4.3', level: 2, title: 'Spot the fragmentation type',
      engine: { fn: 'memFit', args: ['150 100 120', '300', 'first'], expect: { unallocated: [300], totalFree: 370 } },
      problem: 'Free holes of 150K, 100K and 120K exist. A 300K process arrives. Can it be loaded with contiguous allocation? What problem is this?',
      steps: ['Total free = 150 + 100 + 120 = 370K, which is more than 300K.', 'But no single hole is 300K or larger, so the process cannot be placed.', 'Enough memory exists in total but not in one piece: external fragmentation.'],
      answer: 'No; external fragmentation (compaction would make a 370K hole)', verify: 'After compaction 370K ≥ 300K ✓.' },
    { t: 'hinglish', text: 'Internal fragmentation: diye gaye block ke andar ki barbadi (paging mein aakhri page). External: kul jagah kaafi hai par tukdon mein bati hai. Compaction sab processes ko ek taraf khiskaakar holes ko jodta hai, par mehenga hai aur dynamic relocation chahiye. Paging external fragmentation khatam karta hai.' },
    { t: 'check', id: 'm4c', q: { type: 'mcq', q: 'Paging suffers from:', options: ['external fragmentation only', 'internal fragmentation only', 'both', 'neither'], answer: 1, explain: 'Any page fits any frame (no external), but the last page may be partly empty.' } }
  ] },
  { id: 'm5', title: '5. Paging and address translation', level: 2, blocks: [
    { t: 'p', text: '**Paging** removes the need for contiguous memory. Physical memory is divided into fixed-size blocks called **frames**; the logical memory of a process is divided into blocks of the same size called **pages**. Any page can be loaded into any free frame. A per-process **page table** records which frame holds each page. Because every frame is the same size and any free frame will do, there is **no external fragmentation**.' },
    { t: 'p', text: 'Page sizes are always a power of two (typically 4 KB). This makes translation cheap: if the page size is 2ⁿ bytes, the **low n bits** of a logical address are the **offset** d within the page, and the remaining high bits are the **page number** p. The hardware looks up entry p of the page table to get the frame number f, and the physical address is f followed by the same offset d.' },
    { t: 'formula', name: 'Address translation', html: 'p = ⌊logical ÷ page size⌋, &nbsp; d = logical mod page size, &nbsp; physical = f × page size + d', vars: [['p', 'page number (index into the page table)'], ['d', 'offset (copied unchanged)'], ['f', 'frame number from page-table entry p']] },
    { t: 'svg', title: 'Paging hardware', svg: pagingSvg, caption: 'Only the page number is translated. The offset passes straight through, because a page and a frame have the same size.' },
    { t: 'steps', title: 'Method: translate a logical address', items: ['Divide the logical address by the page size: the quotient is p, the remainder is d.', 'Look up page p in the page table to get frame f (if the entry is invalid, it is a page fault or a trap).', 'Physical address = f × page size + d.', 'In binary: drop the offset bits, replace the page bits by the frame bits, and keep the offset bits.'] },
    { t: 'example', n: '5.1', level: 1, title: 'Decimal translation',
      engine: { fn: 'pageAddress', args: [2500, 1024, [1, 4, 5, 7]], expect: { page: 2, offset: 452, frame: 5, physical: 5572 } },
      problem: 'Page size 1 KB. Page table: page 0 → frame 1, 1 → 4, 2 → 5, 3 → 7. Find the physical address of logical address 2500.',
      steps: ['p = ⌊2500 ÷ 1024⌋ = 2; d = 2500 − 2 × 1024 = 452.', 'Page 2 is in frame 5.', 'Physical = 5 × 1024 + 452 = 5120 + 452 = 5572.'],
      answer: '5572', verify: 'Matches the diagram ✓.' },
    { t: 'example', n: '5.2', level: 2, title: 'Another translation',
      engine: { fn: 'pageAddress', args: [4000, 1024, [3, 7, 2, 9]], expect: { page: 3, offset: 928, physical: 10144 } },
      problem: 'Page size 1024 bytes; page table 3, 7, 2, 9 (for pages 0 to 3). Translate logical address 4000.',
      steps: ['p = ⌊4000 ÷ 1024⌋ = 3; d = 4000 − 3072 = 928.', 'Page 3 → frame 9.', 'Physical = 9 × 1024 + 928 = 9216 + 928 = 10144.'],
      answer: '10144', verify: '10144 ÷ 1024 = 9 remainder 928 ✓.' },
    { t: 'example', n: '5.3', level: 2, title: 'A page not in memory',
      engine: { fn: 'pageAddress', args: [1300, 512, '3 6 x 2'], expect: { page: 2, offset: 276, valid: false } },
      problem: 'Page size 512 bytes. Page table: page 0 → 3, page 1 → 6, page 2 → invalid, page 3 → 2. Translate 1300.',
      steps: ['p = ⌊1300 ÷ 512⌋ = 2; d = 1300 − 1024 = 276.', 'The entry for page 2 is invalid.', 'The hardware raises a page fault; the OS must bring page 2 in (topic 10).'],
      answer: 'Page 2, offset 276: page fault', verify: 'An address beyond the table would instead be an illegal-address trap ✓.' },
    { t: 'example', n: '5.4', level: 2, title: 'Translation in binary',
      engine: { fn: 'pageAddress', args: [0x1A7, 64, [9, 3, 12, 6, 0, 5, 1, 2]], expect: { page: 6, offset: 39, physical: 103 } },
      problem: 'Page size 64 bytes (6 offset bits). Logical address 0x1A7 = 1 1010 0111. Page table entry 6 holds frame 1. Find the physical address.',
      steps: ['0x1A7 = 423. Low 6 bits = 100111 = 39 (offset); the rest = 110 = 6 (page).', 'Page 6 → frame 1 = 001.', 'Physical = frame bits 001 followed by offset 100111 = 001100111 = 103.'],
      answer: '103 (0x67)', verify: '1 × 64 + 39 = 103 ✓.' },
    { t: 'p', text: 'The OS also keeps a **frame table** with one entry per physical frame (free or allocated, and to which page of which process). Each process has its own page table, saved in its PCB; the **page-table base register (PTBR)** points to the current process’s table, so a context switch only reloads that register.' },
    { t: 'hinglish', text: 'Paging: logical memory pages mein, physical memory frames mein, dono ka size barabar. Address ko page size se bhaag do: bhaagfal page number, shesh offset. Page table se frame lo, physical = frame × page size + offset. Offset kabhi nahi badalta. Koi external fragmentation nahi.' },
    { t: 'check', id: 'm5c', q: { type: 'mcq', q: 'Page size 512 bytes. Logical address 1300 has page number:', options: ['1', '2', '3', '4'], answer: 1, explain: '1300 ÷ 512 = 2 remainder 276.' } }
  ] },
  { id: 'm6', title: '6. Sizes in a paging system', level: 2, blocks: [
    { t: 'p', text: 'Many questions ask for bit counts and table sizes rather than a translation. Everything follows from three facts: the logical address has m bits, the physical address has some other number of bits, and the page size is 2ⁿ bytes (so the offset has n bits).' },
    { t: 'table', title: 'Paging size formulas', head: ['Quantity', 'Formula'], rows: [['Offset bits', 'n = log₂(page size)'], ['Page-number bits', 'm − n (logical bits minus offset bits)'], ['Number of pages', '2^(m − n) = logical space ÷ page size'], ['Frame-number bits', 'physical bits − n'], ['Number of frames', 'physical memory ÷ page size'], ['Page-table size', 'number of pages × entry size'], ['Entries in one page', 'page size ÷ entry size']] },
    { t: 'example', n: '6.1', level: 2, title: 'A 32-bit system',
      engine: { fn: 'pagingSizes', args: [{ logicalBits: 32, physicalBytes: 1073741824, pageBytes: 4096, pteBytes: 4 }], expect: { offsetBits: 12, pageBits: 20, pages: 1048576, frameBits: 18, frames: 262144, pageTableBytes: 4194304 } },
      problem: '32-bit logical addresses, 1 GB of physical memory, 4 KB pages and 4-byte page-table entries. Find the offset bits, page-number bits, number of pages, frame-number bits, number of frames and the page-table size.',
      steps: ['Offset: 4 KB = 2¹² → 12 bits.', 'Page number: 32 − 12 = 20 bits → 2²⁰ = 1,048,576 pages.', 'Physical: 1 GB = 2³⁰ → 30 bits; frame number = 30 − 12 = 18 bits → 2¹⁸ = 262,144 frames.', 'Page table: 2²⁰ entries × 4 B = 2²² B = 4 MB per process.'],
      answer: '12, 20, 2²⁰ pages, 18, 2¹⁸ frames, 4 MB', verify: 'A 4 MB table for every process is why large tables are split (topic 8) ✓.' },
    { t: 'example', n: '6.2', level: 1, title: 'A small system',
      engine: { fn: 'pagingSizes', args: [{ logicalBytes: 65536, physicalBytes: 32768, pageBytes: 1024 }], expect: { offsetBits: 10, pageBits: 6, pages: 64, frameBits: 5, frames: 32 } },
      problem: 'Logical address space 64 KB, physical memory 32 KB, page size 1 KB. How many bits are in the logical and physical addresses, and how many pages and frames are there?',
      steps: ['Logical: 64 KB = 2¹⁶ → 16 bits. Physical: 32 KB = 2¹⁵ → 15 bits. Offset: 1 KB → 10 bits.', 'Pages = 2¹⁶ ÷ 2¹⁰ = 2⁶ = 64 (6 page bits).', 'Frames = 2¹⁵ ÷ 2¹⁰ = 2⁵ = 32 (5 frame bits).'],
      answer: '16-bit logical, 15-bit physical; 64 pages; 32 frames', verify: 'Page bits + offset bits = 6 + 10 = 16 ✓.' },
    { t: 'example', n: '6.3', level: 2, title: 'Pages of the page table',
      engine: { fn: 'pagingSizes', args: [{ logicalBits: 32, pageBytes: 4096, pteBytes: 4 }], expect: { ptePerPage: 1024, tablePages: 1024, levels: 2 } },
      problem: 'In the 32-bit system of Example 6.1, how many entries fit in one page, how many pages does the page table itself need, and how many levels are needed so that each level fits in one page?',
      steps: ['Entries per page = 4096 ÷ 4 = 1024 = 2¹⁰, so one page indexes 10 bits.', 'The 4 MB table needs 4 MB ÷ 4 KB = 1024 pages.', 'The 20 page-number bits need ⌈20 ÷ 10⌉ = 2 levels.'],
      answer: '1024 entries per page; 1024 pages; 2 levels', verify: 'Split as 10 + 10 + 12 bits, as in the next topic’s diagram ✓.' },
    { t: 'p', text: '**Choosing a page size** is a trade-off. Smaller pages waste less in the last page (less internal fragmentation) and fit the program’s actual working set more tightly. Larger pages mean fewer pages, so smaller page tables, fewer TLB misses and more efficient disk transfers (one large transfer costs little more than one small one). The trend has been towards larger pages, and many CPUs support several sizes (4 KB and 2 MB or 4 MB “huge pages”).' },
    { t: 'hinglish', text: 'Offset bits = log₂(page size). Page bits = logical bits − offset bits. Pages = 2^(page bits). Frames = physical memory ÷ page size. Page table size = pages × entry size. 32-bit, 4 KB page, 4 B entry: 2²⁰ entries, 4 MB table.' },
    { t: 'check', id: 'm6c', q: { type: 'mcq', q: 'With 32-bit addresses and 8 KB pages, the page number has:', options: ['13 bits', '19 bits', '20 bits', '21 bits'], answer: 1, explain: '8 KB = 2¹³, so 32 − 13 = 19 bits.' } }
  ] },
  { id: 'm7', title: '7. The TLB and effective access time', level: 2, blocks: [
    { t: 'p', text: 'The page table lives in main memory. Without help, every memory access becomes **two**: one to read the page-table entry and one to read the actual data. That would halve the speed of memory. The fix is a small, very fast associative cache inside the MMU called the **translation look-aside buffer (TLB)**, which holds recently used (page → frame) pairs.' },
    { t: 'svg', title: 'TLB hit and miss', svg: tlbSvg, caption: 'Because programs reuse the same pages again and again (locality of reference), most lookups hit the TLB, so the average cost is close to one memory access.' },
    { t: 'p', text: 'The TLB is searched in parallel by key (the page number). On a **TLB hit**, the frame number comes from the TLB and only one memory access (for the data) is needed. On a **TLB miss**, the page table in memory is read (one extra access), and the entry is then copied into the TLB, replacing an old one if it is full. The fraction of lookups that hit is the **hit ratio** h. Some TLBs store an **address-space identifier (ASID)** in each entry so that they need not be flushed at every context switch.' },
    { t: 'formula', name: 'Effective access time with a TLB (single-level table)', html: 'EAT = h × (t + m) + (1 − h) × (t + 2m)', vars: [['h', 'TLB hit ratio'], ['t', 'TLB search time (often taken as 0 when it is not given)'], ['m', 'one main-memory access time'], ['k-level table', 'a miss costs t + (k + 1)m']] },
    { t: 'example', n: '7.1', level: 1, title: 'The basic calculation',
      engine: { fn: 'tlbEat', args: [0.8, 20, 100], expect: { hit: 120, miss: 220, eat: 140 } },
      problem: 'TLB search 20 ns, memory access 100 ns, hit ratio 80 percent. Find the effective access time.',
      steps: ['Hit: 20 + 100 = 120 ns. Miss: 20 + 100 + 100 = 220 ns.', 'EAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = 140 ns.', 'Without paging the access would take 100 ns, so the slowdown is 40 percent.'],
      answer: '140 ns', verify: 'Without a TLB every access would cost 200 ns ✓.' },
    { t: 'example', n: '7.2', level: 1, title: 'TLB time ignored',
      engine: { fn: 'tlbEat', args: [0.9, 0, 100], expect: { eat: 110 } },
      problem: 'Memory access 100 ns, TLB time negligible, hit ratio 0.9. Find EAT.',
      steps: ['Hit: 100 ns. Miss: 200 ns.', 'EAT = 0.9 × 100 + 0.1 × 200 = 90 + 20 = 110 ns.'],
      answer: '110 ns', verify: '10 percent slower than raw memory ✓.' },
    { t: 'example', n: '7.3', level: 2, title: 'Two-level page table',
      engine: { fn: 'tlbEat', args: [0.98, 20, 100, 2], expect: { miss: 320, eat: 124 } },
      problem: 'Two-level paging, TLB search 20 ns, memory 100 ns, hit ratio 98 percent. Find EAT.',
      steps: ['Hit: 20 + 100 = 120 ns.', 'Miss: 20 + 100 (outer) + 100 (inner) + 100 (data) = 320 ns.', 'EAT = 0.98 × 120 + 0.02 × 320 = 117.6 + 6.4 = 124 ns.'],
      answer: '124 ns', verify: 'A high hit ratio hides the extra level almost completely ✓.' },
    { t: 'example', n: '7.4', level: 3, title: 'Find the hit ratio',
      engine: { fn: 'tlbEat', args: [0.75, 0, 200], expect: { eat: 250 } },
      problem: 'Memory access 200 ns, TLB time negligible. What hit ratio gives an EAT of 250 ns?',
      steps: ['EAT = h × 200 + (1 − h) × 400 = 400 − 200h.', '400 − 200h = 250 → 200h = 150 → h = 0.75.', 'Check: 0.75 × 200 + 0.25 × 400 = 150 + 100 = 250 ns.'],
      answer: 'h = 0.75 (75 percent)', verify: 'Recomputed with h = 0.75 ✓.' },
    { t: 'hinglish', text: 'TLB ek chhota tez cache hai jo page → frame jode rakhta hai. Hit par ek memory access, miss par do (page table + data). EAT = h(t + m) + (1 − h)(t + 2m). Do-level table ho to miss par teen memory access. t na diya ho to 0 maano.' },
    { t: 'check', id: 'm7c', q: { type: 'mcq', q: 'Memory access 100 ns, TLB 10 ns, hit ratio 0.9. EAT is:', options: ['110 ns', '120 ns', '200 ns', '100 ns'], answer: 1, explain: '0.9 × 110 + 0.1 × 210 = 99 + 21 = 120 ns.' } }
  ] },
  { id: 'm8', title: '8. Page-table structures, protection and sharing', level: 3, blocks: [
    { t: 'p', text: 'A flat page table with 2²⁰ entries (4 MB per process on a 32-bit machine, and impossibly large on 64-bit machines) must sit contiguously in memory. Three structures avoid this.' },
    { t: 'p', text: '**Hierarchical (multi-level) paging** pages the page table itself. The page number is split into parts: in two-level paging, p1 indexes an **outer page table** whose entry points to one page of the **inner page table**, and p2 indexes that page to find the frame. Inner pages that a process does not use need not exist at all, which saves a lot of memory for sparse address spaces. The cost is one extra memory access per level on a TLB miss.' },
    { t: 'svg', title: 'Two-level paging of a 32-bit address', svg: twoLevelSvg, caption: 'Each part of the page number indexes a table that fits in one page. 64-bit systems use four or more levels.' },
    { t: 'formula', name: 'Number of levels', html: 'levels = ⌈page-number bits ÷ log₂(page size ÷ entry size)⌉', vars: [['page size ÷ entry size', 'entries in one page of the table']] },
    { t: 'example', n: '8.1', level: 3, title: 'Levels for a 48-bit address',
      engine: { fn: 'pagingSizes', args: [{ logicalBits: 48, pageBytes: 4096, pteBytes: 8 }], expect: { pageBits: 36, ptePerPage: 512, levels: 4 } },
      problem: '48-bit virtual addresses, 4 KB pages and 8-byte entries. How many levels of page table are needed if each table must fit in one page?',
      steps: ['Offset = 12 bits, so page number = 48 − 12 = 36 bits.', 'One page holds 4096 ÷ 8 = 512 = 2⁹ entries, so each level indexes 9 bits.', 'Levels = ⌈36 ÷ 9⌉ = 4.'],
      answer: '4 levels (9 + 9 + 9 + 9 + 12 bits)', verify: 'This is the layout of x86-64 four-level paging ✓.' },
    { t: 'p', text: '**Hashed page tables** are used for address spaces larger than 32 bits. The page number is hashed into a table; each entry holds a linked list of (page, frame) pairs that hashed to the same place. **Inverted page tables** turn the idea around: there is **one entry per physical frame** for the whole system, holding the process id and page number that use that frame. The table is small (it grows with physical memory, not with virtual address spaces), but finding a page means searching the table, so a hash table is used to speed it up, and shared memory is harder to support.' },
    { t: 'table', title: 'Bits in a page-table entry', head: ['Bit', 'Meaning'], rows: [['Valid / invalid (present)', 'the page is in memory and legal (valid) or not (invalid → page fault or trap)'], ['Read / write / execute', 'protection: a write to a read-only page traps'], ['Dirty (modified)', 'the page was written since it was loaded; it must be written back before replacement'], ['Reference (accessed)', 'the page was used recently; used by LRU approximations'], ['Frame number', 'where the page is']] },
    { t: 'p', text: '**Shared pages.** Code that is never modified (**reentrant** or pure code), such as a text editor or a C library, can be shared: the page tables of many processes point to the **same frames**. Each process still has its own data pages. If 40 users run a 150 KB editor with 50 KB of private data each, sharing needs 150 + 40 × 50 = 2150 KB instead of 40 × 200 = 8000 KB.' },
    { t: 'example', n: '8.2', level: 2, title: 'Inverted table size',
      engine: { fn: 'pagingSizes', args: [{ logicalBits: 32, physicalBytes: 268435456, pageBytes: 4096 }], expect: { frames: 65536 } },
      problem: 'A machine has 256 MB of RAM and 4 KB pages. How many entries does an inverted page table have, and how does that compare with an ordinary 32-bit per-process table?',
      steps: ['Frames = 256 MB ÷ 4 KB = 2²⁸ ÷ 2¹² = 2¹⁶ = 65,536.', 'An inverted table has one entry per frame for the whole system: 65,536 entries.', 'An ordinary table has 2²⁰ = 1,048,576 entries for each process.'],
      answer: '65,536 entries, shared by all processes', verify: 'It grows with RAM, not with the number of processes ✓.' },
    { t: 'hinglish', text: 'Bada page table todne ke teen tareeke: multi-level (page table ko bhi page karo), hashed (64-bit ke liye), inverted (har frame ki ek entry, poore system ke liye). Entry mein valid bit, protection bit, dirty bit, reference bit hote hain. Reentrant code ke pages kai process share kar sakte hain.' },
    { t: 'check', id: 'm8c', q: { type: 'mcq', q: 'An inverted page table has one entry for each:', options: ['virtual page of each process', 'physical frame', 'process', 'segment'], answer: 1, explain: 'It maps frames back to (process, page).' } }
  ] },
  { id: 'm9', title: '9. Segmentation', level: 2, blocks: [
    { t: 'p', text: 'Programmers do not think of a program as a row of equal pages. They see a **collection of logical parts**: the main program, functions, a stack, a symbol table, global data, arrays. **Segmentation** matches this view. The logical address space is a set of **segments** of different lengths, and a logical address is a pair **(segment number s, offset d)**.' },
    { t: 'p', text: 'A **segment table** has one entry per segment, holding the **base** (where the segment starts in physical memory) and the **limit** (its length). The hardware checks that d is less than the limit, then adds the base. Each segment needs one contiguous block, so segmentation has **external fragmentation** (like variable partitions), but no internal fragmentation. Protection and sharing are natural, because a whole segment such as “code” can be marked read-only or shared.' },
    { t: 'formula', name: 'Segment address translation', html: 'if (d &lt; limit[s]) physical = base[s] + d; &nbsp; else trap', vars: [['s', 'segment number'], ['d', 'offset within the segment']] },
    { t: 'table', title: 'A segment table', head: ['Segment', 'Base', 'Limit'], rows: [['0', '219', '600'], ['1', '2300', '14'], ['2', '90', '100'], ['3', '1327', '580'], ['4', '1952', '96']] },
    { t: 'example', n: '9.1', level: 1, title: 'Legal address',
      engine: { fn: 'segAddress', args: [[[219, 600], [2300, 14], [90, 100], [1327, 580], [1952, 96]], 0, 430], expect: { valid: true, physical: 649 } },
      problem: 'Using the table above, translate (0, 430).',
      steps: ['Segment 0: base 219, limit 600.', '430 < 600, legal.', 'Physical = 219 + 430 = 649.'],
      answer: '649', verify: 'Offset inside the limit ✓.' },
    { t: 'example', n: '9.2', level: 1, title: 'Another legal address',
      engine: { fn: 'segAddress', args: [[[219, 600], [2300, 14], [90, 100], [1327, 580], [1952, 96]], 1, 10], expect: { physical: 2310 } },
      problem: 'Translate (1, 10).',
      steps: ['Segment 1: base 2300, limit 14.', '10 < 14, legal → 2300 + 10 = 2310.'],
      answer: '2310', verify: '✓' },
    { t: 'example', n: '9.3', level: 2, title: 'An illegal address',
      engine: { fn: 'segAddress', args: [[[219, 600], [2300, 14], [90, 100], [1327, 580], [1952, 96]], 2, 500], expect: { valid: false } },
      problem: 'Translate (2, 500).',
      steps: ['Segment 2: base 90, limit 100.', '500 is not less than 100.', 'The hardware traps to the OS (segmentation fault).'],
      answer: 'Trap: offset beyond the segment', verify: 'Adding 90 + 500 would have reached another segment’s memory ✓.' },
    { t: 'table', title: 'Paging and segmentation', head: ['Point', 'Paging', 'Segmentation'], rows: [['Unit size', 'fixed (page)', 'variable (segment)'], ['Address', '(page, offset), one number to the programmer', '(segment, offset), two parts seen by the programmer'], ['Fragmentation', 'internal only', 'external only'], ['Matches the programmer’s view?', 'no', 'yes'], ['Table holds', 'frame number', 'base and limit']] },
    { t: 'p', text: '**Segmentation with paging** combines both: each segment is divided into pages, and each segment has its own page table. The segment gives the logical structure and protection; the paging inside it removes external fragmentation. The Intel IA-32 architecture used this scheme (segments translated to a linear address, then two-level paging).' },
    { t: 'hinglish', text: 'Segmentation program ko logical hisson (code, data, stack) mein baantta hai, har hissa alag size ka. Address = (segment, offset). Segment table mein base aur limit: offset < limit ho to base + offset, warna trap. Isme external fragmentation hota hai, internal nahi. Paging ulta.' },
    { t: 'check', id: 'm9c', q: { type: 'mcq', q: 'Segment 3 has base 1327 and limit 580. Logical address (3, 400) maps to:', options: ['1727', '1907', '400', 'trap'], answer: 0, explain: '400 < 580, so 1327 + 400 = 1727.' } }
  ] },
  { id: 'm10', title: '10. Virtual memory, demand paging and page faults', level: 2, blocks: [
    { t: 'p', text: '**Virtual memory** separates the logical memory a programmer sees from the physical memory that exists. A process can run even if only part of it is in RAM. This has three big benefits: a program can be **larger than physical memory**; more processes fit in memory at once, raising CPU use; and less I/O is needed to load or swap a program, because unused parts are never loaded. It also makes sharing libraries and memory between processes easy.' },
    { t: 'p', text: '**Demand paging** loads a page only when it is first used. A process starts with some or none of its pages in memory (**pure demand paging** starts with none). The **valid-invalid bit** in each page-table entry says whether the page is in memory. Using a page marked invalid causes a **page fault**, a trap to the OS. A page fault is not an error: it is the normal way pages arrive.' },
    { t: 'svg', title: 'The six steps of a page fault', svg: faultSvg, caption: 'After the page arrives, the same instruction runs again and this time finds the page in memory.' },
    { t: 'steps', title: 'Handling a page fault', items: ['The reference finds the entry marked invalid; the hardware traps to the OS.', 'The OS checks an internal table: an illegal reference ends the process; a legal one means the page is on disk.', 'Find a free frame (if none is free, run a page-replacement algorithm, writing the victim to disk if it is dirty).', 'Schedule a disk read of the page into the frame (the process waits; the CPU runs others).', 'When the read finishes, update the page table (valid bit, frame number).', 'Restart the instruction that caused the fault.'] },
    { t: 'p', text: 'A page fault is very expensive. A memory access takes nanoseconds, but servicing a fault (mostly disk time) takes milliseconds, about a million times longer. So the **page-fault rate p** must be tiny. If the victim page is **dirty**, it must first be written out, so servicing the fault costs two disk transfers instead of one; the dirty bit lets the OS skip the write for clean pages.' },
    { t: 'formula', name: 'Effective access time with demand paging', html: 'EAT = (1 − p) × m + p × (page-fault service time)', vars: [['p', 'page-fault rate (0 ≤ p ≤ 1)'], ['m', 'memory access time'], ['service time', 'clean: one disk transfer; dirty victim: about two']] },
    { t: 'example', n: '10.1', level: 2, title: 'One fault in a thousand',
      engine: { fn: 'faultEat', args: [0.001, 200, 8000000], expect: { eat: 8199.8 } },
      problem: 'Memory access 200 ns, page-fault service 8 ms, and one access in 1000 causes a fault. Find EAT.',
      steps: ['8 ms = 8,000,000 ns.', 'EAT = 0.999 × 200 + 0.001 × 8,000,000 = 199.8 + 8000 = 8199.8 ns.', 'That is about 8.2 μs, 41 times slower than memory.'],
      answer: '≈ 8199.8 ns (about 8.2 μs)', verify: 'Even a 0.1 percent fault rate slows memory 41 times ✓.' },
    { t: 'example', n: '10.2', level: 3, title: 'What fault rate is acceptable?',
      engine: { fn: 'maxFaultRate', args: [200, 8000000, 220], expect: { p: 0.0000025, onceIn: 399990 } },
      problem: 'Same system. We want memory to be at most 10 percent slower (EAT ≤ 220 ns). What is the largest acceptable fault rate?',
      steps: ['220 ≥ (1 − p) × 200 + p × 8,000,000 = 200 + p × 7,999,800.', 'p ≤ 20 ÷ 7,999,800 ≈ 0.0000025.', 'That is fewer than one fault in about 400,000 accesses.'],
      answer: 'p < 2.5 × 10⁻⁶ (one fault per ~400,000 accesses)', verify: 'This shows why locality of reference matters so much ✓.' },
    { t: 'example', n: '10.3', level: 3, title: 'Dirty pages',
      engine: { fn: 'faultEat', args: [0.000001, 100, 8000000, 0.7, 20000000], expect: { service: 16400000, eat: 116.3999 } },
      problem: 'Memory access 100 ns. Servicing a fault takes 8 ms if the victim is clean and 20 ms if it is dirty, and the victim is dirty 70 percent of the time. The fault rate is 10⁻⁶. Find EAT.',
      steps: ['Average service = 0.3 × 8 + 0.7 × 20 = 2.4 + 14 = 16.4 ms = 16,400,000 ns.', 'EAT = (1 − 10⁻⁶) × 100 + 10⁻⁶ × 16,400,000 = 99.9999 + 16.4 = 116.3999 ns.'],
      answer: '≈ 116.4 ns', verify: '16.4 percent slower than memory ✓.' },
    { t: 'p', text: '**Copy-on-write.** When fork() creates a child, parent and child at first share all pages, marked copy-on-write. Only when one of them writes to a page is a private copy made. This makes process creation fast, since most children call exec() at once and never touch most of the parent’s pages.' },
    { t: 'hinglish', text: 'Virtual memory se program RAM se bada ho sakta hai. Demand paging: page tabhi laao jab pehli baar chahiye. Invalid page chhoone par page fault: trap, disk se page laao, table update, instruction dobara chalao. EAT = (1 − p)m + p × service time; fault ka samay milliseconds mein, isliye p bahut chhota hona chahiye. Dirty page ho to pehle disk par likhna padta hai.' },
    { t: 'check', id: 'm10c', q: { type: 'mcq', q: 'After a page fault is serviced, the OS:', options: ['ends the process', 'restarts the instruction that caused the fault', 'skips that instruction', 'reboots'], answer: 1, explain: 'The instruction runs again, now with the page in memory.' } }
  ] },
  { id: 'm11', title: '11. Page replacement: FIFO, OPT and LRU', level: 2, blocks: [
    { t: 'p', text: 'When a page fault occurs and no frame is free, the OS must choose a **victim** page to remove. A good algorithm gives few page faults. Algorithms are compared on a **reference string** (the sequence of page numbers a process uses) with a given number of frames. Every reference to a page not in the frames is a fault, including the first reference to each page (a compulsory fault), so the fault count is at least the number of distinct pages.' },
    { t: 'table', title: 'The three main algorithms', head: ['Algorithm', 'Victim', 'Remarks'], rows: [['FIFO', 'the page that has been in memory longest', 'simple queue; may remove a heavily used page; suffers Belady’s anomaly'], ['Optimal (OPT, MIN)', 'the page that will not be used for the longest time in the future', 'fewest possible faults; needs future knowledge, so used only as a benchmark'], ['LRU', 'the page not used for the longest time in the past', 'uses the past to guess the future; close to OPT; needs hardware help']] },
    { t: 'steps', title: 'Method: count page faults', items: ['Draw one column per reference and one row per frame.', 'Hit: the page is already in a frame; copy the column, no fault.', 'Fault with a free frame: put the page in the free frame.', 'Fault with all frames full: FIFO removes the oldest loaded page; OPT looks ahead and removes the page used furthest in the future (or never again); LRU looks back and removes the page whose last use is oldest.', 'Count the faults (F) and hits (H). Hit ratio = hits ÷ references.'] },
    { t: 'example', n: '11.1', level: 2, title: 'The standard string with FIFO',
      engine: { fn: 'pageReplace', args: [GAL, 3, 'FIFO'], expect: { faults: 15, hits: 5 } },
      problem: 'Reference string 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1, 3 frames, FIFO. Count the faults.',
      steps: ['7, 0, 1: three faults filling the frames.', '2 replaces 7 (oldest); 0 hit; 3 replaces 0; 0 replaces 1; 4 replaces 2; 2 replaces 3; 3 replaces 0; 0 replaces 4.', '3 and 2 hit; 1 replaces 2; 2 replaces 3; 0 and 1 hit; 7 replaces 0; 0 replaces 1; 1 replaces 2.', 'Faults: 3 + 12 = 15; hits 5.'],
      answer: '15 page faults', verify: 'Use the page-replacement lab to see every column ✓.' },
    { t: 'example', n: '11.2', level: 2, title: 'Same string with OPT',
      engine: { fn: 'pageReplace', args: [GAL, 3, 'OPT'], expect: { faults: 9 } },
      problem: 'Same string and frames, optimal replacement.',
      steps: ['7, 0, 1 fill the frames (3 faults).', '2: of 7, 0, 1, page 7 is used furthest ahead (position 18) → replace 7.', '3: of 2, 0, 1, page 1 is used furthest (position 14) → replace 1. 4: replace 0 (used at 11; 2 and 3 sooner).', 'Continue the same way: 2 replaces 4… 7 replaces 2. Total 9 faults.'],
      answer: '9 page faults (the minimum possible)', verify: 'No algorithm can do better on this string with 3 frames ✓.' },
    { t: 'example', n: '11.3', level: 2, title: 'Same string with LRU',
      engine: { fn: 'pageReplace', args: [GAL, 3, 'LRU'], expect: { faults: 12 } },
      problem: 'Same string and frames, LRU.',
      steps: ['7, 0, 1 fill the frames (3 faults). 2 replaces 7 (least recently used). 0 hit.', '3 replaces 1 (last used at position 3). 0 hit. 4 replaces 2. 2 replaces 3. 3 replaces 0. 0 replaces 4.', '3, 2 hit; 1 replaces 0; 2 hit; 0 replaces 3; 1 hit; 7 replaces 2; 0, 1 hit.', 'Total 12 faults.'],
      answer: '12 page faults', verify: 'OPT 9 < LRU 12 < FIFO 15 ✓.' },
    { t: 'example', n: '11.4', level: 1, title: 'A short string',
      engine: { fn: 'pageReplace', args: [[7, 0, 1, 2, 0, 3, 0, 4], 3, 'FIFO'], expect: { faults: 7 } },
      problem: 'String 7 0 1 2 0 3 0 4, 3 frames. Find the FIFO faults.',
      steps: ['7, 0, 1: 3 faults. 2 replaces 7: fault. 0: hit.', '3 replaces 0 (oldest now): fault. 0 replaces 1: fault. 4 replaces 2: fault.', 'Total 7.'],
      answer: '7 faults (LRU and OPT give 6)', verify: 'FIFO threw out page 0 just before it was needed ✓.' },
    { t: 'p', text: '**Implementing LRU** exactly needs hardware: a **counter** (time stamp) in every entry, updated on each access, with a search for the smallest; or a **stack** of page numbers where a used page moves to the top and the bottom is the victim. Both are costly, so systems use approximations based on the **reference bit**, which hardware sets to 1 whenever a page is used. The **second-chance (clock)** algorithm keeps pages in a circular list: the hand looks at the page it points to; if the reference bit is 1, it clears the bit and moves on (a second chance); if it is 0, that page is the victim. The **enhanced** version also looks at the dirty bit and prefers clean, unreferenced pages.' },
    { t: 'p', text: '**Counting algorithms**: **LFU** (least frequently used) removes the page with the smallest use count; **MFU** (most frequently used) removes the one with the largest, on the idea that a page with a small count has only just arrived. Neither approximates OPT well, so neither is common. Many systems also keep a pool of free frames, so that a faulting process can start at once while the victim is written out later.' },
    { t: 'hinglish', text: 'FIFO: sabse purana page hatao. OPT: woh page hatao jo bhavishya mein sabse der se chahiye (sabse kam fault, par future pata hona chahiye). LRU: woh page hatao jo sabse pehle use hua tha (past dekho). Galvin string 3 frame: FIFO 15, LRU 12, OPT 9. Clock algorithm reference bit se LRU ka andaza lagata hai.' },
    { t: 'check', id: 'm11c', q: { type: 'mcq', q: 'Which algorithm gives the fewest page faults for every reference string?', options: ['FIFO', 'LRU', 'Optimal', 'Second chance'], answer: 2, explain: 'OPT is optimal by construction, but needs the future.' } }
  ] },
  { id: 'm12', title: '12. Belady’s anomaly and frame allocation', level: 3, blocks: [
    { t: 'p', text: 'One would expect that giving a process more frames can only reduce its page faults. For FIFO this is **not always true**: on some strings, more frames give **more** faults. This is **Belady’s anomaly**. The classic string is 1 2 3 4 1 2 5 1 2 3 4 5.' },
    { t: 'example', n: '12.1', level: 3, title: 'Belady’s anomaly',
      engine: { fn: 'pageReplace', args: [BEL, 4, 'FIFO'], expect: { faults: 10 } },
      problem: 'Count FIFO faults for 1 2 3 4 1 2 5 1 2 3 4 5 with 3 frames and with 4 frames.',
      steps: ['3 frames: 1, 2, 3 (3 faults); 4, 1, 2 replace 1, 2, 3 (3 faults); 5 replaces 4; 1, 2 hit; 3 replaces 1; 4 replaces 2; 5 hit. Total 9.', '4 frames: 1, 2, 3, 4 (4 faults); 1, 2 hit; 5 replaces 1; 1 replaces 2; 2 replaces 3; 3 replaces 4; 4 replaces 5; 5 replaces 1. Total 10.', 'More frames, more faults.'],
      answer: '3 frames → 9 faults; 4 frames → 10 faults', verify: 'LRU and OPT never do this ✓.' },
    { t: 'example', n: '12.2', level: 2, title: 'Three frames on the Belady string',
      engine: { fn: 'pageReplace', args: [BEL, 3, 'FIFO'], expect: { faults: 9 } },
      problem: 'Confirm the 3-frame count of Example 12.1.',
      steps: ['As counted in Example 12.1: 3 + 3 + 1 + 2 = 9 faults.'],
      answer: '9 faults', verify: '✓' },
    { t: 'p', text: '**Why LRU and OPT are safe.** They are **stack algorithms**: the set of pages in memory with n frames is always a subset of the set with n + 1 frames. Adding a frame can then only keep more pages, never throw out one that the smaller memory would have kept, so faults cannot increase. FIFO is not a stack algorithm, because the order of loading depends on the number of frames.' },
    { t: 'example', n: '12.3', level: 2, title: 'More frames help LRU',
      engine: { fn: 'pageReplace', args: [GAL, 4, 'LRU'], expect: { faults: 8 } },
      problem: 'How many LRU faults does the standard string give with 4 frames (compare with 12 for 3 frames)?',
      steps: ['With 4 frames, pages 7, 0, 1, 2 fit at first; later references replace only the least recently used of four.', 'The total comes to 8 faults.'],
      answer: '8 faults (fewer than 12)', verify: 'A stack algorithm can only improve with more frames ✓.' },
    { t: 'p', text: '**Allocating frames.** Each process needs a minimum number of frames, set by the architecture (an instruction that can touch several pages must have all of them in memory at once). Beyond that, **equal allocation** gives each of n processes ⌊m ÷ n⌋ of the m frames. **Proportional allocation** gives each process frames in proportion to its size: aᵢ = (sᵢ ÷ S) × m, where S is the total size. Priority can be used instead of size.' },
    { t: 'formula', name: 'Proportional allocation', html: 'a<sub>i</sub> = ⌊(s<sub>i</sub> ÷ S) × m⌋, &nbsp; S = Σ s<sub>i</sub>', vars: [['sᵢ', 'size (or priority) of process i'], ['m', 'free frames']] },
    { t: 'example', n: '12.4', level: 2, title: 'Proportional allocation',
      engine: { fn: 'propAlloc', args: ['10 127', 62], expect: { frames: [4, 57], equal: 31 } },
      problem: '62 free frames are shared by a 10-page process and a 127-page process. Compare equal and proportional allocation.',
      steps: ['Equal: 62 ÷ 2 = 31 each, which wastes frames on the small process.', 'Proportional: S = 137. a₁ = 10 ÷ 137 × 62 = 4.5 → 4; a₂ = 127 ÷ 137 × 62 = 57.5 → 57.', 'One frame is left over after rounding down; it can stay in the free pool.'],
      answer: 'Equal 31 + 31; proportional 4 + 57', verify: '4 + 57 = 61 ≤ 62 ✓.' },
    { t: 'p', text: '**Global and local replacement.** With **global** replacement a process may take a frame from any process, so a high-priority process can grow, but each process’s fault rate depends on the others. With **local** replacement it chooses only among its own frames, which is more predictable but may leave frames unused elsewhere. Global replacement gives higher throughput and is more common.' },
    { t: 'hinglish', text: 'Belady’s anomaly: FIFO mein frame badhane par fault badh sakte hain (1 2 3 4 1 2 5 1 2 3 4 5: 3 frame 9, 4 frame 10). LRU aur OPT stack algorithm hain, inme yeh nahi hota. Frame allocation: equal = m ÷ n, proportional = (size ÷ kul size) × m.' },
    { t: 'check', id: 'm12c', q: { type: 'mcq', q: 'Belady’s anomaly can occur with:', options: ['LRU', 'Optimal', 'FIFO', 'all stack algorithms'], answer: 2, explain: 'FIFO is not a stack algorithm.' } }
  ] },
  { id: 'm13', title: '13. Thrashing and the working-set model', level: 3, blocks: [
    { t: 'p', text: 'If a process does not have enough frames for the pages it is actively using, it faults, replaces a page it needs again soon, faults again, and so on. It spends more time paging than executing. This is **thrashing**. It feeds on itself: CPU use falls because every process is waiting for the disk, a naive scheduler sees the idle CPU and admits **more** processes, they take frames from the others, and paging gets even worse.' },
    { t: 'svg', title: 'CPU use and the degree of multiprogramming', svg: thrashSvg, caption: 'Up to a point, more processes keep the CPU busier. Past it, they fight over frames and CPU use collapses.' },
    { t: 'p', text: 'The cause is explained by **locality of reference**: at any time a process uses a small set of pages (a locality), such as the code and data of the current function, and it moves from one locality to another over time. If the frames given to a process cover its current locality, it faults only when it moves to a new locality. If they do not, it thrashes.' },
    { t: 'p', text: 'The **working-set model** (Denning) measures the locality. Choose a window Δ (delta) of recent references. The **working set** WS(t) is the set of distinct pages referenced in the last Δ references. Its size WSSᵢ estimates how many frames process i needs now. If the total demand D = ΣWSSᵢ is more than the number of frames m, thrashing will occur, so the OS **suspends** a process and gives its frames to the others; if there are spare frames, it can admit another process. Δ must be chosen with care: too small misses the locality, too large spans several localities.' },
    { t: 'formula', name: 'Working set and total demand', html: 'WS(t, Δ) = distinct pages in references t − Δ + 1 … t; &nbsp; D = Σ WSS<sub>i</sub>; &nbsp; D &gt; m ⇒ thrashing', vars: [['Δ', 'working-set window'], ['WSSᵢ', 'size of process i’s working set'], ['m', 'total frames']] },
    { t: 'example', n: '13.1', level: 2, title: 'A working set',
      engine: { fn: 'workingSet', args: [WS, 10, 10], expect: { set: [1, 2, 5, 6, 7], size: 5 } },
      problem: 'References: 2 6 1 5 7 7 7 7 5 1 6 2 3 4 1 2 3 4 4 4 3 4 3 4 4 4 … With Δ = 10, find the working set just after the 10th reference.',
      steps: ['The first 10 references are 2 6 1 5 7 7 7 7 5 1.', 'Distinct pages: 1, 2, 5, 6, 7.', 'WSS = 5.'],
      answer: 'WS = {1, 2, 5, 6, 7}, size 5', verify: 'Repeated 7s count once ✓.' },
    { t: 'example', n: '13.2', level: 2, title: 'The locality shrinks',
      engine: { fn: 'workingSet', args: [WS, 10, 26], expect: { set: [3, 4], size: 2 } },
      problem: 'Same string, Δ = 10. Find the working set just after the 26th reference.',
      steps: ['References 17 to 26 are 3 4 4 4 3 4 3 4 4 4.', 'Distinct pages: 3 and 4.', 'WSS = 2: the process has moved into a small loop and now needs only 2 frames.'],
      answer: 'WS = {3, 4}, size 2', verify: 'The working set follows the process from one locality to the next ✓.' },
    { t: 'p', text: '**Page-fault frequency (PFF)** is a more direct control. The OS sets an upper and a lower bound on each process’s fault rate. A rate above the upper bound means the process needs more frames (give it one, or suspend a process if none are free); a rate below the lower bound means it has too many (take one away). PFF is simpler to run than the working-set model.' },
    { t: 'table', title: 'Curing thrashing', head: ['Remedy', 'How it helps'], rows: [['Reduce the degree of multiprogramming', 'suspend or swap out processes so the rest get enough frames'], ['Working-set model', 'admit or suspend processes so that ΣWSS ≤ frames'], ['Page-fault frequency', 'add or remove frames to keep each fault rate between bounds'], ['Local replacement', 'stops one thrashing process from stealing frames from all the others'], ['More physical memory', 'raises the point at which thrashing starts']] },
    { t: 'example', n: '13.3', level: 2, title: 'Will the system thrash?',
      problem: 'Four processes have working-set sizes 12, 20, 9 and 15 frames. The system has 50 frames. Will it thrash? What should the OS do?',
      steps: ['D = 12 + 20 + 9 + 15 = 56.', 'D = 56 > m = 50, so the processes cannot all keep their working sets: thrashing.', 'Suspend one process (for example the 9-frame one, leaving D = 47 ≤ 50) and resume it later when frames free up.'],
      answer: 'Yes (56 > 50); suspend a process', verify: 'After suspension 47 ≤ 50 ✓.' },
    { t: 'hinglish', text: 'Thrashing: process ke paas apne zaroori pages ke liye frame kam hain, isliye woh paging mein hi laga rehta hai aur CPU khaali baitha rehta hai. Working set = pichhle Δ references mein aaye alag-alag pages. Sab ka working set jod (D) frames se zyada ho to thrashing; ek process ko suspend karo. PFF bhi fault rate ke hisaab se frame deta-leta hai.' },
    { t: 'check', id: 'm13c', q: { type: 'mcq', q: 'Very high paging activity with low CPU utilisation is called:', options: ['swapping', 'thrashing', 'compaction', 'spooling'], answer: 1, explain: 'Processes spend their time waiting for pages.' } },
    { t: 'lab', lab: 'memory', name: 'Memory management lab', text: 'Place requests with first, best, worst and next fit, translate paged and segmented addresses, find paging sizes, compute effective access time and find a working set.' },
    { t: 'lab', lab: 'paging', name: 'Page replacement simulator', text: 'Step through FIFO, LRU and OPT on any reference string and see Belady’s anomaly.' }
  ] }
  ],
  exam: {
    prelims: ['Address binding times; logical vs physical address; MMU, relocation and limit registers', 'First, best, worst and next fit placement', 'Internal vs external fragmentation; compaction', 'Paging: page number, offset and physical address', 'Bits, number of pages and frames, page-table size', 'TLB and effective access time; multi-level tables', 'Hierarchical, hashed and inverted page tables; valid, dirty and reference bits; shared pages', 'Segmentation: base, limit, trap; paging vs segmentation', 'Demand paging, page-fault steps, EAT with fault rate, dirty pages', 'FIFO, OPT and LRU fault counts; clock algorithm', 'Belady’s anomaly and stack algorithms; equal and proportional allocation', 'Thrashing, locality, working set and page-fault frequency'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this topic is available in this project’s verified sources, so none is shown as a PYQ. Memory management (partitioning, paging, segmentation) and virtual memory (demand paging, page replacement, thrashing) are standard parts of the operating-system units of the STET and TRE Computer Science syllabi (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['The CPU makes logical addresses; the MMU adds the relocation register after checking the limit register.', 'Binding can happen at compile, load or execution time; only execution-time binding allows moving a running process.', 'First fit takes the first big-enough hole, best fit the smallest, worst fit the largest; leftovers stay in the list.', 'Internal fragmentation is waste inside a block (paging, fixed partitions); external is waste between blocks (variable partitions, segmentation).', 'Paging: p = ⌊address ÷ page size⌋, d = remainder, physical = f × page size + d; no external fragmentation.', 'Offset bits = log₂(page size); pages = logical size ÷ page size; table size = pages × entry size.', 'TLB: EAT = h(t + m) + (1 − h)(t + 2m); each extra page-table level adds m to a miss.', 'Multi-level, hashed and inverted tables shrink page tables; inverted has one entry per frame.', 'Segmentation uses (s, d) with base and limit: legal if d < limit, physical = base + d.', 'Demand paging: invalid page → fault → load from disk → restart; EAT = (1 − p)m + p × service.', 'FIFO, OPT and LRU on the standard string with 3 frames: 15, 9 and 12 faults; FIFO shows Belady’s anomaly.', 'Thrashing happens when total working-set demand exceeds the frames; suspend processes or use PFF.'],
    dates: [],
    terms: [['Logical address', 'address made by the CPU'], ['MMU', 'hardware that maps logical to physical addresses'], ['Hole', 'a free block of memory'], ['Compaction', 'moving processes to join free holes'], ['Frame / page', 'fixed-size block of physical / logical memory'], ['TLB', 'fast cache of page-table entries'], ['Inverted page table', 'one entry per physical frame'], ['Page fault', 'reference to a page not in memory'], ['Dirty bit', 'page has been modified'], ['Belady’s anomaly', 'more frames giving more faults (FIFO)'], ['Working set', 'pages used in the last Δ references'], ['Thrashing', 'more time paging than executing']],
    memory: ['Fits: First = first, Best = smallest, Worst = largest.', 'Internal = inside the box; External = between the boxes.', 'Address = page | offset; only the page part changes.', 'TLB miss = one extra trip to memory per level.', 'Fault cost: nanoseconds vs milliseconds.', 'Galvin string, 3 frames: FIFO 15, LRU 12, OPT 9.', 'Belady: 1 2 3 4 1 2 5 1 2 3 4 5 → 9 vs 10.']
  },
  formulaSheet: [['Relocation', 'physical = relocation + logical (if logical < limit)'], ['Page and offset', 'p = ⌊A ÷ P⌋, d = A mod P'], ['Physical address', 'f × P + d'], ['Offset bits', 'log₂(page size)'], ['Pages', 'logical space ÷ page size'], ['Page-table size', 'pages × entry size'], ['Levels', '⌈page bits ÷ log₂(P ÷ entry size)⌉'], ['TLB EAT', 'h(t + m) + (1 − h)(t + (k + 1)m), k = levels'], ['Demand-paging EAT', '(1 − p)m + p × service'], ['Internal fragmentation', '⌈S ÷ P⌉ × P − S'], ['Segment address', 'base + d if d < limit'], ['Proportional allocation', 'aᵢ = (sᵢ ÷ S) × m']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'The address generated by the CPU is called the:', options: ['physical address', 'logical address', 'frame address', 'absolute address'], answer: 1, explain: 'The MMU turns it into a physical address.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'Execution-time address binding requires:', options: ['a linker only', 'hardware support such as an MMU', 'recompiling the program', 'nothing'], answer: 1, explain: 'Every address is translated at run time.', label: 'AI-generated practice' },
    { id: 'q3', type: 'mcq', difficulty: 'E', q: 'Relocation register 10000, limit 4000. Logical address 4200 gives:', options: ['14200', '4200', 'a trap', '5800'], answer: 2, explain: '4200 is not less than 4000.', label: 'AI-generated practice' },
    { id: 'q4', type: 'mcq', difficulty: 'M', q: 'Holes 100K, 500K, 200K, 300K, 600K. Using first fit, the request 417K (after 212K has been placed) goes to:', options: ['500K', '600K', '288K', '300K'], answer: 1, explain: '212K took the 500K hole (leaving 288K); the first hole ≥ 417K is now 600K.', label: 'AI-generated practice', engine: { fn: 'memFit', args: ['100 500 200 300 600', '212 417', 'first'], expect: { placed: [500, 600] } } },
    { id: 'q5', type: 'mcq', difficulty: 'M', q: 'Holes 200K, 400K, 600K, 500K, 300K, 250K and requests 357K, 210K, 468K, 491K. Which strategy places all four?', options: ['first fit', 'best fit', 'worst fit', 'none'], answer: 1, explain: 'Best fit: 357 → 400, 210 → 250, 468 → 500, 491 → 600.', label: 'AI-generated practice', engine: { fn: 'memFit', args: ['200 400 600 500 300 250', '357 210 468 491', 'best'], expect: { unallocated: [] } } },
    { id: 'q6', type: 'mcq', difficulty: 'M', q: 'With the holes and requests of the previous question, worst fit fails to place:', options: ['357K only', '468K and 491K', '491K only', 'nothing'], answer: 1, explain: '357 → 600, 210 → 500; the largest hole left is 400, too small for 468 and 491.', label: 'AI-generated practice', engine: { fn: 'memFit', args: ['200 400 600 500 300 250', '357 210 468 491', 'worst'], expect: { unallocated: [468, 491] } } },
    { id: 'q7', type: 'mcq', difficulty: 'E', q: 'Free memory is enough in total but split into small non-contiguous holes. This is:', options: ['internal fragmentation', 'external fragmentation', 'thrashing', 'paging'], answer: 1, explain: 'The waste is between allocated blocks.', label: 'AI-generated practice' },
    { id: 'q8', type: 'mcq', difficulty: 'M', q: 'Page size 4 KB. A process of 9000 bytes wastes how many bytes to internal fragmentation?', options: ['808', '3288', '4096', '0'], answer: 1, explain: '3 pages = 12288; 12288 − 9000 = 3288.', label: 'AI-generated practice', engine: { fn: 'pageFrag', args: [9000, 4096], expect: { waste: 3288 } } },
    { id: 'q9', type: 'mcq', difficulty: 'E', q: 'Compaction is used to reduce:', options: ['internal fragmentation', 'external fragmentation', 'page faults', 'TLB misses'], answer: 1, explain: 'It joins holes into one block.', label: 'AI-generated practice' },
    { id: 'q10', type: 'mcq', difficulty: 'M', q: 'Page size 1 KB; page 3 is in frame 2. The physical address of logical address 3500 is:', options: ['2476', '3500', '2048', '428'], answer: 0, explain: 'p = 3, d = 428; 2 × 1024 + 428 = 2476.', label: 'AI-generated practice', engine: { fn: 'pageAddress', args: [3500, 1024, [5, 6, 1, 2]], expect: { page: 3, offset: 428, physical: 2476 } } },
    { id: 'q11', type: 'mcq', difficulty: 'M', q: 'Page size 2 KB. Logical address 5000 has page number and offset:', options: ['2 and 904', '2 and 952', '3 and 904', '1 and 2952'], answer: 0, explain: '5000 ÷ 2048 = 2 remainder 904.', label: 'AI-generated practice', engine: { fn: 'pageAddress', args: [5000, 2048, [0, 1, 7]], expect: { page: 2, offset: 904 } } },
    { id: 'q12', type: 'mcq', difficulty: 'M', q: 'A 32-bit system uses 4 KB pages. The number of page-number bits is:', options: ['12', '20', '22', '32'], answer: 1, explain: '32 − 12 = 20.', label: 'AI-generated practice', engine: { fn: 'pagingSizes', args: [{ logicalBits: 32, pageBytes: 4096 }], expect: { pageBits: 20 } } },
    { id: 'q13', type: 'mcq', difficulty: 'M', q: '32-bit logical addresses, 4 KB pages, 4-byte entries. The page-table size per process is:', options: ['1 MB', '4 MB', '4 KB', '16 MB'], answer: 1, explain: '2²⁰ × 4 B = 4 MB.', label: 'AI-generated practice', engine: { fn: 'pagingSizes', args: [{ logicalBits: 32, pageBytes: 4096, pteBytes: 4 }], expect: { pageTableBytes: 4194304 } } },
    { id: 'q14', type: 'mcq', difficulty: 'M', q: 'Physical memory 64 MB and page size 4 KB. The number of frames is:', options: ['4096', '16384', '65536', '1024'], answer: 1, explain: '2²⁶ ÷ 2¹² = 2¹⁴ = 16384.', label: 'AI-generated practice', engine: { fn: 'pagingSizes', args: [{ logicalBits: 32, physicalBytes: 67108864, pageBytes: 4096 }], expect: { frames: 16384 } } },
    { id: 'q15', type: 'mcq', difficulty: 'H', q: '46-bit virtual addresses, 8 KB pages and 4-byte entries. How many levels of paging are needed if each table fits in one page?', options: ['2', '3', '4', '5'], answer: 1, explain: 'Page bits = 46 − 13 = 33; one page holds 2048 = 2¹¹ entries; ⌈33 ÷ 11⌉ = 3.', label: 'AI-generated practice', engine: { fn: 'pagingSizes', args: [{ logicalBits: 46, pageBytes: 8192, pteBytes: 4 }], expect: { levels: 3 } } },
    { id: 'q16', type: 'mcq', difficulty: 'E', q: 'The TLB is:', options: ['a disk cache', 'a fast cache of page-table entries', 'the page table itself', 'a type of RAM chip'], answer: 1, explain: 'It saves one memory access on a hit.', label: 'AI-generated practice' },
    { id: 'q17', type: 'mcq', difficulty: 'M', q: 'TLB 20 ns, memory 100 ns, hit ratio 0.8. EAT is:', options: ['120 ns', '140 ns', '220 ns', '160 ns'], answer: 1, explain: '0.8 × 120 + 0.2 × 220 = 140.', label: 'AI-generated practice', engine: { fn: 'tlbEat', args: [0.8, 20, 100], expect: { eat: 140 } } },
    { id: 'q18', type: 'mcq', difficulty: 'M', q: 'Memory 100 ns, TLB time negligible, hit ratio 0.95. EAT is:', options: ['100 ns', '105 ns', '110 ns', '195 ns'], answer: 1, explain: '0.95 × 100 + 0.05 × 200 = 105.', label: 'AI-generated practice', engine: { fn: 'tlbEat', args: [0.95, 0, 100], expect: { eat: 105 } } },
    { id: 'q19', type: 'mcq', difficulty: 'H', q: 'Two-level paging, memory 150 ns, TLB 10 ns, hit ratio 0.9. EAT is:', options: ['175 ns', '190 ns', '205 ns', '160 ns'], answer: 1, explain: 'Hit 160, miss 10 + 450 = 460; 0.9 × 160 + 0.1 × 460 = 144 + 46 = 190.', label: 'AI-generated practice', engine: { fn: 'tlbEat', args: [0.9, 10, 150, 2], expect: { eat: 190 } } },
    { id: 'q20', type: 'mcq', difficulty: 'M', q: 'An inverted page table has one entry per:', options: ['logical page', 'physical frame', 'process', 'segment'], answer: 1, explain: 'It is indexed by frame.', label: 'AI-generated practice' },
    { id: 'q21', type: 'mcq', difficulty: 'E', q: 'Which bit shows that a page has been modified?', options: ['valid bit', 'reference bit', 'dirty bit', 'protection bit'], answer: 2, explain: 'A dirty page must be written back before replacement.', label: 'AI-generated practice' },
    { id: 'q22', type: 'mcq', difficulty: 'M', q: 'Segment table: segment 3 base 1327, limit 580. Logical address (3, 600) gives:', options: ['1927', '1907', 'a trap', '600'], answer: 2, explain: '600 is not less than 580.', label: 'AI-generated practice', engine: { fn: 'segAddress', args: [[[219, 600], [2300, 14], [90, 100], [1327, 580]], 3, 600], expect: { valid: false } } },
    { id: 'q23', type: 'mcq', difficulty: 'M', q: 'Segment 4 has base 1952 and limit 96. (4, 95) maps to:', options: ['2047', '2048', 'trap', '1857'], answer: 0, explain: '95 < 96, so 1952 + 95 = 2047.', label: 'AI-generated practice', engine: { fn: 'segAddress', args: [[[219, 600], [2300, 14], [90, 100], [1327, 580], [1952, 96]], 4, 95], expect: { physical: 2047 } } },
    { id: 'q24', type: 'mcq', difficulty: 'E', q: 'Segmentation suffers from:', options: ['internal fragmentation', 'external fragmentation', 'Belady’s anomaly', 'no fragmentation'], answer: 1, explain: 'Segments are variable-sized contiguous blocks.', label: 'AI-generated practice' },
    { id: 'q25', type: 'mcq', difficulty: 'E', q: 'Demand paging loads a page:', options: ['when the program starts', 'only when it is first referenced', 'at every context switch', 'never'], answer: 1, explain: 'Pages come in on demand.', label: 'AI-generated practice' },
    { id: 'q26', type: 'mcq', difficulty: 'M', q: 'Memory 100 ns, fault service 10 ms, fault rate 0.0001. EAT is about:', options: ['100 ns', '1100 ns', '10,100 ns', '200 ns'], answer: 1, explain: '0.9999 × 100 + 0.0001 × 10,000,000 = 99.99 + 1000 ≈ 1100 ns.', label: 'AI-generated practice', engine: { fn: 'faultEat', args: [0.0001, 100, 10000000], expect: { eat: 1099.99 } } },
    { id: 'q27', type: 'mcq', difficulty: 'H', q: 'Memory 200 ns, fault service 8 ms. For EAT within 220 ns, the fault rate must be below about:', options: ['2.5 × 10⁻⁶', '2.5 × 10⁻³', '10⁻⁴', '0.1'], answer: 0, explain: 'p ≤ 20 ÷ 7,999,800.', label: 'AI-generated practice', engine: { fn: 'maxFaultRate', args: [200, 8000000, 220], expect: { p: 0.0000025 } } },
    { id: 'q28', type: 'mcq', difficulty: 'M', q: 'String 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1 with 3 frames: FIFO page faults are:', options: ['9', '12', '15', '20'], answer: 2, explain: 'Standard result, recomputed by the engine.', label: 'AI-generated practice', engine: { fn: 'pageReplace', args: [GAL, 3, 'FIFO'], expect: { faults: 15 } } },
    { id: 'q29', type: 'mcq', difficulty: 'M', q: 'Same string, 3 frames, LRU faults:', options: ['9', '10', '12', '15'], answer: 2, explain: 'LRU gives 12.', label: 'AI-generated practice', engine: { fn: 'pageReplace', args: [GAL, 3, 'LRU'], expect: { faults: 12 } } },
    { id: 'q30', type: 'mcq', difficulty: 'M', q: 'Same string, 3 frames, optimal faults:', options: ['8', '9', '11', '12'], answer: 1, explain: 'OPT gives 9.', label: 'AI-generated practice', engine: { fn: 'pageReplace', args: [GAL, 3, 'OPT'], expect: { faults: 9 } } },
    { id: 'q31', type: 'mcq', difficulty: 'H', q: 'String 1 2 3 4 2 1 5 6 2 1 2 3 7 6 3 2 1 2 3 6 with 4 frames: LRU faults are:', options: ['8', '10', '12', '14'], answer: 1, explain: 'Recomputed by the engine (FIFO 14, OPT 8).', label: 'AI-generated practice', engine: { fn: 'pageReplace', args: [[1, 2, 3, 4, 2, 1, 5, 6, 2, 1, 2, 3, 7, 6, 3, 2, 1, 2, 3, 6], 4, 'LRU'], expect: { faults: 10 } } },
    { id: 'q32', type: 'mcq', difficulty: 'H', q: 'Same string as the previous question with 3 frames: FIFO faults are:', options: ['14', '15', '16', '11'], answer: 2, explain: 'FIFO 16, LRU 15, OPT 11 with 3 frames.', label: 'AI-generated practice', engine: { fn: 'pageReplace', args: [[1, 2, 3, 4, 2, 1, 5, 6, 2, 1, 2, 3, 7, 6, 3, 2, 1, 2, 3, 6], 3, 'FIFO'], expect: { faults: 16 } } },
    { id: 'q33', type: 'mcq', difficulty: 'M', q: 'For 1 2 3 1 2 4 with 3 frames and FIFO, the number of faults is:', options: ['3', '4', '5', '6'], answer: 1, explain: '1, 2, 3 fault; 1, 2 hit; 4 faults.', label: 'AI-generated practice', engine: { fn: 'pageReplace', args: [[1, 2, 3, 1, 2, 4], 3, 'FIFO'], expect: { faults: 4 } } },
    { id: 'q34', type: 'mcq', difficulty: 'M', q: 'Which algorithm suffers from Belady’s anomaly?', options: ['LRU', 'OPT', 'FIFO', 'none'], answer: 2, explain: 'FIFO is not a stack algorithm.', label: 'AI-generated practice', engine: { fn: 'pageReplace', args: [BEL, 4, 'FIFO'], expect: { faults: 10 } } },
    { id: 'q35', type: 'mcq', difficulty: 'M', q: 'The second-chance (clock) algorithm approximates:', options: ['FIFO', 'LRU', 'OPT', 'MFU'], answer: 1, explain: 'It uses the reference bit to keep recently used pages.', label: 'AI-generated practice' },
    { id: 'q36', type: 'mcq', difficulty: 'M', q: '93 frames are shared proportionally by processes of 10, 40 and 100 pages. The 100-page process gets:', options: ['31', '62', '66', '93'], answer: 1, explain: '100 ÷ 150 × 93 = 62.', label: 'AI-generated practice', engine: { fn: 'propAlloc', args: ['10 40 100', 93], expect: { frames: [6, 24, 62] } } },
    { id: 'q37', type: 'mcq', difficulty: 'E', q: 'High paging activity with very low CPU utilisation is:', options: ['fragmentation', 'thrashing', 'swapping', 'spooling'], answer: 1, explain: 'Processes wait for pages instead of running.', label: 'AI-generated practice' },
    { id: 'q38', type: 'mcq', difficulty: 'M', q: 'References 1 2 1 3 4 4 3 2 with Δ = 4. The working set after the 8th reference is:', options: ['{2, 3, 4}', '{1, 2, 3, 4}', '{3, 4}', '{2}'], answer: 0, explain: 'The last 4 references are 4 4 3 2.', label: 'AI-generated practice', engine: { fn: 'workingSet', args: ['1 2 1 3 4 4 3 2', 4, 8], expect: { set: [2, 3, 4] } } },
    { id: 'q39', type: 'mcq', difficulty: 'M', q: 'To cure thrashing, the OS should:', options: ['add more processes', 'reduce the degree of multiprogramming', 'use FIFO', 'increase the time slice'], answer: 1, explain: 'Fewer processes leave each one enough frames.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Logical vs physical address?', a: 'Made by the CPU vs seen by memory; the MMU maps one to the other.' }, { q: 'Relocation with limit?', a: 'If logical < limit, physical = relocation + logical; else trap.' },
    { q: 'First, best, worst fit?', a: 'First big-enough hole; smallest big-enough; largest.' }, { q: 'Internal vs external fragmentation?', a: 'Waste inside a block vs between blocks.' },
    { q: 'Compaction?', a: 'Moving processes so free holes join; needs dynamic relocation.' }, { q: 'Paging translation?', a: 'p = A ÷ P, d = A mod P, physical = f × P + d.' },
    { q: 'Offset bits?', a: 'log₂(page size).' }, { q: 'Page-table size?', a: 'Number of pages × entry size.' },
    { q: 'TLB EAT?', a: 'h(t + m) + (1 − h)(t + 2m).' }, { q: 'Inverted page table?', a: 'One entry per physical frame for the whole system.' },
    { q: 'Segment translation?', a: 'If d < limit: base + d; else trap.' }, { q: 'Demand-paging EAT?', a: '(1 − p)m + p × fault service time.' },
    { q: 'Page-fault steps?', a: 'Trap, check, find frame, read page, update table, restart.' }, { q: 'Standard string, 3 frames?', a: 'FIFO 15, LRU 12, OPT 9.' },
    { q: 'Belady’s anomaly?', a: 'FIFO can give more faults with more frames.' }, { q: 'Stack algorithms?', a: 'LRU and OPT; no Belady’s anomaly.' },
    { q: 'Working set?', a: 'Distinct pages in the last Δ references.' }, { q: 'Thrashing cure?', a: 'Lower multiprogramming; working set or page-fault frequency control.' }
  ]
});
})();
