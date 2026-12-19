/* FULL CHAPTER — Pointers, Dynamic Memory, Structures, Unions and File Handling in C:
   Pointer fundamentals (memory addresses, & and *, declaration, pointer size on 32-bit vs 64-bit, pointer arithmetic);
   Pointers and arrays (array-to-pointer decay, *(a + i) == a[i] == i[a], pointer to 2D array int (*p)[3] vs array of
   pointers int *p[3], pointer to pointer int **pp);
   Special pointers (NULL, void *, const pointer combinations, function pointers, wild and dangling pointers);
   Dynamic memory allocation (<stdlib.h>: stack vs heap, malloc, calloc, realloc, free, memory leaks, double-free);
   Structures (struct declaration, memory layout and padding/alignment, . vs ->, nested structs, arrays of structs,
   pointers to structs, pass-by-value vs pass-by-pointer);
   Unions vs Structures (shared memory, sizeof(union), enum, typedef, bit fields);
   Text and binary file handling (<stdio.h>: FILE *, fopen modes r/w/a/r+/w+/a+/rb/wb, fclose, EOF, fgetc/fputc,
   fgets/fputs, fprintf/fscanf);
   Binary I/O and random access (fread/fwrite, fseek with SEEK_SET/SEEK_CUR/SEEK_END, ftell, rewind, feof);
   Command-line arguments (int main(int argc, char *argv[]), argv[0], atoi/strtol);
   Exam facts, C pointer/struct/file traps and revision strategy.
   Covers syllabus chapters C.5 (Pointers) and C.6 (Structures, unions and files) for STET Paper II and BPSC TRE CS.
   Written for Bihar Exam Academy 2027 (original explanations). Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

var ptrMemSvg = (function () {
  var o = '<svg viewBox="0 0 680 235" role="img" aria-label="Pointer memory diagram showing integer variable x holding 42 at address 0x1000, pointer variable p at address 0x2000 storing 0x1000 and pointing to x, and pointer arithmetic p + 1 advancing by 4 bytes to 0x1004." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Memory Layout: Pointer Variable, Dereference (*p) and Pointer Arithmetic (p + 1)', { anchor: 'middle', size: 13, bold: true });
  // Pointer box p
  o += rect(28, 56, 175, 86, HI, 8, ACC);
  o += t(115, 76, 'int *p = &x;', { anchor: 'middle', size: 12, bold: true, mono: true });
  o += rect(46, 88, 139, 34, 'var(--surface)', 4, ACC);
  o += t(115, 110, '0x1000', { anchor: 'middle', size: 14, bold: true, mono: true, fill: ACC });
  o += t(115, 158, 'Address of p (&p): 0x2000', { anchor: 'middle', size: 11, mono: true, fill: 'var(--ink2)' });
  o += t(115, 174, 'Size: 4 B (32-bit) / 8 B (64-bit)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  // Arrow p -> x
  o += arrow(203, 105, 290, 105, ACC);
  o += t(246, 95, 'points to', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(246, 122, '*p == 42', { anchor: 'middle', size: 11, mono: true });
  // Contiguous int cells
  var cells = [
    ['0x1000', '42', 'x / *p', OK, ACC],
    ['0x1004', '85', '*(p + 1)', DIM, 'var(--line)'],
    ['0x1008', '91', '*(p + 2)', DIM, 'var(--line)']
  ];
  cells.forEach(function (c, i) {
    var x = 294 + i * 122;
    o += rect(x, 56, 114, 86, c[3], 8, c[4]);
    o += t(x + 57, 76, c[0], { anchor: 'middle', size: 11, mono: true, fill: 'var(--ink2)' });
    o += rect(x + 14, 86, 86, 34, 'var(--surface)', 4, c[4]);
    o += t(x + 57, 108, c[1], { anchor: 'middle', size: 15, bold: true, mono: true });
    o += t(x + 57, 158, c[2], { anchor: 'middle', size: 11, bold: i === 0, mono: true });
  });
  // Jump arrows below for p + 1 and p + 2
  o += arrow(351, 178, 473, 178, ACC);
  o += t(412, 196, 'p + 1  (+4 B = +1 x sizeof(int))', { anchor: 'middle', size: 11, mono: true, fill: ACC });
  o += arrow(473, 178, 595, 178, 'var(--ink2)', true);
  o += t(534, 214, 'p + 2  (+8 B = +2 x sizeof(int))', { anchor: 'middle', size: 11, mono: true, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var ptr2dSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Comparison of pointer-to-pointer (int **pp), array of pointers (int *arr[3]), and pointer to 2D array row (int (*p)[3])." style="' + S + ';max-width:680px;width:100%">';
  // Left panel: Pointer to pointer
  o += rect(14, 14, 210, 238, 'var(--surface)', 8);
  o += t(119, 36, 'Pointer to Pointer (int **pp)', { anchor: 'middle', size: 12, bold: true });
  o += rect(49, 50, 140, 42, HI, 6, ACC) + t(119, 68, 'pp = 0x3000', { anchor: 'middle', size: 11, bold: true, mono: true }) + t(119, 84, 'addr: 0x4000', { anchor: 'middle', size: 10, mono: true, fill: 'var(--ink2)' });
  o += arrow(119, 92, 119, 118, ACC);
  o += rect(49, 120, 140, 42, DIM, 6, 'var(--ink2)') + t(119, 138, 'p = 0x1000', { anchor: 'middle', size: 11, bold: true, mono: true }) + t(119, 154, 'addr: 0x3000', { anchor: 'middle', size: 10, mono: true, fill: 'var(--ink2)' });
  o += arrow(119, 162, 119, 188, ACC);
  o += rect(49, 190, 140, 42, OK, 6, ACC) + t(119, 208, 'x = 77', { anchor: 'middle', size: 12, bold: true, mono: true }) + t(119, 224, '**pp == *p == 77', { anchor: 'middle', size: 10, mono: true, fill: 'var(--ink2)' });
  // Right top: Array of pointers
  o += rect(240, 14, 426, 114, 'var(--surface)', 8);
  o += t(453, 34, 'Array of 3 Pointers: int *arr[3]  (3 separate pointers)', { anchor: 'middle', size: 12, bold: true });
  var rows = [['arr[0]', '0x5000', '10', '20'], ['arr[1]', '0x6200', '30', '40'], ['arr[2]', '0x7900', '50', '60']];
  rows.forEach(function (r, i) {
    var y = 46 + i * 25;
    o += rect(256, y, 110, 20, HI, 3, ACC) + t(311, y + 14, r[0] + ' -> ' + r[1], { anchor: 'middle', size: 10, mono: true });
    o += arrow(366, y + 10, 412, y + 10, ACC);
    o += rect(416, y, 60, 20, OK, 3) + t(446, y + 14, r[2], { anchor: 'middle', size: 10, bold: true, mono: true });
    o += rect(480, y, 60, 20, DIM, 3) + t(510, y + 14, r[3], { anchor: 'middle', size: 10, mono: true });
    o += t(552, y + 14, 'non-contiguous rows OK', { size: 10, fill: 'var(--ink2)' });
  });
  // Right bottom: Pointer to 2D array
  o += rect(240, 140, 426, 112, 'var(--surface)', 8);
  o += t(453, 160, 'Pointer to Array of 3 ints: int (*p)[3]  (1 pointer, step = 12 B)', { anchor: 'middle', size: 12, bold: true });
  o += rect(256, 178, 86, 40, HI, 6, ACC) + t(299, 195, 'p', { anchor: 'middle', size: 12, bold: true, mono: true }) + t(299, 211, '0x1000', { anchor: 'middle', size: 10, mono: true });
  o += arrow(342, 198, 382, 198, ACC);
  // Row 0
  o += rect(386, 174, 124, 28, OK, 4, ACC) + t(448, 192, 'Row 0: [1, 2, 3]', { anchor: 'middle', size: 11, bold: true, mono: true });
  o += t(518, 192, 'p (0x1000)', { size: 10, mono: true, fill: ACC });
  // Row 1
  o += rect(386, 208, 124, 28, DIM, 4) + t(448, 226, 'Row 1: [4, 5, 6]', { anchor: 'middle', size: 11, mono: true });
  o += t(518, 226, 'p + 1 (0x100C)', { size: 10, mono: true, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var stackHeapSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Memory segments showing Stack growing downward with local pointer p and Heap growing upward with a dynamically allocated block from malloc or calloc, released by free." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Process Memory Layout: Stack (Automatic) vs Heap (Dynamic via <stdlib.h>)', { anchor: 'middle', size: 13, bold: true });
  // Stack box
  o += rect(28, 42, 240, 188, 'var(--surface)', 8);
  o += t(148, 64, 'STACK (Auto-managed, LIFO)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += rect(48, 76, 200, 44, HI, 6, ACC);
  o += t(148, 95, 'main() frame: int *p', { anchor: 'middle', size: 11, bold: true, mono: true });
  o += t(148, 111, 'p = 0x7F00  (8 B on 64-bit)', { anchor: 'middle', size: 10, mono: true, fill: 'var(--ink2)' });
  o += rect(48, 130, 200, 36, DIM, 6);
  o += t(148, 152, 'int n = 4;  (4 B local)', { anchor: 'middle', size: 11, mono: true });
  o += arrow(148, 174, 148, 208, 'var(--ink2)', true);
  o += t(148, 222, 'Grows downward; freed on return', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Arrow across Stack -> Heap
  o += arrow(248, 98, 408, 98, ACC);
  o += t(328, 88, 'p = malloc(4 * 4)', { anchor: 'middle', size: 11, bold: true, mono: true, fill: ACC });
  o += t(328, 114, 'free(p); p = NULL;', { anchor: 'middle', size: 10, mono: true, fill: 'var(--ink2)' });
  // Heap box
  o += rect(392, 42, 260, 188, 'var(--surface)', 8);
  o += t(522, 64, 'HEAP (Programmer-managed)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += rect(412, 76, 220, 56, OK, 6, ACC);
  o += t(522, 95, '0x7F00 .. 0x7F0F  (16 bytes)', { anchor: 'middle', size: 11, bold: true, mono: true });
  o += t(522, 112, 'malloc: garbage | calloc: 0, 0, 0, 0', { anchor: 'middle', size: 10, mono: true });
  o += t(522, 126, 'realloc: resize / relocate block', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += rect(412, 142, 220, 34, DIM, 6);
  o += t(522, 163, 'Unallocated free heap pool', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += arrow(522, 208, 522, 180, 'var(--ink2)', true);
  o += t(522, 222, 'Grows upward; persists until free()', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var structUnionSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Memory layout comparison between struct S (16 bytes with 3 bytes of alignment padding) and union U (8 bytes shared by all members)." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Struct vs Union Memory Layout (char c [1 B], int i [4 B], double d [8 B])', { anchor: 'middle', size: 13, bold: true });
  // Struct row
  o += t(20, 56, 'struct S  (sizeof = 16 B, separate slots + alignment padding):', { size: 12, bold: true });
  var sb = [
    [20, 40, 'c', '1 B', OK],
    [62, 114, 'padding', '3 B', DIM],
    [178, 152, 'int i', '4 B', HI],
    [332, 328, 'double d', '8 B', OK]
  ];
  sb.forEach(function (b) {
    o += rect(b[0], 66, b[1], 42, b[4], 4, b[4] === DIM ? 'var(--line)' : ACC);
    o += t(b[0] + b[1] / 2, 85, b[2], { anchor: 'middle', size: 11, bold: b[4] !== DIM, mono: b[4] !== DIM });
    o += t(b[0] + b[1] / 2, 101, b[3], { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  });
  o += t(20, 122, 'Byte 0', { size: 10, mono: true, fill: 'var(--ink2)' });
  o += t(62, 122, '1..3', { size: 10, mono: true, fill: 'var(--ink2)' });
  o += t(178, 122, '4..7', { size: 10, mono: true, fill: 'var(--ink2)' });
  o += t(332, 122, '8..15', { size: 10, mono: true, fill: 'var(--ink2)' });
  // Union row
  o += t(20, 154, 'union U  (sizeof = 8 B, all members start at Byte 0 and overlap):', { size: 12, bold: true });
  o += rect(20, 164, 328, 44, OK, 4, ACC);
  o += rect(20, 164, 164, 28, HI, 4, ACC);
  o += rect(20, 164, 42, 18, 'var(--surface)', 3, ACC);
  o += t(41, 177, 'c', { anchor: 'middle', size: 10, bold: true, mono: true });
  o += t(116, 182, 'int i (bytes 0..3)', { anchor: 'middle', size: 10, bold: true, mono: true });
  o += t(246, 198, 'double d (bytes 0..7)', { anchor: 'middle', size: 11, bold: true, mono: true });
  o += t(368, 184, 'Only ONE member holds a valid value', { size: 11, bold: true, fill: ACC });
  o += t(368, 200, 'at any moment; writing one overwrites others.', { size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var fileSeekSvg = (function () {
  var o = '<svg viewBox="0 0 680 215" role="img" aria-label="File stream byte positions illustrating SEEK_SET at byte 0, SEEK_CUR at the current offset, SEEK_END at EOF, ftell returning current byte offset, and rewind jumping to byte 0." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Random File Access: fseek() Origins (SEEK_SET, SEEK_CUR, SEEK_END) & ftell()', { anchor: 'middle', size: 13, bold: true });
  var bytes = ['0: B', '1: I', '2: H', '3: A', '4: R', '5: _', '6: C', '7: S', 'EOF'];
  bytes.forEach(function (lbl, i) {
    var x = 28 + i * 70;
    var fill = i === 0 ? OK : i === 4 ? HI : i === 8 ? DIM : 'var(--surface)';
    var st = (i === 0 || i === 4 || i === 8) ? ACC : 'var(--line)';
    o += rect(x, 76, 64, 42, fill, 5, st);
    o += t(x + 32, 102, lbl, { anchor: 'middle', size: 12, bold: i === 0 || i === 4 || i === 8, mono: true });
  });
  // SEEK_SET pointer
  o += arrow(60, 44, 60, 74, ACC);
  o += t(60, 38, 'SEEK_SET (0)', { anchor: 'middle', size: 11, bold: true, mono: true, fill: ACC });
  // SEEK_CUR pointer
  o += arrow(340, 44, 340, 74, ACC);
  o += t(340, 38, 'SEEK_CUR (ftell() = 4)', { anchor: 'middle', size: 11, bold: true, mono: true, fill: ACC });
  // SEEK_END pointer
  o += arrow(620, 44, 620, 74, ACC);
  o += t(620, 38, 'SEEK_END (8)', { anchor: 'middle', size: 11, bold: true, mono: true, fill: ACC });
  // Movement arrows below
  o += arrow(340, 140, 480, 140, ACC);
  o += t(410, 158, 'fseek(fp, +2, SEEK_CUR) -> byte 6', { anchor: 'middle', size: 10, mono: true, fill: ACC });
  o += arrow(620, 174, 480, 174, 'var(--ink2)');
  o += t(550, 192, 'fseek(fp, -2, SEEK_END) -> byte 6', { anchor: 'middle', size: 10, mono: true });
  o += arrow(340, 174, 60, 174, ACC, true);
  o += t(200, 192, 'rewind(fp)  [same as fseek(fp, 0, SEEK_SET) + clears EOF/err]', { anchor: 'middle', size: 10, mono: true, fill: ACC });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-c-pointers-files',
  title: 'Pointers, Dynamic Memory, Structures, Unions and File Handling in C',
  kind: 'full',
  verifiedNote: 'All C code snippets, pointer arithmetic traces, struct padding calculations, union sizes, file-mode behaviours and command-line argument traces conform to the ISO C99/C11 standard, Kernighan & Ritchie (The C Programming Language, 2nd ed.), and Yashavant Kanetkar (Let Us C). Practice questions are AI-generated (labelled).',
  intro: {
    about: 'This chapter completes the C programming syllabus for STET Paper II and BPSC TRE Computer Science, covering **Unit C.5 (Pointers)** and **Unit C.6 (Structures, Unions and Files)**. You will master how C addresses raw memory with pointers, allocates heap storage dynamically at runtime, models composite records with structs, unions, enums and bit fields, persists data to text and binary files, and parses command-line arguments.',
    why: 'Pointers, dynamic memory, structures and file I/O are the single highest-scoring and most trap-prone area of C programming in Bihar STET, BPSC TRE, GATE and university CS exams. Almost every C output-tracing MCQ tests pointer arithmetic, `*(a + i)` equivalence, `const` qualifiers, `sizeof(struct)` vs `sizeof(union)`, `fopen` modes or `fseek`/`ftell` offsets.',
    outcomes: [
      'Compute exact byte addresses using pointer arithmetic (`p + k`, `p - q`) and distinguish pointer size (4 B on 32-bit, 8 B on 64-bit) from target type size.',
      'Translate freely between array subscripting (`a[i]`, `i[a]`, `a[i][j]`) and pointer dereferencing (`*(a + i)`, `*(*(a + i) + j)`), and differentiate `int (*p)[3]` from `int *p[3]`.',
      'Classify `NULL`, `void *`, `const` pointer variants, function pointers, wild pointers and dangling pointers, and spot illegal dereferences instantly.',
      'Allocate, resize and release heap memory safely with `malloc`, `calloc`, `realloc` and `free`, avoiding memory leaks and double-free bugs.',
      'Calculate `sizeof(struct)` with alignment padding vs `sizeof(union)` with shared storage, use `.` vs `->`, and declare `enum`, `typedef` and bit fields.',
      'Choose the right `fopen` mode (`r`, `w`, `a`, `r+`, `w+`, `a+`, `rb`, `wb`), perform text and binary I/O (`fgetc`, `fgets`, `fprintf`, `fread`, `fwrite`), and navigate files with `fseek`, `ftell` and `rewind`.',
      'Trace `int main(int argc, char *argv[])` invocations and convert CLI strings with `atoi` and `strtol`.'
    ],
    prereq: [
      'Basic C data types, operators, control flow and functions (Units C.1–C.3)',
      '1D/2D arrays and null-terminated strings in C (Unit C.4)',
      'Hexadecimal number notation for reading memory addresses'
    ]
  },
  topics: [
    // =========================================================================
    // TOPIC 1: Pointer Fundamentals
    // =========================================================================
    {
      id: 't1-pointer-fundamentals',
      title: '1. Pointer Fundamentals and Pointer Arithmetic',
      level: 1,
      blocks: [
        { t: 'p', text: 'Every variable in a running C program occupies one or more consecutive bytes in main memory (RAM), and each byte carries a unique numeric **memory address** (usually written in hexadecimal, such as `0x1000`). A **pointer** is simply a variable whose value is the memory address of another variable (or function). Instead of storing data directly, a pointer stores *where* that data lives.' },
        { t: 'callout', kind: 'analogy', title: 'House vs house address on a slip of paper', text: 'Think of an `int` variable `x = 42` as a house containing the number 42. Its memory address (`0x1000`) is the street address painted on the gate. A pointer `int *p = &x;` is a slip of paper on which you write `0x1000`. Reading `p` shows the address on the slip; dereferencing `*p` walks to that house and reads or changes the 42 inside.' },
        { t: 'h', text: 'The two core unary pointer operators: & and *' },
        { t: 'list', items: [
          '**Address-of operator (`&`):** Placed before an lvalue (a named variable, array element or struct member), `&x` yields the starting memory address of `x`. You cannot apply `&` to a literal constant (`&42`), an arithmetic expression (`&(a + b)`), or a `register` variable.',
          '**Dereference / indirection operator (`*`):** Placed before a pointer expression, `*p` accesses the object stored at the address held by `p`. Reading `*p` fetches the value; assigning `*p = 99;` overwrites the original variable `x` through the pointer.',
          '**Declaration syntax:** `data_type *ptr_name;` declares `ptr_name` as a pointer to `data_type`. Here `*` is a *type declarator*, not the dereference operator. Always attach `*` close to the variable name when declaring multiple variables: `int *p, q;` declares `p` as `int *` and `q` as a plain `int` — a classic exam trap.'
        ] },
        { t: 'code', lang: 'c', title: 'Declaring, initialising and dereferencing a pointer', code: '#include <stdio.h>\n\nint main(void) {\n    int x = 42;\n    int *p = &x;      /* p holds address of x */\n\n    printf("x  = %d\\n", x);         /* 42 */\n    printf("&x = %p\\n", (void *)&x); /* e.g., 0x1000 */\n    printf("p  = %p\\n", (void *)p);  /* same: 0x1000 */\n    printf("*p = %d\\n", *p);        /* 42 (value at 0x1000) */\n\n    *p = 100;         /* modifies x indirectly */\n    printf("x  = %d\\n", x);         /* 100 */\n    return 0;\n}' },
        { t: 'h', text: 'Pointer size vs target type size' },
        { t: 'p', text: 'A common misconception among beginners is that a `double *` takes 8 bytes while a `char *` takes 1 byte. In reality, **all data pointers on a given architecture have the exact same size** because every pointer stores a memory address of the machine word width: **4 bytes on a 32-bit system** and **8 bytes on a 64-bit system**, regardless of whether the target is `char`, `int`, `double` or a 500-byte `struct`.' },
        { t: 'p', text: 'Why, then, does C require a target type in `int *p` or `double *q`? For two essential reasons: **(1) Dereferencing width** — the compiler must know how many bytes to read or write at `*p` (1 byte for `char *`, 4 bytes for `int *`, 8 bytes for `double *`) and how to interpret those bits (signed integer vs IEEE 754 float); and **(2) Scaling in pointer arithmetic** — adding 1 to a pointer must advance to the next *element*, not merely the next byte.' },
        { t: 'table', title: 'sizeof(pointer) vs sizeof(*pointer) on 32-bit and 64-bit systems', head: ['Declaration', 'sizeof(p) on 32-bit', 'sizeof(p) on 64-bit', 'sizeof(*p) (typical)'], rows: [
          ['`char *pc`', '4 bytes', '8 bytes', '1 byte'],
          ['`int *pi`', '4 bytes', '8 bytes', '4 bytes'],
          ['`float *pf`', '4 bytes', '8 bytes', '4 bytes'],
          ['`double *pd`', '4 bytes', '8 bytes', '8 bytes'],
          ['`struct Student *ps`', '4 bytes', '8 bytes', 'sizeof(struct Student)']
        ] },
        { t: 'svg', svg: ptrMemSvg, caption: 'Pointer p stores the starting address of x (0x1000). Dereferencing *p reads 42; pointer arithmetic p + 1 jumps forward by sizeof(int) = 4 bytes to 0x1004.' },
        { t: 'h', text: 'Pointer arithmetic rules' },
        { t: 'p', text: 'C restricts arithmetic on pointers to operations that make sense over contiguous memory (such as an array). If `p` is a pointer of type `T *` holding byte address `A`, then:' },
        { t: 'list', items: [
          '**Addition of an integer (`p + k`):** Yields byte address `A + k × sizeof(T)`. For example, if `int *p = (int *)1000` and `sizeof(int) == 4`, then `p + 3` equals `1000 + 3 × 4 = 1012` (not 1003).',
          '**Subtraction of an integer (`p - k`):** Yields byte address `A - k × sizeof(T)`.',
          '**Increment / decrement (`p++`, `++p`, `p--`, `--p`):** Moves `p` forward or backward by exactly `sizeof(T)` bytes. Remember precedence: `*p++` parses as `*(p++)` (fetch current `*p`, then advance `p`), whereas `(*p)++` increments the value stored at `*p` without moving `p`.',
          '**Pointer subtraction (`p2 - p1`):** Valid only when both pointers point into the **same array** (or one past its end). It returns a signed integer of type `ptrdiff_t` equal to `(addr(p2) - addr(p1)) / sizeof(T)` — the number of **elements** separating them, not raw bytes.',
          '**Relational comparison (`==`, `!=`, `<`, `<=`, `>`, `>=`):** Valid for pointers into the same array (and `==`/`!=` is always valid against `NULL`).',
          '**Illegal operations:** You can **never** add two pointers (`p1 + p2`), multiply or divide a pointer (`p * 2`, `p / 2`), apply modulo (`p % 2`), or perform bitwise operations directly on pointers. The compiler rejects all of these.'
        ] },
        { t: 'callout', kind: 'trap', title: 'Exam trap: *p++ vs ++*p vs (*p)++', text: 'Unary `*` and prefix `++` have the same precedence and associate **right-to-left**, while postfix `++` has higher precedence than `*`. Therefore: `*p++` evaluates `*(p++)` (returns old `*p`, advances pointer `p`); `(*p)++` returns old `*p` and increments the target variable; `++*p` evaluates `++(*p)` (increments target variable first, returns new value); `*++p` evaluates `*(++p)` (advances `p` first, then dereferences the new location).' },
        { t: 'example', n: '1.1', level: 1, title: 'Pointer arithmetic address calculation across data types', problem: 'Suppose `sizeof(char) = 1`, `sizeof(int) = 4`, and `sizeof(double) = 8`. Three pointers `pc` (`char *`), `pi` (`int *`), and `pd` (`double *`) all hold the base address `2000`. Find the byte addresses of `pc + 5`, `pi + 5`, and `pd - 2`.', steps: [
          'Formula: `new_address = base_address + k × sizeof(*ptr)`.',
          'For `char *pc`: `pc + 5 = 2000 + 5 × 1 = 2005`.',
          'For `int *pi`: `pi + 5 = 2000 + 5 × 4 = 2020`.',
          'For `double *pd`: `pd - 2 = 2000 - 2 × 8 = 1984`.'
        ], answer: '`pc + 5 = 2005`, `pi + 5 = 2020`, `pd - 2 = 1984`.', verify: 'Notice each step scales strictly by `sizeof(*ptr)`, never by `sizeof(ptr)`.' },
        { t: 'example', n: '1.2', level: 2, title: 'Pointer subtraction and *p++ trace', problem: 'Given `int a[] = {10, 20, 30, 40, 50};`, `int *p = &a[1];`, and `int *q = &a[4];` (assume `sizeof(int) = 4` and `a` starts at `1000`). Find the values of `q - p`, `(char *)q - (char *)p`, and what `int v = *p++;` assigns to `v` and `*p`.', steps: [
          '`p` points to `a[1]` (address `1004`, value `20`); `q` points to `a[4]` (address `1016`, value `50`).',
          '`q - p` = `(1016 - 1004) / sizeof(int) = 12 / 4 = 3` elements.',
          '`(char *)q - (char *)p` = `(1016 - 1004) / sizeof(char) = 12 / 1 = 12` bytes.',
          'In `int v = *p++;`, postfix `++` binds tighter than `*`, so `v` receives the current `*p` (`20`), and then `p` advances to `&a[2]` (`1008`), making the new `*p` equal to `30`.'
        ], answer: '`q - p = 3`, `(char *)q - (char *)p = 12`, `v = 20`, and after the statement `*p = 30`.', verify: 'Pointer subtraction returns element distance (`4 - 1 = 3`), whereas casting to `char *` measures raw byte distance (`3 × 4 = 12`).' },
        { t: 'hinglish', text: '**Hinglish recap:** Pointer ek aisa variable hai jo kisi doosre variable ka **memory address** store karta hai. `&` address nikalta hai aur `*` us address par rakhi value padhta/badalta hai. Pointer ka khud ka size hamesha system ke hisaab se fix hota hai (**32-bit par 4 B, 64-bit par 8 B**), chahe wo `char *` ho ya `double *`. Pointer arithmetic mein `p + k` ka matlab `p + k × sizeof(*p)` bytes aage badhna hota hai; do pointers ko kabhi joda (`p1 + p2`) ya multiply nahi kiya ja sakta.' }
      ]
    },

    // =========================================================================
    // TOPIC 2: Pointers and Arrays
    // =========================================================================
    {
      id: 't2-pointers-arrays',
      title: '2. Pointers, 1D/2D Arrays and Pointer-to-Pointer',
      level: 2,
      blocks: [
        { t: 'p', text: 'In C, arrays and pointers are closely intertwined yet fundamentally distinct types. Whenever an array name `a` appears in almost any expression, C performs **array-to-pointer decay**: the array expression automatically converts into a pointer to its first element, `&a[0]`, of type `T *`. Because of this decay, array indexing in C is literally defined by the ISO standard in terms of pointer addition and dereferencing.' },
        { t: 'h', text: 'The equivalence: *(a + i) == a[i] == i[a]' },
        { t: 'p', text: 'The subscript operator `E1[E2]` is defined by the C standard as identical to `*((E1) + (E2))`. Since pointer-plus-integer addition is commutative (`a + i` equals `i + a`), all four of the following expressions fetch the exact same element:' },
        { t: 'list', items: [
          '`a[i]` — standard array indexing.',
          '`*(a + i)` — pointer addition followed by dereference.',
          '`*(i + a)` — commutative addition.',
          '`i[a]` — surprising but 100% valid ISO C! For example, `2[a]` evaluates to `*(2 + a)` which is `a[2]`. Examiners love putting `3[arr]` in output-tracing MCQs.'
        ] },
        { t: 'h', text: 'Three critical exceptions where an array does NOT decay' },
        { t: 'p', text: 'Although `a` decays to `&a[0]` in most expressions, an array is **not** a pointer variable. Its name represents a fixed block of memory and cannot be reassigned (`a++` or `a = p` is a **compile-time error** because `a` is not a modifiable lvalue). Moreover, array-to-pointer decay does **not** happen in three specific contexts:' },
        { t: 'list', items: [
          '**`sizeof(a)`:** Returns the total size of the entire array in bytes (`N × sizeof(T)`), whereas `sizeof(p)` returns only the pointer size (4 or 8 bytes).',
          '**`&a` (address-of operator):** Yields a pointer to the **entire array** of type `int (*)[N]`, not `int *`. Although `&a` and `a` print the same numeric starting address, `a + 1` advances by `sizeof(int)` (4 B), whereas `&a + 1` jumps past the **entire array** (`N × 4` B)!',
          '**String literal initialising a `char` array:** `char s[] = "Patna";` copies the 6 bytes (`P, a, t, n, a, \\0`) into a writable array rather than decaying to a pointer.'
        ] },
        { t: 'callout', kind: 'exam', title: 'High-frequency exam identity: a + 1 vs &a + 1', text: 'For `int a[5]` at address `1000` (`sizeof(int) = 4`): `a` is `1000`, `a + 1` is `1004` (+4 B), `&a` is `1000`, and `&a + 1` is **`1020`** (+20 B, jumping over all 5 integers). Also, `*(&a + 1) - 1` points directly to the last element `a[4]`!' },
        { t: 'h', text: '2D arrays, pointer to array int (*p)[3] vs array of pointers int *p[3]' },
        { t: 'p', text: 'C stores 2D arrays in **row-major order**: for `int m[2][3]`, row 0 (`m[0][0], m[0][1], m[0][2]`) is followed immediately in memory by row 1 (`m[1][0], m[1][1], m[1][2]`). When `m` decays, it decays to a pointer to its first *row* — an array of 3 `int`s — so its decayed type is **`int (*)[3]`**, NOT `int **`. To access element `m[i][j]` using pointers, you dereference twice: `*(*(m + i) + j)`.' },
        { t: 'p', text: 'Because `[]` has **higher precedence** than `*`, parentheses completely change the meaning of a declaration:' },
        { t: 'table', title: 'Array of pointers vs Pointer to an array', head: ['Feature', 'Array of pointers: `int *p[3]`', 'Pointer to array: `int (*p)[3]`'], rows: [
          ['Meaning', '`p` is an array of 3 elements, each of type `int *`', '`p` is a single pointer pointing to an array of 3 `int`s'],
          ['`sizeof(p)` (64-bit)', '`3 × 8 = 24` bytes', '`8` bytes (one pointer)'],
          ['`sizeof(*p)` (4 B `int`)', '`8` bytes (`p[0]` is `int *`)', '`3 × 4 = 12` bytes (one full row of 3 `int`s)'],
          ['`p + 1` advances by', '`sizeof(int *)` (8 B on 64-bit)', '`3 × sizeof(int)` (12 B, skips an entire row)'],
          ['Typical use', 'Jagged arrays, array of strings (`char *names[3]`), `char *argv[]`', 'Passing a 2D array `int m[R][3]` to a function']
        ] },
        { t: 'h', text: 'Pointer to pointer (int **pp)' },
        { t: 'p', text: 'A **pointer to a pointer** (double pointer) stores the address of another pointer variable: `int x = 77; int *p = &x; int **pp = &p;`. Dereferencing once (`*pp`) yields `p` (the address of `x`); dereferencing twice (`**pp`) yields `77` (the value of `x`). Double pointers are indispensable for **(1)** modifying a caller\'s pointer inside a function (e.g., updating the head pointer of a linked list), **(2)** dynamically allocating a 2D jagged matrix on the heap, and **(3)** receiving `char **argv` in `main`.' },
        { t: 'svg', svg: ptr2dSvg, caption: 'Left: double indirection int **pp -> int *p -> int x. Top right: array of 3 pointers int *arr[3] pointing to independent rows. Bottom right: single row-pointer int (*p)[3] stepping 12 bytes per increment.' },
        { t: 'code', lang: 'c', title: '2D array traversal via row pointer and double pointer', code: '#include <stdio.h>\n\nint main(void) {\n    int m[2][3] = { {10, 20, 30}, {40, 50, 60} };\n    int (*row)[3] = m;          /* pointer to an array of 3 ints */\n\n    printf("%d\\n", *(*(row + 1) + 2));  /* m[1][2] = 60 */\n    printf("%d\\n", 1[row][2]);          /* also m[1][2] = 60 */\n\n    int x = 77, *p = &x, **pp = &p;\n    **pp = 99;                          /* changes x to 99 */\n    printf("x = %d\\n", x);\n    return 0;\n}' },
        { t: 'example', n: '2.1', level: 2, title: 'Tracing &a + 1 and *(ptr - 1)', problem: 'Predict the output of the following C fragment:\n`int a[5] = {2, 4, 6, 8, 10};`\n`int *ptr = (int *)(&a + 1);`\n`printf("%d %d", *(a + 1), *(ptr - 1));`', steps: [
          '`a` decays to `&a[0]`, so `a + 1` points to `a[1]`, and `*(a + 1)` prints `4`.',
          '`&a` has type `int (*)[5]`, so `&a + 1` advances by `5 × sizeof(int)` — landing immediately *past* the last element `a[4]`.',
          'Casting `(&a + 1)` to `int *` gives `ptr` pointing one `int` past `a[4]`.',
          'Subtracting 1 from `ptr` moves back by `1 × sizeof(int)` to `&a[4]`, so `*(ptr - 1)` prints `10`.'
        ], answer: '`4 10`', verify: 'This is a famous GATE/STET question: `a + 1` steps by 1 element, while `&a + 1` steps by the entire array length.' },
        { t: 'example', n: '2.2', level: 3, title: 'Pointer to 2D array address calculation', problem: 'A 2D array `int m[3][4]` starts at byte address `5000` (`sizeof(int) = 4`). What are the byte addresses of `m + 1`, `*(m + 1) + 2`, and `&m + 1`?', steps: [
          'Each row holds 4 `int`s = `4 × 4 = 16` bytes; the whole array holds `3 × 4 = 12` `int`s = `48` bytes.',
          '`m` decays to `int (*)[4]`, so `m + 1` skips 1 full row: `5000 + 16 = 5016`.',
          '`*(m + 1)` is row 1 (`m[1]`), which decays to `int *` at `5016`. Adding `2` skips 2 `int`s (`8` B): `5016 + 8 = 5024` (address of `m[1][2]`).',
          '`&m` has type `int (*)[3][4]`, so `&m + 1` skips the entire 2D array (`48` B): `5000 + 48 = 5048`.'
        ], answer: '`m + 1 = 5016`, `*(m + 1) + 2 = 5024`, `&m + 1 = 5048`.', verify: 'Check `m[1][2]` via row-major formula: `5000 + (1 × 4 + 2) × 4 = 5000 + 24 = 5024`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Array ka naam `a` expression mein `&a[0]` ban jaata hai, isliye `a[i]`, `*(a + i)`, aur `i[a]` teeno bilkul barabar hain. Par `a` ek constant base address hai — `a++` compile error deta hai! Yaad rakhein: `int *p[3]` ka matlab hai **3 pointers ka array**, jabki `int (*p)[3]` ka matlab hai **ek aisa pointer jo 3 ints ke array ko point kare** (2D array ki poori row).' }
      ]
    },

    // =========================================================================
    // TOPIC 3: Special Pointers
    // =========================================================================
    {
      id: 't3-special-pointers',
      title: '3. Special Pointers: NULL, void *, const, Function, Wild and Dangling',
      level: 2,
      blocks: [
        { t: 'p', text: 'Beyond ordinary typed data pointers, C defines several specialised pointer categories that appear constantly in systems code and competitive examinations. Knowing the exact compiler rules and runtime hazards for each category prevents both segmentation faults and tricky MCQ mistakes.' },
        { t: 'h', text: 'NULL pointer' },
        { t: 'p', text: 'A **NULL pointer** is a pointer explicitly assigned the null pointer constant `NULL` (defined in `<stddef.h>`, `<stdio.h>` and `<stdlib.h>`, typically `(void *)0` or `0`). It is guaranteed by the C standard to compare unequal to the address of any valid object or function. Standard uses include: **(1)** initialising a pointer when no valid target exists yet, **(2)** signalling failure from library functions (`malloc`, `fopen`, `strstr`), and **(3)** marking the end of linked lists and `argv[argc]`. **Dereferencing a `NULL` pointer causes Undefined Behaviour** — on modern OSes, an immediate **segmentation fault (SIGSEGV)**.' },
        { t: 'h', text: 'Generic pointer: void *' },
        { t: 'p', text: 'A **`void *` (generic pointer)** can hold the memory address of an object of *any* data type without an explicit cast in C (note: C++ requires a cast, C does not). This is why `malloc()`, `calloc()`, `memcpy()`, and `qsort()` all use `void *`. However, because the compiler does not know the target object\'s size or type, **two operations are illegal on a `void *` in standard ISO C**:' },
        { t: 'list', items: [
          '**Direct dereferencing (`*vp`) is a compile-time error:** You must first cast `vp` to a concrete pointer type, e.g., `*(int *)vp`.',
          '**Pointer arithmetic (`vp + 1`, `vp++`) is illegal in standard ISO C** because `sizeof(void)` is undefined (though GCC provides a non-standard extension treating `sizeof(void)` as 1 byte — for exams, always follow ISO C: arithmetic on `void *` is invalid).'
        ] },
        { t: 'h', text: 'const pointers: read right-to-left' },
        { t: 'p', text: 'The `const` keyword can lock the **pointee (data)**, the **pointer (address)**, or **both**. The golden rule used by C compilers and toppers alike is the **Clockwise / Right-to-Left reading rule**: read the declaration backwards from the variable name to see what `const` sits immediately next to.' },
        { t: 'table', title: 'The three const pointer combinations', head: ['Declaration', 'Read right-to-left', 'Modify `*p` (value)?', 'Modify `p` (address)?'], rows: [
          ['`const int *p` (or `int const *p`)', '`p` is a pointer to `const int`', '**No** (compile error)', '**Yes** (`p = &y;` OK)'],
          ['`int *const p = &x;`', '`p` is a `const` pointer to `int`', '**Yes** (`*p = 20;` OK)', '**No** (must initialise; cannot reassign)'],
          ['`const int *const p = &x;`', '`p` is a `const` pointer to `const int`', '**No** (compile error)', '**No** (compile error)']
        ] },
        { t: 'callout', kind: 'shortcut', title: 'One-second exam check for const pointers', text: 'Look at the position of `const` relative to `*`: if `const` is to the **left** of `*`, the **data (`*p`)** is constant. If `const` is to the **right** of `*`, the **pointer (`p`)** is constant. If `const` appears on **both** sides of `*`, both are constant.' },
        { t: 'h', text: 'Function pointers' },
        { t: 'p', text: 'Just like variables, compiled functions reside in memory (the text/code segment) and have starting addresses. A **function pointer** stores the address of a function with a matching signature. Syntax: `return_type (*fp)(param_types);`. Again, the parentheses around `(*fp)` are mandatory: `int (*fp)(int, int)` is a pointer to a function returning `int`, whereas `int *fp(int, int)` is a function declaration returning `int *`. Function pointers power **callbacks** (such as the comparator passed to `qsort()`), jump tables, and state machines.' },
        { t: 'code', lang: 'c', title: 'void *, const pointers and function pointer in action', code: '#include <stdio.h>\n\nint add(int a, int b) { return a + b; }\n\nint main(void) {\n    int x = 10, y = 20;\n    void *vp = &x;\n    printf("void* -> %d\\n", *(int *)vp);   /* cast required before * */\n\n    const int *p1 = &x;   /* *p1 = 5; ILLEGAL | p1 = &y; OK */\n    int *const p2 = &x;   /* *p2 = 5; OK      | p2 = &y; ILLEGAL */\n\n    int (*fp)(int, int) = add;             /* or &add */\n    printf("fp(3, 4) = %d\\n", fp(3, 4));   /* or (*fp)(3, 4) -> 7 */\n    return 0;\n}' },
        { t: 'h', text: 'Wild pointers vs Dangling pointers' },
        { t: 'p', text: 'Exam questions frequently test the exact distinction between these two dangerous bugs:' },
        { t: 'list', items: [
          '**Wild pointer:** An **uninitialised** local pointer (`int *p;`) containing whatever garbage bit pattern happened to sit on the stack. Dereferencing `*p = 5;` writes to a random memory address, causing corruption or a crash. **Fix:** Always initialise pointers to a valid address or `NULL` (`int *p = NULL;`).',
          '**Dangling pointer:** A pointer that *used* to point to valid memory, but that memory has since been **freed or gone out of scope**. It arises in three classic ways: **(a)** after `free(p)` without setting `p = NULL;`, **(b)** returning the address of a local (automatic) stack variable from a function (`int *f() { int x = 5; return &x; }`), and **(c)** accessing a block-scoped variable after its `{ ... }` block ends. **Fix:** Set `p = NULL;` immediately after `free(p)`, and never return addresses of non-static local variables.'
        ] },
        { t: 'example', n: '3.1', level: 2, title: 'Identifying legal vs illegal const pointer statements', problem: 'Given `int a = 5, b = 10; const int *p = &a; int *const q = &b;`, classify each of the four statements as **Valid** or **Compile Error**: (1) `*p = 6;`, (2) `p = &b;`, (3) `*q = 12;`, (4) `q = &a;`.', steps: [
          'In `const int *p`, `const` is to the **left** of `*`, so `*p` is read-only while `p` can move.',
          'Therefore (1) `*p = 6;` is a **Compile Error**, and (2) `p = &b;` is **Valid**.',
          'In `int *const q`, `const` is to the **right** of `*`, so `q` is locked to `&b` while `*q` can be modified.',
          'Therefore (3) `*q = 12;` is **Valid** (sets `b = 12`), and (4) `q = &a;` is a **Compile Error**.'
        ], answer: '(1) Compile Error, (2) Valid, (3) Valid, (4) Compile Error.', verify: 'Left of `*` locks value; right of `*` locks pointer.' },
        { t: 'example', n: '3.2', level: 2, title: 'Spotting wild, dangling and void * errors', problem: 'Identify the exact pointer bug in each snippet:\n(A) `int *p; *p = 10;`\n(B) `int *p = malloc(4); free(p); *p = 10;`\n(C) `int x = 9; void *v = &x; printf("%d", *v);`', steps: [
          'In (A), `p` is never initialised before dereferencing — it is a **wild pointer**.',
          'In (B), `p` pointed to valid heap memory, which was released by `free(p)`. Dereferencing `p` afterwards uses a **dangling pointer**.',
          'In (C), `v` has type `void *`, which cannot be dereferenced directly without typecasting to `(int *)` — a **compile-time error**.'
        ], answer: '(A) Wild pointer, (B) Dangling pointer, (C) Illegal dereference of `void *` (needs `*(int *)v`).', verify: 'Uninitialised = wild; freed/out-of-scope = dangling; untyped = `void *`.' },
        { t: 'hinglish', text: '**Hinglish recap:** `NULL` pointer kahin point nahi karta. `void *` kisi bhi type ka address rakh sakta hai, par dereference karne se pehle **typecast** zaroori hai. `const` mein trick yaad rakhein: `*` ke **left** mein `const` toh value fix, `*` ke **right** mein `const` toh address fix. Bina initialise kiya pointer **wild pointer** hota hai, aur `free()` ya local variable khatam hone ke baad bacha pointer **dangling pointer** hota hai.' }
      ]
    },

    // =========================================================================
    // TOPIC 4: Dynamic Memory Allocation
    // =========================================================================
    {
      id: 't4-dynamic-memory',
      title: '4. Dynamic Memory Allocation (<stdlib.h>)',
      level: 2,
      blocks: [
        { t: 'p', text: 'Static and automatic arrays require their size to be fixed at compile time (or limited to small stack frames). When a program does not know how much data it will process until runtime — such as reading *n* student records from a file or building a linked list — C provides **dynamic memory allocation** on the **heap** through four functions declared in **`<stdlib.h>`**: `malloc()`, `calloc()`, `realloc()`, and `free()`.' },
        { t: 'h', text: 'Stack vs Heap memory' },
        { t: 'table', title: 'Stack vs Heap comparison', head: ['Property', 'Stack', 'Heap'], rows: [
          ['Allocation time', 'Automatic on function entry', 'Manual at runtime (`malloc`/`calloc`/`realloc`)'],
          ['Deallocation', 'Automatic on function return (LIFO)', 'Manual via `free()` (otherwise leaks until program exits)'],
          ['Speed', 'Very fast (single stack-pointer move)', 'Slower (free-list search & metadata bookkeeping)'],
          ['Size limit', 'Small & fixed (typically 1–8 MB); overflow crashes', 'Large (limited mainly by available RAM / virtual memory)'],
          ['Lifetime', 'Scoped to the function / block', 'Persists across function calls until `free()`']
        ] },
        { t: 'svg', svg: stackHeapSvg, caption: 'Local pointer variable p lives on the Stack (4 or 8 B) and holds the starting address of the dynamically allocated block on the Heap.' },
        { t: 'h', text: 'The four <stdlib.h> functions' },
        { t: 'list', items: [
          '**`void *malloc(size_t size)` (Memory Allocation):** Allocates a single contiguous block of `size` bytes on the heap and returns a `void *` to its start (or `NULL` if allocation fails). **Crucial exam fact:** `malloc` does **not** initialise the memory — its bytes contain **garbage (indeterminate) values**.',
          '**`void *calloc(size_t n, size_t elem_size)` (Contiguous Allocation):** Allocates space for an array of `n` elements, each `elem_size` bytes long (`n × elem_size` total bytes), and **initialises every byte to zero (`0`)**. Returns `NULL` on failure. Slightly slower than `malloc` because of zero-filling.',
          '**`void *realloc(void *ptr, size_t new_size)` (Re-allocation):** Resizes a previously allocated heap block pointed to by `ptr` to `new_size` bytes while preserving existing content up to `min(old_size, new_size)`. If contiguous space is unavailable in place, `realloc` allocates a brand-new block, copies old data, frees the old block, and returns the new pointer. Special edge cases: `realloc(NULL, size)` behaves like `malloc(size)`; if `realloc` fails, it returns `NULL` and leaves the **original block untouched** (so always assign to a temporary pointer first!).',
          '**`void free(void *ptr)`:** Returns the heap block pointed to by `ptr` back to the allocator. Calling `free(NULL)` is guaranteed to be a **safe no-op** by the ISO C standard.'
        ] },
        { t: 'code', lang: 'c', title: 'Safe dynamic allocation, resizing and cleanup', code: '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n = 4;\n    int *arr = calloc(n, sizeof(int));   /* 4 ints, all initialised to 0 */\n    if (arr == NULL) return 1;\n\n    for (int i = 0; i < n; i++) arr[i] = (i + 1) * 10;\n\n    /* Safely grow to 6 ints using a temporary pointer */\n    int *tmp = realloc(arr, 6 * sizeof(int));\n    if (tmp == NULL) {\n        free(arr);                       /* original block still valid! */\n        return 1;\n    }\n    arr = tmp;\n    arr[4] = 50; arr[5] = 60;\n\n    free(arr);                           /* release heap memory */\n    arr = NULL;                          /* prevent dangling pointer */\n    return 0;\n}' },
        { t: 'h', text: 'Memory leaks, double-free and best practices' },
        { t: 'list', items: [
          '**Memory leak:** Occurs when the last pointer to a heap block is overwritten or goes out of scope without calling `free()`. Example: `int *p = malloc(40); p = &x;` leaks 40 bytes because the heap address is permanently lost. In long-running servers or loops, leaks eventually exhaust RAM.',
          '**Double-free:** Calling `free(p)` twice on the same non-NULL address (`free(p); free(p);`) corrupts the heap allocator\'s internal free list and triggers **Undefined Behaviour** (and security vulnerabilities). Setting `p = NULL;` after the first `free(p)` completely neutralises double-free because `free(NULL)` does nothing.',
          '**Freeing non-heap memory:** Passing a stack address (`int x; free(&x);`) or an interior pointer (`free(arr + 1)`) to `free()` is Undefined Behaviour. Always pass the exact base pointer returned by `malloc`/`calloc`/`realloc`.',
          '**Always check for `NULL`:** Never dereference the result of `malloc`, `calloc` or `realloc` without checking `if (ptr == NULL)`.'
        ] },
        { t: 'callout', kind: 'mistake', title: 'The classic realloc memory-leak bug', text: 'Writing `arr = realloc(arr, new_size);` directly is dangerous: if `realloc` fails and returns `NULL`, you overwrite `arr` with `NULL` and **lose the only pointer to the original block**, causing an instant memory leak. Always write `tmp = realloc(arr, new_size); if (tmp) arr = tmp;`.' },
        { t: 'example', n: '4.1', level: 1, title: 'malloc vs calloc byte count and initial contents', problem: 'Compare `int *a = malloc(5 * sizeof(int));` and `int *b = calloc(5, sizeof(int));` on a system where `sizeof(int) = 4`. How many bytes does each allocate, how many arguments does each take, and what is `a[0]` vs `b[0]` immediately after allocation?', steps: [
          '`malloc` takes **1 argument** (`total bytes = 5 × 4 = 20` bytes).',
          '`calloc` takes **2 arguments** (`count = 5`, `element size = 4`), allocating `5 × 4 = 20` bytes.',
          'Immediately after allocation, `a[0]` holds an **indeterminate (garbage)** value, whereas `b[0]` is guaranteed to be **`0`**.'
        ], answer: 'Both allocate 20 bytes; `malloc` takes 1 argument and leaves garbage, while `calloc` takes 2 arguments and zero-initialises all 20 bytes.', verify: 'Remember **c**alloc = **c**lears to zero + takes **c**ount and size.' },
        { t: 'example', n: '4.2', level: 2, title: 'Spotting memory leak and double-free in a trace', problem: 'Analyse the following snippet and identify both bugs:\n`int *p = malloc(10 * sizeof(int));`\n`int *q = p;`\n`free(p);`\n`free(q);`\n`p = malloc(20);`\n`p = NULL;`', steps: [
          'First, `q` is an alias for the exact same heap address as `p`. Calling `free(p)` releases that block; calling `free(q)` frees the **same address a second time** — a **double-free** (Undefined Behaviour).',
          'Next, `p = malloc(20);` allocates 20 new bytes on the heap, and `p = NULL;` immediately overwrites the only pointer to those 20 bytes without freeing them — a **20-byte memory leak**.'
        ], answer: 'Line 4 causes a **double-free** (`p` and `q` point to the same block); line 6 causes a **20-byte memory leak**.', verify: 'Every successful `malloc`/`calloc` must be paired with **exactly one** `free` before its address is lost.' },
        { t: 'hinglish', text: '**Hinglish recap:** Dynamic memory `<stdlib.h>` se **Heap** par milti hai. `malloc(size)` ek argument leta hai aur **garbage** deta hai; `calloc(n, size)` do arguments leta hai aur sabko **0 se initialise** karta hai; `realloc(ptr, new_size)` size badhata/ghatata hai; aur `free(ptr)` memory wapas karta hai. `free(p)` ke baad hamesha `p = NULL;` likhein taaki dangling pointer aur double-free dono se bachein.' }
      ]
    },
    // =========================================================================
    // TOPIC 5: Structures (struct)
    // =========================================================================
    {
      id: 't5-structures',
      title: '5. Structures (struct), Memory Alignment and Struct Pointers',
      level: 1,
      blocks: [
        { t: 'p', text: 'An array groups elements of the **same** data type, whereas real-world entities — a student record (roll number, name, marks), a book, or a date — combine **heterogeneous** fields of different types. A **structure (`struct`)** is a user-defined composite data type in C that packages related variables (called **members** or **fields**) of potentially different types under one name, allocating **separate memory for every member**.' },
        { t: 'h', text: 'Declaration, initialisation and member access (. vs ->)' },
        { t: 'p', text: 'A structure template defines a layout without allocating memory until variables of that struct type are declared (do not forget the trailing semicolon `;` after the closing brace!). Members can be initialised positionally (`{101, "Asha", 89.5}`) or, in C99+, using **designated initialisers** (`{.marks = 89.5, .roll = 101}`), where omitted members default to zero.' },
        { t: 'list', items: [
          '**Dot operator (`.`):** Used with a **structure variable** (value), e.g., `s.roll`, `s.marks`.',
          '**Arrow operator (`->`):** Used with a **pointer to a structure**, e.g., `p->roll`. It is exact syntactic shorthand for **`(*p).roll`** (note that `*p.roll` is a syntax error because `.` has higher precedence than `*`!).',
          '**Structure assignment:** Unlike arrays, an entire struct variable can be copied directly with `s2 = s1;` (member-by-member shallow copy). However, structs **cannot** be compared directly with `s1 == s2` (because of potential garbage bytes inside alignment padding); you must compare member by member.'
        ] },
        { t: 'h', text: 'Memory layout, structure padding and alignment' },
        { t: 'p', text: 'A naive assumption is that `sizeof(struct)` always equals the exact sum of its member sizes. In practice, CPUs read multi-byte types fastest when each member starts at a memory offset that is a **multiple of its natural alignment** (typically its own size: `char` at 1-byte boundaries, `short` at 2-byte, `int`/`float` at 4-byte, `double`/64-bit pointer at 8-byte). Therefore, the compiler inserts invisible unused bytes called **structure padding** in two places:' },
        { t: 'steps', title: 'Two-step rule to compute sizeof(struct) with natural alignment', items: [
          '**Align each member:** Place member `m` at the smallest byte offset `>= current_offset` that is a multiple of `align(m)` (usually `sizeof(m)`). Insert padding bytes between the previous member and `m` if needed.',
          '**Align the total struct size (tail padding):** Round the final total up to a multiple of the **largest member alignment** (`max_align`) so that in an *array of structures*, every subsequent element is also properly aligned.'
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Ordering members to minimise struct size', text: 'Declaring members from **largest alignment to smallest** (`double`, then `int`, then `char`) eliminates internal holes and produces the smallest possible `sizeof(struct)`. For example, `struct A { char c1; int i; char c2; }` takes `1 + 3(pad) + 4 + 1 + 3(tail) = 12` bytes, whereas `struct B { int i; char c1; char c2; }` takes `4 + 1 + 1 + 2(tail) = 8` bytes!' },
        { t: 'h', text: 'Nested structures, arrays of structures and passing to functions' },
        { t: 'p', text: 'Structures compose cleanly to model rich data:' },
        { t: 'list', items: [
          '**Nested structures:** A struct can contain another struct as a member (e.g., `struct Date dob;` inside `struct Student`), accessed by chaining dots: `s.dob.year`. Note: a struct **cannot** contain an instance of *itself* (infinite size!), but it **can** contain a **pointer to itself** (`struct Node *next;`) — known as a **self-referential structure**, the foundation of linked lists and binary trees.',
          '**Array of structures:** `struct Student cls[60];` stores 60 contiguous student records; access via `cls[i].marks` or `(cls + i)->marks`.',
          '**Passing struct by value vs by pointer:** Passing `void print(struct Student s)` copies **all bytes** of `s` onto the stack (slow for large structs, and changes inside `print` do not affect the caller). Passing `void update(struct Student *p)` (or `const struct Student *p` for read-only access) copies only **4 or 8 bytes** (one pointer) and lets the callee modify the caller\'s struct directly via `p->marks`.'
        ] },
        { t: 'code', lang: 'c', title: 'Nested struct, array of structs and pass-by-pointer', code: '#include <stdio.h>\n\nstruct Date { int day, month, year; };\n\nstruct Student {\n    int roll;\n    char name[20];\n    float marks;\n    struct Date dob;            /* nested structure */\n};\n\nvoid addGrace(struct Student *p, float bonus) {\n    p->marks += bonus;          /* equivalent to (*p).marks += bonus */\n}\n\nint main(void) {\n    struct Student s = { 101, "Ravi", 84.5f, {15, 8, 2003} };\n    addGrace(&s, 5.0f);\n    printf("%s (%d): %.1f\\n", s.name, s.dob.year, s.marks); /* Ravi (2003): 89.5 */\n    return 0;\n}' },
        { t: 'example', n: '5.1', level: 2, title: 'Computing sizeof(struct) with internal and tail padding', problem: 'On a 64-bit machine where `sizeof(char) = 1`, `sizeof(short) = 2`, `sizeof(int) = 4`, and `sizeof(double) = 8` (natural alignment), find `sizeof(struct P)` and `sizeof(struct Q)`:\n`struct P { char a; int b; char c; double d; };`\n`struct Q { double d; int b; char a; char c; };`', steps: [
          'For `struct P`: `a` at byte `0` (size 1); `b` needs 4-byte alignment → 3 pad bytes (`1..3`), `b` at `4..7`; `c` at `8` (size 1); `d` needs 8-byte alignment → 7 pad bytes (`9..15`), `d` at `16..23`. Total = `24` bytes (already a multiple of `max_align = 8`).',
          'For `struct Q`: `d` at `0..7`; `b` at `8..11`; `a` at `12`; `c` at `13`. Current end = `14`.',
          'Apply tail padding to `struct Q`: round `14` up to the next multiple of `max_align = 8` → `16` bytes (2 tail pad bytes at `14..15`).'
        ], answer: '`sizeof(struct P) = 24` bytes; `sizeof(struct Q) = 16` bytes.', verify: 'Same four members (raw sum = 14 B), yet reordering saves 8 bytes (33%) purely by shrinking padding.' },
        { t: 'example', n: '5.2', level: 2, title: 'Tracing struct pointer precedence (*p->next vs (*p).val)', problem: 'Given `struct Node { int val; struct Node *next; };`, `struct Node b = {20, NULL};`, `struct Node a = {10, &b};`, and `struct Node *p = &a;`, what do `p->val`, `(*p).next->val`, and `++p->val` evaluate to?', steps: [
          '`p->val` accesses `a.val`, which is `10`.',
          '`(*p).next` is `a.next` (address of `b`), so `(*p).next->val` is `b.val = 20`.',
          'Because `->` has higher precedence than prefix `++`, `++p->val` parses as `++(p->val)`, incrementing `a.val` from `10` to `11` and returning `11` (it does NOT increment pointer `p`).'
        ], answer: '`p->val = 10`, `(*p).next->val = 20`, and `++p->val = 11` (with `a.val` updated to `11`).', verify: 'Postfix operators (`.`, `->`, `[]`, `()`) always outrank unary prefix operators (`*`, `++`, `--`).' },
        { t: 'hinglish', text: '**Hinglish recap:** `struct` alag-alag data types ko ek record mein bandhta hai aur **har member ko alag memory** deta hai. Variable ke saath `.` (dot) aur pointer ke saath `->` (arrow, jo `(*p).` ka shortcut hai) lagta hai. `sizeof(struct)` nikalte waqt **alignment padding** aur **tail padding** (max alignment ke multiple tak round up) zaroor ginen. Bade struct ko function mein hamesha **pointer se pass** karna chahiye taaki poora copy na bane.' }
      ]
    },

    // =========================================================================
    // TOPIC 6: Unions vs Structures, enum, typedef and Bit Fields
    // =========================================================================
    {
      id: 't6-unions-enum-bitfields',
      title: '6. Unions vs Structures, enum, typedef and Bit Fields',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **union (`union`)** looks syntactically almost identical to a `struct`, but its memory model is radically different: **all members of a union share the exact same starting memory address** (byte offset `0`). Consequently, the compiler allocates only enough space to hold the **largest member** (rounded up for alignment), and only **one member can hold a meaningful value at any given time**. Assigning to a new member overwrites the bytes of the previous member.' },
        { t: 'svg', svg: structUnionSvg, caption: 'struct S allocates separate aligned slots (16 bytes total), whereas union U overlays char c, int i and double d at byte 0 (8 bytes total).' },
        { t: 'table', title: 'Structure (struct) vs Union (union)', head: ['Dimension', 'Structure (`struct`)', 'Union (`union`)'], rows: [
          ['Memory allocation', 'Separate memory for every member', 'Single shared memory block starting at offset 0'],
          ['`sizeof`', 'Sum of member sizes + alignment/tail padding', 'Size of the **largest** member (padded to max alignment)'],
          ['Active members', 'All members can be stored and read simultaneously', 'Only **one** member is valid at a time'],
          ['Initialisation', 'Can initialise multiple/all members at once', 'Default positional initialiser sets **only the first member** (or one named member via C99 designated initialiser)'],
          ['Modifying one member', 'Does not affect other members', 'Overwrites the bytes of all other members'],
          ['Best use case', 'Records where all fields coexist (Student, Employee)', 'Memory-constrained embedded devices, tagged variants (e.g., network packet header, AST node), inspecting raw bytes']
        ] },
        { t: 'h', text: 'Enumerations (enum)' },
        { t: 'p', text: 'An **enumeration (`enum`)** defines a set of named integer constants (enumerators), making code self-documenting instead of scattering magic numbers like `0`, `1`, `2`. By default, the first enumerator gets value **`0`**, and each subsequent enumerator increments by **`1`** over the previous one. You may assign explicit integer values (including negative or duplicate values) to any enumerator; the next unlabelled enumerator simply resumes at `previous + 1`. An `enum` variable has integer size (typically `sizeof(int) = 4` bytes).' },
        { t: 'h', text: 'Type aliases (typedef)' },
        { t: 'p', text: 'The **`typedef`** keyword creates a **new alias name** for an existing type — it does **not** create a brand-new incompatible type. It is heavily used to shorten `struct Student` to `Student`, clarify complex pointer declarations, and improve portability (`typedef unsigned long ulong;`). Notice a subtle difference between `typedef` and `#define`: `typedef int *IntPtr; IntPtr a, b;` makes **both `a` and `b`** `int *`, whereas `#define INTPTR int *\nINTPTR a, b;` textually expands to `int * a, b;`, making `a` an `int *` and `b` a plain `int`!' },
        { t: 'callout', kind: 'trap', title: 'Classic exam trap: typedef vs #define for pointer types', text: 'With `#define PINT int *`, writing `PINT x, y;` expands to `int * x, y;` — only `x` is a pointer! With `typedef int *PINT;`, writing `PINT x, y;` makes **both** `x` and `y` pointers to `int`. Also, `typedef` is processed by the **compiler** (respects scope), whereas `#define` is a blind text substitution by the **preprocessor**.' },
        { t: 'h', text: 'Bit fields in structures' },
        { t: 'p', text: 'When storing small flags or hardware register fields (e.g., a 1-bit boolean flag, a 3-bit permission mask `0..7`, or a 4-bit month `1..12`), allocating a full 4-byte `int` wastes up to 31 bits. C lets you specify an exact **bit width** inside a `struct` (or `union`): `unsigned int flag : 1; unsigned int mode : 3;`. Key rules tested in exams:' },
        { t: 'list', items: [
          '**Allowed types:** Standard C allows `int`, `signed int`, `unsigned int`, and `_Bool` (C99). Always prefer `unsigned int` for small positive values because a 1-bit `signed int` holds only `0` and `-1`, not `+1`!',
          '**No address-of (`&`):** You **cannot** take the address of a bit field (`&s.flag` is a compile error) and cannot form an array of bit fields, because pointers address whole bytes, not individual bits.',
          '**Zero-width unnamed bit field (`unsigned int : 0;`):** Forces the next bit field to start on the next storage-unit (`int`) alignment boundary.',
          '**`sizeof`:** You cannot apply `sizeof` directly to a bit-field member (`sizeof(s.flag)` is illegal), though `sizeof(s)` on the enclosing struct is valid.'
        ] },
        { t: 'code', lang: 'c', title: 'Union, enum, typedef and bit fields together', code: '#include <stdio.h>\n\ntypedef enum { LOW = 1, MED, HIGH = 10, CRIT } Priority;\n\ntypedef union {\n    int i;\n    float f;\n    char tag[10];\n} Data;\n\ntypedef struct {\n    unsigned int read  : 1;\n    unsigned int write : 1;\n    unsigned int exec  : 1;\n} Perm;\n\nint main(void) {\n    printf("MED=%d, CRIT=%d\\n", MED, CRIT);        /* MED=2, CRIT=11 */\n    printf("sizeof(Data) = %zu\\n", sizeof(Data)); /* 12 (10 padded to mult of 4) */\n    printf("sizeof(Perm) = %zu\\n", sizeof(Perm)); /* 4 (packed into one int) */\n    return 0;\n}' },
        { t: 'example', n: '6.1', level: 2, title: 'sizeof(struct) vs sizeof(union) with an array member', problem: 'Given `sizeof(char) = 1`, `sizeof(int) = 4`, and `sizeof(double) = 8`, compute `sizeof(struct S)` and `sizeof(union U)` for:\n`struct S { char name[10]; int id; double gpa; };`\n`union U  { char name[10]; int id; double gpa; };`', steps: [
          'For `struct S`: `name[10]` sits at bytes `0..9` (10 B). Next member `id` needs 4-byte alignment → 2 pad bytes (`10..11`), `id` at `12..15`. Next member `gpa` needs 8-byte alignment → already at `16`, so `gpa` sits at `16..23`. Total = `24` bytes (multiple of 8).',
          'For `union U`: largest member is `char name[10]` (10 bytes), and the strictest member alignment is `align(double) = 8`.',
          'Round `10` up to the next multiple of `8` → **`16` bytes** (NOT 10, because an array `union U arr[2]` requires `arr[1].gpa` to be 8-byte aligned!).'
        ], answer: '`sizeof(struct S) = 24` bytes; `sizeof(union U) = 16` bytes.', verify: 'Common exam trap: `sizeof(union)` is `max(member sizes)` **rounded up to `max(member alignments)`**.' },
        { t: 'example', n: '6.2', level: 1, title: 'Evaluating enum constants and signed 1-bit field trap', problem: 'Determine the values of `A, B, C, D` in `enum Color { A, B = 5, C, D = -2, E };`, and explain why `struct F { signed int bit : 1; } x = {1}; printf("%d", x.bit);` prints `-1`.', steps: [
          '`A` has no explicit value and comes first, so `A = 0`.',
          '`B = 5` is explicit; `C` follows `B`, so `C = 6`.',
          '`D = -2` is explicit; `E` follows `D`, so `E = -2 + 1 = -1`.',
          'For `signed int bit : 1`, a 1-bit two\'s-complement signed integer has only the sign bit (weight `-2^{0} = -1`). Storing `1` sets that single bit to `1`, which interprets as **`-1`**.'
        ], answer: '`A = 0, B = 5, C = 6, D = -2, E = -1`; `x.bit` prints `-1` because a 1-bit signed field stores only `{0, -1}`.', verify: 'Always use `unsigned int` for single-bit flags so values are `{0, 1}`.' },
        { t: 'hinglish', text: '**Hinglish recap:** `union` mein sabhi members **ek hi memory share** karte hain, isliye `sizeof(union)` sabse bade member ke size (max alignment ke multiple tak padded) ke barabar hota hai aur ek waqt par sirf ek member valid rehta hai. `enum` 0 se shuru hokar +1 badhta hai; `typedef` existing type ka alias banata hai (compiler level par, `#define` se behtar); aur **bit fields** mein `&` ya `sizeof` member par nahi lagta.' }
      ]
    },

    // =========================================================================
    // TOPIC 7: Text and Binary File Handling (<stdio.h>)
    // =========================================================================
    {
      id: 't7-text-binary-files',
      title: '7. Text and Binary File Handling (<stdio.h>)',
      level: 1,
      blocks: [
        { t: 'p', text: 'Variables stored in RAM are **volatile** — their contents vanish the moment a program terminates. To store data permanently on secondary storage (disk/SSD) and read it back later, C treats every file as a **stream of bytes** managed through a `FILE` structure defined in **`<stdio.h>`**. Your program never manipulates `FILE` internals directly; instead, it holds a **file pointer** (`FILE *fp`) returned by `fopen()` and passes `fp` to standard I/O library functions.' },
        { t: 'p', text: 'Every C program automatically starts with three pre-opened `FILE *` streams: **`stdin`** (standard input, usually keyboard), **`stdout`** (standard output, usually screen), and **`stderr`** (standard error, unbuffered screen output).' },
        { t: 'h', text: 'Opening and closing files: fopen() and fclose()' },
        { t: 'p', text: 'The syntax is `FILE *fp = fopen("filename", "mode");`. If opening succeeds, `fopen` returns a valid `FILE *`; if it fails (for instance, file not found in `"r"` mode or permission denied), it returns **`NULL`**. Always check `if (fp == NULL)` before reading or writing! When finished, always call `fclose(fp)` to **flush output buffers** to disk and release the OS file descriptor; `fclose` returns `0` on success and `EOF` on failure.' },
        { t: 'table', title: 'Standard fopen() modes (append "b" for binary: rb, wb, ab, r+b, w+b, a+b)', head: ['Mode', 'Meaning', 'If file exists', 'If file does NOT exist'], rows: [
          ['`"r"` / `"rb"`', 'Read only', 'Opens at byte 0; preserves data', 'Fails and returns **`NULL`**'],
          ['`"w"` / `"wb"`', 'Write only', '**Truncates (erases) to 0 bytes!**', 'Creates a new empty file'],
          ['`"a"` / `"ab"`', 'Append only', 'Opens; all writes go to the **end**', 'Creates a new empty file'],
          ['`"r+"` / `"r+b"`', 'Read & write (update)', 'Opens at byte 0; preserves data', 'Fails and returns **`NULL`**'],
          ['`"w+"` / `"w+b"`', 'Read & write (truncate)', '**Truncates (erases) to 0 bytes!**', 'Creates a new empty file'],
          ['`"a+"` / `"a+b"`', 'Read & append', 'Reads from start; writes always append at end', 'Creates a new empty file']
        ] },
        { t: 'callout', kind: 'exam', title: 'Text files vs Binary files in C', text: 'In **text mode** (`"r"`, `"w"`), data is stored as human-readable ASCII/UTF-8 characters, and on Windows `\\n` is translated to `\\r\\n` on write (and back to `\\n` on read). In **binary mode** (`"rb"`, `"wb"`), raw memory bytes are transferred **verbatim with zero newline translation** — faster, more compact for numbers/structs, and required for images, executables and `fread`/`fwrite` record files.' },
        { t: 'h', text: 'EOF and character / line / formatted I/O functions' },
        { t: 'p', text: '`EOF` (End Of File) is a negative integer macro defined in `<stdio.h>`, typically **`-1`**. A classic C exam trap: `fgetc(fp)` returns an **`int`** (NOT `char`!), so that all 256 possible unsigned byte values (`0..255`) remain distinct from `EOF` (`-1`). Storing `fgetc(fp)` in a `char` variable can either turn valid byte `0xFF` into premature `EOF` (signed `char`) or make `ch != EOF` an infinite loop (unsigned `char`).' },
        { t: 'table', title: 'Text-file I/O functions in <stdio.h>', head: ['Category', 'Read function', 'Write function', 'Key behaviour / exam note'], rows: [
          ['Single character', '`int fgetc(FILE *fp)`', '`int fputc(int ch, FILE *fp)`', 'Returns `int` (`EOF` on end/error). `getc`/`putc` may be macros.'],
          ['Line / string', '`char *fgets(char *s, int n, FILE *fp)`', '`int fputs(const char *s, FILE *fp)`', '`fgets` reads at most **`n - 1`** chars, **keeps `\\n`**, appends `\\0`, returns `NULL` on EOF. `fputs` does NOT auto-add `\\n`.'],
          ['Formatted I/O', '`int fscanf(FILE *fp, fmt, ...)`', '`int fprintf(FILE *fp, fmt, ...)`', '`fscanf` returns count of matched items (or `EOF`); `fprintf` returns number of characters written.']
        ] },
        { t: 'code', lang: 'c', title: 'Writing and reading a text file safely with fprintf, fgets and fgetc', code: '#include <stdio.h>\n\nint main(void) {\n    FILE *fp = fopen("scores.txt", "w");\n    if (fp == NULL) return 1;\n    fprintf(fp, "%s %d\\n", "Asha", 95);\n    fputs("Ravi 88\\n", fp);\n    fclose(fp);\n\n    fp = fopen("scores.txt", "r");\n    if (fp == NULL) return 1;\n    int ch;\n    while ((ch = fgetc(fp)) != EOF) {   /* ch MUST be int, not char */\n        putchar(ch);\n    }\n    fclose(fp);\n    return 0;\n}' },
        { t: 'example', n: '7.1', level: 1, title: 'Predicting fopen() behaviour across modes', problem: 'A directory contains `notes.txt` (with 120 bytes of text) and does NOT contain `log.txt`. What happens for each call: (1) `fopen("log.txt", "r+")`, (2) `fopen("notes.txt", "w")`, (3) `fopen("notes.txt", "a+")`, (4) `fopen("log.txt", "wb")`?', steps: [
          '(1) `"r+"` requires the file to already exist; since `log.txt` is absent, it returns **`NULL`**.',
          '(2) `"w"` opens existing `notes.txt` and immediately **truncates its 120 bytes to 0 bytes**.',
          '(3) `"a+"` preserves all 120 bytes of `notes.txt`, allows reading, and appends any new writes at the end.',
          '(4) `"wb"` creates a new empty binary file `log.txt` and returns a valid `FILE *`.'
        ], answer: '(1) Returns `NULL`; (2) Erases `notes.txt` to 0 B; (3) Preserves `notes.txt` for read+append; (4) Creates new binary `log.txt`.', verify: 'Only `"r"` and `"r+"` fail with `NULL` on missing files; only `"w"` and `"w+"` erase existing files.' },
        { t: 'example', n: '7.2', level: 2, title: 'Tracing fgets() buffer size and newline retention', problem: 'Suppose `data.txt` contains the single line `BIHAR\\n` (6 bytes). What exact string is stored in `buf` after `char buf[5]; fgets(buf, 5, fp);`, and what does a second `fgets(buf, 5, fp);` read?', steps: [
          '`fgets(buf, 5, fp)` reads at most `n - 1 = 4` characters (reserving 1 byte for `\\0`), stopping early only at `\\n` or `EOF`.',
          'First call reads `\'B\', \'I\', \'H\', \'A\'` and appends `\'\\0\'` → `buf` holds `"BIHA"`.',
          'Second call reads the remaining `\'R\'` and `\'\\n\'` (stopping right after `\\n`) and appends `\'\\0\'` → `buf` holds `"R\\n"`.'
        ], answer: 'First call: `"BIHA"`; Second call: `"R\\n"`.', verify: '`fgets` always null-terminates and never overflows `buf[5]`, unlike the unsafe/removed `gets()`.' },
        { t: 'hinglish', text: '**Hinglish recap:** File handling `<stdio.h>` ke `FILE *` pointer se hoti hai. `"r"` aur `"r+"` file na milne par **`NULL`** dete hain; `"w"` aur `"w+"` purana data **mita (truncate)** dete hain; `"a"` end mein jodta hai. `fgetc()` ka return type hamesha **`int`** rakhein kyunki `EOF` (`-1`) ko `char` se alag pehchanna zaroori hai, aur `fgets(buf, n, fp)` maximum `n - 1` characters padhta hai aur `\\n` ko saath rakhta hai.' }
      ]
    },

    // =========================================================================
    // TOPIC 8: Binary I/O and Random Access
    // =========================================================================
    {
      id: 't8-binary-random-access',
      title: '8. Binary I/O (fread/fwrite) and Random File Access (fseek/ftell/rewind)',
      level: 3,
      blocks: [
        { t: 'p', text: 'Formatted text functions (`fprintf`/`fscanf`) convert numbers into decimal character strings and parse them back, which is slow and produces variable-length lines that make jumping directly to record #42 impossible. For fixed-size structured records (such as an array of `struct Student`), C provides **block binary I/O** (`fread`/`fwrite`) and **random-access positioning** (`fseek`, `ftell`, `rewind`, `feof`).' },
        { t: 'h', text: 'Block binary I/O: fread() and fwrite()' },
        { t: 'p', text: 'Both functions take the exact same **four parameters** and copy raw memory bytes directly between a buffer and a binary stream (`"rb"`, `"wb"`, `"r+b"`):' },
        { t: 'list', items: [
          '**`size_t fwrite(const void *ptr, size_t size, size_t count, FILE *fp);`** — Writes `count` items, each of `size` bytes, starting from memory address `ptr`, into stream `fp`. Returns the **number of complete items** actually written (equal to `count` on success).',
          '**`size_t fread(void *ptr, size_t size, size_t count, FILE *fp);`** — Reads up to `count` items, each of `size` bytes, from stream `fp` into `ptr`. Returns the **number of complete items** actually read (less than `count` if EOF or error occurs).'
        ] },
        { t: 'callout', kind: 'trap', title: 'Return value trap: items, NOT bytes!', text: 'If you call `fwrite(arr, sizeof(struct Student), 10, fp)` where `sizeof(struct Student) == 32`, `fwrite` writes `320` bytes to disk, but its **return value is `10`** (the item count), NOT `320`!' },
        { t: 'h', text: 'Random access: fseek(), ftell(), rewind() and feof()' },
        { t: 'p', text: 'Every open `FILE *` maintains an internal **file position indicator** (byte offset from the start of the file). Sequential reads/writes advance it automatically; random-access functions move or query it directly:' },
        { t: 'svg', svg: fileSeekSvg, caption: 'fseek() repositions the file pointer relative to SEEK_SET (byte 0), SEEK_CUR (current position), or SEEK_END (end of file). ftell() returns the current byte offset; rewind() resets to 0.' },
        { t: 'table', title: 'Random-access and status functions in <stdio.h>', head: ['Function / Macro', 'Prototype / Constant', 'Purpose & return value'], rows: [
          ['`fseek`', '`int fseek(FILE *fp, long offset, int whence)`', 'Moves file position to `whence + offset` bytes. Returns **`0` on success**, non-zero on failure.'],
          ['`SEEK_SET` (`0`)', 'Origin macro', 'Beginning of file (`offset >= 0`).'],
          ['`SEEK_CUR` (`1`)', 'Origin macro', 'Current file position (`offset` may be `+` or `-`).'],
          ['`SEEK_END` (`2`)', 'Origin macro', 'End of file (`offset` is usually `0` or negative).'],
          ['`ftell`', '`long ftell(FILE *fp)`', 'Returns the **current byte offset** from start of file (`-1L` on error). Jumping to `SEEK_END` then calling `ftell(fp)` yields the **file size in bytes**!'],
          ['`rewind`', '`void rewind(FILE *fp)`', 'Moves position back to byte `0` **and clears the EOF & error indicators** (equivalent to `(void)fseek(fp, 0L, SEEK_SET); clearerr(fp);`).'],
          ['`feof`', '`int feof(FILE *fp)`', 'Returns non-zero **only AFTER** a read operation has already attempted to read past the end of file!']
        ] },
        { t: 'callout', kind: 'mistake', title: 'The #1 file-loop bug: while (!feof(fp))', text: 'Writing `while (!feof(fp)) { fscanf(fp, "%d", &x); printf("%d", x); }` is **wrong**! `feof(fp)` does not look ahead; it turns true only *after* `fscanf` fails past EOF, causing the **last record to be printed twice**. Always test the read call directly: `while (fscanf(fp, "%d", &x) == 1)` or `while (fread(&s, sizeof s, 1, fp) == 1)`.' },
        { t: 'code', lang: 'c', title: 'Direct random access to the k-th binary struct record and file size', code: '#include <stdio.h>\n\ntypedef struct { int roll; float marks; } Rec;\n\nint main(void) {\n    Rec list[3] = { {1, 78.0f}, {2, 85.5f}, {3, 92.0f} };\n    FILE *fp = fopen("rec.bin", "w+b");\n    if (!fp) return 1;\n\n    fwrite(list, sizeof(Rec), 3, fp);          /* writes 3 records */\n    fseek(fp, 0L, SEEK_END);\n    long bytes = ftell(fp);                    /* total file size in bytes */\n\n    /* Jump directly to record index 1 (2nd record) */\n    fseek(fp, 1L * (long)sizeof(Rec), SEEK_SET);\n    Rec r;\n    if (fread(&r, sizeof(Rec), 1, fp) == 1) {\n        printf("Size=%ld B, Rec[1]: roll=%d marks=%.1f\\n", bytes, r.roll, r.marks);\n    }\n    rewind(fp);                                /* back to byte 0 */\n    fclose(fp);\n    return 0;\n}' },
        { t: 'example', n: '8.1', level: 3, title: 'Tracing fseek() and ftell() on a 20-byte binary file', problem: 'A binary file contains the 20 characters `"ABCDEFGHIJKLMNOPQRST"` (bytes 0 to 19). Starting freshly opened in `"rb"` mode, trace the value of `ftell(fp)` and the character returned by `fgetc(fp)` after each step:\n1. `fseek(fp, 5, SEEK_SET);`\n2. `ch1 = fgetc(fp);`\n3. `fseek(fp, 3, SEEK_CUR);`\n4. `ch2 = fgetc(fp);`\n5. `fseek(fp, -2, SEEK_END);`\n6. `ch3 = fgetc(fp);`', steps: [
          'Step 1: `fseek(fp, 5, SEEK_SET)` sets position to byte `5` (`\'F\'`). `ftell(fp) = 5`.',
          'Step 2: `fgetc(fp)` reads byte `5` → `ch1 = \'F\'`, and auto-advances position to byte **`6`**.',
          'Step 3: `fseek(fp, 3, SEEK_CUR)` moves from `6` to `6 + 3 = 9` (`\'J\'`). `ftell(fp) = 9`.',
          'Step 4: `fgetc(fp)` reads byte `9` → `ch2 = \'J\'`, advancing position to `10`.',
          'Step 5: `fseek(fp, -2, SEEK_END)` moves from EOF (`20`) back 2 bytes to `20 - 2 = 18` (`\'S\'`). `ftell(fp) = 18`.',
          'Step 6: `fgetc(fp)` reads byte `18` → `ch3 = \'S\'`, advancing position to `19`.'
        ], answer: '`ch1 = \'F\'`, `ch2 = \'J\'`, `ch3 = \'S\'`; final `ftell(fp) = 19`.', verify: 'Never forget that every `fgetc()` advances the file pointer by `+1` byte *after* reading!' },
        { t: 'example', n: '8.2', level: 2, title: 'Direct jump to the 5th struct record in a binary file', problem: 'A binary file `emp.dat` stores 20 records of `struct Emp` where `sizeof(struct Emp) = 40` bytes. What exact `fseek` call positions `fp` at the start of the **5th record** (1-indexed), and what does `ftell(fp)` return right after?', steps: [
          'Records are 0-indexed in byte offsets: 1st record = byte `0`, 2nd = `40`, 3rd = `80`, 4th = `120`, 5th (index `4`) = `4 × 40 = 160`.',
          'Call: `fseek(fp, 4L * sizeof(struct Emp), SEEK_SET);` (i.e., `fseek(fp, 160L, SEEK_SET);`).',
          'Immediately after, `ftell(fp)` returns **`160L`**.'
        ], answer: '`fseek(fp, 4L * sizeof(struct Emp), SEEK_SET);` and `ftell(fp)` returns `160`.', verify: 'For the *k*-th record (1-based), byte offset is `(k - 1) × sizeof(record)`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Binary file mein pure struct/array ko bina conversion ke `fwrite(ptr, size, count, fp)` aur `fread(ptr, size, count, fp)` se read/write karte hain — dono **items ka count** return karte hain, bytes nahi! Random access ke liye `fseek(fp, offset, origin)` use hota hai (`SEEK_SET = 0`, `SEEK_CUR = 1`, `SEEK_END = 2`), `ftell(fp)` current byte offset batata hai, aur `rewind(fp)` pointer ko 0 par le aata hai. `while (!feof(fp))` loop se hamesha bachein.' }
      ]
    },
    // =========================================================================
    // TOPIC 9: Command-Line Arguments
    // =========================================================================
    {
      id: 't9-command-line-args',
      title: '9. Command-Line Arguments (argc and argv)',
      level: 2,
      blocks: [
        { t: 'p', text: 'Instead of prompting the user interactively with `scanf()` every time a program runs, C programs — especially Unix/Linux utilities like `cp src.txt dst.txt` or `gcc -O2 app.c` — accept input parameters directly from the operating system shell at launch time through **command-line arguments** passed to `main()`.' },
        { t: 'h', text: 'Signature and meaning of argc and argv' },
        { t: 'p', text: 'The standard hosted signature of `main()` for receiving command-line arguments is **`int main(int argc, char *argv[])`** (or identically **`int main(int argc, char **argv)`**, because a parameter declared as an array of pointers decays to a pointer to pointer):' },
        { t: 'list', items: [
          '**`argc` (Argument Count):** An `int` holding the **total number of whitespace-separated tokens** on the command line, **including the program name itself**. Therefore, `argc` is always at least **`1`** on standard hosted systems (even when the user passes zero extra arguments).',
          '**`argv` (Argument Vector):** An array of `char *` pointers (strings), where each `argv[i]` points to a null-terminated C string (`char *`).',
          '**`argv[0]`:** Holds the **program\'s invocation name** (or path, e.g., `./sum` or `sum.exe`). User-supplied arguments begin at **`argv[1]`** and end at **`argv[argc - 1]`**.',
          '**`argv[argc]`:** Guaranteed by the ISO C standard to be a **`NULL` pointer** sentinel, allowing loops like `for (char **p = argv; *p != NULL; p++)`.',
          '**Quoted arguments:** If an argument contains spaces and is wrapped in quotes in the shell (e.g., `./greet "Bihar Exam" 2027`), the shell strips the quotes and delivers `"Bihar Exam"` as a **single** string `argv[1]`, making `argc = 3` (not 4).'
        ] },
        { t: 'callout', kind: 'recognise', title: 'How to read any argc/argv exam question in 5 seconds', text: 'Count every space-separated token on the command line starting with the executable name as index `0` (`argv[0]`). Quoted text counts as **one** token. Never forget: **every `argv[i]` is a string (`char *`)** — even `"42"` is text, not the integer `42`, so you must convert it before doing arithmetic!' },
        { t: 'h', text: 'Converting argument strings to numbers: atoi() vs strtol()' },
        { t: 'p', text: 'Because `argv[1]` has type `char *`, writing `int sum = argv[1] + argv[2];` is a **compile-time error** (you cannot add two pointers!). To parse numeric arguments, `<stdlib.h>` provides two main families of conversion functions:' },
        { t: 'table', title: 'atoi() vs strtol() in <stdlib.h>', head: ['Feature', '`int atoi(const char *s)`', '`long strtol(const char *s, char **endptr, int base)`'], rows: [
          ['Return type', '`int` (also `atol` → `long`, `atof` → `double`)', '`long` (also `strtoll`, `strtoul`, `strtod`)'],
          ['Number base', 'Base 10 (decimal) only', 'Any base `2..36`, or `0` (auto-detects `0x` hex, `0` octal, decimal)'],
          ['Invalid input (e.g., `"abc"`)', 'Returns `0` — indistinguishable from valid `"0"`!', 'Sets `*endptr == s`, letting you detect non-numeric input reliably'],
          ['Partial match (e.g., `"42kg"`)', 'Silently returns `42`', 'Returns `42` and points `*endptr` to `"kg"`'],
          ['Overflow handling', '**Undefined Behaviour**', 'Clamps to `LONG_MAX` / `LONG_MIN` and sets `errno = ERANGE`']
        ] },
        { t: 'code', lang: 'c', title: 'Summing command-line integers with validation using strtol()', code: '#include <stdio.h>\n#include <stdlib.h>\n\nint main(int argc, char *argv[]) {\n    if (argc < 3) {\n        fprintf(stderr, "Usage: %s <num1> <num2> ...\\n", argv[0]);\n        return 1;\n    }\n    long total = 0;\n    for (int i = 1; i < argc; i++) {\n        char *end = NULL;\n        long val = strtol(argv[i], &end, 10);\n        if (*end != \'\\0\') {\n            fprintf(stderr, "Invalid integer: %s\\n", argv[i]);\n            return 1;\n        }\n        total += val;\n    }\n    printf("Program: %s | Count: %d | Sum: %ld\\n", argv[0], argc - 1, total);\n    return 0;\n}' },
        { t: 'example', n: '9.1', level: 1, title: 'Tracing argc, argv and character indexing on a shell command', problem: 'A compiled C program is executed as:\n`./calc 15 25 "Patna CS"`\nDetermine: (1) `argc`, (2) `argv[0]`, (3) `argv[2]`, (4) `argv[3]`, (5) `argv[4]`, (6) `argv[3][0]`, and (7) `atoi(argv[1]) + atoi(argv[2])`.', steps: [
          'Count shell tokens: `0: "./calc"`, `1: "15"`, `2: "25"`, `3: "Patna CS"` (quoted string = 1 token) → `argc = 4`.',
          '`argv[0]` is `"./calc"`; `argv[2]` is `"25"`; `argv[3]` is `"Patna CS"`.',
          '`argv[4]` is `argv[argc]`, which is guaranteed to be **`NULL`**.',
          '`argv[3][0]` is the 0th character of `"Patna CS"`, which is `\'P\'`.',
          '`atoi("15") + atoi("25") = 15 + 25 = 40`.'
        ], answer: '`argc = 4`, `argv[0] = "./calc"`, `argv[2] = "25"`, `argv[3] = "Patna CS"`, `argv[4] = NULL`, `argv[3][0] = \'P\'`, sum = `40`.', verify: 'Notice `argv[i][j]` is the `j`-th character of the `i`-th argument string, identical to `*(*(argv + i) + j)`.' },
        { t: 'example', n: '9.2', level: 2, title: 'Tracing argv pointer arithmetic (**++argv)', problem: 'Suppose a program is invoked as `./app one two three` and executes:\n`printf("%s ", *++argv);`\n`printf("%c\\n", **++argv);`\nWhat is the exact output?', steps: [
          'Initially `argv` points to `argv[0]` (`"./app"`).',
          'First statement: `++argv` advances `argv` to point to `argv[1]` (`"one"`). Dereferencing once (`*++argv`) gives the string `"one"`, so it prints `"one "`.',
          'Second statement: `++argv` advances `argv` again to point to `argv[2]` (`"two"`). First `*` gives `"two"` (`char *`); second `*` dereferences the first character of `"two"`, which is `\'t\'`.'
        ], answer: '`one t`', verify: '`argv` is a local pointer parameter (`char **argv`), so incrementing `argv` inside `main()` is completely legal!' },
        { t: 'hinglish', text: '**Hinglish recap:** Command-line arguments `int main(int argc, char *argv[])` se aate hain. `argc` mein program ka naam bhi gina jaata hai, isliye kam se kam `argc = 1` hota hai. `argv[0]` program ka naam hai, user ke arguments `argv[1]` se shuru hote hain, aur `argv[argc]` hamesha `NULL` hota hai. Har `argv[i]` ek **string** hai — number banane ke liye `atoi()` ya safer `strtol()` (`<stdlib.h>`) use karein.' }
      ]
    },

    // =========================================================================
    // TOPIC 10: Exam Facts, Traps and Revision Strategy
    // =========================================================================
    {
      id: 't10-exam-traps-revision',
      title: '10. Exam Facts, Classic C Traps and Revision Strategy',
      level: 3,
      blocks: [
        { t: 'p', text: 'In Bihar STET Paper II and BPSC TRE Computer Science papers, Units C.5 and C.6 together typically contribute **8 to 14 direct MCQs** — split evenly between conceptual definitions (`malloc` vs `calloc`, `struct` vs `union`, `fopen` modes, `argc`/`argv`) and short 3–6 line code-tracing snippets. Almost every wrong answer chosen by candidates falls into one of twelve recurring traps listed below.' },
        { t: 'h', text: 'Master checklist of 12 high-frequency C exam traps' },
        { t: 'table', title: 'Top 12 C.5 & C.6 exam traps and exact rules', head: ['Trap / Misconception', 'Actual ISO C Rule'], rows: [
          ['`sizeof(double *)` > `sizeof(char *)`', '**False.** All data pointers have the **same size** on a platform (4 B on 32-bit, 8 B on 64-bit).'],
          ['`int *p, q;` declares two pointers', '**False.** `p` is `int *`, while `q` is a plain `int`. Use `int *p, *q;` or `typedef`.'],
          ['`p + 1` adds 1 byte to address', '**False.** `p + 1` adds **`sizeof(*p)` bytes** (e.g., +4 for `int *`, +8 for `double *`).'],
          ['`p1 + p2` is valid pointer arithmetic', '**False.** Adding, multiplying or dividing two pointers is a **compile error**; only `p2 - p1` (same array) is valid.'],
          ['`a++` moves an array forward', '**False.** An array name is a non-modifiable lvalue (`a++` is a compile error); only a pointer variable can be incremented.'],
          ['`int *p[3]` and `int (*p)[3]` are the same', '**False.** `int *p[3]` = array of 3 pointers; `int (*p)[3]` = pointer to an array of 3 ints.'],
          ['`*vp` works on `void *vp`', '**False.** `void *` must be **cast** before dereferencing (`*(int *)vp`), and arithmetic on `void *` is illegal in ISO C.'],
          ['`malloc` initialises memory to 0', '**False.** `malloc` leaves **garbage**; **`calloc`** zero-initialises memory and takes 2 arguments `(n, size)`.'],
          ['`sizeof(struct)` == sum of member sizes', '**False.** Must include **internal alignment padding** and **tail padding** (multiple of largest member alignment).'],
          ['`fgetc(fp)` should be stored in `char`', '**False.** Must be stored in **`int`** so `EOF` (`-1`) does not collide with valid byte `0xFF`.'],
          ['`fwrite` returns total bytes written', '**False.** `fwrite` and `fread` return the number of **items (`count`)** transferred, NOT bytes.'],
          ['`while (!feof(fp))` is the right read loop', '**False.** Causes the last record to be processed **twice**; always check the return value of `fgetc`/`fgets`/`fscanf`/`fread`.']
        ] },
        { t: 'h', text: 'Declaration decoding shortcut (Right-Left Rule)' },
        { t: 'p', text: 'Whenever an exam throws a gnarly C pointer declaration at you, start at the **identifier name**, go **right** until you hit a closing parenthesis `)` or the end, then go **left** until you hit `(`, step out of the parentheses, and repeat:' },
        { t: 'list', items: [
          '`int *p[5];` → start at `p` → right `[5]` ("array of 5") → left `*` ("pointers to") → `int` ⇒ **array of 5 pointers to `int`**.',
          '`int (*p)[5];` → start at `p` → inside `()` go left `*` ("pointer to") → step out, go right `[5]` ("array of 5") → `int` ⇒ **pointer to an array of 5 `int`s**.',
          '`int (*fp)(int, int);` → start at `fp` → left `*` ("pointer to") → right `(int, int)` ("function taking two ints") → left `int` ("returning `int`") ⇒ **function pointer**.',
          '`int *f(int);` → start at `f` → right `(int)` ("function taking `int`") → left `*` ("returning pointer to") → `int` ⇒ **function returning `int *`**.',
          '`const int *const p;` → start at `p` → left `const` ("constant") → `*` ("pointer to") → `const int` ⇒ **constant pointer to constant `int`**.'
        ] },
        { t: 'callout', kind: 'exam', title: 'Header files & exact standard prototypes to memorise', text: '**`<stdlib.h>`**: `malloc(size)`, `calloc(n, size)`, `realloc(ptr, new_size)`, `free(ptr)`, `atoi(s)`, `strtol(s, &end, base)`, `exit(status)`.\n**`<stdio.h>`**: `FILE`, `EOF`, `NULL`, `fopen`, `fclose`, `fgetc`, `fputc`, `fgets`, `fputs`, `fprintf`, `fscanf`, `fread`, `fwrite`, `fseek`, `ftell`, `rewind`, `feof`, `SEEK_SET` (0), `SEEK_CUR` (1), `SEEK_END` (2).' },
        { t: 'h', text: '7-day high-yield revision plan for Units C.5 & C.6' },
        { t: 'steps', title: 'Focused revision schedule before STET / BPSC TRE', items: [
          '**Day 1 — Pointer arithmetic & array equivalence:** Re-solve Examples 1.1, 1.2, 2.1 and 2.2 on paper without looking at the steps; drill `a + 1` vs `&a + 1` and `*p++` vs `(*p)++`.',
          '**Day 2 — Special pointers & declarations:** Practice decoding 10 mixed declarations (`int (*p)[3]`, `int *p[3]`, `int (*fp)(int)`, `const` variants) using the Right-Left rule.',
          '**Day 3 — Dynamic memory:** Write out the exact signatures of `malloc`, `calloc`, `realloc`, `free` from memory and trace one memory-leak and one dangling-pointer snippet.',
          '**Day 4 — Struct padding, unions, enum & bit fields:** Compute `sizeof(struct)` and `sizeof(union)` on 5 different member orderings (watch for tail padding and array members inside unions!).',
          '**Day 5 — File modes & text/binary I/O:** Memorise the 6 `fopen` modes (`r`, `w`, `a`, `r+`, `w+`, `a+`) and drill `fseek`/`ftell`/`rewind` offset traces.',
          '**Day 6 — Command-line arguments & timed MCQ drill:** Solve all 36 practice MCQs below under a 30-minute timer and review every wrong option.',
          '**Day 7 — Flashcard sprint:** Run through all 18 flashcards and the Formula & Syntax Sheet in 10 minutes before the exam.'
        ] },
        { t: 'hinglish', text: '**Hinglish recap:** Exam hall mein 3 cheezein sabse zyada number dilati hain: **(1)** Right-Left rule se koi bhi complex declaration (`int (*p)[3]` vs `int *p[3]` vs `const`) 5 second mein decode karna, **(2)** `sizeof(struct)` mein alignment + tail padding aur `sizeof(union)` mein max-member + max-alignment check karna, aur **(3)** `fopen` modes, `fgetc` (`int`), `fread`/`fwrite` (item count) aur `fseek`/`ftell` offsets ko bina confusion ke trace karna.' }
      ]
    }
  ],

  summary: {
    points: [
      'A pointer stores a memory address; `&` fetches an address, `*` dereferences it. Every data pointer occupies 4 B on 32-bit and 8 B on 64-bit systems regardless of target type.',
      'Pointer arithmetic scales by target type size: `p + k` advances by `k × sizeof(*p)` bytes; `p2 - p1` (within the same array) yields element count. Adding, multiplying or dividing two pointers is illegal.',
      'Array names decay to `&a[0]` in expressions (`a[i] == *(a + i) == i[a]`), except inside `sizeof(a)`, `&a`, and string-literal array initialisation. `int *p[3]` is an array of 3 pointers; `int (*p)[3]` is a pointer to an array of 3 ints.',
      '`NULL` points nowhere; `void *` holds any object address but requires casting before dereferencing; `const` left of `*` locks data, right of `*` locks pointer; wild = uninitialised, dangling = freed or out-of-scope.',
      'Dynamic heap memory (`<stdlib.h>`): `malloc(size)` leaves garbage; `calloc(n, size)` zero-initialises; `realloc(ptr, new_size)` resizes; `free(ptr)` releases (always set `ptr = NULL` afterwards to avoid dangling pointers and double-free).',
      'A `struct` gives every member separate aligned memory (with internal + tail padding) and uses `.` (value) or `->` (pointer). A `union` overlays all members at byte 0 (`sizeof` = largest member padded to max alignment).',
      '`enum` defines sequential integer constants starting at 0; `typedef` creates compiler-level type aliases; bit fields pack flags into bits but cannot be addressed with `&` or measured with `sizeof`.',
      'File I/O (`<stdio.h>`) uses `FILE *`: `"r"`/`"r+"` return `NULL` if missing; `"w"`/`"w+"` truncate existing files; `"a"`/`"a+"` append; `"b"` selects binary mode. `fgetc` returns `int` for `EOF`; `fgets(buf, n, fp)` reads at most `n - 1` chars and keeps `\\n`.',
      'Binary block I/O `fread`/`fwrite` return item count (not bytes). `fseek(fp, offset, whence)` (`SEEK_SET`, `SEEK_CUR`, `SEEK_END`) moves the position, `ftell(fp)` returns current byte offset, and `rewind(fp)` resets to 0 and clears EOF/error flags.',
      'Command-line arguments arrive via `int main(int argc, char *argv[])`, where `argc >= 1`, `argv[0]` is the program name, `argv[argc] == NULL`, and numeric strings are converted via `atoi()` or `strtol()`.'
    ],
    terms: [
      ['Pointer', 'Variable storing the memory address of another object or function.'],
      ['Dereferencing (`*`)', 'Accessing or modifying the value stored at the memory address held by a pointer.'],
      ['Array-to-pointer decay', 'Automatic conversion of an array expression `a` to a pointer to its first element `&a[0]`.'],
      ['`void *` (Generic pointer)', 'Untyped data pointer that can store any object address; requires a typecast before dereferencing.'],
      ['Wild pointer', 'An uninitialised pointer holding an indeterminate garbage address.'],
      ['Dangling pointer', 'A pointer still referencing memory that has been freed or gone out of scope.'],
      ['Memory leak', 'Heap memory allocated via `malloc`/`calloc`/`realloc` whose address is lost without calling `free()`.'],
      ['Structure padding', 'Unused alignment bytes inserted by the compiler between or after `struct` members.'],
      ['Self-referential structure', 'A `struct` containing a pointer to its own struct type (e.g., `struct Node *next;`).'],
      ['Union (`union`)', 'Composite type whose members all share the same starting memory address (offset 0).'],
      ['Bit field', 'Structure member with an explicit width in bits (e.g., `unsigned int flag : 1;`).'],
      ['`FILE *` stream', 'Opaque handle returned by `fopen()` representing an open text or binary file stream.'],
      ['`EOF`', 'Negative integer macro (typically `-1`) signalling end-of-file or I/O error in `<stdio.h>`.'],
      ['`argc` / `argv`', 'Argument count (`>= 1`) and null-terminated array of argument strings passed to `main()`.']
    ],
    mistakes: [
      'Writing `int *p, q;` expecting both `p` and `q` to be pointers (`q` is a plain `int`).',
      'Computing `p + k` as `p + k` bytes instead of `p + k × sizeof(*p)` bytes.',
      'Confusing `a + 1` (+1 element) with `&a + 1` (+1 entire array).',
      'Dereferencing a `void *` or `NULL` pointer, or forgetting to set `p = NULL` after `free(p)`.',
      'Using `arr = realloc(arr, new_size)` directly without a temporary pointer (leaks memory if `realloc` returns `NULL`).',
      'Ignoring alignment/tail padding when calculating `sizeof(struct)` or `sizeof(union)`.',
      'Storing the return value of `fgetc(fp)` in a `char` instead of `int`, or looping with `while (!feof(fp))`.'
    ]
  },

  formulaSheet: [
    ['Pointer arithmetic address', 'addr(p + k) = addr(p) + k × sizeof(*p)'],
    ['Pointer difference (same array)', 'p2 − p1 = (addr(p2) − addr(p1)) / sizeof(*p)'],
    ['1D array-pointer identity', 'a[i] ≡ *(a + i) ≡ *(i + a) ≡ i[a]'],
    ['2D array-pointer identity', 'm[i][j] ≡ *(*(m + i) + j)'],
    ['2D row-major byte address', 'Base + (i × cols + j) × sizeof(elem)'],
    ['Pointer size (all data types)', '4 bytes (32-bit) | 8 bytes (64-bit)'],
    ['Arrow operator equivalence', 'p->member ≡ (*p).member'],
    ['Struct size rule', 'Align each member to align(m); round total up to max_align'],
    ['Union size rule', 'max(sizeof(member)) rounded up to max_align'],
    ['k-th binary record offset (1-based)', 'offset = (k − 1) × sizeof(Record) from SEEK_SET'],
    ['File size via fseek + ftell', 'fseek(fp, 0L, SEEK_END); size = ftell(fp);'],
    ['Command-line sentinel', 'argc >= 1; argv[0] = program name; argv[argc] == NULL']
  ],

  exam: {
    focus: [
      'Pointer arithmetic numericals (`p + k`, `q - p`, `a + 1` vs `&a + 1`) and operator precedence (`*p++` vs `(*p)++` vs `++*p`).',
      'Distinguishing `int *p[3]` (array of pointers) from `int (*p)[3]` (pointer to 2D array row) and `const` pointer combinations.',
      'Comparing `malloc` vs `calloc` vs `realloc` vs `free`, and identifying wild pointers, dangling pointers, memory leaks and double-free.',
      'Calculating `sizeof(struct)` with natural alignment/tail padding vs `sizeof(union)`, plus `enum`, `typedef` vs `#define`, and bit-field restrictions.',
      'Selecting the exact `fopen` mode (`r`, `w`, `a`, `r+`, `w+`, `a+`, `rb`, `wb`) and tracing `fgetc`/`fgets`/`fread`/`fwrite`/`fseek`/`ftell`/`rewind`.',
      'Tracing `argc`, `argv[0]`, `argv[argc]` (`NULL`), and `atoi`/`strtol` conversions.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all 36 practice items below are AI-generated (labelled).'
  },

  sources: [
    { label: 'Brian W. Kernighan & Dennis M. Ritchie, The C Programming Language (2nd ed., ANSI C) — Chapters 5, 6 and 7' },
    { label: 'ISO/IEC 9899:1999 (C99) & ISO/IEC 9899:2011 (C11) Standard — Pointers, stdlib.h, Structures/Unions, stdio.h' },
    { label: 'Yashavant Kanetkar, Let Us C — Pointers, Structures, File I/O and Miscellaneous Features' },
    { label: 'E. Balagurusamy, Programming in ANSI C — Chapters 10, 11, 12 and 13' }
  ],

  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'On a 64-bit system, what are the sizes of `char *p1`, `int *p2`, and `double *p3` respectively?', options: ['1, 4, 8 bytes', '4, 4, 4 bytes', '8, 8, 8 bytes', '1, 8, 8 bytes'], answer: 2, explain: 'All data pointers store a memory address of the machine word width: 8 bytes on a 64-bit system (4 bytes on 32-bit), regardless of target type.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'In the declaration `int *p, q;`, what are the types of `p` and `q`?', options: ['Both are `int *`', '`p` is `int *` and `q` is `int`', '`p` is `int` and `q` is `int *`', 'Compile-time syntax error'], answer: 1, explain: 'The `*` declarator binds only to `p`, not to `q`; so `p` is a pointer to `int` and `q` is an ordinary `int`.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'If `int *p` holds address `1000` and `sizeof(int) = 4`, what byte address does `p + 3` evaluate to?', options: ['1003', '1004', '1012', '1024'], answer: 2, explain: 'Pointer arithmetic scales by `sizeof(*p)`: `1000 + 3 × 4 = 1012`.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'Which of the following operations on two pointers `p1` and `p2` pointing into the same `int` array is ILLEGAL in C?', options: ['`p2 - p1`', '`p1 < p2`', '`p1 == p2`', '`p1 + p2`'], answer: 3, explain: 'Adding two pointers (`p1 + p2`) is never allowed in C; subtracting or comparing pointers into the same array is valid.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'M', q: 'Given `int a[] = {5, 10, 15, 20}; int *p = a;`, what is the value of `*p++` and what does `*p` equal immediately afterwards?', options: ['Returns `5`, then `*p` is `10`', 'Returns `10`, then `*p` is `10`', 'Returns `6`, then `*p` is `6`', 'Returns `5`, then `*p` is `6`'], answer: 0, explain: '`*p++` parses as `*(p++)`: it dereferences the old `p` (yielding `5`), then increments `p` to point to `a[1]` (`10`).', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'M', q: 'Given `int a[] = {10, 20, 30, 40, 50};`, which expression does NOT evaluate to `30`?', options: ['`a[2]`', '`*(a + 2)`', '`2[a]`', '`*a + 2`'], answer: 3, explain: '`a[2]`, `*(a + 2)`, and `2[a]` all equal `30`, whereas `*a + 2` evaluates `a[0] + 2 = 10 + 2 = 12`.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'If `int a[5]` starts at address `2000` (`sizeof(int) = 4`), what are the addresses `a + 1` and `&a + 1`?', options: ['`2004` and `2004`', '`2004` and `2020`', '`2001` and `2005`', '`2020` and `2020`'], answer: 1, explain: '`a` decays to `int *` so `a + 1` adds 4 bytes (`2004`), while `&a` has type `int (*)[5]` so `&a + 1` skips the entire 20-byte array (`2020`).', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: 'What does `int (*p)[4];` declare?', options: ['An array of 4 pointers to `int`', 'A pointer to an array of 4 `int`s', 'A function returning a pointer to 4 `int`s', 'A 2D array of 4 pointers'], answer: 1, explain: 'Parentheses force `*` to bind to `p` first: `p` is a single pointer to an array of 4 `int`s.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'H', q: 'For `int m[3][4];`, which pointer expression accesses `m[2][1]`?', options: ['`*(m + 2) + 1`', '`*(*(m + 2) + 1)`', '`*(m[2]) + 1`', '`*(*m + 2) + 1`'], answer: 1, explain: '`m + 2` points to row 2; `*(m + 2)` decays to `&m[2][0]`; adding `1` gives `&m[2][1]`; outer `*` dereferences `m[2][1]`.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'H', q: 'Given `int a[4] = {11, 22, 33, 44}; int *p = (int *)(&a + 1);`, what does `*(p - 2)` print?', options: ['`11`', '`22`', '`33`', '`44`'], answer: 2, explain: '`&a + 1` points one past `a[3]`. Moving back 2 `int`s (`p - 2`) lands on `a[2]`, which is `33`.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'E', q: 'Which statement about a `void *` pointer in ISO C is TRUE?', options: ['It can be dereferenced directly with `*vp`', 'It supports `vp++` pointer arithmetic in strict ISO C', 'It can store the address of any data type, but must be cast before dereferencing', 'Its size is always 0 bytes'], answer: 2, explain: '`void *` is a generic data pointer that holds any object address, but must be cast to a concrete pointer type before dereferencing.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'In `const int *p = &x;`, which operation is permitted by the compiler?', options: ['`*p = 50;`', '`p = &y;`', 'Both `*p = 50;` and `p = &y;`', 'Neither `*p = 50;` nor `p = &y;`'], answer: 1, explain: '`const` is to the left of `*`, so the pointee `*p` is read-only, while the pointer `p` itself can be reassigned to `&y`.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'M', q: 'Which declaration makes the pointer address constant while still allowing modification of the pointed-to integer?', options: ['`const int *p = &x;`', '`int const *p = &x;`', '`int *const p = &x;`', '`const int *const p = &x;`'], answer: 2, explain: '`const` to the right of `*` locks the pointer `p` itself while leaving `*p` modifiable.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'E', q: 'An uninitialised local pointer variable (`int *p;`) is called a:', options: ['NULL pointer', 'Dangling pointer', 'Wild pointer', 'Generic pointer'], answer: 2, explain: 'An uninitialised pointer holding an indeterminate garbage address is a wild pointer.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'E', q: 'A pointer that continues to hold the address of heap memory after `free(p)` has been called is known as a:', options: ['Wild pointer', 'Dangling pointer', 'NULL pointer', 'Function pointer'], answer: 1, explain: 'Once the target memory is freed (or goes out of scope), any remaining pointer to it becomes a dangling pointer.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'Which declaration correctly defines `fp` as a pointer to a function taking two `int`s and returning a `float`?', options: ['`float *fp(int, int);`', '`float (*fp)(int, int);`', '`float *(fp)(int, int);`', '`(*float) fp(int, int);`'], answer: 1, explain: 'Parentheses around `(*fp)` ensure `fp` is a pointer to a function rather than a function returning `float *`.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'E', q: 'Which header file declares `malloc`, `calloc`, `realloc` and `free`?', options: ['`<stdio.h>`', '`<stdlib.h>`', '`<string.h>`', '`<alloc.h>`'], answer: 1, explain: 'Standard ISO C declares all dynamic memory functions in `<stdlib.h>`.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'What is the key difference between `malloc()` and `calloc()`?', options: ['`malloc` allocates on stack; `calloc` allocates on heap', '`malloc` zero-initialises memory; `calloc` leaves garbage', '`calloc` takes two arguments and zero-initialises memory; `malloc` takes one argument and leaves garbage', '`calloc` automatically frees memory on function return'], answer: 2, explain: '`malloc(size)` leaves indeterminate bytes; `calloc(n, size)` takes two arguments and clears all allocated bytes to 0.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'M', q: 'What happens if `realloc(ptr, new_size)` fails to allocate the requested memory?', options: ['It frees `ptr` and returns `NULL`', 'It returns `NULL` and leaves the original block pointed to by `ptr` intact', 'It terminates the program immediately', 'It returns a wild pointer'], answer: 1, explain: 'On failure, `realloc` returns `NULL` without freeing or modifying the original block — which is why you must assign its result to a temporary pointer first.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'M', q: 'According to the ISO C standard, what does calling `free(NULL)` do?', options: ['Causes a segmentation fault', 'Triggers Undefined Behaviour', 'Performs no action (safe no-op)', 'Frees the entire heap'], answer: 2, explain: 'ISO C guarantees that `free(NULL)` safely does nothing.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'H', q: 'A function allocates `int *p = malloc(100);` and returns without freeing `p` or returning `p` to the caller. This bug is called:', options: ['Stack overflow', 'Double-free', 'Memory leak', 'Buffer underflow'], answer: 2, explain: 'Losing the last pointer to a heap allocation without calling `free()` permanently leaks those 100 bytes until process exit.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'E', q: 'If `p` is a pointer to `struct Student`, which expression correctly accesses the `roll` member?', options: ['`p.roll`', '`*p.roll`', '`p->roll`', '`&p.roll`'], answer: 2, explain: '`p->roll` (equivalent to `(*p).roll`) accesses a member through a struct pointer. `*p.roll` fails because `.` has higher precedence than `*`.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'H', q: 'With natural alignment (`char=1`, `int=4`, `double=8`), what is `sizeof(struct S)` for `struct S { char a; int b; char c; };`?', options: ['6 bytes', '8 bytes', '12 bytes', '16 bytes'], answer: 2, explain: '`a` at 0, 3 pad bytes (1..3), `b` at 4..7, `c` at 8, plus 3 tail pad bytes (9..11) to make total a multiple of `max_align = 4` → 12 bytes.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'Which of the following is VALID inside a C structure `struct Node`?', options: ['`struct Node next;`', '`struct Node *next;`', '`void next;`', 'Direct comparison `node1 == node2`'], answer: 1, explain: 'A struct cannot contain an instance of itself (infinite size), but it can contain a pointer to itself (`struct Node *next;`).', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'E', q: 'How is memory allocated for the members of a `union`?', options: ['Each member gets its own contiguous slot', 'All members share the same memory starting at offset 0', 'Memory is allocated dynamically on the heap', 'Size equals the sum of all member sizes'], answer: 1, explain: 'All members of a union overlay the same memory starting at byte 0; only one member holds a valid value at a time.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'H', q: 'Assuming `char=1`, `int=4`, `double=8` (natural alignment), what is `sizeof(union U)` for `union U { char s[10]; int x; double d; };`?', options: ['8 bytes', '10 bytes', '12 bytes', '16 bytes'], answer: 3, explain: 'Largest member is `s[10]` (10 B), and strictest alignment is `double` (8 B); rounding 10 up to a multiple of 8 gives 16 bytes.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'E', q: 'In `enum Level { LOW, MED = 4, HIGH, MAX };`, what is the integer value of `MAX`?', options: ['3', '5', '6', '7'], answer: 2, explain: '`LOW = 0`, `MED = 4`, `HIGH = 5`, `MAX = 6`.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'M', q: 'Which operation is ILLEGAL on a structure bit field `unsigned int flag : 1;`?', options: ['Assigning `s.flag = 1;`', 'Reading `if (s.flag)`', 'Taking its address `&s.flag`', 'Placing multiple bit fields in one `struct`'], answer: 2, explain: 'Pointers address whole bytes, so applying `&` or `sizeof` directly to a bit-field member is a compile-time error.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'E', q: 'Which `fopen()` mode opens an existing file for both reading and writing WITHOUT erasing its current contents, and returns `NULL` if the file does not exist?', options: ['`"w+"`', '`"r+"`', '`"a+"`', '`"rb"`'], answer: 1, explain: '`"r+"` opens an existing file for read/write without truncation and returns `NULL` if missing; `"w+"` truncates/creates.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'Why must the return value of `fgetc(fp)` be stored in an `int` rather than a `char`?', options: ['Because `fgetc` reads 4 bytes at a time', 'So that `EOF` (`-1`) can be distinguished from all 256 valid byte values (`0..255`)', 'Because `char` cannot be printed with `putchar`', 'Because `fgetc` returns a file offset'], answer: 1, explain: '`fgetc` returns `unsigned char` cast to `int` (`0..255`) or `EOF` (`-1`), requiring `int` to avoid colliding with byte `0xFF`.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'M', q: 'Given `char buf[6];` and a file line `"HELLO WORLD\\n"`, what string does `fgets(buf, 6, fp)` store in `buf`?', options: ['`"HELLO "`', '`"HELLO"`', '`"HELLO\\n"`', '`"HELLO WORLD"`'], answer: 1, explain: '`fgets(buf, n, fp)` reads at most `n - 1 = 5` characters and appends `\\0`, producing `"HELLO"`.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'M', q: 'If `sizeof(struct Rec) == 24`, what does a successful call `fwrite(arr, sizeof(struct Rec), 5, fp)` return?', options: ['`1`', '`5`', '`24`', '`120`'], answer: 1, explain: '`fwrite` and `fread` return the number of complete **items** transferred (`5`), not the total byte count (`120`).', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'H', q: 'A binary file contains `"0123456789"` (10 bytes). After `fseek(fp, 3, SEEK_SET); fgetc(fp); fseek(fp, 2, SEEK_CUR);`, what byte offset does `ftell(fp)` return?', options: ['`5`', '`6`', '`7`', '`8`'], answer: 1, explain: '`fseek(..., 3, SEEK_SET)` → offset 3; `fgetc(fp)` reads `\'3\'` and advances to offset **4**; `fseek(..., 2, SEEK_CUR)` moves to `4 + 2 = 6`.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'E', q: 'Which statement accurately describes `rewind(fp)`?', options: ['Moves to the end of the file and returns file size', 'Moves to byte 0 and clears the EOF and error indicators', 'Closes and reopens the file in `"w"` mode', 'Deletes the last character read'], answer: 1, explain: '`rewind(fp)` resets the file position indicator to the beginning (byte 0) and clears EOF and error flags.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'E', q: 'A C program is executed via `./prog alpha beta gamma`. What are the values of `argc` and `argv[0]`?', options: ['`argc = 3`, `argv[0] = "alpha"`', '`argc = 4`, `argv[0] = "./prog"`', '`argc = 4`, `argv[0] = "alpha"`', '`argc = 3`, `argv[0] = "./prog"`'], answer: 1, explain: '`argc` counts all tokens including the executable name (`4`), and `argv[0]` holds `"./prog"`.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'Why is `strtol()` generally preferred over `atoi()` when parsing `argv[1]` in production C code?', options: ['`atoi()` is not in `<stdlib.h>`', '`atoi()` cannot detect invalid non-numeric input or integer overflow, whereas `strtol()` reports both via `endptr` and `errno`', '`strtol()` returns a `float`', '`atoi()` only works on hexadecimal strings'], answer: 1, explain: '`atoi("abc")` silently returns `0` and overflows are Undefined Behaviour; `strtol` supports custom bases, detects invalid characters via `endptr`, and signals overflow via `errno = ERANGE`.', label: 'AI-generated practice' }
  ],

  flashcards: [
    { q: 'Size of any data pointer (`char *`, `int *`, `double *`) on 32-bit vs 64-bit systems?', a: '4 bytes on 32-bit; 8 bytes on 64-bit — independent of the target type.' },
    { q: 'Formula for `p + k` and `p2 - p1` in pointer arithmetic?', a: '`addr(p + k) = addr(p) + k × sizeof(*p)`; `p2 - p1 = (addr(p2) - addr(p1)) / sizeof(*p)` (same array only).' },
    { q: 'Difference between `*p++`, `(*p)++`, and `++*p`?', a: '`*p++` fetches `*p` then advances `p`; `(*p)++` fetches `*p` then increments the value; `++*p` increments the value first then returns it.' },
    { q: 'Three cases where an array name `a` does NOT decay to `&a[0]`?', a: '`sizeof(a)`, `&a`, and string-literal initialisation (`char s[] = "hi";`).' },
    { q: 'Difference between `int *p[3]` and `int (*p)[3]`?', a: '`int *p[3]` is an array of 3 `int *` pointers; `int (*p)[3]` is a single pointer to an array of 3 `int`s.' },
    { q: 'Two rules for `void *` (generic pointer) in ISO C?', a: 'Must be cast to a concrete pointer type before dereferencing; pointer arithmetic on `void *` is illegal in ISO C.' },
    { q: 'Shortcut to decode `const int *p` vs `int *const p`?', a: '`const` left of `*` locks the value (`*p`); `const` right of `*` locks the pointer address (`p`).' },
    { q: 'Wild pointer vs Dangling pointer?', a: 'Wild = never initialised (garbage address); Dangling = points to memory that has been freed or gone out of scope.' },
    { q: '`malloc` vs `calloc`?', a: '`malloc(size)` takes 1 argument and leaves garbage; `calloc(n, size)` takes 2 arguments and zero-initialises all bytes.' },
    { q: 'How to call `realloc` safely without leaking memory?', a: 'Assign to a temp pointer (`tmp = realloc(p, sz);`), check `if (tmp != NULL) p = tmp;`.' },
    { q: 'Two rules for computing `sizeof(struct)`?', a: 'Align each member to a multiple of its alignment (internal padding), then round total size up to a multiple of the largest member alignment (tail padding).' },
    { q: 'Exact equivalence of `p->x`?', a: '`(*p).x` (parentheses required because `.` has higher precedence than `*`).' },
    { q: 'How is `sizeof(union)` determined?', a: 'Size of its largest member, rounded up to a multiple of the strictest member alignment.' },
    { q: 'Two things you CANNOT do with a bit-field member?', a: 'Cannot take its address (`&s.flag`) and cannot apply `sizeof(s.flag)` or make an array of bit fields.' },
    { q: 'Which `fopen` modes return `NULL` if missing, and which truncate an existing file?', a: '`"r"` and `"r+"` return `NULL` if missing; `"w"` and `"w+"` truncate existing files to 0 bytes.' },
    { q: 'Why must `fgetc(fp)` be stored in `int` and why avoid `while (!feof(fp))`?', a: '`int` distinguishes `EOF` (`-1`) from byte `0xFF`; `feof()` turns true only *after* a failed read past EOF, duplicating the last item.' },
    { q: 'What do `fread`/`fwrite`, `fseek`, `ftell` and `rewind` return/do?', a: '`fread`/`fwrite` return item count (not bytes); `fseek` moves offset (0 on success); `ftell` returns current byte offset; `rewind` jumps to 0 and clears EOF/error.' },
    { q: 'Values of `argc`, `argv[0]`, and `argv[argc]` in `main(int argc, char *argv[])`?', a: '`argc >= 1` (includes program name), `argv[0]` is program name, and `argv[argc]` is always `NULL`.' }
  ]
});
})();
