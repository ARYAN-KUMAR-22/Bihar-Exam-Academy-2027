/* FULL CHAPTER — Java Programming (Core OOP, Exceptions, Multithreading, Collections and JDBC):
   Java platform architecture (WORA, JDK vs JRE vs JVM, javac bytecode pipeline, ClassLoader, Bytecode Verifier,
   Interpreter + JIT, Java vs C++); primitive data types with exact fixed sizes (including 2-byte UTF-16 char),
   autoboxing, operators, control flow, arrays, and String vs StringBuilder vs StringBuffer with String Constant Pool;
   classes, objects, constructors, this/super/static, packages and the exact 4x4 access-modifier visibility matrix;
   inheritance, method overriding, final keyword, dynamic method dispatch and Object class methods;
   abstract classes vs interfaces, Java 8+ default/static methods and multiple inheritance of type without the diamond
   state problem; Throwable exception hierarchy, checked vs unchecked exceptions, try-catch-finally, throw vs throws,
   custom exceptions and try-with-resources; multithreading (Thread vs Runnable, start() vs run(), Thread lifecycle,
   synchronized, wait/notify and deadlock awareness); Java Collections Framework (Collection & Map hierarchies,
   ArrayList vs LinkedList, HashSet/LinkedHashSet/TreeSet, HashMap/TreeMap/Hashtable, generics and Iterator);
   JDBC 5 steps, automatic Garbage Collection (heap generations, System.gc(), deprecated finalize) and legacy Applet
   lifecycle; exam facts, Java traps and revision strategy. Covers syllabus chapters OOP.3 (Java basics) and OOP.4
   (Java advanced) for Bihar STET Paper II and BPSC TRE Higher Secondary Computer Science.
   Written for Bihar Exam Academy 2027 (original textbook explanations). Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

var jdkJvmSvg = (function () {
  var o = '<svg viewBox="0 0 680 310" role="img" aria-label="JDK contains JRE and development tools; JRE contains JVM and standard libraries. Below it, the Java compilation pipeline converts .java source via javac into platform-independent .class bytecode, which the JVM loads, verifies and executes using an interpreter and JIT compiler." style="' + S + ';max-width:680px;width:100%">';
  // Left: JDK > JRE > JVM nesting
  o += t(170, 20, 'JDK, JRE and JVM Nesting', { anchor: 'middle', bold: true, size: 13 });
  o += rect(16, 30, 308, 170, DIM, 8, ACC);
  o += t(30, 50, 'JDK (Java Development Kit)', { bold: true, size: 12, fill: ACC });
  o += t(30, 66, 'Dev tools: javac, javadoc, jar, jdb', { size: 10.5, fill: 'var(--ink2)' });
  o += rect(30, 76, 280, 112, HI, 7);
  o += t(44, 96, 'JRE (Java Runtime Environment)', { bold: true, size: 12 });
  o += t(44, 112, 'Standard class libraries (java.lang, java.util...)', { size: 10.5, fill: 'var(--ink2)' });
  o += rect(46, 122, 248, 54, OK, 6, ACC);
  o += t(170, 144, 'JVM (Java Virtual Machine)', { anchor: 'middle', bold: true, size: 12 });
  o += t(170, 162, 'ClassLoader | Verifier | Interpreter + JIT | GC', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  // Right: JVM internal blocks
  o += t(508, 20, 'Inside the JVM (OS-Specific)', { anchor: 'middle', bold: true, size: 13 });
  o += rect(348, 30, 316, 170, 'var(--surface)', 8);
  o += rect(362, 44, 134, 44, DIM, 5) + t(429, 63, 'ClassLoader', { anchor: 'middle', bold: true, size: 11 }) + t(429, 78, 'Load, Link, Init', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
  o += rect(516, 44, 134, 44, HI, 5) + t(583, 63, 'Bytecode Verifier', { anchor: 'middle', bold: true, size: 11 }) + t(583, 78, 'Safety & type checks', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
  o += arrow(496, 66, 516, 66, ACC);
  o += rect(362, 102, 288, 36, OK, 5) + t(506, 118, 'Runtime Data Areas', { anchor: 'middle', bold: true, size: 11 }) + t(506, 132, 'Method Area | Heap | Stack | PC Reg | Native Stack', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
  o += rect(362, 150, 288, 38, DIM, 5) + t(506, 167, 'Execution Engine: Interpreter + JIT + GC', { anchor: 'middle', bold: true, size: 11, fill: ACC }) + t(506, 181, 'Translates bytecode to native CPU machine code', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
  o += arrow(506, 138, 506, 150, ACC);

  // Bottom: Compilation Pipeline
  o += t(340, 224, 'WORA Compilation & Execution Pipeline', { anchor: 'middle', bold: true, size: 13 });
  var steps = [
    [16, 'Main.java', 'Source code', DIM],
    [150, 'javac', 'Compiler', HI],
    [284, 'Main.class', 'Bytecode (WORA)', OK],
    [418, 'JVM', 'Win / Linux / Mac', HI],
    [552, 'Machine Code', 'Native execution', DIM]
  ];
  steps.forEach(function (st, i) {
    o += rect(st[0], 238, 112, 54, st[3], 6);
    o += t(st[0] + 56, 261, st[1], { anchor: 'middle', bold: true, size: 11.5, mono: i === 0 || i === 1 || i === 2 });
    o += t(st[0] + 56, 279, st[2], { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
    if (i < 4) o += arrow(st[0] + 112, 265, st[0] + 134, 265, ACC);
  });
  return o + '</svg>';
})();

var stringPoolSvg = (function () {
  var o = '<svg viewBox="0 0 680 245" role="img" aria-label="Memory diagram showing Stack reference variables s1, s2 and s3 pointing into the Heap. s1 and s2 both point to the same literal Java object inside the String Constant Pool, whereas s3 created with new String points to a separate object in the general Heap." style="' + S + ';max-width:680px;width:100%">';
  // Stack
  o += rect(16, 18, 196, 210, DIM, 8);
  o += t(114, 40, 'Stack (References)', { anchor: 'middle', bold: true, size: 13 });
  var refs = [
    [66, 'String s1 = "Java";'],
    [118, 'String s2 = "Java";'],
    [170, 'String s3 = new String("Java");']
  ];
  refs.forEach(function (r) {
    o += rect(28, r[0], 172, 34, 'var(--surface)', 5);
    o += t(114, r[0] + 21, r[1], { anchor: 'middle', size: 10, mono: true, bold: true });
  });

  // Heap
  o += rect(248, 18, 416, 210, 'var(--surface)', 8, ACC);
  o += t(456, 40, 'Heap Memory', { anchor: 'middle', bold: true, size: 13, fill: ACC });

  // String Constant Pool inside Heap
  o += rect(266, 54, 380, 82, OK, 7);
  o += t(280, 74, 'String Constant Pool (SCP)', { bold: true, size: 11.5 });
  o += rect(356, 84, 150, 38, 'var(--surface)', 6, ACC);
  o += t(431, 108, '"Java"  (shared)', { anchor: 'middle', mono: true, bold: true, size: 12 });

  // General Heap object
  o += rect(356, 162, 224, 46, HI, 6, ACC);
  o += t(468, 182, 'new String("Java")', { anchor: 'middle', mono: true, bold: true, size: 11.5 });
  o += t(468, 198, 'Distinct Heap object (not pooled)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  // Arrows
  o += arrow(200, 83, 356, 98, ACC);
  o += arrow(200, 135, 356, 108, ACC);
  o += arrow(200, 187, 356, 185, 'var(--ink2)');

  // Comparison labels
  o += t(590, 96, 's1 == s2  &rarr; true', { anchor: 'middle', mono: true, size: 10, bold: true });
  o += t(590, 114, 's1 == s3  &rarr; false', { anchor: 'middle', mono: true, size: 10, fill: ACC, bold: true });
  o += t(590, 130, 's1.equals(s3) &rarr; true', { anchor: 'middle', mono: true, size: 10, bold: true });
  return o + '</svg>';
})();

var exceptionTreeSvg = (function () {
  var o = '<svg viewBox="0 0 680 280" role="img" aria-label="Java Throwable hierarchy: Object at top, then Throwable splitting into Error (unchecked, JVM-level failures like OutOfMemoryError and StackOverflowError) and Exception. Exception splits into Checked Exceptions (IOException, SQLException, ClassNotFoundException) and RuntimeException (Unchecked: NullPointerException, ArithmeticException, ArrayIndexOutOfBoundsException)." style="' + S + ';max-width:680px;width:100%">';
  // Object -> Throwable
  o += rect(280, 10, 120, 28, DIM, 5) + t(340, 28, 'java.lang.Object', { anchor: 'middle', size: 11, mono: true });
  o += arrow(340, 38, 340, 56, ACC);
  o += rect(260, 56, 160, 32, HI, 6, ACC) + t(340, 76, 'java.lang.Throwable', { anchor: 'middle', size: 12, bold: true, mono: true });

  // Branches from Throwable
  o += line(340, 88, 340, 102) + line(140, 102, 480, 102);
  o += arrow(140, 102, 140, 118, ACC) + arrow(480, 102, 480, 118, ACC);

  // Error branch
  o += rect(36, 118, 208, 36, DIM, 6) + t(140, 135, 'Error  (Unchecked)', { anchor: 'middle', bold: true, size: 11.5, fill: ACC }) + t(140, 148, 'Serious JVM/system failures', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
  o += line(140, 154, 140, 174);
  o += rect(36, 174, 208, 88, 'var(--surface)', 6);
  o += t(140, 196, 'OutOfMemoryError', { anchor: 'middle', mono: true, size: 10.5 });
  o += t(140, 216, 'StackOverflowError', { anchor: 'middle', mono: true, size: 10.5 });
  o += t(140, 236, 'VirtualMachineError', { anchor: 'middle', mono: true, size: 10.5 });
  o += t(140, 254, '(Not meant to be caught)', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });

  // Exception branch
  o += rect(376, 118, 208, 34, OK, 6, ACC) + t(480, 139, 'Exception', { anchor: 'middle', bold: true, size: 12 });
  o += line(480, 152, 480, 166) + line(366, 166, 580, 166);
  o += arrow(366, 166, 366, 180, ACC) + arrow(580, 166, 580, 180, ACC);

  // Checked
  o += rect(266, 180, 200, 88, HI, 6);
  o += t(366, 198, 'Checked Exceptions', { anchor: 'middle', bold: true, size: 11, fill: ACC });
  o += t(366, 214, 'IOException, SQLException', { anchor: 'middle', mono: true, size: 9.5 });
  o += t(366, 230, 'ClassNotFoundException', { anchor: 'middle', mono: true, size: 9.5 });
  o += t(366, 246, 'InterruptedException', { anchor: 'middle', mono: true, size: 9.5 });
  o += t(366, 261, 'Compiler enforces try/throws', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });

  // Unchecked (RuntimeException)
  o += rect(480, 180, 186, 88, OK, 6);
  o += t(573, 198, 'RuntimeException (Unchecked)', { anchor: 'middle', bold: true, size: 10.5 });
  o += t(573, 214, 'NullPointerException', { anchor: 'middle', mono: true, size: 9.5 });
  o += t(573, 230, 'ArithmeticException', { anchor: 'middle', mono: true, size: 9.5 });
  o += t(573, 246, 'IndexOutOfBoundsException', { anchor: 'middle', mono: true, size: 9.5 });
  o += t(573, 261, 'Not checked at compile time', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var threadLifecycleSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Java Thread lifecycle state diagram: New moves to Runnable via start(), Running via thread scheduler, and Terminated when run() finishes. From Running, a thread can move to Blocked, Waiting or Timed Waiting (via synchronized lock contention, wait, join or sleep) and return to Runnable when notified, unlocked or timeout expires." style="' + S + ';max-width:680px;width:100%">';
  // Top main flow: NEW -> RUNNABLE -> RUNNING -> TERMINATED
  o += rect(16, 46, 108, 48, DIM, 8) + t(70, 68, 'NEW', { anchor: 'middle', bold: true, size: 12 }) + t(70, 84, 'new Thread()', { anchor: 'middle', mono: true, size: 9.5, fill: 'var(--ink2)' });
  o += arrow(124, 70, 186, 70, ACC) + t(155, 62, 'start()', { anchor: 'middle', mono: true, size: 10, fill: ACC, bold: true });

  o += rect(186, 46, 130, 48, OK, 8, ACC) + t(251, 68, 'RUNNABLE', { anchor: 'middle', bold: true, size: 12 }) + t(251, 84, 'Ready in queue', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
  o += arrow(316, 62, 382, 62, ACC) + t(349, 54, 'Scheduler', { anchor: 'middle', size: 9.5, fill: ACC });
  o += arrow(382, 80, 316, 80, 'var(--ink2)', true) + t(349, 94, 'yield / slice', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });

  o += rect(382, 46, 126, 48, HI, 8, ACC) + t(445, 68, 'RUNNING', { anchor: 'middle', bold: true, size: 12 }) + t(445, 84, 'Executing run()', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
  o += arrow(508, 70, 560, 70, ACC) + t(534, 60, 'run() ends', { anchor: 'middle', size: 9.5 });

  o += rect(560, 46, 106, 48, DIM, 8) + t(613, 68, 'TERMINATED', { anchor: 'middle', bold: true, size: 11 }) + t(613, 84, 'Dead (no restart)', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });

  // Bottom non-runnable states
  o += rect(170, 158, 360, 72, 'var(--surface)', 8, ACC);
  o += t(350, 178, 'Non-Runnable States (Thread.State)', { anchor: 'middle', bold: true, size: 11.5, fill: ACC });
  o += rect(184, 188, 100, 32, DIM, 5) + t(234, 208, 'BLOCKED', { anchor: 'middle', bold: true, size: 10.5 });
  o += rect(296, 188, 104, 32, DIM, 5) + t(348, 208, 'WAITING', { anchor: 'middle', bold: true, size: 10.5 });
  o += rect(412, 188, 106, 32, DIM, 5) + t(465, 208, 'TIMED_WAITING', { anchor: 'middle', bold: true, size: 9.5 });

  // Arrows between Running -> Non-runnable -> Runnable
  o += arrow(445, 94, 445, 158, ACC);
  o += t(528, 124, 'sleep(ms), wait(), join()', { anchor: 'middle', mono: true, size: 9.5, fill: 'var(--ink2)' });
  o += t(528, 138, 'or lock contention', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });

  o += arrow(251, 158, 251, 94, ACC);
  o += t(152, 124, 'notify(), lock acquired,', { anchor: 'middle', mono: true, size: 9.5, fill: 'var(--ink2)' });
  o += t(152, 138, 'or sleep timeout expires', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var collectionsSvg = (function () {
  var o = '<svg viewBox="0 0 680 286" role="img" aria-label="Java Collections Framework hierarchy showing two separate roots: Collection (extending Iterable) with List, Set and Queue sub-interfaces and their concrete classes, and Map (which does NOT extend Collection) with HashMap, LinkedHashMap, TreeMap and Hashtable." style="' + S + ';max-width:680px;width:100%">';
  // Left root: Iterable -> Collection
  o += rect(178, 10, 124, 26, DIM, 5) + t(240, 27, 'Iterable&lt;E&gt;', { anchor: 'middle', mono: true, size: 10.5 });
  o += arrow(240, 36, 240, 52, ACC);
  o += rect(166, 52, 148, 32, HI, 6, ACC) + t(240, 72, 'Collection&lt;E&gt; (I)', { anchor: 'middle', bold: true, size: 11.5 });

  // 3 sub-interfaces of Collection
  o += line(240, 84, 240, 98) + line(82, 98, 398, 98);
  o += arrow(82, 98, 82, 114, ACC) + arrow(240, 98, 240, 114, ACC) + arrow(398, 98, 398, 114, ACC);

  var cols = [
    [18, 'List&lt;E&gt; (I)', 'Ordered, duplicates OK', ['ArrayList', 'LinkedList', 'Vector / Stack']],
    [176, 'Set&lt;E&gt; (I)', 'Unique elements only', ['HashSet', 'LinkedHashSet', 'TreeSet (SortedSet)']],
    [334, 'Queue&lt;E&gt; (I)', 'FIFO / priority order', ['PriorityQueue', 'ArrayDeque', 'LinkedList (Deque)']]
  ];
  cols.forEach(function (c) {
    o += rect(c[0], 114, 128, 38, OK, 6) + t(c[0] + 64, 131, c[1], { anchor: 'middle', bold: true, size: 11 }) + t(c[0] + 64, 145, c[2], { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
    o += arrow(c[0] + 64, 152, c[0] + 64, 170, 'var(--ink2)');
    o += rect(c[0], 170, 128, 94, 'var(--surface)', 6);
    c[3].forEach(function (cls, idx) {
      o += t(c[0] + 64, 194 + idx * 24, cls, { anchor: 'middle', mono: true, size: 10 });
    });
  });

  // Separator dashed line
  o += line(486, 16, 486, 272, ACC, 1.4, true);

  // Right root: Map (separate!)
  o += t(584, 30, 'Separate Root!', { anchor: 'middle', bold: true, size: 11, fill: ACC });
  o += rect(506, 52, 156, 36, HI, 6, ACC) + t(584, 69, 'Map&lt;K, V&gt; (I)', { anchor: 'middle', bold: true, size: 11.5 }) + t(584, 82, 'Does NOT extend Collection', { anchor: 'middle', size: 8.8, fill: 'var(--ink2)' });
  o += arrow(584, 88, 584, 114, ACC);
  o += rect(506, 114, 156, 150, 'var(--surface)', 6);
  var maps = ['HashMap (O(1) avg)', 'LinkedHashMap', 'TreeMap (SortedMap)', 'Hashtable (sync)', 'ConcurrentHashMap'];
  maps.forEach(function (m, idx) {
    o += t(584, 140 + idx * 26, m, { anchor: 'middle', mono: true, size: 10 });
  });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-oop-java',
  title: 'Java Programming: Core OOP, Exceptions, Multithreading, Collections and JDBC',
  kind: 'full',
  verifiedNote: 'All Java language rules, primitive sizes, access-modifier visibility rules, exception hierarchies, thread states, collection complexities, JDBC steps and GC behaviour follow the Java Language Specification (JLS), Oracle Java SE documentation, Herbert Schildt (Java: The Complete Reference), Kathy Sierra & Bert Bates (Head First Java), and Joshua Bloch (Effective Java). Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, textbook-standard chapter covering both Core Java (OOP.3) and Advanced Java (OOP.4): the JDK/JRE/JVM architecture and bytecode pipeline, exact primitive sizes and String vs StringBuilder vs StringBuffer, classes, constructors, this/super/static and the 4x4 access-modifier visibility matrix, inheritance, overriding, final and dynamic method dispatch, abstract classes vs interfaces (including Java 8+ default/static methods), checked vs unchecked exceptions, multithreading and synchronisation, the Java Collections Framework, JDBC 5-step database connectivity, Garbage Collection, legacy Applets, and high-yield exam traps.',
    why: 'Java is one of the heaviest-scoring units in Bihar STET Paper II (Computer Science) and BPSC TRE Higher Secondary Computer Science. Papers repeatedly ask crisp conceptual and code-tracing MCQs on JDK vs JRE vs JVM, 2-byte UTF-16 char, String Pool == vs .equals(), 4x4 access modifiers, final/finally/finalize, checked vs unchecked exceptions, start() vs run(), ArrayList vs LinkedList, HashMap vs Hashtable, and the 5 JDBC steps.',
    outcomes: [
      'Trace how .java source compiles via javac to platform-independent .class bytecode and executes inside the JVM (ClassLoader, Bytecode Verifier, Interpreter + JIT), and distinguish JDK, JRE and JVM.',
      'State the exact byte size and range of all 8 Java primitive types, explain autoboxing, and trace String Constant Pool == vs .equals() alongside StringBuilder and StringBuffer.',
      'Apply constructor chaining (this() and super()), static semantics, and the complete 4x4 access-modifier visibility matrix (public, protected, default, private).',
      'Predict runtime output under method overriding, dynamic method dispatch, final restrictions, abstract classes, and Java 8+ interfaces with default and static methods.',
      'Classify Java exceptions into Error, Checked Exception and Unchecked RuntimeException, trace try-catch-finally execution, and contrast throw vs throws.',
      'Distinguish Thread vs Runnable and start() vs run(), trace the Thread lifecycle, apply synchronized and wait()/notify(), and compare List, Set and Map implementations with exact time complexities.',
      'Write the 5 standard JDBC steps, explain generational Garbage Collection and System.gc(), and recall the legacy Applet lifecycle methods for old-syllabus MCQs.'
    ],
    prereq: [
      'OOP.1 Object-oriented concepts (encapsulation, inheritance, polymorphism, abstraction)',
      'OOP.2 C++ basics (helpful for contrasting Java vs C++ memory management, pointers and multiple inheritance)',
      'DBMS SQL basics (SELECT, INSERT, UPDATE queries for understanding JDBC Statement and ResultSet)'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Java platform architecture: WORA, JDK vs JRE vs JVM, bytecode pipeline and Java vs C++',
      level: 1,
      blocks: [
        { t: 'p', text: 'Java was created by **James Gosling** and his team at Sun Microsystems (originally named *Oak* in 1991, released publicly as Java in 1995, and later acquired by Oracle). Its defining design promise is **WORA — Write Once, Run Anywhere**: a Java program compiled on one operating system and CPU architecture can run without recompilation on any other machine that has a compatible **Java Virtual Machine (JVM)**.' },
        { t: 'p', text: 'To understand how WORA works, contrast Java with C or C++. A C++ compiler translates `.cpp` source code directly into **native machine code** (`.exe` on Windows, ELF binary on Linux) tied to one specific CPU instruction set and operating system. In Java, the compiler **`javac`** does *not* generate native CPU instructions. Instead, it compiles `.java` source files into a compact, platform-independent intermediate representation called **bytecode**, stored in `.class` files. Each `.class` file begins with the 4-byte magic number `0xCAFEBABE`.' },
        { t: 'svg', svg: jdkJvmSvg, title: 'JDK, JRE and JVM nesting plus the WORA compilation pipeline', caption: 'The .class bytecode is platform-independent; the JVM is platform-dependent (Windows, Linux and macOS each have their own JVM implementation).' },
        { t: 'h', text: 'JDK vs JRE vs JVM: the exact relationship' },
        { t: 'p', text: 'Exam questions frequently test the containment hierarchy `JDK ⊃ JRE ⊃ JVM`. Each layer has a distinct responsibility:' },
        { t: 'list', items: [
          '**JVM (Java Virtual Machine):** An abstract specification and platform-specific runtime engine that loads `.class` bytecode, verifies it for safety, manages heap memory and Garbage Collection, and translates bytecode into native machine instructions for the host OS/CPU. **Crucial distinction:** Java bytecode is platform-independent, but the **JVM itself is platform-dependent**.',
          '**JRE (Java Runtime Environment):** Everything needed to *run* already-compiled Java applications. Formally, `JRE = JVM + Standard Class Libraries` (such as `java.lang`, `java.util`, `java.io`, `java.sql`) plus supporting files. The JRE does *not* include `javac` or debugging tools, so you cannot compile Java source code with only a JRE. (Note: from Java 11 onward, Oracle stopped distributing a standalone JRE installer; the JDK ships the full runtime and `jlink` builds custom runtimes.)',
          '**JDK (Java Development Kit):** The complete toolkit for *developing, compiling, debugging and running* Java programs. Formally, `JDK = JRE + Development Tools` (`javac` compiler, `java` launcher, `javadoc` documentation generator, `jar` archiver, `jdb` debugger, `javap` bytecode disassembler).'
        ] },
        { t: 'callout', kind: 'analogy', title: 'Sheet music, orchestra and music school', text: 'Think of `.class` **bytecode** as standard musical sheet notation — identical in Patna, London or Tokyo. The **JVM** is the local orchestra that reads that notation and plays it on local instruments (Windows, Linux or macOS). The **JRE** is the orchestra plus its library of standard scores, and the **JDK** is the entire music conservatory with composing tools (`javac`) to write new scores.' },
        { t: 'h', text: 'Inside the JVM: ClassLoader, Bytecode Verifier, Runtime Data Areas and Execution Engine' },
        { t: 'p', text: 'When you run `java Main`, the JVM executes a disciplined three-stage architecture:' },
        { t: 'list', items: [
          '**1. ClassLoader Subsystem:** Dynamically loads `.class` files on demand in three phases — **Loading** (reads binary stream via Bootstrap, Platform/Extension, and Application ClassLoaders using the *Parent Delegation Model*), **Linking** (Verification → Preparation of static fields with default values → Resolution of symbolic references), and **Initialization** (runs `static` initialisers and `static {}` blocks).',
          '**2. Bytecode Verifier:** Inspects every loaded `.class` file before execution to ensure stack discipline is never violated, private fields are not illegally accessed, no forged pointers exist, and type conversions are legal. This is a cornerstone of Java’s security model.',
          '**3. Runtime Data Areas:** Five memory regions — **Method Area** (stores class metadata, bytecode, static variables and runtime constant pool; implemented as *Metaspace* in Java 8+), **Heap** (shared across all threads; stores all objects, arrays and the String Constant Pool), **JVM Stack** (one per thread; holds stack frames with local variables and operand stacks), **PC (Program Counter) Register** (one per thread; address of current JVM instruction), and **Native Method Stack** (supports C/C++ native calls via JNI).',
          '**4. Execution Engine:** Combines an **Interpreter** (starts executing bytecode immediately, line by line) with a **JIT (Just-In-Time) Compiler**. The JIT profiles the running program, identifies frequently executed *"hot spots"* (such as tight loops), compiles those hot methods into optimised native machine code, and caches the result so subsequent calls run at near-native C++ speed. The **Garbage Collector (GC)** also lives here, reclaiming unreachable objects from the Heap.'
        ] },
        { t: 'code', lang: 'java', title: 'Minimal Java program and compilation commands', code: 'public class HelloBihar {\n    public static void main(String[] args) {\n        System.out.println("Namaste from JVM!");\n    }\n}\n// Compile: javac HelloBihar.java   -> produces HelloBihar.class (bytecode)\n// Run:     java HelloBihar         -> JVM invokes main(String[] args)' },
        { t: 'p', text: 'Notice every word of `public static void main(String[] args)`: **`public`** so the JVM (outside the class) can invoke it; **`static`** so the JVM can call it without first instantiating an object of `HelloBihar`; **`void`** because `main` returns nothing to the JVM; and **`String[] args`** to receive command-line arguments. Furthermore, if a `.java` file declares a `public class Foo`, the filename *must* match `Foo.java` (case-sensitive).' },
        { t: 'h', text: 'Java vs C++: high-frequency exam comparison' },
        { t: 'table', title: 'Key differences between C++ and Java', head: ['Feature', 'C++', 'Java'], rows: [
          ['Platform portability', 'Platform-dependent (compiles to native machine code)', 'Platform-independent bytecode (WORA via JVM)'],
          ['Execution model', 'Compiled only', 'Both compiled (`javac` → bytecode) and interpreted + JIT'],
          ['Pointers', 'Explicit pointers and pointer arithmetic supported', 'No explicit pointers (safe object references only)'],
          ['Memory management', 'Manual (`new` / `delete`, destructors)', 'Automatic Heap Garbage Collection (no destructors)'],
          ['Multiple inheritance of classes', 'Supported (creates diamond state problem; needs `virtual`)', 'Not supported for classes; multiple inheritance of *type* via `interfaces`'],
          ['Operator overloading', 'Supported (e.g., `+`, `<<`, `[]`)', 'Not user-definable (only built-in `+` string concatenation)'],
          ['Global variables & standalone functions', 'Supported outside classes', 'Not supported — every method/field belongs to a class or interface'],
          ['Method binding default', 'Static (early) binding unless marked `virtual`', 'Dynamic (late) binding by default for non-static, non-final, non-private methods'],
          ['`goto` & preprocessor', 'Supports `goto`, `#include`, `#define`', '`goto` is a reserved unused keyword; no preprocessor (`import` instead)'],
          ['`char` size & encoding', '1 byte (ASCII / narrow character)', '2 bytes (16-bit unsigned UTF-16 Unicode)']
        ] },
        { t: 'callout', kind: 'trap', title: 'Is Java 100% pure object-oriented?', text: 'No! A favourite viva and MCQ trick asks whether Java is a *pure* OOP language. Java is **not 100% pure OOP** because it retains **8 primitive data types** (`byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`) that are not objects, and it supports `static` methods/fields accessed without creating objects (Smalltalk is a classic example of a pure OOP language).' },
        { t: 'example', n: '1.1', level: 1, title: 'Tracing JDK, JRE and JVM roles across compilation and deployment', problem: 'A developer writes `Payroll.java` on a Windows laptop, compiles it, and sends the compiled file to a Linux server that only has a JRE installed. Which tool compiles the file, what file is sent, and can the Linux server run it?', recognise: 'Separate development-time tools (JDK) from runtime execution (JRE/JVM) and platform-independent bytecode.', method: 'Match each phase to JDK, `.class` bytecode, and JRE/JVM.', steps: [
          'On Windows, the developer needs the **JDK** so `javac Payroll.java` can compile `Payroll.java` into `Payroll.class` (platform-independent bytecode).',
          'Only `Payroll.class` (or a `.jar` packaging it) needs to be copied to the Linux server.',
          'On Linux, the installed **JRE** contains the Linux-specific **JVM** and standard libraries, which loads, verifies and executes `Payroll.class` via `java Payroll` without recompilation.'
        ], answer: 'Compiled by `javac` (JDK); `Payroll.class` bytecode is transferred; yes, the Linux JRE runs it directly.', verify: 'WORA means `.class` is portable across OSes while the Linux JRE provides the OS-specific JVM needed to execute it.' },
        { t: 'hinglish', text: '**Hinglish recap:** Yaad rakho `JDK > JRE > JVM`. Code likhne aur compile karne (`javac`) ke liye **JDK** chahiye, sirf chalane ke liye **JRE** (jismein **JVM** + libraries hoti hain). `.class` bytecode platform-independent hota hai, lekin **JVM platform-dependent** hota hai. Aur Java 100% pure OOP nahi hai kyunki ismein 8 primitive types hote hain.' }
      ]
    },
    {
      id: 't2',
      title: '2. Data types, operators, control flow, arrays and String vs StringBuilder vs StringBuffer',
      level: 1,
      blocks: [
        { t: 'p', text: 'Java is a **statically typed** and **strongly typed** language: every variable must be declared with a type before use, and the compiler checks type compatibility strictly. Unlike C and C++ — where `int` can be 2 or 4 bytes depending on the compiler and CPU — Java fixes the **exact byte size and bit representation** of every primitive type in the Java Language Specification so that arithmetic behaves identically on every platform.' },
        { t: 'h', text: 'The 8 primitive data types (exact sizes and ranges)' },
        { t: 'table', title: 'All 8 Java primitive data types', head: ['Type', 'Size', 'Range / values', 'Default (field)', 'Wrapper class'], rows: [
          ['`byte`', '1 byte (8 bits)', '−128 to 127 (−2^{7} to 2^{7} − 1)', '0', '`Byte`'],
          ['`short`', '2 bytes (16 bits)', '−32,768 to 32,767 (−2^{15} to 2^{15} − 1)', '0', '`Short`'],
          ['`int`', '4 bytes (32 bits)', '−2^{31} to 2^{31} − 1 (~ ±2.14 × 10^{9})', '0', '`Integer`'],
          ['`long`', '8 bytes (64 bits)', '−2^{63} to 2^{63} − 1 (suffix `L`, e.g. `100L`)', '0L', '`Long`'],
          ['`float`', '4 bytes (32 bits)', 'IEEE 754 single precision (~6–7 digits; suffix `f`)', '0.0f', '`Float`'],
          ['`double`', '8 bytes (64 bits)', 'IEEE 754 double precision (~15 digits; default decimal)', '0.0d', '`Double`'],
          ['`char`', '2 bytes (16 bits)', 'Unsigned UTF-16: `0` to `65,535` (`\\u0000` to `\\uffff`)', '`\\u0000`', '`Character`'],
          ['`boolean`', 'JVM-dependent (~1 bit logically)', '`true` or `false` ONLY (never `0` or `1`)', '`false`', '`Boolean`']
        ] },
        { t: 'callout', kind: 'exam', title: 'Two classic Bihar STET / TRE primitive traps', text: '1. **`char` is 2 bytes (16-bit unsigned UTF-16)** in Java — NOT 1 byte as in C/C++ — so Java can natively store Devanagari, Hindi and international Unicode characters.\n2. **`boolean` cannot be converted to or from `int`**: `if (1)` is a **compile-time error** in Java (unlike C/C++). Also, **local variables** inside a method have *no* default value — reading an uninitialised local variable fails to compile!' },
        { t: 'p', text: '**Type conversion (widening vs narrowing):** Automatic **widening** moves safely from a smaller to a larger range: `byte → short → int → long → float → double` (and `char → int`). Going the opposite way requires an explicit **narrowing cast**, such as `int x = (int) 9.8;` (truncates to `9`). Notice an important arithmetic promotion rule: in Java, arithmetic on `byte`, `short`, or `char` operands is automatically promoted to **`int`**. Thus `byte a = 10, b = 20; byte c = a + b;` causes a compile error unless written as `byte c = (byte) (a + b);`.' },
        { t: 'p', text: '**Wrapper classes, Autoboxing and Unboxing:** Because Java Collections (like `ArrayList<Integer>`) only hold objects and not primitives, every primitive has an immutable wrapper class in `java.lang`. Introduced in Java 5, **autoboxing** automatically converts a primitive to its wrapper (`Integer obj = 42;` compiles to `Integer.valueOf(42)`), and **unboxing** converts a wrapper back to its primitive (`int n = obj;` compiles to `obj.intValue()`). Beware of two subtleties: unboxing a `null` wrapper throws `NullPointerException`, and `Integer.valueOf()` caches values from **`−128` to `127`**, so `Integer a = 100, b = 100; a == b` is `true`, whereas `Integer x = 200, y = 200; x == y` is `false`!' },
        { t: 'h', text: 'Operators, control flow and arrays' },
        { t: 'p', text: 'Java supports standard C-family arithmetic, relational, logical (`&&`, `||`, `!` with short-circuit evaluation), bitwise (`&`, `|`, `^`, `~`, `<<`, `>>`), ternary (`?:`), and assignment operators, plus two Java-specific operators frequently asked in exams: **`>>>` (unsigned right shift)**, which always fills leading bits with `0` even for negative numbers (unlike signed `>>` which preserves the sign bit), and **`instanceof`**, which tests whether an object reference is an instance of a given class or interface at runtime.' },
        { t: 'p', text: 'Control flow includes `if-else`, `switch` (supports `byte`, `short`, `char`, `int`, `enum`, and since Java 7, `String` — never `long`, `float`, `double`, or `boolean`), `while`, `do-while`, standard `for`, **enhanced `for-each`** (`for (int x : arr)`), and **labelled `break` / `continue`** to exit outer nested loops cleanly without `goto`.' },
        { t: 'p', text: '**Arrays in Java are objects** allocated on the Heap, even arrays of primitives (`int[] a = new int[5];`). Array indices are 0-based and checked at runtime — out-of-range access throws `ArrayIndexOutOfBoundsException` (unlike C/C++ silent memory corruption). Note the exam favourite: an array’s size is a **`final` field `arr.length`** (no parentheses), whereas a `String`’s length is a **method `str.length()`** (with parentheses). Multi-dimensional arrays are arrays of arrays, so Java naturally supports **jagged arrays** where each row has a different length.' },
        { t: 'h', text: 'String, String Constant Pool, StringBuilder and StringBuffer' },
        { t: 'p', text: 'In Java, **`java.lang.String`** is a `final`, **immutable** class: once a `String` object is created, its character sequence can never be modified. Any operation like `s.concat("2027")` or `s.toUpperCase()` returns a *new* `String` object while leaving `s` unchanged. Immutability enables thread-safety, safe `HashMap` keys (cached `hashCode`), security (class names, database URLs, file paths cannot be altered after validation), and **String interning**.' },
        { t: 'svg', svg: stringPoolSvg, title: 'Stack references, Heap and the String Constant Pool (SCP)', caption: 'String literals share a single pooled object in the SCP; new String(...) always allocates a fresh object in the general Heap.' },
        { t: 'p', text: 'When you write a string literal `String s1 = "Java";`, the JVM checks the **String Constant Pool (SCP)** (stored inside the Heap since Java 7). If `"Java"` already exists, `s1` reuses that reference; otherwise it creates one in the pool. When you write `String s3 = new String("Java");`, the `new` keyword *always* allocates a distinct object in the non-pool Heap. Consequently, **`==` compares memory references (addresses)**, whereas **`.equals()` compares character contents**. Calling `s3.intern()` returns the canonical pooled reference from the SCP.' },
        { t: 'table', title: 'String vs StringBuilder vs StringBuffer', head: ['Property', '`String`', '`StringBuilder` (Java 5+)', '`StringBuffer` (Java 1.0)'], rows: [
          ['Mutability', 'Immutable (cannot change in place)', 'Mutable (modifies internal array)', 'Mutable (modifies internal array)'],
          ['Thread safety', 'Thread-safe (due to immutability)', 'Not thread-safe (methods not `synchronized`)', 'Thread-safe (methods are `synchronized`)'],
          ['Performance in loops', 'Slow ($O(n^2)$ copies in loop concatenation)', 'Fastest (no lock overhead)', 'Slower than `StringBuilder` due to locking'],
          ['Storage', 'String Constant Pool + Heap', 'Heap only', 'Heap only'],
          ['`.equals()` behaviour', 'Overridden to compare content', 'Inherited from `Object` (compares reference!)', 'Inherited from `Object` (compares reference!)'],
          ['Best use case', 'Fixed text, constants, map keys', 'Single-threaded string building/loops', 'Multi-threaded shared mutable text']
        ] },
        { t: 'code', lang: 'java', title: 'String Pool == vs .equals() and StringBuilder mutation', code: 'String s1 = "Bihar";\nString s2 = "Bihar";\nString s3 = new String("Bihar");\nSystem.out.println(s1 == s2);        // true  (same SCP object)\nSystem.out.println(s1 == s3);        // false (SCP vs Heap object)\nSystem.out.println(s1.equals(s3));   // true  (same characters)\nSystem.out.println(s1 == s3.intern()); // true (intern returns SCP ref)\n\nStringBuilder sb = new StringBuilder("STET");\nsb.append(" 2027"); // mutates in place\nSystem.out.println(sb.toString());   // STET 2027' },
        { t: 'example', n: '2.1', level: 1, title: 'Tracing primitive byte overflow and narrowing casts', problem: 'What is the output of the following Java snippet?\n`byte b = 127; b++; System.out.println(b);`', recognise: '`byte` is signed 8-bit (−128 to 127); `b++` performs an implicit narrowing cast `(byte)(b + 1)`.', method: 'Add 1 in 8-bit two’s complement and wrap around.', steps: [
          '127 in 8-bit signed binary is `0111 1111`.',
          'Unlike `b = b + 1` (which fails to compile because `b + 1` is `int`), compound operators like `b++` and `b += 1` implicitly cast back to `byte`.',
          'Adding 1 produces `1000 0000`, which represents **−128** in 8-bit two’s complement.'
        ], answer: '`−128`', verify: 'Range of `byte` is `−128` to `+127`; incrementing the maximum wraps silently to the minimum.' },
        { t: 'example', n: '2.2', level: 2, title: 'String Pool reference equality (`==`) vs content equality (`.equals()`)', problem: 'Predict the output of:\n`String a = "CS"; String b = "CS"; String c = new String("CS"); String d = "C" + "S"; String e = "C"; String f = e + "S";`\nEvaluate `a == b`, `a == c`, `a == d`, `a == f`, and `a.equals(f)`.', recognise: 'Compile-time constant expressions are folded into the String Pool; runtime concatenations create new Heap objects.', method: 'Determine whether each reference points to the SCP literal `"CS"` or a fresh Heap object.', steps: [
          '`a` and `b` are identical literals → both point to `"CS"` in SCP → `a == b` is **`true`**.',
          '`c` uses `new String("CS")` → distinct Heap object → `a == c` is **`false`**.',
          '`d = "C" + "S"` joins two compile-time constants; `javac` folds it to `"CS"` in SCP → `a == d` is **`true`**.',
          '`f = e + "S"` involves a non-final variable `e`, so concatenation happens at runtime (via `StringBuilder`/`invokedynamic`), creating a new Heap object → `a == f` is **`false`**.',
          '`a.equals(f)` compares characters `"CS"` vs `"CS"` → **`true`**.'
        ], answer: '`true`, `false`, `true`, `false`, `true`.', verify: 'Compile-time constants share SCP; runtime concatenations allocate on the Heap, yet `.equals()` still compares content.' },
        { t: 'example', n: '2.3', level: 2, title: 'Why `String` immutability matters in method calls', problem: 'What does this code print?\n`String s = "Patna"; s.concat(" Junction"); StringBuilder sb = new StringBuilder("Patna"); sb.append(" Junction"); System.out.println(s + " | " + sb);`', recognise: '`String.concat()` returns a new object without mutating `s`; `StringBuilder.append()` mutates `sb` in place.', method: 'Track whether the returned reference is assigned back.', steps: [
          '`s.concat(" Junction")` creates `"Patna Junction"`, but the return value is discarded; `s` still points to `"Patna"`.',
          '`sb.append(" Junction")` modifies the internal character buffer of `sb` directly to `"Patna Junction"`.',
          'Printing `s + " | " + sb` outputs `Patna | Patna Junction`.'
        ], answer: '`Patna | Patna Junction`', verify: 'To update `s`, one would have to reassign: `s = s.concat(" Junction");`.' },
        { t: 'hinglish', text: '**Hinglish recap:** 8 primitives ke exact size rat lo — khaas kar **`char` = 2 bytes** (UTF-16) aur **`boolean`** sirf `true`/`false` leta hai. `String` **immutable** hai aur String Pool mein rehta hai; `==` address check karta hai aur `.equals()` content. Loop mein bar-bar string jodna ho toh **StringBuilder** (fast, non-sync) ya **StringBuffer** (thread-safe, sync) use karo.' }
      ]
    },
    {
      id: 't3',
      title: '3. Classes, objects, constructors, this, super, static and packages / access modifiers',
      level: 1,
      blocks: [
        { t: 'p', text: 'A **class** is a blueprint defining state (instance variables/fields) and behaviour (methods). An **object** is a runtime instance of that class created on the Heap with the `new` operator (`Student s = new Student();`). Here `s` is a **reference variable** on the Stack holding the reference to the Heap object, not the object itself. Assigning `Student s2 = s;` copies the reference so both variables alias the same object.' },
        { t: 'h', text: 'Constructors, overloading and constructor chaining (`this()` & `super()`)' },
        { t: 'p', text: 'A **constructor** is a special block invoked automatically by `new` to initialise a newly created object. Its exact rules are heavily tested:' },
        { t: 'list', items: [
          'A constructor has the **exact same name** as its class and **no return type** — not even `void`. (Adding `void` turns it into an ordinary method!)',
          '**Default constructor rule:** If and only if a class defines *zero* constructors, the compiler automatically synthesises a public/package-matching no-argument default constructor that calls `super()`. The moment you write *any* parameterised constructor, the compiler **stops generating the default constructor**.',
          'Constructors can be **overloaded** (same name, different parameter list) and can have any access modifier (`private` constructors are used in Singleton and utility classes like `Math`), but constructors are **never inherited**, and cannot be `static`, `final`, or `abstract`.'
        ] },
        { t: 'p', text: 'The keywords **`this`** and **`super`** serve two distinct roles each: as object references (`this.x` refers to the current object’s field, shadowing a local parameter `x`; `super.x` or `super.show()` accesses the immediate parent class’s hidden field or overridden method), and as constructor calls (**`this(...)`** invokes another overloaded constructor in the *same* class; **`super(...)`** invokes a parent class constructor). **Mandatory compiler rule:** `this(...)` or `super(...)` must be the **very first statement** in a constructor, which means a constructor can *never* contain both `this(...)` and `super(...)`. If you write neither, the compiler silently inserts `super();` as line 1.' },
        { t: 'h', text: 'The `static` keyword: class-level members' },
        { t: 'p', text: 'A **`static`** member belongs to the **class itself** (stored in the Method Area/Metaspace) rather than to individual instances, and is shared across all objects of that class:' },
        { t: 'list', items: [
          '**`static` variable:** One shared copy per class (e.g., `static int count = 0;` to count total objects created).',
          '**`static` method:** Can be called via `ClassName.method()` without creating an object. **Crucial restriction:** a `static` method *cannot* directly access non-static (instance) fields or methods, and **cannot use `this` or `super`**, because no object instance exists when it runs.',
          '**`static` initialiser block (`static { ... }`):** Executes **exactly once** when the class is first loaded into memory by the ClassLoader, *before* `main()` and before any constructor runs.',
          '**`static` nested class:** The only kind of class in Java that can be declared `static` (a top-level class cannot be `static`). It does not hold an implicit reference to an outer class instance.'
        ] },
        { t: 'code', lang: 'java', title: 'Constructor chaining, static block and this/super', code: 'class Person {\n    String name;\n    Person(String name) {\n        this.name = name;\n    }\n}\nclass Candidate extends Person {\n    static String exam = "BPSC TRE";\n    static { System.out.println("Static block runs once on class load"); }\n    int roll;\n    Candidate(String name) {\n        this(name, 101); // calls overloaded constructor in same class\n    }\n    Candidate(String name, int roll) {\n        super(name);     // must be first statement; calls Person(String)\n        this.roll = roll;\n    }\n}' },
        { t: 'h', text: 'Packages and the exact 4×4 access-modifier visibility table' },
        { t: 'p', text: 'A **package** is a namespace grouping related classes and interfaces (e.g., `java.util`, `java.sql`, `in.bihar.academy`), preventing naming collisions and providing package-level encapsulation. The `package` statement must be the first non-comment line in a `.java` file, followed by `import` statements. Note that **`java.lang.*`** is imported automatically in every Java file (giving direct access to `String`, `System`, `Object`, `Math`, `Thread` and wrapper classes), whereas `java.util.*` must be imported explicitly. Importing `java.util.*` does *not* import subpackages like `java.util.concurrent`.' },
        { t: 'p', text: 'Java provides **four access levels** controlled by three keywords (`public`, `protected`, `private`) and the absence of a keyword (**default / package-private**). Memorise this exact 4×4 visibility matrix — it is directly tested in almost every Java exam:' },
        { t: 'table', title: 'Java 4×4 Access Modifier Visibility Matrix', head: ['Access Modifier', 'Same Class', 'Same Package (non-subclass)', 'Different Package (subclass)', 'Different Package (non-subclass)'], rows: [
          ['`public`', 'Yes', 'Yes', 'Yes', 'Yes'],
          ['`protected`', 'Yes', 'Yes', 'Yes (via inheritance)', 'No'],
          ['default (package-private)', 'Yes', 'Yes', 'No', 'No'],
          ['`private`', 'Yes', 'No', 'No', 'No']
        ] },
        { t: 'callout', kind: 'trap', title: 'Two subtle access-modifier rules', text: '1. **Top-level classes** can only be `public` or default (package-private) — a top-level class can *never* be `private` or `protected`.\n2. **Default vs `protected`:** The *only* difference between default and `protected` is column 3 — a **subclass in a different package** can access a `protected` member (through inheritance/its own subclass reference), whereas default denies all cross-package access.' },
        { t: 'example', n: '3.1', level: 2, title: 'Tracing static block, parent constructor and child constructor order', problem: 'What is the exact output when `new Child();` runs given:\n`class Parent { static { System.out.print("PS "); } Parent() { System.out.print("PC "); } }`\n`class Child extends Parent { static { System.out.print("CS "); } Child() { System.out.print("CC "); } }`', recognise: 'Class loading runs static blocks parent-first; object creation runs constructors parent-first.', method: 'Trace JVM ClassLoader initialization, then implicit `super()` in `Child()`.', steps: [
          'Loading `Child` triggers loading `Parent` first → `Parent` static block prints `PS `.',
          'Next, `Child` static block executes → prints `CS `.',
          'Now `new Child()` starts `Child()`, whose implicit first line is `super()` → `Parent()` runs and prints `PC `.',
          'Control returns to `Child()` body → prints `CC `.'
        ], answer: '`PS CS PC CC `', verify: 'Static blocks run once per class (parent → child) before any constructor runs (parent → child).' },
        { t: 'example', n: '3.2', level: 2, title: 'Checking 4×4 access-modifier visibility across packages', problem: 'Class `A` in package `p1` declares four fields: `public int a`, `protected int b`, `int c` (default), `private int d`. Class `B extends A` is in package `p2`, and unrelated class `C` is also in package `p2`. Which fields of `A` can `B` and `C` access?', recognise: 'Apply columns 3 (different package subclass) and 4 (different package non-subclass) of the 4×4 matrix.', method: 'Check each modifier against `B` (`p2`, subclass) and `C` (`p2`, non-subclass).', steps: [
          'For `B` (different package, **subclass**): `public a` = Yes; `protected b` = Yes (inherited); default `c` = No; `private d` = No.',
          'For `C` (different package, **non-subclass**): `public a` = Yes; `protected b` = No; default `c` = No; `private d` = No.'
        ], answer: '`B` can access `a` and `b`; `C` can access only `a`.', verify: 'Only `public` crosses package boundaries for unrelated classes; `protected` adds cross-package subclass access.' },
        { t: 'hinglish', text: '**Hinglish recap:** Constructor ka naam class ke jaisa hota hai aur return type (yahan tak ki `void` bhi) nahi hota. `this()` aur `super()` constructor ki pehli line honi chahiye, isliye dono ek saath nahi aa sakte. `static` method mein `this`/`super` allowed nahi. Aur 4×4 table yaad rakho: **`protected` aur default ka fark sirf dusre package ke subclass mein hota hai**.' }
      ]
    },
    {
      id: 't4',
      title: '4. Inheritance, method overriding, final keyword, dynamic method dispatch and Object class',
      level: 2,
      blocks: [
        { t: 'p', text: '**Inheritance** (`extends`) lets a subclass acquire non-private fields and methods of a superclass, promoting code reuse and modelling an **IS-A** relationship (e.g., `SavingsAccount extends BankAccount`). Java supports **single**, **multilevel** (`A → B → C`), and **hierarchical** (`A → B`, `A → C`) inheritance for classes. Java deliberately forbids **multiple inheritance of classes** (`class C extends A, B` is a compile error) to avoid the C++ *diamond problem* of ambiguous state and constructors.' },
        { t: 'h', text: 'Method overloading vs Method overriding' },
        { t: 'p', text: 'Polymorphism in Java takes two forms: **compile-time (static) polymorphism** via **method overloading**, and **runtime (dynamic) polymorphism** via **method overriding**.' },
        { t: 'table', title: 'Method Overloading vs Method Overriding', head: ['Dimension', 'Method Overloading', 'Method Overriding'], rows: [
          ['Where it occurs', 'Within the same class (or subclass adding new signature)', 'Across superclass and subclass (IS-A relationship)'],
          ['Method signature', 'Same name, **different parameter list** (count, type, or order)', 'Exact **same name and parameter list**'],
          ['Return type', 'Can be anything (changing *only* return type is a compile error)', 'Same type or a **covariant** (subtype) return type (Java 5+)'],
          ['Access modifier', 'No restriction', 'Cannot be *more restrictive* (e.g., `protected` → `public` OK; `public` → `private` illegal)'],
          ['Checked exceptions', 'No restriction', 'Cannot throw *broader* or new checked exceptions than superclass method'],
          ['`static` / `final` / `private`', 'Can be overloaded', 'Cannot be overridden (`static` is *hidden*, not overridden)'],
          ['Binding time', 'Compile-time (static/early binding)', 'Runtime (dynamic/late binding via JVM vtable)']
        ] },
        { t: 'h', text: 'Dynamic Method Dispatch (Runtime Polymorphism)' },
        { t: 'p', text: '**Dynamic method dispatch** is the mechanism by which a call to an overridden method is resolved at **runtime** rather than compile time. When a superclass reference variable points to a subclass object — called **upcasting** (`Animal a = new Dog();`) — the **compiler** checks that the method exists on the *reference type* (`Animal`), while the **JVM at runtime** invokes the overridden version belonging to the *actual object type* (`Dog`).' },
        { t: 'callout', kind: 'trap', title: 'Fields and `static` methods are NOT polymorphic!', text: 'Dynamic dispatch applies **only to non-static, non-final, non-private instance methods**. If both `Parent` and `Child` declare `int x` or `static void show()`, then for `Parent p = new Child();`, `p.x` and `p.show()` resolve at **compile time** using the reference type `Parent`, NOT `Child`! This is called **field shadowing** and **method hiding**.' },
        { t: 'h', text: 'The `final` keyword: three distinct uses' },
        { t: 'p', text: 'The **`final`** keyword imposes immutability or prevents further extension depending on where it is placed:' },
        { t: 'list', items: [
          '**`final` variable (constant):** Can be assigned **only once**. For a primitive (`final int MAX = 100;`), the value cannot change. For an object reference (`final List<String> list = new ArrayList<>();`), the reference cannot be reassigned to another list, *though the object’s internal contents can still be mutated* (`list.add("A")` is legal!). A **blank `final` instance variable** is declared without initialising and must be assigned in every constructor.',
          '**`final` method:** Cannot be **overridden** by any subclass (though it *can* be overloaded and inherited).',
          '**`final` class:** Cannot be **extended (subclassed)**. Classic JDK examples: `java.lang.String`, `java.lang.Math`, `java.lang.System`, and all wrapper classes (`Integer`, `Double`, etc.).'
        ] },
        { t: 'h', text: 'The cosmic superclass: `java.lang.Object`' },
        { t: 'p', text: 'Every class in Java implicitly extends **`java.lang.Object`** if no explicit `extends` clause is written. Consequently, every Java object inherits 11 methods from `Object`, of which these are exam essentials:' },
        { t: 'list', items: [
          '**`toString()`:** Returns a string representation of the object. Default implementation returns `ClassName@hexHashCode`; classes override it for readable printing.',
          '**`equals(Object obj)`:** Default implementation compares object references (`this == obj`). Classes like `String` and `Integer` override it for logical content equality.',
          '**`hashCode()`:** Returns an `int` hash bucket value used by `HashMap` and `HashSet`. **Mandatory contract:** if `a.equals(b)` is `true`, then `a.hashCode() == b.hashCode()` *must* be `true` (the converse is not required — two unequal objects may collide with the same hash code). Whenever you override `equals()`, you must also override `hashCode()`.',
          '**`getClass()`:** `final` method returning the runtime `Class<?>` metadata object.',
          '**`wait()`, `notify()`, `notifyAll()`:** `final` methods for inter-thread monitor coordination (covered in Topic 7).',
          '**`clone()`:** Protected method for shallow copying (requires implementing marker interface `Cloneable`).'
        ] },
        { t: 'code', lang: 'java', title: 'Dynamic method dispatch vs static method hiding and field shadowing', code: 'class Shape {\n    String label = "Shape";\n    void draw() { System.out.println("Drawing Shape"); }\n    static void info() { System.out.println("Static Shape"); }\n}\nclass Circle extends Shape {\n    String label = "Circle";\n    @Override void draw() { System.out.println("Drawing Circle"); }\n    static void info() { System.out.println("Static Circle"); }\n}\npublic class Demo {\n    public static void main(String[] args) {\n        Shape s = new Circle(); // upcasting\n        s.draw();               // Drawing Circle (runtime polymorphism)\n        s.info();               // Static Shape   (compile-time hiding)\n        System.out.println(s.label); // Shape     (no field polymorphism)\n    }\n}' },
        { t: 'example', n: '4.1', level: 2, title: 'Tracing dynamic dispatch, field shadowing and static hiding', problem: 'Given `Shape s = new Circle();` in the code above, why does `s.draw()` print `"Drawing Circle"` while `s.info()` prints `"Static Shape"` and `s.label` prints `"Shape"`?', recognise: 'Instance methods use runtime (dynamic) binding; `static` methods and fields use compile-time (static) binding.', method: 'Check the declaration of each member (`draw`, `info`, `label`) against reference type `Shape` vs runtime object `Circle`.', steps: [
          '`draw()` is a non-static, non-final instance method overridden in `Circle` → JVM dispatches on the runtime object (`Circle`) → `"Drawing Circle"`.',
          '`info()` is `static` → resolved at compile time using the reference type `Shape` (method hiding) → `"Static Shape"`.',
          '`label` is an instance field → Java never dispatches fields dynamically; reference type `Shape` wins → `"Shape"`.'
        ], answer: '`Drawing Circle`, `Static Shape`, `Shape`.', verify: 'Only overridden non-static instance methods participate in dynamic method dispatch.' },
        { t: 'example', n: '4.2', level: 2, title: 'Checking `final` reference mutability and `equals`/`hashCode` contract', problem: 'Is `final StringBuilder sb = new StringBuilder("A"); sb.append("B");` valid? And if two `Employee` objects satisfy `e1.equals(e2) == true`, must `e1.hashCode() == e2.hashCode()` hold?', recognise: '`final` locks the reference variable, not the object state; `equals` implies equal `hashCode`.', method: 'Evaluate both rules against the JLS and `Object` contract.', steps: [
          '`sb` is a `final` reference, so `sb = new StringBuilder("C");` would fail to compile. However, `sb.append("B")` mutates the existing object without reassigning `sb` → **valid**, prints `"AB"`.',
          'By the `Object.hashCode()` contract, equal objects (`e1.equals(e2) == true`) **must** return identical `hashCode()` values, otherwise `HashMap` and `HashSet` will fail to locate `e2` when searching with `e1`.'
        ], answer: 'Yes, `sb.append("B")` is valid; yes, `e1.hashCode() == e2.hashCode()` is mandatory.', verify: '`final` prevents reference reassignment; `equals()` ⇒ same `hashCode()`, though same `hashCode()` does not force `equals()`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Overloading compile-time par hota hai (different parameters); overriding runtime par (same signature, parent-child). `Parent p = new Child()` mein sirf **instance methods** dynamically dispatch hote hain — `static` methods aur variables reference type (`Parent`) se resolve hote hain. `final` variable = constant, `final` method = no override, `final` class = no inheritance. Aur har class ka ultimate parent **`Object`** hota hai.' }
      ]
    },
    {
      id: 't5',
      title: '5. Abstract classes vs Interfaces: Java 8+ default/static methods and multiple inheritance',
      level: 2,
      blocks: [
        { t: 'p', text: '**Abstraction** hides internal implementation details and exposes only essential behaviour. Java provides two complementary mechanisms for abstraction: **`abstract` classes** (partial abstraction, 0–100%) and **`interface`s** (pure behavioural contracts, historically 100% abstract and enriched with `default` and `static` methods since Java 8).' },
        { t: 'h', text: 'Abstract classes: rules and design role' },
        { t: 'p', text: 'An **`abstract` class** is declared with the `abstract` modifier and **cannot be instantiated directly** with `new`. It exists to be subclassed (`extends`) and can hold both **abstract methods** (declarations without a body, ending in `;`) and **concrete methods** (with full implementations), as well as instance fields (mutable or `final`), `static` members, and **constructors**. Why does an abstract class have a constructor if you cannot call `new AbstractClass()`? Because every concrete subclass calls `super(...)` to initialise the inherited fields defined in the abstract superclass!' },
        { t: 'list', items: [
          'If a class contains *even one* `abstract` method, the class **must** be declared `abstract`. Conversely, an `abstract` class may contain **zero** `abstract` methods (useful simply to prevent direct instantiation).',
          'A concrete subclass extending an `abstract` class must implement **all** inherited abstract methods, or else the subclass itself must also be declared `abstract`.',
          'An `abstract` method can **never** be `private`, `static`, or `final` (all three prevent overriding, which contradicts the purpose of `abstract`).'
        ] },
        { t: 'h', text: 'Interfaces: contracts, implicit modifiers and Java 8+ / 9+ evolution' },
        { t: 'p', text: 'An **`interface`** defines a **CAN-DO** capability contract (e.g., `Comparable`, `Serializable`, `Runnable`, `AutoCloseable`). A class adopts an interface using **`implements`** (and may implement arbitrarily many comma-separated interfaces), while one interface inherits from one or more other interfaces using **`extends`** (`interface C extends A, B`).' },
        { t: 'list', items: [
          '**Implicit field modifiers:** Every variable declared inside an interface is implicitly **`public static final`** (a compile-time constant) — it must be initialised at declaration and cannot hold mutable per-instance state.',
          '**Implicit method modifiers:** Every ordinary method without a body in an interface is implicitly **`public abstract`**. Therefore, when a class implements an interface method, it **must** declare it **`public`** (forgetting `public` gives package-private access, causing a compile error for reducing visibility!).',
          '**No constructors:** An interface cannot have constructors and cannot be instantiated directly.',
          '**Java 8 `default` methods:** Allow an interface to supply a concrete method body (`default void log() { ... }`) so existing libraries (like `Collection.stream()` and `List.sort()`) could evolve without breaking millions of existing implementing classes. Implementing classes may inherit or override `default` methods.',
          '**Java 8 `static` methods:** Utility methods belonging strictly to the interface itself (`InterfaceName.helper()`). They are **not inherited** by implementing classes.',
          '**Java 9 `private` methods:** Private helper methods inside an interface to share code between two `default` or `static` methods without exposing them publicly.',
          '**Functional & Marker interfaces:** A **functional interface** (`@FunctionalInterface`, e.g., `Runnable`, `Comparator`) has **exactly one abstract method** (SAM) and can be implemented via a **lambda expression** (`() -> ...`). A **marker (tagging) interface** has *zero* methods (`Serializable`, `Cloneable`) and signals metadata to the JVM.'
        ] },
        { t: 'h', text: 'How Java achieves multiple inheritance without the C++ diamond state problem' },
        { t: 'p', text: 'In C++, if `Class D` inherits from both `B` and `C`, and both `B` and `C` inherit from `A` (which owns an instance variable `int id`), `D` ends up with **two ambiguous copies of `A::id`** and ambiguous constructor calls unless `virtual` inheritance is carefully engineered. Java eliminates this **diamond state problem** completely: a class can `extends` **at most one** superclass (single inheritance of *state/implementation*), while it can `implements` **any number of interfaces** (multiple inheritance of *type/behaviour*). Because interfaces cannot hold mutable instance fields or constructors, no duplicate state can ever exist.' },
        { t: 'p', text: 'What if a class implements two interfaces `A` and `B` that both define a Java 8 **`default` method with the exact same signature** `void greet()`? The Java compiler refuses to guess and emits a **compile-time error** forcing the implementing class to override `greet()`. Inside the override, the class can explicitly pick either version using **`A.super.greet()`** or **`B.super.greet()`**.' },
        { t: 'table', title: 'Abstract Class vs Interface — Complete Exam Comparison', head: ['Feature', 'Abstract Class', 'Interface (Java 8+)'], rows: [
          ['Keyword to inherit', '`extends` (single class only)', '`implements` (multiple interfaces allowed); interface `extends` interface'],
          ['Multiple inheritance', 'No (a class can extend only 1 class)', 'Yes (a class can implement many interfaces)'],
          ['Fields / variables', 'Instance, `static`, `final`, non-`final`, any visibility', 'Always implicitly `public static final` constants only'],
          ['Methods', 'Abstract + concrete, any access modifier', '`public abstract`, Java 8 `default`/`static`, Java 9 `private`'],
          ['Constructors', 'Yes (invoked via `super()` by subclass)', 'No constructors allowed'],
          ['Relationship modelled', '**IS-A** with shared state/code (e.g., `Vehicle → Car`)', '**CAN-DO** capability contract (e.g., `Comparable`, `Flyable`)']
        ] },
        { t: 'code', lang: 'java', title: 'Java 8 default method diamond resolution via InterfaceName.super', code: 'interface Printer {\n    default void status() { System.out.println("Printer ready"); }\n    static void info() { System.out.println("Hardware device"); }\n}\ninterface Scanner {\n    default void status() { System.out.println("Scanner ready"); }\n}\nclass AllInOne implements Printer, Scanner {\n    @Override\n    public void status() {\n        Printer.super.status(); // explicitly resolves diamond conflict\n        Scanner.super.status();\n    }\n}' },
        { t: 'example', n: '5.1', level: 2, title: 'Resolving interface visibility and default-method conflicts', problem: 'Consider `interface Flyable { int MAX_ALT = 1000; void fly(); }` and `class Drone implements Flyable { void fly() { System.out.println(MAX_ALT); } }`. Will this compile? Why or why not?', recognise: 'Interface methods are implicitly `public abstract`; implementing methods cannot narrow visibility.', method: 'Compare the implicit modifier of `Flyable.fly()` with `Drone.fly()`.', steps: [
          'In `Flyable`, `MAX_ALT` is implicitly `public static final int MAX_ALT = 1000;`, and `fly()` is implicitly `public abstract void fly();`.',
          'In `Drone`, `void fly()` has no access modifier, so it defaults to **package-private** — which is *more restrictive* than `public`.',
          'Java forbids reducing visibility when overriding/implementing a method, so compilation fails with *"attempting to assign weaker access privileges; was public"*.'
        ], answer: 'Compile-time error — `Drone.fly()` must be declared `public void fly()`.', verify: 'Adding `public` before `void fly()` in `Drone` fixes the error and prints `1000`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Abstract class mein constructors aur normal instance variables ho sakte hain, par sirf ek hi class `extends` ho sakti hai. Interface mein saare variables automatically **`public static final`** aur abstract methods **`public abstract`** hote hain, isliye implement karte waqt `public` likhna zaroori hai. Multiple inheritance Java mein sirf interfaces se milti hai, aur Java 8 ke baad `default`/`static` methods bhi interfaces mein allowed hain.' }
      ]
    },
    {
      id: 't6',
      title: '6. Exception handling in Java: Throwable hierarchy, Checked vs Unchecked, try-catch-finally and try-with-resources',
      level: 2,
      blocks: [
        { t: 'p', text: 'An **exception** is an abnormal event that disrupts the normal flow of a program at runtime (such as dividing by zero, reading a missing file, or dereferencing `null`). Rather than returning silent error codes like C, Java represents every abnormal condition as an **object** derived from **`java.lang.Throwable`** and separates normal business logic cleanly from error-recovery logic.' },
        { t: 'svg', svg: exceptionTreeSvg, title: 'The java.lang.Throwable hierarchy: Error vs Checked vs Unchecked Exception', caption: 'Every throwable object in Java inherits from java.lang.Throwable; only Checked Exceptions are enforced by javac at compile time.' },
        { t: 'h', text: 'Error vs Checked Exception vs Unchecked Exception' },
        { t: 'p', text: 'The root class **`Throwable`** splits into two direct subclasses: **`Error`** and **`Exception`**. Understanding the three resulting categories is one of the highest-yield topics in OOP.4:' },
        { t: 'list', items: [
          '**1. `Error` (Unchecked):** Serious JVM or hardware-level failures that an application should *not* normally attempt to catch or recover from — e.g., `OutOfMemoryError`, `StackOverflowError` (infinite recursion), `VirtualMachineError`, `NoClassDefFoundError`.',
          '**2. Checked Exceptions (`Exception` subclasses *other than* `RuntimeException`):** Represent recoverable external/environmental conditions (missing files, broken database links, network drops) that the **compiler (`javac`) strictly enforces** at compile time. You *must* either handle them with `try-catch` or declare them with `throws` in the method header — otherwise the code will not compile. Classic examples: **`IOException`**, **`FileNotFoundException`**, **`SQLException`**, **`ClassNotFoundException`**, **`InterruptedException`**.',
          '**3. Unchecked Exceptions (`RuntimeException` and its subclasses, plus `Error`):** Usually indicate programmer logic bugs and are **not checked at compile time**. Classic examples: **`NullPointerException`**, **`ArithmeticException`** (e.g., `10 / 0` for integers; note `10.0 / 0.0` produces `Infinity` in IEEE 754 floating-point, NOT an exception!), **`ArrayIndexOutOfBoundsException`**, **`StringIndexOutOfBoundsException`**, **`ClassCastException`**, **`NumberFormatException`**, **`IllegalArgumentException`**.'
        ] },
        { t: 'h', text: 'The five exception keywords: `try`, `catch`, `finally`, `throw`, `throws`' },
        { t: 'p', text: 'Java exception handling revolves around five keywords, each with strict rules:' },
        { t: 'list', items: [
          '**`try`:** Encloses risky code that might throw an exception. A `try` block cannot stand alone — it must be followed by at least one `catch` block, a `finally` block, or use `try-with-resources`.',
          '**`catch`:** Handles a specific exception type. **Ordering rule:** when chaining multiple `catch` blocks, **more specific (subclass) exceptions MUST come before more general (superclass) ones** (e.g., `FileNotFoundException` before `IOException` before `Exception`); reversing them causes an *"unreachable catch block"* compile error. Since Java 7, **multi-catch** allows `catch (IOException | SQLException e)` for disjoint types (where `e` is implicitly `final`).',
          '**`finally`:** Executes **always** — whether an exception is thrown, caught, uncaught, or even if `try` or `catch` executes a `return` statement! It is used for cleanup (closing files, locks, sockets). **Only rare exceptions stop `finally`:** calling `System.exit(0)`, a fatal JVM crash/power loss, or an infinite loop inside `try`.',
          '**`throw` vs `throws`:** Memorise this pair! **`throw`** is used *inside a method body* to explicitly throw a **single exception object** (`throw new IllegalArgumentException("Negative age");`). **`throws`** is used in the *method signature* to declare one or more comma-separated **exception classes** that the method may propagate to its caller (`void read() throws IOException, SQLException`).'
        ] },
        { t: 'table', title: 'throw vs throws — Side-by-Side Comparison', head: ['Dimension', '`throw`', '`throws`'], rows: [
          ['Purpose', 'Explicitly throws an exception instance', 'Declares exceptions a method may propagate to caller'],
          ['Location', 'Inside a method or block body', 'In the method or constructor signature'],
          ['Followed by', 'An exception **object** (`new MyException()`)', 'One or more exception **class names** (`IOException, SQLException`)'],
          ['Multiplicity', 'Throws only **one** exception at a time', 'Can declare **multiple** comma-separated exception classes']
        ] },
        { t: 'h', text: 'Custom exceptions and `try-with-resources` (Java 7+)' },
        { t: 'p', text: 'To create a **custom (user-defined) checked exception**, extend `Exception`; to create a **custom unchecked exception**, extend `RuntimeException` and pass the error message to `super(msg)`. Since Java 7, **`try-with-resources`** automatically closes any resource implementing **`java.lang.AutoCloseable`** (such as `BufferedReader`, `FileInputStream`, JDBC `Connection`, `Statement`, `ResultSet`) in reverse order of declaration when the `try` block exits — eliminating verbose `finally { close(); }` boilerplate and preserving suppressed exceptions cleanly.' },
        { t: 'code', lang: 'java', title: 'Custom exception, throw/throws and try-with-resources', code: 'class InsufficientFundsException extends Exception {\n    InsufficientFundsException(String msg) { super(msg); }\n}\npublic class BankApp {\n    static void withdraw(int bal, int amt) throws InsufficientFundsException {\n        if (amt > bal) throw new InsufficientFundsException("Low balance");\n    }\n    public static void main(String[] args) {\n        try (java.util.Scanner sc = new java.util.Scanner(System.in)) {\n            withdraw(500, 800);\n        } catch (InsufficientFundsException e) {\n            System.out.println("Handled: " + e.getMessage());\n        } finally {\n            System.out.println("Audit log written.");\n        }\n    }\n}' },
        { t: 'example', n: '6.1', level: 3, title: 'Tracing `try-catch-finally` with a `return` statement', problem: 'What integer does `test()` return?\n`static int test() { try { int x = 10 / 0; return 1; } catch (ArithmeticException e) { return 2; } finally { return 3; } }`', recognise: '`finally` runs even after `catch` prepares `return 2`, and a `return` inside `finally` overrides pending return values.', method: 'Step through exception throw, catch match, and mandatory `finally` execution.', steps: [
          '`10 / 0` throws `ArithmeticException` (unchecked) before `return 1` is reached.',
          'The `catch (ArithmeticException e)` block runs and prepares to return `2`.',
          'Before returning to the caller, the JVM **must** execute `finally`, which executes `return 3`, overriding `2`.'
        ], answer: '`3` (Note: returning from `finally` is bad practice in production code because it can also swallow exceptions, but it is a classic exam trace question!)', verify: 'If `finally` did NOT have a `return` statement (e.g., only incremented a local variable), `test()` would return `2`.' },
        { t: 'example', n: '6.2', level: 2, title: 'Identifying checked vs unchecked compile errors', problem: 'Which of these two methods fails to compile without a `try-catch` or `throws` clause?\n(A) `void m1() { int a = 5 / 0; }`\n(B) `void m2() { java.io.FileReader fr = new java.io.FileReader("data.txt"); }`', recognise: '`ArithmeticException` is unchecked (`RuntimeException`); `FileNotFoundException` is a checked `IOException` subclass.', method: 'Check whether `javac` enforces handling for each exception type.', steps: [
          'Method (A) throws `ArithmeticException` at runtime, which extends `RuntimeException` (unchecked) → **compiles fine**, crashes at runtime.',
          'Method (B) calls `new FileReader(...)`, whose constructor declares `throws FileNotFoundException` (a checked exception extending `IOException`) → **fails to compile** with *"unreported exception FileNotFoundException; must be caught or declared to be thrown"*.'
        ], answer: 'Method (B) fails to compile; Method (A) compiles without error.', verify: 'Adding `throws java.io.FileNotFoundException` to `m2()` makes it compile cleanly.' },
        { t: 'hinglish', text: '**Hinglish recap:** Sabse upar `Throwable` → `Error` (JVM level, unchecked) aur `Exception`. `Exception` mein `RuntimeException` ke bacche **Unchecked** hain (`NullPointer`, `Arithmetic`, `ArrayIndexOutOfBounds`), aur baaki sab (`IOException`, `SQLException`) **Checked** hain jinhe `javac` compile-time par pakadta hai. `throw` method ke andar ek object fenkta hai; `throws` signature mein class list batata hai. `finally` hamesha chalta hai (sirf `System.exit(0)` par rukta hai).' }
      ]
    },
    {
      id: 't7',
      title: '7. Multithreading: Thread vs Runnable, start() vs run(), Thread lifecycle, synchronized and deadlock',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **process** is an independent executing program with its own private address space, whereas a **thread** is a lightweight unit of execution *inside* a process. Multiple threads inside one JVM share the same **Heap** and **Method Area** (making data sharing fast), while each thread gets its own private **JVM Stack** and **PC Register**. Java has built-in language and library support for **multithreading** (`java.lang.Thread`, `Runnable`, `synchronized`, and `java.util.concurrent`), enabling concurrent I/O, responsive UIs and multi-core CPU utilisation.' },
        { t: 'h', text: 'Two classic ways to create a thread: `extends Thread` vs `implements Runnable`' },
        { t: 'list', items: [
          '**1. Extending `java.lang.Thread`:** Create a subclass of `Thread`, override `public void run()`, instantiate it (`MyThread t = new MyThread();`), and call `t.start()`. Drawback: because Java allows single class inheritance, your class can no longer extend any other superclass.',
          '**2. Implementing `java.lang.Runnable` (Preferred):** Implement the functional interface `Runnable` (`public void run()`), pass the task object to `new Thread(task)`, and call `t.start()`. This cleanly separates the **task** from the **thread mechanism**, allows extending another class, and works seamlessly with Java 8 lambdas (`new Thread(() -> ...).start()`) and `ExecutorService` thread pools.'
        ] },
        { t: 'callout', kind: 'trap', title: '`t.start()` vs `t.run()` — The #1 Java Multithreading Exam Trap!', text: 'Calling **`t.start()`** asks the JVM to allocate a **new call stack**, register a brand-new OS/JVM thread, move it to the **Runnable** state, and let the scheduler invoke `run()` concurrently. Calling **`t.run()` directly** does **NOT** create a new thread — it simply runs `run()` as an ordinary synchronous method on the *current* (`main`) thread! Also, calling `t.start()` **twice** on the same `Thread` object throws `IllegalThreadStateException`.' },
        { t: 'h', text: 'The Java Thread Lifecycle (`Thread.State`)' },
        { t: 'svg', svg: threadLifecycleSvg, title: 'Java Thread Lifecycle and state transitions', caption: 'In java.lang.Thread.State, Ready and Running are represented together by RUNNABLE; textbooks often draw them separately to show CPU scheduling.' },
        { t: 'p', text: 'In `java.lang.Thread.State`, a thread passes through six official states (often taught with *Running* shown explicitly alongside *Runnable*): **1. `NEW`** (created via `new Thread()`, `start()` not yet called); **2. `RUNNABLE`** (after `start()` — either waiting in the ready queue or actively **Running** on a CPU core); **3. `BLOCKED`** (waiting to acquire an intrinsic `synchronized` monitor lock held by another thread); **4. `WAITING`** (waiting indefinitely via `wait()` or `join()` until another thread signals `notify()`/`notifyAll()` or finishes); **5. `TIMED_WAITING`** (waiting for a bounded duration via `Thread.sleep(ms)`, `wait(ms)`, or `join(ms)`); and **6. `TERMINATED`** (`run()` completed or exited via uncaught exception — a terminated thread can never be restarted).' },
        { t: 'p', text: '**Key thread control methods:** **`Thread.sleep(ms)`** pauses the *current* thread for at least `ms` milliseconds (throws checked `InterruptedException`) and **does NOT release any locks** it holds. **`t.join()`** makes the current thread wait until thread `t` finishes. **`Thread.yield()`** hints to the scheduler that the current thread is willing to give up the CPU (not guaranteed). Thread priorities range from `Thread.MIN_PRIORITY` (**1**) to `Thread.MAX_PRIORITY` (**10**), with `Thread.NORM_PRIORITY` (**5**) as default. A **daemon thread** (`t.setDaemon(true)` before `start()`, such as the Garbage Collector) runs in the background and does not prevent the JVM from exiting once all non-daemon user threads finish.' },
        { t: 'h', text: 'Race conditions, `synchronized`, `wait()`/`notify()` and Deadlock' },
        { t: 'p', text: 'When two threads read and modify a shared Heap variable simultaneously (like `count++`, which is actually three steps: read → increment → write), their operations can interleave and lose updates — a **race condition**. Java prevents this using the **`synchronized`** keyword, which acquires the **intrinsic monitor lock** of an object (or of the `Class` object for a `static synchronized` method):' },
        { t: 'list', items: [
          '**`synchronized` method:** Locks the entire method on `this` (or `ClassName.class` if `static`). Only one thread can execute any `synchronized` instance method of that object at a time.',
          '**`synchronized (lockObj) { ... }` block:** Locks only the minimal critical section, reducing contention and improving concurrency.',
          '**Inter-thread communication (`wait()`, `notify()`, `notifyAll()`):** Defined in **`java.lang.Object`** (not `Thread`!) because locks belong to objects. They **must** be called inside a `synchronized` context on that same monitor object (otherwise `IllegalMonitorStateException` is thrown). Unlike `sleep()`, **`wait()` RELEASES the monitor lock** so another thread can enter, update state (e.g., Producer adding an item to a shared buffer), and call `notify()` / `notifyAll()`.'
        ] },
        { t: 'p', text: '**Deadlock** occurs when two or more threads wait forever for locks held by each other (e.g., Thread 1 holds `LockA` and waits for `LockB`, while Thread 2 holds `LockB` and waits for `LockA`). All four Coffman conditions (mutual exclusion, hold-and-wait, no preemption, circular wait) hold. The simplest practical prevention in Java is **consistent lock ordering** (every thread always acquires `LockA` before `LockB`) or using `java.util.concurrent.locks.ReentrantLock` with `tryLock(timeout)`.' },
        { t: 'code', lang: 'java', title: 'Runnable thread creation and synchronized counter', code: 'class Counter {\n    private int count = 0;\n    public synchronized void increment() { count++; }\n    public synchronized int get() { return count; }\n}\npublic class ThreadDemo {\n    public static void main(String[] args) throws InterruptedException {\n        Counter c = new Counter();\n        Runnable task = () -> { for (int i = 0; i < 1000; i++) c.increment(); };\n        Thread t1 = new Thread(task);\n        Thread t2 = new Thread(task);\n        t1.start(); t2.start();   // starts two real concurrent threads\n        t1.join();  t2.join();    // main waits until both finish\n        System.out.println("Final count = " + c.get()); // guaranteed 2000\n    }\n}' },
        { t: 'example', n: '7.1', level: 1, title: 'Tracing `start()` vs `run()` and calling `start()` twice', problem: 'Given `Thread t = new Thread(() -> System.out.println(Thread.currentThread().getName()));`, what happens if `main` executes: (1) `t.run();` (2) `t.start();` (3) `t.start();` a second time?', recognise: '`run()` executes on caller thread; `start()` spawns a new thread; restarting a thread throws an unchecked exception.', method: 'Trace each call against JVM thread rules.', steps: [
          '(1) `t.run()` executes synchronously on the `main` thread → prints **`main`**.',
          '(2) `t.start()` launches a new thread (default name `Thread-0`) and schedules `run()` → prints **`Thread-0`**.',
          '(3) Calling `t.start()` a second time on the same `Thread` instance throws **`IllegalThreadStateException`**.'
        ], answer: '(1) prints `main`; (2) prints `Thread-0`; (3) throws `IllegalThreadStateException`.', verify: 'Always call `start()` exactly once per `Thread` instance.' },
        { t: 'example', n: '7.2', level: 2, title: 'Comparing `sleep()` vs `wait()` lock behaviour and spotting deadlock', problem: 'Thread A enters `synchronized (lock1)` and calls `Thread.sleep(5000)`. Meanwhile Thread B tries to enter `synchronized (lock1)`. Can Thread B enter during those 5 seconds? What if Thread A had called `lock1.wait(5000)` instead?', recognise: '`Thread.sleep()` holds the monitor lock; `Object.wait()` releases the monitor lock.', method: 'Check monitor lock ownership in both cases.', steps: [
          'With `Thread.sleep(5000)`: Thread A stays in `TIMED_WAITING` while **retaining `lock1`**. Thread B stays **`BLOCKED`** until Thread A wakes up and exits the `synchronized` block.',
          'With `lock1.wait(5000)`: Thread A **releases `lock1`** immediately upon waiting, allowing Thread B to acquire `lock1` and enter the `synchronized` block right away.'
        ], answer: 'With `sleep()`, Thread B cannot enter; with `wait()`, Thread B can enter immediately.', verify: 'This is why `wait()` belongs to `Object` (monitor owner) while `sleep()` is a `static` method of `Thread`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Thread banane ke 2 tareeke hain: `extends Thread` ya `implements Runnable` (`Runnable` better hai kyunki single inheritance bachi rehti hai). **`start()` naya thread banata hai; `run()` direct call karne par naya thread nahi banta!** `sleep()` lock nahi chhodta, par **`wait()` lock chhod deta hai** (aur `wait`/`notify` `Object` class mein hain, `synchronized` ke andar hi chalte hain).' }
      ]
    },
    {
      id: 't8',
      title: '8. Java Collections Framework: List, Set, Map hierarchies, time complexities, generics and Iterator',
      level: 3,
      blocks: [
        { t: 'p', text: 'The **Java Collections Framework (JCF)** in `java.util` is a unified architecture of interfaces, implementations and algorithms (`Collections.sort()`, `Collections.binarySearch()`) for storing and manipulating groups of objects. Unlike fixed-size arrays, collections grow dynamically and provide battle-tested data structures out of the box.' },
        { t: 'svg', svg: collectionsSvg, title: 'Java Collections Framework: Collection<E> and Map<K, V> hierarchies', caption: 'Exam alert: Map<K, V> is part of the Collections Framework but does NOT extend the Collection interface because it stores key-value pairs rather than single elements.' },
        { t: 'callout', kind: 'exam', title: 'Collection vs Collections vs Map — Do not mix them up!', text: '1. **`Collection`** (singular) is the root **interface** for `List`, `Set` and `Queue`.\n2. **`Collections`** (plural) is a **utility class** containing `static` helper methods like `Collections.sort(list)`, `Collections.reverse(list)`, and `Collections.synchronizedList(list)`.\n3. **`Map`** does **NOT** extend `Collection`!' },
        { t: 'h', text: '1. `List` interface: ordered sequences allowing duplicates (`ArrayList` vs `LinkedList` vs `Vector`)' },
        { t: 'p', text: 'A **`List`** maintains insertion order, supports index-based access (`get(i)`, `set(i, v)`), and allows duplicate elements and `null`. The two workhorse implementations are **`ArrayList`** (backed by a resizable dynamic array, default initial capacity 10, grows by ~1.5×) and **`LinkedList`** (backed by a doubly linked list, also implementing `Deque`). **`Vector`** is a legacy synchronized resizable array (grows by 2×, slower due to per-method locking); **`Stack`** extends `Vector` (modern Java prefers `ArrayDeque` for stack/queue use).' },
        { t: 'table', title: 'ArrayList vs LinkedList — Exact Time Complexities', head: ['Operation', '`ArrayList`', '`LinkedList` (doubly linked)', 'Winner & reason'], rows: [
          ['Random access `get(i)` / `set(i)`', '**$O(1)$**', '**$O(n)$** (traversal from head/tail)', '`ArrayList` (contiguous array indexing)'],
          ['Append at end `add(e)`', '**$O(1)$ amortised** ($O(n)$ on resize)', '**$O(1)$** (tail pointer)', 'Tie (`ArrayList` has better CPU cache locality)'],
          ['Insert/remove at head `add(0, e)`', '**$O(n)$** (shifts all elements)', '**$O(1)$** (updates head pointers)', '`LinkedList` (no shifting)'],
          ['Insert/remove in middle (by index)', '**$O(n)$** (array shift)', '**$O(n)$** to locate + $O(1)$ unlink', 'Both $O(n)$ by index; `LinkedList` is $O(1)$ via `ListIterator`'],
          ['Memory overhead per element', 'Low (array slots only)', 'High (each node stores `prev`, `data`, `next`)', '`ArrayList` uses far less memory']
        ] },
        { t: 'h', text: '2. `Set` interface: unique elements (no duplicates)' },
        { t: 'p', text: 'A **`Set`** models a mathematical set: attempting to `add()` a duplicate element (determined by `equals()`/`hashCode()` or `compareTo()`) returns `false` and leaves the set unchanged.' },
        { t: 'table', title: 'HashSet vs LinkedHashSet vs TreeSet', head: ['Property', '`HashSet`', '`LinkedHashSet`', '`TreeSet`'], rows: [
          ['Internal structure', 'Backed by `HashMap` (hash table)', '`HashMap` + doubly linked list', 'Backed by `TreeMap` (Red-Black Tree)'],
          ['Element ordering', 'Unordered (no guarantee)', '**Insertion order** preserved', '**Sorted** (natural order or `Comparator`)'],
          ['`add` / `remove` / `contains`', '**$O(1)$ average**', '**$O(1)$ average**', '**$O(\\log n)$**'],
          ['`null` element allowed?', 'Yes (at most one `null`)', 'Yes (at most one `null`)', '**No** (`NullPointerException` on comparison)']
        ] },
        { t: 'h', text: '3. `Map` interface: key-value pairs (`HashMap` vs `TreeMap` vs `Hashtable`)' },
        { t: 'p', text: 'A **`Map<K, V>`** maps unique keys to values (duplicate keys overwrite the previous value; duplicate values are allowed). Internally, **`HashMap`** uses an array of buckets (default capacity 16, default load factor **0.75**). When a bucket collides heavily in Java 8+ (threshold ≥ 8 nodes and table size ≥ 64), the bucket’s linked list automatically **treeifies** into a balanced Red-Black tree, improving worst-case lookup from $O(n)$ to $O(\\log n)$!' },
        { t: 'table', title: 'HashMap vs LinkedHashMap vs TreeMap vs Hashtable', head: ['Property', '`HashMap`', '`LinkedHashMap`', '`TreeMap`', '`Hashtable` (legacy)'], rows: [
          ['Ordering', 'Unordered', 'Insertion (or access) order', 'Sorted by keys (Red-Black Tree)', 'Unordered'],
          ['Time complexity (`get`/`put`)', '$O(1)$ avg', '$O(1)$ avg', '$O(\\log n)$', '$O(1)$ avg (slower lock)'],
          ['`null` keys / `null` values', '**1 `null` key**, many `null` values', '1 `null` key, many `null` values', '**No `null` key**, `null` values OK', '**No `null` key, no `null` value**'],
          ['Thread-safe?', 'No (use `ConcurrentHashMap`)', 'No', 'No', '**Yes** (all methods `synchronized`)']
        ] },
        { t: 'h', text: 'Generics, `Iterator` (fail-fast) and `Comparable` vs `Comparator`' },
        { t: 'p', text: '**Generics** (Java 5+, e.g., `List<String>`) provide **compile-time type safety** and eliminate manual type casting when retrieving elements. Two key rules: (1) generics work **only with reference types** (`List<Integer>`, never `List<int>`); (2) Java implements generics via **type erasure** — generic type parameters are checked at compile time and erased to `Object` (or their bound) in `.class` bytecode for backward compatibility.' },
        { t: 'p', text: 'An **`Iterator<E>`** traverses any `Collection` forward using `hasNext()`, `next()`, and safe `remove()`. Most `java.util` iterators (like `ArrayList` and `HashMap`) are **fail-fast**: modifying the collection structurally via `list.remove(...)` *outside* the iterator during iteration immediately throws **`ConcurrentModificationException`**. (`ListIterator` works on `List`s and traverses both forward and backward.) Finally, to sort custom objects, **`Comparable<T>`** (`java.lang`, method `compareTo(T o)`) defines a class’s single *natural* sort order, while **`Comparator<T>`** (`java.util`, method `compare(T a, T b)`) defines external, custom or multiple sort orders.' },
        { t: 'code', lang: 'java', title: 'Generics, HashMap traversal and safe Iterator removal', code: 'import java.util.*;\npublic class CollectionDemo {\n    public static void main(String[] args) {\n        List<String> exams = new ArrayList<>(Arrays.asList("STET", "TRE", "GATE"));\n        Iterator<String> it = exams.iterator();\n        while (it.hasNext()) {\n            if (it.next().equals("GATE")) it.remove(); // safe; no ConcurrentModificationException\n        }\n        Map<String, Integer> marks = new HashMap<>();\n        marks.put("Java", 95);\n        marks.put("Java", 98); // overwrites value for duplicate key\n        System.out.println(exams + " | Java=" + marks.get("Java"));\n    }\n}' },
        { t: 'example', n: '8.1', level: 2, title: 'Choosing `ArrayList` vs `LinkedList` by operation count', problem: 'An application performs 1,000,000 random index lookups `get(i)` and only 50 appends at the end on a list of 100,000 elements. Should it use `ArrayList` or `LinkedList`, and what is the dominant time complexity per lookup?', recognise: 'Random access by index is $O(1)$ in `ArrayList` vs $O(n)$ in `LinkedList`.', method: 'Compare total operations for 10^{6} lookups on $n = 10^{5}$ elements.', steps: [
          'With `ArrayList`, each `get(i)` is $O(1)$ → $10^{6}$ direct array accesses (milliseconds).',
          'With `LinkedList`, each `get(i)` traverses up to $n/2 = 50{,}000$ nodes ($O(n)$) → ~$5 \\times 10^{10}$ pointer hops (tens of seconds).',
          'The 50 appends at the end are $O(1)$ amortised in both.'
        ], answer: 'Use `ArrayList`; dominant lookup complexity is $O(1)$ vs $O(n)$ for `LinkedList`.', verify: 'Choose `LinkedList` only when frequent head/iterator-based insertions/deletions dominate over random index reads.' },
        { t: 'example', n: '8.2', level: 2, title: 'Tracing `HashSet`, `TreeSet` and `HashMap` duplicate and null behaviour', problem: 'What is the size and output of:\n`Set<Integer> s = new TreeSet<>(); s.add(30); s.add(10); s.add(20); s.add(10);`\n`Map<String, String> m = new HashMap<>(); m.put(null, "A"); m.put(null, "B");`\nWhat would happen if we ran `s.add(null);`?', recognise: '`TreeSet` sorts uniquely and rejects `null`; `HashMap` allows one `null` key and overwrites duplicate keys.', method: 'Trace each insertion.', steps: [
          '`TreeSet` ignores duplicate `10` and stores `{10, 20, 30}` in ascending sorted order → size = **3**, prints `[10, 20, 30]`.',
          '`HashMap` permits one `null` key; the second `m.put(null, "B")` overwrites `"A"` with `"B"` → `m.size()` is **1** and `m.get(null)` is **`"B"`**.',
          'Calling `s.add(null)` on `TreeSet` throws **`NullPointerException`** because `TreeSet` must compare keys to place them in its Red-Black Tree.'
        ], answer: '`s` is `[10, 20, 30]` (size 3); `m.get(null)` is `"B"` (size 1); `s.add(null)` throws `NullPointerException`.', verify: '`Hashtable` and `TreeMap` reject `null` keys, while `HashMap` allows exactly one `null` key.' },
        { t: 'hinglish', text: '**Hinglish recap:** `Map` `Collection` ko extend **nahi** karta! `ArrayList` mein random `get(i)` $O(1)$ hai aur `LinkedList` mein head insert $O(1)$ hai. `HashSet` unordered ($O(1)$), `LinkedHashSet` insertion-ordered, aur `TreeSet` sorted ($O(\\log n)$, no `null`). `HashMap` non-sync hai aur 1 `null` key allow karta hai; `Hashtable` synchronized hai aur koi `null` key/value allow nahi karta.' }
      ]
    },
    {
      id: 't9',
      title: '9. JDBC basics, Automatic Garbage Collection and Legacy Applet lifecycle',
      level: 3,
      blocks: [
        { t: 'p', text: 'Syllabus unit OOP.4 rounds out Advanced Java with three classic topics: **JDBC (Java Database Connectivity)** for connecting Java programs to relational databases, **Automatic Garbage Collection (GC)** for heap memory management, and **Legacy Applets** — deprecated/removed in modern Java but still regularly asked in older Bihar STET, BPSC TRE and university-style MCQs.' },
        { t: 'h', text: 'JDBC (Java Database Connectivity): architecture and the 5 standard steps' },
        { t: 'p', text: '**JDBC** (`java.sql` package) is a standard Java API that lets a Java application execute SQL queries against any relational database (MySQL, PostgreSQL, Oracle, SQLite) without rewriting application code when switching vendors. Vendor-specific translation is handled by a **JDBC Driver**. Exams frequently ask about the **4 JDBC Driver Types**: Type 1 (JDBC-ODBC Bridge — removed in Java 8), Type 2 (Native-API partly Java), Type 3 (Network Protocol middleware), and **Type 4 (Thin / Pure-Java Direct-to-Database driver)** — the modern industry standard because it is 100% Java, platform-independent and requires no native client libraries.' },
        { t: 'p', text: 'Every JDBC program follows **5 standard steps**:' },
        { t: 'list', items: [
          '**Step 1 — Load/Register the Driver:** Historically done via `Class.forName("com.mysql.cj.jdbc.Driver");`. Since JDBC 4.0 (Java 6+), drivers on the classpath auto-register via `ServiceLoader`, though exams still test `Class.forName(...)` as Step 1.',
          '**Step 2 — Establish a `Connection`:** Call `Connection con = DriverManager.getConnection(url, user, pass);` (e.g., `jdbc:mysql://localhost:3306/school`).',
          '**Step 3 — Create a Statement:** Choose **`Statement`** (static SQL, vulnerable to SQL injection), **`PreparedStatement`** (precompiled parameterised SQL with `?` placeholders — faster on repeated runs and **prevents SQL injection**), or **`CallableStatement`** (calls database stored procedures).',
          '**Step 4 — Execute Query and process `ResultSet`:** Use **`executeQuery(sql)`** for `SELECT` statements (returns a **`ResultSet`** cursor initially positioned *before* row 1; advance row-by-row using `while (rs.next())` and read columns via `rs.getInt(1)` or `rs.getString("name")` — note JDBC column indices are **1-based**, not 0-based!). Use **`executeUpdate(sql)`** for `INSERT`, `UPDATE`, `DELETE` and DDL (returns an `int` row count). Use **`execute(sql)`** when the SQL type is unknown at compile time (returns `boolean`).',
          '**Step 5 — Close Resources:** Close `ResultSet`, `Statement`/`PreparedStatement`, and `Connection` (or declare them in **`try-with-resources`** so they close automatically in reverse order).'
        ] },
        { t: 'code', lang: 'java', title: 'Complete 5-step JDBC query using PreparedStatement and try-with-resources', code: 'import java.sql.*;\npublic class StudentDao {\n    public static void main(String[] args) {\n        String url = "jdbc:mysql://localhost:3306/bihar_exam";\n        String sql = "SELECT roll, name FROM students WHERE marks >= ?";\n        try (Connection con = DriverManager.getConnection(url, "root", "pass");\n             PreparedStatement ps = con.prepareStatement(sql)) {\n            ps.setInt(1, 80); // 1-based parameter index\n            try (ResultSet rs = ps.executeQuery()) {\n                while (rs.next()) {\n                    System.out.println(rs.getInt("roll") + ": " + rs.getString("name"));\n                }\n            }\n        } catch (SQLException e) {\n            e.printStackTrace();\n        }\n    }\n}' },
        { t: 'h', text: 'Automatic Garbage Collection (GC) in Java' },
        { t: 'p', text: 'Unlike C++, where forgetting `delete` causes memory leaks and double-deleting causes crashes, Java uses an automatic **Garbage Collector** running as a low-priority **daemon thread** inside the JVM. An object on the Heap becomes **eligible for Garbage Collection** as soon as it is no longer reachable from any live GC Root (active stack local variables, static fields, active threads). Four classic ways an object becomes eligible: (1) nulling a reference (`obj = null;`), (2) reassigning a reference (`a = b;`), (3) local object created inside a method once the method returns, and (4) **Island of Isolation** (objects `x` and `y` reference only each other, with no external reference reaching either).' },
        { t: 'p', text: '**Generational Heap Architecture:** Most objects die young (*weak generational hypothesis*), so modern JVM collectors (such as G1 GC, default since Java 9) divide the Heap into generations: **Young Generation** — split into **Eden** (where new objects are allocated) and two **Survivor spaces (`S0`, `S1`)** — collected quickly by **Minor GC**; and **Old (Tenured) Generation** — where long-lived objects are promoted after surviving several Minor GCs — collected by slower **Major / Full GC**. Class metadata lives outside the Heap in native memory called **Metaspace** (replaced *PermGen* in Java 8).' },
        { t: 'callout', kind: 'mistake', title: '`System.gc()` does NOT guarantee immediate garbage collection!', text: 'Calling **`System.gc()`** or **`Runtime.getRuntime().gc()`** is strictly a **request/hint** to the JVM — the JVM is free to ignore or defer it. Also, **`Object.finalize()`** (historically called by GC once before reclaiming an object) is unpredictable, causes performance/security issues, was **deprecated in Java 9**, and marked for removal in Java 18. Never rely on `finalize()` for closing files or DB connections — always use `try-with-resources`.' },
        { t: 'h', text: 'Legacy Java Applets (brief exam awareness only)' },
        { t: 'p', text: 'A **Java Applet** (`java.applet.Applet` / `javax.swing.JApplet`) was a small Java program embedded inside a web page and executed inside a browser’s sandboxed JVM (or `appletviewer`) **without a `main()` method**. Because modern browsers dropped NPAPI plugin support for security reasons, Applets were **deprecated in Java 9** and **removed in Java 17+**. However, older syllabus MCQs still ask the exact **5-method Applet Lifecycle** in order:' },
        { t: 'table', title: 'Legacy Applet Lifecycle Methods (for old-syllabus MCQs)', head: ['Order', 'Method', 'When called & frequency'], rows: [
          ['1', '`init()`', 'Called **once** when the applet is first loaded — initialises variables/GUI'],
          ['2', '`start()`', 'Called after `init()` and **every time** the user revisits/maximises the page'],
          ['3', '`paint(Graphics g)`', 'Called after `start()` and whenever the applet window needs **redrawing** (inherited from `Component`)'],
          ['4', '`stop()`', 'Called **every time** the user leaves/minimises the page — pauses animations/threads'],
          ['5', '`destroy()`', 'Called **once** right before the applet is unloaded from memory — final cleanup']
        ] },
        { t: 'example', n: '9.1', level: 2, title: 'Tracing JDBC `executeQuery` vs `executeUpdate` and `ResultSet` cursor', problem: 'A student writes `ResultSet rs = stmt.executeQuery("SELECT name FROM emp"); System.out.println(rs.getString(1));` without calling `rs.next()`, and also calls `stmt.executeQuery("DELETE FROM emp WHERE id=5")`. Identify both bugs.', recognise: '`ResultSet` starts *before* row 1; DML (`INSERT`/`UPDATE`/`DELETE`) requires `executeUpdate()`, not `executeQuery()`.', method: 'Verify JDBC cursor rules and Statement execution method contracts.', steps: [
          'Bug 1: Right after `executeQuery()`, the `ResultSet` cursor sits **before the first row**. Calling `rs.getString(1)` before `if (rs.next())` throws `SQLException` (*"Before start of result set"*).',
          'Bug 2: `DELETE` is a DML statement that returns an affected row count (`int`), not a `ResultSet`. It must use **`stmt.executeUpdate("DELETE FROM emp WHERE id=5")`**.'
        ], answer: 'Must call `rs.next()` before reading columns, and must use `executeUpdate()` for `DELETE`.', verify: '`executeQuery()` is strictly for `SELECT`; `executeUpdate()` is for `INSERT`, `UPDATE`, `DELETE` and DDL.' },
        { t: 'hinglish', text: '**Hinglish recap:** JDBC ke 5 steps: Driver load → `DriverManager.getConnection` → `Statement`/`PreparedStatement` (SQL injection bachata hai!) → `executeQuery` (`SELECT` → `ResultSet`, 1-based index!) ya `executeUpdate` (`INSERT`/`UPDATE`/`DELETE` → `int`) → `close()`. GC mein `System.gc()` sirf ek **request** hai, guarantee nahi, aur `finalize()` Java 9 se deprecated hai. Applet lifecycle ka order yaad rakho: **`init` → `start` → `paint` → `stop` → `destroy`** (no `main()`).' }
      ]
    },
    {
      id: 't10',
      title: '10. High-yield exam facts, Java traps and revision strategy',
      level: 3,
      blocks: [
        { t: 'p', text: 'In Bihar STET Paper II and BPSC TRE Computer Science exams, Java questions rarely test obscure enterprise frameworks — they relentlessly target **exact language rules and look-alike traps**. Mastering the ten traps below converts tricky 1-mark questions into guaranteed points in under 15 seconds each.' },
        { t: 'h', text: 'The Top 10 Java Exam Traps (Memorise Before Exam Day)' },
        { t: 'table', title: 'Classic Java Traps vs Correct Exam Answers', head: ['Trap / Confusion', 'Wrong Intuition', 'Exact Java Truth'], rows: [
          ['`==` vs `.equals()` on `String`', 'Both check text equality', '`==` checks **reference (memory address)**; `.equals()` checks **character content**'],
          ['`start()` vs `run()`', 'Both start a new thread', 'Only **`start()`** creates a new thread; calling `run()` directly runs on the current thread'],
          ['`final` vs `finally` vs `finalize`', 'All related to exceptions or constants', '**`final`** = keyword (constant / no override / no extend); **`finally`** = exception cleanup block; **`finalize()`** = deprecated `Object` GC callback method'],
          ['Checked vs Unchecked exceptions', 'All `Exception` subclasses are checked', '`RuntimeException` subclasses (`NPE`, `Arithmetic`, `ArrayIndexOutOfBounds`) and `Error` are **Unchecked**; other `Exception` subclasses (`IOException`, `SQLException`) are **Checked**'],
          ['Size of `char` in Java', '1 byte (like C/C++)', '**2 bytes (16-bit unsigned UTF-16)**, range `0` to `65,535`'],
          ['Does `Map` extend `Collection`?', 'Yes, it is in the Collections Framework', '**No!** `Map<K, V>` is a separate root interface'],
          ['`String` vs `StringBuilder` vs `StringBuffer`', 'All are mutable or all thread-safe', '`String` = immutable; `StringBuilder` = mutable, **not** synchronized (fastest); `StringBuffer` = mutable, **synchronized**'],
          ['Default constructor disappearance', 'Java always provides a no-arg constructor', 'Compiler generates a default constructor **only if zero constructors** are declared'],
          ['`arr.length` vs `str.length()`', 'Both use `length()`', 'Array uses **`length` field** (no `()`); `String` uses **`length()` method**; Collections use **`size()` method**'],
          ['`this()` and `super()` together', 'Can call both in one constructor', '**Compile error** — both must be the **first statement**, so at most one can appear']
        ] },
        { t: 'callout', kind: 'shortcut', title: '3-Second Decision Shortcuts for MCQs', text: '• **F-triple (`final` / `finally` / `finalize`):** Keyword → Block → Method.\n• **Nulls in Maps/Sets:** `HashMap`/`HashSet`/`LinkedHashMap` allow **1 `null` key**; `TreeMap`/`TreeSet` and `Hashtable` allow **0 `null` keys** (throw `NullPointerException`).\n• **Synchronized legacy trio:** `Vector`, `Stack`, `Hashtable`, `StringBuffer` = synchronized; `ArrayList`, `HashMap`, `StringBuilder` = non-synchronized (faster).\n• **Overriding visibility rule:** Can only **widen** (`private` cannot be overridden; `default → protected → public` is legal; narrowing is a compile error).' },
        { t: 'callout', kind: 'recognise', title: 'How to spot output-tracing questions in 5 seconds', text: 'Whenever a question shows `Parent p = new Child();`, immediately separate **compile-time** from **runtime**: (1) **Instance method** overridden in `Child` → runs `Child` version; (2) **`static` method** or **field** → runs `Parent` version; (3) **Constructor** → always runs `Parent` constructor *before* `Child` constructor; (4) **`static {}` block** → runs once on class load, `Parent` *before* `Child`.' },
        { t: 'example', n: '10.1', level: 3, title: 'Combined exam-trap trace: `final`, `finally`, `String` and `ArrayList`', problem: 'Evaluate each statement as True or False:\n(1) A `final` class can be extended by a `static` inner class.\n(2) `10.0 / 0.0` throws `ArithmeticException`.\n(3) `ArrayList.get(i)` is $O(1)$ while `LinkedList.get(i)` is $O(n)$.\n(4) `finally` executes even if `try` contains `return 5;`.', recognise: 'Test four independent high-frequency exam rules without letting C/C++ habits mislead you.', method: 'Verify each statement strictly against the JLS.', steps: [
          '(1) **False** — a `final` class can *never* be extended by any class.',
          '(2) **False** — integer `10 / 0` throws `ArithmeticException`, whereas floating-point `10.0 / 0.0` yields `Double.POSITIVE_INFINITY` (`Infinity`) per IEEE 754.',
          '(3) **True** — `ArrayList` uses direct array indexing ($O(1)$); `LinkedList` traverses nodes ($O(n)$).',
          '(4) **True** — `finally` always runs before the method returns (unless `System.exit(0)` terminates the JVM).'
        ], answer: '(1) False, (2) False, (3) True, (4) True.', verify: 'Notice how (2) catches students who forget IEEE 754 floating-point division in Java.' },
        { t: 'h', text: '7-Day Rapid Revision Strategy for OOP.3 & OOP.4' },
        { t: 'list', items: [
          '**Day 1:** JDK/JRE/JVM architecture, bytecode pipeline, Java vs C++ table, and exact sizes of all 8 primitives (`char` = 2 B).',
          '**Day 2:** `String` Pool (`==` vs `.equals()`), `StringBuilder` vs `StringBuffer`, constructors, `this`/`super`/`static`, and the 4×4 access-modifier table.',
          '**Day 3:** Overloading vs Overriding, dynamic method dispatch, `final` keyword, `Object` methods, Abstract classes vs Interfaces (Java 8 `default`/`static`).',
          '**Day 4:** `Throwable` tree (Checked vs Unchecked), `try-catch-finally`, `throw` vs `throws`, `try-with-resources`, plus Thread lifecycle, `start()` vs `run()`, `synchronized` and `wait()`/`notify()`.',
          '**Day 5:** Collections Framework hierarchy, `ArrayList` vs `LinkedList`, `HashSet`/`LinkedHashSet`/`TreeSet`, `HashMap`/`TreeMap`/`Hashtable`, JDBC 5 steps, GC and Applet lifecycle.',
          '**Days 6–7:** Drill all 36 practice MCQs and 18 flashcards below until every question takes under 20 seconds with zero trap errors.'
        ] },
        { t: 'hinglish', text: '**Hinglish recap:** Exam se pehle bas ye 5 cheezein pakki kar lo: (1) `JDK > JRE > JVM` + `char = 2 bytes`, (2) `String` Pool `==` vs `.equals()`, (3) 4×4 access modifier table + Abstract vs Interface, (4) Checked vs Unchecked + `final`/`finally`/`finalize` + `start()` vs `run()`, (5) `ArrayList` vs `LinkedList` + `HashMap` vs `Hashtable` + JDBC 5 steps. OOP.3 aur OOP.4 se ek bhi number nahi katega!' }
      ]
    }
  ],
  summary: {
    points: [
      'WORA pipeline: `.java` → `javac` → platform-independent `.class` bytecode → platform-dependent JVM (ClassLoader, Bytecode Verifier, Interpreter + JIT, GC). Containment: `JDK ⊃ JRE ⊃ JVM`.',
      '8 primitives have fixed sizes: `byte` (1 B), `short` (2 B), `int` (4 B), `long` (8 B), `float` (4 B), `double` (8 B), `char` (2 B UTF-16), `boolean` (`true`/`false` only). Local variables have no default value.',
      '`String` is immutable and interned in the String Constant Pool (`==` compares references; `.equals()` compares text). `StringBuilder` is mutable & non-synchronized (fastest); `StringBuffer` is mutable & synchronized.',
      '4×4 Access visibility: `public` (all), `protected` (same class + same package + different-package subclass), default (same class + same package), `private` (same class only).',
      'Overriding enables runtime polymorphism (dynamic method dispatch) for non-static, non-final, non-private instance methods; fields and `static` methods resolve at compile time. `final` locks variable value/reference, stops method overriding, and stops class inheritance.',
      'Abstract classes support constructors and instance state (single `extends`); Interfaces define `public static final` constants, `public abstract` methods, Java 8 `default`/`static` methods, and enable multiple inheritance of type without the C++ diamond state problem.',
      '`Throwable` splits into `Error` (unchecked) and `Exception` (Checked: `IOException`, `SQLException` vs Unchecked `RuntimeException`: `NPE`, `ArithmeticException`). `throw` throws one object; `throws` declares classes in signature; `finally` runs even on `return` (not on `System.exit(0)`).',
      'Multithreading: `Runnable` is preferred over `Thread`; `start()` spawns a new thread while `run()` runs synchronously; `sleep()` retains locks while `wait()` (on `Object`, inside `synchronized`) releases the monitor lock.',
      'Collections: `Map` does NOT extend `Collection`. `ArrayList` gives $O(1)$ `get(i)` vs `LinkedList` $O(n)$ (`O(1)` head insert); `TreeSet`/`TreeMap` sort in $O(\\log n)$ and forbid `null` keys; `HashMap` allows 1 `null` key (non-sync) while `Hashtable` forbids `null` (synchronized).',
      'JDBC 5 steps: Load driver → `DriverManager.getConnection` → `Statement`/`PreparedStatement` → `executeQuery`/`executeUpdate` + `ResultSet` (1-based) → `close`. GC is automatic (`System.gc()` is only a request; `finalize()` deprecated). Legacy Applet lifecycle: `init → start → paint → stop → destroy`.'
    ],
    terms: [
      ['Bytecode', 'Platform-independent intermediate `.class` instructions generated by `javac` and executed by the JVM.'],
      ['JIT Compiler', 'Just-In-Time compiler inside the JVM that compiles hot bytecode paths into native machine code at runtime.'],
      ['String Constant Pool (SCP)', 'Special Heap region storing shared `String` literals to save memory via interning.'],
      ['Autoboxing / Unboxing', 'Automatic compiler conversion between primitives (`int`) and their wrapper classes (`Integer`).'],
      ['Dynamic Method Dispatch', 'Runtime resolution of an overridden instance method based on the actual object type rather than reference type.'],
      ['Checked Exception', '`Exception` subclass (not `RuntimeException`) whose handling (`try-catch` or `throws`) is enforced at compile time.'],
      ['Intrinsic Monitor Lock', 'Per-object mutex acquired by `synchronized` methods or blocks to prevent race conditions.'],
      ['Type Erasure', 'Removal of generic type arguments at compile time so bytecode remains compatible with raw types.'],
      ['PreparedStatement', 'Precompiled parameterised JDBC statement using `?` placeholders that prevents SQL injection.'],
      ['Island of Isolation', 'Group of mutually referencing Heap objects unreachable from any live GC root, hence eligible for Garbage Collection.']
    ],
    mistakes: [
      'Assuming `char` is 1 byte in Java (it is 2 bytes unsigned UTF-16).',
      'Using `==` instead of `.equals()` to compare two `String` contents.',
      'Calling `t.run()` instead of `t.start()` and expecting a new thread to launch.',
      'Treating `Map` as a sub-interface of `Collection` (they are separate hierarchies).',
      'Confusing `final` (keyword), `finally` (exception cleanup block) and `finalize()` (deprecated GC method).',
      'Believing `System.gc()` guarantees immediate memory reclamation or that `Thread.sleep()` releases `synchronized` locks.',
      'Forgetting to call `rs.next()` before reading columns from a JDBC `ResultSet` or using 0-based column indices instead of 1-based.'
    ]
  },
  formulaSheet: [
    ['Platform containment', 'JDK = JRE + Dev Tools (`javac`, `jdb`); JRE = JVM + Standard Libraries'],
    ['Primitive byte sizes', '`byte` 1B, `short` 2B, `int` 4B, `long` 8B, `float` 4B, `double` 8B, `char` 2B (UTF-16)'],
    ['Signed n-bit integer range', '−2^{n−1} to 2^{n−1} − 1 (e.g., `byte`: −128 to 127; `short`: −32,768 to 32,767)'],
    ['`char` unsigned range', '0 to 2^{16} − 1 = 0 to 65,535 (`\\u0000` to `\\uffff`)'],
    ['`ArrayList` vs `LinkedList`', '`get(i)`: $O(1)$ vs $O(n)$; `add(0, e)`: $O(n)$ vs $O(1)$; `add(e)`: $O(1)$ amortised vs $O(1)$'],
    ['`HashSet`/`HashMap` vs `TreeSet`/`TreeMap`', 'Avg $O(1)$ (unordered) vs $O(\\log n)$ (sorted Red-Black Tree; no `null` keys)'],
    ['`HashMap` defaults', 'Initial capacity = 16, Load factor = 0.75, Java 8 treeify threshold = 8'],
    ['Thread priorities', '`MIN_PRIORITY = 1`, `NORM_PRIORITY = 5` (default), `MAX_PRIORITY = 10`'],
    ['JDBC 5 steps', '1. Driver → 2. `getConnection` → 3. `PreparedStatement` → 4. `executeQuery`/`executeUpdate` → 5. `close`'],
    ['Legacy Applet lifecycle', '`init()` → `start()` → `paint(Graphics)` → `stop()` → `destroy()` (no `main()`)']
  ],
  exam: {
    focus: [
      'Direct MCQs on JDK vs JRE vs JVM, WORA bytecode, JIT compiler, and Java vs C++ differences.',
      'Primitive sizes (`char` = 2 B UTF-16), default values, autoboxing, and String Constant Pool `==` vs `.equals()`.',
      '4×4 access-modifier visibility matrix, constructor chaining (`this()`/`super()`), `static`, `final` and dynamic method dispatch traces.',
      'Abstract class vs Interface (implicit modifiers, Java 8 `default`/`static` methods, multiple inheritance).',
      'Checked vs Unchecked exceptions, `try-catch-finally`, `throw` vs `throws`, `start()` vs `run()`, Thread lifecycle, `synchronized`, `wait()` vs `sleep()`.',
      'Collections Framework (`Collection` vs `Map`, `ArrayList` vs `LinkedList`, `HashMap` vs `TreeMap` vs `Hashtable`), 5 JDBC steps, GC and legacy Applet lifecycle.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all 36 practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'Oracle Java Language Specification (JLS) & Java SE API Documentation' },
    { label: 'Herbert Schildt, Java: The Complete Reference (McGraw-Hill)' },
    { label: 'Kathy Sierra & Bert Bates, Head First Java (O’Reilly)' },
    { label: 'Joshua Bloch, Effective Java, 3rd ed. (Addison-Wesley)' },
    { label: 'Bihar STET Paper II & BPSC TRE Higher Secondary Computer Science Syllabus (OOP.3 & OOP.4)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which statement accurately describes the relationship between JDK, JRE and JVM?', options: ['JVM contains JRE, which contains JDK', 'JDK contains JRE (plus dev tools), and JRE contains JVM (plus standard libraries)', 'JRE contains javac and JDK contains only JVM', 'JDK, JRE and JVM are three independent tools with no overlap'], answer: 1, explain: 'JDK = JRE + development tools (javac, jdb, javadoc), and JRE = JVM + standard class libraries.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'What file does the Java compiler (`javac`) produce from `Student.java`?', options: ['Student.exe (native machine code)', 'Student.obj (object file)', 'Student.class (platform-independent bytecode)', 'Student.jar (compressed archive)'], answer: 2, explain: '`javac` compiles `.java` source code into platform-independent `.class` bytecode executed by the JVM.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'M', q: 'Which of the following is TRUE about Java platform independence?', options: ['Both bytecode and JVM are platform-independent', 'Bytecode (.class) is platform-independent, whereas the JVM is platform-dependent', 'Bytecode is OS-specific, whereas the JVM is platform-independent', 'Neither bytecode nor JVM is platform-independent'], answer: 1, explain: 'The same `.class` bytecode runs everywhere because each OS/CPU has its own platform-specific JVM implementation.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'What is the role of the JIT (Just-In-Time) compiler inside the JVM?', options: ['Converts `.java` files into `.class` bytecode', 'Compiles frequently executed bytecode hot spots into native machine code at runtime', 'Checks syntax errors before compilation', 'Reclaims unreachable objects from the Heap'], answer: 1, explain: 'The JIT compiler optimises performance by compiling hot bytecode methods into native CPU instructions at runtime.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'What is the exact size and range of the `char` data type in Java?', options: ['1 byte, −128 to 127', '1 byte, 0 to 255', '2 bytes, 0 to 65,535 (unsigned UTF-16)', '4 bytes, −2^{31} to 2^{31} − 1'], answer: 2, explain: 'Java `char` is a 2-byte (16-bit) unsigned UTF-16 code unit ranging from 0 to 65,535.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'Which of the following is NOT a valid Java primitive data type?', options: ['`byte`', '`boolean`', '`String`', '`short`'], answer: 2, explain: '`String` is a reference type (a `final` class in `java.lang`), not one of the 8 primitive types.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'What happens when you compile `byte a = 10; byte b = 20; byte c = a + b;` in Java?', options: ['Prints 30', 'Compile-time error because `a + b` is promoted to `int`', 'Runtime ArithmeticException', 'Compiles and stores −30'], answer: 1, explain: 'Arithmetic on `byte`, `short` and `char` operands is promoted to `int`; assigning back to `byte` requires `(byte)(a + b)`.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: 'Given `String s1 = "Java"; String s2 = new String("Java");`, what do `s1 == s2` and `s1.equals(s2)` return?', options: ['`true`, `true`', '`false`, `true`', '`true`, `false`', '`false`, `false`'], answer: 1, explain: '`s1` is in the String Constant Pool while `s2` is a new Heap object, so `s1 == s2` is `false`, while `.equals()` compares characters and returns `true`.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'Which class is mutable AND thread-safe (synchronized)?', options: ['`String`', '`StringBuilder`', '`StringBuffer`', '`CharSequence`'], answer: 2, explain: '`StringBuffer` is mutable and its methods are `synchronized`; `StringBuilder` is mutable but not synchronized; `String` is immutable.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'E', q: 'How do you obtain the length of a Java array `arr` vs a Java `String` `str`?', options: ['`arr.length()` and `str.length()`', '`arr.length` and `str.length()`', '`arr.size()` and `str.length`', '`arr.length` and `str.size()`'], answer: 1, explain: 'Arrays have a `final` field `arr.length`; `String` has a method `str.length()`; Collections have `size()`.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'What is the output of `String s = "Patna"; s.toUpperCase(); System.out.println(s);`?', options: ['`PATNA` (all uppercase)', '`Patna` (unchanged)', 'NullPointerException', 'Compile-time error'], answer: 1, explain: '`String` is immutable; `s.toUpperCase()` returns a new `"PATNA"` string that is ignored, leaving `s` as `"Patna"`.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'Which access modifier allows access from a subclass in a *different* package, while denying access to a non-subclass in that different package?', options: ['`private`', 'default (package-private)', '`protected`', '`public`'], answer: 2, explain: 'In the 4×4 visibility matrix, `protected` grants access to same class, same package, and subclasses in other packages, but not unrelated classes in other packages.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'E', q: 'Which statement about Java constructors is FALSE?', options: ['A constructor has the same name as its class and no return type', 'Constructors can be overloaded', 'Constructors are inherited by subclasses', 'A class can have a `private` constructor'], answer: 2, explain: 'Constructors are never inherited in Java; subclasses invoke them via `super(...)`.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'M', q: 'Why can a single Java constructor NOT contain both `this()` and `super()`?', options: ['`super()` is only valid inside `static` methods', 'Both `this()` and `super()` must be the very first statement in the constructor', '`this()` can only be used in interfaces', 'Java forbids calling superclass constructors'], answer: 1, explain: 'The JLS requires `this(...)` or `super(...)` to be line 1 of a constructor, making them mutually exclusive.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'E', q: 'Which keyword is illegal to use inside a `static` method?', options: ['`final`', '`this`', '`new`', '`return`'], answer: 1, explain: 'A `static` method belongs to the class and executes without any object instance, so `this` and `super` cannot be used inside it.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'If a class `Student` defines `Student(int id)` and no other constructors, what happens when you write `new Student()`?', options: ['Compiler automatically supplies a default no-arg constructor', 'Compile-time error because no matching no-arg constructor exists', 'Runtime NullPointerException', 'Initialises `id` to 0 automatically'], answer: 1, explain: 'The compiler synthesises a default no-arg constructor ONLY when a class defines zero constructors.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'In `class Parent { static void f() { System.out.print("P"); } void g() { System.out.print("P"); } }` and `class Child extends Parent { static void f() { System.out.print("C"); } void g() { System.out.print("C"); } }`, what does `Parent p = new Child(); p.f(); p.g();` print?', options: ['`PP`', '`CC`', '`PC`', '`CP`'], answer: 2, explain: '`f()` is `static` (compile-time method hiding → `P`); `g()` is an overridden instance method (runtime dynamic dispatch → `C`).', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'What effect does the `final` keyword have when applied to a method, a class, and a variable respectively?', options: ['Cannot override; cannot extend; cannot reassign', 'Cannot overload; cannot instantiate; cannot read', 'Cannot call; cannot compile; cannot be `static`', 'Cannot inherit; cannot import; cannot be `public`'], answer: 0, explain: '`final` method = no overriding; `final` class = no subclassing; `final` variable = constant (assigned once).', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'M', q: 'Which is the root superclass of EVERY class in Java?', options: ['`java.lang.Class`', '`java.lang.System`', '`java.lang.Object`', '`java.lang.Throwable`'], answer: 2, explain: 'Every Java class implicitly or explicitly inherits from `java.lang.Object`.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'H', q: 'According to the `Object.equals()` and `Object.hashCode()` contract, which statement MUST always hold?', options: ['If `a.hashCode() == b.hashCode()`, then `a.equals(b)` must be `true`', 'If `a.equals(b)` is `true`, then `a.hashCode() == b.hashCode()` must be `true`', 'Two unequal objects must always have different hash codes', '`hashCode()` must return the memory address of the object'], answer: 1, explain: 'Equal objects must produce identical hash codes; unequal objects are allowed to collide with the same hash code.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'E', q: 'Every variable declared inside a Java `interface` is implicitly:', options: ['`private static`', '`protected final`', '`public static final`', 'package-private mutable'], answer: 2, explain: 'All fields in a Java interface are implicitly `public static final` constants.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'M', q: 'Which statement correctly distinguishes an `abstract` class from an `interface`?', options: ['An abstract class cannot have constructors, whereas an interface can', 'An abstract class can have constructors and mutable instance fields; an interface cannot', 'A class can extend multiple abstract classes, but implement only one interface', 'Since Java 8, interfaces can never contain method bodies'], answer: 1, explain: 'Abstract classes can hold constructors and instance state (single `extends`); interfaces have no constructors and allow multiple `implements` (with Java 8 `default`/`static` bodies).', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'H', q: 'A class `C` implements two interfaces `A` and `B`, both defining `default void show()`. What happens if `C` does not override `show()`?', options: ['`A`’s version runs because `A` is listed first', '`B`’s version runs because `B` is listed last', 'Compile-time error requiring `C` to override `show()` (and optionally call `A.super.show()`)', 'Runtime `AbstractMethodError`'], answer: 2, explain: 'Java resolves default-method diamond conflicts at compile time by requiring the implementing class to override the conflicting method.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'E', q: 'Which of the following is a **Checked Exception** in Java?', options: ['`NullPointerException`', '`ArithmeticException`', '`IOException`', '`ArrayIndexOutOfBoundsException`'], answer: 2, explain: '`IOException` extends `Exception` directly (not `RuntimeException`), so `javac` enforces handling it at compile time.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'E', q: 'Which class is the direct superclass of both `Error` and `Exception`?', options: ['`RuntimeException`', '`Throwable`', '`Object`', '`ExceptionHandler`'], answer: 1, explain: '`java.lang.Throwable` is the parent of both `Error` and `Exception`.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'M', q: 'What is the exact difference between `throw` and `throws`?', options: ['`throw` declares exceptions in a method header; `throws` throws an object inside the body', '`throw` explicitly throws a single exception object inside a method; `throws` declares exception classes in the method signature', 'Both are interchangeable keywords', '`throws` is only for unchecked exceptions'], answer: 1, explain: '`throw new E()` appears inside a method body; `void m() throws E1, E2` appears in the method declaration.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'H', q: 'In which scenario will a `finally` block NOT execute after entering its `try` block?', options: ['When `try` executes a `return` statement', 'When an uncaught exception is thrown inside `try`', 'When `System.exit(0)` is executed inside `try`', 'When a `catch` block rethrows the exception'], answer: 2, explain: '`finally` runs on normal exit, `return`, and exceptions, but `System.exit(0)` immediately terminates the JVM.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'M', q: 'To be managed automatically by a `try-with-resources` block, a resource class must implement:', options: ['`Serializable`', '`Cloneable`', '`AutoCloseable`', '`Comparable`'], answer: 2, explain: '`try-with-resources` automatically invokes `close()` on any object implementing `java.lang.AutoCloseable` (including `Closeable`).', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'E', q: 'What happens if you call `t.run()` directly instead of `t.start()` on a `Thread` object `t`?', options: ['A new thread starts faster', 'No new thread is created; `run()` executes synchronously on the current thread', 'Throws `IllegalThreadStateException`', 'Compile-time error'], answer: 1, explain: 'Only `t.start()` creates a new thread and call stack; calling `t.run()` directly is just an ordinary method call.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'Which statement correctly compares `Thread.sleep(ms)` and `Object.wait()`?', options: ['Both release the object’s monitor lock', '`sleep()` retains the monitor lock, whereas `wait()` releases the monitor lock', '`wait()` retains the monitor lock, whereas `sleep()` releases it', 'Both are `static` methods of the `Thread` class'], answer: 1, explain: '`Thread.sleep()` keeps any held locks; `Object.wait()` releases the monitor lock and must be called inside a `synchronized` block.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'M', q: 'Why is implementing `Runnable` generally preferred over extending `Thread`?', options: ['`Runnable` executes twice as fast', 'Java supports single class inheritance, so `Runnable` lets your class still extend another class and separates task from thread', '`Thread` cannot override `run()`', '`Runnable` automatically synchronises all fields'], answer: 1, explain: 'Implementing `Runnable` preserves your single `extends` slot and decouples the task from thread execution (enabling thread pools).', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'E', q: 'Which interface in the Java Collections Framework does NOT extend `java.util.Collection`?', options: ['`List`', '`Set`', '`Queue`', '`Map`'], answer: 3, explain: '`Map<K, V>` stores key-value pairs and forms its own separate root hierarchy outside `Collection<E>`.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'M', q: 'What are the time complexities of `get(index)` in `ArrayList` vs `LinkedList`?', options: ['$O(n)$ and $O(1)$', '$O(1)$ and $O(n)$', '$O(\\log n)$ and $O(n)$', '$O(1)$ and $O(1)$'], answer: 1, explain: '`ArrayList` supports $O(1)$ direct array indexing, whereas `LinkedList` must traverse nodes in $O(n)$.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'H', q: 'Which combination of properties correctly describes `HashMap` vs `TreeMap` vs `Hashtable`?', options: ['`HashMap`: 1 `null` key, non-sync; `TreeMap`: sorted, no `null` key; `Hashtable`: synchronized, no `null` key or value', '`HashMap`: synchronized, no `null` key; `TreeMap`: unordered; `Hashtable`: allows 1 `null` key', 'All three allow `null` keys and are synchronized', '`TreeMap` gives $O(1)$ lookup while `HashMap` gives $O(\\log n)$'], answer: 0, explain: '`HashMap` is non-sync ($O(1)$ avg, 1 `null` key); `TreeMap` is Red-Black sorted ($O(\\log n)$, no `null` key); `Hashtable` is synchronized (no `null` key/value).', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'In JDBC, which method executes a SQL `SELECT` query and what does it return?', options: ['`executeUpdate()` returning `int`', '`executeQuery()` returning `ResultSet`', '`executeSelect()` returning `ArrayList`', '`getConnection()` returning `Statement`'], answer: 1, explain: '`executeQuery()` runs `SELECT` statements and returns a `ResultSet`; `executeUpdate()` runs `INSERT`/`UPDATE`/`DELETE` and returns an `int` row count.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'E', q: 'What is the correct lifecycle method order of a legacy Java Applet?', options: ['`main() → init() → paint() → destroy()`', '`init() → start() → paint() → stop() → destroy()`', '`start() → init() → run() → stop() → destroy()`', '`load() → init() → draw() → exit()`'], answer: 1, explain: 'Legacy Applets have no `main()` and follow `init()` → `start()` → `paint(Graphics)` → `stop()` → `destroy()`.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Exact containment between JDK, JRE and JVM?', a: 'JDK = JRE + Dev Tools (`javac`, `jdb`); JRE = JVM + Standard Libraries. Bytecode is platform-independent; JVM is platform-dependent.' },
    { q: 'Size and range of `char` in Java?', a: '2 bytes (16-bit unsigned UTF-16), range 0 to 65,535 (`\\u0000` to `\\uffff`).' },
    { q: 'Sizes of all 8 Java primitive types?', a: '`byte` 1B, `short` 2B, `int` 4B, `long` 8B, `float` 4B, `double` 8B, `char` 2B, `boolean` (JVM-dependent, `true`/`false` only).' },
    { q: '`==` vs `.equals()` on Java `String`?', a: '`==` compares memory references (addresses); `.equals()` compares character contents.' },
    { q: '`String` vs `StringBuilder` vs `StringBuffer`?', a: '`String` = immutable; `StringBuilder` = mutable, non-sync (fastest); `StringBuffer` = mutable, synchronized (thread-safe).' },
    { q: 'Exact 4×4 visibility of `protected` vs default (package-private)?', a: 'Both allow same class & same package; ONLY `protected` also allows subclasses in a different package.' },
    { q: 'Why can’t `this()` and `super()` both appear in one constructor?', a: 'Because each must be the very first statement in the constructor.' },
    { q: 'Three uses of the `final` keyword?', a: '`final` variable = constant (assigned once); `final` method = cannot override; `final` class = cannot extend.' },
    { q: 'Do fields or `static` methods use dynamic method dispatch?', a: 'No! Only overridden non-static, non-final, non-private instance methods use runtime dynamic dispatch.' },
    { q: 'Implicit modifiers of fields and methods inside an `interface`?', a: 'Fields are `public static final`; abstract methods are `public abstract`. Java 8 added `default` and `static` methods.' },
    { q: 'How does Java avoid the C++ diamond state problem?', a: 'Single class inheritance (`extends` at most 1 class) + multiple interface inheritance (`implements` many interfaces with no mutable instance state).' },
    { q: 'Checked vs Unchecked exceptions in Java?', a: 'Checked (`IOException`, `SQLException`) are enforced at compile time (`try`/`throws`); Unchecked (`RuntimeException` subclasses like `NPE`, `ArithmeticException`, plus `Error`) are not.' },
    { q: '`final` vs `finally` vs `finalize()`?', a: '`final` = keyword; `finally` = exception block that always runs (except `System.exit(0)`); `finalize()` = deprecated `Object` GC callback method.' },
    { q: '`t.start()` vs `t.run()` in multithreading?', a: '`start()` spawns a new thread and call stack; `run()` executes synchronously on the current thread without creating a thread.' },
    { q: '`Thread.sleep()` vs `Object.wait()` on monitor locks?', a: '`sleep()` retains all held locks; `wait()` (inside `synchronized`) releases the monitor lock until `notify()`/`notifyAll()`.' },
    { q: '`ArrayList` vs `LinkedList` time complexities?', a: '`ArrayList`: `get(i)` $O(1)$, head insert $O(n)$. `LinkedList`: `get(i)` $O(n)$, head insert $O(1)$.' },
    { q: '`HashMap` vs `TreeMap` vs `Hashtable` on `null` keys and sync?', a: '`HashMap`: 1 `null` key, non-sync; `TreeMap`: sorted, no `null` key, non-sync; `Hashtable`: synchronized, no `null` key or value.' },
    { q: '5 JDBC steps and legacy Applet lifecycle order?', a: 'JDBC: Driver → `getConnection` → `PreparedStatement` → `executeQuery`/`executeUpdate` + `ResultSet` → `close`. Applet: `init → start → paint → stop → destroy`.' }
  ]
});
})();
