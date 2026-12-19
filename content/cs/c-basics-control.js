/* FULL CHAPTER — Programming in C: Fundamentals, Operators and Control Structures.
   Covers syllabus chapters C.1 (Basics of C: history, features, program structure, 4 compilation stages,
   tokens, keywords, identifiers, constants, escape sequences, data types, modifiers, ranges, sizeof,
   overflow, implicit/explicit type conversion, arithmetic/relational/logical/bitwise/assignment/ternary/comma
   operators, operator precedence & associativity, ++/-- & sequence-point undefined behaviour, formatted
   and unformatted I/O with printf/scanf return values) and C.2 (Control structures: if, if-else, nested if,
   else-if ladder, dangling-else, switch-case & fall-through, entry-controlled vs exit-controlled loops
   for/while/do-while, infinite loops, loop invariants, nested loops, jump statements break/continue/goto/return,
   dry-run output-prediction tracing, exam pitfalls and revision strategy).
   Written for Bihar Exam Academy 2027 (original explanations for Bihar STET Paper II & BPSC TRE CS).
   Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
function diamond(cx, cy, rx, ry, fill, stroke) { return '<polygon points="' + cx + ',' + (cy - ry) + ' ' + (cx + rx) + ',' + cy + ' ' + cx + ',' + (cy + ry) + ' ' + (cx - rx) + ',' + cy + '" fill="' + (fill || HI) + '" stroke="' + (stroke || ACC) + '" stroke-width="1.5"/>'; }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

var compileSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Four-stage C compilation pipeline: source file main.c goes through Preprocessor to main.i, Compiler to main.s, Assembler to main.o, and Linker with standard libraries to executable a.out or main.exe." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'The 4-Stage C Build Pipeline (gcc -save-temps main.c)', { anchor: 'middle', size: 13, bold: true });
  var stages = [
    ['1. Preprocessor', 'gcc -E', 'main.i', 'Expands #include, #define, strips comments', DIM],
    ['2. Compiler', 'gcc -S', 'main.s', 'Syntax check + assembly code', HI],
    ['3. Assembler', 'gcc -c', 'main.o', 'Machine code (relocatable object)', DIM],
    ['4. Linker', 'ld / gcc', 'a.out / .exe', 'Links printf/scanf from libc', OK]
  ];
  o += rect(12, 54, 72, 64, 'var(--surface)', 6, ACC);
  o += t(48, 80, 'main.c', { anchor: 'middle', size: 12, bold: true, mono: true, fill: ACC });
  o += t(48, 100, 'Source', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += arrow(84, 86, 102, 86, ACC);
  stages.forEach(function (st, i) {
    var x = 104 + i * 144;
    o += rect(x, 44, 128, 84, st[4], 7);
    o += t(x + 64, 64, st[0], { anchor: 'middle', size: 11, bold: true });
    o += t(x + 64, 83, st[1], { anchor: 'middle', size: 11, mono: true, fill: ACC });
    o += rect(x + 18, 93, 92, 24, 'var(--surface)', 4);
    o += t(x + 64, 109, st[2], { anchor: 'middle', size: 11, bold: true, mono: true });
    o += t(x + 64, 145, st[3].split(' ').slice(0, 3).join(' '), { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
    o += t(x + 64, 159, st[3].split(' ').slice(3).join(' '), { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
    if (i < 3) o += arrow(x + 128, 86, x + 144, 86, ACC);
  });
  o += rect(536, 174, 128, 40, 'var(--surface)', 6, 'var(--ink2)');
  o += t(600, 192, 'Standard Libraries', { anchor: 'middle', size: 10.5, bold: true });
  o += t(600, 206, 'libc (printf, scanf)', { anchor: 'middle', size: 9.5, mono: true, fill: 'var(--ink2)' });
  o += arrow(600, 174, 600, 128, 'var(--ink2)', true);
  return o + '</svg>';
})();

var typesSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Memory size comparison of basic C data types and 8-bit signed versus unsigned integer ranges showing two-complement wrap-around." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 20, 'Typical Sizes (LP64 / 32-bit GCC) & Signed vs Unsigned 8-bit Ranges', { anchor: 'middle', size: 13, bold: true });
  var bars = [
    ['char', '1 byte (8 bits)', 68, OK],
    ['short', '2 bytes (16 bits)', 120, DIM],
    ['int / float', '4 bytes (32 bits)', 220, HI],
    ['double / long*', '8 bytes (64 bits)', 380, DIM]
  ];
  bars.forEach(function (b, i) {
    var y = 36 + i * 28;
    o += t(18, y + 16, b[0], { size: 11.5, bold: true, mono: true });
    o += rect(130, y, b[2], 22, b[3], 4, i === 2 ? ACC : 'var(--line)');
    o += t(140 + b[2], y + 15, b[1], { size: 11, fill: 'var(--ink2)' });
  });
  // Signed vs unsigned 8-bit number line
  o += rect(16, 156, 314, 96, 'var(--surface)', 7);
  o += t(173, 175, 'signed char (8 bits): -128 to +127', { anchor: 'middle', size: 11.5, bold: true, fill: ACC });
  o += line(40, 206, 306, 206, 'var(--ink2)', 2);
  o += rect(40, 198, 133, 16, HI, 3) + rect(173, 198, 133, 16, OK, 3);
  o += t(40, 232, '-128 (-2^7)', { anchor: 'start', size: 10, mono: true });
  o += t(173, 232, '0', { anchor: 'middle', size: 10, mono: true, bold: true });
  o += t(306, 232, '+127 (2^7-1)', { anchor: 'end', size: 10, mono: true });
  o += t(173, 246, 'MSB = sign bit (1 = negative, 0 = non-negative)', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });

  o += rect(350, 156, 314, 96, 'var(--surface)', 7);
  o += t(507, 175, 'unsigned char (8 bits): 0 to 255', { anchor: 'middle', size: 11.5, bold: true, fill: ACC });
  o += line(374, 206, 640, 206, 'var(--ink2)', 2);
  o += rect(374, 198, 266, 16, OK, 3);
  o += t(374, 232, '0', { anchor: 'start', size: 10, mono: true, bold: true });
  o += t(507, 232, '128', { anchor: 'middle', size: 10, mono: true });
  o += t(640, 232, '255 (2^8-1)', { anchor: 'end', size: 10, mono: true });
  o += t(507, 246, 'All 8 bits = magnitude; 255 + 1 wraps to 0 (mod 256)', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var precSvg = (function () {
  var o = '<svg viewBox="0 0 680 310" role="img" aria-label="C operator precedence ladder from highest priority at the top (postfix, unary) down to assignment and comma at the bottom, indicating left-to-right or right-to-left associativity." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 20, 'C Operator Precedence & Associativity Ladder (Top = Highest)', { anchor: 'middle', size: 13, bold: true });
  var rows = [
    ['1. Postfix', '()  []  ->  .  x++  x--', 'L → R', OK],
    ['2. Unary', '++x  --x  +  -  !  ~  (type)  *  &  sizeof', 'R → L', HI],
    ['3. Multiplicative / Additive', '*  /  %    then    +  -', 'L → R', DIM],
    ['4. Bitwise Shift', '<<  >>', 'L → R', DIM],
    ['5. Relational & Equality', '<  <=  >  >=    then    ==  !=', 'L → R', DIM],
    ['6. Bitwise AND / XOR / OR', '&    then    ^    then    |', 'L → R', DIM],
    ['7. Logical AND / OR', '&&    then    ||', 'L → R', OK],
    ['8. Ternary Conditional', 'cond ? expr1 : expr2', 'R → L', HI],
    ['9. Assignment', '=  +=  -=  *=  /=  %=  &=  ^=  |=  <<=  >>=', 'R → L', HI],
    ['10. Comma (lowest)', 'expr1 , expr2', 'L → R', DIM]
  ];
  o += arrow(34, 44, 34, 294, ACC);
  o += t(22, 170, 'Lower', { anchor: 'middle', size: 10, fill: ACC, bold: true });
  rows.forEach(function (r, i) {
    var y = 34 + i * 27;
    o += rect(58, y, 185, 22, r[3], 4);
    o += t(68, y + 15, r[0], { size: 10.5, bold: true });
    o += rect(248, y, 336, 22, 'var(--surface)', 4);
    o += t(258, y + 15, r[1], { size: 10.5, mono: true });
    o += rect(590, y, 72, 22, r[2] === 'R → L' ? HI : OK, 4);
    o += t(626, y + 15, r[2], { anchor: 'middle', size: 10.5, bold: true, fill: r[2] === 'R → L' ? ACC : 'var(--ink)' });
  });
  return o + '</svg>';
})();

var branchSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Comparison of if-else branching versus switch-case multi-way branching with fall-through when break is omitted." style="' + S + ';max-width:680px;width:100%">';
  // Left panel: if-else
  o += rect(12, 10, 314, 244, 'var(--surface)', 8);
  o += t(169, 32, 'if-else Branching (Boolean condition)', { anchor: 'middle', size: 12, bold: true });
  o += diamond(169, 84, 72, 28, HI, ACC);
  o += t(169, 88, 'cond != 0 ?', { anchor: 'middle', size: 11, bold: true, mono: true });
  o += arrow(97, 84, 76, 84, ACC) + arrow(76, 84, 76, 136, ACC);
  o += t(66, 76, 'True', { anchor: 'end', size: 10, bold: true, fill: ACC });
  o += arrow(241, 84, 262, 84, 'var(--ink2)') + arrow(262, 84, 262, 136, 'var(--ink2)');
  o += t(270, 76, 'False', { anchor: 'start', size: 10, fill: 'var(--ink2)' });
  o += rect(28, 138, 96, 38, OK, 5) + t(76, 161, 'if-body', { anchor: 'middle', size: 11, bold: true, mono: true });
  o += rect(214, 138, 96, 38, DIM, 5) + t(262, 161, 'else-body', { anchor: 'middle', size: 11, bold: true, mono: true });
  o += line(76, 176, 76, 206) + line(262, 176, 262, 206) + line(76, 206, 262, 206) + arrow(169, 206, 169, 224, 'var(--ink2)');
  o += t(169, 240, 'Next statement after if-else', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });

  // Right panel: switch-case
  o += rect(344, 10, 324, 244, 'var(--surface)', 8);
  o += t(506, 32, 'switch(expr) & Fall-Through without break', { anchor: 'middle', size: 12, bold: true });
  o += rect(434, 44, 144, 28, HI, 5, ACC) + t(506, 62, 'switch (int/char)', { anchor: 'middle', size: 11, bold: true, mono: true });
  var cases = [['case 1: stmt1; break;', OK, 90], ['case 2: stmt2; (no break!)', HI, 134], ['case 3: stmt3; break;', OK, 178], ['default: stmtD;', DIM, 218]];
  cases.forEach(function (c, i) {
    o += rect(366, c[2], 196, 28, c[1], 4);
    o += t(374, c[2] + 18, c[0], { size: 10.5, mono: true, bold: i === 1 });
    o += arrow(434, 58, 366, c[2] + 14, 'var(--ink2)');
  });
  // Fall-through arrow from case 2 to case 3
  o += arrow(464, 162, 464, 178, ACC);
  o += t(572, 168, 'Falls through!', { size: 10, bold: true, fill: ACC });
  // Break exit arrows
  o += arrow(562, 104, 626, 104, 'var(--ink2)') + arrow(562, 192, 626, 192, 'var(--ink2)');
  o += line(626, 104, 626, 232) + arrow(562, 232, 626, 232, 'var(--ink2)');
  o += t(634, 144, 'Exit', { size: 10, bold: true });
  o += t(634, 158, 'switch', { size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var loopSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Comparison of entry-controlled loops (while and for, minimum 0 executions) versus exit-controlled loop (do-while, minimum 1 execution)." style="' + S + ';max-width:680px;width:100%">';
  // Left: Entry-controlled
  o += rect(12, 10, 316, 244, 'var(--surface)', 8);
  o += t(170, 32, 'Entry-Controlled: while / for', { anchor: 'middle', size: 12, bold: true });
  o += t(170, 48, 'Test BEFORE body → min 0 runs', { anchor: 'middle', size: 10.5, fill: ACC, bold: true });
  o += arrow(170, 56, 170, 74, 'var(--ink2)');
  o += diamond(170, 102, 74, 26, HI, ACC);
  o += t(170, 106, 'condition ?', { anchor: 'middle', size: 11, bold: true, mono: true });
  o += arrow(170, 128, 170, 154, ACC);
  o += t(178, 144, 'True', { size: 10, bold: true, fill: ACC });
  o += rect(96, 156, 148, 36, OK, 5) + t(170, 178, 'Loop Body + Update', { anchor: 'middle', size: 11, bold: true });
  o += line(96, 174, 48, 174, ACC, 1.6) + line(48, 174, 48, 102, ACC, 1.6) + arrow(48, 102, 96, 102, ACC);
  o += arrow(244, 102, 294, 102, 'var(--ink2)') + line(294, 102, 294, 224) + arrow(294, 224, 212, 224, 'var(--ink2)');
  o += t(268, 94, 'False', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += rect(128, 210, 84, 28, DIM, 5) + t(170, 228, 'Exit Loop', { anchor: 'middle', size: 10.5, bold: true });

  // Right: Exit-controlled
  o += rect(352, 10, 316, 244, 'var(--surface)', 8);
  o += t(510, 32, 'Exit-Controlled: do-while', { anchor: 'middle', size: 12, bold: true });
  o += t(510, 48, 'Test AFTER body → min 1 run', { anchor: 'middle', size: 10.5, fill: ACC, bold: true });
  o += arrow(510, 56, 510, 76, 'var(--ink2)');
  o += rect(436, 78, 148, 36, OK, 5) + t(510, 100, 'Loop Body + Update', { anchor: 'middle', size: 11, bold: true });
  o += arrow(510, 114, 510, 140, 'var(--ink2)');
  o += diamond(510, 168, 74, 26, HI, ACC);
  o += t(510, 172, 'condition ?', { anchor: 'middle', size: 11, bold: true, mono: true });
  o += line(436, 168, 388, 168, ACC, 1.6) + line(388, 168, 388, 96, ACC, 1.6) + arrow(388, 96, 436, 96, ACC);
  o += t(412, 160, 'True', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += arrow(510, 194, 510, 214, 'var(--ink2)');
  o += t(518, 208, 'False', { size: 10, fill: 'var(--ink2)' });
  o += rect(468, 214, 84, 28, DIM, 5) + t(510, 232, 'Exit Loop', { anchor: 'middle', size: 10.5, bold: true });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-c-basics-control',
  title: 'Programming in C: Fundamentals, Operators and Control Structures',
  kind: 'full',
  verifiedNote: 'All C language rules, data-type ranges, operator precedence, sequence-point undefined behaviour notes, and output-prediction traces follow ISO/IEC 9899 (C89/C99/C11), Kernighan & Ritchie (The C Programming Language, 2nd ed.), E. Balagurusamy (Programming in ANSI C), and Yashavant Kanetkar (Let Us C). Every worked example and practice item has been manually dry-run verified. Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, textbook-standard chapter covering syllabus units C.1 (Basics of C) and C.2 (Control structures): the history and anatomy of a C program, the four-stage compilation pipeline, all five categories of C tokens, fundamental data types and modifiers, signed/unsigned ranges and overflow, implicit promotions and explicit casts, every operator family with precedence/associativity and sequence-point rules, formatted and unformatted I/O, branching (if-else, dangling-else, switch fall-through), loops (for, while, do-while, nested loops), jump statements (break, continue, goto, return), and systematic dry-run tracing for exam output-prediction MCQs.',
    why: 'C programming is a cornerstone of both Bihar STET Paper II (Computer Science) and BPSC TRE Higher Secondary Computer Science. Examiners test C through two high-yield formats: direct conceptual MCQs (compilation stages, 32 ANSI C keywords, data-type ranges, format specifiers, entry vs exit loops) and short 5–10 line code-tracing snippets (operator precedence, short-circuit logic, bitwise shifts, printf return values, switch fall-through, and loop dry runs). Mastering these rules turns C questions into fast, reliable marks.',
    outcomes: [
      'Trace a C source file through all four build stages (Preprocessing, Compilation, Assembly, Linking) and identify the exact file extension produced at each stage.',
      'Classify every lexical token in a C statement (keywords, identifiers, constants, escape sequences, operators, punctuators) and validate legal identifier names.',
      'Compute signed and unsigned integer ranges using -2^{n-1} to 2^{n-1}-1 and 0 to 2^{n}-1, predict unsigned wrap-around, and apply implicit type promotion and explicit casting rules.',
      'Evaluate complex C expressions using the full operator precedence and associativity ladder, including short-circuit logical evaluation, bitwise masks/shifts, ternary, comma, and pre/post increment.',
      'Predict exact output and return values of printf and scanf across format specifiers (%d, %u, %ld, %f, %.2f, %c, %s, %x, %o, %p) and unformatted I/O functions.',
      'Trace branching (dangling-else, switch fall-through), entry-controlled vs exit-controlled loops, nested loops, and jump statements (break, continue, goto, return) using a structured dry-run table.'
    ],
    prereq: [
      'Basic binary, octal, hexadecimal, and two’s complement number representation (Digital Logic unit DL.1)',
      'Familiarity with algorithms, flowcharts, and basic programming logic'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. History, features, program structure and the 4 stages of C compilation',
      level: 1,
      blocks: [
        { t: 'p', text: 'The **C programming language** was developed by **Dennis Ritchie** at **AT&T Bell Laboratories** in **1972** to rewrite the **UNIX** operating system (earlier written in assembly language). C evolved from two earlier languages: **BCPL** (Basic Combined Programming Language, designed by Martin Richards in 1967) and **B** (designed by Ken Thompson in 1970). Because C combines high-level structured constructs (functions, loops, data types) with low-level hardware access (pointers, bitwise operators, direct memory addressing), textbooks famously call it a **middle-level** (or mid-level) general-purpose procedural language.' },
        { t: 'p', text: 'Before formal standardisation, the de facto specification was the 1978 book *The C Programming Language* by Brian Kernighan and Dennis Ritchie (**K&R C**). In **1989**, the American National Standards Institute published **ANSI C (C89)**, which ISO adopted in **1990** as **C90** — this is the baseline standard tested in most Indian university and competitive exams (including its famous **32 keywords**). Later ISO revisions added features without breaking core syntax: **C99** added single-line `//` comments, `long long`, `_Bool`, variable-length arrays, and mixed declarations; **C11** added multi-threading and `_Static_assert`; **C17** fixed defects; and **C23** modernised keywords like `bool`, `true`, `false`, and `nullptr`.' },
        { t: 'h', text: 'Core features of C' },
        { t: 'list', items: [
          '**Procedural & structured:** Programs are decomposed into reusable **functions** with clean block structure (`{ ... }`), avoiding unstructured spaghetti code.',
          '**Portability:** A standard C program written on one machine can be compiled and run on another architecture with little or no modification.',
          '**Rich operator set & low-level access:** Pointers, address arithmetic, and bitwise operators allow C to write operating systems, compilers, device drivers, and embedded firmware.',
          '**Fast execution:** C compiles directly to native machine code with minimal runtime overhead and no garbage-collector pauses.',
          '**Case sensitivity:** `Total`, `total`, and `TOTAL` are three distinct identifiers; all C keywords are strictly lowercase.',
          '**Extensible standard library:** Core I/O, math, and string utilities live in standard headers (`<stdio.h>`, `<math.h>`, `<string.h>`) rather than bloating the core grammar.'
        ] },
        { t: 'h', text: 'Structure of a C program' },
        { t: 'p', text: 'Every hosted C program follows a predictable top-to-bottom layout: (1) **Documentation section** (optional comments explaining author, date, and purpose), (2) **Preprocessor directives** (`#include` to insert header files, `#define` for macros/symbolic constants), (3) **Global declarations** (global variables and function prototypes visible across functions), (4) **`main()` function** — the mandatory entry point where execution always begins, containing local declarations and executable statements, and (5) **User-defined functions**. Notice two vital punctuation rules: every C statement ends with a **semicolon (`;`)**, which acts as a statement terminator (not a separator), whereas **preprocessor directives (`#include`, `#define`) never end with a semicolon**.' },
        { t: 'code', lang: 'c', title: 'Anatomy of a complete C program', code: '/* Documentation: Area of a circle (multi-line comment) */\n#include <stdio.h>        // Preprocessor directive (no semicolon!)\n#define PI 3.14159        // Symbolic constant macro\n\nint main(void) {          // Execution always starts at main()\n    double r = 5.0;       // Local variable declaration + initialisation\n    double area = PI * r * r;\n    printf("Area = %.2f\\n", area);\n    return 0;             // Returns exit status 0 (success) to OS\n}' },
        { t: 'p', text: 'C supports two comment styles: **multi-line (block) comments** enclosed in `/* ... */` (supported since K&R/C89; note that block comments **cannot be nested** — `/* outer /* inner */ still outer */` causes a syntax error because the first `*/` closes the comment!) and **single-line comments** starting with `//` until the end of the line (standardised in C99). Comments are completely stripped out during the preprocessing stage and consume zero bytes in the final executable.' },
        { t: 'h', text: 'The 4 stages of C compilation' },
        { t: 'p', text: 'When you run `gcc main.c`, GCC silently drives four separate tools in sequence. Understanding which tool produces which file extension — and which errors occur at which stage — is one of the highest-frequency STET/TRE questions.' },
        { t: 'svg', svg: compileSvg, title: 'The 4-stage C compilation pipeline', caption: 'Source code (.c) becomes expanded source (.i), assembly (.s), relocatable object code (.o), and finally an executable.' },
        { t: 'table', title: 'The 4 stages of building a C executable', head: ['Stage', 'Tool / GCC flag', 'Input → Output', 'What happens & typical error caught'], rows: [
          ['1. Preprocessing', 'Preprocessor (`cpp` / `gcc -E`)', '`main.c` → `main.i`', 'Removes comments, expands `#include` headers verbatim, substitutes `#define` macros, handles `#ifdef`. Error: missing header file.'],
          ['2. Compilation', 'Compiler (`cc1` / `gcc -S`)', '`main.i` → `main.s`', 'Lexical, syntax, and semantic analysis; type checking; optimisation; emits human-readable **assembly code**. Error: syntax error, undeclared variable, type mismatch.'],
          ['3. Assembly', 'Assembler (`as` / `gcc -c`)', '`main.s` → `main.o` (or `.obj`)', 'Translates assembly mnemonics into binary machine instructions (**relocatable object file**); external library addresses remain unresolved.'],
          ['4. Linking', 'Linker (`ld` / `gcc`)', '`main.o` + `libc` → `a.out` / `main.exe`', 'Resolves external symbol references (`printf`, `scanf`, user `.o` files), attaches startup code (`crt0`), produces the final **executable**. Error: `undefined reference to ...` (e.g., forgetting `-lm` or misspelling `main`).']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Publishing a textbook in four rooms', text: 'Think of writing a book (`main.c`). Room 1 (**Preprocessor**) pastes in referenced appendices (`#include`), replaces shorthand abbreviations (`#define`), and erases your margin notes (comments) to produce a clean manuscript (`main.i`). Room 2 (**Compiler**) checks grammar and translates the manuscript into printing-press instructions (`main.s`). Room 3 (**Assembler**) stamps individual binary metal plates (`main.o`). Room 4 (**Linker**) binds your plates together with standard cover and index plates (`libc`) into the finished book (`a.out`).' },
        { t: 'callout', kind: 'trap', title: 'Linker error vs Compiler error', text: 'If you forget a semicolon or misspell `int` as `imt`, the **Compiler** (Stage 2) fails. If you declare a function prototype `void foo(void);` and call `foo()`, but forget to define `foo()` anywhere — or misspell `main()` as `mian()` — the code compiles to `.o` fine, and the **Linker** (Stage 4) fails with *undefined reference*!' },
        { t: 'example', n: '1.1', level: 1, title: 'Tracing errors and file extensions across the 4 build stages', problem: 'A student writes `prog.c` containing `#include <stdio.h>`, calls `prinf("Hi");` (misspelled `printf`) inside `main()`, and compiles with `gcc prog.c`. (a) Which file is generated right after preprocessing? (b) At which stage will the misspelled `prinf` fail if no declaration is given, and what if an implicit/explicit prototype `int prinf(const char *);` was present?', recognise: 'Match each symptom to Preprocessing (.i), Compilation (.s), Assembly (.o), or Linking (executable).', method: 'Trace `prog.c` stage by stage.', steps: [
          'Stage 1 (Preprocessing): expands `<stdio.h>` and produces `prog.i`. It does not check C function names, so preprocessing succeeds.',
          'Stage 2 (Compilation): in standard C99/C11, calling an undeclared function `prinf` triggers a compiler warning/error. If a prototype `int prinf(const char *);` was provided, Stage 2 compiles `prog.i` into assembly `prog.s` without error.',
          'Stage 3 (Assembly): translates `prog.s` into object file `prog.o`, leaving the address of `prinf` unresolved.',
          'Stage 4 (Linking): the linker searches `libc` for `prinf`, finds none, and aborts with `undefined reference to prinf`.'
        ], answer: '(a) `prog.i`. (b) Without a prototype, Compiler (Stage 2) flags undeclared identifier; with a prototype, Linker (Stage 4) fails with undefined reference.', verify: 'Only the linker resolves external function definitions across object files and libraries.' },
        { t: 'hinglish', text: '**Hinglish recap:** C ko **Dennis Ritchie** ne **1972** mein Bell Labs mein UNIX ke liye banaya tha. Har C program `main()` se start hota hai, har statement `;` par khatam hota hai, par `#include` aur `#define` ke aakhir mein semicolon **nahi** lagta. Build ke 4 steps yaad rakho: **`.c` → Preprocessor (`.i`) → Compiler (`.s`) → Assembler (`.o`) → Linker (executable)**.' }
      ]
    },
    {
      id: 't2',
      title: '2. C tokens: keywords (32 in ANSI C89), identifiers, constants, escape sequences and punctuators',
      level: 1,
      blocks: [
        { t: 'p', text: 'During lexical analysis (the very first phase of the compiler), the C source stream is broken into the smallest individual meaningful units called **tokens**. Just as an English sentence is composed of words and punctuation marks, every C program is composed of **five** (some Indian textbooks split string literals out to list **six**) categories of tokens: **Keywords**, **Identifiers**, **Constants (Literals)**, **Operators**, and **Punctuators (Separators/Special Symbols)**. Whitespace (spaces, tabs, newlines) separates adjacent tokens but is otherwise ignored outside character and string literals.' },
        { t: 'h', text: '1. Keywords (Reserved words — 32 in ANSI C89)' },
        { t: 'p', text: 'A **keyword** is a reserved word whose meaning is fixed by the C language specification. You **cannot** use a keyword as a variable name, function name, or label, and every ANSI C89 keyword is written strictly in **lowercase**. Because Bihar STET and BPSC TRE exams routinely ask *"How many keywords exist in ANSI C?"* or *"Which of the following is NOT a C keyword?"*, memorise the exact count (**32** in ANSI C89/C90) and recognise all 32 grouped by role below. (C99 added 5 keywords — `inline`, `restrict`, `_Bool`, `_Complex`, `_Imaginary` — bringing the count to 37; C11 added 7 more for 44; unless an exam explicitly specifies C99/C11, **32** is the standard answer.)' },
        { t: 'table', title: 'All 32 ANSI C (C89) keywords grouped by purpose', head: ['Category', 'Keywords', 'Count'], rows: [
          ['Data types & modifiers', '`char`, `int`, `float`, `double`, `void`, `short`, `long`, `signed`, `unsigned`', '9'],
          ['Control flow (branching & loops)', '`if`, `else`, `switch`, `case`, `default`, `for`, `while`, `do`, `break`, `continue`, `goto`', '11'],
          ['Storage classes', '`auto`, `register`, `static`, `extern`', '4'],
          ['Derived & user-defined types', '`struct`, `union`, `enum`, `typedef`', '4'],
          ['Type qualifiers, function & operator', '`const`, `volatile`, `return`, `sizeof`', '4']
        ] },
        { t: 'callout', kind: 'trap', title: 'Words that look like keywords — but are NOT!', text: '`main`, `printf`, `scanf`, `include`, `define`, `NULL`, `EOF`, `true`, `false` (in C89/C99), and `string` are **NOT** ANSI C keywords! `printf` and `scanf` are standard library function identifiers; `include` and `define` are preprocessor directives; `main` is a user-defined function name with a special role as the program entry point.' },
        { t: 'h', text: '2. Identifiers and naming rules' },
        { t: 'p', text: 'An **identifier** is the programmer-chosen name for a variable, function, array, structure, union, enum constant, or label. C enforces strict lexical rules for valid identifiers:' },
        { t: 'list', items: [
          '**Allowed characters:** Only uppercase letters (`A–Z`), lowercase letters (`a–z`), digits (`0–9`), and the underscore (`_`). No spaces, hyphens (`-`), `$`, `@`, or punctuation.',
          '**First character rule:** Must begin with a **letter (`A–Z`, `a–z`)** or an **underscore (`_`)** — **never a digit** (`2sum` is illegal, `_2sum` is legal).',
          '**No keywords:** Cannot match any of the 32 reserved keywords (`int`, `float`, `auto`), though `Int` or `AUTO` is technically legal because C is **case-sensitive** (poor style, but valid syntax!).',
          '**Significance length:** ANSI C89 guarantees at least the first **31 characters** are significant for internal identifiers (63 in C99). Avoid starting names with double underscores (`__x`) or `_` followed by an uppercase letter (`_Max`), as those are reserved for the compiler and standard library.'
        ] },
        { t: 'table', title: 'Valid vs invalid C identifiers', head: ['Identifier', 'Valid?', 'Reason'], rows: [
          ['`total_marks`, `_count`, `x1`, `Int`', 'Valid', 'Starts with letter or `_`; contains only letters, digits, `_`; `Int` differs in case from keyword `int`.'],
          ['`1st_rank`', 'Invalid', 'Starts with a digit (`1`).'],
          ['`net-salary`, `roll no`', 'Invalid', 'Contains illegal hyphen `-` or space.'],
          ['`double`, `sizeof`', 'Invalid', 'Reserved ANSI C keywords.'],
          ['`price$`, `a#b`', 'Invalid', 'Special symbols `$` and `#` are not allowed in standard C identifiers.']
        ] },
        { t: 'h', text: '3. Constants (Literals) and escape sequences' },
        { t: 'p', text: 'A **constant** (or literal) is a fixed value that cannot change during program execution. C supports four primary literal forms:' },
        { t: 'list', items: [
          '**Integer constants:** Written in **decimal** (no leading zero, e.g. `42`, `-105`), **octal** (leading `0`, digits `0–7` only, e.g. `010` = 8_{10}, `077` = 63_{10}; `08` is a syntax error!), or **hexadecimal** (leading `0x` or `0X`, digits `0–9`, `A–F`, e.g. `0x1A` = 26_{10}). Optional suffixes set the type: `U`/`u` (unsigned), `L`/`l` (long), `UL` (unsigned long), `LL` (long long in C99).',
          '**Floating-point constants:** Written in fractional form (`3.14`, `0.5`, `-2.0`) or scientific/exponential form (`1.5e-3` = 1.5 × 10^{-3} = 0.0015, `2E4` = 20000.0). By default, every floating-point literal has type **`double`** (8 bytes)! Append `f`/`F` for `float` (`3.14f`) or `l`/`L` for `long double` (`3.14L`).',
          '**Character constants:** A single character enclosed in **single quotes** (`\'A\'`, `\'0\'`, `\'\\n\'`). Internally stored as its integer **ASCII code** (`\'A\'` = 65, `\'a\'` = 97, `\'0\'` = 48, `\' \'` = 32). Crucial exam fact: in C, a character constant like `\'A\'` has type **`int`** (so `sizeof(\'A\') == sizeof(int) == 4` on 32/64-bit systems, unlike C++ where it is 1!).',
          '**String literals:** Zero or more characters enclosed in **double quotes** (`"Patna"`, `""`). The compiler automatically appends a **null character `\'\\0\'`** (ASCII 0) at the end, so `"A"` occupies **2 bytes** (`\'A\'` + `\'\\0\'`), whereas `\'A\'` is a single character constant.'
        ] },
        { t: 'table', title: 'Essential C escape sequences (each counts as ONE character)', head: ['Escape', 'ASCII', 'Meaning & effect'], rows: [
          ['`\\n`', '10', 'Newline — moves cursor to start of next line'],
          ['`\\t`', '9', 'Horizontal tab — advances to next tab stop'],
          ['`\\0`', '0', 'Null character — terminates every C string'],
          ['`\\\\`', '92', 'Literal backslash `\\`'],
          ['`\\"` and `\\\'`', '34, 39', 'Literal double quote `"` and single quote `\'`'],
          ['`\\b` and `\\r`', '8, 13', 'Backspace (moves cursor left 1) and Carriage return (moves to start of current line)'],
          ['`\\a` and `\\v`', '7, 11', 'Alert (audible bell) and Vertical tab'],
          ['`\\ooo` / `\\xhh`', 'Varies', 'Character by octal code (`\\101` = `\'A\'`) or hex code (`\\x41` = `\'A\'`)']
        ] },
        { t: 'h', text: '4. Operators and Punctuators' },
        { t: 'p', text: '**Operators** are symbols that trigger computations (`+`, `-`, `*`, `/`, `%`, `==`, `&&`, `<<`, `?:`, `sizeof`, etc. — covered in Topics 4 and 5). **Punctuators** (also called separators or delimiters) structure the grammar: braces `{ }` group compound statements, parentheses `( )` enclose function parameters and expression precedence, brackets `[ ]` index arrays, semicolon `;` terminates statements, comma `,` separates declarations/arguments, colon `:` marks labels and `case` clauses, and `#` introduces preprocessor directives.' },
        { t: 'code', lang: 'c', title: 'Octal, hex, character vs string literals in action', code: '#include <stdio.h>\nint main(void) {\n    int dec = 10, oct = 010, hex = 0x10;\n    printf("%d %d %d\\n", dec, oct, hex);          // Output: 10 8 16\n    printf("%zu %zu\\n", sizeof(\'A\'), sizeof("A")); // Output: 4 2 (on 32/64-bit)\n    printf("ASCII of A = %d, a = %d\\n", \'A\', \'a\'); // Output: 65, 97\n    return 0;\n}' },
        { t: 'example', n: '2.1', level: 1, title: 'Counting tokens in a C statement', problem: 'Count the exact number of C tokens in the statement: `printf("Sum = %d\\n", a + 10);`', recognise: 'Split into keywords/identifiers, punctuators, literals, and operators. Remember a string literal is ONE token.', method: 'List each lexical unit from left to right.', steps: [
          '1. `printf` (identifier)',
          '2. `(` (punctuator)',
          '3. `"Sum = %d\\n"` (single string literal token — spaces and `%d\\n` inside quotes do NOT split it!)',
          '4. `,` (punctuator)',
          '5. `a` (identifier)',
          '6. `+` (operator)',
          '7. `10` (integer constant)',
          '8. `)` (punctuator)',
          '9. `;` (punctuator)'
        ], answer: '9 tokens in total.', verify: 'Notice `"Sum = %d\\n"` counts as 1 token, not 4.' },
        { t: 'example', n: '2.2', level: 2, title: 'Evaluating octal, hex, and escape-sequence literals', problem: 'What is the output of `printf("%d %d %zu", 012 + 0x12, \'C\' - \'A\', sizeof("Hi\\n"));`?', recognise: 'Leading `0` = octal; `0x` = hex; `\'C\' - \'A\'` uses ASCII difference; `\\n` is 1 byte plus hidden `\\0`.', method: 'Convert each literal to decimal and count exact string bytes.', steps: [
          '`012` in octal = 1 × 8 + 2 = 10. `0x12` in hex = 1 × 16 + 2 = 18. Sum = 10 + 18 = 28.',
          '`\'C\' - \'A\'` = 67 − 65 = 2.',
          '`"Hi\\n"` contains four characters in memory: `\'H\'`, `\'i\'`, `\'\\n\'` (single escape char), and the automatic null terminator `\'\\0\'` → 4 bytes.'
        ], answer: `28 2 4`, verify: 'Never add `012` as decimal 12, and never count `\\n` as two bytes.' },
        { t: 'hinglish', text: '**Hinglish recap:** ANSI C89 mein exact **32 keywords** hote hain (sab lowercase; `main`, `printf`, `include` keywords **nahi** hain). Identifier digit se start nahi ho sakta aur space/hyphen allow nahi hai. Number ke aage `0` lagne par woh **octal** ban jaata hai (`010` = 8), aur string `"A"` mein hidden `\\0` ki wajah se **2 bytes** lagte hain.' }
      ]
    },
    {
      id: 't3',
      title: '3. Data types, modifiers, signed/unsigned ranges, sizeof, overflow and type conversion',
      level: 1,
      blocks: [
        { t: 'p', text: 'Every variable in C must be declared with a **data type** before it is used. The data type tells the compiler two critical things: (1) **how many bytes of memory** to allocate for the variable, and (2) **how to interpret the bit pattern** stored in those bytes (as a two’s complement signed integer, an unsigned integer, an ASCII character, or an IEEE-754 floating-point number). C classifies data types into **Primary (basic)** (`char`, `int`, `float`, `double`, `void`), **Derived** (arrays, pointers, functions), and **User-defined** (`struct`, `union`, `enum`, `typedef`).' },
        { t: 'h', text: 'Type modifiers and exact range formulas' },
        { t: 'p', text: 'Four **type modifiers** alter the storage width or sign interpretation of basic integer types: **size modifiers** (`short`, `long`, and C99 `long long`) and **sign modifiers** (`signed`, `unsigned`). The C standard guarantees minimum ranges and the ordering `sizeof(char) == 1 ≤ sizeof(short) ≤ sizeof(int) ≤ sizeof(long) ≤ sizeof(long long)` rather than one universal byte size across all CPUs. On modern **32-bit and 64-bit GCC/Clang (ILP32 / LP64)**, `int` is **4 bytes (32 bits)**; however, older Indian textbooks (Turbo C on 16-bit DOS) used a **2-byte (16-bit) `int`**. Exam questions usually state the width or test the universal formula directly:' },
        { t: 'list', items: [
          '**Signed n-bit integer (two’s complement):** range is **−2^{n−1} to +(2^{n−1} − 1)** (1 bit for sign, n − 1 bits for magnitude; asymmetric by 1 because 0 takes one positive slot).',
          '**Unsigned n-bit integer:** range is **0 to (2^{n} − 1)** (all n bits represent non-negative magnitude; double the positive ceiling).'
        ] },
        { t: 'svg', svg: typesSvg, title: 'C basic data-type sizes and 8-bit signed vs unsigned ranges', caption: 'In two’s complement, signed integers split evenly around zero (−128 to +127 for 8 bits), while unsigned integers use all bits for 0 to 255.' },
        { t: 'table', title: 'C primary data types, typical sizes, ranges and format specifiers', head: ['Data type', 'Size (32/64-bit GCC)', 'Range formula & exact values', 'Specifier'], rows: [
          ['`signed char`', '1 byte (8 bits)', '−2^{7} to 2^{7}−1 → **−128 to 127**', '`%c` / `%hhd`'],
          ['`unsigned char`', '1 byte (8 bits)', '0 to 2^{8}−1 → **0 to 255**', '`%c` / `%hhu`'],
          ['`short` (`short int`)', '2 bytes (16 bits)', '−2^{15} to 2^{15}−1 → **−32,768 to 32,767**', '`%hd`'],
          ['`unsigned short`', '2 bytes (16 bits)', '0 to 2^{16}−1 → **0 to 65,535**', '`%hu`'],
          ['`int` (signed)', '4 bytes (32 bits)*', '−2^{31} to 2^{31}−1 → **−2,147,483,648 to 2,147,483,647**', '`%d` / `%i`'],
          ['`unsigned int`', '4 bytes (32 bits)*', '0 to 2^{32}−1 → **0 to 4,294,967,295**', '`%u`'],
          ['`long` (LP64 Linux / Win64)', '8 B (Linux) / 4 B (Win)', '−2^{63} to 2^{63}−1 (on 64-bit Linux)', '`%ld`'],
          ['`long long` (C99)', '8 bytes (64 bits)', '−2^{63} to 2^{63}−1 (~±9.22 × 10^{18})', '`%lld`'],
          ['`float` (IEEE-754 single)', '4 bytes (32 bits)', '~1.2 × 10^{−38} to 3.4 × 10^{38} (**6–7** decimal digits)', '`%f`'],
          ['`double` (IEEE-754 double)', '8 bytes (64 bits)', '~2.2 × 10^{−308} to 1.8 × 10^{308} (**15–16** decimal digits)', '`%lf` (`%f` in `printf`)'],
          ['`void`', 'Incomplete (no value)', 'No value (used for empty return/parameter lists or `void *` generic pointers)', 'None']
        ] },
        { t: 'callout', kind: 'exam', title: '16-bit vs 32-bit `int` in Bihar exams', text: 'If a STET/TRE question asks *"What is the range of `int` in C?"* and the options list `−32768 to 32767`, it is assuming the classic **16-bit (2-byte)** model. If the options list `−2,147,483,648 to 2,147,483,647`, it is using the modern **32-bit (4-byte)** model. Knowing both `-2^{15}..2^{15}-1` and `-2^{31}..2^{31}-1` makes you immune to either version!' },
        { t: 'h', text: 'The `sizeof` operator (compile-time, NOT a function!)' },
        { t: 'p', text: '`sizeof` is a **unary compile-time operator** (and a keyword), **not** a library function. It returns the size in bytes of a type (`sizeof(int)`) or an expression (`sizeof x` — parentheses are optional for expressions, mandatory for type names). Its return type is **`size_t`** (an unsigned integer type, printed with `%zu`). Because `sizeof` is evaluated at **compile time** (except for C99 variable-length arrays), **any side effect inside `sizeof(...)` is NEVER executed!** For example, in `int x = 5; printf("%zu %d", sizeof(x++), x);`, `x++` is not evaluated, so `x` remains `5`!' },
        { t: 'h', text: 'Integer overflow and wrap-around' },
        { t: 'p', text: 'What happens when a calculation exceeds the maximum or minimum value a type can hold? The C standard makes a sharp distinction between **unsigned** and **signed** integers:' },
        { t: 'list', items: [
          '**Unsigned integer overflow (well-defined modulo 2^{n}):** Unsigned arithmetic wraps around cleanly modulo 2^{n}. For an 8-bit `unsigned char` (0..255): `255 + 1 = 0`, `255 + 5 = 4`, and `0 - 1 = 255` (256 − 1). In general, `val mod 2^{n}`.',
          '**Signed integer overflow (undefined behaviour in ISO C, 2’s complement wrap in classic MCQs):** Strictly speaking, signed overflow is **undefined behaviour (UB)** in ISO C (optimising compilers may assume it never happens). However, on standard two’s complement hardware without aggressive UB optimisation — and in classic Indian exam MCQs — adding 1 to the maximum signed value flips the sign bit and wraps to the minimum: for `signed char`, `127 + 1` wraps to **`-128`**, and `127 + 3` wraps to **`-126`**.'
        ] },
        { t: 'h', text: 'Implicit type conversion (promotion) vs explicit casting' },
        { t: 'p', text: 'When an expression mixes operands of different types, C automatically converts them without losing information using **implicit type conversion** (coercion). Two rules govern this:' },
        { t: 'list', items: [
          '**Integer promotion:** Any type narrower than `int` (`char`, `signed char`, `unsigned char`, `short`, `_Bool`) is automatically promoted to **`int`** before arithmetic is performed.',
          '**Usual arithmetic conversions (type hierarchy):** When two operands still differ, the narrower type is promoted to the wider type along the ladder: `int` → `unsigned int` → `long` → `unsigned long` → `long long` → `float` → `double` → `long double`.',
          '**Assignment conversion (possible narrowing):** Assigning a wider type to a narrower variable silently truncates: `int a = 3.99;` stores **`3`** (fractional part is truncated, never rounded!).',
          '**Explicit type casting:** Written `(target_type) expression`, e.g., `(double)5 / 2` converts `5` to `5.0`, forcing floating-point division to produce `2.5` instead of integer division `2`. Note that `(double)(5 / 2)` is a classic trap: `5 / 2` happens *first* as integer division (`2`), and only then is cast to `2.0`!'
        ] },
        { t: 'code', lang: 'c', title: 'sizeof side-effect trap, unsigned wrap-around, and explicit casting', code: '#include <stdio.h>\nint main(void) {\n    int x = 10;\n    printf("sizeof = %zu, x = %d\\n", sizeof(x++), x); // 4, 10 (x++ NOT executed!)\n\n    unsigned char u = 255;\n    u = u + 2;                                        // (255 + 2) % 256 = 1\n    printf("u = %u\\n", u);                            // Output: 1\n\n    int a = 5, b = 2;\n    printf("%.2f %.2f\\n", (double)(a / b), (double)a / b); // Output: 2.00 2.50\n    return 0;\n}' },
        { t: 'example', n: '3.1', level: 1, title: 'Unsigned char wrap-around and negative assignment', problem: 'Given `unsigned char a = 250; a = a + 10; unsigned char b = -3;`, what decimal values are stored in `a` and `b`?', recognise: '`unsigned char` is 8 bits → arithmetic wraps modulo 2^{8} = 256.', method: 'Reduce each value modulo 256 into the range 0..255.', steps: [
          'For `a`: 250 + 10 = 260. Modulo 256: 260 − 256 = 4.',
          'For `b`: −3 modulo 256 = 256 − 3 = 253.'
        ], answer: '`a = 4`, `b = 253`.', verify: '253 + 3 = 256 ≡ 0 (mod 256), confirming −3 ≡ 253 (mod 256).' },
        { t: 'example', n: '3.2', level: 2, title: 'Mixing signed `int` and `unsigned int` in a comparison (classic trap!)', problem: 'What does `int a = -1; unsigned int b = 1; printf("%d", a > b);` print?', recognise: 'Comparing `int` with `unsigned int` triggers usual arithmetic conversion: `int` is converted to `unsigned int`!', method: 'Convert `a = -1` to 32-bit `unsigned int`, then compare with `b = 1`.', steps: [
          'In two’s complement (32-bit), `-1` has all 32 bits set to `1` (`0xFFFFFFFF`).',
          'Interpreted as `unsigned int`, `0xFFFFFFFF` equals 2^{32} − 1 = 4,294,967,295.',
          'Now compare `4294967295 > 1`, which is **true** → evaluates to `1`.'
        ], answer: '`1` (true — `-1` becomes huge when promoted to `unsigned int`!).', verify: 'This is why compilers warn against signed/unsigned comparison (`-Wsign-compare`).' },
        { t: 'hinglish', text: '**Hinglish recap:** Signed n-bit range hamesha `-2^{n-1}` se `2^{n-1}-1` hota hai, aur unsigned `0` se `2^{n}-1`. `sizeof` ek compile-time **operator** hai, function nahi — iske andar `x++` kabhi run nahi hota! Unsigned overflow clock ki tarah `mod 2^{n}` par ghoom jaata hai (`255 + 1 = 0`), aur `(double)(5/2)` `2.0` deta hai jabki `(double)5/2` `2.5` deta hai.' }
      ]
    },
    {
      id: 't4',
      title: '4. Operators in C: arithmetic, relational, logical (short-circuit), bitwise, assignment, ternary and comma',
      level: 2,
      blocks: [
        { t: 'p', text: 'An **operator** specifies an operation to perform on one (**unary**), two (**binary**), or three (**ternary**) operands. Mastering all seven operator families — especially integer division, short-circuit logical evaluation, bitwise manipulation, and the comma operator — is essential for solving C expression MCQs accurately.' },
        { t: 'h', text: '1. Arithmetic operators (`+`, `-`, `*`, `/`, `%`)' },
        { t: 'p', text: 'Addition, subtraction, and multiplication behave as expected, but **division (`/`)** and **modulus (`%`)** have strict C rules that examiners love to test:' },
        { t: 'list', items: [
          '**Integer division truncates toward zero (C99+):** When both operands of `/` are integers, the fractional part is discarded: `7 / 2 == 3`, `-7 / 2 == -3`, `7 / -2 == -3`, and `5 / 9 == 0`. To get a floating-point quotient, at least one operand must be `float` or `double` (`5.0 / 9`).',
          '**Modulus (`%`) works ONLY on integers:** Writing `5.5 % 2` or `5 % 2.0` is a **compile-time error** (use `fmod()` from `<math.h>` for floats). In C99/C11, the sign of `a % b` always matches the **sign of the dividend `a`** (left operand) so that `(a / b) * b + (a % b) == a`: hence `-7 % 2 == -1`, `7 % -2 == 1`, and `-7 % -2 == -1`.'
        ] },
        { t: 'h', text: '2. Relational (`<`, `<=`, `>`, `>=`, `==`, `!=`) & Logical (`&&`, `||`, `!`) operators' },
        { t: 'p', text: 'In C, **zero (`0`)** means **false**, and **any non-zero value** (positive or negative, e.g., `1`, `-5`, `0.5`) means **true**. Every relational and logical operator always produces an `int` result of either **`1` (true)** or **`0` (false)**.' },
        { t: 'p', text: 'Crucially, `&&` (logical AND) and `||` (logical OR) perform **short-circuit evaluation** strictly from left to right:' },
        { t: 'list', items: [
          '**For `A && B`:** Evaluate `A` first. If `A` is **0 (false)**, the whole expression is guaranteed false, so **`B` is NOT evaluated at all** (any side effect like `++y` inside `B` does not happen!).',
          '**For `A || B`:** Evaluate `A` first. If `A` is **non-zero (true)**, the whole expression is guaranteed true, so **`B` is NOT evaluated at all**.',
          '**Logical NOT (`!`):** Converts any non-zero value to `0`, and `0` to `1` (`!5 == 0`, `!0 == 1`, `!!7 == 1`).'
        ] },
        { t: 'callout', kind: 'trap', title: 'Chained relational comparisons like `10 < x < 20`', text: 'In mathematics, `10 < 5 < 20` is false. In C, `<` is left-associative, so `(10 < 5) < 20` becomes `0 < 20`, which evaluates to **`1` (true)**! Always write `10 < x && x < 20`.' },
        { t: 'h', text: '3. Bitwise operators (`&`, `|`, `^`, `~`, `<<`, `>>`)' },
        { t: 'p', text: 'Bitwise operators operate directly on individual bits of **integer** operands (never `float` or `double`). They are indispensable in systems programming, hardware registers, and competitive exam MCQs.' },
        { t: 'table', title: 'Bitwise operators in C (with 8-bit examples: a = 12 = 00001100, b = 10 = 00001010)', head: ['Operator', 'Name', 'Bit rule / formula', 'Example result'], rows: [
          ['`&`', 'Bitwise AND', '1 only if both bits are 1 (used to **clear/mask** bits; `x & 1` tests odd/even)', '`12 & 10` = `00001000` = **8**'],
          ['`|`', 'Bitwise OR', '1 if at least one bit is 1 (used to **set** bits)', '`12 | 10` = `00001110` = **14**'],
          ['`^`', 'Bitwise XOR', '1 if bits differ (`x ^ x == 0`, `x ^ 0 == x`; used to **toggle** bits or swap without temp)', '`12 ^ 10` = `00000110` = **6**'],
          ['`~`', 'Bitwise NOT (1’s complement)', 'Flips every bit. In 2’s complement, **`~x == -(x + 1)`**!', '`~5` = **−6**; `~(-1)` = **0**'],
          ['`<<`', 'Left shift', 'Shifts bits left by k, fills right with 0s; for non-overflowing positive ints, **`x << k == x × 2^{k}`**', '`5 << 2` = 5 × 4 = **20**'],
          ['`>>`', 'Right shift', 'Shifts bits right by k; for non-negative ints, **`x >> k == floor(x / 2^{k})`**', '`20 >> 2` = 20 / 4 = **5**']
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Instant `~x` and shift formulas', text: 'Never convert `~x` to 32-bit binary in the exam hall! Use the exact two’s complement identity: **`~x = -(x + 1)`**. So `~0 = -1`, `~10 = -11`, and `~(-7) = 6`. For non-negative integers, `x << k` multiplies by `2^{k}` and `x >> k` integer-divides by `2^{k}`.' },
        { t: 'h', text: '4. Assignment, Ternary (`?:`) and Comma (`,`) operators' },
        { t: 'p', text: '**Simple assignment (`=`)** stores the right-hand value into the left-hand *lvalue* and evaluates to the assigned value, allowing chaining (`a = b = c = 0`, evaluated right-to-left). **Compound assignments** (`+=`, `-=`, `*=`, `/=`, `%=`, `&=`, `|=`, `^=`, `<<=`, `>>=`) evaluate `x op= expr` as `x = x op (expr)` — notice the implicit parentheses around `expr`! Thus `a *= b + 1` means `a = a * (b + 1)`, **not** `a = a * b + 1`.' },
        { t: 'p', text: 'The **ternary (conditional) operator** `cond ? expr1 : expr2` is C’s only three-operand operator: if `cond` is non-zero, it evaluates and returns `expr1`; otherwise it evaluates and returns `expr2` (the unchosen branch is not evaluated). It associates **right-to-left**. The **comma operator** `expr1, expr2` evaluates `expr1` first, discards its value, then evaluates and returns `expr2`. It has the **lowest precedence of all C operators**, so `x = 1, 2, 3;` parses as `(x = 1), 2, 3` (leaving `x = 1`), whereas `x = (1, 2, 3);` assigns **`3`** to `x`!' },
        { t: 'code', lang: 'c', title: 'Short-circuit, bitwise, ternary and comma operator subtleties', code: '#include <stdio.h>\nint main(void) {\n    int a = 0, b = 5;\n    int r1 = a && ++b;            // Short-circuit: a is 0, so ++b is SKIPPED!\n    int r2 = 1 || ++b;            // Short-circuit: 1 is true, so ++b is SKIPPED!\n    printf("r1=%d r2=%d b=%d\\n", r1, r2, b); // Output: r1=0 r2=1 b=5\n\n    int p = 3, q;\n    q = (p += 2, p * 4);          // p becomes 5, then q = 5 * 4 = 20\n    int max = (p > q) ? p : q;    // Ternary: max = 20\n    printf("p=%d q=%d max=%d\\n", p, q, max);\n    return 0;\n}' },
        { t: 'example', n: '4.1', level: 2, title: 'Short-circuit evaluation with `&&` and `||`', problem: 'Trace the output of:\n`int x = 1, y = 0, z = 5;\nint res = (x || ++y) && (y || ++z);\nprintf("%d %d %d %d", x, y, z, res);`', recognise: '`||` skips its right operand if left is true; `&&` skips its right operand if left is false.', method: 'Evaluate left-to-right, tracking side effects on `y` and `z`.', steps: [
          'Left side of `&&`: `(x || ++y)`. Here `x` is `1` (true), so `||` short-circuits immediately → `++y` is **skipped** (`y` stays `0`), and `(x || ++y)` yields `1`.',
          'Since the left side of `&&` is `1` (true), we MUST evaluate the right side `(y || ++z)`.',
          'Inside `(y || ++z)`: `y` is `0` (false), so `||` does NOT short-circuit → `++z` executes (`z` becomes `6`, non-zero), so `(y || ++z)` yields `1`.',
          'Finally, `1 && 1` = `1`, stored in `res`.'
        ], answer: '`1 0 6 1`', verify: '`++y` was skipped by short-circuit, while `++z` ran because `y` was `0`.' },
        { t: 'example', n: '4.2', level: 2, title: 'Bitwise operations, complement and shifts', problem: 'Evaluate `a = (6 & 3) | (6 ^ 3)`, `b = ~9`, and `c = (3 << 3) >> 1`.', recognise: 'Use 4-bit binary for `6` (`0110`) and `3` (`0011`), `~x = -(x+1)`, and shift powers of 2.', method: 'Compute each expression step by step.', steps: [
          '`6 & 3` = `0110 & 0011` = `0010` = 2.',
          '`6 ^ 3` = `0110 ^ 0011` = `0101` = 5.',
          '`a = 2 | 5` = `0010 | 0101` = `0111` = 7. (Bonus identity: `(x & y) | (x ^ y)` always equals `x | y` = `6 | 3` = 7!)',
          '`b = ~9` = `-(9 + 1)` = −10.',
          '`c = (3 << 3) >> 1` = `(3 × 8) >> 1` = `24 / 2` = 12.'
        ], answer: '`a = 7`, `b = -10`, `c = 12`.', verify: '`3 << (3 - 1)` = `3 << 2` = 3 × 4 = 12.' },
        { t: 'hinglish', text: '**Hinglish recap:** `&&` mein left false ho toh right chalta hi nahi, aur `||` mein left true ho toh right skip ho jaata hai (short-circuit!). Bitwise mein `~x = -(x+1)` aur `x << k = x × 2^{k}` yaad rakho. Comma operator ki precedence sabse kam hoti hai: `x = 1, 2;` mein `x = 1` banta hai, jabki `x = (1, 2);` mein `x = 2`!' }
      ]
    },
    {
      id: 't5',
      title: '5. Operator precedence, associativity, ++/-- and sequence-point undefined behaviour',
      level: 2,
      blocks: [
        { t: 'p', text: 'When an expression contains multiple operators without explicit parentheses — such as `a + b * c == d && e` — C uses two deterministic grammar rules to build the parse tree: **precedence** (which operator binds more tightly when two *different* operators compete) and **associativity** (whether operators of the *same* precedence group left-to-right `L → R` or right-to-left `R → L`).' },
        { t: 'svg', svg: precSvg, title: 'C operator precedence and associativity ladder', caption: 'Only three groups associate Right-to-Left (R → L): Unary, Ternary (?:), and Assignment (=, +=, ...). Every other group associates Left-to-Right (L → R).' },
        { t: 'callout', kind: 'shortcut', title: 'The 3-group R → L memory trick', text: 'Instead of memorising associativity for 15 rows, remember just **three** Right-to-Left (`R → L`) groups: **U-T-A** (**U**nary, **T**ernary `?:`, **A**ssignment `=`, `+=`, ...). Every single other operator in C (postfix, arithmetic, shifts, relational, equality, bitwise, logical, comma) is **Left-to-Right (`L → R`)**!' },
        { t: 'h', text: 'Pre-increment (`++x`) vs Post-increment (`x++`)' },
        { t: 'p', text: 'C’s increment (`++`) and decrement (`--`) operators add or subtract 1 from an **lvalue** (a modifiable variable — never a constant or temporary expression like `5++` or `(a + b)++`, which are compile-time errors!). Their prefix and postfix forms differ in *what value the expression yields*:' },
        { t: 'list', items: [
          '**Prefix (`++x` / `--x`):** Increment (or decrement) `x` **first**, then use the **new** value in the surrounding expression. Example: if `x = 5`, `y = ++x;` sets `x = 6` and `y = 6`.',
          '**Postfix (`x++` / `x--`):** Use the **old (current)** value of `x` in the surrounding expression, then increment (or decrement) `x` by 1. Example: if `x = 5`, `y = x++;` sets `y = 5` and `x = 6`.',
          '**Standalone statement:** When used alone (`x++;` or `++x;`), both leave `x` incremented by 1 with identical final state.'
        ] },
        { t: 'h', text: 'Critical precedence traps examiners love' },
        { t: 'table', title: 'High-frequency precedence surprises in C', head: ['Expression', 'How C actually parses it', 'Why students miss it'], rows: [
          ['`a & 1 == 0`', '`a & (1 == 0)`', 'Equality (`==`, `!=`) has **higher** precedence than bitwise `&`, `^`, `|`! Always write `(a & 1) == 0`.'],
          ['`1 << 2 + 3`', '`1 << (2 + 3)` = 32', 'Additive (`+`, `-`) has **higher** precedence than shift (`<<`, `>>`)!'],
          ['`*p++`', '`*(p++)`', 'Postfix `++` has **higher** precedence than unary `*`! It dereferences old `p`, then advances `p`.'],
          ['`a = b = c = 5`', '`a = (b = (c = 5))`', 'Assignment is **R → L**, so `c`, `b`, `a` all become `5`.'],
          ['`x = 10, 20`', '`(x = 10), 20`', 'Assignment (`=`) has **higher** precedence than comma (`,`), so `x` gets `10`.']
        ] },
        { t: 'h', text: 'Sequence points and Undefined Behaviour (UB)' },
        { t: 'p', text: 'A **sequence point** is a point in program execution where all side effects of previous evaluations are guaranteed to be complete and no side effects of subsequent evaluations have started. Major sequence points in C occur at: the end of a full expression (`;`), after the left operand of `&&`, `||`, `,`, and `cond ? ... : ...`, and right before a function call is entered (after all arguments are evaluated — though the order *among* arguments is unspecified!).' },
        { t: 'p', text: 'The C standard states a golden rule: **between two consecutive sequence points, a scalar object may have its stored value modified at most once**, and if modified, its prior value may only be read to compute the new value. Violating this causes **Undefined Behaviour (UB)** — different compilers (GCC, Clang, MSVC, Turbo C) can legally produce completely different numbers!' },
        { t: 'callout', kind: 'mistake', title: 'Never expect one universal answer from `i = i++ + ++i`!', text: 'Expressions like `i = i++ + ++i;`, `x = ++i + ++i;`, `a[i] = i++;`, or `printf("%d %d", i, i++);` modify `i` multiple times (or read and modify `i`) without an intervening sequence point. By ISO C, all of these are **Undefined Behaviour**. In an exam MCQ, if **"Undefined behaviour / Compiler dependent"** is among the options, **always choose it!**' },
        { t: 'code', lang: 'c', title: 'Well-defined vs undefined increment expressions', code: '#include <stdio.h>\nint main(void) {\n    int a = 5, b = 10, c;\n    c = ++a + b--;            // WELL-DEFINED: a and b are distinct variables!\n                              // a becomes 6, uses 6 + 10 = 16, then b becomes 9.\n    printf("a=%d b=%d c=%d\\n", a, b, c); // Output: a=6 b=9 c=16\n\n    // UNDEFINED BEHAVIOUR (do NOT write in real code):\n    // int k = 5; int u = k++ + ++k;  <-- modifies k twice between sequence points!\n    return 0;\n}' },
        { t: 'example', n: '5.1', level: 2, title: 'Step-by-step mixed operator precedence evaluation', problem: 'Evaluate `int r = 10 + 20 * 3 / 4 - 5 % 3 + (1 << 2 + 1);` step by step.', recognise: 'Apply precedence: `()` → `+` inside shift → `<<` → `*`, `/`, `%` (L→R) → `+`, `-` (L→R).', method: 'Reduce one precedence level at a time without skipping.', steps: [
          'Parenthesised shift: `(1 << 2 + 1)`. Since `+` has higher precedence than `<<`, compute `2 + 1 = 3`, then `1 << 3 = 8`.',
          'Now we have: `10 + 20 * 3 / 4 - 5 % 3 + 8`.',
          'Multiplicative (`*`, `/`, `%`) left-to-right: `20 * 3 = 60`; `60 / 4 = 15`; `5 % 3 = 2`.',
          'Now we have: `10 + 15 - 2 + 8`.',
          'Additive (`+`, `-`) left-to-right: `10 + 15 = 25`; `25 - 2 = 23`; `23 + 8 = 31`.'
        ], answer: '`r = 31`.', verify: 'Check `1 << 3 = 8`, `60 / 4 = 15`, `5 % 3 = 2`, `10 + 15 - 2 + 8 = 31`.' },
        { t: 'example', n: '5.2', level: 2, title: 'Bitwise vs equality precedence trap and ternary associativity', problem: 'What is the output of:\n`int x = 4, y = 2;\nint p = x & 4 == 4;\nint q = x > y ? 10 : y > 0 ? 20 : 30;\nprintf("%d %d", p, q);`', recognise: '`==` binds tighter than `&`; `?:` associates right-to-left.', method: 'Insert explicit parentheses according to C grammar rules, then evaluate.', steps: [
          'For `p`: `==` has higher precedence than `&`, so `x & 4 == 4` parses as `x & (4 == 4)`.',
          '`4 == 4` is `1`. Then `x & 1` = `4 & 1` = `0100 & 0001` = `0`! So `p = 0`.',
          'For `q`: `?:` is R → L, so it parses as `x > y ? 10 : (y > 0 ? 20 : 30)`.',
          'Since `x > y` (`4 > 2`) is true, the outer ternary immediately returns `10` (the nested ternary is skipped).'
        ], answer: '`0 10`', verify: 'If the programmer wanted `(x & 4) == 4`, that would be `4 == 4` = `1` — missing parentheses changed the answer to `0`!' },
        { t: 'hinglish', text: '**Hinglish recap:** Associativity ka simple shortcut: sirf **U-T-A** (Unary, Ternary, Assignment) **Right-to-Left** hain, baaki sab **Left-to-Right**. `==` ki precedence `&` se zyada aur `+` ki `<<` se zyada hoti hai. Ek hi variable par ek hi statement mein do baar `++`/`--` lagana (`i++ + ++i`) **Undefined Behaviour** hota hai!' }
      ]
    },
    {
      id: 't6',
      title: '6. Formatted and unformatted I/O: printf, scanf, format specifiers, return values, getchar and putchar',
      level: 2,
      blocks: [
        { t: 'p', text: 'C has **no built-in input/output keywords** (unlike BASIC’s `PRINT` or Pascal’s `READLN`). All console I/O is performed through standard library functions declared in **`<stdio.h>`** (Standard Input/Output header). Standard I/O is divided into **formatted I/O** (`printf`, `scanf`), which converts between internal binary representations and human-readable text using format specifiers, and **unformatted I/O** (`getchar`, `putchar`, `puts`, `fgets`), which reads or writes raw characters or lines directly without format parsing.' },
        { t: 'h', text: 'Format specifiers in `printf` and `scanf`' },
        { t: 'p', text: 'A format specifier begins with `%` and tells `printf` how to format an argument for output — or tells `scanf` how to parse input characters and store them at a given memory address. Using the wrong specifier for a data type (such as `%d` for a `double` or `%f` for an `int`) leads to garbage output or undefined behaviour.' },
        { t: 'table', title: 'Essential C format specifiers for STET / TRE', head: ['Specifier', 'Data type', 'Output / Input behaviour & notes'], rows: [
          ['`%d` / `%i`', '`int` (signed)', 'In `printf`, both print signed decimal. In `scanf`, `%d` reads decimal only, while `%i` auto-detects decimal, octal (`010`), or hex (`0x10`)!'],
          ['`%u`', '`unsigned int`', 'Unsigned decimal integer (passing `-1` prints `4294967295` on 32-bit!).'],
          ['`%ld` / `%lld`', '`long` / `long long`', 'Signed long / long long decimal integer (`%lu`, `%llu` for unsigned).'],
          ['`%f` / `%.2f`', '`float` / `double`', 'Fixed-point decimal (defaults to **6 decimal places** in `printf`). `%.2f` rounds to 2 decimal places. In `scanf`, use `%f` for `float` and **`%lf`** for `double`!'],
          ['`%e` / `%g`', '`float` / `double`', '`%e` prints scientific notation (`1.250000e+02`); `%g` picks the shorter of `%f` or `%e` and trims trailing zeros.'],
          ['`%c`', '`char`', 'Single character. In `scanf("%c", &ch)`, **does NOT skip leading whitespace** (reads leftover `\\n` from Enter key!). Use `" %c"` with a leading space to skip whitespace.'],
          ['`%s`', '`char[]` (string)', 'Null-terminated string. In `scanf("%s", str)`, reads up to the first whitespace and **does NOT use `&`** because an array name decays to its base address.'],
          ['`%x` / `%X`', '`unsigned int`', 'Unsigned hexadecimal (`a–f` lowercase for `%x`, `A–F` uppercase for `%X`).'],
          ['`%o`', '`unsigned int`', 'Unsigned octal (base 8, digits `0–7`).'],
          ['`%p`', '`void *` (pointer)', 'Memory address, typically printed in hexadecimal (`0x7ffd...`).'],
          ['`%%`', 'None (literal)', 'Prints a literal percent sign `%` (e.g., `printf("95%%")` prints `95%`).']
        ] },
        { t: 'h', text: 'Width, precision and flags in `printf`' },
        { t: 'p', text: 'The general conversion specification syntax is `%[flags][width][.precision]specifier`. **Width** sets the *minimum* field width (right-aligned with spaces by default; never truncates a number that is wider than the field!). The **`-` flag** left-aligns within the field; **`0`** pads with leading zeros; **`+`** forces a `+` sign on positive numbers. For strings, `.precision` sets the *maximum* number of characters printed: `printf("%.3s", "Bihar")` prints **`Bih`**, while `printf("%5d", 42)` prints **`   42`** (3 spaces + `42`) and `printf("%05d", 42)` prints **`00042`**.' },
        { t: 'h', text: 'Return values of `printf` and `scanf` (high-yield exam topic!)' },
        { t: 'p', text: 'Both `printf` and `scanf` return an **`int`**, and Bihar STET/TRE papers frequently nest `printf` inside `printf` to test whether you know what they return:' },
        { t: 'list', items: [
          '**`printf(...)` returns:** The **total number of characters successfully printed** (including spaces, digits, punctuation, and escape characters like `\\n`), or a negative value on output error. Example: `printf("Patna")` prints `Patna` and returns **`5`**; `printf("%d", 100)` prints `100` and returns **`3`**.',
          '**`scanf(...)` returns:** The **number of input items successfully matched and assigned**, or **`EOF`** (typically `-1`) if end-of-file or an input error occurs before any match. Example: if `scanf("%d %d", &a, &b)` receives `"10 20"`, it returns **`2`**; if it receives `"10 abc"`, it assigns `a = 10`, fails on `b`, and returns **`1`**.'
        ] },
        { t: 'h', text: 'Unformatted I/O: `getchar`, `putchar`, `puts` and `fgets`' },
        { t: 'p', text: 'For single-character or line-oriented I/O without format strings, `<stdio.h>` provides fast unformatted functions:' },
        { t: 'list', items: [
          '**`int getchar(void)`:** Reads the next single character from standard input (`stdin`) and returns it as an `unsigned char` cast to **`int`**, or **`EOF`** (`-1`) on end-of-file. Always store its result in an **`int`** (not `char`) so `EOF` cannot be confused with a valid character byte!',
          '**`int putchar(int c)`:** Writes a single character to standard output (`stdout`) and returns the character written (or `EOF` on error).',
          '**`int puts(const char *s)`:** Writes string `s` to `stdout` and **automatically appends a newline `\\n`** (unlike `printf("%s", s)`, which does not append a newline!).',
          '**`fgets(buf, size, stdin)` vs `gets()`:** `fgets` safely reads a full line including spaces up to `size - 1` characters (keeping `\\n` if space permits). The legacy `gets()` performed no bounds checking, caused buffer-overflow vulnerabilities, and was **officially removed in C11** — never use `gets()` in new code.'
        ] },
        { t: 'code', lang: 'c', title: 'Nested printf return values, width/precision and scanf return check', code: '#include <stdio.h>\nint main(void) {\n    int n = printf("CS-%d", 2027);        // Prints: CS-2027 (7 chars) -> n = 7\n    printf(" | count=%d\\n", n);           // Prints:  | count=7\n\n    printf("[%6.2f] [%05d] [%.3s]\\n", 3.14159, 42, "Bihar");\n    // Output: [  3.14] [00042] [Bih]\n\n    int x = 0, y = 0;\n    // Suppose user enters: 15 25\n    int matched = scanf("%d %d", &x, &y); // matched == 2\n    return 0;\n}' },
        { t: 'example', n: '6.1', level: 2, title: 'Nested `printf` return value output prediction', problem: 'What is the exact output of:\n`int x = 1234;\nprintf("%d", printf("%d", printf("%d", x)));`', recognise: 'Innermost `printf` evaluates first! Each `printf` prints its argument AND returns the number of characters it printed.', method: 'Evaluate from the innermost call outward.', steps: [
          'Innermost `printf("%d", x)` prints `1234` (4 characters) and returns `4`.',
          'Middle `printf("%d", 4)` prints `4` (1 character) right after `1234` and returns `1`.',
          'Outermost `printf("%d", 1)` prints `1` right after `4` (and returns `1`, which is discarded).'
        ], answer: '`123441`', verify: '`1234` (len 4) → prints `4` (len 1) → prints `1` → concatenated output is `123441`.' },
        { t: 'example', n: '6.2', level: 2, title: 'Hex, octal, precision and `scanf` return value', problem: '(a) What does `printf("%x %o %.1f", 26, 26, 3.46);` print? (b) If `scanf("%d %d %d", &a, &b, &c)` receives input `10 20 hello`, what integer does `scanf` return?', recognise: '26_{10} = `1a`_{16} = `32`_{8}; `%.1f` rounds 3.46 to 3.5; `scanf` stops at first mismatch.', method: 'Convert 26 to base 16 and base 8, round float, and count matched `scanf` items.', steps: [
          '26 ÷ 16 = 1 remainder 10 (`a`) → `%x` prints `1a` (lowercase!).',
          '26 ÷ 8 = 3 remainder 2 → `%o` prints `32`.',
          '`%.1f` rounds `3.46` to 1 decimal place → `3.5`.',
          'In `scanf`: `10` matches `a` (1), `20` matches `b` (2), `hello` fails `%d` for `c` → `scanf` stops and returns `2`.'
        ], answer: '(a) `1a 32 3.5`  (b) `2`', verify: 'Check `1*16 + 10 = 26` and `3*8 + 2 = 26`; `scanf` matched 2 of 3 items.' },
        { t: 'callout', kind: 'mistake', title: 'Forgetting `&` in `scanf` — or adding `&` for a string array', text: '`scanf("%d", x);` (missing `&`) passes the *value* of `x` as a memory address, causing a **segmentation fault (crash)**! Conversely, for a character array `char name[20];`, write `scanf("%19s", name);` without `&`, because `name` already evaluates to the address of `name[0]`.' },
        { t: 'hinglish', text: '**Hinglish recap:** `printf` jitne characters print karta hai unki **ginti (count)** return karta hai — jaise `printf("%d", printf("Hi"))` ka output **`Hi2`** hota hai! `scanf` jitne variables successfully read hue unki ginti return karta hai. `scanf` mein `double` ke liye `%lf` aur `%c` se pehle space (`" %c"`) lagana mat bhoolna taaki purana Enter (`\\n`) skip ho jaaye.' }
      ]
    },
    {
      id: 't7',
      title: '7. Branching statements: if, if-else, nested if, else-if ladder, dangling-else and switch-case',
      level: 2,
      blocks: [
        { t: 'p', text: 'By default, C executes statements strictly sequentially from top to bottom. **Selection (branching) statements** let a program choose different execution paths based on runtime conditions. C provides two branching constructs: the **`if` family** (`if`, `if-else`, nested `if`, `else-if` ladder) for arbitrary boolean conditions, and **`switch-case`** for multi-way dispatch on a single integral expression.' },
        { t: 'h', text: 'The `if`, `if-else`, nested `if`, and `else-if` ladder' },
        { t: 'p', text: 'In `if (condition) statement;`, the condition can be **any scalar expression** — relational (`a > b`), logical (`a > 0 && b > 0`), arithmetic (`x - 5`), or even an assignment (`x = 0`). If `condition` evaluates to **non-zero (true)**, the `if`-body executes; if it evaluates to **`0` (false)**, control skips to the `else` branch (if present) or the next statement. Remember: without braces `{ ... }`, an `if` or `else` controls **only the single immediately following statement**!' },
        { t: 'p', text: 'An **`else-if` ladder** chains mutually exclusive tests top-to-bottom (`if (c1) ... else if (c2) ... else if (c3) ... else ...`). As soon as the **first** true condition is found, its block executes and **all remaining branches are skipped**. If every condition is false, the final `else` block acts as the default fallback.' },
        { t: 'h', text: 'The Dangling-Else Rule (favourite STET/TRE trap!)' },
        { t: 'p', text: 'Consider nested `if` statements without braces: `if (a) if (b) stmt1; else stmt2;`. Indentation means **nothing** to the C compiler! Which `if` does `else` belong to? ISO C defines the **dangling-else rule**: **every `else` always pairs with the nearest preceding unmatched `if` in the same block.** Thus `else stmt2;` belongs to `if (b)`, NOT `if (a)`! If you want `else` to pair with the outer `if (a)`, you must wrap the inner `if` in braces: `if (a) { if (b) stmt1; } else stmt2;`.' },
        { t: 'svg', svg: branchSvg, title: 'if-else branching vs switch-case with fall-through', caption: 'In switch-case, omitting break after a matched case causes execution to fall straight into the next case body!' },
        { t: 'h', text: 'The `switch-case` statement and fall-through' },
        { t: 'p', text: 'When testing one integer or character expression against many fixed constant values, `switch` is cleaner and often faster (compilers can build a jump table) than a long `else-if` ladder. However, C enforces **strict compile-time rules** on `switch`:' },
        { t: 'list', items: [
          '**Controlling expression must be integral:** Only `int`, `char`, `short`, `long`, or `enum` types are allowed in `switch (expr)`. Passing a **`float`**, **`double`**, or **string (`char *`)** is a **compile-time error**!',
          '**Case labels must be constant integer expressions:** `case 1:`, `case \'A\':`, and `case 2 + 3:` are valid. Variables (`case x:`), ranges (`case 1..5:` in standard C), and duplicate labels (`case 65:` and `case \'A\':` in the same `switch`, since `\'A\' == 65`!) are **compile-time errors**.',
          '**Fall-through behaviour (crucial!):** `case` labels are entry points, not isolated blocks. Once a `case` matches, C executes **every subsequent statement downward across later `case` and `default` labels** until it hits a **`break;`**, `return;`, or the closing `}` of the `switch`!',
          '**`default` label is optional and can appear anywhere:** Usually placed last, but legally allowed at the top or middle of the `switch`. It executes only if no `case` label matches — and if placed *above* other cases without a `break`, it will fall through into the cases below it!'
        ] },
        { t: 'table', title: 'Comparison: `else-if` ladder vs `switch-case`', head: ['Feature', '`else-if` ladder', '`switch-case`'], rows: [
          ['Allowed data types', 'Any scalar type (`int`, `float`, `double`, pointers, strings via `strcmp`)', 'Integral types ONLY (`int`, `char`, `short`, `long`, `enum`)'],
          ['Conditions supported', 'Relational (`<`, `>`), ranges (`x >= 60 && x < 75`), logical (`&&`, `||`)', 'Exact equality (`==`) against compile-time integer/char constants only'],
          ['Multiple branches running', 'Never — strictly one branch runs', 'Possible via **fall-through** if `break` is omitted'],
          ['Duplicate conditions', 'Allowed (first match wins)', 'Compile-time error if two `case` labels have the same constant value']
        ] },
        { t: 'code', lang: 'c', title: 'Dangling-else trap and switch fall-through demonstration', code: '#include <stdio.h>\nint main(void) {\n    int a = 0, b = 1;\n    if (a == 1)\n        if (b == 1)\n            printf("Inner\\n");\n    else                          // Misleading indent! Pairs with inner if(b==1)!\n        printf("Else\\n");         // Does NOT print because outer if(a==1) is false!\n\n    int ch = 2;\n    switch (ch) {\n        case 1: printf("One ");   break;\n        case 2: printf("Two ");           // No break -> falls through!\n        case 3: printf("Three "); break;\n        default: printf("Other");\n    }                                     // Output: Two Three \n    return 0;\n}' },
        { t: 'example', n: '7.1', level: 2, title: 'Tracing a misleadingly indented dangling-else', problem: 'What is the output of:\n`int x = 5, y = 10;\nif (x > 10)\n    if (y > 5)\n        printf("A");\nelse\n    printf("B");\nprintf("C");`', recognise: 'Ignore the indentation! Pair `else` with the nearest unmatched `if` (`if (y > 5)`).', method: 'Add implicit braces to see the exact parse tree, then trace.', steps: [
          'C parses the code as: `if (x > 10) { if (y > 5) printf("A"); else printf("B"); } printf("C");`.',
          'Evaluate outer condition: `x > 10` → `5 > 10` is **false (0)**.',
          'The entire outer `if` block (including both `if (y > 5)` and its `else`) is skipped!',
          'Execution continues after the outer `if` and runs `printf("C");`.'
        ], answer: '`C` (NOT `BC`!)', verify: 'Without braces, `else` binds to `if (y > 5)`, so `B` can only print if `x > 10` is true AND `y > 5` is false.' },
        { t: 'example', n: '7.2', level: 2, title: 'Tracing `switch` with `default` in the middle and missing `break`', problem: 'What does this snippet print?\n`int k = 5;\nswitch (k) {\n    case 1: printf("A"); break;\n    default: printf("D");\n    case 2: printf("B");\n    case 3: printf("C"); break;\n    case 4: printf("E");\n}`', recognise: '`k = 5` matches no `case`, so control jumps to `default`, then falls through until a `break`!', method: 'Match label first, then execute sequentially downward until `break` or `}`.', steps: [
          'Check all `case` labels (`1`, `2`, `3`, `4`): none equals `5`.',
          'Jump to `default`: prints `D`. There is **no `break`** after `default`!',
          'Falls through into `case 2`: prints `B` (no `break`).',
          'Falls through into `case 3`: prints `C`, then hits **`break;`** and exits the `switch`. `case 4` is skipped.'
        ], answer: '`DBC`', verify: '`default` can appear anywhere in a `switch`, and just like any `case`, it falls through if `break` is omitted.' },
        { t: 'hinglish', text: '**Hinglish recap:** Dangling-else ka pakka rule: `else` hamesha apne **sabse nazdeeki bina-jode wale `if`** se judta hai (indentation dekhkar dhokha mat khana!). `switch` mein sirf **int/char** chalta hai (`float` ya string par compile error), duplicate `case` mana hai, aur `break` bhool jaane par control niche wale saare cases mein **fall-through** kar jaata hai.' }
      ]
    },
    {
      id: 't8',
      title: '8. Loops in C: for, while (entry-controlled) vs do-while (exit-controlled), infinite loops and nested loops',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **loop (iteration statement)** repeats a block of code while a controlling condition remains true (non-zero). Every well-behaved loop has three logical components: (1) **Initialisation** (setting up the loop variable before repetition starts), (2) **Condition test** (deciding whether to continue or terminate), and (3) **Update** (advancing the loop variable toward termination). Based on *when* the condition is tested, C divides its three loops into **entry-controlled** and **exit-controlled** loops.' },
        { t: 'svg', svg: loopSvg, title: 'Entry-controlled (while / for) vs Exit-controlled (do-while) loop flow', caption: 'Entry-controlled loops test before entering the body (minimum 0 runs); do-while tests after running the body once (minimum 1 run).' },
        { t: 'h', text: '1. `while` loop (entry-controlled)' },
        { t: 'p', text: 'Syntax: `while (condition) { body; }`. The condition is tested **before** each iteration. If the condition is initially false, the body executes **0 times**. `while` is ideal when the exact number of iterations is not known in advance (e.g., reading input until `EOF`, dividing a number by 10 until it becomes 0 to reverse digits).' },
        { t: 'h', text: '2. `for` loop (entry-controlled)' },
        { t: 'p', text: 'Syntax: `for (init; condition; update) { body; }`. Execution follows a strict 4-step cycle: **(1) `init`** runs *once* at the very start → **(2) `condition`** is tested → if true, **(3) `body`** runs → **(4) `update`** runs → loop back to step (2). Every part inside `for ( ; ; )` is **optional** (though the **two semicolons are mandatory**!). If `condition` is omitted (`for ( ; ; )`), C treats it as **always true (1)**, creating an infinite loop. You can also initialise or update multiple variables using the comma operator: `for (i = 0, j = 10; i < j; i++, j--)`.' },
        { t: 'h', text: '3. `do-while` loop (exit-controlled)' },
        { t: 'p', text: 'Syntax: `do { body; } while (condition);`. Notice the **mandatory trailing semicolon** after `while (condition);` — forgetting it is a classic syntax error! Because the condition is checked *after* the body, a `do-while` loop is guaranteed to execute **at least once (minimum 1 execution)**, even when `condition` is initially false. This makes `do-while` ideal for interactive menus and input-validation prompts.' },
        { t: 'table', title: 'Comparison of `for`, `while`, and `do-while` loops', head: ['Property', '`for` loop', '`while` loop', '`do-while` loop'], rows: [
          ['Control type', 'Entry-controlled', 'Entry-controlled', 'Exit-controlled'],
          ['Minimum executions', '0', '0', '**1**'],
          ['Trailing semicolon?', 'No (adding `;` makes body empty!)', 'No (adding `;` makes body empty!)', '**Yes — mandatory** after `while (cond);`'],
          ['Best suited for', 'Known iteration count / index traversal', 'Condition-driven / sentinel loops', 'Menu-driven / run-at-least-once logic'],
          ['Canonical infinite form', '`for (;;)`', '`while (1)`', '`do { ... } while (1);`']
        ] },
        { t: 'h', text: 'Infinite loops, loop invariants and nested loops' },
        { t: 'p', text: 'An **infinite loop** never terminates on its own (unless exited via `break`, `return`, `goto`, or `exit()`). Intentional infinite loops (`while (1)`, `for (;;)`) are common in operating systems and embedded controllers; accidental infinite loops happen when the update step is missing, moves in the wrong direction, uses `=` instead of `==`, or suffers from integer overflow (e.g., `for (unsigned char i = 0; i <= 255; i++)` — since an `unsigned char` is *always* `≤ 255`, `255 + 1` wraps to `0` and the loop runs forever!).' },
        { t: 'p', text: 'A **loop invariant** is a logical assertion that is true right before the loop starts, remains true after every iteration, and — combined with the negation of the loop condition at exit — proves the loop computes the exact desired result (for example, in summing `1..n`, the invariant is *"after iteration `k`, `sum` equals `1 + 2 + ... + k`"*).' },
        { t: 'p', text: 'In **nested loops** (one loop inside another), the **inner loop runs to full completion for every single iteration of the outer loop**. Two counting patterns appear constantly in STET/TRE MCQs:' },
        { t: 'list', items: [
          '**Independent bounds (rectangular):** `for (i = 0; i < m; i++) for (j = 0; j < n; j++)` executes the inner body **`m × n`** times.',
          '**Dependent triangular bounds:** `for (i = 1; i <= n; i++) for (j = 1; j <= i; j++)` executes the inner body `1 + 2 + ... + n` = **`n(n + 1) / 2`** times.'
        ] },
        { t: 'code', lang: 'c', title: 'Empty-body semicolon trap, do-while vs while, and triangular nested loop', code: '#include <stdio.h>\nint main(void) {\n    int i;\n    for (i = 0; i < 5; i++);          // SEMICOLON makes the loop body EMPTY!\n    printf("After empty for: i=%d\\n", i); // Output: i=5 (prints ONCE, not 5 times!)\n\n    int k = 10;\n    while (k < 5) { printf("W"); }    // Prints nothing (0 runs)\n    do { printf("D"); } while (k < 5);// Prints D (1 run!)\n    printf("\\n");\n\n    int count = 0;\n    for (int r = 1; r <= 4; r++)\n        for (int c = 1; c <= r; c++)\n            count++;                  // 1 + 2 + 3 + 4 = 10\n    printf("Triangular count = %d\\n", count);\n    return 0;\n}' },
        { t: 'example', n: '8.1', level: 2, title: 'Counting iterations of a `for` loop with two variables', problem: 'How many times does `"Hi"` print, and what are the final values of `i` and `j`?\n`int i, j;\nfor (i = 1, j = 10; i < j; i += 2, j -= 1) {\n    printf("Hi ");\n}`', recognise: 'Each iteration increases `i` by 2 and decreases `j` by 1, shrinking the gap `j - i` by 3 each time.', method: 'Tabulate `(i, j)` before each condition check.', steps: [
          'Init: `i = 1, j = 10`. Check `1 < 10` (True) → prints `Hi` (#1). Update: `i = 3, j = 9`.',
          'Check `3 < 9` (True) → prints `Hi` (#2). Update: `i = 5, j = 8`.',
          'Check `5 < 8` (True) → prints `Hi` (#3). Update: `i = 7, j = 7`.',
          'Check `7 < 7` (False) → loop terminates.'
        ], answer: '`"Hi"` prints **3 times**; final values `i = 7, j = 7`.', verify: 'Initial gap = 9; shrinking by 3 per step hits 0 after exactly 9 / 3 = 3 iterations.' },
        { t: 'example', n: '8.2', level: 2, title: 'Nested triangular loop execution count', problem: 'What is the final value of `sum`?\n`int sum = 0;\nfor (int i = 1; i <= 5; i++)\n    for (int j = i; j <= 5; j++)\n        sum++;`', recognise: 'For each `i`, `j` runs from `i` to `5` → `(6 - i)` iterations.', method: 'Sum the inner iterations across `i = 1..5`.', steps: [
          '`i = 1`: `j = 1, 2, 3, 4, 5` → 5 times.',
          '`i = 2`: `j = 2, 3, 4, 5` → 4 times.',
          '`i = 3`: `j = 3, 4, 5` → 3 times.',
          '`i = 4`: `j = 4, 5` → 2 times; `i = 5`: `j = 5` → 1 time.',
          'Total `sum = 5 + 4 + 3 + 2 + 1 = 5 × 6 / 2 = 15`.'
        ], answer: '`sum = 15`.', verify: 'Triangular number formula `n(n + 1)/2` for `n = 5` gives `15`.' },
        { t: 'hinglish', text: '**Hinglish recap:** `for` aur `while` **entry-controlled** hain (condition pehle check hoti hai → kam se kam **0 baar** chalenge). `do-while` **exit-controlled** hai (condition baad mein check hoti hai → kam se kam **1 baar** zaroor chalega, aur `while(cond);` ke baad semicolon lagana compulsory hai!). `for(;;)` aur `while(1)` infinite loops banate hain.' }
      ]
    },
    {
      id: 't9',
      title: '9. Jump statements (break, continue, goto, return) and systematic dry-run output-prediction tracing',
      level: 3,
      blocks: [
        { t: 'p', text: '**Jump statements** transfer control unconditionally to another point in a C program. C provides four jump statements: **`break`**, **`continue`**, **`goto`**, and **`return`**. In competitive exams, almost every hard output-prediction MCQ combines loops with `break` and `continue` to test whether you know the *exact* statement control jumps to next.' },
        { t: 'h', text: 'The four jump statements in detail' },
        { t: 'table', title: 'Exact behaviour of C jump statements', head: ['Statement', 'Valid inside', 'Exact jump destination & exam rule'], rows: [
          ['`break;`', '`for`, `while`, `do-while`, `switch`', 'Immediately terminates ONLY the **innermost enclosing** loop or `switch`. It does **NOT** exit an `if` statement (an `if` inside a loop lets `break` exit the loop!).'],
          ['`continue;`', '`for`, `while`, `do-while` ONLY (illegal in bare `switch`!)', 'Skips the rest of the current loop body and starts the next iteration. **Crucial difference:** in `for`, jumps to the **update expression**; in `while` / `do-while`, jumps directly to the **condition test**!'],
          ['`goto label;`', 'Any function (same function scope only)', 'Jumps unconditionally to `label:` in the **same function**. Discouraged for general logic (spaghetti code), but occasionally useful to break out of **deeply nested loops** cleanly in one jump.'],
          ['`return expr;`', 'Any function', 'Immediately terminates the current function and returns `expr` to the caller (`return 0;` in `main()` ends the entire program with success status).']
        ] },
        { t: 'callout', kind: 'trap', title: '`continue` in `for` vs `while` — the infinite-loop trap!', text: 'Compare these two loops:\n1) `for (i = 0; i < 5; i++) { if (i == 2) continue; printf("%d", i); }` → prints `0134` because `continue` still runs `i++`!\n2) `i = 0; while (i < 5) { if (i == 2) continue; printf("%d", i); i++; }` → prints `01` and then **hangs in an INFINITE LOOP** because `continue` skips `i++`, leaving `i == 2` forever!' },
        { t: 'h', text: 'Systematic output-prediction tracing: the Dry-Run Table Method' },
        { t: 'p', text: 'When Bihar STET or BPSC TRE gives you an 8–12 line C snippet and asks *"What will be the output of the following code?"*, mental simulation in your head invites off-by-one mistakes. Instead, use the **4-step Dry-Run State Table Method** on your rough sheet — it takes 30 seconds and guarantees 100% accuracy:' },
        { t: 'list', items: [
          '**Step 1 — Check for compile/UB traps first (5 seconds):** Scan for `=` inside `if`/`while`, stray semicolons after `if(...) ;` or `for(...) ;`, missing `break` in `switch`, integer division `a/b`, octal `010`, or undefined `i++ + ++i`.',
          '**Step 2 — Draw one column per variable + one `Output` column:** Write initial values in Row 0 before entering any loop.',
          '**Step 3 — Execute one line at a time, updating cells explicitly:** Never skip an update or combine two iterations in your head. When `for` finishes a body (or hits `continue`), immediately apply the **update** expression before checking the condition.',
          '**Step 4 — Check final post-loop values:** Remember that when a `for` or `while` loop terminates normally, the loop counter holds the **first value that made the condition false** (e.g., after `for (i = 0; i < 5; i++)`, `i` is **`5`**, not `4`!).'
        ] },
        { t: 'code', lang: 'c', title: 'Nested loop with continue and break (dry-run target)', code: '#include <stdio.h>\nint main(void) {\n    int i, j, total = 0;\n    for (i = 1; i <= 3; i++) {\n        for (j = 1; j <= 4; j++) {\n            if (j == 2) continue;     // Skips j=2, runs j++ -> j=3\n            if (i + j == 5) break;    // Exits INNER loop only!\n            total += i * j;\n        }\n    }\n    printf("total = %d\\n", total);\n    return 0;\n}' },
        { t: 'example', n: '9.1', level: 3, title: 'Dry-run table trace of nested loop with `continue` and `break`', problem: 'Using the dry-run state table method, find the exact output of the code block above (`total`).', recognise: '`continue` skips only `j == 2` (and still executes `j++`); `break` exits only the inner `j`-loop, not the outer `i`-loop.', method: 'Trace each `(i, j)` pair systematically and accumulate `total`.', steps: [
          '**`i = 1`:** `j = 1`: `j!=2`, `1+1=2!=5` → `total += 1*1 = 1`. `j = 2`: `continue` (skip). `j = 3`: `1+3=4!=5` → `total += 1*3 = 4`. `j = 4`: `1+4=5` → **`break`** (inner loop ends).',
          '**`i = 2`:** `j = 1`: `2+1=3!=5` → `total += 2*1 = 6`. `j = 2`: `continue` (skip). `j = 3`: `2+3=5` → **`break`** (inner loop ends).',
          '**`i = 3`:** `j = 1`: `3+1=4!=5` → `total += 3*1 = 9`. `j = 2`: `continue` (skip). `j = 3`: `3+3=6!=5` → `total += 3*3 = 18`. `j = 4`: `3+4=7!=5` → `total += 3*4 = 30`.',
          'Outer loop finishes (`i` becomes `4`, `4 <= 3` false). Prints `total = 30`.'
        ], answer: '`total = 30`', verify: 'Check `i=3`: `3+2=5` would have broken, EXCEPT `if (j == 2) continue;` ran *before* `if (i + j == 5) break;` — order of statements mattered! Sum = `1 + 3 + 2 + 3 + 9 + 12 = 30`.' },
        { t: 'example', n: '9.2', level: 3, title: 'STET/TRE-style loop with `switch`, `continue` and post-increment', problem: 'Predict the exact output of:\n`int i = 0;\nfor (i = 0; i < 4; i++) {\n    switch (i) {\n        case 0: i += 1;\n        case 1: i += 2; break;\n        default: i += 1;\n    }\n    printf("%d ", i);\n}`', recognise: '`i` is modified BOTH inside `switch` (with fall-through on `case 0`!) AND by `i++` at the end of each `for` iteration.', method: 'Trace iteration by iteration with explicit `i` values.', steps: [
          '**Iter 1:** `i = 0` (`0 < 4` True). Enters `case 0`: `i += 1` → `i = 1`. **No `break`!** Falls through into `case 1`: `i += 2` → `i = 3`, then hits `break`. Prints **`3 `**. `for` update `i++` sets `i = 4`.',
          '**Iter 2:** Check `i < 4` → `4 < 4` is **False**! Loop exits immediately.'
        ], answer: '`3 ` (only one number prints!)', verify: '`case 0` fell through to `case 1` (`0 + 1 + 2 = 3`), printed `3`, then `i++` pushed `i` to `4`, terminating the loop.' },
        { t: 'example', n: '9.3', level: 3, title: 'Tracing `while` loop with `break` and `continue`', problem: 'What does this code print?\n`int x = 1;\nwhile (x <= 6) {\n    x++;\n    if (x == 3) continue;\n    if (x == 6) break;\n    printf("%d ", x);\n}`', recognise: '`x++` is at the **top** of the `while` body (before `continue`), so there is no infinite loop — and `x` is incremented *before* printing!', method: 'Step through `x` at every line.', steps: [
          'Start `x = 1` (`1 <= 6` True) → `x++` makes `x = 2` → prints `2`.',
          '`x = 2` (`2 <= 6` True) → `x++` makes `x = 3` → `x == 3` triggers `continue` (skips print).',
          '`x = 3` (`3 <= 6` True) → `x++` makes `x = 4` → prints `4`.',
          '`x = 4` (`4 <= 6` True) → `x++` makes `x = 5` → prints `5`.',
          '`x = 5` (`5 <= 6` True) → `x++` makes `x = 6` → `x == 6` triggers `break` (exits loop).'
        ], answer: '`2 4 5 `', verify: 'Values of `x` printed are 2, 4, 5 (`1` was incremented before print, `3` was skipped, `6` broke out).' },
        { t: 'hinglish', text: '**Hinglish recap:** `break` sirf sabse andar wale loop ya `switch` se bahar nikalta hai (`if` se nahi!). `continue` `for` loop mein update (`i++`) chalaata hai, par `while` loop mein seedha condition par kood jaata hai — isliye `while` mein `continue` se pehle update nahi hua toh infinite loop lag jaayega. Output prediction ke liye hamesha **dry-run table** banao!' }
      ]
    },
    {
      id: 't10',
      title: '10. Exam facts, classic C pitfalls and STET / BPSC TRE revision strategy',
      level: 3,
      blocks: [
        { t: 'p', text: 'In Bihar STET Paper II and BPSC TRE Computer Science exams, C questions rarely test obscure library functions; instead, they repeatedly target a tight set of **classic C pitfalls** where intuitive human reading disagrees with the strict C compiler specification. Memorising this pitfall table and practising 10-minute dry runs will protect you from almost every negative-marking trap.' },
        { t: 'table', title: 'Top 10 C pitfalls tested in STET & BPSC TRE', head: ['Pitfall code', 'What students guess', 'What C actually does'], rows: [
          ['`if (x = 0) printf("Y");`', 'Checks if `x` equals 0 → prints `Y`', '`=` is **assignment**, not `==`! Assigns `0` to `x`, evaluates to `0` (false) → prints **nothing**! (Whereas `if (x = 5)` is always true!)'],
          ['`if (x > 5); printf("Hi");`', 'Prints `Hi` only if `x > 5`', 'The semicolon `;` ends an **empty `if`-body**; `printf("Hi")` runs unconditionally every time!'],
          ['`for (i = 0; i < 5; i++);`', 'Runs next line 5 times', 'Empty loop runs 5 times, leaving `i = 5`; next statement runs **once** with `i = 5`.'],
          ['`float f = 5 / 2;`', '`f = 2.5`', 'Both `5` and `2` are `int` → integer division gives `2`, then converts to **`2.0`**! Write `5.0 / 2` or `(float)5 / 2`.'],
          ['`int x = 010;`', '`x = 10`', 'Leading `0` means **octal** → `010` = **`8`** in decimal!'],
          ['`sizeof(a++)`', 'Increments `a` and returns size', '`sizeof` is evaluated at **compile time** → `a++` is **never executed**!'],
          ['`0.1 + 0.2 == 0.3`', 'True (`1`)', 'Binary IEEE-754 cannot represent `0.1` or `0.2` exactly (`0.30000000000000004 != 0.3`) → **False (`0`)**! Compare `fabs(a - b) < 1e-9`.'],
          ['`int a = 1; float b = 1.0;` vs `float x = 0.7; if (x < 0.7)`', '`0.7 < 0.7` is False', '`0.7` literal is `double` (higher precision); `float x = 0.7f` truncates slightly below `0.7` → **`x < 0.7` is TRUE (`1`)**!'],
          ['`for (char c = 0; c <= 127; c++)`', 'Runs 128 times and stops', 'When `signed char` is `127`, `c++` wraps to **`-128`** (which is still `<= 127`) → **infinite loop**!'],
          ['`switch (x) { case 1: ... case 2: ... }`', 'Runs only matching case', 'Without `break;`, execution **falls through** into subsequent cases!']
        ] },
        { t: 'code', lang: 'c', title: 'Four classic traps bundled in one short program', code: '#include <stdio.h>\nint main(void) {\n    int x = 10;\n    if (x = 0) printf("A");      // Assigns 0 -> false -> skipped!\n    else printf("B");            // Prints B\n\n    if (x == 0);                 // Empty if-body due to trailing semicolon!\n    printf("C");                 // Always prints C\n\n    float r = 5 / 2;             // Integer division -> 2.0\n    int oct = 012;               // Octal -> 10\n    printf(" %.1f %d\\n", r, oct);// Output: BC 2.0 10\n    return 0;\n}' },
        { t: 'example', n: '10.1', level: 3, title: 'Multi-trap exam question (assignment in `if`, octal, integer division, `sizeof`)', problem: 'Predict the exact output of:\n`int a = 010, b = 3, c;\nc = sizeof(++a) + (a / b);\nif (b = 0)\n    printf("X ");\nprintf("%d %d %d", a, b, c);` (Assume 32-bit `int`, `sizeof(int) == 4`.)', recognise: 'Four traps at once: (1) `010` = 8, (2) `sizeof(++a)` does NOT increment `a`, (3) `8 / 3` = 2 (integer division), (4) `if (b = 0)` sets `b = 0` and evaluates false.', method: 'Resolve each trap carefully line by line.', steps: [
          '`a = 010` (octal) = **`8`**. `b = 3`.',
          '`sizeof(++a)` evaluates at compile time to `4` (size of `int`) and does **NOT** execute `++a`, so `a` stays **`8`**.',
          '`a / b` = `8 / 3` = **`2`** (integer division truncates fractional `.666`).',
          '`c = 4 + 2 = 6`.',
          '`if (b = 0)` assigns `0` to `b`; the expression value is `0` (false), so `"X "` is NOT printed.',
          '`printf` prints `a = 8`, `b = 0`, `c = 6`.'
        ], answer: '`8 0 6`', verify: 'Every single trap flipped a careless guess: `a` is 8 (not 10 or 11), `b` is 0 (not 3), `c` is 6 (not 7).' },
        { t: 'callout', kind: 'recognise', title: 'How to spot C.1 & C.2 exam questions in 5 seconds', text: 'See **`.i / .s / .o / ld`** → 4-stage pipeline (Preprocess → Compile → Assemble → Link). See **keywords count** → **32** (ANSI C89). See **range** → Signed `-2^{n-1}..2^{n-1}-1`, Unsigned `0..2^{n}-1`. See **`&&` / `||`** → Check short-circuit before incrementing right side. See **`~x` / `<<`** → `-(x+1)` / `× 2^{k}`. See **nested `printf`** → Inner prints first and returns character count. See **loop + `break`/`continue`** → Draw a 3-column dry-run table!' },
        { t: 'h', text: '3-step revision strategy for Bihar STET & BPSC TRE' },
        { t: 'list', items: [
          '**Day 1 (Facts & tables):** Lock in the 4 compilation stages (`.c → .i → .s → .o → exe`), the 32 ANSI C89 keywords, signed/unsigned range formulas, all format specifiers (`%d`, `%u`, `%ld`, `%f`, `%c`, `%s`, `%x`, `%o`, `%p`), and the U-T-A right-to-left associativity rule.',
          '**Day 2 (Expression drills):** Solve 15 expressions mixing precedence (`==` vs `&`, `+` vs `<<`), short-circuit `&&`/`||`, bitwise shifts/complements, `sizeof` side effects, and nested `printf` return values.',
          '**Day 3 (Control-flow dry runs):** Trace 15 short snippets covering dangling-else, `switch` fall-through (including `default` in the middle), `do-while` minimum-1 execution, empty-body semicolons, and nested loops with `break` and `continue`.'
        ] },
        { t: 'hinglish', text: '**Hinglish recap:** Exam mein C ke sawal easy lagte hain, par 5 chhote traps sabse zyada galat karwate hain: (1) `if (x = 0)` assignment hai comparison nahi, (2) `if/for` ke baad galti se laga `;`, (3) `5 / 2 == 2` integer division, (4) `010 == 8` octal, aur (5) `sizeof(x++)` mein `x` nahi badhta. In 5 cheezon ko hamesha sabse pehle scan karo!' }
      ]
    }
  ],
  summary: {
    points: [
      'C was created by Dennis Ritchie (1972, Bell Labs) for UNIX; it is a middle-level, procedural, case-sensitive language standardised as ANSI C89/C90 (32 keywords), C99, C11, C17 and C23.',
      '4-stage C build pipeline: Source (.c) → Preprocessor (.i, expands #include/#define, strips comments) → Compiler (.s, assembly) → Assembler (.o, object code) → Linker (+ libc → executable).',
      'Five C token categories: Keywords (32 in C89, all lowercase), Identifiers (start with letter or _, no digits first, no keywords), Constants (decimal/octal 0/hex 0x, double default for floats, char \'A\' = int, string "A" = 2 bytes with \\0), Operators, and Punctuators.',
      'Integer ranges: signed n-bit is −2^{n−1} to 2^{n−1} − 1; unsigned n-bit is 0 to 2^{n} − 1. sizeof is a compile-time operator (does NOT evaluate side effects like x++). Unsigned overflow wraps modulo 2^{n}.',
      'Integer division truncates toward zero (5 / 2 == 2); modulus % works on integers only and takes the sign of the dividend. Logical && and || short-circuit left-to-right; bitwise ~x = -(x + 1), x << k = x × 2^{k}.',
      'Only three operator groups associate Right-to-Left (U-T-A: Unary, Ternary ?:, Assignment =, +=); all others are Left-to-Right. Modifying the same variable twice without a sequence point (i++ + ++i) is Undefined Behaviour.',
      'printf returns the number of characters printed; scanf returns the number of items successfully matched (or EOF). Use %lf for double in scanf, " %c" to skip whitespace, and omit & for string arrays.',
      'Dangling-else pairs with the nearest unmatched if. switch accepts only integral/char expressions and constant case labels, and falls through if break is omitted.',
      'for and while are entry-controlled (min 0 runs); do-while is exit-controlled (min 1 run, mandatory trailing semicolon). break exits only the innermost loop/switch; continue jumps to update in for, but directly to condition in while/do-while.'
    ],
    terms: [
      ['Token', 'Smallest individual meaningful lexical unit in C (keyword, identifier, constant, operator, or punctuator).'],
      ['Preprocessor', 'Stage 1 of C build (`gcc -E`): handles `#include`, `#define`, and strips comments to produce `.i`.'],
      ['Linker', 'Stage 4 of C build (`ld`): resolves external symbols like `printf` from libraries and creates the executable.'],
      ['sizeof', 'Unary compile-time keyword/operator returning byte size (`size_t`) without evaluating operand side effects.'],
      ['Short-circuit evaluation', 'Skipping the right operand of `&&` (if left is 0) or `||` (if left is non-zero).'],
      ['Sequence point', 'Execution point where all prior side effects are complete; multiple writes to one variable between sequence points cause Undefined Behaviour.'],
      ['Dangling-else', 'Rule stating an `else` always matches the nearest preceding unmatched `if` in the same block.'],
      ['Fall-through', 'In `switch-case`, execution continuing from a matched `case` into subsequent cases when `break` is omitted.'],
      ['Entry vs Exit-controlled loop', 'Entry-controlled (`for`, `while`) tests condition before body (min 0 runs); exit-controlled (`do-while`) tests after body (min 1 run).'],
      ['Loop invariant', 'Condition that holds before the loop starts and after every iteration, used to prove loop correctness.']
    ],
    mistakes: [
      'Treating `main`, `printf`, `scanf`, or `include` as ANSI C keywords (there are exactly 32 keywords in C89, and none of these is one).',
      'Assuming `sizeof(x++)` increments `x` (it does not — `sizeof` is resolved at compile time).',
      'Expecting `5 / 2` to give `2.5` or `(double)(5 / 2)` to fix it (you must cast an operand *before* dividing: `(double)5 / 2`).',
      'Writing `a & 1 == 0` instead of `(a & 1) == 0` (equality `==` has higher precedence than bitwise `&`).',
      'Forgetting that `if (x = 0)` assigns 0 instead of comparing, or placing an accidental semicolon `;` after `if (...)` or `for (...)`.',
      'Assuming `continue` inside a `while` loop still executes an update statement placed at the bottom of the loop (it skips it, causing an infinite loop!).'
    ]
  },
  formulaSheet: [
    ['Signed n-bit integer range', '−2^{n−1} to +(2^{n−1} − 1)  (e.g. 8-bit: −128..127; 16-bit: −32768..32767)'],
    ['Unsigned n-bit integer range', '0 to (2^{n} − 1)  (e.g. 8-bit: 0..255; 16-bit: 0..65535)'],
    ['Unsigned overflow wrap-around', 'result = value mod 2^{n}'],
    ['Bitwise 1’s complement identity', '~x = −(x + 1)  (in two’s complement)'],
    ['Bitwise left / right shift (x ≥ 0)', 'x << k = x × 2^{k},   x >> k = floor(x / 2^{k})'],
    ['Right-to-Left associativity groups', 'U-T-A: Unary, Ternary (?:), Assignment (=, +=, ...)'],
    ['String literal memory size', 'strlen(s) + 1 bytes (includes trailing null \'\\0\')'],
    ['Rectangular nested loop iterations', 'm × n  (outer 0..m−1, inner 0..n−1)'],
    ['Triangular nested loop iterations', 'n(n + 1) / 2  (outer i = 1..n, inner j = 1..i)'],
    ['printf / scanf return values', 'printf → chars printed; scanf → items successfully matched (or EOF)']
  ],
  exam: {
    focus: [
      'Direct MCQs on the 4 compilation stages (.i, .s, .o, executable), 32 ANSI C89 keywords, valid/invalid identifiers, and octal/hex/escape literals.',
      'Data-type sizes, signed/unsigned range formulas, sizeof side-effect trap, unsigned wrap-around, and implicit/explicit casting.',
      'Expression evaluation testing operator precedence (== vs &, + vs <<), R→L associativity, short-circuit &&/||, bitwise ~x/shifts, comma operator, and UB in i++ + ++i.',
      'printf/scanf format specifiers (%d, %u, %f, %.2f, %c, %s, %x, %o, %p) and nested printf return-value output prediction.',
      'Control-flow tracing: dangling-else, switch fall-through (with default in the middle), while vs do-while minimum executions, empty-body semicolons, and nested loops with break/continue.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'Brian W. Kernighan & Dennis M. Ritchie, The C Programming Language, 2nd ed. (ANSI C, Chapters 1–3)' },
    { label: 'E. Balagurusamy, Programming in ANSI C, 8th ed. (Chapters 1–6)' },
    { label: 'Yashavant Kanetkar, Let Us C, 19th ed. (Chapters 1–6)' },
    { label: 'ISO/IEC 9899 (C89 / C99 / C11 International C Language Standard)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Who developed the C programming language at AT&T Bell Laboratories in 1972?', options: ['Ken Thompson', 'Dennis Ritchie', 'Bjarne Stroustrup', 'Martin Richards'], answer: 1, explain: 'Dennis Ritchie developed C in 1972 at Bell Labs to rewrite UNIX; Ken Thompson created B and Martin Richards created BCPL.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'In the 4-stage C compilation pipeline (`gcc`), which file extension is produced immediately after the Preprocessing stage (`gcc -E`)?', options: ['.s', '.o', '.i', '.exe'], answer: 2, explain: 'Preprocessing expands `#include` and `#define` and strips comments to produce a `.i` file; `.s` is assembly and `.o` is object code.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'M', q: 'A C program compiles cleanly to `prog.o` with a function prototype `void show(void);`, but `show()` is never defined anywhere. Which stage reports the error?', options: ['Preprocessor', 'Compiler', 'Assembler', 'Linker'], answer: 3, explain: 'The Linker (`ld`) resolves external symbol definitions across object files and libraries, reporting `undefined reference to show`.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'How many reserved keywords are defined in standard ANSI C (C89/C90)?', options: ['28', '32', '37', '48'], answer: 1, explain: 'ANSI C89/C90 defines exactly 32 lowercase keywords (C99 added 5 more for 37).', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'Which of the following is NOT an ANSI C89 keyword?', options: ['volatile', 'typedef', 'sizeof', 'main'], answer: 3, explain: '`main` is a special user-defined function identifier, NOT a C keyword; `volatile`, `typedef`, and `sizeof` are all keywords.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'Which of the following is a VALID identifier in C?', options: ['2nd_value', 'net-pay', '_total_9', 'auto'], answer: 2, explain: '`_total_9` starts with an underscore and contains only letters, digits, and underscores. `2nd_value` starts with a digit, `net-pay` has a hyphen, and `auto` is a keyword.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'What is the output of `printf("%d %zu", 010 + 0x10, sizeof("A"));`?', options: ['20 1', '24 2', '24 1', '26 2'], answer: 1, explain: '`010` (octal) = 8 and `0x10` (hex) = 16, so 8 + 16 = 24. String literal `"A"` stores `\'A\'` + `\'\\0\'` = 2 bytes.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'E', q: 'What is the exact range of a 16-bit signed integer (`short int`) in two’s complement representation?', options: ['0 to 65,535', '−32,767 to 32,767', '−32,768 to 32,767', '−65,536 to 65,535'], answer: 2, explain: 'An n-bit signed integer spans −2^{n−1} to +(2^{n−1} − 1); for n = 16, −2^{15} = −32,768 to 2^{15} − 1 = 32,767.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'What is the range of an 8-bit `unsigned char` in C?', options: ['−128 to 127', '0 to 127', '0 to 255', '1 to 256'], answer: 2, explain: 'An 8-bit unsigned integer spans 0 to 2^{8} − 1 = 255.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'What does the following print on a 32-bit `int` system?\n`int x = 5; printf("%zu %d", sizeof(x++), x);`', options: ['4 6', '4 5', '5 6', '2 6'], answer: 1, explain: '`sizeof` is evaluated at compile time, so `x++` is never executed; `sizeof(int)` is 4 and `x` remains 5.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'Given `unsigned char c = 254; c = c + 5;`, what value is stored in `c`?', options: ['259', '255', '3', '−3'], answer: 2, explain: 'Unsigned 8-bit arithmetic wraps modulo 256: (254 + 5) mod 256 = 259 − 256 = 3.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'What is the output of `printf("%.2f %.2f", (double)(7 / 2), (double)7 / 2);`?', options: ['3.50 3.50', '3.00 3.50', '3.00 3.00', '3.50 3.00'], answer: 1, explain: '`(double)(7 / 2)` performs integer division `7 / 2 = 3` first, then casts to `3.00`; `(double)7 / 2` casts `7` to `7.0` first, giving `3.50`.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'E', q: 'Which arithmetic operator in C CANNOT be applied to `float` or `double` operands?', options: ['/', '*', '%', '+'], answer: 2, explain: 'The modulus operator `%` requires integer operands only; applying it to floating-point numbers is a compile-time error.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'M', q: 'In C99/C11, what is the value of `-11 % 4`?', options: ['3', '−3', '1', '−1'], answer: 1, explain: 'Since `−11 / 4 = −2` (truncating toward zero) and `(a / b) * b + (a % b) == a`, `−11 % 4 = −11 − (−8) = −3` (same sign as dividend `−11`).', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'What is the output of:\n`int a = 0, b = 5; int c = a && ++b; printf("%d %d", c, b);`', options: ['0 6', '0 5', '1 6', '1 5'], answer: 1, explain: 'Because `a` is `0` (false), `&&` short-circuits and does NOT evaluate `++b`; thus `c = 0` and `b` stays `5`.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'What is the output of:\n`int a = 2, b = 3; int c = a || ++b; printf("%d %d", c, b);`', options: ['1 3', '1 4', '2 3', '2 4'], answer: 0, explain: '`a` is non-zero (true), so `||` short-circuits (skipping `++b`, leaving `b = 3`) and logical `||` always returns `1` (not `2`).', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'In two’s complement representation, what is the value of `~12`?', options: ['−12', '−13', '11', '−11'], answer: 1, explain: 'Using the identity `~x = −(x + 1)`, `~12 = −(12 + 1) = −13`.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'What is the value of `(5 << 2) | (8 >> 2)`?', options: ['18', '20', '22', '24'], answer: 2, explain: '`5 << 2 = 5 × 4 = 20` (`10100`); `8 >> 2 = 8 / 4 = 2` (`00010`); `20 | 2 = 10110 = 22`.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'M', q: 'What is stored in `x` after executing `int x; x = 10, 20, 30;`?', options: ['10', '20', '30', 'Compile error'], answer: 0, explain: 'Assignment `=` has higher precedence than comma `,`, so it parses as `(x = 10), 20, 30`, assigning `10` to `x`.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'E', q: 'Which of the following operator groups all associate Right-to-Left (R → L) in C?', options: ['Arithmetic, Relational, Logical', 'Unary, Ternary (?:), Assignment', 'Postfix, Bitwise, Comma', 'Shift, Equality, Logical'], answer: 1, explain: 'Only Unary, Ternary (`?:`), and Assignment (`=`, `+=`, ...) associate Right-to-Left (the U-T-A rule).', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'H', q: 'What is the output of `int x = 6; printf("%d", x & 6 == 6);`?', options: ['6', '1', '0', 'Compile error'], answer: 2, explain: '`==` has higher precedence than `&`, so `x & (6 == 6)` becomes `6 & 1` = `0110 & 0001` = `0`!', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'H', q: 'According to the ISO C standard, evaluating `int i = 5; int j = i++ + ++i;` results in:', options: ['Always 11', 'Always 12', 'Always 10', 'Undefined behaviour (violates sequence-point rule)'], answer: 3, explain: '`i` is modified twice between consecutive sequence points, which is strictly Undefined Behaviour in ISO C.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'M', q: 'What is the value of `1 << 2 + 2` in C?', options: ['6', '8', '16', '32'], answer: 2, explain: 'Addition `+` has higher precedence than left-shift `<<`, so `1 << (2 + 2)` = `1 << 4` = 16.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'What is the exact output of `printf("%d", printf("Bihar"));`?', options: ['Bihar', 'Bihar5', '5Bihar', 'Bihar6'], answer: 1, explain: 'Inner `printf("Bihar")` prints `Bihar` (5 characters) and returns `5`; outer `printf` then prints `5` → `Bihar5`.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'If `scanf("%d %d %d", &a, &b, &c)` receives the input `12 34 xyz`, what value does `scanf` return?', options: ['0', '2', '3', 'EOF (−1)'], answer: 1, explain: '`scanf` returns the number of items successfully matched and assigned: `12` and `34` match (2 items), then `xyz` fails `%d`.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'E', q: 'Which format specifier is used in `scanf()` to read a `double` variable?', options: ['%f', '%lf', '%d', '%ld'], answer: 1, explain: 'In `scanf`, `%f` reads a `float *`, whereas `%lf` is required for a `double *`.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'M', q: 'What is the output of:\n`int a = 0, b = 1;\nif (a)\n    if (b) printf("1");\nelse\n    printf("2");\nprintf("3");`', options: ['13', '23', '3', '123'], answer: 2, explain: 'By the dangling-else rule, `else` pairs with the inner `if (b)`. Because outer `if (a)` is false (`0`), both inner branches are skipped and only `3` prints.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'E', q: 'Which of the following is ILLEGAL as the controlling expression of a `switch` statement in C?', options: ['`int` variable', '`char` variable', '`float` variable', '`enum` variable'], answer: 2, explain: '`switch` only allows integral types (`int`, `char`, `short`, `long`, `enum`); `float` and `double` cause a compile-time error.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'M', q: 'What is the output of:\n`int x = 2;\nswitch (x) {\n    case 1: printf("A");\n    case 2: printf("B");\n    case 3: printf("C"); break;\n    default: printf("D");\n}`', options: ['B', 'BC', 'BCD', 'ABC'], answer: 1, explain: '`case 2` matches and prints `B`, has no `break`, falls through to `case 3` and prints `C`, then hits `break` and exits.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'E', q: 'Which loop in C is an exit-controlled loop guaranteed to execute its body at least once?', options: ['for', 'while', 'do-while', 'switch'], answer: 2, explain: '`do-while` tests its condition after executing the loop body once, guaranteeing a minimum of 1 execution.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'M', q: 'What is the output of:\n`int i;\nfor (i = 1; i <= 5; i++);\nprintf("%d", i);`', options: ['12345', '5', '6', '1'], answer: 2, explain: 'The semicolon right after `for (...)` makes the loop body empty. The loop runs for `i = 1..5`, increments `i` to `6`, terminates, and `printf` prints `6` once.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'H', q: 'What happens when this code runs?\n`int i = 0;\nwhile (i < 4) {\n    if (i == 2) continue;\n    printf("%d ", i);\n    i++;\n}`', options: ['Prints `0 1 3 `', 'Prints `0 1 2 3 `', 'Prints `0 1 ` and enters an infinite loop', 'Compile-time error'], answer: 2, explain: 'When `i == 2`, `continue` jumps straight back to `while (i < 4)`, skipping `i++` forever → prints `0 1 ` then loops infinitely!', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'H', q: 'How many times does `count++` execute in:\n`for (int i = 1; i <= 6; i++)\n    for (int j = 1; j <= i; j++)\n        count++;`', options: ['15', '21', '36', '12'], answer: 1, explain: 'Triangular loop count: `1 + 2 + 3 + 4 + 5 + 6 = 6 × 7 / 2 = 21`.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'H', q: 'What is the output of:\n`int s = 0;\nfor (int i = 1; i <= 5; i++) {\n    if (i % 2 == 0) continue;\n    if (i == 5) break;\n    s += i;\n}\nprintf("%d", s);`', options: ['4', '9', '6', '15'], answer: 0, explain: '`i = 1`: adds 1 (`s = 1`). `i = 2`: skipped by `continue`. `i = 3`: adds 3 (`s = 4`). `i = 4`: skipped. `i = 5`: `break` exits before adding 5. Final `s = 4`.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Who created C, when, where, and for what purpose?', a: 'Dennis Ritchie in 1972 at AT&T Bell Laboratories to rewrite the UNIX operating system.' },
    { q: 'List the 4 stages of C compilation and their output file extensions.', a: '1. Preprocessor (.i) → 2. Compiler (.s) → 3. Assembler (.o) → 4. Linker (executable a.out/.exe).' },
    { q: 'How many keywords exist in ANSI C89, and are `main` or `printf` among them?', a: '32 lowercase keywords. Neither `main` nor `printf` is a keyword.' },
    { q: 'Difference between `\'A\'` and `"A"` in C?', a: '`\'A\'` is a character constant (type `int`, ASCII 65); `"A"` is a string literal occupying 2 bytes (`\'A\'` + `\'\\0\'`).' },
    { q: 'What decimal values do `010` and `0x10` represent in C?', a: '`010` is octal = 8; `0x10` is hexadecimal = 16.' },
    { q: 'Exact range formulas for signed and unsigned n-bit integers?', a: 'Signed: −2^{n−1} to +(2^{n−1} − 1); Unsigned: 0 to (2^{n} − 1).' },
    { q: 'Why does `int x = 5; sizeof(x++);` leave `x` equal to 5?', a: '`sizeof` is a compile-time unary operator (not a function), so its operand’s side effects are never evaluated.' },
    { q: 'Difference between `(double)(5 / 2)` and `(double)5 / 2`?', a: '`(double)(5 / 2)` divides integers first → `2.0`; `(double)5 / 2` casts 5 to 5.0 first → `2.5`.' },
    { q: 'How does short-circuit evaluation work for `&&` and `||`?', a: '`A && B` skips `B` if `A` is 0; `A || B` skips `B` if `A` is non-zero.' },
    { q: 'Quick formula for bitwise NOT (`~x`) and left shift (`x << k`)?', a: '`~x = −(x + 1)` in two’s complement; `x << k = x × 2^{k}` (for non-negative, non-overflowing x).' },
    { q: 'Which three operator groups in C associate Right-to-Left (R → L)?', a: 'U-T-A: Unary, Ternary (`?:`), and Assignment (`=`, `+=`, ...). All others are Left-to-Right.' },
    { q: 'Why is `i = i++ + ++i;` Undefined Behaviour in ISO C?', a: 'It modifies the same scalar variable `i` more than once between consecutive sequence points.' },
    { q: 'What do `printf()` and `scanf()` return?', a: '`printf` returns the count of characters printed; `scanf` returns the count of input items successfully matched (or `EOF`).' },
    { q: 'Why should `getchar()` be stored in an `int` instead of a `char`?', a: 'So `EOF` (−1) can be distinguished cleanly from every valid `unsigned char` value (0..255).' },
    { q: 'State the dangling-else rule in C.', a: 'An `else` always pairs with the nearest preceding unmatched `if` in the same block, regardless of indentation.' },
    { q: 'What happens in a `switch` statement if `break;` is omitted?', a: 'Fall-through: execution continues downward through subsequent `case` and `default` bodies until a `break` or `}`.' },
    { q: 'Key difference between `while`/`for` and `do-while` loops?', a: '`while` and `for` are entry-controlled (min 0 runs); `do-while` is exit-controlled (min 1 run, ends with `;`).' },
    { q: 'How does `continue` differ in a `for` loop vs a `while` loop?', a: 'In `for`, `continue` jumps to the update expression; in `while`, it jumps directly to the condition (skipping any update below it).' }
  ]
});
})();
