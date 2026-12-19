/* FULL CHAPTER — Functions, Storage Classes, Preprocessor, Arrays and Strings in C:
   function prototypes, definitions, calls, actual vs formal parameters, return types, library vs user-defined functions;
   parameter passing by value vs by reference using pointers, swap, array decay to pointer;
   recursion and the call stack (activation records), factorial, Fibonacci call-count analysis, Euclidean GCD, Tower of Hanoi, recursion vs iteration;
   storage classes (auto, register, static, extern) with memory location, default value, scope, lifetime, linkage, and static output traces;
   C preprocessor directives (#include, #define object-like and function-like macros, #ifdef/#ifndef/#endif) and macro pitfalls;
   1-D arrays (declaration, partial initialization, contiguous memory, 1-D address formula, lack of bounds checking);
   2-D and multidimensional arrays (row-major vs column-major address formulas with worked numericals);
   null-terminated C strings, string literals vs char arrays, sizeof vs strlen, scanf("%s") vs fgets;
   standard <string.h> functions (strlen, strcpy/strncpy, strcat/strncat, strcmp/strncmp, strchr, strstr) and classic C programs;
   exam facts, common traps and revision strategy.
   Covers syllabus chapters C.3 (Functions and storage classes) and C.4 (Arrays and strings) for Bihar STET Paper II and BPSC TRE CS.
   Written for Bihar Exam Academy 2027 (original explanations). Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

var callStackSvg = (function () {
  var o = '<svg viewBox="0 0 680 280" role="img" aria-label="Call stack activation records for fact(4): frames stack from main at the bottom up to fact(1) at the top during recursive calls, then unwind returning 1, 2, 6, and 24." style="' + S + ';max-width:680px;width:100%">';
  o += t(185, 22, 'Call Stack Growth (Push Frames)', { anchor: 'middle', bold: true });
  o += t(505, 22, 'Unwinding (Return Values)', { anchor: 'middle', bold: true });
  var frames = [
    ['fact(1)', 'n = 1 | base case -> returns 1', OK],
    ['fact(2)', 'n = 2 | waits for 2 * fact(1)', HI],
    ['fact(3)', 'n = 3 | waits for 3 * fact(2)', HI],
    ['fact(4)', 'n = 4 | waits for 4 * fact(3)', HI],
    ['main()', 'res = fact(4) | ret addr', DIM]
  ];
  frames.forEach(function (f, i) {
    var y = 38 + i * 44;
    o += rect(36, y, 298, 36, f[2], 6, i === 0 ? ACC : 'var(--line)');
    o += t(50, y + 22, f[0], { bold: true, mono: true, size: 12 });
    o += t(126, y + 22, f[1], { size: 11, fill: 'var(--ink2)' });
  });
  o += t(22, 148, 'TOP', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += arrow(22, 232, 22, 56, ACC);
  var returns = [
    ['fact(1) -> 1', OK],
    ['fact(2) -> 2 * 1 = 2', HI],
    ['fact(3) -> 3 * 2 = 6', HI],
    ['fact(4) -> 4 * 6 = 24', HI],
    ['main() receives 24', DIM]
  ];
  returns.forEach(function (r, i) {
    var y = 38 + i * 44;
    o += rect(380, y, 250, 36, r[1], 6);
    o += t(505, y + 22, r[0], { anchor: 'middle', bold: i === 0 || i === 4, mono: true, size: 12 });
    if (i < 4) o += arrow(505, y + 36, 505, y + 44, ACC);
  });
  o += arrow(334, 56, 380, 56, ACC, true);
  o += t(340, 270, 'Each active call gets its own activation record (parameters, locals, return address) — LIFO order.', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var storageMemSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Memory layout of a C process showing CPU registers for register variables, Stack for auto variables, Heap for dynamic allocation, Data and BSS segments for static and extern variables, and Text segment for machine code." style="' + S + ';max-width:680px;width:100%">';
  o += t(170, 22, 'C Process Memory Segments', { anchor: 'middle', bold: true });
  o += t(495, 22, 'Storage Class Mapping', { anchor: 'middle', bold: true });
  var segs = [
    ['Stack (High Addr, grows down)', HI, 'auto locals, function params (garbage default)'],
    ['Heap (Dynamic, grows up)', DIM, 'malloc() / calloc() allocations'],
    ['BSS (Uninitialized Data)', OK, 'uninitialized static & extern (default = 0)'],
    ['Data (Initialized Data)', OK, 'initialized static & extern globals/locals'],
    ['Text / Code (Read-Only)', DIM, 'compiled instructions & string literals']
  ];
  segs.forEach(function (sg, i) {
    var y = 36 + i * 40;
    o += rect(24, y, 290, 32, sg[1], 5);
    o += t(169, y + 20, sg[0], { anchor: 'middle', bold: true, size: 12 });
    o += arrow(314, y + 16, 356, y + 16, ACC);
    o += rect(358, y, 298, 32, 'var(--surface)', 5);
    o += t(370, y + 20, sg[2], { size: 11, fill: 'var(--ink)' });
  });
  o += rect(24, 236, 632, 24, HI, 5, ACC);
  o += t(340, 252, 'CPU Registers (separate from RAM): register variables — fast access, no & (address-of) operator allowed', { anchor: 'middle', size: 11, bold: true });
  return o + '</svg>';
})();

var array1dSvg = (function () {
  var o = '<svg viewBox="0 0 680 190" role="img" aria-label="1-D contiguous integer array int a[5] = {10, 20, 30} starting at base address 1000 with 4 bytes per int: elements 10, 20, 30, 0, 0 sit at addresses 1000, 1004, 1008, 1012, 1016." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'int a[5] = {10, 20, 30};  (Base = 1000, sizeof(int) = 4 bytes)', { anchor: 'middle', bold: true, mono: true, size: 13 });
  var vals = ['10', '20', '30', '0', '0'];
  var addrs = ['1000', '1004', '1008', '1012', '1016'];
  vals.forEach(function (v, i) {
    var x = 50 + i * 116;
    o += t(x + 58, 52, 'a[' + i + ']', { anchor: 'middle', mono: true, size: 12, bold: true });
    o += rect(x, 60, 116, 48, i < 3 ? HI : OK, 0, 'var(--ink2)');
    o += t(x + 58, 89, v, { anchor: 'middle', mono: true, size: 16, bold: true });
    o += t(x + 58, 126, addrs[i], { anchor: 'middle', mono: true, size: 12, fill: ACC, bold: true });
  });
  o += arrow(108, 158, 108, 132, ACC);
  o += t(108, 174, 'a decays to &a[0] = 1000', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(490, 166, 'Unlisted elements auto-zeroed (0, 0)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(490, 182, 'Address of a[i] = Base + (i - LB) * w', { anchor: 'middle', size: 11, mono: true, bold: true });
  return o + '</svg>';
})();

var array2dSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="2-D array A[2][3] mapped into linear memory: Row-Major Order (used by C) stores row 0 then row 1; Column-Major Order (used by Fortran) stores column 0, column 1, then column 2." style="' + S + ';max-width:680px;width:100%">';
  o += t(110, 22, 'Logical 2x3 Matrix A', { anchor: 'middle', bold: true });
  var mat = [['A[0][0]', 'A[0][1]', 'A[0][2]'], ['A[1][0]', 'A[1][1]', 'A[1][2]']];
  for (var r = 0; r < 2; r++) {
    for (var c = 0; c < 3; c++) {
      o += rect(20 + c * 62, 36 + r * 34, 62, 34, r === 0 ? HI : OK, 0, 'var(--ink2)');
      o += t(51 + c * 62, 57 + r * 34, mat[r][c], { anchor: 'middle', mono: true, size: 11, bold: true });
    }
  }
  o += t(450, 22, 'Row-Major Order (C, C++, Java, Python)', { anchor: 'middle', bold: true, fill: ACC });
  var rmo = [['0,0', HI], ['0,1', HI], ['0,2', HI], ['1,0', OK], ['1,1', OK], ['1,2', OK]];
  rmo.forEach(function (cell, i) {
    var x = 236 + i * 70;
    o += rect(x, 36, 70, 38, cell[1], 0, 'var(--ink2)');
    o += t(x + 35, 59, 'A[' + cell[0] + ']', { anchor: 'middle', mono: true, size: 11, bold: true });
  });
  o += t(450, 92, 'Row 0 first, then Row 1  |  Addr = Base + ((i - Lr)*N + (j - Lc)) * w', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });

  o += t(450, 134, 'Column-Major Order (Fortran, MATLAB, R)', { anchor: 'middle', bold: true });
  var cmo = [['0,0', HI], ['1,0', OK], ['0,1', HI], ['1,1', OK], ['0,2', HI], ['1,2', OK]];
  cmo.forEach(function (cell, i) {
    var x = 236 + i * 70;
    o += rect(x, 148, 70, 38, cell[1], 0, 'var(--ink2)');
    o += t(x + 35, 171, 'A[' + cell[0] + ']', { anchor: 'middle', mono: true, size: 11, bold: true });
  });
  o += t(450, 204, 'Col 0 first, then Col 1, then Col 2  |  Addr = Base + ((j - Lc)*M + (i - Lr)) * w', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(340, 236, 'M = number of rows, N = number of columns, w = element size in bytes.', { anchor: 'middle', size: 11, bold: true });
  return o + '</svg>';
})();

var stringMemSvg = (function () {
  var o = '<svg viewBox="0 0 680 195" role="img" aria-label="Null-terminated C string char s[8] = BIHAR stored in memory: indices 0 to 4 hold B, I, H, A, R; index 5 holds the null character backslash-zero; indices 6 and 7 are zero-padded. strlen(s) is 5 while sizeof(s) is 8." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, "char s[8] = \"BIHAR\";   ->   strlen(s) = 5,   sizeof(s) = 8 bytes", { anchor: 'middle', bold: true, mono: true, size: 13 });
  var ch = ["'B'", "'I'", "'H'", "'A'", "'R'", "'\\0'", "'\\0'", "'\\0'"];
  var asc = ['66', '73', '72', '65', '82', '0', '0', '0'];
  ch.forEach(function (c, i) {
    var x = 28 + i * 78;
    o += t(x + 39, 48, 's[' + i + ']', { anchor: 'middle', mono: true, size: 11, bold: true });
    o += rect(x, 56, 78, 46, i < 5 ? HI : i === 5 ? OK : DIM, 0, 'var(--ink2)');
    o += t(x + 39, 84, c, { anchor: 'middle', mono: true, size: 14, bold: true, fill: i === 5 ? ACC : 'var(--ink)' });
    o += t(x + 39, 120, 'ASCII ' + asc[i], { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  });
  o += line(28, 138, 418, 138, ACC, 2);
  o += t(223, 155, 'strlen(s) = 5 (stops before first \\0)', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += line(28, 170, 652, 170, 'var(--ink2)', 1.5, true);
  o += t(340, 187, 'sizeof(s) = 8 bytes (entire allocated array, including \\0 and padding)', { anchor: 'middle', size: 11, bold: true });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-c-functions-arrays',
  title: 'Functions, Storage Classes, Preprocessor, Arrays and Strings in C',
  kind: 'full',
  verifiedNote: 'All C semantics, storage-class rules, preprocessor behaviour, array-address formulas, and standard <string.h> specifications follow ISO C99/C11, Kernighan & Ritchie (The C Programming Language, 2nd ed.), E. Balagurusamy (Programming in ANSI C), and Yashavant Kanetkar (Let Us C). Every output trace and address numerical is verified step by step. Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, textbook-standard chapter covering C programming syllabus units C.3 (Functions, Parameter Passing, Recursion, Storage Classes and the C Preprocessor) and C.4 (1-D Arrays, 2-D/Multidimensional Arrays, Row-Major vs Column-Major Storage, Null-Terminated Strings and <string.h> Library Functions). Every concept is paired with compilable C code, memory diagrams, Hinglish recaps, step-by-step output traces and exam numericals.',
    why: 'Functions, recursion, static variables, macro expansion traps, 2-D array row-major address calculations and C string functions (sizeof vs strlen, strcmp == 0) are among the highest-frequency question areas in Bihar STET Paper II (Computer Science), BPSC TRE Higher Secondary CS, and GATE CS. A single misread static variable or missing parenthesis in a #define macro flips the answer completely, so mastering exact rules gives an immediate score edge.',
    outcomes: [
      'Write and trace C function prototypes, definitions, calls, return types, and distinguish actual from formal parameters.',
      'Contrast call by value with call by reference via pointers, trace swap functions, and explain why arrays decay to pointers when passed to functions.',
      'Trace recursive functions on the call stack (activation records), count Fibonacci calls, compute Euclidean GCD and Tower of Hanoi moves (2^{n} - 1), and compare recursion with iteration.',
      'State the memory location, default value, scope, lifetime and linkage of auto, register, static and extern variables, and predict exact outputs of static local counters.',
      'Expand C preprocessor directives (#include, #define, #ifdef/#ifndef/#endif) and spot missing-parenthesis and double-evaluation macro traps.',
      'Calculate exact 1-D and 2-D array element addresses in both Row-Major Order (used by C) and Column-Major Order for zero-based and arbitrary bounds.',
      'Distinguish C string literals from char arrays, compute sizeof vs strlen accurately, choose fgets over scanf("%s"), and trace <string.h> functions and classic array/string algorithms.'
    ],
    prereq: [
      'C.1 Basics of C (tokens, data types, operators, precedence and associativity)',
      'C.2 Control flow in C (if-else, switch, for/while/do-while loops, break and continue)',
      'Basic awareness of memory addresses and pointers (& address-of and * dereference operators)'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Functions in C: prototypes, definitions, calls, parameters and return types',
      level: 1,
      blocks: [
        { t: 'p', text: 'A **function** in C is a self-contained, named block of code that performs one well-defined task and can be invoked from `main()` or from other functions. Breaking a large program into functions — called **modular programming** or **top-down decomposition** — eliminates code duplication, simplifies debugging, lets teams compile and test modules independently, and keeps memory usage structured through the call stack. Every executable C program contains at least one user-defined function: `main()`, which is the entry point called by the operating system runtime.' },
        { t: 'p', text: 'C functions fall into two broad categories. **Library (built-in) functions** are pre-written and compiled inside the C standard library; you declare them by including their header files — for example `printf()` and `scanf()` from `<stdio.h>`, `sqrt()` and `pow()` from `<math.h>`, `strlen()` and `strcmp()` from `<string.h>`, and `malloc()` from `<stdlib.h>`. **User-defined functions** are written by the programmer to solve problem-specific tasks such as computing factorials, validating input, or sorting an array.' },
        { t: 'callout', kind: 'analogy', title: 'Function as a restaurant kitchen order', text: 'Think of a **function prototype** as the printed menu item (telling you the dish name, required ingredients, and what comes back), the **function call** as placing an order with real ingredients (**actual parameters**), and the **function definition** as the kitchen recipe that receives those ingredients in its own bowls (**formal parameters**) and sends back the finished dish (**return value**).' },
        { t: 'h', text: 'The three pillars: prototype (declaration), definition and call' },
        { t: 'list', items: [
          '**Function Prototype (Declaration):** Tells the compiler the function’s **name**, **return type**, and the **number and types of its parameters** before the function is called. It ends with a semicolon (`;`), e.g. `int add(int, int);` or `int add(int a, int b);`. Parameter names are optional in a prototype, but parameter **types** are mandatory. Prototypes enable **compile-time type checking** and automatic implicit conversion of arguments.',
          '**Function Definition:** Provides the actual body inside curly braces `{ ... }`. It consists of the **function header** (`return_type name(param_list)`) with **no semicolon** after it, followed by local declarations, executable statements, and an optional `return` statement.',
          '**Function Call:** Transfers execution control from the **caller** to the **callee**, evaluating the argument expressions and copying their values into the callee’s parameters, e.g. `sum = add(x, y);`. When the callee hits `return expr;` (or reaches the closing `}` of a `void` function), control returns to the exact point immediately after the call.'
        ] },
        { t: 'code', lang: 'c', title: 'Complete anatomy of a C function: prototype, call and definition', code: '#include <stdio.h>\n\n/* 1. Function prototype (declaration) */\ndouble rect_area(double length, double width);\n\nint main(void) {\n    double l = 7.5, w = 4.0;\n    /* 2. Function call: l and w are ACTUAL parameters (arguments) */\n    double area = rect_area(l, w);\n    printf("Area = %.2f\\n", area);\n    return 0;\n}\n\n/* 3. Function definition: length and width are FORMAL parameters */\ndouble rect_area(double length, double width) {\n    return length * width;\n}' },
        { t: 'h', text: 'Actual parameters vs formal parameters' },
        { t: 'p', text: 'Examiners love testing the exact terminology between **actual parameters** (also called **arguments**) and **formal parameters** (simply **parameters**). Actual parameters appear inside the **function call** and can be constants (`add(3, 5)`), variables (`add(x, y)`), or arbitrary expressions (`add(x + 1, 2 * y)`). Formal parameters appear inside the **function definition header** and must always be simple variable declarations (never constants or expressions like `int a + 1`). Each formal parameter is a fresh local variable created in the callee’s stack frame when the function starts and destroyed when the function returns.' },
        { t: 'table', title: 'Actual parameters vs Formal parameters in C', head: ['Property', 'Actual parameters (Arguments)', 'Formal parameters (Parameters)'], rows: [
          ['Where they appear', 'In the function **call** statement', 'In the function **definition** header'],
          ['Allowed forms', 'Variables, constants, or expressions (`x + 2`, `10`)', 'Only valid variable declarations (`int n`)'],
          ['Memory allocation', 'Already exist in caller’s scope (or temporary)', 'Newly allocated in callee’s stack frame on each call'],
          ['Scope & lifetime', 'Governed by the caller', 'Local to the callee; destroyed on return']
        ] },
        { t: 'h', text: 'Return types, `void`, and the four function categories' },
        { t: 'p', text: 'Every C function has a **return type** (`int`, `float`, `double`, `char`, pointer, `struct`, or `void`). A function can return **at most one value** directly via `return` (though you can return multiple results indirectly using pointer parameters or a `struct`). If a function returns a value whose type differs from its declared return type, C implicitly converts the returned expression to the function’s declared return type — for example, returning `3.9` from an `int` function truncates it to `3`. A `void` function returns no value; it may omit `return` or use a bare `return;` to exit early. Under pre-C99 (ANSI C89), omitting a return type defaulted to `int`, and calling an undeclared function triggered the dangerous **implicit `int` rule**; **ISO C99 and C11 removed implicit `int`**, so every function must declare its return type explicitly.' },
        { t: 'table', title: 'Four standard combinations of arguments and return values', head: ['Category', 'Prototype example', 'Typical use case'], rows: [
          ['No arguments, no return value', '`void print_banner(void);`', 'Printing a fixed menu, divider or report header'],
          ['Arguments, no return value', '`void print_table(int n);`', 'Displaying formatted output that depends on input'],
          ['No arguments, return value', '`int read_positive(void);`', 'Reading and validating user input or a sensor reading'],
          ['Arguments and return value', '`int gcd(int a, int b);`', 'Pure mathematical or algorithmic computation (most reusable)']
        ] },
        { t: 'callout', kind: 'trap', title: 'Empty parentheses `f()` vs `f(void)` in C', text: 'In C (unlike C++), `int f();` means “a function taking an **unspecified** number of arguments” (disabling argument-count checking), whereas `int f(void);` explicitly means “a function taking **zero** arguments.” Always write `(void)` in C prototypes that take no parameters.' },
        { t: 'callout', kind: 'mistake', title: 'Putting a semicolon after a function definition header', text: 'Writing `int sq(int x); { return x * x; }` causes a compile-time syntax error because the semicolon terminates a prototype rather than starting a definition. Only prototypes take a trailing semicolon.' },
        { t: 'example', n: '1.1', level: 1, title: 'Implicit type conversion through prototype and return type', problem: 'Predict the exact output of the following C program:\n`int half(double x);`\n`int main(void) { printf("%d", half(9)); return 0; }`\n`int half(double x) { return x / 2; }`', recognise: 'Check argument conversion at call site (`int` -> `double`) and return conversion at `return` (`double` -> `int`).', method: 'Trace the value type at each step from `main()` into `half()` and back.', steps: [
          'In `main()`, the actual parameter `9` (`int`) is passed to `half(double x)`. Because the prototype specifies `double`, `9` is promoted to `9.0`.',
          'Inside `half()`, `x / 2` computes `9.0 / 2` = `4.5` (`double`).',
          'The return type of `half` is `int`, so `4.5` is truncated toward zero to `4` before returning.',
          '`printf("%d", 4)` prints `4`.'
        ], answer: '`4`', verify: 'Floating-point to integer conversion in C always truncates the fractional part (never rounds), so `4.5` becomes `4`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Function ke 3 hisse hote hain — **prototype** (semicolon ke saath compiler ko advance notice), **call** (jismein **actual parameters** bheje jaate hain), aur **definition** (bina semicolon ke, jismein **formal parameters** receive karte hain). C mein `return` se sirf ek value wapas aati hai, aur `f(void)` ka matlab strictly zero arguments hota hai.' }
      ]
    },
    {
      id: 't2',
      title: '2. Parameter passing: call by value, call by reference via pointers, and array decay',
      level: 1,
      blocks: [
        { t: 'p', text: 'Understanding **how arguments reach a function** is the single most important gateway to predicting C output questions. Strictly speaking, **C supports only Call by Value** at the language level: every argument expression is evaluated and a **copy** of its value is placed into the corresponding formal parameter. However, when that value is a **memory address (a pointer)**, the callee can dereference the pointer (`*p`) to read and modify the caller’s original variable directly. Textbooks and Indian competitive exams call this pointer-based pattern **Call by Reference** (more precisely, *simulated call by reference* or *call by address*).' },
        { t: 'h', text: 'Call by value vs Call by reference (using pointers)' },
        { t: 'p', text: 'In **call by value**, the caller’s variable and the callee’s formal parameter live at **two completely different memory addresses**. Any modification made to the formal parameter inside the function changes only the private copy; the caller’s original variable remains untouched. This makes call by value safe against accidental side effects, and it allows passing constants (`f(5)`) or expressions (`f(a + b)`).' },
        { t: 'p', text: 'In **call by reference** in C, the caller passes the **address** of each variable using the address-of operator `&` (e.g. `swap(&a, &b)`), and the callee declares pointer parameters (`int *x, int *y`). Inside the function, `*x` accesses the actual memory cell of `a` in `main()`, and `*y` accesses `b`. Modifying `*x` and `*y` permanently updates `a` and `b` in the caller. This technique is also how a C function effectively **returns multiple values** (such as both quotient and remainder, or both minimum and maximum of an array).' },
        { t: 'table', title: 'Call by value vs Call by reference (via pointers) in C', head: ['Feature', 'Call by Value', 'Call by Reference (Pointers)'], rows: [
          ['What is passed', 'A **copy** of the variable’s value', 'The **memory address** (`&var`) of the variable'],
          ['Formal parameter type', 'Ordinary variable (`int x`)', 'Pointer variable (`int *x`)'],
          ['Effect on caller’s variable', '**No change** to original variable', '**Modifies** original variable via `*x`'],
          ['Expressions/constants allowed?', 'Yes (`f(10)`, `f(a + b)`)', 'No — must pass a valid address (`&a`)'],
          ['Memory & speed for large structs', 'Copies entire struct (slower)', 'Copies only a 4/8-byte pointer (fast)'],
          ['Safety', 'High (caller data protected)', 'Lower unless qualified with `const`']
        ] },
        { t: 'code', lang: 'c', title: 'Why swap_val fails while swap_ref succeeds', code: '#include <stdio.h>\n\nvoid swap_val(int x, int y) {\n    int tmp = x; x = y; y = tmp; /* swaps only local copies */\n}\n\nvoid swap_ref(int *x, int *y) {\n    int tmp = *x; *x = *y; *y = tmp; /* swaps caller variables */\n}\n\nint main(void) {\n    int a = 10, b = 25;\n    swap_val(a, b);\n    printf("After swap_val: a=%d, b=%d\\n", a, b); /* 10, 25 */\n    swap_ref(&a, &b);\n    printf("After swap_ref: a=%d, b=%d\\n", a, b); /* 25, 10 */\n    return 0;\n}' },
        { t: 'callout', kind: 'analogy', title: 'Photocopy vs shared Google Doc link', text: '**Call by value** is handing your friend a **photocopy** of your notes: they can scribble on their copy all day, and your notebook stays spotless. **Call by reference** is sharing the **live edit link** (memory address): every edit they make immediately changes your original document.' },
        { t: 'h', text: 'Passing arrays to functions: array decay to pointer' },
        { t: 'p', text: 'C never copies an entire array when you pass an array name to a function — copying a 100,000-element array on every call would destroy performance. Instead, in almost every expression (including function calls), an array name **decays** automatically into a **pointer to its first element**: `arr` becomes `&arr[0]` of type `T *`. Because of this decay, the three function headers `void f(int arr[10])`, `void f(int arr[])`, and `void f(int *arr)` are **100 % identical** to the C compiler! In all three cases, `arr` inside `f` is just a pointer variable (`int *`).' },
        { t: 'p', text: 'Two crucial consequences follow immediately from array decay. First, modifying `arr[i]` inside the function **modifies the caller’s original array** (arrays behave like call by reference automatically). Second, the callee **loses the array’s length**: `sizeof(arr)` inside the function returns the size of a **pointer** (4 bytes on 32-bit, 8 bytes on 64-bit), NOT the total byte size of the array! That is why every C function receiving a 1-D array must also accept an explicit length parameter `int n` (unless the array carries a sentinel terminator like `\'\\0\'` in strings). When passing a **2-D array** `int m[3][4]`, the compiler needs the **column count** to compute row strides, so the parameter must be `int m[][4]` or `int (*m)[4]` — the first dimension may be omitted, but **every dimension after the first is mandatory**.' },
        { t: 'callout', kind: 'trap', title: 'Classic exam trap: `sizeof(arr)` inside a function', text: 'In `main()`, `int a[10]; sizeof(a)` is `10 * sizeof(int)` (e.g. `40` bytes). Inside `void fun(int a[10])`, the `10` is silently ignored by the compiler; `a` is an `int *`, so `sizeof(a)` equals `sizeof(int *)` (`4` or `8` bytes), **never** `40`!' },
        { t: 'example', n: '2.1', level: 1, title: 'Tracing mixed call by value and call by reference', problem: 'What does this C code print?\n`void mix(int x, int *y) { x = x + 5; *y = *y + x; }`\n`int main(void) { int a = 4, b = 10; mix(a, &b); printf("%d %d", a, b); return 0; }`', recognise: '`a` is passed by value (`int x`); `b` is passed by address (`int *y`).', method: 'Track `x` locally and `*y` directly inside `b`.', steps: [
          'Before call: `a = 4`, `b = 10`.',
          'Inside `mix`: local `x` starts as `4`; pointer `y` holds `&b`.',
          '`x = x + 5` updates local `x` to `9`. Caller’s `a` is STILL `4`.',
          '`*y = *y + x` computes `b = 10 + 9 = 19`. Caller’s `b` becomes `19`.',
          'After return, `printf` prints `4 19`.'
        ], answer: '`4 19`', verify: 'Only the pointer-referenced variable `b` changed; `a` kept its original value `4`.' },
        { t: 'example', n: '2.2', level: 2, title: 'Array modification and `sizeof` inside a callee', problem: 'Assume 4-byte `int` and 8-byte pointers. Predict the output:\n`void update(int a[5]) { a[2] = 99; printf("%zu ", sizeof(a)); }`\n`int main(void) { int arr[5] = {1, 2, 3, 4, 5}; update(arr); printf("%d %zu", arr[2], sizeof(arr)); return 0; }`', recognise: '`arr` decays to `int *` on call, so `a[2]` mutates `arr[2]`, while `sizeof(a)` gives pointer size.', method: 'Evaluate `sizeof` separately in `update` (pointer) and `main` (true array).', steps: [
          'In `update(arr)`, `a` receives `&arr[0]` as an `int *`.',
          '`a[2] = 99` writes `99` into `arr[2]` in `main()`.',
          '`sizeof(a)` inside `update` is `sizeof(int *)` = `8` (prints `8 `).',
          'Back in `main()`, `arr[2]` is now `99`, and `sizeof(arr)` is `5 * 4 = 20` (prints `99 20`).'
        ], answer: '`8 99 20`', verify: 'Array decay does not happen inside `sizeof(arr)` when `arr` is the actual array variable in `main()`, only after it has already decayed into a parameter `a`.' },
        { t: 'hinglish', text: '**Hinglish recap:** C mein asli mechanism hamesha **call by value** hai. Jab hum `&a` (address) bhejte hain aur `*p` se change karte hain, tab use **call by reference** kehte hain — isi se `swap(&a, &b)` kaam karta hai. Array pass karte waqt poora array copy nahi hota, balki sirf **pehla address (`&arr[0]`)** jaata hai — isliye function ke andar `arr[i]` badalne se original array badal jaata hai aur `sizeof(arr)` pointer ka size deta hai.' }
      ]
    },
    {
      id: 't3',
      title: '3. Recursion and the call stack: activation records, traces, GCD and Tower of Hanoi',
      level: 2,
      blocks: [
        { t: 'p', text: '**Recursion** is a programming technique in which a function calls itself — either **directly** (`f()` calls `f()`) or **indirectly / mutually** (`f()` calls `g()` and `g()` calls `f()`). Every valid recursive definition has two mandatory parts: a **base case** (a simple input whose answer is known immediately without making another recursive call, stopping the recursion) and a **recursive case** (which reduces the problem toward the base case and combines the sub-result). Missing a base case, or calling the function on an input that never reaches the base case, produces **infinite recursion** and crashes the program with a **stack overflow**.' },
        { t: 'h', text: 'How the call stack and activation records work' },
        { t: 'p', text: 'Every time any function is called in C, the runtime pushes a fresh block of memory called an **activation record** (or **stack frame**) onto the **call stack** (a LIFO — Last-In, First-Out — region of RAM). An activation record stores the function’s **parameters**, its **local `auto` variables**, saved CPU register state, and the **return address** (the exact instruction in the caller to resume once the callee finishes). Because each recursive call creates its own independent stack frame, `fact(4)`, `fact(3)`, `fact(2)` and `fact(1)` each have their own private copy of `n`. When `fact(1)` hits the base case and returns `1`, frames pop one by one in LIFO order — a phase called **stack unwinding**.' },
        { t: 'svg', svg: callStackSvg, title: 'Call stack growth and unwinding for fact(4)', caption: 'During recursion, frames push onto the call stack until the base case is hit; then each frame pops and multiplies its own saved n.' },
        { t: 'h', text: 'Classic recursive algorithms: Factorial, Fibonacci, GCD and Tower of Hanoi' },
        { t: 'code', lang: 'c', title: 'Four exam-essential recursive functions in C', code: '/* 1. Factorial: T(n) = O(n), Space = O(n) stack frames */\nlong long fact(int n) {\n    if (n <= 1) return 1;          /* base case */\n    return n * fact(n - 1);        /* recursive case */\n}\n\n/* 2. Fibonacci: T(n) = O(2^n) — exponential due to repeated subproblems */\nint fib(int n) {\n    if (n <= 1) return n;          /* fib(0)=0, fib(1)=1 */\n    return fib(n - 1) + fib(n - 2);\n}\n\n/* 3. Euclidean GCD: T(a,b) = O(log(min(a,b))) */\nint gcd(int a, int b) {\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\n\n/* 4. Tower of Hanoi: moves = 2^n - 1 */\nvoid hanoi(int n, char from, char aux, char to) {\n    if (n == 0) return;\n    hanoi(n - 1, from, to, aux);\n    printf("Move disk %d: %c -> %c\\n", n, from, to);\n    hanoi(n - 1, aux, from, to);\n}' },
        { t: 'p', text: 'Exams frequently test **call counts** and **move counts** on these four functions. For `fact(n)` (with base case `n <= 1`), the total number of calls for `n >= 1` is exactly `n` (and maximum stack depth is `n`). For naive recursive `fib(n)` (with `fib(0) = 0, fib(1) = 1`), the total number of calls satisfies `C(0) = 1`, `C(1) = 1`, and `C(n) = 1 + C(n - 1) + C(n - 2)`, which equals `2 * F(n + 1) - 1`! Notice how fast this explodes: `fib(5)` makes **15 calls**, and `fib(6)` makes **25 calls**, even though `fib(5)` only equals `5`. For **Tower of Hanoi** with `n` disks, the recurrence `T(n) = 2 T(n - 1) + 1` with `T(1) = 1` solves cleanly to **`2^{n} - 1` disk moves** (for example, `n = 3` needs `7` moves, `n = 4` needs `15` moves, `n = 5` needs `31` moves), while the maximum stack depth is only `O(n)`.' },
        { t: 'h', text: 'Types of recursion and Recursion vs Iteration' },
        { t: 'p', text: 'Recursion is classified into **head recursion** (recursive call happens before work), **tail recursion** (the recursive call is the very last operation — no pending computation after it returns, as in `gcd(b, a % b)` — allowing optimising compilers to reuse the same stack frame in `O(1)` space via *tail-call optimisation*), **tree recursion** (more than one recursive call per frame, as in `fib` and `hanoi`), and **indirect recursion**. Notice that `fact(n)` written as `return n * fact(n - 1);` is **NOT tail recursive** because the multiplication `n * ...` still waits after the recursive call returns.' },
        { t: 'table', title: 'Recursion vs Iteration in C', head: ['Dimension', 'Recursion', 'Iteration (Loops)'], rows: [
          ['Termination mechanism', 'Base case (`if` condition)', 'Loop condition becomes false'],
          ['Memory overhead', 'High — one stack frame per active call (`O(depth)`)', 'Low — constant `O(1)` stack space'],
          ['Execution speed', 'Slower due to function call push/pop overhead', 'Faster (simple jump instructions)'],
          ['Risk of infinite run', 'Crashes with **Stack Overflow**', 'Runs forever (infinite loop, no stack crash)'],
          ['Best suited for', 'Trees, graphs (DFS), divide-and-conquer, backtracking, Hanoi', 'Linear scans, factorial, Fibonacci, array traversal']
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Instant formulas for exam MCQs', text: 'Memorise three quick numbers: (1) **Tower of Hanoi** moves for `n` disks = `2^{n} - 1` (total calls to `hanoi` with base `n == 0` is `2^{n+1} - 1`; with base `n == 1` is `2^{n} - 1`). (2) **Naive `fib(n)`** total calls (`fib(0)=0, fib(1)=1`) = `2 * F(n + 1) - 1`, giving `1, 1, 3, 5, 9, 15, 25` for `n = 0, 1, 2, 3, 4, 5, 6`. (3) **Tail recursion** has NO pending operation after the recursive call.' },
        { t: 'example', n: '3.1', level: 1, title: 'Tracing `fact(4)` stack frames and unwinding', problem: 'Trace every call and return of `fact(4)` using `if (n <= 1) return 1; return n * fact(n - 1);`. How many stack frames exist at peak depth?', recognise: 'Linear recursion decrementing `n` by 1 until `n == 1`.', method: 'List push sequence from `n = 4` down to `1`, then unwind upward.', steps: [
          'Push `fact(4)` -> needs `4 * fact(3)`.',
          'Push `fact(3)` -> needs `3 * fact(2)`.',
          'Push `fact(2)` -> needs `2 * fact(1)`.',
          'Push `fact(1)` -> hits base case `n <= 1`, returns `1`. (Peak depth = 4 `fact` frames, plus `main` = 5 frames total).',
          'Unwind: `fact(2)` returns `2 * 1 = 2`; `fact(3)` returns `3 * 2 = 6`; `fact(4)` returns `4 * 6 = 24`.'
        ], answer: 'Return value = `24`; 4 recursive calls; peak recursion depth = `4`.', verify: '`4! = 4 * 3 * 2 * 1 = 24`.' },
        { t: 'example', n: '3.2', level: 2, title: 'Counting exact calls to `fib(5)`', problem: 'Given `int fib(int n) { if (n <= 1) return n; return fib(n-1) + fib(n-2); }`, how many total times is `fib()` invoked when `fib(5)` is called from `main()`?', recognise: 'Tree recursion with overlapping subproblems -> use `C(n) = 1 + C(n-1) + C(n-2)` with `C(0) = C(1) = 1`.', method: 'Compute `C(n)` bottom-up from `n = 0` to `n = 5`.', steps: [
          '`C(0) = 1`, `C(1) = 1`.',
          '`C(2) = 1 + C(1) + C(0) = 1 + 1 + 1 = 3`.',
          '`C(3) = 1 + C(2) + C(1) = 1 + 3 + 1 = 5`.',
          '`C(4) = 1 + C(3) + C(2) = 1 + 5 + 3 = 9`.',
          '`C(5) = 1 + C(4) + C(3) = 1 + 9 + 5 = 15`.'
        ], answer: '`15` total calls (and `fib(5)` returns `5`).', verify: 'Formula check: `2 * F(6) - 1 = 2 * 8 - 1 = 15`. Exact match!' },
        { t: 'example', n: '3.3', level: 2, title: 'Tracing Euclidean `gcd(48, 18)` and Tower of Hanoi for `n = 4`', problem: '(a) Trace `gcd(48, 18)` step by step. (b) How many disk moves does Tower of Hanoi require for `n = 4` disks and for `n = 6` disks?', recognise: '(a) Apply `gcd(a, b) = gcd(b, a % b)` until `b == 0`. (b) Apply `2^{n} - 1`.', method: 'Compute remainders sequentially for GCD; compute powers of 2 minus 1 for Hanoi.', steps: [
          '`gcd(48, 18)` -> `48 % 18 = 12` -> calls `gcd(18, 12)`.',
          '`gcd(18, 12)` -> `18 % 12 = 6` -> calls `gcd(12, 6)`.',
          '`gcd(12, 6)` -> `12 % 6 = 0` -> calls `gcd(6, 0)`.',
          '`gcd(6, 0)` hits base case `b == 0` -> returns `6` (4 calls total).',
          'Tower of Hanoi: for `n = 4`, moves = `2^{4} - 1 = 16 - 1 = 15`; for `n = 6`, moves = `2^{6} - 1 = 64 - 1 = 63`.'
        ], answer: '(a) `gcd(48, 18) = 6`; (b) `15` moves for 4 disks and `63` moves for 6 disks.', verify: '`48 = 6 * 8` and `18 = 6 * 3`, and `gcd(8, 3) = 1`, confirming `6` is the greatest common divisor.' },
        { t: 'hinglish', text: '**Hinglish recap:** Recursion mein har call apna naya **activation record (stack frame)** call stack par push karta hai. Base case na ho toh **stack overflow** ho jaata hai. Yaad rakho: `fact(n)` tail recursive nahi hai, `gcd(b, a % b)` tail recursive hai, `fib(5)` mein **15 calls** hoti hain, aur Tower of Hanoi mein **`2^{n} - 1`** moves lagte hain.' }
      ]
    },
    {
      id: 't4',
      title: '4. Storage classes in C (auto, register, static, extern): scope, lifetime, linkage and output traces',
      level: 2,
      blocks: [
        { t: 'p', text: 'Every variable and function in C has not only a data type (`int`, `char`, `double`) but also a **storage class**. A storage class specifies four crucial properties of an identifier: (1) **storage location** (stack RAM, static data/BSS segment, or CPU register), (2) **default initial value** if the programmer does not explicitly initialise it, (3) **scope** (the region of code where the name is visible — block/local, file, or program-wide), and (4) **lifetime / storage duration** (how long the variable stays alive in memory — automatic for one block invocation, or static for the entire program run). C defines **four storage-class specifiers**: `auto`, `register`, `static`, and `extern`.' },
        { t: 'svg', svg: storageMemSvg, title: 'C process memory segments and storage class mapping', caption: 'auto variables live on the Stack, register hints CPU registers, and static/extern variables live in Data (initialized) or BSS (zero-initialized).' },
        { t: 'table', title: 'Master comparison table of C storage classes (Memorise for STET/TRE/GATE)', head: ['Storage Class', 'Storage Location', 'Default Value', 'Scope', 'Lifetime', 'Linkage'], rows: [
          ['`auto` (default for locals)', 'Stack (RAM)', '**Garbage** (indeterminate)', 'Local to block `{}`', 'Till block exits', 'None'],
          ['`register`', 'CPU register (hint; may fall back to Stack)', '**Garbage** (indeterminate)', 'Local to block `{}`', 'Till block exits', 'None'],
          ['`static` (local)', 'Data / BSS segment (RAM)', '**Zero (`0`)**', 'Local to block `{}`', '**Entire program** (persists across calls)', 'None'],
          ['`static` (global / function)', 'Data / BSS segment (RAM)', '**Zero (`0`)**', 'Current source file only', '**Entire program**', '**Internal linkage**'],
          ['`extern` (global)', 'Data / BSS segment (RAM)', '**Zero (`0`)**', 'Global (across multiple `.c` files)', '**Entire program**', '**External linkage**']
        ] },
        { t: 'h', text: 'Deep dive into each storage class' },
        { t: 'list', items: [
          '**`auto`:** The default storage class for all local variables declared inside a function or block. Writing `int x;` inside `main()` is identical to `auto int x;`. Because stack memory is reused from previous calls without clearing, an uninitialised `auto` variable holds **garbage** (undefined behaviour if read). `auto` cannot be used for global variables.',
          '**`register`:** Suggests to the compiler that a heavily used local variable (such as a loop counter `register int i;`) be kept in a **CPU register** for faster access. Because CPU registers have no RAM address, **applying the unary `&` (address-of) operator to a `register` variable is a compile-time error in C** — even if the compiler ignores the hint and places it on the stack! Like `auto`, `register` is only legal for local variables and function parameters, never globals.',
          '**`static` (local vs global):** The keyword `static` has two distinct, exam-favourite roles. Inside a function, a **`static` local variable** is allocated in the Data/BSS segment, initialised **only once** (to `0` by default, or to a **constant expression** before `main()` starts), and **retains its value between consecutive calls** to that function! Outside any function, a **`static` global variable or `static` function** has **internal linkage**: it is visible everywhere in the same `.c` file (translation unit), but completely hidden from other `.c` files linked into the same program — giving C a clean encapsulation mechanism.',
          '**`extern`:** Declares (without defining/allocating new storage) that a global variable or function is **defined elsewhere** — either later in the same file or in another `.c` source file in a multi-file project. All non-`static` global variables and functions have **external linkage** by default. Writing `extern int count;` inside `file2.c` tells the compiler to link to `int count = 0;` defined in `file1.c`. Note: writing `extern int x = 5;` at file scope actually becomes a **definition** (allocating memory), and `extern` inside a block with an initialiser is a compile-time error.'
        ] },
        { t: 'code', lang: 'c', title: 'auto vs static local variable behaviour across multiple calls', code: '#include <stdio.h>\n\nvoid demo(void) {\n    auto int a = 1;    /* re-initialised to 1 on EVERY call */\n    static int s = 1;  /* initialised to 1 ONLY ONCE */\n    printf("a=%d, s=%d\\n", a, s);\n    a++;\n    s++;\n}\n\nint main(void) {\n    demo();  /* Output: a=1, s=1 */\n    demo();  /* Output: a=1, s=2 */\n    demo();  /* Output: a=1, s=3 */\n    return 0;\n}' },
        { t: 'callout', kind: 'trap', title: 'Three lethal `static` and `register` traps', text: '1. In C, a `static` variable can ONLY be initialised with a **compile-time constant** — `static int s = n;` (where `n` is a local variable or parameter) is a **compile-time error** in C (though legal in C++). 2. `static int x = 5;` does NOT reset `x` to `5` on the second call — the initialiser executes once before the function ever runs! 3. Taking `&r` of `register int r;` is ALWAYS a compile-time error in C.' },
        { t: 'callout', kind: 'recognise', title: 'How to spot a storage-class output question immediately', text: 'Whenever you see `static` inside a loop-called or **recursive** function, draw a single box OUTSIDE the call stack for that `static` variable. Every recursive call shares that **one single box**, whereas ordinary parameters (`n`) get a separate box per stack frame!' },
        { t: 'example', n: '4.1', level: 1, title: 'Predicting output of a `static` counter across 4 calls', problem: 'Predict the exact output:\n`int next(int k) { static int total = 0; total += k; return total; }`\n`int main(void) { for (int i = 1; i <= 4; i++) printf("%d ", next(i)); return 0; }`', recognise: '`total` is `static` local -> initialised to `0` once, persists across all 4 calls.', method: 'Trace `i`, `k`, and the persistent `total` on each loop iteration.', steps: [
          'Call 1 (`i = 1`): `total = 0 + 1 = 1` -> returns `1`.',
          'Call 2 (`i = 2`): `total` still holds `1` -> `total = 1 + 2 = 3` -> returns `3`.',
          'Call 3 (`i = 3`): `total` still holds `3` -> `total = 3 + 3 = 6` -> returns `6`.',
          'Call 4 (`i = 4`): `total` still holds `6` -> `total = 6 + 4 = 10` -> returns `10`.'
        ], answer: '`1 3 6 10`', verify: 'The sequence prints running triangular numbers `1, 1+2, 1+2+3, 1+2+3+4`.' },
        { t: 'example', n: '4.2', level: 3, title: 'Classic GATE/STET trap: recursive function with a `static` variable', problem: 'What does `f(5)` return?\n`int f(int n) { static int r = 0; if (n <= 0) return 1; if (n > 3) { r = n; return f(n - 2) + 2; } return f(n - 1) + r; }`', recognise: '`r` is `static`, so by the time recursion unwinds, every waiting `+ r` reads the **final** updated value of `r`, NOT the value `r` had when that frame was called!', method: 'Trace the forward calls updating `r`, then unwind using the final value of `r`.', steps: [
          '`f(5)`: `n = 5 > 3` -> sets `r = 5`; waits for `f(3) + 2`.',
          '`f(3)`: `n = 3` (not `> 3`) -> waits for `f(2) + r`.',
          '`f(2)`: waits for `f(1) + r`.',
          '`f(1)`: waits for `f(0) + r`.',
          '`f(0)`: hits base case `n <= 0` -> returns `1`. At this moment `r` is `5` (and never changes again).',
          'Unwind: `f(1) = 1 + 5 = 6`; `f(2) = 6 + 5 = 11`; `f(3) = 11 + 5 = 16`; `f(5) = 16 + 2 = 18`.'
        ], answer: '`18`', verify: 'Notice `r` was set to `5` in `f(5)` and added three times during unwinding (`f(1)`, `f(2)`, `f(3)`): `1 + 5 + 5 + 5 + 2 = 18`.' },
        { t: 'example', n: '4.3', level: 2, title: 'Scope shadowing: global, block-local and `extern`', problem: 'Predict the exact output:\n`int x = 10;`\n`int main(void) { int x = 20; { int x = 30; printf("%d ", x); } printf("%d ", x); { extern int x; printf("%d", x); } return 0; }`', recognise: 'Inner declarations shadow outer ones; `extern int x;` inside a block refers directly to the file-scope global `x`.', method: 'Resolve which `x` is visible at each `printf`.', steps: [
          'First inner block declares `int x = 30;` -> shadows `main`’s `x` -> prints `30 `.',
          'After that block ends, `main`’s `int x = 20;` is back in scope -> prints `20 `.',
          'Second inner block writes `extern int x;` -> links to global `int x = 10;` -> prints `10`.'
        ], answer: '`30 20 10`', verify: 'Block scope hides outer variables of the same name without modifying them, and `extern` reaches out to the file-scope global.' },
        { t: 'hinglish', text: '**Hinglish recap:** Chaar storage classes ko ek line mein pakdo — `auto` (stack, garbage, local), `register` (CPU register hint, `&` illegal), `static` (Data/BSS, default `0`, poora program zinda, local ho toh value yaad rakhta hai, global ho toh internal linkage), aur `extern` (doosri file ke global variable ko access karne ke liye, external linkage).' }
      ]
    },
    {
      id: 't5',
      title: '5. C preprocessor directives and macros: #include, #define, conditional compilation and pitfalls',
      level: 2,
      blocks: [
        { t: 'p', text: 'Before the C compiler ever checks syntax or generates machine code, the source file passes through a text-processing stage called the **C Preprocessor (`cpp`)**. Every preprocessor directive begins with a hash symbol **`#`** (which must be the first non-whitespace character on its line) and does **NOT end with a semicolon** (putting a `;` after `#define PI 3.14;` secretly embeds the semicolon into every expansion and breaks expressions!). The preprocessor performs pure **textual substitution**, file inclusion, and conditional stripping of code, outputting an expanded translation unit (`.i` file) for the compiler.' },
        { t: 'h', text: 'Core preprocessor directives: `#include`, `#define`, `#undef`, `#ifdef`/`#ifndef`/`#endif`' },
        { t: 'list', items: [
          '**`#include <header.h>` vs `#include "header.h"`:** Copies the entire contents of the header file verbatim at that line. Angle brackets **`<...>`** tell the preprocessor to search only the **standard system include directories** (e.g. `/usr/include`). Double quotes **`"..."`** tell it to search the **current directory** (where the `.c` file sits) first, and fall back to system directories if not found.',
          '**Object-like macros (`#define NAME value`):** Replaces every subsequent token `NAME` (outside strings and comments) with `value`, e.g. `#define PI 3.14159` or `#define MAX_SIZE 100`. Unlike `const` variables, object-like macros occupy **zero runtime memory** and have **no type**.',
          '**Function-like macros (`#define NAME(x) expr`):** Accepts parameters and expands inline at the call site without function-call stack overhead, e.g. `#define SQ(x) ((x) * (x))`. **Critical syntax rule:** there must be **NO space** between the macro name and the opening parenthesis `(` (`#define SQ (x) x*x` defines an object-like macro `SQ` expanding to `(x) x*x`!).',
          '**`#undef NAME`:** Removes a previously defined macro so it can be redefined or left undefined.',
          '**Conditional compilation (`#ifdef`, `#ifndef`, `#if`, `#elif`, `#else`, `#endif`):** Includes or excludes blocks of C code before compilation based on whether a macro is defined or evaluates to non-zero. Its #1 real-world use is **include guards** (`#ifndef HEADER_H` / `#define HEADER_H` ... `#endif`) to prevent double-inclusion errors, along with platform-specific or debug builds (`#ifdef DEBUG`).'
        ] },
        { t: 'code', lang: 'c', title: 'Include guards, conditional compilation and safe vs unsafe macros', code: '#ifndef MY_MATH_H\n#define MY_MATH_H\n\n#define PI 3.14159\n#define BAD_SQ(x)   x * x              /* DANGEROUS: missing parentheses */\n#define GOOD_SQ(x)  ((x) * (x))        /* SAFE for precedence, still evaluates x twice! */\n\n#ifdef DEBUG\n  #define LOG(msg) printf("[DEBUG] %s\\n", msg)\n#else\n  #define LOG(msg) ((void)0)\n#endif\n\n#endif /* MY_MATH_H */' },
        { t: 'h', text: 'The two famous macro pitfalls tested in every C exam' },
        { t: 'p', text: 'Because macros perform **blind text replacement** without evaluating their arguments first, two traps appear repeatedly in STET, TRE and GATE papers:' },
        { t: 'list', items: [
          '**Pitfall 1 — Missing parentheses (Operator Precedence Trap):** Suppose `#define SQ(x) x * x`. Then `SQ(2 + 3)` expands textually to `2 + 3 * 2 + 3`. By C operator precedence (`*` binds tighter than `+`), this evaluates as `2 + (3 * 2) + 3 = 11`, NOT `25`! Even if you wrap the parameter as `#define SQ(x) (x) * (x)`, an outer operator can still break it: `100 / SQ(2)` expands to `100 / (2) * (2)` = `(100 / 2) * 2 = 100`, NOT `25`! You MUST wrap **every parameter occurrence AND the entire macro body** in parentheses: `#define SQ(x) ((x) * (x))`.',
          '**Pitfall 2 — Double evaluation (Side-Effect Trap):** Even with full parentheses `#define SQ(x) ((x) * (x))`, calling `SQ(i++)` expands to `((i++) * (i++))`. Not only is `i` incremented **twice** instead of once, modifying `i` twice without an intervening sequence point invokes **undefined behaviour** in C! Similarly, `#define MAX(a, b) ((a) > (b) ? (a) : (b))` called as `MAX(x++, y++)` increments the larger variable **twice**! Never pass expressions with side effects (`++`, `--`, function calls with I/O) to function-like macros — use an `inline` function instead.'
        ] },
        { t: 'table', title: 'Function-like Macros vs C Functions', head: ['Aspect', 'Function-like Macro (`#define`)', 'C Function'], rows: [
          ['Processed by', 'Preprocessor (before compilation)', 'Compiler & Linker'],
          ['Mechanism', 'Blind textual substitution (inline)', 'Transfer of control via Call Stack'],
          ['Type checking', '**None** (works for any type)', '**Strict** compile-time type checking'],
          ['Execution speed', 'Faster (zero call/return overhead)', 'Slight push/pop overhead'],
          ['Code size', 'Larger if called in many places (code bloat)', 'Single compiled copy in Text segment'],
          ['Side effects (`x++`)', '**Dangerous** (multiple evaluation)', '**Safe** (arguments evaluated exactly once)']
        ] },
        { t: 'callout', kind: 'exam', title: 'Standard predefined macros in ANSI C', text: 'Know these built-in macros: `__FILE__` (current filename string), `__LINE__` (current line number integer), `__DATE__` (compilation date string), and `__TIME__` (compilation time string). Also remember `#` (stringizing operator — turns a macro argument into a string literal) and `##` (token-pasting operator — joins two tokens).' },
        { t: 'example', n: '5.1', level: 2, title: 'Expanding `#define SQ(x) x * x` with `SQ(2 + 3)` and `100 / SQ(2)`', problem: 'Given `#define SQ(x) x * x`, evaluate (a) `SQ(2 + 3)` and (b) `64 / SQ(4)`. Then compare with `#define GOOD_SQ(x) ((x) * (x))`.', recognise: 'Perform literal character-by-character text replacement FIRST; apply C operator precedence SECOND.', method: 'Substitute `x` verbatim without adding any mental parentheses.', steps: [
          '(a) `SQ(2 + 3)` expands to `2 + 3 * 2 + 3`.',
          'Multiplication first: `3 * 2 = 6`, so `2 + 6 + 3 = 11` (NOT `25`!).',
          '(b) `64 / SQ(4)` expands to `64 / 4 * 4`. Because `/` and `*` have equal precedence and **left-to-right** associativity, `(64 / 4) * 4 = 16 * 4 = 64` (NOT `4`!).',
          'With `GOOD_SQ(x) ((x) * (x))`: `GOOD_SQ(2 + 3)` -> `((2 + 3) * (2 + 3))` = `25`, and `64 / GOOD_SQ(4)` -> `64 / ((4) * (4))` = `64 / 16 = 4`.'
        ], answer: 'Unsafe `SQ`: (a) `11`, (b) `64`. Safe `GOOD_SQ`: (a) `25`, (b) `4`.', verify: 'Always expand the raw text before doing a single arithmetic step.' },
        { t: 'example', n: '5.2', level: 3, title: 'Double evaluation in `#define MAX(a, b)`', problem: 'Given `#define MAX(a, b) ((a) > (b) ? (a) : (b))`, predict the exact output of:\n`int x = 5, y = 8; int m = MAX(x++, y++); printf("%d %d %d", m, x, y);`', recognise: 'Ternary `?:` has a sequence point after `?`, so behaviour is well-defined — but the winning operand (`y++`) is evaluated TWICE!', method: 'Expand `MAX(x++, y++)` verbatim and trace left to right.', steps: [
          'Expansion: `int m = ((x++) > (y++) ? (x++) : (y++));`',
          'Condition `(x++) > (y++)`: compares `5 > 8` (false), then increments `x` to `6` and `y` to `9` (sequence point reached at `?`).',
          'Because the condition is false, the false branch `(y++)` executes: returns current `y` (`9`) to `m`, then increments `y` a **second time** to `10`!',
          'Final values: `m = 9`, `x = 6`, `y = 10`.'
        ], answer: '`9 6 10`', verify: 'Notice `m` is `9` (not `8`!) and `y` became `10` (incremented twice) — the exact reason side effects must never be passed to macros.' },
        { t: 'hinglish', text: '**Hinglish recap:** Preprocessor compiler se pehle sirf **copy-paste (text replacement)** karta hai — semicolon mat lagao! Exam mein `#define SQ(x) x*x` dekhte hi pehle text expand karo: `SQ(2+3)` -> `2+3*2+3 = 11` (25 nahi!). Safe macro ke liye har parameter aur poore body ko brackets mein band karo `((x)*(x))`, aur `x++` kabhi macro mein mat bhejo.' }
      ]
    },
    {
      id: 't6',
      title: '6. 1-D arrays in C: declaration, partial initialization, contiguous memory and address calculation',
      level: 1,
      blocks: [
        { t: 'p', text: 'An **array** in C is a **fixed-size, homogeneous, contiguous** collection of elements stored sequentially in RAM under a single identifier. *Homogeneous* means every element has the exact same data type (all `int`, all `float`, or all `char`). *Contiguous* means elements sit side by side in adjacent memory addresses with zero gaps between them, which is what allows **constant-time `O(1)` random access** to any element `a[i]` regardless of whether the array has 10 elements or 10 million elements. Indexing in C is always **zero-based**: an array of size `N` has valid indices from `0` to `N - 1`.' },
        { t: 'h', text: 'Declaration, initialisation rules and partial initialisation' },
        { t: 'p', text: 'A 1-D array is declared as `type name[SIZE];`, e.g. `int marks[5];`. Under ANSI C89, `SIZE` must be a compile-time positive integer constant; ISO C99 added **Variable-Length Arrays (VLAs)** like `int a[n];` for local arrays (not allowed for `static` or global arrays). Mastering C’s **initialisation rules** is essential for output questions:' },
        { t: 'list', items: [
          '**Full initialisation:** `int a[5] = {10, 20, 30, 40, 50};` assigns each element in order.',
          '**Size omitted (auto-sized):** `int a[] = {10, 20, 30};` — the compiler counts the initialisers and allocates exactly `3` elements (`sizeof(a) == 3 * sizeof(int)`).',
          '**Partial initialisation (HIGH-YIELD EXAM RULE):** If you provide **at least one** initialiser in braces `{...}` and fewer values than the array size, **C automatically zeroes ALL remaining elements** — even for local `auto` arrays! Thus `int a[5] = {10, 20, 30};` produces `{10, 20, 30, 0, 0}`, and the classic idiom **`int a[100] = {0};`** zeroes the entire 100-element array in one line.',
          '**Uninitialized array:** A local `auto` array with NO initialiser (`int a[5];`) contains **garbage** values; a global or `static` array with no initialiser (`static int a[5];`) is automatically filled with **`0`**.',
          '**Too many initialisers:** `int a[3] = {1, 2, 3, 4};` is a **compile-time error / constraint violation**.',
          '**Designated initialisers (C99):** `int a[5] = {[1] = 20, [4] = 50};` sets indices 1 and 4 and zeroes indices 0, 2, 3.'
        ] },
        { t: 'svg', svg: array1dSvg, title: 'Contiguous memory layout of int a[5] = {10, 20, 30}', caption: 'Elements occupy consecutive 4-byte cells; unlisted slots a[3] and a[4] are auto-zeroed; the array name a decays to &a[0] = 1000.' },
        { t: 'h', text: '1-D array address calculation formula' },
        { t: 'p', text: 'Because elements sit in contiguous memory cells of width **`w = sizeof(element_type)`** bytes, the exact memory address of element `A[i]` is computed in a single arithmetic step without scanning preceding elements:' },
        { t: 'p', text: '**General 1-D Address Formula:** `Address(A[i]) = Base + (i - LB) * w`, where `Base` is the starting address of the first element `A[LB]`, `LB` is the **Lower Bound** (always `0` in C, though exam numericals often specify `LB = 1` or even negative `LB = -5`), and `w` is the size of one element in bytes. In C (`LB = 0`), this simplifies to **`Base + i * w`**. Also remember that total elements in `A[LB .. UB]` = **`UB - LB + 1`**, and total memory occupied = `(UB - LB + 1) * w` bytes.' },
        { t: 'h', text: 'No array bounds checking in C and pointer equivalence' },
        { t: 'p', text: 'Unlike Java or Python, **C performs ZERO runtime array bounds checking**. Writing `a[5] = 99;` or `a[-1] = 42;` on `int a[5];` compiles cleanly without error and silently overwrites adjacent memory on the stack — causing **undefined behaviour**, silent data corruption, segmentation faults, or security exploits (**buffer overflow**). In fact, the C standard defines the subscript operator **`a[i]`** literally as **`*(a + i)`**. Because addition is commutative (`a + i == i + a`), `*(a + i) == *(i + a)`, which means **`i[a]` is 100 % legal C** and equals `a[i]` (so `2[a]` accesses `a[2]`)! However, an array name `a` is a **non-modifiable lvalue** — you cannot reassign it (`a++` or `a = b` is a **compile-time error**).' },
        { t: 'code', lang: 'c', title: '1-D array element count idiom, partial init and a[i] == i[a]', code: '#include <stdio.h>\n\nint main(void) {\n    int a[5] = {10, 20, 30}; /* a[3]=0, a[4]=0 automatically */\n    size_t n = sizeof(a) / sizeof(a[0]); /* safe element count: 5 */\n    printf("Count = %zu, a[4] = %d, 2[a] = %d\\n", n, a[4], 2[a]);\n    /* a++;  <-- COMPILE ERROR: array name is not a modifiable lvalue */\n    return 0;\n}' },
        { t: 'callout', kind: 'mistake', title: 'Common mistake: trying to copy or compare arrays with `=` or `==`', text: 'In C, `b = a;` does NOT copy array `a` into `b` (compile error), and `if (a == b)` does NOT compare their elements — it compares their **base memory addresses** (which is always false for two distinct arrays!). Always copy element-by-element in a loop (or `memcpy`) and compare element-by-element (or `memcmp`).' },
        { t: 'example', n: '6.1', level: 1, title: 'Partial initialisation and `sizeof` element count', problem: 'Given `int arr[6] = {5, 10};` on a system where `sizeof(int) == 4`, find: (a) `arr[0] + arr[3] + arr[5]`, (b) `sizeof(arr)`, and (c) `sizeof(arr) / sizeof(arr[0])`.', recognise: 'Partial brace initialisation zeroes all omitted elements (`arr[2]`..`arr[5]`).', method: 'Write out all 6 elements, then apply `sizeof`.', steps: [
          'Array contents: `arr = {5, 10, 0, 0, 0, 0}`.',
          '(a) `arr[0] + arr[3] + arr[5] = 5 + 0 + 0 = 5`.',
          '(b) `sizeof(arr) = 6 * 4 = 24` bytes.',
          '(c) `sizeof(arr) / sizeof(arr[0]) = 24 / 4 = 6` elements.'
        ], answer: '(a) `5`, (b) `24` bytes, (c) `6`.', verify: 'Even though only 2 values were listed, `arr` still occupies 6 `int`s (24 bytes) and the remaining 4 are guaranteed `0`.' },
        { t: 'example', n: '6.2', level: 2, title: '1-D array address calculation with 0-based and custom negative lower bound', problem: '(a) An `int` array `A[20]` in C (`w = 4` bytes) starts at base address `1000`. Find the address of `A[13]`. (b) A 1-D array `B[-5 .. 15]` of `double` (`w = 8` bytes) starts at base address `4000`. Find the address of `B[4]` and total memory occupied by `B`.', recognise: 'Use `Address(X[i]) = Base + (i - LB) * w` and total elements = `UB - LB + 1`.', method: 'Substitute `Base`, `i`, `LB`, and `w` carefully.', steps: [
          '(a) For C array `A`, `LB = 0`, `Base = 1000`, `w = 4`, `i = 13`: `Address(A[13]) = 1000 + (13 - 0) * 4 = 1000 + 52 = 1052`.',
          '(b) For `B[-5 .. 15]`, `LB = -5`, `UB = 15`, `Base = 4000`, `w = 8`, `i = 4`.',
          'Watch the double minus sign: `i - LB = 4 - (-5) = 9` elements before `B[4]`.',
          '`Address(B[4]) = 4000 + 9 * 8 = 4000 + 72 = 4072`.',
          'Total elements = `15 - (-5) + 1 = 21`; total memory = `21 * 8 = 168` bytes.'
        ], answer: '(a) `1052`; (b) `Address(B[4]) = 4072`, total size = `168` bytes.', verify: 'Count elements from `-5` to `4` excluding `4`: `-5, -4, -3, -2, -1, 0, 1, 2, 3` -> exactly 9 elements (`9 * 8 = 72`).' },
        { t: 'hinglish', text: '**Hinglish recap:** 1-D array lagataar (contiguous) memory mein store hota hai, isliye `a[i]` ka access **`O(1)`** hai. Partial initialisation (`int a[5] = {10, 20};`) baaki sabko automatically **`0`** bana deta hai. C array bounds check nahi karta, `a[i]` aur `i[a]` dono barabar hain, aur 1-D address formula hai: **`Base + (i - LB) * w`**.' }
      ]
    },
    {
      id: 't7',
      title: '7. 2-D arrays and multidimensional storage: row-major vs column-major order numericals',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **2-D array** in C — declared as `type A[M][N];` — is conceptually a rectangular grid (matrix) of **`M` rows** (indexed `0 .. M - 1`) and **`N` columns** (indexed `0 .. N - 1`), containing `M * N` elements in total. Formally, C defines a 2-D array as an **array of arrays**: `int A[3][4]` is an array of 3 elements, where each element is itself a 1-D array of 4 `int`s. Because physical RAM is strictly a **1-D linear sequence of bytes**, every programming language must map 2-D coordinates `(i, j)` onto a 1-D linear address using one of two storage conventions: **Row-Major Order** or **Column-Major Order**.' },
        { t: 'svg', svg: array2dSvg, title: 'Row-Major Order (C) vs Column-Major Order (Fortran/MATLAB)', caption: 'C stores every row completely before moving to the next row; Fortran and MATLAB store every column completely before moving to the next column.' },
        { t: 'h', text: 'Row-Major Order (used by C, C++, Java, Python) vs Column-Major Order' },
        { t: 'p', text: 'In **Row-Major Order (RMO)** — the layout **mandated by the C standard** — elements are stored **row by row**: all `N` elements of row `0` come first, then all `N` elements of row `1`, and so on. To reach element `A[i][j]` when rows span `L_{r} .. U_{r}` (`M = U_{r} - L_{r} + 1` rows) and columns span `L_{c} .. U_{c}` (`N = U_{c} - L_{c} + 1` columns), you skip **`(i - L_{r})` complete rows**, each containing **`N` columns**, plus **`(j - L_{c})` elements** along row `i`:' },
        { t: 'p', text: '**Row-Major Formula (General):** `Address(A[i][j]) = Base + ((i - L_{r}) * N + (j - L_{c})) * w` (where `N = U_{c} - L_{c} + 1`). For 0-based C arrays (`L_{r} = L_{c} = 0`), this simplifies to **`Base + (i * N + j) * w`**.' },
        { t: 'p', text: 'In **Column-Major Order (CMO)** — used by Fortran, MATLAB, R and Julia, and routinely paired with Row-Major in Bihar STET/TRE/GATE numericals — elements are stored **column by column**: all `M` elements of column `0` come first, then column `1`, and so on. To reach `A[i][j]`, you skip **`(j - L_{c})` complete columns**, each containing **`M` rows**, plus **`(i - L_{r})` elements** down column `j`:' },
        { t: 'p', text: '**Column-Major Formula (General):** `Address(A[i][j]) = Base + ((j - L_{c}) * M + (i - L_{r})) * w` (where `M = U_{r} - L_{r} + 1`). For 0-based arrays, this simplifies to **`Base + (j * M + i) * w`**.' },
        { t: 'table', title: 'Row-Major vs Column-Major quick reference', head: ['Property', 'Row-Major Order (RMO)', 'Column-Major Order (CMO)'], rows: [
          ['Languages', '**C, C++, Java, Python (NumPy default), Pascal**', 'Fortran, MATLAB, R, Julia'],
          ['Memory sequence', 'Row 0, then Row 1, ..., Row `M - 1`', 'Col 0, then Col 1, ..., Col `N - 1`'],
          ['Which dimension multiplies the outer offset?', '**`N` (number of columns)** multiplies `(i - L_{r})`', '**`M` (number of rows)** multiplies `(j - L_{c})`'],
          ['0-based formula', '`Base + (i * N + j) * w`', '`Base + (j * M + i) * w`'],
          ['Cache-friendly traversal in C', 'Outer loop over rows `i`, inner loop over columns `j` (fast!)', 'Outer loop over `j`, inner loop over `i` (slow in C due to cache misses)']
        ] },
        { t: 'h', text: '2-D initialisation rules, pointer equivalence and 3-D arrays' },
        { t: 'p', text: 'In C, you may initialise a 2-D array either with nested braces `int m[2][3] = {{1, 2, 3}, {4, 5, 6}};` or flat braces `int m[2][3] = {1, 2, 3, 4, 5, 6};` (which fills row-by-row). You may omit ONLY the **first (row) dimension** during initialisation (`int m[][3] = {1, 2, 3, 4};` -> allocates 2 rows, padding the missing two elements of row 1 with `0`s); omitting the column dimension (`int m[2][] = ...`) is a **compile-time error** because the compiler needs `N` to compute `i * N + j`. In pointer arithmetic, **`A[i][j]` is equivalent to `*(*(A + i) + j)`**. For a 3-D array `A[D_{1}][D_{2}][D_{3}]` in C (0-based row-major), `Address(A[i][j][k]) = Base + ((i * D_{2} + j) * D_{3} + k) * w`.' },
        { t: 'code', lang: 'c', title: '2-D array initialisation, row-major traversal and passing to a function', code: '#include <stdio.h>\n\n/* Column dimension (3) is MANDATORY in parameter list */\nint sum_matrix(int rows, int m[][3]) {\n    int total = 0;\n    for (int i = 0; i < rows; i++)        /* row-major: cache friendly! */\n        for (int j = 0; j < 3; j++)\n            total += m[i][j];\n    return total;\n}\n\nint main(void) {\n    int mat[][3] = {{1, 2, 3}, {4, 5}}; /* mat[1][2] is auto-zeroed to 0 */\n    printf("Sum = %d\\n", sum_matrix(2, mat)); /* 1+2+3+4+5+0 = 15 */\n    return 0;\n}' },
        { t: 'callout', kind: 'shortcut', title: 'Never confuse `M` and `N` in the exam hall', text: 'Use the **"Row needs Columns"** rule: in **Row-Major**, jumping down 1 row skips an entire row of **`N` columns**, so multiply the row offset `(i - L_{r})` by **`N`**. In **Column-Major**, jumping right 1 column skips an entire column of **`M` rows**, so multiply the column offset `(j - L_{c})` by **`M`**.' },
        { t: 'example', n: '7.1', level: 2, title: 'Row-Major address in a 0-based C 2-D array', problem: 'A C array `int A[5][6];` is stored in memory starting at base address `2000`. Each `int` takes `4` bytes. Find the exact address of `A[3][4]` in Row-Major Order (C’s native layout) and in Column-Major Order.', recognise: '0-based C array -> `L_{r} = 0, L_{c} = 0, M = 5` rows, `N = 6` columns, `w = 4`, `Base = 2000`, target `(i, j) = (3, 4)`.', method: 'Apply `Base + (i * N + j) * w` for RMO and `Base + (j * M + i) * w` for CMO.', steps: [
          '**Row-Major (C):** `offset = i * N + j = 3 * 6 + 4 = 18 + 4 = 22` elements.',
          '`Address_{RMO}(A[3][4]) = 2000 + 22 * 4 = 2000 + 88 = 2088`.',
          '**Column-Major:** `offset = j * M + i = 4 * 5 + 3 = 20 + 3 = 23` elements.',
          '`Address_{CMO}(A[3][4]) = 2000 + 23 * 4 = 2000 + 92 = 2092`.'
        ], answer: 'Row-Major (C): `2088`; Column-Major: `2092`.', verify: 'In RMO, rows 0, 1, 2 hold `3 * 6 = 18` elements, plus 4 elements (`j = 0, 1, 2, 3`) in row 3 = 22 elements before `A[3][4]`. `22 * 4 = 88` bytes.' },
        { t: 'example', n: '7.2', level: 3, title: '2-D Row-Major vs Column-Major with 1-based / custom bounds', problem: 'A 2-D array `A[1..10][1..20]` stores elements of size `w = 2` bytes starting at `Base = 500`. Find `Address(A[6][8])` in (a) Row-Major Order and (b) Column-Major Order.', recognise: 'Custom bounds: `L_{r} = 1, U_{r} = 10 -> M = 10` rows; `L_{c} = 1, U_{c} = 20 -> N = 20` columns; `i = 6, j = 8`.', method: 'Compute `i - L_{r} = 5` and `j - L_{c} = 7`, then plug into general RMO and CMO formulas.', steps: [
          'Row count `M = 10 - 1 + 1 = 10`; column count `N = 20 - 1 + 1 = 20`.',
          'Offsets: `i - L_{r} = 6 - 1 = 5`; `j - L_{c} = 8 - 1 = 7`.',
          '(a) **Row-Major:** `500 + (5 * 20 + 7) * 2 = 500 + (100 + 7) * 2 = 500 + 214 = 714`.',
          '(b) **Column-Major:** `500 + (7 * 10 + 5) * 2 = 500 + (70 + 5) * 2 = 500 + 150 = 650`.'
        ], answer: '(a) Row-Major = `714`; (b) Column-Major = `650`.', verify: 'Notice total elements = `10 * 20 = 200` (`400` bytes, addresses `500..898`), and both `714` and `650` lie cleanly inside that range.' },
        { t: 'hinglish', text: '**Hinglish recap:** C hamesha **Row-Major Order** use karta hai (pehle poori Row 0, phir Row 1). Bas ek golden rule yaad rakho: **Row-Major mein `(i - L_{r})` ko columns `N` se multiply karo**, aur **Column-Major mein `(j - L_{c})` ko rows `M` se multiply karo**. 2-D array function ko pass karte waqt column size likhna compulsory hai (`int m[][4]`).' }
      ]
    },
    {
      id: 't8',
      title: '8. Strings in C: null-terminated char arrays, literals vs arrays, sizeof vs strlen and safe input',
      level: 2,
      blocks: [
        { t: 'p', text: 'Unlike Python, Java or C++, **C has no built-in `string` data type**. Instead, a **C string** is simply a **1-D array of `char`** terminated by a special sentinel byte called the **null character `\'\\0\'`** (whose ASCII integer value is **`0`**). Every standard string function (`printf("%s")`, `strlen`, `strcpy`, `strcmp`) walks forward one byte at a time from the starting address until it encounters the first `\'\\0\'`. Because of this extra terminator, storing a string of `n` visible characters always requires an array of **at least `n + 1` bytes**! Forgetting that `+ 1` is one of the most notorious bugs in C programming.' },
        { t: 'svg', svg: stringMemSvg, title: 'Null-terminated string char s[8] = "BIHAR" in memory', caption: 'strlen(s) counts characters strictly before the first null terminator (5); sizeof(s) returns the full allocated array size (8 bytes).' },
        { t: 'h', text: 'Four ways to declare a string — and the critical Literal vs Array distinction' },
        { t: 'p', text: 'Look closely at how C treats string initialisations:' },
        { t: 'list', items: [
          '**`char s1[] = "BIHAR";`** — Compiler creates a **modifiable char array** on the stack of size **`6` bytes** (`\'B\', \'I\', \'H\', \'A\', \'R\', \'\\0\'`). Modifying `s1[0] = \'V\';` is 100 % legal.',
          '**`char s2[10] = "BIHAR";`** — Modifiable char array of size **`10` bytes**; indices `0..4` hold `"BIHAR"`, index `5` holds `\'\\0\'`, and indices `6..9` are auto-zeroed to `\'\\0\'`.',
          '**`char s3[] = {\'B\', \'I\', \'H\', \'A\', \'R\'};`** — **TRAP!** Without `\'\\0\'` at the end, `s3` is merely a 5-byte `char` array, **NOT a valid C string**! Passing `s3` to `printf("%s", s3)` or `strlen(s3)` reads past the array boundary looking for a zero byte -> **undefined behaviour**.',
          '**`char *p = "BIHAR";`** — Creates a **pointer `p`** pointing to a **string literal** stored in **read-only memory** (the `.rodata` / Text segment). Writing `p[0] = \'V\';` invokes **undefined behaviour** (typically a **Segmentation Fault** crash)! Always declare pointers to string literals as `const char *p = "BIHAR";`. Furthermore, `sizeof(p)` returns the size of the **pointer** (4 or 8 bytes), NOT `6`!'
        ] },
        { t: 'table', title: '`sizeof` vs `strlen` and `char s[]` vs `char *p`', head: ['Declaration', 'Memory location', 'Modifiable (`x[0] = \'A\'`)?', '`sizeof(x)` (64-bit)', '`strlen(x)`'], rows: [
          ['`char s1[] = "PATNA";`', 'Stack (array copy)', '**Yes**', '**`6`** (5 chars + `\'\\0\'`)', '**`5`**'],
          ['`char s2[12] = "PATNA";`', 'Stack (array copy)', '**Yes**', '**`12`** (full capacity)', '**`5`**'],
          ['`char *p = "PATNA";`', 'Pointer on Stack -> literal in Read-Only memory', '**No (UB / crash!)**', '**`8`** (pointer size; `4` on 32-bit)', '**`5`**'],
          ['`char s3[] = "PA\\0TNA";`', 'Stack (array copy)', '**Yes**', '**`7`** (includes embedded `\\0` + trailing `\\0`)', '**`2`** (stops at first `\\0`!)']
        ] },
        { t: 'h', text: 'Reading strings safely: `scanf("%s")` vs `gets()` vs `fgets()`' },
        { t: 'p', text: 'Reading text from `stdin` is full of classic exam traps:' },
        { t: 'list', items: [
          '**`scanf("%s", str)`:** Automatically skips leading whitespace, then **stops reading at the very first whitespace character** (space, tab, or newline). So if the user types `Bihar Exam`, `scanf("%s", str)` reads only `"Bihar"`! Also notice **no `&`** is used before `str` because `str` already decays to `&str[0]`. Worse, bare `%s` has no length limit and risks buffer overflow unless bounded like `scanf("%19s", str)`.',
          '**`gets(str)`:** Reads an entire line including spaces, **never checks buffer size**, and was so dangerous (source of countless buffer-overflow exploits) that **ISO C11 permanently removed `gets()` from the C standard library**! Never use `gets()` in new code.',
          '**`fgets(str, sizeof(str), stdin)`:** The **recommended, safe standard way** to read a full line with spaces in C. It reads at most `sizeof(str) - 1` characters, always appends `\'\\0\'`, and prevents buffer overflow. One quirk to remember: if the line fits, `fgets()` **retains the trailing `\'\\n\'`** inside `str` (which you can strip cleanly with `str[strcspn(str, "\\n")] = \'\\0\';`).'
        ] },
        { t: 'code', lang: 'c', title: 'Safe multi-word string input with fgets and stripping newline', code: '#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char city[30];\n    printf("Enter city name: ");\n    if (fgets(city, sizeof(city), stdin) != NULL) {\n        city[strcspn(city, "\\n")] = \'\\0\'; /* remove trailing newline */\n        printf("City: %s (len=%zu, cap=%zu)\\n", city, strlen(city), sizeof(city));\n    }\n    return 0;\n}' },
        { t: 'callout', kind: 'trap', title: 'Embedded `\'\\0\'` and `\'0\'` vs `\'\\0\'`', text: 'Do NOT confuse the **digit character `\'0\'`** (ASCII **`48`**) with the **null character `\'\\0\'`** (ASCII **`0`**)! Also, if a string contains an embedded null byte like `"AB\\0CD"`, `strlen()` returns **`2`** (it stops at the very first `\'\\0\'`), whereas `sizeof("AB\\0CD")` returns **`6`** (`A, B, \\0, C, D, \\0`).' },
        { t: 'example', n: '8.1', level: 2, title: '`sizeof` vs `strlen` across char arrays, literals and embedded nulls', problem: 'On a 64-bit machine (`sizeof(char *) == 8`), predict the exact output:\n`char s1[10] = "PATNA";`\n`char s2[] = "PATNA";`\n`char *p = "PATNA";`\n`char s3[] = "BI\\0HAR";`\n`printf("%zu %zu | %zu %zu | %zu %zu | %zu %zu", sizeof(s1), strlen(s1), sizeof(s2), strlen(s2), sizeof(p), strlen(p), sizeof(s3), strlen(s3));`', recognise: '`sizeof` is a compile-time operator returning total allocated bytes; `strlen` is a runtime function counting bytes before the first `\'\\0\'`.', method: 'Evaluate each `(sizeof, strlen)` pair carefully.', steps: [
          '`s1[10] = "PATNA"`: array capacity = `10`; characters before `\\0` = `5` (`P,A,T,N,A`) -> `10 5`.',
          '`s2[] = "PATNA"`: compiler sizes array to `5 + 1 = 6` bytes; `strlen(s2) = 5` -> `6 5`.',
          '`char *p = "PATNA"`: `p` is a pointer, so `sizeof(p) = 8` (64-bit); `strlen(p) = 5` -> `8 5`.',
          '`s3[] = "BI\\0HAR"`: total bytes = `B, I, \\0, H, A, R, \\0` = `7` bytes; `strlen(s3)` stops at index 2 (`\\0`), returning `2` -> `7 2`.'
        ], answer: '`10 5 | 6 5 | 8 5 | 7 2`', verify: 'Notice `sizeof` never scans for `\\0`, whereas `strlen` ALWAYS stops at the first `\\0`.' },
        { t: 'hinglish', text: '**Hinglish recap:** C mein string sirf `\'\\0\'` (ASCII `0`) par khatam hone wala `char` array hai — `n` letters ke liye **`n + 1`** bytes chahiye. **`strlen`** compile-time nahi balki runtime par `\'\\0\'` se pehle ke characters ginta hai; **`sizeof`** compile-time par poora allocated size deta hai. Spaces ke saath input lene ke liye `scanf("%s")` nahi balki **`fgets()`** use karo (`gets()` C11 mein band ho chuka hai).' }
      ]
    },
    {
      id: 't9',
      title: '9. Standard <string.h> functions and classic C array/string programs',
      level: 3,
      blocks: [
        { t: 'p', text: 'Because C arrays cannot be assigned (`s1 = s2`), concatenated (`s1 + s2`), or compared (`s1 == s2`) using built-in operators, the header **`<string.h>`** supplies a standard toolkit of string manipulation functions. Every C competitive exam tests their exact **parameter order**, **return types**, **bounded (`n`) variants**, and especially the exact **sign semantics of `strcmp()`**.' },
        { t: 'table', title: 'Master reference of `<string.h>` library functions', head: ['Function', 'Prototype / Signature', 'Behaviour & Return Value', 'Exam Trap / Note'], rows: [
          ['`strlen`', '`size_t strlen(const char *s)`', 'Returns number of chars before `\'\\0\'` (`O(n)`)', 'Does NOT count `\'\\0\'`; returns unsigned `size_t`'],
          ['`strcpy`', '`char *strcpy(char *dst, const char *src)`', 'Copies `src` (including `\'\\0\'`) into `dst`; returns `dst`', 'Destination is **1st** arg! No bounds check (overflow risk)'],
          ['`strncpy`', '`char *strncpy(char *dst, const char *src, size_t n)`', 'Copies at most `n` chars from `src` to `dst`', '**Trap:** Does NOT null-terminate `dst` if `strlen(src) >= n`!'],
          ['`strcat`', '`char *strcat(char *dst, const char *src)`', 'Appends `src` to the end of `dst` (overwriting `dst`’s `\'\\0\'`)', '`dst` must have room for `strlen(dst) + strlen(src) + 1`'],
          ['`strncat`', '`char *strncat(char *dst, const char *src, size_t n)`', 'Appends at most `n` chars of `src` and ALWAYS adds `\'\\0\'`', 'Safer than `strncpy`; always null-terminates'],
          ['`strcmp`', '`int strcmp(const char *s1, const char *s2)`', 'Lexicographical (ASCII) comparison: **`0`** if equal, **`< 0`** if `s1 < s2`, **`> 0`** if `s1 > s2`', '**#1 Trap:** Equal strings return **`0` (false!)**, so check `strcmp(a, b) == 0`!'],
          ['`strncmp`', '`int strncmp(const char *s1, const char *s2, size_t n)`', 'Compares at most the first `n` characters of `s1` and `s2`', 'Ideal for prefix matching (`strncmp(url, "https", 5) == 0`)'],
          ['`strchr`', '`char *strchr(const char *s, int c)`', 'Returns pointer to **first** occurrence of char `c` in `s`, or `NULL`', '`strrchr` finds the **last** occurrence'],
          ['`strstr`', '`char *strstr(const char *hay, const char *ndl)`', 'Returns pointer to **first** occurrence of substring `ndl` in `hay`, or `NULL`', 'Returns `hay` itself if `ndl` is `""`']
        ] },
        { t: 'h', text: 'Understanding `strcmp()` return signs accurately' },
        { t: 'p', text: '`strcmp(s1, s2)` compares characters at index `0, 1, 2, ...` as `unsigned char` ASCII values until either a mismatch is found or both strings reach `\'\\0\'`. At the first differing index `k`, it returns a value with the sign of **`(unsigned char)s1[k] - (unsigned char)s2[k]`**. Specifically: `strcmp("apple", "apple") == 0`; `strcmp("apple", "banana") < 0` (since `\'a\'` (97) `< \'b\'` (98)); `strcmp("Apple", "apple") < 0` (since uppercase `\'A\'` (65) `<` lowercase `\'a\'` (97)!); and `strcmp("cat", "cater") < 0` (since `\'\\0\'` (0) `< \'e\'` (101)). Always write **`if (strcmp(a, b) == 0)`** to test equality — writing `if (strcmp(a, b))` executes the `if` body when the strings are **NOT equal**!' },
        { t: 'h', text: 'Four classic C programs asked in theory and coding exams' },
        { t: 'code', lang: 'c', title: '1. In-place string reverse and Palindrome check (without strrev)', code: '#include <stdio.h>\n#include <string.h>\n\nvoid reverse_str(char s[]) {\n    int i = 0, j = (int)strlen(s) - 1;\n    while (i < j) {\n        char tmp = s[i]; s[i] = s[j]; s[j] = tmp;\n        i++; j--;\n    }\n}\n\nint is_palindrome(const char s[]) {\n    int i = 0, j = (int)strlen(s) - 1;\n    while (i < j) {\n        if (s[i] != s[j]) return 0;\n        i++; j--;\n    }\n    return 1;\n}' },
        { t: 'code', lang: 'c', title: '2. Matrix multiplication C[m][p] = A[m][n] * B[n][p] (O(m*n*p))', code: 'void mat_mul(int m, int n, int p, int A[][10], int B[][10], int C[][10]) {\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < p; j++) {\n            C[i][j] = 0; /* MUST initialise accumulator to 0! */\n            for (int k = 0; k < n; k++)\n                C[i][j] += A[i][k] * B[k][j];\n        }\n    }\n}' },
        { t: 'code', lang: 'c', title: '3. Linear Search O(n) vs Binary Search O(log n) on a sorted array', code: '/* Linear search: works on unsorted or sorted arrays; O(n) worst case */\nint linear_search(const int a[], int n, int key) {\n    for (int i = 0; i < n; i++)\n        if (a[i] == key) return i;\n    return -1;\n}\n\n/* Binary search: REQUIRES sorted array; O(log n) worst case */\nint binary_search(const int a[], int n, int key) {\n    int low = 0, high = n - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2; /* avoids (low+high) overflow */\n        if (a[mid] == key) return mid;\n        else if (a[mid] < key) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}' },
        { t: 'callout', kind: 'exam', title: 'Why `strrev()` is NOT standard ANSI C', text: '`strrev()` and `strcmpi()` are non-standard Microsoft/Turbo C extensions — they are **NOT** part of ISO `<string.h>`! In exams, know how to write two-pointer in-place reversal (`i = 0, j = len - 1; while (i < j) swap`). Also remember matrix multiplication `A(m x n) * B(n x p)` is only valid when **columns of A == rows of B** (`n`), producing an `m x p` matrix in `m * n * p` scalar multiplications.' },
        { t: 'example', n: '9.1', level: 2, title: 'Tracing `<string.h>` functions: `strcpy`, `strcat`, `strcmp`, `strchr`, `strstr`', problem: 'Predict the exact output of:\n`char a[20] = "Bihar"; char b[20] = "Patna";`\n`printf("%d ", strcmp("Cat", "cat") < 0);`\n`strcat(a, "2027"); printf("%s ", a);`\n`char *p = strchr(b, \'t\'); printf("%s ", p);`\n`char *q = strstr(a, "har"); printf("%ld", q - a);`', recognise: 'Check ASCII ordering (`\'C\'` = 67 vs `\'c\'` = 99), in-place `strcat`, and pointer arithmetic on `strchr`/`strstr`.', method: 'Evaluate each statement sequentially.', steps: [
          '`strcmp("Cat", "cat")`: `\'C\'` (67) `< \'c\'` (99), so `strcmp` returns a negative value -> `strcmp(...) < 0` is `1` (true). Prints `1 `.',
          '`strcat(a, "2027")` appends `"2027"` to `"Bihar"`, making `a` = `"Bihar2027"`. Prints `Bihar2027 `.',
          '`strchr("Patna", \'t\')` returns a pointer to index `2` (`\'t\'`), so printing `%s` from `p` prints `"tna"`. Prints `tna `.',
          '`strstr("Bihar2027", "har")` returns a pointer to index `2` (`&a[2]`). Pointer subtraction `q - a` = `2`. Prints `2`.'
        ], answer: '`1 Bihar2027 tna 2`', verify: 'In `"Bihar2027"`, index 0=`B`, 1=`i`, 2=`h` -> `"har"` starts at index `2`.' },
        { t: 'example', n: '9.2', level: 2, title: 'Binary search trace and 2x2 matrix multiplication count', problem: '(a) Trace `binary_search` on `a = {4, 11, 17, 25, 33, 42, 58}` (`n = 7`) searching for `key = 42`. How many comparisons are made? (b) How many scalar multiplications are required to multiply a `3 x 4` matrix by a `4 x 5` matrix?', recognise: '(a) Track `low`, `high`, `mid = low + (high - low)/2`. (b) For `A(m x n) * B(n x p)`, multiplications = `m * n * p`.', method: 'Step through the `while (low <= high)` loop and apply the multiplication formula.', steps: [
          '(a) Initial: `low = 0, high = 6` -> `mid = 3`, `a[3] = 25 < 42` -> `low = 4` (Comparison 1).',
          'Step 2: `low = 4, high = 6` -> `mid = 5`, `a[5] = 42 == 42` -> **Found at index `5`** (Comparison 2).',
          '(b) `m = 3, n = 4, p = 5`: result has dimension `3 x 5` (`15` entries), and each entry does `n = 4` multiplications -> `3 * 4 * 5 = 60` scalar multiplications.'
        ], answer: '(a) Found at index `5` in `2` comparisons; (b) `60` scalar multiplications (result size `3 x 5`).', verify: 'Linear search would have needed `6` comparisons to reach index `5`, whereas binary search needed only `2`.' },
        { t: 'hinglish', text: '**Hinglish recap:** `<string.h>` mein 3 sabse zaroori baatein yaad rakho: (1) `strcpy(dst, src)` aur `strcat(dst, src)` mein **destination hamesha pehla argument** hota hai; (2) `strcmp(a, b) == 0` ka matlab strings **equal** hain (kabhi `if (strcmp(a, b))` mat likhna!); (3) uppercase letters (`A=65`) lowercase (`a=97`) se chhote hote hain. Binary search sirf **sorted array** par `O(log n)` mein chalta hai.' }
      ]
    },
    {
      id: 't10',
      title: '10. Exam facts, common traps and high-yield revision strategy for C.3 and C.4',
      level: 3,
      blocks: [
        { t: 'p', text: 'In Bihar STET Paper II (Computer Science), BPSC TRE Higher Secondary CS, and GATE CS, questions from C.3 and C.4 rarely ask vague definitions — they test **surgical precision** on a small, repeatable set of language rules. Half the marks go to **output-prediction snippets** (usually 5 to 10 lines of C testing `static`, recursion, call-by-value/reference, or `#define` macros), and the other half go to **array address arithmetic** and **string traps** (`sizeof` vs `strlen`, `strcmp == 0`, null-terminator space).' },
        { t: 'h', text: 'Top 10 exam traps to check before marking any MCQ' },
        { t: 'table', title: 'High-frequency C.3 & C.4 exam traps and the exact fix', head: ['Trap in Question', 'What students wrongly pick', 'Exact C Rule (Correct Answer)'], rows: [
          ['`static int x = 5;` called 3 times', 'Resets `x = 5` on every call', 'Initialised **once** before `main()`; persists across all calls'],
          ['`register int i; printf("%p", &i);`', 'Prints stack address', '**Compile-time error** (`&` forbidden on `register`)'],
          ['`#define SQ(x) x*x` -> `SQ(2+3)`', '`25`', 'Textually `2 + 3 * 2 + 3` = **`11`**'],
          ['`100 / SQ(2)` with `(x)*(x)`', '`25`', 'Textually `100 / (2) * (2)` = **`100`** (needs outer parens!)'],
          ['`void f(int a[10]) { sizeof(a); }`', '`40`', 'Array decays to `int *` -> **`sizeof(int *)`** (4 or 8)'],
          ['`int a[5] = {1, 2};` -> `a[4]`', 'Garbage', 'Partial init zeroes the rest -> **`0`**'],
          ['`int A[4][5]` Row-Major `A[2][3]`', 'Using `i * M + j` (`2*4+3`)', 'RMO multiplies row by **`N` (columns)**: `2 * 5 + 3 = 13`'],
          ['`char s[] = "ABC";` `sizeof` vs `strlen`', 'Both `3`', '`sizeof(s) = 4` (includes `\\0`), `strlen(s) = 3`'],
          ['`if (strcmp("hi", "hi"))`', 'Enters `if` block', '`strcmp` returns **`0`** on match -> condition is **FALSE**!'],
          ['`char *p = "hi"; p[0] = \'H\';`', 'Changes string to `"Hi"`', '**Undefined behaviour / crash** (string literal is read-only)']
        ] },
        { t: 'h', text: 'Five-step diagnostic checklist for solving C output MCQs in 45 seconds' },
        { t: 'list', items: [
          '**Step 1 — Expand all `#define` macros FIRST:** Literally rewrite the line with raw text substitution before reading any C code. Never add mental parentheses that are not in the `#define`.',
          '**Step 2 — Check storage classes and draw two memory zones:** Put `static` and global variables in a persistent **Data/BSS box** (default `0`, initialised once). Put `auto` variables and parameters inside **per-call Stack boxes** (fresh copy per call, default garbage).',
          '**Step 3 — Check parameter passing:** If the parameter is `int x` (no `*`), the caller’s variable CANNOT change. If it is `int *x` or an array `int a[]`, writes to `*x` or `a[i]` mutate the caller immediately.',
          '**Step 4 — Trace recursion top-down, unwind bottom-up:** Write one row per stack frame with its own `n`, hit the base case, and check whether any `static` variable was modified during the downward descent before unwinding.',
          '**Step 5 — Verify string/array boundaries:** Always add `+ 1` for `\'\\0\'` when computing `sizeof` on a string literal or `char s[] = "..."`, and stop `strlen` at the **first** `\'\\0\'`.'
        ] },
        { t: 'callout', kind: 'exam', title: '48-hour revision plan before the exam', text: 'Spend 15 minutes reviewing the **Storage Class Master Table** (Topic 4), 15 minutes drilling 3 **Row-Major vs Column-Major** numericals with both 0-based and 1-based bounds (Topic 7), 15 minutes tracing 2 **`static`-in-recursion** and 2 **macro-expansion** snippets (Topics 4 & 5), and 15 minutes revising the **`<string.h>` table** and the 18 flashcards below.' },
        { t: 'callout', kind: 'recognise', title: 'Quick pattern recognition for Bihar STET & BPSC TRE', text: 'When a question asks: (a) "Which storage class preserves value across function calls?" -> **`static`**; (b) "Which storage class shares a global across files?" -> **`extern`**; (c) "Which storage order does C use for 2-D arrays?" -> **Row-Major Order**; (d) "Moves for Tower of Hanoi with `n` disks?" -> **`2^{n} - 1`**; (e) "Which function safely reads a line with spaces?" -> **`fgets()`**.' },
        { t: 'hinglish', text: '**Hinglish recap:** Exam hall mein C.3 aur C.4 ke sawal full marks dilate hain agar aap 4 cheezein dhyan rakho: (1) Macro ko pehle **blind text expand** karo, (2) `static` variable ko stack ke bahar ek **permanent box** mein rakho, (3) 2-D Row-Major mein **`i * N + j`** (columns se multiply) lagao, aur (4) `strcmp == 0` matlab **barabar** aur `sizeof` mein `\'\\0\'` bhi gina jaata hai!' }
      ]
    }
  ],
  summary: {
    points: [
      'A C function has three parts: prototype (declaration ending in `;`), definition (header + body `{}` with no `;`), and call. Actual parameters (arguments) appear in the call; formal parameters appear in the definition.',
      'C passes all arguments by value; call by reference is simulated by passing pointers (`&a`) and dereferencing (`*p`). Arrays automatically decay to pointers to their first element (`&arr[0]`), so callees can modify the original array and `sizeof(arr)` inside a function gives pointer size.',
      'Recursion pushes an activation record (stack frame) per active call onto the call stack (LIFO) until the base case triggers unwinding. Tower of Hanoi takes `2^{n} - 1` moves; naive `fib(n)` takes `2 * F(n + 1) - 1` calls (`fib(5)` = 15 calls).',
      'Storage classes: `auto` (stack, garbage, block scope/lifetime), `register` (CPU register hint, `&` illegal), `static` (Data/BSS, default 0, entire program lifetime; local preserves value across calls, global gives internal linkage), `extern` (shares globals across files, external linkage).',
      'The C preprocessor (`#include`, `#define`, `#ifdef`/`#ifndef`/`#endif`) performs blind text substitution before compilation. Wrap both parameters and body in parentheses (`#define SQ(x) ((x)*(x))`) and never pass side-effect expressions like `i++` to macros.',
      '1-D arrays sit in contiguous memory with 0-based indexing and NO bounds checking in C. Partial brace initialisation zeroes all omitted elements. Address formula: `Base + (i - LB) * w`.',
      'C stores 2-D arrays in Row-Major Order: `Base + ((i - L_{r}) * N + (j - L_{c})) * w` (0-based: `Base + (i * N + j) * w`). Column-Major Order uses `Base + ((j - L_{c}) * M + (i - L_{r})) * w`.',
      'C strings are null-terminated (`\'\\0\'`, ASCII 0) `char` arrays requiring `n + 1` bytes. `strlen` counts characters before the first `\'\\0\'`; `sizeof` gives full allocated bytes. Use `fgets()` (never `gets()`) for multi-word input.',
      'In `<string.h>`, `strcpy`/`strcat` take destination first, `strncpy` may omit `\'\\0\'`, and `strcmp(a, b)` returns `0` when strings are equal (`< 0` if `a < b`, `> 0` if `a > b` by ASCII).'
    ],
    terms: [
      ['Function Prototype', 'Declaration specifying a function’s return type, name and parameter types before its call.'],
      ['Actual vs Formal Parameter', 'Argument passed in a function call versus local variable declared in the function header.'],
      ['Array Decay', 'Automatic conversion of an array expression into a pointer to its first element (`&arr[0]`).'],
      ['Activation Record', 'Stack frame pushed onto the call stack for each active function call (params, locals, return address).'],
      ['Tail Recursion', 'Recursion where the recursive call is the final operation with no pending computation afterward.'],
      ['Internal vs External Linkage', 'Visibility restricted to one `.c` translation unit (`static` global) versus shared across multiple `.c` files (`extern`).'],
      ['Macro Expansion', 'Preprocessor textual substitution of `#define` macros prior to compilation.'],
      ['Row-Major Order', '2-D memory layout used by C where consecutive elements of each row are stored adjacently.'],
      ['Null Terminator (`\'\\0\'`)', 'Zero-valued byte (ASCII 0) marking the end of a C string.']
    ],
    mistakes: [
      'Assuming `static int x = 5;` resets `x` to `5` on every function call instead of initialising only once.',
      'Taking the address (`&r`) of a `register` variable or initialising a C `static` variable with a non-constant local variable.',
      'Evaluating `#define SQ(x) x*x` on `SQ(2+3)` as `25` instead of expanding textually to `2 + 3 * 2 + 3 = 11`.',
      'Expecting `sizeof(arr)` inside a callee function to return the full array byte size after array-to-pointer decay.',
      'Multiplying `(i - L_{r})` by row count `M` instead of column count `N` in Row-Major Order.',
      'Writing `if (strcmp(s1, s2))` to check string equality (forgetting that `strcmp` returns `0` on match!).',
      'Modifying a string literal via `char *p = "hi"; p[0] = \'H\';` (undefined behaviour) or forgetting `+ 1` byte for `\'\\0\'`.'
    ]
  },
  formulaSheet: [
    ['1-D array element count', 'N = UB - LB + 1  (in C: `sizeof(a) / sizeof(a[0])`)'],
    ['1-D array address (general / C)', 'Base + (i - LB) * w   |   C (0-based): Base + i * w'],
    ['2-D Row-Major address (C)', 'Base + ((i - L_{r}) * N + (j - L_{c})) * w   |   0-based: Base + (i * N + j) * w'],
    ['2-D Column-Major address', 'Base + ((j - L_{c}) * M + (i - L_{r})) * w   |   0-based: Base + (j * M + i) * w'],
    ['3-D Row-Major address (0-based `A[D_{1}][D_{2}][D_{3}]`)', 'Base + ((i * D_{2} + j) * D_{3} + k) * w'],
    ['Tower of Hanoi minimum moves (`n` disks)', '2^{n} - 1'],
    ['Naive recursive `fib(n)` total calls (`fib(0)=0, fib(1)=1`)', 'C(n) = 2 * F(n + 1) - 1'],
    ['Matrix multiplication `A(m x n) * B(n x p)`', 'Result size = m x p; scalar multiplications = m * n * p'],
    ['Minimum char array size for `n`-char C string', 'n + 1 bytes (includes `\'\\0\'`)']
  ],
  exam: {
    focus: [
      'Output prediction on `static` local variables (especially inside loops and recursive functions) and scope shadowing.',
      'Storage-class properties: default initial value (`0` vs garbage), memory segment, `register` `&` restriction, and internal vs external linkage.',
      'Macro expansion traps (`#define SQ(x) x*x`, `100 / SQ(2)`, and double evaluation with `++`).',
      '1-D and 2-D Row-Major vs Column-Major address numericals (both 0-based and arbitrary bounds).',
      'Recursion traces: factorial stack depth, `fib(n)` call counts, Euclidean GCD steps, and Tower of Hanoi `2^{n} - 1` moves.',
      'C string traps: `sizeof` vs `strlen`, embedded `\'\\0\'`, `char s[]` vs `char *p`, `strcmp == 0`, and `fgets` vs `scanf("%s")`.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'Brian W. Kernighan & Dennis M. Ritchie, The C Programming Language, 2nd ed. (Chapters 4, 5, Appendix B3)' },
    { label: 'E. Balagurusamy, Programming in ANSI C, 8th ed. (Chapters 7, 8, 9, 14)' },
    { label: 'Yashavant Kanetkar, Let Us C, 17th ed. (Chapters 8–14, 16)' },
    { label: 'ISO/IEC 9899:2011 (C11 Standard) — Storage-class specifiers, Preprocessing directives, and <string.h>' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'In C, variables listed inside a function call statement such as `add(x, y)` are called:', options: ['Formal parameters', 'Actual parameters (arguments)', 'Static parameters', 'Register parameters'], answer: 1, explain: 'Expressions passed in a function call are actual parameters (arguments); variables in the function header are formal parameters.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'In ISO C, what is the difference between the prototypes `int f();` and `int f(void);`?', options: ['They are identical in C', '`int f(void);` takes zero arguments, while `int f();` leaves the parameter list unspecified', '`int f();` is a syntax error in C', '`int f(void);` returns nothing'], answer: 1, explain: 'In C, empty parentheses `()` mean an unspecified parameter list (no argument-count check), whereas `(void)` explicitly specifies zero parameters.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'How many values can a C function return directly using a `return` statement?', options: ['Zero only', 'At most one value', 'Up to two values', 'Unlimited comma-separated values'], answer: 1, explain: 'A C function returns at most one value directly (multiple results must be returned via pointer parameters or a struct).', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'Which parameter passing mechanism does the C language natively use for all function arguments?', options: ['Call by value', 'Call by reference', 'Call by name', 'Call by copy-restore'], answer: 0, explain: 'C natively uses call by value; call by reference is simulated by passing memory addresses (pointers) by value.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'M', q: 'What is printed by: `void inc(int a, int *b) { a += 3; *b += 3; } int main(void) { int x = 5, y = 5; inc(x, &y); printf("%d %d", x, y); }`?', options: ['8 8', '5 8', '8 5', '5 5'], answer: 1, explain: '`x` is passed by value (unchanged at `5`); `y` is passed via pointer `&y` and updated to `8`.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'M', q: 'On a 64-bit machine (`sizeof(int) = 4`, `sizeof(int *) = 8`), what does `sizeof(a)` return inside `void fun(int a[10])`?', options: ['40', '10', '8', '4'], answer: 2, explain: 'An array parameter decays to `int *`, so `sizeof(a)` returns `sizeof(int *)` = `8` bytes on 64-bit systems.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'When passing a 2-D array `int mat[4][6]` to a C function, which parameter declaration is INVALID?', options: ['`int mat[4][6]`', '`int mat[][6]`', '`int (*mat)[6]`', '`int mat[4][]`'], answer: 3, explain: 'In C, only the first (row) dimension may be omitted; the column dimension (`6`) is mandatory for row-stride calculation.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'E', q: 'Which data structure does the C runtime use internally to manage function calls and recursion?', options: ['Queue (FIFO)', 'Call Stack (LIFO)', 'Binary Search Tree', 'Hash Table'], answer: 1, explain: 'Active function frames (activation records) are pushed and popped in LIFO order on the call stack.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'What happens if a recursive function lacks a reachable base case?', options: ['Compile-time syntax error', 'Returns 0 automatically', 'Infinite recursion leading to Stack Overflow', 'Converts automatically to a loop'], answer: 2, explain: 'Without a terminating base case, stack frames keep pushing until stack memory is exhausted (stack overflow).', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'How many minimum disk moves are required to solve the Tower of Hanoi puzzle with `n = 5` disks?', options: ['15', '25', '31', '32'], answer: 2, explain: 'Tower of Hanoi requires `2^{n} - 1 = 2^{5} - 1 = 32 - 1 = 31` moves.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'H', q: 'For `int fib(int n) { if (n <= 1) return n; return fib(n-1) + fib(n-2); }`, how many total calls to `fib` occur when evaluating `fib(5)`?', options: ['5', '9', '15', '25'], answer: 2, explain: 'Using `C(n) = 2 * F(n + 1) - 1`, `C(5) = 2 * F(6) - 1 = 2 * 8 - 1 = 15` calls.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'Which of the following recursive C functions is strictly tail recursive?', options: ['`int fact(int n) { return n <= 1 ? 1 : n * fact(n - 1); }`', '`int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }`', '`int fib(int n) { return n <= 1 ? n : fib(n - 1) + fib(n - 2); }`', '`int sum(int n) { return n == 0 ? 0 : n + sum(n - 1); }`'], answer: 1, explain: '`gcd(b, a % b)` performs no operation after the recursive call returns, making it tail recursive.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'E', q: 'What is the default initial value of an uninitialised `auto` local variable and an uninitialised `static` local variable in C?', options: ['Both 0', 'Both garbage', '`auto`: garbage; `static`: 0', '`auto`: 0; `static`: garbage'], answer: 2, explain: '`auto` variables live on the stack (garbage default); `static` variables live in BSS (zero-initialised by default).', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'E', q: 'Which operator is ILLEGAL to apply to a `register` variable in C?', options: ['Increment (`++`)', 'Address-of (`&`)', 'Sizeof (`sizeof`)', 'Assignment (`=`)'], answer: 1, explain: 'Because a `register` variable may reside in a CPU register with no RAM address, `&` is forbidden at compile time in C.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'What is the effect of declaring a global variable or function as `static` in a `.c` file?', options: ['It is stored in CPU registers', 'It gets internal linkage and cannot be accessed from other `.c` files', 'It cannot be modified (read-only)', 'It is destroyed when `main()` calls another function'], answer: 1, explain: 'At file scope, `static` restricts linkage to internal (file scope only), hiding the symbol from other translation units.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'What is the output of calling `f()` three times in `main()` where `void f(void) { static int c = 2; printf("%d ", c); c += 3; }`?', options: ['2 2 2', '2 5 8', '5 8 11', '0 3 6'], answer: 1, explain: '`c` is initialised to `2` once; calls print `2`, then `5`, then `8`.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'H', q: 'What does `g(4)` return in: `int g(int n) { static int k = 1; if (n <= 0) return 0; k++; return g(n - 1) + k; }`?', options: ['10', '14', '20', '24'], answer: 2, explain: '`g(4)`, `g(3)`, `g(2)`, `g(1)` each increment static `k` before calling `g(n-1)`, so `k` reaches `5` before `g(0)` returns `0`. Unwinding adds `5` four times: `0 + 5 + 5 + 5 + 5 = 20`.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'M', q: 'Which storage-class specifier declares a global variable that is defined in another `.c` source file without allocating new memory?', options: ['`auto`', '`register`', '`static`', '`extern`'], answer: 3, explain: '`extern` declares an external-linkage symbol defined elsewhere (e.g. in another `.c` file).', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'When does the C preprocessor (`#define`, `#include`, `#ifdef`) execute?', options: ['During program runtime', 'After linking', 'Before actual compilation', 'Inside the CPU cache'], answer: 2, explain: 'Preprocessing is the first phase of translation, running before the compiler parses C syntax.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'M', q: 'Given `#define SQ(x) x * x`, what is the value of `SQ(3 + 2)` in C?', options: ['25', '11', '13', '10'], answer: 1, explain: 'Blind textual expansion gives `3 + 2 * 3 + 2 = 3 + 6 + 2 = 11`.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'H', q: 'Given `#define SQ(x) (x) * (x)` (missing outer parentheses), what does `100 / SQ(5)` evaluate to?', options: ['4', '20', '100', '500'], answer: 2, explain: 'Expands to `100 / (5) * (5)`. By left-to-right associativity of `/` and `*`, `(100 / 5) * 5 = 20 * 5 = 100`.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'H', q: 'Given `#define MAX(a, b) ((a) > (b) ? (a) : (b))`, what is printed by `int x = 3, y = 7; int m = MAX(x++, y++); printf("%d %d %d", m, x, y);`?', options: ['7 4 8', '8 4 9', '7 3 8', '8 4 8'], answer: 1, explain: '`3 > 7` is false (`x->4, y->8`), then false branch `y++` returns `8` to `m` and increments `y` a second time to `9`.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'E', q: 'Which preprocessor directive pair is standard for preventing double inclusion of a header file (include guard)?', options: ['`#include` and `#exclude`', '`#ifndef` ... `#define` ... `#endif`', '`#define` and `#undef` only', '`#pragma` and `#return`'], answer: 1, explain: 'An include guard wraps a header in `#ifndef GUARD_H` / `#define GUARD_H` ... `#endif`.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'E', q: 'In `int a[5] = {7, 9};` declared inside `main()`, what is the value of `a[3]`?', options: ['Garbage value', '0', '9', 'Compile-time error'], answer: 1, explain: 'Partial brace initialisation automatically zeroes all remaining unspecified elements.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'If `int a[4] = {10, 20, 30, 40};`, what does the C expression `3[a]` evaluate to?', options: ['Compile-time syntax error', 'Runtime segmentation fault', '40', '30'], answer: 2, explain: 'In C, `3[a]` is defined as `*(3 + a) == *(a + 3) == a[3] == 40`.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'M', q: 'A 1-D array `A[-2 .. 10]` of 4-byte integers starts at base address `2000`. What is the address of `A[5]`?', options: ['2020', '2024', '2028', '2032'], answer: 2, explain: '`Address(A[5]) = 2000 + (5 - (-2)) * 4 = 2000 + 7 * 4 = 2028`.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'E', q: 'In which order does the C programming language store 2-D arrays in memory?', options: ['Column-Major Order', 'Row-Major Order', 'Diagonal-Major Order', 'Linked-List Order'], answer: 1, explain: 'ISO C mandates Row-Major Order (all elements of row 0, then row 1, etc.).', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'M', q: 'In C, `int A[6][8]` (`w = 4` bytes) starts at base address `1000`. What is the Row-Major address of `A[2][5]`?', options: ['1084', '1068', '1128', '1044'], answer: 0, explain: '`Address = 1000 + (2 * 8 + 5) * 4 = 1000 + 21 * 4 = 1084`.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'H', q: 'A 2-D array `A[1..8][1..12]` (`w = 2` bytes, `Base = 400`) is stored in **Column-Major Order**. What is the address of `A[5][4]`?', options: ['456', '486', '458', '494'], answer: 0, explain: '`M = 8` rows, `L_{r} = 1, L_{c} = 1`. CMO = `400 + ((4 - 1) * 8 + (5 - 1)) * 2 = 400 + (24 + 4) * 2 = 400 + 56 = 456`.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'H', q: 'A 2-D array `A[0..4][0..9]` (`w = 4` bytes, `Base = 1000`) is stored in Row-Major Order. Which element sits at address `1108`?', options: ['`A[2][7]`', '`A[3][7]`', '`A[2][6]`', '`A[7][2]`'], answer: 0, explain: 'Byte offset = `1108 - 1000 = 108` bytes -> `108 / 4 = 27` elements. With `N = 10` columns, `i = 27 / 10 = 2`, `j = 27 % 10 = 7` -> `A[2][7]`.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'E', q: 'What is the minimum size of a `char` array needed to store the C string `"BIHAR"`?', options: ['5 bytes', '6 bytes', '7 bytes', '8 bytes'], answer: 1, explain: '5 characters (`B,I,H,A,R`) + 1 null terminator `\'\\0\'` = `6` bytes.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'M', q: 'What is printed by: `char s[] = "AB\\0CD"; printf("%zu %zu", sizeof(s), strlen(s));`?', options: ['5 5', '6 5', '6 2', '5 2'], answer: 2, explain: '`s` contains 6 bytes (`A, B, \\0, C, D, \\0`), so `sizeof(s) = 6`; `strlen(s)` stops at the first `\\0`, returning `2`.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'E', q: 'Which standard C function should be used to safely read a line of text containing spaces from `stdin`?', options: ['`scanf("%s", s)`', '`gets(s)`', '`fgets(s, sizeof(s), stdin)`', '`strcmp(s, stdin)`'], answer: 2, explain: '`fgets()` reads spaces safely up to `sizeof(s) - 1` characters; `scanf("%s")` stops at space and `gets()` was removed in C11.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'M', q: 'What does `strcmp("Apple", "apple")` return in standard ASCII C?', options: ['0', 'A negative integer', 'A positive integer', 'NULL'], answer: 1, explain: '`\'A\'` has ASCII value `65` and `\'a\'` has ASCII value `97`; since `65 < 97`, `strcmp` returns a negative integer.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'H', q: 'Why can `strncpy(dst, src, n)` produce a non-terminated string bug?', options: ['It always deletes the first character of `src`', 'If `strlen(src) >= n`, `strncpy` does NOT append `\'\\0\'` to `dst`', 'It copies from `dst` into `src`', 'It returns `NULL` on success'], answer: 1, explain: 'When the source has `n` or more characters before `\'\\0\'`, `strncpy` copies `n` bytes without writing a trailing `\'\\0\'`.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'In the worst case, how many comparisons does Binary Search need on a sorted array of `1024` elements, and what is its time complexity?', options: ['At most 11 comparisons, `O(log n)`', 'At most 512 comparisons, `O(n)`', 'Exactly 1 comparison, `O(1)`', 'At most 1024 comparisons, `O(n log n)`'], answer: 0, explain: 'Binary search halves the range each step: `floor(log_{2}(1024)) + 1 = 10 + 1 = 11` comparisons in `O(log n)` time.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Actual parameters vs Formal parameters in C?', a: 'Actual parameters (arguments) are passed in the function call; formal parameters are local variables declared in the function definition header.' },
    { q: 'Difference between `int f();` and `int f(void);` in C?', a: '`int f();` means an unspecified parameter list; `int f(void);` explicitly means zero parameters.' },
    { q: 'How is call by reference implemented in C?', a: 'Pass variable addresses (`&a`) by value into pointer parameters (`int *p`) and modify the caller’s variables via `*p`.' },
    { q: 'What happens to an array name when passed to a C function?', a: 'It decays to a pointer to its first element (`&arr[0]`), so the callee can mutate the array and `sizeof(arr)` returns pointer size.' },
    { q: 'What is an activation record (stack frame)?', a: 'The memory block pushed onto the call stack per active function call storing parameters, local variables, saved registers and return address.' },
    { q: 'Minimum moves for Tower of Hanoi with `n` disks?', a: '`2^{n} - 1` moves (e.g. `n = 3 -> 7`, `n = 4 -> 15`, `n = 5 -> 31`).' },
    { q: 'Total recursive calls for naive `fib(5)` (`fib(0)=0, fib(1)=1`)?', a: '15 calls (formula: `2 * F(n + 1) - 1`).' },
    { q: 'Default initial value and lifetime of `auto` vs `static` local variables?', a: '`auto`: garbage default, lives until block exits. `static`: `0` default, initialised once, persists for the entire program run.' },
    { q: 'Why is `&r` illegal on `register int r;` in C?', a: 'A `register` variable may reside in a CPU register that has no RAM memory address.' },
    { q: 'What does `static` do to a global variable or function?', a: 'Gives it internal linkage — visible only within the same `.c` file and hidden from other files.' },
    { q: 'What does `#define SQ(x) x*x` give for `SQ(2+3)` and how do you fix it?', a: 'Expands to `2 + 3 * 2 + 3 = 11`. Fix: `#define SQ(x) ((x) * (x))` (wrap both parameter and body).' },
    { q: 'What happens to omitted elements in `int a[5] = {10, 20};`?', a: 'Partial brace initialisation automatically zeroes all remaining elements (`a[2] = a[3] = a[4] = 0`).' },
    { q: '1-D array address formula (general and 0-based C)?', a: 'General: `Base + (i - LB) * w`. In C (`LB = 0`): `Base + i * w`.' },
    { q: '2-D Row-Major (C) vs Column-Major address formulas?', a: 'Row-Major: `Base + ((i - L_{r}) * N + (j - L_{c})) * w`. Column-Major: `Base + ((j - L_{c}) * M + (i - L_{r})) * w`.' },
    { q: 'Difference between `sizeof(s)` and `strlen(s)` on `char s[10] = "PATNA";`?', a: '`sizeof(s) = 10` (allocated array bytes); `strlen(s) = 5` (characters strictly before first `\'\\0\'`).' },
    { q: 'Why is `char *p = "hi"; p[0] = \'H\';` dangerous in C?', a: 'String literals live in read-only memory; modifying them causes undefined behaviour (typically a segmentation fault).' },
    { q: 'What does `strcmp(s1, s2)` return when `s1` and `s2` are equal?', a: '`0` (so always test equality with `strcmp(s1, s2) == 0`, NOT `if (strcmp(s1, s2))`).' },
    { q: 'Why is `fgets()` preferred over `scanf("%s")` and `gets()`?', a: '`scanf("%s")` stops at whitespace; `gets()` has no bounds check and was removed in C11; `fgets()` safely reads spaces up to buffer size.' }
  ]
});
})();
