/* BENCHMARK CHAPTER 2 — Processes, Threads and CPU Scheduling (covers syllabus chapter OS.2).
   Written for Bihar Exam Academy 2027 (original explanations). Every Gantt chart in this chapter is DRAWN by the
   scheduling engine (block type 'gantt'), and every worked example and numerical practice answer carries the engine's
   expected values, which tests/tests.html re-checks automatically ("CPU chapter" group). Practice questions are AI-generated (labelled). */
(function () {
var M = function (s) { return '<span style="font-family:var(--mono)">' + s + '</span>'; };

var memSvg = '<svg viewBox="0 0 560 300" role="img" aria-label="A process in memory: text at the bottom, then data, heap growing upwards, free space, and the stack growing downwards from the top" style="font-family:var(--sans)">' +
  '<rect x="150" y="20" width="200" height="50" fill="var(--brand-soft)" stroke="var(--line)"/><text x="250" y="50" text-anchor="middle" font-size="15" fill="var(--ink)" font-weight="700">Stack</text>' +
  '<rect x="150" y="70" width="200" height="90" fill="var(--surface)" stroke="var(--line)" stroke-dasharray="5 4"/><text x="250" y="120" text-anchor="middle" font-size="13" fill="var(--muted)">free space</text>' +
  '<rect x="150" y="160" width="200" height="45" fill="var(--accent-soft)" stroke="var(--line)"/><text x="250" y="188" text-anchor="middle" font-size="15" fill="var(--ink)" font-weight="700">Heap</text>' +
  '<rect x="150" y="205" width="200" height="40" fill="var(--surface2)" stroke="var(--line)"/><text x="250" y="230" text-anchor="middle" font-size="15" fill="var(--ink)" font-weight="700">Data</text>' +
  '<rect x="150" y="245" width="200" height="40" fill="var(--surface2)" stroke="var(--line)"/><text x="250" y="270" text-anchor="middle" font-size="15" fill="var(--ink)" font-weight="700">Text (code)</text>' +
  '<path d="M250,74 L250,96" stroke="var(--ink2)" stroke-width="2"/><path d="M244,90 L250,100 L256,90" fill="none" stroke="var(--ink2)" stroke-width="2"/>' +
  '<path d="M250,156 L250,134" stroke="var(--ink2)" stroke-width="2"/><path d="M244,140 L250,130 L256,140" fill="none" stroke="var(--ink2)" stroke-width="2"/>' +
  '<text x="140" y="26" text-anchor="end" font-size="12" fill="var(--ink2)">max address</text><text x="140" y="284" text-anchor="end" font-size="12" fill="var(--ink2)">address 0</text>' +
  '<text x="365" y="40" font-size="12" fill="var(--ink2)">local variables, function calls</text><text x="365" y="56" font-size="12" fill="var(--ink2)">(grows downwards)</text>' +
  '<text x="365" y="180" font-size="12" fill="var(--ink2)">memory from malloc / new</text><text x="365" y="196" font-size="12" fill="var(--ink2)">(grows upwards)</text>' +
  '<text x="365" y="229" font-size="12" fill="var(--ink2)">global and static variables</text><text x="365" y="269" font-size="12" fill="var(--ink2)">the program’s instructions</text></svg>';

var arrowDefs = '<defs><marker id="cpu-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--ink2)"/></marker></defs>';
function box(x, y, w, label, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="44" rx="22" fill="' + (fill || 'var(--surface)') + '" stroke="var(--brand)" stroke-width="2"/><text x="' + (x + w / 2) + '" y="' + (y + 27) + '" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">' + label + '</text>'; }
function line(d, label, lx, ly) { return '<path d="' + d + '" fill="none" stroke="var(--ink2)" stroke-width="1.8" marker-end="url(#cpu-ar)"/>' + (label ? '<text x="' + lx + '" y="' + ly + '" text-anchor="middle" font-size="12" fill="var(--ink2)">' + label + '</text>' : ''); }
var stateSvg = '<svg viewBox="0 0 720 290" role="img" aria-label="Five-state process diagram. New goes to Ready when admitted. Ready goes to Running when dispatched. Running goes back to Ready on an interrupt or time-out, to Waiting on an I/O or event wait, and to Terminated on exit. Waiting goes to Ready when the I/O or event completes." style="font-family:var(--sans)">' + arrowDefs +
  box(10, 40, 110, 'New') + box(230, 40, 120, 'Ready', 'var(--brand-soft)') + box(460, 40, 130, 'Running', 'var(--accent-soft)') + box(620, 40, 95, 'Exit', 'var(--surface2)') + box(330, 210, 150, 'Waiting') +
  line('M120,62 L228,62', 'admitted', 174, 54) + line('M350,52 L458,52', 'dispatch', 404, 44) + line('M458,74 L352,74', 'interrupt / time-out', 405, 92) +
  line('M590,62 L618,62', 'exit', 604, 32) + line('M520,84 L440,208', 'I/O or event wait', 545, 160) + line('M370,208 L295,86', 'I/O or event done', 280, 160) +
  '<text x="365" y="280" text-anchor="middle" font-size="11" fill="var(--muted)">Waiting is also called Blocked. Exit is also called Terminated.</text></svg>';

var mlfqSvg = '<svg viewBox="0 0 700 260" role="img" aria-label="Multilevel feedback queue with three levels: queue 0 Round Robin with quantum 8, queue 1 Round Robin with quantum 16, queue 2 FCFS. New processes enter queue 0; a process that uses its whole quantum moves one level down. The CPU always serves the highest non-empty queue." style="font-family:var(--sans)">' + arrowDefs +
  '<rect x="150" y="20" width="360" height="46" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2"/><text x="330" y="49" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Queue 0 · Round Robin, q = 8 · highest</text>' +
  '<rect x="150" y="105" width="360" height="46" fill="var(--accent-soft)" stroke="var(--brand)" stroke-width="2"/><text x="330" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Queue 1 · Round Robin, q = 16</text>' +
  '<rect x="150" y="190" width="360" height="46" fill="var(--surface2)" stroke="var(--brand)" stroke-width="2"/><text x="330" y="219" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Queue 2 · FCFS · lowest</text>' +
  line('M20,43 L148,43', 'new process', 80, 35) + line('M490,66 L490,103', '', 0, 0) + line('M490,151 L490,188', '', 0, 0) +
  '<text x="500" y="90" font-size="12" fill="var(--ink2)">used its whole quantum → down</text><text x="500" y="175" font-size="12" fill="var(--ink2)">used its whole quantum → down</text>' +
  '<text x="20" y="120" font-size="12" fill="var(--ink2)">CPU serves the</text><text x="20" y="136" font-size="12" fill="var(--ink2)">highest queue</text><text x="20" y="152" font-size="12" fill="var(--ink2)">that is not empty</text></svg>';

BEA.reg.lesson({
  id: 'cs-os-cpu-scheduling', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 420,
  title: 'Processes, Threads and CPU Scheduling',
  sources: [
    { label: 'Standard university texts this chapter is aligned with (concepts, not copied text): Silberschatz, Galvin & Gagne, Operating System Concepts, chapters on processes, threads and CPU scheduling; Stallings, Operating Systems: Internals and Design Principles, chapter on uniprocessor scheduling (the five-job A–E comparison set); Tanenbaum & Bos, Modern Operating Systems, chapter on processes and threads' },
    { label: 'Syllabus: chapter OS.2 "Process management" of this platform’s STET/TRE syllabus (process vs program, PCB, states; threads and models; context switching and schedulers; CPU scheduling algorithms). STET 2026 Computer Science syllabus unit on Operating Systems, as reported (see Official syllabus register)' },
    { label: 'Calculation engine: app/js/engines.js (E.schedule, E.mlfq) — verified against Galvin’s and Stallings’ published answers in tests/tests.html' }
  ],
  verifiedNote: 'Original explanations written for this platform. Definitions and conventions follow Silberschatz–Galvin and Stallings. Every Gantt chart is drawn live by the scheduling engine, so a chart can never disagree with its numbers, and every worked answer is re-checked by the automatic tests (tests/tests.html → "CPU chapter"). Where textbooks use different conventions (ties, Round Robin arrivals, counting context switches) the chapter says so and states the convention it uses. No verified previous-year question TEXT on this chapter is available in this project’s sources, so none is shown as a PYQ; all practice questions are labelled AI-generated.',
  intro: {
    about: 'This chapter teaches process management from zero: what a process is, how the operating system records and moves it between states, what threads are, how schedulers and the dispatcher work, and then every CPU scheduling algorithm in the syllabus (FCFS, SJF, SRTF, priority, Round Robin, HRRN, LJF, LRTF, multilevel queue and multilevel feedback queue). For each algorithm you get the rule, the reason it behaves the way it does, a step-by-step method, fully solved Gantt-chart numericals and the traps examiners use.',
    why: 'Scheduling numericals are among the most reliable marks in the Operating Systems part of STET Paper II and the TRE Computer Science paper: the method is mechanical once you know it, and one wrong tie-break costs the whole question. The theory part (states, PCB, schedulers, threads) is asked as one-line facts. You will also teach this chapter to Class 11–12 students.',
    outcomes: [
      'Distinguish a program from a process and list what the PCB stores',
      'Draw the five-state diagram and name the event behind every transition',
      'Explain threads, what they share, and the user-level vs kernel-level and many-to-one / one-to-one / many-to-many models',
      'Explain the long-, short- and medium-term schedulers, the dispatcher, dispatch latency and context-switch overhead',
      'Define AT, BT, CT, TAT, WT, RT, CPU utilisation and throughput, and compute them from any Gantt chart',
      'Solve FCFS, SJF, SRTF, priority (both kinds), Round Robin, HRRN, LJF and LRTF numericals step by step, including idle time and ties',
      'Predict the next CPU burst with exponential averaging',
      'Explain convoy effect, starvation and aging, and the effect of the time quantum',
      'Trace a multilevel feedback queue and describe multilevel queue scheduling',
      'Choose the right algorithm for a situation and avoid the common exam traps'
    ],
    prereq: ['What an operating system does (OS.1)', 'Basic idea of main memory and the CPU (COA basics)', 'Simple averages and fractions']
  },
  topics: [
  /* ---------------------------------------------------------------- 1 */
  { id: 'c1', title: '1. Starting from zero: program, process and the PCB', level: 1, blocks: [
    { t: 'p', text: 'A **program** is a file of instructions stored on disk, for example ' + M('notepad.exe') + '. It is *passive*: it does nothing by itself. When you run it, the operating system loads it into memory and starts executing it. That running instance is a **process**: a program *in execution*. If you open Notepad twice, there is one program but **two processes**, each with its own data and its own position in the code.' },
    { t: 'callout', kind: 'analogy', text: 'A recipe book is a program. A cook actually making the dish — with ingredients on the counter, the oven on, and a finger marking "step 4" — is a process. Two cooks can follow the same recipe at the same time; each has their own counter and their own "current step".' },
    { t: 'h', text: 'What a process looks like in memory' },
    { t: 'svg', title: 'Layout of a process in memory', svg: memSvg, caption: 'Stack and heap grow towards each other into the free space. This is the standard textbook picture (Galvin).' },
    { t: 'table', head: ['Section', 'Holds', 'Size'], rows: [
      ['Text', 'The machine instructions (code)', 'Fixed when the program is loaded'],
      ['Data', 'Global and static variables', 'Fixed'],
      ['Heap', 'Memory requested while running (malloc, new)', 'Grows and shrinks at run time'],
      ['Stack', 'Function parameters, return addresses, local variables', 'Grows with each call, shrinks on return']] },
    { t: 'h', text: 'The Process Control Block (PCB)' },
    { t: 'p', text: 'The operating system must remember everything about every process so that it can stop a process and later continue it exactly where it stopped. It keeps this record in a data structure called the **Process Control Block (PCB)**, also called the *task control block*. One PCB exists for each process.' },
    { t: 'table', title: 'What the PCB stores', head: ['Field', 'Why the OS needs it'], rows: [
      ['Process ID (PID)', 'A unique number to identify the process'],
      ['Process state', 'New, ready, running, waiting or terminated'],
      ['Program counter', 'Address of the next instruction to execute'],
      ['CPU registers', 'Saved register values, so execution can resume correctly'],
      ['CPU-scheduling information', 'Priority, pointers to scheduling queues, other scheduling parameters'],
      ['Memory-management information', 'Base/limit registers or page tables'],
      ['Accounting information', 'CPU time used, time limits, account numbers'],
      ['I/O status information', 'Open files, I/O devices allocated to the process']] },
    { t: 'callout', kind: 'trap', text: 'The PCB does **not** store the program’s code or its data — those are in the process’s memory. The PCB stores *information about* the process (including where its memory is).' },
    { t: 'hinglish', text: 'Program = disk par padi hui file (passive). Process = chalta hua program (active). Har process ka ek PCB hota hai jisme PID, state, program counter, registers, priority, memory info, open files sab likha hota hai — taaki OS process ko rok kar baad mein wahin se chala sake.' },
    { t: 'check', id: 'c1c', q: { type: 'mcq', q: 'Which of these is NOT normally stored in a process’s PCB?', options: ['Program counter', 'Process state', 'The complete source code of the program', 'List of open files'], answer: 2, explain: 'The code lives in the process’s memory (text section), not in the PCB. The PCB stores information about the process.' } }
  ] },
  /* ---------------------------------------------------------------- 2 */
  { id: 'c2', title: '2. Process states, queues and the CPU–I/O burst cycle', level: 1, blocks: [
    { t: 'p', text: 'While it lives, a process changes **state**. The standard textbook model has five states:' },
    { t: 'table', head: ['State', 'Meaning'], rows: [
      ['New', 'The process is being created'], ['Ready', 'In memory, waiting only for the CPU'], ['Running', 'Its instructions are being executed on the CPU'],
      ['Waiting (Blocked)', 'Waiting for some event, such as I/O completion or a signal; it cannot use the CPU even if the CPU is free'], ['Terminated (Exit)', 'Finished execution']] },
    { t: 'svg', title: 'The five-state process diagram', svg: stateSvg, caption: 'On a single CPU only ONE process can be Running at any moment; many can be Ready or Waiting.' },
    { t: 'table', title: 'Every transition and its cause', head: ['Transition', 'Caused by'], rows: [
      ['New → Ready', 'The OS admits the process (long-term scheduler)'],
      ['Ready → Running', 'The short-term scheduler selects it and the dispatcher gives it the CPU'],
      ['Running → Ready', 'An interrupt: time quantum expired, or a higher-priority process arrived (pre-emption)'],
      ['Running → Waiting', 'The process asks for I/O or waits for an event (for example reads a file)'],
      ['Waiting → Ready', 'The I/O or event completes'],
      ['Running → Terminated', 'The process finishes (exit) or is killed']] },
    { t: 'callout', kind: 'trap', text: '**There is no Waiting → Running transition.** When I/O finishes, the process goes to **Ready** and must be scheduled again. Also there is no Ready → Waiting: only a running process can ask for I/O.' },
    { t: 'h', text: 'Scheduling queues' },
    { t: 'list', items: ['**Job queue:** all processes in the system.', '**Ready queue:** processes in main memory that are ready and waiting to run (usually a linked list of PCBs).', '**Device (I/O) queues:** processes waiting for a particular I/O device.'] },
    { t: 'h', text: 'The CPU–I/O burst cycle' },
    { t: 'p', text: 'A process alternates between using the CPU (a **CPU burst**) and waiting for I/O (an **I/O burst**): CPU burst → I/O burst → CPU burst → … → final CPU burst. "Burst time" in scheduling questions always means the length of the **next CPU burst**.' },
    { t: 'table', head: ['Type of process', 'Pattern', 'Example'], rows: [
      ['I/O-bound', 'Many short CPU bursts, lots of I/O', 'Text editor, web browser waiting for the network'],
      ['CPU-bound', 'Few, long CPU bursts', 'Video encoding, scientific calculation']] },
    { t: 'callout', kind: 'why', text: 'A good long-term scheduler admits a **mix** of I/O-bound and CPU-bound processes. If all are I/O-bound, the ready queue is almost always empty and the CPU idles; if all are CPU-bound, the I/O devices idle.' },
    { t: 'hinglish', text: 'Ready = sirf CPU ka intezaar. Waiting = kisi event/I/O ka intezaar (CPU free ho tab bhi nahi chal sakta). I/O khatam hone par process seedha Running nahi, Ready mein jaata hai.' },
    { t: 'check', id: 'c2c', q: { type: 'mcq', q: 'A running process’s time quantum expires. It moves to:', options: ['Waiting', 'Ready', 'Terminated', 'New'], answer: 1, explain: 'Time-out is an interrupt: Running → Ready. It still needs the CPU, it just lost its turn.' } }
  ] },
  /* ---------------------------------------------------------------- 3 */
  { id: 'c3', title: '3. Threads and multithreading models', level: 2, blocks: [
    { t: 'p', text: 'A **thread** is the basic unit of CPU use inside a process — a single sequence of execution. A traditional process has one thread. A **multithreaded** process has several threads that run (or appear to run) at the same time and **share the process’s resources**.' },
    { t: 'table', title: 'What threads of one process share and what each keeps', head: ['Shared by all threads', 'Private to each thread'], rows: [
      ['Code (text section)', 'Thread ID'], ['Data section (global variables)', 'Program counter'], ['Heap', 'Register set'], ['Open files, signals', 'Stack']] },
    { t: 'callout', kind: 'analogy', text: 'A process is a kitchen. Threads are several cooks in the same kitchen: they share the fridge, the stove and the recipe book (code, data, files), but each cook has their own hands and their own place in the recipe (registers, program counter) and their own notepad (stack).' },
    { t: 'list', title: 'Benefits of threads', items: ['**Responsiveness:** one thread can keep the user interface alive while another does a slow job.', '**Resource sharing:** threads share memory without special arrangements.', '**Economy:** creating and switching threads is much cheaper than creating and switching processes.', '**Scalability:** threads of one process can run in parallel on several CPU cores.'] },
    { t: 'h', text: 'User-level and kernel-level threads' },
    { t: 'table', head: ['', 'User-level threads', 'Kernel-level threads'], rows: [
      ['Managed by', 'A thread library in user space; the kernel does not know them', 'The operating system kernel'],
      ['Creation and switching', 'Very fast (no system call)', 'Slower (needs the kernel)'],
      ['One thread blocks on a system call', 'The whole process may block', 'Other threads keep running'],
      ['Use of several CPUs', 'Not possible in the many-to-one model', 'Possible: threads can run in parallel']] },
    { t: 'h', text: 'Multithreading models (mapping user threads to kernel threads)' },
    { t: 'table', head: ['Model', 'Mapping', 'Effect'], rows: [
      ['Many-to-one', 'Many user threads → one kernel thread', 'Efficient, but one blocking call blocks all; no true parallelism on multicore'],
      ['One-to-one', 'Each user thread → its own kernel thread', 'True parallelism and no blocking problem; creating many threads costs more. Used by Linux and Windows'],
      ['Many-to-many', 'Many user threads → a smaller or equal number of kernel threads', 'Flexible: as many user threads as needed, still parallel'],
      ['Two-level', 'Many-to-many, plus some user threads bound one-to-one', 'A variation of many-to-many']] },
    { t: 'callout', kind: 'exam', text: 'Frequent one-liners: *the thread is the unit of CPU scheduling in modern OSes*; *threads share code, data and files but not stack and registers*; *many-to-one: one blocking call blocks the whole process*; *Linux and Windows use one-to-one*.' },
    { t: 'hinglish', text: 'Thread = process ke andar ek chhota execution path. Code, data, heap, files share karte hain; stack, registers, program counter alag. Many-to-one mein ek thread block hua to poora process block.' },
    { t: 'check', id: 'c3c', q: { type: 'mcq', q: 'Which is private to each thread of a process?', options: ['Global variables', 'Open files', 'Stack', 'Code section'], answer: 2, explain: 'Each thread has its own stack (and registers and program counter); the others are shared.' } }
  ] },
  /* ---------------------------------------------------------------- 4 */
  { id: 'c4', title: '4. Schedulers, the dispatcher, context switches and pre-emption', level: 2, blocks: [
    { t: 'table', title: 'The three schedulers', head: ['Scheduler', 'Also called', 'Decides', 'Runs'], rows: [
      ['Long-term', 'Job scheduler', 'Which new jobs are admitted into memory (the ready queue); controls the **degree of multiprogramming** (number of processes in memory)', 'Rarely (seconds or minutes)'],
      ['Short-term', 'CPU scheduler', 'Which ready process gets the CPU next', 'Very often (every few milliseconds), so it must be fast'],
      ['Medium-term', 'Swapper', 'Which processes to **swap out** of memory temporarily (and swap back in later) to reduce load', 'In between; common in time-sharing systems']] },
    { t: 'h', text: 'Context switch' },
    { t: 'p', text: 'Switching the CPU from one process to another is a **context switch**. The OS saves the state (context) of the old process in its PCB and loads the saved state of the new process from its PCB. During a context switch the CPU does **no useful work** — it is pure overhead — so its time is counted as lost.' },
    { t: 'steps', title: 'What happens in a context switch from P1 to P2', items: ['An interrupt or system call stops P1 and enters the kernel.', 'Save P1’s program counter, registers and state into PCB1.', 'Put P1 in the right queue (ready or waiting).', 'The scheduler picks P2; load P2’s registers and program counter from PCB2.', 'Switch to user mode and jump to P2’s saved program counter.'] },
    { t: 'h', text: 'The dispatcher' },
    { t: 'p', text: 'The **dispatcher** is the module that actually gives the CPU to the process chosen by the short-term scheduler. Its jobs are: switching context, switching to user mode, and jumping to the right place in the program to restart it. The time it takes to stop one process and start another is the **dispatch latency**.' },
    { t: 'h', text: 'When must a scheduling decision be made?' },
    { t: 'list', ordered: true, items: ['A process switches from running to waiting (I/O request).', 'A process switches from running to ready (interrupt, time-out).', 'A process switches from waiting to ready (I/O completion).', 'A process terminates.'] },
    { t: 'p', text: 'If scheduling happens **only in cases 1 and 4** (the running process leaves the CPU voluntarily), the scheduling is **non-pre-emptive** (cooperative): once a process has the CPU it keeps it until it finishes or blocks. If the OS may also take the CPU away in cases 2 and 3, the scheduling is **pre-emptive**.' },
    { t: 'table', head: ['', 'Non-pre-emptive', 'Pre-emptive'], rows: [
      ['CPU taken away from a running process?', 'Never', 'Yes, on time-out or when a more deserving process arrives'],
      ['Examples', 'FCFS, SJF, non-pre-emptive priority, HRRN, LJF', 'SRTF, pre-emptive priority, Round Robin, LRTF, MLFQ'],
      ['Overhead', 'Low (few context switches)', 'Higher (more context switches)'],
      ['Response for interactive users', 'Poor', 'Good'],
      ['Risk', 'A long process can hold the CPU', 'Shared data can be caught half-updated (needs synchronisation)']] },
    { t: 'example', n: '4.1', level: 2, title: 'Cost of context switches', problem: 'Three processes with CPU bursts 4, 3 and 2 ms arrive together and run FCFS in that order. Each context switch between two processes takes 1 ms (no switch is needed before the first process). Find the time when the last process finishes, the CPU utilisation (useful work ÷ total time) and the average waiting time.',
      recognise: 'A scheduling question that gives a "context switch time" or "overhead": the switch time sits on the timeline between processes.',
      method: 'Draw the timeline with a block of switch time between consecutive processes, then use the usual formulas. Utilisation = time spent on bursts ÷ total time.',
      steps: ['P1 runs 0–4.', 'Switch 4–5, then P2 runs 5–8.', 'Switch 8–9, then P3 runs 9–11.', 'Useful work = 4 + 3 + 2 = 9 ms; total time = 11 ms; utilisation = 9/11 = 0.818 → 81.8%.', 'Waiting times (all arrived at 0, so WT = start time): P1 0, P2 5, P3 9 → average = 14/3 = 4.67 ms.'],
      answer: 'Last finish at 11 ms, CPU utilisation ≈ 81.8%, average WT ≈ 4.67 ms (without switch costs it would be 2.33 ms).',
      verify: 'Two switches × 1 ms = 2 ms of overhead = 11 − 9 ✓.',
      shortcut: 'With n processes run one after another, FCFS needs (n − 1) switches. Total time = Σ bursts + (n − 1) × s.' },
    { t: 'hinglish', text: 'Long-term = kitne process memory mein aayenge (degree of multiprogramming). Short-term = ab CPU kisko mile. Medium-term = swap out/in. Context switch = PCB mein save, doosre ka PCB load — is time mein CPU koi useful kaam nahi karta.' },
    { t: 'check', id: 'c4c', q: { type: 'mcq', q: 'The degree of multiprogramming is controlled by the:', options: ['Short-term scheduler', 'Long-term scheduler', 'Dispatcher', 'Medium-term scheduler only'], answer: 1, explain: 'The long-term (job) scheduler decides how many processes are admitted into memory.' } }
  ] },
  /* ---------------------------------------------------------------- 5 */
  { id: 'c5', title: '5. Measuring a schedule: the formulas and the solving method', level: 1, blocks: [
    { t: 'p', text: 'Every scheduling numerical uses the same vocabulary. Learn these definitions exactly.' },
    { t: 'table', head: ['Symbol', 'Name', 'Meaning'], rows: [
      ['AT', 'Arrival time', 'When the process enters the ready queue'], ['BT', 'Burst time', 'CPU time it needs (its next CPU burst)'],
      ['CT', 'Completion time', 'When it finishes'], ['TAT', 'Turnaround time', 'Total time from arrival to completion'],
      ['WT', 'Waiting time', 'Total time spent in the READY queue (not running)'], ['RT', 'Response time', 'Time from arrival until it FIRST gets the CPU']] },
    { t: 'formula', html: 'TAT = CT − AT', name: 'Turnaround time', vars: [['CT', 'completion time'], ['AT', 'arrival time']] },
    { t: 'formula', html: 'WT = TAT − BT = CT − AT − BT', name: 'Waiting time (when there is no I/O inside the burst)', vars: [['BT', 'burst time (CPU time needed)']] },
    { t: 'formula', html: 'RT = (time of first run) − AT', name: 'Response time' },
    { t: 'formula', html: 'CPU utilisation = (total busy time ÷ total time) × 100%', name: 'Utilisation — idle gaps and context switches reduce it' },
    { t: 'formula', html: 'Throughput = number of processes completed ÷ total time', name: 'Throughput (processes per unit time)' },
    { t: 'callout', kind: 'why', text: 'Why WT = TAT − BT: from arrival to completion the process is either running (BT units in total) or waiting in the ready queue. So the time not spent running is exactly the waiting time. For non-pre-emptive algorithms a process runs once without breaks, so **RT = WT**; for pre-emptive algorithms RT ≤ WT.' },
    { t: 'table', title: 'What a good algorithm tries to do', head: ['Criterion', 'Goal'], rows: [['CPU utilisation', 'Maximise'], ['Throughput', 'Maximise'], ['Turnaround time', 'Minimise'], ['Waiting time', 'Minimise'], ['Response time', 'Minimise (most important for interactive systems)']] },
    { t: 'steps', title: 'The method for EVERY scheduling numerical', items: [
      '**Write the process table** with AT, BT (and priority if given). Note the rule: lower number = higher priority unless the question says otherwise.',
      '**Start the clock** at the earliest arrival time. If no process is ready, the CPU is **idle** until the next arrival — draw the idle block.',
      '**At every decision point** (a process finishes, and — for pre-emptive algorithms — a process arrives or a quantum ends) list the ready processes and apply the algorithm’s rule.',
      '**Break ties** by earlier arrival time, then by lower process number (the usual convention; follow the question if it says otherwise).',
      '**Draw the Gantt chart** with the time written at every boundary.',
      '**Fill CT** from the chart, then TAT = CT − AT, WT = TAT − BT, RT = first start − AT.',
      '**Average** over ALL processes, and check: Σ BT + idle time + switch time = last CT − first AT.'] },
    { t: 'example', n: '5.1', level: 1, title: 'Reading a Gantt chart that has idle time', problem: 'Processes (AT, BT): P1 (3, 4), P2 (5, 3), P3 (0, 2), P4 (5, 1), scheduled FCFS. Draw the Gantt chart and find average TAT, average WT, CPU utilisation and throughput.',
      recognise: 'FCFS with a gap between arrivals: after P3 finishes at 2, nothing is ready until P1 arrives at 3.',
      method: 'Order by arrival (P3, P1, then P2 and P4 both at 5 — tie broken by process number: P2 before P4).',
      steps: ['P3 arrives at 0, runs 0–2.', 'Nothing is ready at 2 (P1 comes at 3): CPU idle 2–3.', 'P1 runs 3–7. P2 and P4 arrive at 5 while P1 runs.', 'Tie at AT 5: P2 first (lower number), runs 7–10; then P4 runs 10–11.', 'TAT: P1 7−3 = 4, P2 10−5 = 5, P3 2−0 = 2, P4 11−5 = 6 → average 17/4 = 4.25.', 'WT = TAT − BT: P1 0, P2 2, P3 0, P4 5 → average 7/4 = 1.75.', 'Busy time = 2 + 4 + 3 + 1 = 10 out of 11 → utilisation = 10/11 ≈ 90.9%. Throughput = 4 processes / 11 units ≈ 0.364 per unit.'],
      answer: 'Average TAT = 4.25, average WT = 1.75, utilisation ≈ 90.9%, throughput ≈ 0.36 processes per unit time.',
      verify: 'Σ BT (10) + idle (1) = 11 = last CT − first AT ✓.' },
    { t: 'gantt', title: 'Gantt chart for Example 5.1 (FCFS)', procs: [['P1', 3, 4], ['P2', 5, 3], ['P3', 0, 2], ['P4', 5, 1]], algo: 'FCFS', expect: { avgTAT: 4.25, avgWT: 1.75, ct: [7, 10, 2, 11] } },
    { t: 'callout', kind: 'mistake', text: 'Students often forget the idle block and start P1 at 2. A process can never start before its arrival time.' },
    { t: 'hinglish', text: 'Yaad rakho: TAT = CT − AT, WT = TAT − BT, RT = pehli baar CPU mila − AT. Non-pre-emptive mein RT aur WT barabar hote hain. CPU khaali ho to idle block banao.' }
  ] },
  /* ---------------------------------------------------------------- 6 */
  { id: 'c6', title: '6. First-Come, First-Served (FCFS)', level: 1, blocks: [
    { t: 'p', text: '**Rule:** the process that arrived first gets the CPU first and keeps it until its burst is over. It is **non-pre-emptive** and is implemented with a simple FIFO queue.' },
    { t: 'list', items: ['**Advantages:** simplest to understand and implement; fair in the sense of "first come"; no starvation (every process eventually runs).', '**Disadvantages:** average waiting time is often long and depends heavily on the order of arrival; bad for interactive (time-sharing) systems; suffers from the **convoy effect**.'] },
    { t: 'callout', kind: 'analogy', title: 'Convoy effect', text: 'On a single-lane road, one slow truck in front makes a long line of fast cars crawl behind it. In FCFS, one long CPU-bound process in front makes many short processes wait, so average waiting time rises and I/O devices sit idle.' },
    { t: 'example', n: '6.1', level: 1, title: 'Same jobs, different order (the convoy effect)', problem: 'P1, P2, P3 all arrive at time 0 with bursts 24, 3, 3. Find the average waiting time under FCFS (a) in the order P1, P2, P3 and (b) in the order P2, P3, P1.',
      recognise: 'All arrive at 0 → WT of each process = the time it starts.',
      steps: ['(a) Gantt: P1 0–24, P2 24–27, P3 27–30. WT: 0, 24, 27 → average 51/3 = **17**.', '(b) Gantt: P2 0–3, P3 3–6, P1 6–30. WT: P2 0, P3 3, P1 6 → average 9/3 = **3**.'],
      answer: 'Average WT = 17 in order (a) and 3 in order (b).',
      verify: 'Total work is 30 in both cases; only the order changed. Putting the long job first made two short jobs wait 24+ units — that is the convoy effect.',
      shortcut: 'All at time 0, non-pre-emptive: WT of the k-th process = sum of bursts before it.' },
    { t: 'gantt', title: 'Example 6.1 (a): long job first', procs: [['P1', 0, 24], ['P2', 0, 3], ['P3', 0, 3]], algo: 'FCFS', expect: { avgWT: 17, avgTAT: 27 } },
    { t: 'gantt', title: 'Example 6.1 (b): short jobs first', procs: [['P2', 0, 3], ['P3', 0, 3], ['P1', 0, 24]], algo: 'FCFS', expect: { avgWT: 3, avgTAT: 13 } },
    { t: 'example', n: '6.2', level: 1, title: 'FCFS with arrival times', problem: 'Processes (AT, BT): P1 (0, 5), P2 (1, 3), P3 (2, 8), P4 (3, 6). Find CT, TAT, WT of each process and the averages under FCFS.',
      steps: ['Order of arrival: P1, P2, P3, P4. No gaps, because each arrives before the previous one finishes.', 'Gantt: P1 0–5, P2 5–8, P3 8–16, P4 16–22.', 'TAT = CT − AT: 5, 7, 14, 19 → average 45/4 = 11.25.', 'WT = TAT − BT: 0, 4, 6, 13 → average 23/4 = 5.75.'],
      answer: 'CT = 5, 8, 16, 22; average TAT = 11.25; average WT = 5.75.',
      verify: 'Σ BT = 22 = last CT − first AT (no idle) ✓. RT = WT for every process because FCFS is non-pre-emptive.' },
    { t: 'gantt', title: 'Example 6.2', procs: [['P1', 0, 5], ['P2', 1, 3], ['P3', 2, 8], ['P4', 3, 6]], algo: 'FCFS', expect: { avgWT: 5.75, avgTAT: 11.25, ct: [5, 8, 16, 22] } },
    { t: 'lab', lab: 'cpu', preset: 'FCFS classic (convoy)', name: 'CPU scheduling lab', text: 'Load the convoy example, then change the order of the lines and watch the average waiting time change.' },
    { t: 'hinglish', text: 'FCFS = jo pehle aaya, woh pehle. Simple hai, starvation nahi, par ek lamba process aage ho to sab chhote process uske peeche ruk jaate hain — isi ko convoy effect kehte hain.' }
  ] },
  /* ---------------------------------------------------------------- 7 */
  { id: 'c7', title: '7. Shortest Job First (SJF) and Shortest Remaining Time First (SRTF)', level: 2, blocks: [
    { t: 'p', text: '**SJF rule (non-pre-emptive):** whenever the CPU becomes free, give it to the ready process with the **smallest burst time**. Once started, a process runs to completion.' },
    { t: 'p', text: '**SRTF rule (pre-emptive SJF):** whenever a new process arrives, compare its burst with the **remaining** time of the running process. If the newcomer needs less, pre-empt the running process. At every moment, the process with the shortest remaining time runs.' },
    { t: 'callout', kind: 'why', title: 'Why SJF is optimal', text: 'Swap argument: suppose a longer job L runs just before a shorter job S. Exchanging them reduces S’s waiting by L’s burst and increases L’s waiting by S’s burst — a net saving of (L − S) > 0. Repeating such swaps until jobs are in increasing order of burst can only lower the total waiting time. So **SJF gives the minimum average waiting time** for a set of processes that are all available together, and SRTF (its pre-emptive form) minimises average waiting and turnaround time when processes arrive at different times — assuming bursts are known and context switches cost nothing.' },
    { t: 'list', items: ['**Advantages:** minimum average waiting time; good throughput for short jobs.', '**Disadvantages:** the length of the next CPU burst is **not known in advance** (it can only be predicted); long processes may **starve** if short ones keep arriving; SRTF adds context switches.'] },
    { t: 'example', n: '7.1', level: 1, title: 'SJF, everyone at time 0', problem: 'P1, P2, P3, P4 arrive at 0 with bursts 6, 8, 7, 3. Find the average waiting time under SJF.',
      steps: ['Sort by burst: P4 (3), P1 (6), P3 (7), P2 (8).', 'Gantt: P4 0–3, P1 3–9, P3 9–16, P2 16–24.', 'WT = start time: P1 3, P2 16, P3 9, P4 0 → total 28 → average 7.'],
      answer: 'Average WT = 7 (FCFS in the given order would give (0 + 6 + 14 + 21)/4 = 10.25).',
      verify: 'Average TAT = average WT + average BT = 7 + 24/4 = 13 ✓.' },
    { t: 'gantt', title: 'Example 7.1 (SJF)', procs: [['P1', 0, 6], ['P2', 0, 8], ['P3', 0, 7], ['P4', 0, 3]], algo: 'SJF', expect: { avgWT: 7, avgTAT: 13 } },
    { t: 'example', n: '7.2', level: 2, title: 'SJF versus SRTF with arrivals', problem: 'Processes (AT, BT): P1 (0, 7), P2 (2, 4), P3 (4, 1), P4 (5, 4). Find the average waiting time under (a) SJF and (b) SRTF.',
      recognise: 'Arrival times differ and the question names both forms — solve twice, decision points differ.',
      steps: ['**(a) SJF.** At 0 only P1 → P1 runs 0–7 (no pre-emption).', 'At 7 ready: P2 (4), P3 (1), P4 (4) → P3 runs 7–8.', 'At 8: P2 and P4 both 4 → tie broken by arrival: P2 8–12, then P4 12–16.', 'WT: P1 0, P2 12−2−4 = 6, P3 8−4−1 = 3, P4 16−5−4 = 7 → average 16/4 = **4**.',
        '**(b) SRTF.** 0–2: P1 runs (remaining 7 → 5).', 'At 2 P2 arrives with 4 < 5 → pre-empt; P2 runs 2–4 (remaining 4 → 2).', 'At 4 P3 arrives with 1 < 2 → pre-empt; P3 runs 4–5 and finishes.', 'At 5: P2 has 2, P4 has 4, P1 has 5 → P2 runs 5–7 and finishes.', 'At 7: P4 (4) < P1 (5) → P4 runs 7–11; then P1 runs 11–16.',
        'WT: P1 16−0−7 = 9, P2 7−2−4 = 1, P3 0, P4 11−5−4 = 2 → average 12/4 = **3**.'],
      answer: 'SJF average WT = 4; SRTF average WT = 3.',
      verify: 'Both schedules end at 16 = Σ BT ✓. SRTF’s average response time is only 0.5 (P1 0, P2 0, P3 0, P4 2) — pre-emption helps short jobs start quickly.',
      shortcut: 'In SRTF you only need to decide at ARRIVALS and COMPLETIONS — between them nothing changes.' },
    { t: 'gantt', title: 'Example 7.2 (a) SJF', procs: [['P1', 0, 7], ['P2', 2, 4], ['P3', 4, 1], ['P4', 5, 4]], algo: 'SJF', expect: { avgWT: 4, avgTAT: 8 } },
    { t: 'gantt', title: 'Example 7.2 (b) SRTF', procs: [['P1', 0, 7], ['P2', 2, 4], ['P3', 4, 1], ['P4', 5, 4]], algo: 'SRTF', expect: { avgWT: 3, avgTAT: 7, avgRT: 0.5 } },
    { t: 'example', n: '7.3', level: 2, title: 'The textbook SRTF example', problem: 'Processes (AT, BT): P1 (0, 8), P2 (1, 4), P3 (2, 9), P4 (3, 5). Find the average waiting time under SRTF and compare with non-pre-emptive SJF.',
      steps: ['0–1: P1 runs (remaining 7).', 'At 1: P2 (4) < P1 (7) → P2 runs 1–5 (P3 at 2 with 9 and P4 at 3 with 5 do not beat P2’s remaining time).', 'At 5: P4 (5) < P1 (7) < P3 (9) → P4 runs 5–10.', 'At 10: P1 runs 10–17, then P3 17–26.', 'WT: P1 17−0−8 = 9, P2 0, P3 26−2−9 = 15, P4 10−3−5 = 2 → total 26 → average **6.5**.', 'Non-pre-emptive SJF: P1 0–8, P2 8–12, P4 12–17, P3 17–26 → WT 0, 7, 15, 9 → average **7.75**.'],
      answer: 'SRTF average WT = 6.5; SJF average WT = 7.75.',
      verify: 'This is Galvin’s published example (answer 6.5 ms) ✓.' },
    { t: 'gantt', title: 'Example 7.3 SRTF', procs: [['P1', 0, 8], ['P2', 1, 4], ['P3', 2, 9], ['P4', 3, 5]], algo: 'SRTF', expect: { avgWT: 6.5, avgTAT: 13 } },
    { t: 'gantt', title: 'Example 7.3 non-pre-emptive SJF for comparison', procs: [['P1', 0, 8], ['P2', 1, 4], ['P3', 2, 9], ['P4', 3, 5]], algo: 'SJF', table: false, expect: { avgWT: 7.75 } },
    { t: 'lab', lab: 'cpu', preset: 'SRTF with arrivals', name: 'CPU scheduling lab', text: 'Example 7.3 is loaded. Switch the algorithm between SRTF and SJF and compare.' },
    { t: 'h', text: 'Predicting the next CPU burst: exponential averaging' },
    { t: 'p', text: 'A real OS cannot know the next burst, so it **predicts** it from the history of the process’s earlier bursts:' },
    { t: 'formula', html: 'τ<sub>n+1</sub> = α · t<sub>n</sub> + (1 − α) · τ<sub>n</sub>', name: 'Exponential average', vars: [['τ<sub>n+1</sub>', 'predicted length of the next burst'], ['t<sub>n</sub>', 'actual length of the most recent burst'], ['τ<sub>n</sub>', 'the previous prediction'], ['α', 'weight, 0 ≤ α ≤ 1 (often 1/2)']] },
    { t: 'callout', kind: 'fact', text: 'α = 0 → the prediction never changes (recent history ignored). α = 1 → the prediction equals the last actual burst (older history ignored). α = 1/2 → recent and past history weigh equally.' },
    { t: 'example', n: '7.4', level: 2, title: 'Exponential averaging', problem: 'τ₀ = 10, α = 0.5. The actual bursts are 6, 4, 6, 4, 13, 13, 13. Find the predictions τ₁ to τ₇.',
      steps: ['τ₁ = 0.5×6 + 0.5×10 = 8', 'τ₂ = 0.5×4 + 0.5×8 = 6', 'τ₃ = 0.5×6 + 0.5×6 = 6', 'τ₄ = 0.5×4 + 0.5×6 = 5', 'τ₅ = 0.5×13 + 0.5×5 = 9', 'τ₆ = 0.5×13 + 0.5×9 = 11', 'τ₇ = 0.5×13 + 0.5×11 = 12'],
      answer: 'Predictions: 10, 8, 6, 6, 5, 9, 11, 12.',
      verify: 'This matches the standard textbook table (Galvin). The prediction follows the actual bursts with a lag: after three bursts of 13 it has reached 12.' },
    { t: 'hinglish', text: 'SJF = sabse chhota burst pehle (non-pre-emptive). SRTF = naya process aaye to remaining time compare karo, chhota ho to pre-empt. Average WT sabse kam, par lambe process starve ho sakte hain aur burst pehle se pata nahi hota — isliye exponential averaging se predict karte hain.' },
    { t: 'check', id: 'c7c', q: { type: 'mcq', q: 'Which algorithm gives the minimum average waiting time when all processes arrive together and pre-emption is not allowed?', options: ['FCFS', 'Round Robin', 'SJF', 'Priority'], answer: 2, explain: 'SJF is provably optimal for average waiting time in that case.' } }
  ] },
  /* ---------------------------------------------------------------- 8 */
  { id: 'c8', title: '8. Priority scheduling, starvation and aging', level: 2, blocks: [
    { t: 'p', text: '**Rule:** each process has a priority number; the CPU goes to the ready process with the **highest priority**. Priority can be **non-pre-emptive** (a newly arrived higher-priority process waits until the running one finishes) or **pre-emptive** (it takes the CPU at once). Equal priorities are broken by FCFS.' },
    { t: 'callout', kind: 'trap', title: 'Which number is "high"?', text: 'There is no universal rule. Galvin and most Indian exam questions treat a **smaller number as higher priority** (priority 1 runs before priority 5). Some questions say "higher number = higher priority". **Read the question’s line on this before you start** — it reverses the whole Gantt chart.' },
    { t: 'p', text: 'SJF is a special case of priority scheduling in which the priority is the (predicted) burst length: the shorter the burst, the higher the priority.' },
    { t: 'h', text: 'Starvation and aging' },
    { t: 'p', text: '**Starvation** (indefinite blocking): a low-priority process may wait forever if higher-priority processes keep arriving. **Aging** is the solution: gradually **raise the priority** of a process the longer it waits, so eventually it becomes the highest and runs.' },
    { t: 'example', n: '8.1', level: 1, title: 'How long does aging take?', problem: 'Priorities range from 127 (lowest) to 0 (highest). Aging raises a waiting process’s priority by 1 every 15 minutes. What is the longest a process can wait before it reaches priority 0?',
      steps: ['From 127 to 0 is 127 steps.', 'Time = 127 × 15 min = 1905 min.', '1905 ÷ 60 = 31.75 hours.'],
      answer: 'At most 31.75 hours (under 32 hours).', verify: '32 h × 4 steps per hour = 128 steps ≥ 127 ✓.' },
    { t: 'example', n: '8.2', level: 1, title: 'Non-pre-emptive priority, all at time 0', problem: 'All arrive at 0. (BT, priority): P1 (10, 3), P2 (1, 1), P3 (2, 4), P4 (1, 5), P5 (5, 2). Smaller number = higher priority. Find the average waiting time.',
      steps: ['Order by priority: P2 (1), P5 (2), P1 (3), P3 (4), P4 (5).', 'Gantt: P2 0–1, P5 1–6, P1 6–16, P3 16–18, P4 18–19.', 'WT = start: P1 6, P2 0, P3 16, P4 18, P5 1 → 41 → average 8.2.'],
      answer: 'Average WT = 8.2.', verify: 'Galvin’s published answer is 8.2 ms ✓.' },
    { t: 'gantt', title: 'Example 8.2 (non-pre-emptive priority)', procs: [['P1', 0, 10, 3], ['P2', 0, 1, 1], ['P3', 0, 2, 4], ['P4', 0, 1, 5], ['P5', 0, 5, 2]], algo: 'PRI', expect: { avgWT: 8.2, avgTAT: 12 } },
    { t: 'example', n: '8.3', level: 2, title: 'Pre-emptive versus non-pre-emptive priority', problem: '(AT, BT, priority), smaller = higher: P1 (0, 5, 3), P2 (1, 3, 1), P3 (2, 2, 4), P4 (3, 4, 2). Find the average waiting time for (a) pre-emptive and (b) non-pre-emptive priority.',
      steps: ['**(a) Pre-emptive.** 0–1 P1 (remaining 4).', 'At 1 P2 (priority 1) beats P1 (3) → P2 runs 1–4 and finishes (P3 at 2 and P4 at 3 have lower priority than P2).', 'At 4 ready: P1 (3), P3 (4), P4 (2) → P4 runs 4–8.', 'Then P1 8–12, then P3 12–14.', 'WT: P1 12−0−5 = 7, P2 0, P3 14−2−2 = 10, P4 8−3−4 = 1 → average 18/4 = **4.5**.',
        '**(b) Non-pre-emptive.** P1 runs 0–5 (cannot be interrupted).', 'At 5 ready: P2 (1), P3 (4), P4 (2) → P2 5–8, P4 8–12, P3 12–14.', 'WT: P1 0, P2 5−1 = 4, P3 10, P4 8−3 = 5 → average 19/4 = **4.75**.'],
      answer: 'Pre-emptive 4.5, non-pre-emptive 4.75.',
      verify: 'Both end at 14 = Σ BT ✓. In (a) the highest-priority job P2 waits 0; in (b) it waits 4 behind a lower-priority job — that is exactly what pre-emption fixes.' },
    { t: 'gantt', title: 'Example 8.3 (a) pre-emptive priority', procs: [['P1', 0, 5, 3], ['P2', 1, 3, 1], ['P3', 2, 2, 4], ['P4', 3, 4, 2]], algo: 'PPRI', expect: { avgWT: 4.5, avgTAT: 8 } },
    { t: 'gantt', title: 'Example 8.3 (b) non-pre-emptive priority', procs: [['P1', 0, 5, 3], ['P2', 1, 3, 1], ['P3', 2, 2, 4], ['P4', 3, 4, 2]], algo: 'PRI', expect: { avgWT: 4.75, avgTAT: 8.25 } },
    { t: 'lab', lab: 'cpu', preset: 'Priority (non-pre-emptive)', name: 'CPU scheduling lab', text: 'Example 8.2 is loaded. Change the algorithm to "Priority (pre-emptive)" and add arrival times to see pre-emption.' },
    { t: 'hinglish', text: 'Priority scheduling mein sabse pehle question padho — chhota number high priority hai ya bada. Kam priority wala process hamesha wait kar sakta hai (starvation); aging se uski priority dheere-dheere badhate hain.' },
    { t: 'check', id: 'c8c', q: { type: 'mcq', q: 'Aging is a technique used to prevent:', options: ['Deadlock', 'Starvation', 'Thrashing', 'Belady’s anomaly'], answer: 1, explain: 'Aging raises the priority of long-waiting processes so they cannot starve.' } }
  ] },
  /* ---------------------------------------------------------------- 9 */
  { id: 'c9', title: '9. Round Robin (RR) and the time quantum', level: 2, blocks: [
    { t: 'p', text: '**Rule:** the ready queue is a circular FIFO queue. Each process gets the CPU for at most one **time quantum** (time slice) q. If it finishes within q, it leaves; otherwise it is pre-empted and put at the **tail** of the ready queue. Round Robin is designed for **time-sharing** systems and is always pre-emptive.' },
    { t: 'callout', kind: 'exam', title: 'The queue convention (decides many answers)', text: 'If a new process arrives at the same moment as the running process is pre-empted, which goes first in the queue? This chapter, Galvin-style solutions and the lab use: **the newly arrived process joins the queue BEFORE the pre-empted process.** A few books do the opposite. If an exam’s options only match the other convention, use that one — and write down the queue after every slice so you cannot lose track.' },
    { t: 'list', items: ['**Advantages:** fair — every process gets a turn; good response time; no starvation.', '**Disadvantages:** average waiting time is often long; performance depends heavily on q; many context switches if q is small.'] },
    { t: 'example', n: '9.1', level: 1, title: 'Round Robin, all at time 0', problem: 'P1, P2, P3 arrive at 0 with bursts 24, 3, 3. Time quantum q = 4. Find the average waiting time.',
      steps: ['Queue [P1, P2, P3]. P1 runs 0–4 (20 left) → queue [P2, P3, P1].', 'P2 runs 4–7 and finishes (3 < 4). Queue [P3, P1].', 'P3 runs 7–10 and finishes. Queue [P1].', 'P1 runs alone in slices of 4 from 10 to 30.', 'WT = CT − AT − BT: P1 30−24 = 6, P2 7−3 = 4, P3 10−3 = 7 → 17/3 = **5.67**.'],
      answer: 'Average WT = 5.67 (FCFS gave 17 on the same jobs).', verify: 'Galvin’s published answer: 17/3 ≈ 5.66 ms ✓.' },
    { t: 'gantt', title: 'Example 9.1 (RR, q = 4)', procs: [['P1', 0, 24], ['P2', 0, 3], ['P3', 0, 3]], algo: 'RR', q: 4, expect: { avgWT: 5.67, avgTAT: 15.67 } },
    { t: 'example', n: '9.2', level: 3, title: 'Round Robin with arrivals — keep a queue diary', problem: 'Processes (AT, BT): P1 (0, 5), P2 (1, 3), P3 (2, 1), P4 (3, 2), P5 (4, 3). q = 2. Find CT, TAT, WT and the averages.',
      recognise: 'RR with different arrival times: the hard part is the order of the ready queue.',
      method: 'After every slice: (1) add everyone who arrived during or at the end of the slice, in arrival order; (2) then add the pre-empted process at the tail. Write the queue down each time.',
      steps: ['t = 0–2: P1 runs (5 → 3). Arrived: P2 (1), P3 (2). Queue: [P2, P3, P1].', 't = 2–4: P2 runs (3 → 1). Arrived: P4 (3), P5 (4). Queue: [P3, P1, P4, P5, P2].', 't = 4–5: P3 runs 1 unit and finishes (CT 5). Queue: [P1, P4, P5, P2].', 't = 5–7: P1 runs (3 → 1). Queue: [P4, P5, P2, P1].', 't = 7–9: P4 runs 2 and finishes (CT 9). Queue: [P5, P2, P1].', 't = 9–11: P5 runs (3 → 1). Queue: [P2, P1, P5].', 't = 11–12: P2 finishes (CT 12). t = 12–13: P1 finishes (CT 13). t = 13–14: P5 finishes (CT 14).',
        'TAT: P1 13, P2 11, P3 3, P4 6, P5 10 → average 43/5 = **8.6**.', 'WT = TAT − BT: 8, 8, 2, 4, 7 → average 29/5 = **5.8**.'],
      answer: 'CT = 13, 12, 5, 9, 14; average TAT = 8.6; average WT = 5.8.',
      verify: 'Last CT 14 = Σ BT (5+3+1+2+3) ✓. Response times: P1 0, P2 1, P3 2, P4 4, P5 5 → average 2.4.' },
    { t: 'gantt', title: 'Example 9.2 (RR, q = 2)', procs: [['P1', 0, 5], ['P2', 1, 3], ['P3', 2, 1], ['P4', 3, 2], ['P5', 4, 3]], algo: 'RR', q: 2, expect: { avgWT: 5.8, avgTAT: 8.6, avgRT: 2.4, ct: [13, 12, 5, 9, 14] } },
    { t: 'h', text: 'Choosing the time quantum' },
    { t: 'table', title: 'Effect of q on the jobs of Example 9.1 (bursts 24, 3, 3)', head: ['q', 'Average WT', 'Switches between different processes'], rows: [['1', '5.67', '9'], ['2', '6.33', '6'], ['4', '5.67', '3'], ['6', '7', '3'], ['24 or more', '17 (same as FCFS)', '2']], caption: 'Computed by the scheduling engine. Average waiting time does NOT simply fall as q falls, but the number of context switches rises sharply.' },
    { t: 'list', items: ['**q very large** (larger than every burst) → RR behaves exactly like **FCFS**.', '**q very small** → nearly every unit of time causes a context switch; the overhead eats the CPU ("processor sharing" in theory).', 'Rule of thumb from Galvin: choose q so that about **80% of CPU bursts are shorter than q**. Typical real quanta are 10 to 100 milliseconds, much larger than a context switch.'] },
    { t: 'formula', html: 'Efficiency = q ÷ (q + s)', name: 'Fraction of CPU time doing useful work when every process uses its full quantum', vars: [['q', 'time quantum'], ['s', 'context-switch time']] },
    { t: 'formula', html: 'Maximum wait for the next turn = (n − 1) × q', name: 'With n processes in the ready queue (ignoring switch time)' },
    { t: 'example', n: '9.3', level: 2, title: 'Quantum and overhead', problem: 'A system uses RR with q = 4 ms and a context switch costs 1 ms. (a) What fraction of CPU time does useful work when all processes are CPU-bound? (b) With 5 processes in the ready queue, what is the longest a process waits for its next turn (ignore switches)?',
      steps: ['(a) Each cycle = 4 ms work + 1 ms switch → efficiency = 4/5 = 80%.', '(b) The other 4 processes each run one quantum: 4 × 4 = 16 ms.'],
      answer: '(a) 80% (20% is overhead). (b) 16 ms.', verify: 'If q were 1 ms, efficiency would fall to 1/2 = 50%: smaller quanta waste more time.' },
    { t: 'lab', lab: 'cpu', preset: 'RR q=2', name: 'CPU scheduling lab', text: 'Example 9.2 is loaded. Try q = 1, 3 and 5 and see the waiting time and the number of slices change.' },
    { t: 'hinglish', text: 'Round Robin = har process ko q time milega, khatam nahi hua to queue ke peeche. Naya aane wala process pre-empt hue process se pehle queue mein jaata hai (is chapter ka convention). q bahut bada = FCFS; bahut chhota = context switch ka overhead.' },
    { t: 'check', id: 'c9c', q: { type: 'mcq', q: 'If the time quantum of Round Robin is larger than the longest burst, RR becomes:', options: ['SJF', 'FCFS', 'Priority', 'SRTF'], answer: 1, explain: 'Every process finishes in its first slice in arrival order — that is FCFS.' } }
  ] },
  /* ---------------------------------------------------------------- 10 */
  { id: 'c10', title: '10. HRRN, LJF and LRTF', level: 3, blocks: [
    { t: 'h', text: 'Highest Response Ratio Next (HRRN)' },
    { t: 'p', text: 'HRRN is a **non-pre-emptive** algorithm that fixes SJF’s starvation. When the CPU becomes free, compute for each ready process its **response ratio** and run the one with the largest ratio.' },
    { t: 'formula', html: 'Response ratio = (W + S) ÷ S', name: 'HRRN', vars: [['W', 'time spent waiting so far'], ['S', 'expected service (burst) time']] },
    { t: 'callout', kind: 'why', text: 'The ratio starts at 1 for every process (W = 0). Short jobs have small S, so their ratio rises fast — HRRN favours short jobs like SJF. But a long job’s W keeps growing while it waits, so its ratio eventually becomes the largest — **no starvation**. It is SJF with built-in aging.' },
    { t: 'example', n: '10.1', level: 3, title: 'HRRN on the five-job set', problem: 'Jobs (AT, BT): A (0, 3), B (2, 6), C (4, 4), D (6, 5), E (8, 2). Schedule them by HRRN and find the average turnaround time.',
      steps: ['A runs 0–3 (only job present).', 'At 3 only B has arrived → B runs 3–9.', 'At 9: ratios — C: W = 9−4 = 5, (5+4)/4 = **2.25**; D: W = 3, (3+5)/5 = 1.6; E: W = 1, (1+2)/2 = 1.5 → C runs 9–13.', 'At 13: D: W = 7, (7+5)/5 = 2.4; E: W = 5, (5+2)/2 = **3.5** → E runs 13–15.', 'D runs 15–20.', 'TAT: A 3, B 7, C 9, D 14, E 7 → average 40/5 = **8.0**.'],
      answer: 'Order A, B, C, E, D; average TAT = 8.0.', verify: 'Stallings’ published HRRN result for this job set is a mean turnaround of 8.00 ✓.',
      shortcut: 'Recompute ratios only when the CPU becomes free — HRRN never pre-empts.' },
    { t: 'gantt', title: 'Example 10.1 (HRRN)', procs: [['A', 0, 3], ['B', 2, 6], ['C', 4, 4], ['D', 6, 5], ['E', 8, 2]], algo: 'HRRN', expect: { avgTAT: 8, avgWT: 4, ct: [3, 9, 13, 20, 15] } },
    { t: 'h', text: 'Longest Job First (LJF) and Longest Remaining Time First (LRTF)' },
    { t: 'p', text: '**LJF** is the opposite of SJF: when the CPU is free, run the ready process with the **largest** burst (non-pre-emptive). **LRTF** is its pre-emptive form: at every time unit the process with the largest remaining time runs. They are not used in real systems — they give poor average times and short jobs can starve — but they appear in exam numericals to test whether you can follow a rule.' },
    { t: 'example', n: '10.2', level: 2, title: 'LJF and LRTF', problem: 'P1, P2, P3 arrive at 0 with bursts 2, 4, 8. Find the average TAT under (a) LJF and (b) LRTF (ties → lower process number; decide every time unit).',
      steps: ['**(a) LJF:** P3 0–8, P2 8–12, P1 12–14. TAT 14, 12, 8 → average 34/3 = **11.33**.', '**(b) LRTF:** P3 runs 0–4 until its remaining time (4) equals P2’s (4).', 'At 4 the tie P2 vs P3 goes to the lower number P2; the two then alternate one unit at a time while their remaining times stay equal or nearly equal: P2 4–5, P3 5–6, P2 6–7, P3 7–8.', 'At 8 all three have 2 left → they take turns: P1 8–9, P2 9–10, P3 10–11, then P1 11–12 (done), P2 12–13 (done), P3 13–14 (done).', 'TAT: P1 12, P2 13, P3 14 → average 39/3 = **13**.'],
      answer: 'LJF average TAT = 11.33; LRTF average TAT = 13.',
      verify: 'Under LRTF every process finishes near the very end (12, 13, 14): it keeps the longest job alive, which is why it is never used in practice.' },
    { t: 'gantt', title: 'Example 10.2 (b) LRTF', procs: [['P1', 0, 2], ['P2', 0, 4], ['P3', 0, 8]], algo: 'LRTF', expect: { avgTAT: 13, ct: [12, 13, 14] } },
    { t: 'callout', kind: 'limit', text: 'Different books break LRTF ties differently (some by higher process number), which changes the Gantt chart but not who finishes last. Follow the tie rule stated in the question.' },
    { t: 'hinglish', text: 'HRRN = (W + S)/S sabse bada wala pehle; chhote jobs ko fayda, aur lamba job bhi wait karte-karte ratio badha leta hai — starvation nahi. LJF/LRTF = ulta SJF, sirf exam ke liye.' },
    { t: 'check', id: 'c10c', q: { type: 'mcq', q: 'A job has waited 12 units and needs 4 units of service. Its HRRN response ratio is:', options: ['3', '4', '0.33', '16'], answer: 1, explain: '(12 + 4)/4 = 4.' } }
  ] },
  /* ---------------------------------------------------------------- 11 */
  { id: 'c11', title: '11. Multilevel queue, multilevel feedback queue and real systems', level: 3, blocks: [
    { t: 'h', text: 'Multilevel queue (MLQ)' },
    { t: 'p', text: 'The ready queue is split into several **separate queues** by type of process — for example system processes, interactive processes, batch processes. A process is **permanently assigned** to one queue. Each queue has its own algorithm (for example RR for interactive, FCFS for batch), and the queues themselves are scheduled either by **fixed priority** (serve a lower queue only when all higher queues are empty — lower queues can starve) or by **time slicing** between queues (for example 80% of CPU time to the foreground queue and 20% to the background queue).' },
    { t: 'h', text: 'Multilevel feedback queue (MLFQ)' },
    { t: 'p', text: 'MLFQ lets processes **move between queues**. The idea: separate processes by how they actually use the CPU. A process that uses too much CPU time is moved to a lower-priority queue; I/O-bound and interactive processes (short bursts) stay in the high-priority queues. A process waiting too long in a low queue can be moved up (aging), which prevents starvation.' },
    { t: 'svg', title: 'A three-level feedback queue (the standard textbook example)', svg: mlfqSvg, caption: 'A process in a lower queue is pre-empted as soon as a process arrives in a higher queue.' },
    { t: 'list', title: 'An MLFQ is defined by', items: ['the number of queues;', 'the scheduling algorithm of each queue;', 'when to move a process up (upgrade);', 'when to move a process down (demote);', 'which queue a new process enters.'] },
    { t: 'example', n: '11.1', level: 3, title: 'Tracing an MLFQ', problem: 'Three queues: Q0 RR q = 8, Q1 RR q = 16, Q2 FCFS. New processes enter Q0; a process that uses its whole quantum moves down one queue. P1 (burst 20), P2 (burst 5) and P3 (burst 30) all arrive at time 0 in that order. Find the completion times and the average waiting time.',
      steps: ['Q0 = [P1, P2, P3]. P1 runs 0–8, uses its whole quantum (12 left) → moves to Q1.', 'P2 runs 8–13 and finishes in Q0 (5 < 8). CT(P2) = 13.', 'P3 runs 13–21, uses its whole quantum (22 left) → moves to Q1. Q0 is now empty.', 'Q1 = [P1, P3]. P1 runs 21–33 and finishes (12 < 16). CT(P1) = 33.', 'P3 runs 33–49, uses its whole quantum of 16 (6 left) → moves to Q2.', 'Q2: P3 runs 49–55. CT(P3) = 55.', 'WT = CT − AT − BT: P1 13, P2 8, P3 25 → average 46/3 = **15.33**.'],
      answer: 'CT: P1 33, P2 13, P3 55. Average WT = 15.33. The short job P2 finished first without ever leaving the top queue.',
      verify: 'Σ BT = 55 = last CT ✓. P3 used 8 + 16 + 6 = 30 ✓.' },
    { t: 'gantt', title: 'Example 11.1 (MLFQ 8 / 16 / FCFS)', procs: [['P1', 0, 20], ['P2', 0, 5], ['P3', 0, 30]], algo: 'MLFQ', quanta: [8, 16, 0], expect: { avgWT: 15.33, ct: [33, 13, 55] } },
    { t: 'example', n: '11.2', level: 3, title: 'A higher queue pre-empts a lower one', problem: 'Same three queues. P1 (AT 0, BT 20) and P2 (AT 12, BT 4). Find the completion times.',
      steps: ['P1 runs 0–8 in Q0, uses the whole quantum → Q1.', 'Q0 is empty, so P1 continues in Q1 from 8.', 'At 12, P2 arrives in Q0 → Q0 is higher than Q1, so P1 is **pre-empted** (it has used 4 of its 16) and goes to the back of Q1.', 'P2 runs 12–16 and finishes in Q0.', 'P1 resumes in Q1 with a fresh quantum and runs 16–24 (8 left of 20 − 8 − 4) and finishes.'],
      answer: 'CT(P2) = 16, CT(P1) = 24.', verify: 'Σ BT = 24 ✓. Rule used (Galvin): a process pre-empted by a higher queue returns to the back of its own queue.' },
    { t: 'gantt', title: 'Example 11.2', procs: [['P1', 0, 20], ['P2', 12, 4]], algo: 'MLFQ', quanta: [8, 16, 0], expect: { ct: [24, 16] } },
    { t: 'callout', kind: 'exam', text: 'MLFQ is the **most general** (and most complex to tune) CPU-scheduling algorithm: by changing its parameters it can behave like FCFS, RR, SJF-like or priority scheduling. In MLQ processes cannot move between queues; in MLFQ they can.' },
    { t: 'h', text: 'Beyond one CPU: a short note' },
    { t: 'list', items: ['**Multiprocessor scheduling:** in symmetric multiprocessing (SMP) each processor schedules itself. **Processor affinity** keeps a process on the same CPU (its cache is warm there); **load balancing** moves work from busy to idle CPUs.', '**Real-time scheduling:** a *hard* real-time system must meet every deadline (for example an airbag controller); a *soft* one gives critical tasks priority but cannot guarantee deadlines. Two classic algorithms: **rate-monotonic** (static priority: the shorter the period, the higher the priority) and **earliest deadline first, EDF** (dynamic priority: the nearest deadline runs first).', '**Real operating systems:** Windows uses pre-emptive priority-based scheduling with 32 priority levels; Linux used the Completely Fair Scheduler (CFS) from kernel 2.6.23 (2007), replaced by the EEVDF scheduler in kernel 6.6 (2023).'] },
    { t: 'hinglish', text: 'MLQ = alag-alag queue, process apni queue nahi badalta. MLFQ = process upar-neeche ja sakta hai: poora quantum use kiya to neeche, zyada wait kiya to upar (aging). Upar wali queue mein koi aaye to neeche wala process turant pre-empt.' },
    { t: 'check', id: 'c11c', q: { type: 'mcq', q: 'In which scheduling method can a process move from one queue to another?', options: ['Multilevel queue', 'Multilevel feedback queue', 'FCFS', 'Non-pre-emptive priority'], answer: 1, explain: 'Feedback = movement between queues based on CPU usage (and aging).' } }
  ] },
  /* ---------------------------------------------------------------- 12 */
  { id: 'c12', title: '12. Comparing the algorithms, exam traps and the final method', level: 2, blocks: [
    { t: 'table', title: 'All algorithms at a glance', head: ['Algorithm', 'Pre-emptive?', 'Starvation?', 'Main strength', 'Main weakness'], rows: [
      ['FCFS', 'No', 'No', 'Simple', 'Convoy effect, long average WT'],
      ['SJF', 'No', 'Yes (long jobs)', 'Minimum average WT (jobs together)', 'Burst not known in advance'],
      ['SRTF', 'Yes', 'Yes (long jobs)', 'Minimum average WT with arrivals', 'Many switches; bursts must be predicted'],
      ['Priority', 'Either', 'Yes → fix with aging', 'Important work first', 'Low-priority starvation'],
      ['Round Robin', 'Yes', 'No', 'Fair; good response time', 'Depends on q; switch overhead'],
      ['HRRN', 'No', 'No', 'Favours short jobs without starving long ones', 'Needs burst estimates'],
      ['LJF / LRTF', 'No / Yes', 'Yes (short jobs)', '(Exam-only)', 'Poor average times'],
      ['Multilevel queue', 'Usually', 'Yes (fixed priority)', 'Different policies for different job types', 'Inflexible: no movement'],
      ['MLFQ', 'Yes', 'No if aging is used', 'Most general; adapts to behaviour', 'Hard to tune']] },
    { t: 'bars', title: 'Average turnaround time on the five-job set of Example 10.1 (lower is better)', items: [
      { label: 'SRTF', parts: [['avg TAT', 7.2]] }, { label: 'SJF', parts: [['avg TAT', 7.6]] }, { label: 'HRRN', parts: [['avg TAT', 8.0]] }, { label: 'FCFS', parts: [['avg TAT', 8.6]] }, { label: 'LJF', parts: [['avg TAT', 8.8]] }, { label: 'RR q = 4', parts: [['avg TAT', 10.0]] }],
      caption: 'Computed by the scheduling engine with this chapter’s conventions. SRTF ≤ SJF ≤ HRRN here, as theory predicts; RR is worst on turnaround but best on response time.' },
    { t: 'gantt', title: 'Check one bar yourself: SRTF on the five-job set', procs: [['A', 0, 3], ['B', 2, 6], ['C', 4, 4], ['D', 6, 5], ['E', 8, 2]], algo: 'SRTF', expect: { avgTAT: 7.2 } },
    { t: 'h', text: 'Which algorithm for which situation?' },
    { t: 'table', head: ['Situation', 'Best choice', 'Reason'], rows: [
      ['Batch jobs with known run times', 'SJF / SRTF', 'Minimum average waiting time'], ['Interactive time-sharing users', 'Round Robin (or MLFQ)', 'Quick response, fairness'],
      ['Some jobs are more important', 'Priority with aging', 'Importance first, no starvation'], ['Mix of interactive and CPU-bound jobs, unknown bursts', 'MLFQ', 'Learns each process’s behaviour'],
      ['Simplest possible system', 'FCFS', 'No overhead, easy to implement']] },
    { t: 'h', text: 'Exam traps' },
    { t: 'callout', kind: 'trap', title: 'Trap 1: idle time', text: 'If no process is ready, the CPU is idle. A process never starts before its arrival time.' },
    { t: 'callout', kind: 'trap', title: 'Trap 2: response vs waiting time', text: 'Response time = first start − arrival. In pre-emptive schedules a process can have small RT but large WT. In non-pre-emptive schedules RT = WT.' },
    { t: 'callout', kind: 'trap', title: 'Trap 3: priority direction and ties', text: 'Check whether a small or large number is high priority. Equal priorities and equal bursts: earlier arrival first, then lower process number — unless the question says otherwise.' },
    { t: 'callout', kind: 'trap', title: 'Trap 4: counting context switches', text: 'Questions differ on whether the very first dispatch counts. The usual reading: count only switches **from one process to a different process** in the Gantt chart. (If the same process continues after its quantum because it is alone, there is no switch.)' },
    { t: 'callout', kind: 'trap', title: 'Trap 5: "SJF" may mean pre-emptive', text: 'If the question says "pre-emptive SJF", it means SRTF. If it just says SJF, assume non-pre-emptive.' },
    { t: 'callout', kind: 'shortcut', text: 'Average TAT − average WT = average BT. Compute one average, then get the other by adding or subtracting the average burst — and use it to check your answer in 10 seconds.' },
    { t: 'h', text: 'Mixed practice with full solutions' },
    { t: 'practice', title: 'Try these first, then open the solution', items: [
      { difficulty: 'M', q: 'Processes (AT, BT): P1 (0, 6), P2 (1, 2), P3 (2, 4), P4 (3, 1). Find the average waiting time under SRTF.', hint: 'Decide at every arrival and completion.', steps: ['0–1 P1 (5 left). At 1 P2 (2) < 5 → P2 runs 1–3 (P3 at 2 needs 4 > P2’s 1 left).', 'At 3 ready: P1 5, P3 4, P4 1 → P4 3–4, then P3 4–8, then P1 8–13.', 'WT: P1 13−0−6 = 7, P2 0, P3 8−2−4 = 2, P4 0 → average 9/4 = 2.25.'], answer: 'Average WT = 2.25 (average TAT = 5.5).', engine: { procs: [['P1', 0, 6], ['P2', 1, 2], ['P3', 2, 4], ['P4', 3, 1]], algo: 'SRTF', expect: { avgWT: 2.25, avgTAT: 5.5 } } },
      { difficulty: 'M', q: 'Processes (AT, BT): P1 (0, 3), P2 (1, 6), P3 (3, 1), P4 (4, 2). Find the order of execution under HRRN.', steps: ['P1 runs 0–3.', 'At 3: P2 ratio (2 + 6)/6 = 1.33; P3 ratio (0 + 1)/1 = 1 → P2 runs 3–9.', 'At 9: P3 (6 + 1)/1 = 7; P4 (5 + 2)/2 = 3.5 → P3 9–10, then P4 10–12.'], answer: 'P1, P2, P3, P4 (average WT 3.5).', engine: { procs: [['P1', 0, 3], ['P2', 1, 6], ['P3', 3, 1], ['P4', 4, 2]], algo: 'HRRN', expect: { avgWT: 3.5, ct: [3, 9, 10, 12] } } },
      { difficulty: 'H', q: 'P1, P2, P3 arrive at 0 with bursts 10, 4, 6; Round Robin with q = 4. Find the average waiting time and the number of context switches (do not count the first dispatch).', steps: ['P1 0–4 (6 left), P2 4–8 (done), P3 8–12 (2 left), P1 12–16 (2 left), P3 16–18 (done), P1 18–20 (done).', 'WT: P1 20 − 10 = 10, P2 8 − 4 = 4, P3 18 − 6 = 12 → average 26/3 ≈ 8.67.', 'The Gantt chart has 6 slices → 5 switches.'], answer: 'Average WT ≈ 8.67; 5 context switches.', engine: { procs: [['P1', 0, 10], ['P2', 0, 4], ['P3', 0, 6]], algo: 'RR', q: 4, expect: { avgWT: 8.67, ct: [20, 8, 18] } } }
    ] },
    { t: 'hinglish', text: 'Exam se pehle yeh 5 traps yaad karo: idle time, RT vs WT, priority ka direction aur ties, context switch ginti, "pre-emptive SJF" = SRTF. Aur check: avg TAT − avg WT = avg BT.' }
  ] }
  ],
  exam: {
    prelims: ['Gantt-chart numericals: FCFS, SJF, SRTF, priority, Round Robin (average WT/TAT)', 'Process states and transitions; PCB contents', 'Schedulers (long/short/medium), dispatcher, context switch', 'Threads: shared vs private, user vs kernel, multithreading models', 'Convoy effect, starvation, aging, effect of time quantum', 'HRRN response ratio; multilevel (feedback) queues'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this chapter is available in this project’s verified sources, so no question here is labelled as a PYQ. The STET syllabus lists CPU scheduling with waiting and turnaround time as a numerical topic (see the Syllabus page).'
  },
  summary: {
    points: ['A process is a program in execution; the PCB stores its ID, state, program counter, registers, scheduling, memory, accounting and I/O information.', 'Five states: new, ready, running, waiting, terminated. I/O completion sends a process to READY, never directly to running.', 'Threads share code, data, heap and files; each has its own ID, program counter, registers and stack. Linux and Windows use the one-to-one model.', 'Long-term scheduler controls the degree of multiprogramming; short-term picks the next process; medium-term swaps. The dispatcher hands over the CPU; context switches are pure overhead.', 'TAT = CT − AT; WT = TAT − BT; RT = first run − AT; in non-pre-emptive schedules RT = WT.', 'FCFS: simple, convoy effect. SJF/SRTF: minimum average WT, starvation, bursts must be predicted (exponential averaging).', 'Priority: starvation, cured by aging; always check whether a small number means high priority.', 'Round Robin: fair, good response; q too large → FCFS, q too small → overhead; efficiency = q/(q + s).', 'HRRN: ratio (W + S)/S, non-pre-emptive, no starvation. LJF/LRTF: exam-only.', 'MLQ: fixed queues; MLFQ: processes move between queues — the most general algorithm.'],
    dates: [['1960s', 'Time-sharing systems (CTSS, 1961) introduce time-slicing; Corbató’s CTSS used an early multilevel feedback queue'], ['2007', 'Linux 2.6.23 introduces the Completely Fair Scheduler (CFS)'], ['2023', 'Linux 6.6 replaces CFS with the EEVDF scheduler']],
    terms: [['PCB', 'Kernel record of one process'], ['Dispatch latency', 'Time to stop one process and start another'], ['Convoy effect', 'Short jobs stuck behind a long job (FCFS)'], ['Starvation', 'A process waits indefinitely'], ['Aging', 'Raising priority with waiting time'], ['Time quantum', 'Maximum CPU time per turn in RR'], ['Response ratio', '(W + S)/S in HRRN'], ['Degree of multiprogramming', 'Number of processes in memory']],
    memory: ['States: "New Ready Running, Waiting, Terminated" — the only exit from Waiting is to Ready.', 'Pre-emptive family: SRTF, RR, pre-emptive priority, LRTF, MLFQ. Non-pre-emptive: FCFS, SJF, priority (np), HRRN, LJF.', 'Check-sum: avg TAT − avg WT = avg BT.']
  },
  formulaSheet: [['Turnaround time', 'TAT = CT − AT'], ['Waiting time', 'WT = TAT − BT'], ['Response time', 'RT = first start − AT'], ['CPU utilisation', 'busy time ÷ total time'], ['Throughput', 'processes completed ÷ total time'], ['Exponential average', 'τ(n+1) = α·t(n) + (1 − α)·τ(n)'], ['HRRN ratio', '(W + S) ÷ S'], ['RR efficiency', 'q ÷ (q + s)'], ['RR longest wait for a turn', '(n − 1) × q'], ['FCFS total time with switches', 'Σ BT + (n − 1) × s']],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which of these scheduling algorithms is non-pre-emptive?', options: ['Round Robin', 'SRTF', 'FCFS', 'Pre-emptive priority'], answer: 2, explain: 'FCFS never takes the CPU away from a running process.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'The convoy effect is a problem of:', options: ['SJF', 'FCFS', 'Round Robin', 'MLFQ'], answer: 1, explain: 'In FCFS one long process in front makes many short processes wait.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'Turnaround time of a process equals:', options: ['Completion time − arrival time', 'Completion time − burst time', 'Waiting time − burst time', 'Response time − arrival time'], answer: 0, explain: 'TAT = CT − AT (from arrival to completion).', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'Aging is used to solve the problem of:', options: ['Deadlock', 'Convoy effect', 'Thrashing', 'Starvation'], answer: 3, explain: 'Aging raises the priority of waiting processes so they eventually run.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'M', q: 'Processes (AT, BT): P1 (0, 5), P2 (1, 3), P3 (2, 8), P4 (3, 6). Average waiting time under FCFS is:', options: ['4.50', '5.75', '6.25', '11.25'], answer: 1, explain: 'Gantt P1 0–5, P2 5–8, P3 8–16, P4 16–22; WT 0, 4, 6, 13 → 23/4.', steps: ['Gantt: P1 0–5, P2 5–8, P3 8–16, P4 16–22.', 'WT = start − AT: 0, 4, 6, 13.', 'Average = 23/4 = 5.75.'], why: [null, null, null, '11.25 is the average TURNAROUND time.'], label: 'AI-generated practice', engine: { procs: [['P1', 0, 5], ['P2', 1, 3], ['P3', 2, 8], ['P4', 3, 6]], algo: 'FCFS', expect: { avgWT: 5.75, avgTAT: 11.25 } } },
    { id: 'p6', type: 'mcq', difficulty: 'M', q: 'Four processes arrive at time 0 with bursts 5, 2, 8, 3 (P1 to P4). The average waiting time under SJF is:', options: ['4.50', '5.00', '4.25', '8.75'], answer: 2, explain: 'Order P2 (2), P4 (3), P1 (5), P3 (8): waits 0, 2, 5, 10 → 17/4.', steps: ['Sort by burst: P2, P4, P1, P3.', 'Start times: 0, 2, 5, 10.', 'Average WT = 17/4 = 4.25.'], label: 'AI-generated practice', engine: { procs: [['P1', 0, 5], ['P2', 0, 2], ['P3', 0, 8], ['P4', 0, 3]], algo: 'SJF', expect: { avgWT: 4.25 } } },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'Processes (AT, BT): P1 (0, 6), P2 (1, 2), P3 (2, 4), P4 (3, 1). The average TURNAROUND time under SRTF is:', options: ['6.25', '5.5', '4.75', '2.25'], answer: 1, explain: 'Gantt P1 0–1, P2 1–3, P4 3–4, P3 4–8, P1 8–13; TAT 13, 2, 6, 1 → 22/4.', steps: ['P1 0–1; P2 (2) pre-empts P1 (5 left): 1–3.', 'At 3: P4 (1) → 3–4; P3 (4) → 4–8; P1 (5) → 8–13.', 'TAT: 13, 2, 6, 1 → 22/4 = 5.5.'], why: [null, null, null, '2.25 is the average WAITING time.'], label: 'AI-generated practice', engine: { procs: [['P1', 0, 6], ['P2', 1, 2], ['P3', 2, 4], ['P4', 3, 1]], algo: 'SRTF', expect: { avgTAT: 5.5, avgWT: 2.25 } } },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: 'P1, P2, P3 arrive at 0 with bursts 5, 4, 3. Round Robin with q = 2. The average turnaround time is:', options: ['10', '12', '11', '7'], answer: 2, explain: 'Gantt P1 0–2, P2 2–4, P3 4–6, P1 6–8, P2 8–10, P3 10–11, P1 11–12 → CT 12, 10, 11.', steps: ['Slices: P1 0–2, P2 2–4, P3 4–6, P1 6–8, P2 8–10 (done), P3 10–11 (done), P1 11–12 (done).', 'TAT = CT: 12, 10, 11 → 33/3 = 11.'], why: [null, null, null, '7 is the average waiting time.'], label: 'AI-generated practice', engine: { procs: [['P1', 0, 5], ['P2', 0, 4], ['P3', 0, 3]], algo: 'RR', q: 2, expect: { avgTAT: 11, avgWT: 7 } } },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: 'Pre-emptive priority (smaller number = higher). (AT, BT, priority): P1 (0, 4, 2), P2 (1, 2, 1), P3 (2, 3, 3), P4 (3, 1, 1). Average waiting time is:', options: ['2.25', '1.25', '3', '2'], answer: 3, explain: 'Gantt P1 0–1, P2 1–3, P4 3–4, P1 4–7, P3 7–10; WT 3, 0, 5, 0 → 8/4.', steps: ['P1 0–1; P2 (priority 1) pre-empts → 1–3.', 'At 3: P4 (1) beats P1 (2) and P3 (3) → 3–4.', 'P1 4–7, P3 7–10.', 'WT: P1 7−0−4 = 3, P2 0, P3 10−2−3 = 5, P4 0 → 8/4 = 2.'], why: [null, '1.25 is the average RESPONSE time.', null, null], label: 'AI-generated practice', engine: { procs: [['P1', 0, 4, 2], ['P2', 1, 2, 1], ['P3', 2, 3, 3], ['P4', 3, 1, 1]], algo: 'PPRI', expect: { avgWT: 2, avgRT: 1.25 } } },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'A job has waited 10 ms and needs 5 ms of CPU. Its response ratio in HRRN is:', options: ['2', '3', '0.5', '15'], answer: 1, explain: '(W + S)/S = (10 + 5)/5 = 3.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'With exponential averaging, α = 0.5, the previous prediction was 8 ms and the actual burst was 4 ms. The next prediction is:', options: ['4 ms', '8 ms', '6 ms', '12 ms'], answer: 2, explain: 'τ = 0.5 × 4 + 0.5 × 8 = 6.', steps: ['τ(n+1) = α·t(n) + (1 − α)·τ(n)', '= 0.5 × 4 + 0.5 × 8 = 2 + 4 = 6 ms'], label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'Processes (AT, BT): P1 (0, 3), P2 (1, 6), P3 (3, 1), P4 (4, 2). Under HRRN, which process runs THIRD?', options: ['P2', 'P3', 'P4', 'P1'], answer: 1, explain: 'At 9: P3 ratio 7, P4 ratio 3.5 → P3.', steps: ['P1 0–3; at 3 P2 (1.33) beats P3 (1) → P2 3–9.', 'At 9: P3 = (6 + 1)/1 = 7, P4 = (5 + 2)/2 = 3.5 → P3.'], label: 'AI-generated practice', engine: { procs: [['P1', 0, 3], ['P2', 1, 6], ['P3', 3, 1], ['P4', 4, 2]], algo: 'HRRN', expect: { ct: [3, 9, 10, 12] } } },
    { id: 'p13', type: 'mcq', difficulty: 'M', q: 'P1, P2, P3 arrive at 0 with bursts 10, 4, 6; Round Robin q = 4. How many context switches occur (not counting the first dispatch)?', options: ['4', '5', '6', '3'], answer: 1, explain: 'Slices: P1, P2, P3, P1, P3, P1 → 6 slices → 5 switches.', steps: ['P1 0–4, P2 4–8, P3 8–12, P1 12–16, P3 16–18, P1 18–20.', '6 slices, each change of process is a switch → 5.'], label: 'AI-generated practice', engine: { procs: [['P1', 0, 10], ['P2', 0, 4], ['P3', 0, 6]], algo: 'RR', q: 4, expect: { slices: 6 } } },
    { id: 'p14', type: 'mcq', difficulty: 'H', q: 'Round Robin uses q = 4 ms and a context switch takes 1 ms. If every process uses its full quantum, the CPU efficiency is:', options: ['75%', '80%', '20%', '100%'], answer: 1, explain: 'q/(q + s) = 4/5 = 80%.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'H', q: 'P1, P2, P3 arrive at 0 with bursts 10, 4, 6; Round Robin q = 4. The average waiting time is about:', options: ['8.67', '10.00', '7.33', '15.33'], answer: 0, explain: 'CT 20, 8, 18 → WT 10, 4, 12 → 26/3.', steps: ['CT: P1 20, P2 8, P3 18.', 'WT = CT − BT: 10, 4, 12 → 26/3 ≈ 8.67.'], why: [null, null, null, '15.33 is the average turnaround time.'], label: 'AI-generated practice', engine: { procs: [['P1', 0, 10], ['P2', 0, 4], ['P3', 0, 6]], algo: 'RR', q: 4, expect: { avgWT: 8.67, avgTAT: 15.33 } } },
    { id: 'p16', type: 'tf', difficulty: 'E', q: 'SRTF can cause starvation of long processes.', answer: true, explain: 'If short processes keep arriving, a long process can keep being pre-empted.', label: 'AI-generated practice' },
    { id: 'p17', type: 'multi', difficulty: 'M', q: 'Which of these algorithms are pre-emptive? (Select all that apply.)', options: ['Round Robin', 'SRTF', 'FCFS', 'HRRN'], answer: [0, 1], explain: 'RR and SRTF pre-empt; FCFS and HRRN never do.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'Which scheduler controls the degree of multiprogramming?', options: ['Short-term', 'Medium-term', 'Long-term', 'Dispatcher'], answer: 2, explain: 'The long-term (job) scheduler decides how many processes are in memory.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'Which of these is NOT shared among threads of the same process?', options: ['Code section', 'Stack', 'Open files', 'Global variables'], answer: 1, explain: 'Each thread has its own stack, registers and program counter.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'M', q: 'In which multithreading model does one blocking system call block the entire process?', options: ['One-to-one', 'Many-to-many', 'Two-level', 'Many-to-one'], answer: 3, explain: 'All user threads share one kernel thread, so one blocking call blocks them all.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'E', q: 'When an I/O operation that a process was waiting for completes, the process moves to the:', options: ['Running state', 'Ready state', 'New state', 'Terminated state'], answer: 1, explain: 'Waiting → Ready; it must be scheduled again before it runs.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'H', q: 'An MLFQ has Q0 (RR, q = 8), Q1 (RR, q = 16) and Q2 (FCFS). A single process with a 40 ms burst arrives alone. How many ms does it execute while in Q2?', options: ['24', '40', '8', '16'], answer: 3, explain: '8 ms in Q0 + 16 ms in Q1 = 24 ms; the remaining 16 ms run in Q2.', steps: ['Q0 quantum used fully: 8 ms → down.', 'Q1 quantum used fully: 16 ms → down.', 'Remaining = 40 − 24 = 16 ms in Q2.'], label: 'AI-generated practice', engine: { procs: [['P1', 0, 40]], algo: 'MLFQ', quanta: [8, 16, 0], expect: { ct: [40], lastLevel: 2 } } },
    { id: 'p23', type: 'mcq', difficulty: 'M', q: 'FCFS, processes (AT, BT): P1 (3, 4), P2 (5, 3), P3 (0, 2), P4 (5, 1). The CPU utilisation is about:', options: ['100%', '83.3%', '90.9%', '81.8%'], answer: 2, explain: 'Busy 10 units out of 11 (idle 2–3) → 90.9%.', steps: ['Gantt: P3 0–2, idle 2–3, P1 3–7, P2 7–10, P4 10–11.', 'Busy = 10, total = 11 → 10/11 ≈ 90.9%.'], label: 'AI-generated practice', engine: { procs: [['P1', 3, 4], ['P2', 5, 3], ['P3', 0, 2], ['P4', 5, 1]], algo: 'FCFS', expect: { utilisationPct: 90.9 } } },
    { id: 'p24', type: 'mcq', difficulty: 'E', q: 'If the Round Robin time quantum is larger than every burst, RR behaves like:', options: ['SJF', 'Priority', 'SRTF', 'FCFS'], answer: 3, explain: 'Each process finishes in its first turn, in arrival order.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'Processes (AT, BT): P1 (0, 7), P2 (2, 4), P3 (4, 1), P4 (5, 4). By how much is the average waiting time under SRTF lower than under non-pre-emptive SJF?', options: ['0.5', '1', '2', '0'], answer: 1, explain: 'SJF 4, SRTF 3 → difference 1 (Example 7.2).', steps: ['SJF: average WT 4.', 'SRTF: average WT 3.', 'Difference = 1.'], label: 'AI-generated practice', engine: { procs: [['P1', 0, 7], ['P2', 2, 4], ['P3', 4, 1], ['P4', 5, 4]], algo: 'SRTF', expect: { avgWT: 3 } } },
    { id: 'p26', type: 'short', difficulty: 'H', q: 'Why can SJF not be implemented exactly by the short-term scheduler, and how do real systems get close to it?', modelAnswer: 'The short-term scheduler would need the length of each process’s NEXT CPU burst, which is not known in advance. Real systems predict it from past bursts using exponential averaging, τ(n+1) = α·t(n) + (1 − α)·τ(n), and schedule the process with the shortest predicted burst (approximate SJF/SRTF). Multilevel feedback queues reach a similar effect without explicit prediction by moving CPU-heavy processes to lower queues.', explain: 'Key points: next burst unknown; prediction by exponential averaging; MLFQ as a practical approximation.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Program vs process?', a: 'Program = passive file of instructions; process = program in execution.' }, { q: 'What is a PCB?', a: 'The kernel’s record of one process: PID, state, PC, registers, scheduling, memory, accounting, I/O info.' },
    { q: 'Five process states?', a: 'New, ready, running, waiting (blocked), terminated.' }, { q: 'Where does a process go when its I/O completes?', a: 'Ready (never directly to running).' },
    { q: 'Threads of one process share…?', a: 'Code, data, heap, open files.' }, { q: 'Private to each thread?', a: 'Thread ID, program counter, registers, stack.' },
    { q: 'Model used by Linux and Windows?', a: 'One-to-one.' }, { q: 'Degree of multiprogramming is controlled by?', a: 'The long-term (job) scheduler.' },
    { q: 'Medium-term scheduler does?', a: 'Swapping processes out of and back into memory.' }, { q: 'Dispatch latency?', a: 'Time to stop one process and start another.' },
    { q: 'TAT?', a: 'CT − AT.' }, { q: 'WT?', a: 'TAT − BT.' }, { q: 'RT?', a: 'First time on CPU − AT.' },
    { q: 'Convoy effect occurs in?', a: 'FCFS.' }, { q: 'Minimum average waiting time?', a: 'SJF (non-pre-emptive, jobs together); SRTF with arrivals.' },
    { q: 'Exponential average formula?', a: 'τ(n+1) = α·t(n) + (1 − α)·τ(n).' }, { q: 'Cure for starvation in priority scheduling?', a: 'Aging.' },
    { q: 'RR with a huge quantum becomes?', a: 'FCFS.' }, { q: 'RR efficiency with switch time s?', a: 'q / (q + s).' },
    { q: 'HRRN response ratio?', a: '(waiting time + service time) / service time.' }, { q: 'MLQ vs MLFQ?', a: 'MLQ: process stays in its queue. MLFQ: processes move between queues.' },
    { q: '"Pre-emptive SJF" is another name for?', a: 'SRTF.' }
  ]
});
})();
