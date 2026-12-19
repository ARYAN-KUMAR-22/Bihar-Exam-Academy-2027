/* FULL CHAPTER — Operating System Fundamentals, File Systems, Disk Scheduling, RAID and Linux Basics:
   OS definition, goals, functions and services; Kernel vs Shell; dual-mode operation and system calls
   (fork, exec, wait, open, read, write); types of operating systems (Batch, Spooling, Multiprogramming,
   Multitasking/Time-sharing, Multiprocessing, Hard vs Soft RTOS, Distributed, Embedded); OS architectures
   (Monolithic, Microkernel, Layered, Hybrid) and the complete booting pipeline (BIOS/UEFI, POST, MBR/GPT,
   GRUB, Kernel init, Login); file concepts, attributes, operations, access methods (Sequential, Direct,
   Indexed) and directory structures (Single-level, Two-level, Tree, Acyclic-graph with hard vs symbolic
   links, General-graph); file allocation methods (Contiguous, Linked/FAT, Indexed and Unix inode max file
   size); free-space management (Bit Vector/Bitmap, Linked List, Grouping, Counting); disk geometry, access
   time (seek, rotational latency, transfer) and disk scheduling algorithms (FCFS, SSTF, SCAN, C-SCAN,
   LOOK, C-LOOK); RAID levels (0, 1, 2, 3, 4, 5, 6, 10) with capacity and XOR parity reconstruction; Linux
   and Windows filesystem hierarchy, rwx/chmod permissions, pipes, redirection and essential commands;
   exam facts, traps and interactive disk scheduling lab.
   Covers syllabus chapters OS.1 (Introduction to OS) and OS.5 (Storage and files) for Bihar STET Paper II
   and BPSC TRE Higher Secondary Computer Science.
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

/* SVG 1: User Mode <-> Kernel Mode System Call Flow */
var syscallSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Dual-mode system call execution: user process calls open() in User Mode (mode bit 1), triggers a software interrupt trap switching mode bit to 0 in Kernel Mode, kernel looks up the system call table, executes the privileged disk or I/O service, and returns control to User Mode with mode bit reset to 1." style="' + S + ';max-width:680px;width:100%">';
  o += rect(14, 14, 652, 98, 'var(--surface)', 8) + t(28, 34, 'USER MODE (Ring 3 · Mode Bit = 1 · Restricted Access)', { size: 12, bold: true, fill: ACC });
  o += rect(14, 134, 652, 116, DIM, 8) + t(28, 154, 'KERNEL MODE (Ring 0 · Mode Bit = 0 · Full Hardware Access)', { size: 12, bold: true });
  o += line(14, 123, 666, 123, ACC, 1.8, true);
  o += t(552, 118, 'Hardware Protection Boundary', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += rect(34, 48, 170, 48, HI, 6) + t(119, 68, '1. User Process', { anchor: 'middle', size: 12, bold: true }) + t(119, 85, 'calls open() / read()', { anchor: 'middle', size: 11, mono: true });
  o += rect(248, 48, 174, 48, OK, 6) + t(335, 68, '2. C Library Wrapper', { anchor: 'middle', size: 12, bold: true }) + t(335, 85, 'loads syscall # + TRAP', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += rect(468, 48, 176, 48, HI, 6) + t(556, 68, '6. Resume Process', { anchor: 'middle', size: 12, bold: true }) + t(556, 85, 'receives fd / bytes', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += arrow(204, 72, 248, 72, ACC);
  o += rect(40, 174, 178, 56, 'var(--surface)', 6) + t(129, 196, '3. Trap Handler', { anchor: 'middle', size: 12, bold: true }) + t(129, 214, 'Mode bit: 1 → 0', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += rect(252, 174, 184, 56, 'var(--surface)', 6) + t(344, 196, '4. Syscall Table & ISR', { anchor: 'middle', size: 12, bold: true }) + t(344, 214, 'validates args, runs I/O', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += rect(468, 174, 176, 56, OK, 6) + t(556, 196, '5. Return from Trap', { anchor: 'middle', size: 12, bold: true }) + t(556, 214, 'Mode bit: 0 → 1', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += arrow(335, 96, 129, 174, ACC);
  o += arrow(218, 202, 252, 202, ACC);
  o += arrow(436, 202, 468, 202, ACC);
  o += arrow(556, 174, 556, 96, ACC);
  return o + '</svg>';
})();

/* SVG 2: Booting Pipeline */
var bootSvg = (function () {
  var o = '<svg viewBox="0 0 680 185" role="img" aria-label="Six-stage operating system booting pipeline: Power-On Reset, BIOS or UEFI firmware from ROM, POST hardware diagnostic check, MBR or GPT Bootloader such as GRUB, Kernel load and init or systemd as PID 1, and User Login shell." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Complete Booting Sequence (Power-On to Login Prompt)', { anchor: 'middle', size: 13, bold: true });
  var stages = [
    ['1. Power-On', 'CPU reset', 'jumps to ROM', DIM],
    ['2. BIOS/UEFI', 'Firmware runs', 'from flash ROM', HI],
    ['3. POST', 'Checks RAM,', 'CPU, keyboard', OK],
    ['4. Bootloader', 'MBR/GPT →', 'GRUB / Bootmgr', HI],
    ['5. Kernel Init', 'Loads OS core', 'starts PID 1', OK],
    ['6. User Login', 'Starts GUI /', 'Shell prompt', DIM]
  ];
  stages.forEach(function (st, i) {
    var x = 12 + i * 111;
    o += rect(x, 42, 96, 98, st[3], 7);
    o += t(x + 48, 66, st[0], { anchor: 'middle', size: 11, bold: true });
    o += t(x + 48, 92, st[1], { anchor: 'middle', size: 10.5 });
    o += t(x + 48, 110, st[2], { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
    if (i < 5) o += arrow(x + 96, 91, x + 111, 91, ACC);
  });
  o += t(340, 164, 'Cold Boot = Power-off to Power-on (full POST)   |   Warm Boot = Restart (Ctrl+Alt+Del / reboot, skips power-on hardware reset)', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* SVG 3: Unix Inode Direct & Indirect Pointers */
var inodeSvg = (function () {
  var o = '<svg viewBox="0 0 680 280" role="img" aria-label="Unix inode structure showing file metadata, 12 direct pointers directly addressing data blocks, 1 single indirect pointer to an index block, 1 double indirect pointer through two levels of index blocks, and 1 triple indirect pointer through three levels of index blocks." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 20, 'Unix Inode Structure (Direct, Single, Double & Triple Indirect Pointers)', { anchor: 'middle', size: 13, bold: true });
  /* Inode box */
  o += rect(18, 36, 152, 224, 'var(--surface)', 7, ACC);
  o += rect(18, 36, 152, 42, DIM, 7);
  o += t(94, 54, 'Inode Metadata', { anchor: 'middle', size: 11, bold: true }) + t(94, 70, 'mode, uid, size, times', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
  var rows = [
    [84, 'Direct 0..11 (12)', OK],
    [122, 'Single Indirect (1)', HI],
    [164, 'Double Indirect (1)', HI],
    [206, 'Triple Indirect (1)', HI]
  ];
  rows.forEach(function (r) {
    o += rect(26, r[0], 136, 30, r[2], 4) + t(94, r[0] + 19, r[1], { anchor: 'middle', size: 10.5, bold: true });
  });
  /* Direct data block */
  o += arrow(162, 99, 232, 72, ACC);
  o += rect(232, 50, 118, 42, OK, 6) + t(291, 68, 'Data Block', { anchor: 'middle', size: 11, bold: true }) + t(291, 83, '12 × B bytes', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  /* Single indirect */
  o += arrow(162, 137, 232, 124, ACC);
  o += rect(232, 104, 102, 38, DIM, 5) + t(283, 121, 'Index L1', { anchor: 'middle', size: 10.5, bold: true }) + t(283, 135, 'P pointers', { anchor: 'middle', size: 9.5 });
  o += arrow(334, 123, 382, 123, ACC);
  o += rect(382, 104, 114, 38, OK, 5) + t(439, 121, 'Data Block', { anchor: 'middle', size: 10.5, bold: true }) + t(439, 135, 'P × B bytes', { anchor: 'middle', size: 9.5 });
  /* Double indirect */
  o += arrow(162, 179, 232, 174, ACC);
  o += rect(232, 154, 88, 38, DIM, 5) + t(276, 177, 'Index L1', { anchor: 'middle', size: 10.5, bold: true });
  o += arrow(320, 173, 356, 173, ACC);
  o += rect(356, 154, 88, 38, DIM, 5) + t(400, 177, 'Index L2', { anchor: 'middle', size: 10.5, bold: true });
  o += arrow(444, 173, 480, 173, ACC);
  o += rect(480, 154, 112, 38, OK, 5) + t(536, 171, 'Data Block', { anchor: 'middle', size: 10.5, bold: true }) + t(536, 185, 'P² × B bytes', { anchor: 'middle', size: 9.5 });
  /* Triple indirect */
  o += arrow(162, 221, 232, 224, ACC);
  o += rect(232, 206, 76, 38, DIM, 5) + t(270, 229, 'Index L1', { anchor: 'middle', size: 10, bold: true });
  o += arrow(308, 225, 338, 225, ACC);
  o += rect(338, 206, 76, 38, DIM, 5) + t(376, 229, 'Index L2', { anchor: 'middle', size: 10, bold: true });
  o += arrow(414, 225, 444, 225, ACC);
  o += rect(444, 206, 76, 38, DIM, 5) + t(482, 229, 'Index L3', { anchor: 'middle', size: 10, bold: true });
  o += arrow(520, 225, 550, 225, ACC);
  o += rect(550, 206, 114, 38, OK, 5) + t(607, 223, 'Data Block', { anchor: 'middle', size: 10.5, bold: true }) + t(607, 237, 'P³ × B bytes', { anchor: 'middle', size: 9.5 });
  o += t(340, 272, 'P = Block Size (B) / Pointer Size (p). Small files stay fast via direct blocks; huge files scale to terabytes.', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* SVG 4: Disk Scheduling Head Movement Comparison (Galvin Classic Queue) */
var diskSchedSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Comparison of total disk head movement across six disk scheduling algorithms on the classic queue 98, 183, 37, 122, 14, 124, 65, 67 starting at cylinder 53 over range 0 to 199: FCFS 640, C-SCAN 382, C-LOOK 322, SSTF 236, SCAN toward 0 236, and LOOK toward 0 208 cylinders." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Total Head Movement Comparison (Queue: 98, 183, 37, 122, 14, 124, 65, 67 · Head = 53)', { anchor: 'middle', size: 12.5, bold: true });
  var algos = [
    ['FCFS', 640, '53→98→183→37→122→14→124→65→67', HI],
    ['C-SCAN (→199, incl. jump)', 382, '53→65→…→183→199→0→14→37', DIM],
    ['C-LOOK (→199, incl. jump)', 322, '53→65→…→183→14→37', DIM],
    ['SSTF', 236, '53→65→67→37→14→98→122→124→183', OK],
    ['SCAN (→0 first)', 236, '53→37→14→0→65→67→98→122→124→183', OK],
    ['LOOK (→0 first)', 208, '53→37→14→65→67→98→122→124→183', OK]
  ];
  var maxVal = 640, barX = 186, maxW = 415;
  algos.forEach(function (a, i) {
    var y = 40 + i * 31;
    var w = Math.round((a[1] / maxVal) * maxW);
    o += t(178, y + 17, a[0], { anchor: 'end', size: 11, bold: true });
    o += rect(barX, y + 2, w, 22, a[3], 4, i === 0 ? ACC : 'var(--line)');
    o += t(barX + w + 8, y + 17, a[1] + ' cyl', { size: 11, bold: true, fill: i === 5 ? ACC : 'var(--ink)' });
  });
  o += t(340, 238, 'Note: C-SCAN without return jump = 183 cyl; C-LOOK without return jump = 153 cyl. Lower cylinders = less seek time.', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* SVG 5: RAID 0 vs RAID 1 vs RAID 5 Layout */
var raidSvg = (function () {
  var o = '<svg viewBox="0 0 680 235" role="img" aria-label="Comparison of RAID 0 striping with no redundancy across two disks, RAID 1 mirroring duplicating every block across two disks, and RAID 5 block-level striping with rotating distributed parity across three disks." style="' + S + ';max-width:680px;width:100%">';
  /* RAID 0 */
  o += rect(12, 14, 188, 206, 'var(--surface)', 8) + t(106, 34, 'RAID 0 (Striping)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(106, 50, 'Usable: N · Faults: 0', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  ['Disk 0', 'Disk 1'].forEach(function (d, i) {
    var x = 28 + i * 84;
    o += t(x + 36, 70, d, { anchor: 'middle', size: 10.5, bold: true });
    ['A' + (i + 1), 'A' + (i + 3), 'A' + (i + 5)].forEach(function (blk, j) {
      o += rect(x, 78 + j * 40, 72, 32, HI, 4) + t(x + 36, 98 + j * 40, blk, { anchor: 'middle', size: 11, bold: true });
    });
  });
  /* RAID 1 */
  o += rect(214, 14, 188, 206, 'var(--surface)', 8) + t(308, 34, 'RAID 1 (Mirroring)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(308, 50, 'Usable: N/2 · Faults: 1/pair', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  ['Disk 0', 'Disk 1'].forEach(function (d, i) {
    var x = 230 + i * 84;
    o += t(x + 36, 70, d, { anchor: 'middle', size: 10.5, bold: true });
    ['A1', 'A2', 'A3'].forEach(function (blk, j) {
      o += rect(x, 78 + j * 40, 72, 32, OK, 4) + t(x + 36, 98 + j * 40, blk, { anchor: 'middle', size: 11, bold: true });
    });
  });
  /* RAID 5 */
  o += rect(416, 14, 252, 206, 'var(--surface)', 8) + t(542, 34, 'RAID 5 (Distributed Parity)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(542, 50, 'Usable: N − 1 (min 3) · Faults: 1', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  var r5 = [
    ['A1', 'A2', 'P(A)'],
    ['B1', 'P(B)', 'B2'],
    ['P(C)', 'C1', 'C2']
  ];
  ['Disk 0', 'Disk 1', 'Disk 2'].forEach(function (d, c) {
    var x = 430 + c * 78;
    o += t(x + 33, 70, d, { anchor: 'middle', size: 10.5, bold: true });
    for (var r = 0; r < 3; r++) {
      var val = r5[r][c];
      var isP = val.indexOf('P(') === 0;
      o += rect(x, 78 + r * 40, 66, 32, isP ? DIM : OK, 4, isP ? ACC : 'var(--line)');
      o += t(x + 33, 98 + r * 40, val, { anchor: 'middle', size: 10.5, bold: true, fill: isP ? ACC : 'var(--ink)' });
    }
  });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-os-intro-storage',
  title: 'Operating System Fundamentals, File Systems, Disk Scheduling, RAID and Linux Basics',
  kind: 'full',
  verifiedNote: 'All definitions, formulas, and worked numericals follow Silberschatz, Galvin & Gagne (Operating System Concepts, 10th ed.), Andrew S. Tanenbaum (Modern Operating Systems, 4th ed.), Remzi & Andrea Arpaci-Dusseau (OSTEP), and NCERT Class 11/12 Computer Science. Every calculation (inode max file size, bitmap size, rotational latency, FCFS/SSTF/SCAN/C-SCAN/LOOK/C-LOOK head movement, RAID capacity and XOR parity) has been independently verified. Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, exam-ready chapter uniting OS.1 (Operating System Fundamentals) and OS.5 (Storage, File Systems, Disk Scheduling, RAID and Linux/Windows Essentials). It builds from first principles—what an OS does, how the kernel and shell cooperate through dual-mode system calls, how OS types and architectures differ, and how a computer boots—before mastering file concepts, directories, hard vs symbolic links, contiguous/linked/indexed allocation, Unix inode sizing, free-space management, magnetic disk geometry, all six disk scheduling algorithms, RAID levels 0 through 10, and essential Linux commands.',
    why: 'Operating Systems is one of the highest-weightage core subjects in Bihar STET Paper II (Computer Science) and BPSC TRE Higher Secondary Computer Science. Questions on Kernel vs Shell, system calls, OS types, booting order, Unix inode capacity, disk scheduling head movement, RAID fault tolerance, and Linux commands appear in virtually every exam paper—and every single numerical follows a clean, repeatable formula.',
    outcomes: [
      'Explain the core functions and services of an OS, distinguish the Kernel from the Shell, and trace dual-mode system call execution (user mode to kernel mode trap and return).',
      'Classify and compare Batch, Spooling, Multiprogramming, Multitasking/Time-sharing, Multiprocessing, Hard vs Soft Real-Time, Distributed and Embedded operating systems.',
      'Contrast Monolithic, Microkernel, Layered and Hybrid OS architectures and trace every stage of the booting sequence from Power-On and BIOS/UEFI POST through GRUB to login.',
      'Differentiate sequential, direct and indexed file access methods, compare all five directory structures, and predict exact behaviour of hard links vs symbolic (soft) links.',
      'Compare Contiguous, Linked (FAT) and Indexed file allocation and compute exact maximum file sizes for Unix inodes with direct, single, double and triple indirect pointers.',
      'Calculate free-space bitmap size and first-free-block offsets, compute disk seek, rotational latency and transfer times, and solve FCFS, SSTF, SCAN, C-SCAN, LOOK and C-LOOK head-movement numericals.',
      'Evaluate RAID 0, 1, 2, 3, 4, 5, 6 and 10 for usable capacity, storage efficiency, fault tolerance and XOR parity recovery, and use essential Linux directory paths, permissions (chmod) and CLI commands.'
    ],
    prereq: [
      'Basic computer organisation (CPU, RAM, secondary storage, registers, interrupts)',
      'Binary arithmetic, powers of 2 (KB = 2^{10}, MB = 2^{20}, GB = 2^{30}, TB = 2^{40}) and bitwise XOR'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. What an OS is, functions, services, Kernel vs Shell, and System Calls',
      level: 1,
      blocks: [
        { t: 'p', text: 'An **Operating System (OS)** is the foundational system software that sits directly between the bare computer hardware (CPU, RAM, disk drives, network cards, printers) and the user or application programs. Without an OS, every programmer would have to write raw assembly instructions just to spin a disk platter, read a keyboard scan code, or light up pixels on a monitor. The OS hides those hardware quirks behind clean abstractions—processes, virtual memory, files, and sockets—while acting as a **resource allocator** and **control program**.' },
        { t: 'p', text: 'Every operating system pursues two primary goals: **convenience** (making the computer easy and productive for humans and programmers to use) and **efficiency** (keeping expensive hardware like CPUs and disks busy rather than idle). Secondary goals include the **ability to evolve** (supporting new hardware drivers and security patches without rewriting existing applications) and **fairness and protection** (preventing one buggy or malicious program from crashing the system or reading another user’s private data).' },
        { t: 'callout', kind: 'analogy', title: 'The OS as a government and restaurant manager', text: 'Just like a government does no productive farming or manufacturing itself—instead providing roads, law, courts and electricity so citizens can work—an OS does no useful end-user work on its own. It creates the safe, organised environment where browsers, compilers and databases run without colliding.' },
        { t: 'h', text: 'Core functions and services of an Operating System' },
        { t: 'list', items: [
          '**Process management:** Creating and terminating processes, scheduling CPU time across competing programs, handling process synchronisation, inter-process communication (IPC) and deadlock avoidance or recovery.',
          '**Main memory management:** Tracking which parts of RAM are occupied and by whom, allocating and freeing memory as processes start and exit, and implementing virtual memory (paging and segmentation).',
          '**File and secondary-storage management:** Creating, reading, writing and deleting files and directories, mapping logical files onto physical disk blocks, managing free space, and scheduling disk arm movements.',
          '**I/O device management:** Managing device drivers, buffering, caching and spooling so fast CPUs and slow peripherals (printers, keyboards, disks) work smoothly together.',
          '**Security and protection:** Controlling access to resources via user authentication (passwords, tokens), access-control lists, file permissions and memory isolation between processes.',
          '**User Interface (UI) and system accounting:** Providing a Command-Line Interface (**CLI**), Graphical User Interface (**GUI**) or touch interface, plus logging resource usage and detecting hardware or software errors.'
        ] },
        { t: 'h', text: 'Kernel vs Shell: the two halves users confuse' },
        { t: 'p', text: 'Students frequently mix up the **Kernel** and the **Shell**. The **Kernel** is the privileged, resident core of the operating system that loads into RAM at boot and stays there until shutdown. It talks directly to hardware, schedules processes, manages memory pages and enforces security. The **Shell** is an ordinary user-space command interpreter (such as `bash` or `zsh` in Linux, or `cmd.exe` and PowerShell in Windows) that sits *outside* the kernel. The shell reads commands typed by the user, parses them, and invokes kernel services on the user’s behalf.' },
        { t: 'table', title: 'Kernel vs Shell comparison', head: ['Dimension', 'Kernel', 'Shell'], rows: [
          ['Role', 'Core of the OS; manages CPU, RAM, devices and security directly', 'User interface / command interpreter wrapping the kernel'],
          ['Privilege level', 'Runs in **Kernel Mode (Ring 0)** with full hardware access', 'Runs in **User Mode (Ring 3)** like any normal application'],
          ['Communication', 'Communicates directly with hardware via device drivers', 'Communicates with the kernel strictly via **system calls**'],
          ['Replaceability', 'One active kernel per running OS; crash causes kernel panic / BSOD', 'Easily swapped (`bash`, `zsh`, `fish`, `sh`); crash closes only that terminal'],
          ['Examples', 'Linux kernel (`vmlinuz`), Windows NT kernel (`ntoskrnl.exe`), XNU', 'Bourne Again Shell (`bash`), Z Shell (`zsh`), Windows `cmd.exe`, PowerShell']
        ] },
        { t: 'h', text: 'Dual-mode operation and System Calls' },
        { t: 'p', text: 'To stop an application from overwriting the OS or directly reading another user’s disk sectors, modern CPUs include a hardware **mode bit** with at least two states: **User Mode (mode bit = 1, Ring 3)** and **Kernel / Supervisor / Monitor Mode (mode bit = 0, Ring 0)**. Privileged instructions—such as disabling interrupts, switching the page table base register, modifying timer hardware, or executing raw I/O instructions—can execute *only* when the mode bit is `0`. If a user program attempts a privileged instruction in User Mode, the hardware immediately rejects it and traps to the OS.' },
        { t: 'p', text: 'A **System Call** is the controlled programmatic gateway through which a user-mode program requests a privileged service from the kernel. Programmers rarely invoke raw assembly trap instructions directly; instead they call high-level **API** functions (such as POSIX C library functions in Linux/macOS or Win32 API functions in Windows). The library wrapper places the system call number and arguments in CPU registers (or on the stack) and executes a software interrupt (**trap** / `syscall` / `int 0x80`). The CPU hardware flips the mode bit from `1` to `0`, jumps to the kernel’s **system call table**, validates all arguments, executes the requested kernel routine, resets the mode bit from `0` back to `1`, and returns the result to the user process.' },
        { t: 'svg', svg: syscallSvg, title: 'Dual-mode system call execution flow', caption: 'Every system call crosses the hardware protection boundary twice: User → Kernel via a software trap (1 → 0) and Kernel → User on return (0 → 1).' },
        { t: 'table', title: 'Essential POSIX / Unix system calls for exams', head: ['Category', 'System calls', 'Exact purpose'], rows: [
          ['Process control', '`fork()`, `exec()`, `wait()`, `exit()`', '`fork()` duplicates the calling process (returns `0` to child, child PID to parent); `exec()` replaces the process image with a new program; `wait()` pauses parent until child finishes; `exit()` terminates process'],
          ['File management', '`open()`, `read()`, `write()`, `close()`, `lseek()`', 'Open a file descriptor, transfer bytes between file and user buffer, move the file offset pointer, release descriptor'],
          ['Device management', '`ioctl()`, `read()`, `write()`', 'Configure device parameters and read/write device buffers (Unix treats devices as special files under `/dev`)'],
          ['Information maintenance', '`getpid()`, `alarm()`, `time()`, `stat()`', 'Query process ID, set timers, read system clock or file metadata'],
          ['Communication (IPC)', '`pipe()`, `shmget()`, `mmap()`, `socket()`', 'Create pipes, shared memory segments or network sockets for inter-process communication'],
          ['Protection', '`chmod()`, `chown()`, `umask()`', 'Change file permissions, file ownership or default permission mask']
        ] },
        { t: 'callout', kind: 'trap', title: 'Library function vs System call', text: 'Not every C library function is a system call! `printf()` is a **library function** (in `stdio.h`) that formats text in user space and internally calls the `write()` **system call**. Similarly, `strlen()` and `sqrt()` run 100% in User Mode with **zero** system calls.' },
        { t: 'example', n: '1.1', level: 1, title: 'Counting processes created by consecutive fork() calls', problem: 'A C program executes three consecutive `fork()` system calls with no conditionals: `fork(); fork(); fork();`. How many total processes exist after the third call, and how many new child processes were created?', recognise: 'Each unconditional `fork()` doubles the number of running processes.', method: 'Total processes = 2^{n}; child processes = 2^{n} − 1 (excluding the original parent).', steps: [
          'Initially there is 1 parent process.',
          'After 1st `fork()`: 2^{1} = 2 processes.',
          'After 2nd `fork()`: 2^{2} = 4 processes.',
          'After 3rd `fork()`: 2^{3} = 8 total processes.',
          'Subtract the 1 original parent process: 8 − 1 = 7 newly created child processes.'
        ], answer: '8 total processes (1 original parent + 7 new child processes).', verify: 'For n = 3, 2^{3} = 8 and 2^{3} − 1 = 7.' },
        { t: 'example', n: '1.2', level: 1, title: 'Counting mode switches across a file-copy loop', problem: 'A user program copies a small file by calling `open()` twice (source and destination), `read()` once, `write()` once, and `close()` twice. Assuming no hardware interrupts occur, how many User ↔ Kernel mode transitions happen?', recognise: 'Each system call causes 1 User→Kernel trap and 1 Kernel→User return = 2 mode switches.', method: 'Count total system calls and multiply by 2.', steps: [
          'Total system calls = 2 (`open`) + 1 (`read`) + 1 (`write`) + 2 (`close`) = 6 system calls.',
          'Each system call switches mode bit 1 → 0 on entry and 0 → 1 on exit (2 transitions per call).',
          'Total mode transitions = 6 × 2 = 12 transitions (6 traps into kernel mode, 6 returns to user mode).'
        ], answer: '12 mode transitions (6 User→Kernel and 6 Kernel→User).', verify: '6 calls × 2 transitions/call = 12.' },
        { t: 'hinglish', text: '**Hinglish recap:** OS hardware aur user ke beech ka bridge hai. **Kernel** OS ka asli dil hai jo Kernel Mode (mode bit = 0) mein hardware control karta hai, jabki **Shell** sirf ek user-mode command interpreter (`bash`, `cmd`) hai. Jab bhi koi app file kholna ya process banana chahti hai, woh **System Call** (`fork`, `exec`, `open`, `read`, `write`) ke zariye **trap** maarkar Kernel Mode mein jaati hai.' }
      ]
    },
    {
      id: 't2',
      title: '2. Types of Operating Systems: Batch, Spooling, Multiprogramming, Time-sharing, RTOS and more',
      level: 1,
      blocks: [
        { t: 'p', text: 'Operating systems evolved over seven decades to solve one recurring bottleneck: **CPUs became thousands of times faster than mechanical I/O devices**. Every major OS type in the syllabus represents a concrete engineering leap designed to stop the CPU from sitting idle—or to meet a new real-world requirement such as interactive response, strict deadlines, or multi-machine scaling.' },
        { t: 'h', text: '1. Batch Operating System and Spooling' },
        { t: 'p', text: 'In early **Batch OS** (1950s–60s), users never interacted directly with the computer. They punched programs onto cards and handed them to an operator, who grouped jobs with similar requirements (e.g., all FORTRAN jobs) into a **batch** and fed them sequentially. While a job ran, there was zero user interaction; if a job paused for slow card-reader or tape I/O, the expensive CPU sat completely idle.' },
        { t: 'p', text: '**SPOOLing (Simultaneous Peripheral Operations On-Line)** solved slow-peripheral delays by using the magnetic **disk** as a huge high-speed buffer between the CPU and slow I/O devices. Instead of waiting for a slow printer to finish printing page by page, the CPU dumps output rapidly onto a disk spool queue and immediately moves on to the next job, while a background spooler feeds the printer at its own pace. Spooling overlaps the I/O of one job with the CPU computation of another.' },
        { t: 'h', text: '2. Multiprogramming vs Multitasking (Time-Sharing)' },
        { t: 'p', text: 'A **Multiprogramming OS** keeps **multiple jobs in main memory (RAM) simultaneously**. Whenever the currently running job blocks for an I/O operation (such as reading from disk), the OS immediately switches the CPU to another ready job in RAM. Its sole primary objective is to **maximise CPU utilisation**—never letting the CPU sit idle as long as at least one job is ready. Classic multiprogramming is typically **non-preemptive** for CPU bursts: a running job keeps the CPU until it finishes or waits for I/O.' },
        { t: 'p', text: 'A **Multitasking (or Time-Sharing) OS** is the logical interactive extension of multiprogramming. Here, the CPU switches rapidly among multiple jobs using a fixed tiny **time quantum (time slice)**—typically `10–100 ms`—via **preemptive** timer interrupts. Switching happens so fast that every user feels they have the entire machine to themselves. While multiprogramming maximises **CPU utilisation**, time-sharing minimises **response time**.' },
        { t: 'h', text: '3. Multiprocessing, Real-Time (RTOS), Distributed and Embedded OS' },
        { t: 'list', items: [
          '**Multiprocessing OS:** Uses **two or more physical CPUs (or cores)** sharing a common clock, bus and main memory to achieve **true parallelism** (executing multiple instructions at the exact same instant). Comes in two flavours: **SMP (Symmetric Multiprocessing)** where every CPU runs an identical copy of the OS and shares the ready queue (used by Linux, Windows, macOS), and **AMP (Asymmetric Multiprocessing)** where a single boss CPU assigns tasks to worker CPUs.',
          '**Real-Time Operating System (RTOS):** Built for systems with strict **time deadlines** where a late answer is a wrong answer. **Hard RTOS** (flight control, pacemakers, missile guidance, airbag triggers, VxWorks, QNX) guarantees deadlines with zero tolerance—missing even one deadline causes catastrophic failure, and virtual memory/secondary storage delays are avoided. **Soft RTOS** (live video streaming, VoIP, online gaming) prioritises critical tasks but tolerates occasional deadline misses with degraded quality rather than system failure.',
          '**Distributed OS:** Manages a collection of physically separate, independent computers connected over a network and makes them appear to users as a **single coherent system** (single-system image), enabling transparent resource sharing, load balancing and fault tolerance (e.g., Amoeba, LOCUS, Plan 9). Contrast this with a **Network OS**, where users remain explicitly aware of remote machines and manually log in or copy files.',
          '**Embedded OS:** Compact, lightweight, ROM/flash-resident OS tailored to dedicated hardware with tight RAM, power and storage constraints—such as smartwatches, microwave controllers, routers, IoT sensors and car infotainment units (e.g., FreeRTOS, Embedded Linux, ThreadX).'
        ] },
        { t: 'table', title: 'Master comparison of Operating System types', head: ['OS Type', 'Primary goal', 'Key mechanism', 'Preemptive?', 'Classic examples'], rows: [
          ['Batch OS', 'Automate job setup without human intervention', 'Operator groups similar jobs sequentially', 'No', 'IBM IBSYS, payroll/bank statement batches'],
          ['Multiprogramming', 'Maximise **CPU utilisation**', 'Multiple jobs in RAM; switch on I/O wait', 'No (I/O-driven)', 'Early IBM OS/360, mainframe batch monitors'],
          ['Multitasking / Time-sharing', 'Minimise **response time** for interactive users', 'Rapid CPU switching via fixed time quantum', 'Yes (timer)', 'Unix, Linux, Windows, macOS'],
          ['Multiprocessing', 'True hardware **parallelism** & throughput', 'Multiple CPUs/cores sharing RAM (SMP/AMP)', 'Yes', 'Modern multicore Linux, Windows Server'],
          ['Hard RTOS', 'Deterministic **strict deadlines** (zero misses)', 'Priority-based deterministic scheduling, minimal latency', 'Yes (strict priority)', 'VxWorks, QNX, RTLinux (avionics, pacemakers)'],
          ['Soft RTOS', 'Fast response for time-sensitive tasks', 'High priority for real-time tasks; occasional miss OK', 'Yes', 'Multimedia streaming, Linux with RT patches'],
          ['Distributed OS', 'Single-system image across networked nodes', 'Message passing, transparent resource sharing', 'Yes', 'Amoeba, Plan 9, LOCUS'],
          ['Embedded OS', 'Reliability under tight RAM/power limits', 'Small footprint, flash/ROM boot, dedicated drivers', 'Usually yes', 'FreeRTOS, Embedded Linux, Zephyr']
        ] },
        { t: 'formula', name: 'Multiprogramming CPU Utilisation Model', html: 'CPU Utilisation = 1 − p^{n}', vars: [['p', 'fraction of time each process spends waiting for I/O (0 ≤ p ≤ 1)'], ['n', 'degree of multiprogramming (number of processes in RAM)'], ['p^{n}', 'probability that all n processes are waiting for I/O simultaneously']] },
        { t: 'callout', kind: 'trap', title: 'Multiprogramming vs Multitasking vs Multiprocessing', text: 'Exams love testing this trio. **Multiprogramming** = 1 CPU, multiple jobs in RAM, switch on I/O wait (goal: CPU utilisation). **Multitasking** = 1 CPU, rapid time-slicing (goal: user responsiveness). **Multiprocessing** = **2+ physical CPUs** running instructions truly in parallel.' },
        { t: 'example', n: '2.1', level: 2, title: 'CPU utilisation in a multiprogramming system', problem: 'In a multiprogramming OS, each process spends 80% of its time waiting for I/O. If 4 processes are kept in main memory simultaneously, what is the expected CPU utilisation?', recognise: 'Given I/O wait fraction p = 0.8 and degree of multiprogramming n = 4 → use CPU Utilisation = 1 − p^{n}.', method: 'Compute p^{4} (probability all 4 wait for I/O), then subtract from 1.', steps: [
          'Convert percentage to decimal: p = 80% = 0.8.',
          'Probability all 4 processes are simultaneously blocked on I/O: p^{4} = (0.8)^{4} = 0.8 × 0.8 × 0.8 × 0.8 = 0.4096.',
          'CPU utilisation = 1 − 0.4096 = 0.5904 = 59.04%.'
        ], answer: '59.04% CPU utilisation.', verify: 'With only 1 process, utilisation would be 1 − 0.8 = 20%; multiprogramming nearly triples it to 59.04%.' },
        { t: 'example', n: '2.2', level: 2, title: 'Worst-case wait time in a time-sharing OS', problem: 'A time-sharing OS serves 20 interactive users with a time quantum of 10 ms and a context-switch overhead of 1 ms. What is the maximum wait time between the end of one turn and the start of the next turn for a given user?', recognise: 'Before the same user runs again, the other 19 users each get 10 ms, plus 20 context switches occur.', method: 'Wait time = (N − 1) × q + N × s.', steps: [
          'Number of other users = 20 − 1 = 19.',
          'Execution time of other 19 users = 19 × 10 ms = 190 ms.',
          'Context switches required (leaving user 1, between the 19 others, and returning to user 1) = 20 switches × 1 ms = 20 ms.',
          'Maximum wait time = 190 + 20 = 210 ms (full cycle time = 210 + 10 = 220 ms).'
        ], answer: '210 ms maximum wait time (220 ms full cycle).', verify: '20 users × (10 + 1) ms = 220 ms full cycle; subtracting the user’s own 10 ms burst leaves 210 ms.' },
        { t: 'hinglish', text: '**Hinglish recap:** **SPOOLing** slow printer/I/O ke liye disk ko buffer banata hai. **Multiprogramming** ka aim CPU ko busy rakhna hai (`1 − p^n`), **Time-sharing** ka aim har user ko tez response dena hai (time slice), **Multiprocessing** mein ek se zyada physical CPU hote hain, aur **Hard RTOS** mein deadline miss hona bilkul mana hai (pacemaker, flight control).' }
      ]
    },
    {
      id: 't3',
      title: '3. OS Structures (Monolithic, Microkernel, Layered, Hybrid) and the Booting Sequence',
      level: 2,
      blocks: [
        { t: 'p', text: 'An operating system is a massive piece of software—the Linux kernel alone contains tens of millions of lines of C code. How that code is organised internally determines how fast system calls run, how easily new features can be added, and whether a buggy printer driver crashes the whole computer. Four classic **OS kernel architectures** dominate textbooks and Bihar STET/TRE exams.' },
        { t: 'h', text: 'The four classic OS architectures' },
        { t: 'list', items: [
          '**Monolithic Kernel:** All core OS services—process scheduling, virtual memory, file systems, networking stack and device drivers—run together inside a **single shared Kernel Mode address space**. Because components communicate via direct C function calls rather than message passing, monolithic kernels deliver **maximum performance**. The downside is lower fault isolation: a bug in a single device driver can panic the entire kernel. Modern monolithic kernels like **Linux** and traditional **Unix** mitigate maintenance issues using **Loadable Kernel Modules (LKMs)** that can be inserted or removed at runtime without rebooting.',
          '**Microkernel:** Strips the kernel down to the bare minimum—typically just **IPC (message passing)**, basic CPU scheduling and low-level memory management. File systems, device drivers and network stacks are pushed out into **User Mode servers**. If a sound driver crashes, only that user-space server restarts; the kernel keeps running! This yields superior **reliability, security and modularity**, at the cost of extra **IPC and context-switch overhead** (e.g., **Mach**, **QNX**, **MINIX 3**, **L4**).',
          '**Layered Architecture:** Divides the OS into a strict vertical stack of concentric layers from Layer `0` (hardware) up to Layer `N` (user interface). Each layer uses *only* the services of the layer immediately beneath it. Debugging and verification are clean because each layer is tested independently, but defining strict non-circular layer boundaries is hard (e.g., does virtual memory need the disk driver or does the disk driver need memory?) and crossing multiple layers adds call overhead (e.g., **THE operating system**, **MULTICS**).',
          '**Hybrid Kernel:** Combines the speed of monolithic design with the modularity of microkernels. Performance-critical services (scheduling, memory, key drivers) run inside kernel space, while certain subsystems remain modular or user-space. Both **Windows NT (Windows 10/11)** and **macOS (XNU = Mach microkernel + BSD subsystem)** are classic hybrid kernels.'
        ] },
        { t: 'table', title: 'Comparison of OS kernel architectures', head: ['Architecture', 'Where services run', 'Speed', 'Fault isolation', 'Examples'], rows: [
          ['Monolithic', 'All OS services in Kernel Mode', 'Highest (direct calls)', 'Low (driver bug crashes OS)', 'Linux, traditional Unix, FreeBSD'],
          ['Microkernel', 'Minimal core in Kernel; drivers/FS in User Mode', 'Lower (IPC overhead)', 'Highest (isolated user servers)', 'Mach, QNX, MINIX 3, L4'],
          ['Layered', 'Strict hierarchy of layers `0` to `N`', 'Moderate (layer hops)', 'Good (modular debugging)', 'THE OS, MULTICS'],
          ['Hybrid', 'Critical services in Kernel + modular subsystems', 'High', 'Moderate to high', 'Windows NT/10/11, macOS (XNU)']
        ] },
        { t: 'h', text: 'The complete Booting Sequence (Bootstrap process)' },
        { t: 'p', text: 'When a computer is powered off, RAM is completely empty and volatile—so how can the CPU load the operating system from disk if the OS itself is what knows how to read the disk? This chicken-and-egg puzzle is solved by **bootstrapping** (pulling oneself up by one’s bootstraps): a tiny immutable firmware program stored in non-volatile **ROM / Flash memory** starts the chain and hands off to progressively smarter loaders.' },
        { t: 'svg', svg: bootSvg, title: 'Six-stage OS booting pipeline', caption: 'Control passes cleanly from hardware reset → firmware (BIOS/UEFI) → POST → Bootloader (MBR/GPT, GRUB) → Kernel init (PID 1) → Login shell.' },
        { t: 'list', items: [
          '**Step 1 — Power-On Reset:** Pressing the power button stabilises voltage via the Power Supply Unit (PSU). The CPU clears its registers and sets the Program Counter (PC) to a hardcoded reset vector address pointing into motherboard **ROM/Flash**.',
          '**Step 2 — BIOS or UEFI Firmware:** Legacy motherboards run **BIOS (Basic Input/Output System)** in 16-bit real mode; modern PCs run **UEFI (Unified Extensible Firmware Interface)** in 32/64-bit mode with mouse/GUI support, Secure Boot (cryptographic signature verification against rootkits), and support for disks larger than `2 TB`.',
          '**Step 3 — POST (Power-On Self-Test):** Firmware tests essential hardware—CPU, RAM, graphics adapter, keyboard and storage controllers. If a critical fault occurs (like missing RAM), the motherboard emits **beep codes** or diagnostic LEDs and halts.',
          '**Step 4 — Bootloader (MBR / GPT → GRUB / Windows Boot Manager):** Firmware scans the configured boot order (SSD, USB, network). On legacy BIOS disks, it reads the first 512-byte sector called the **MBR (Master Boot Record)**—containing 446 bytes of boot code, a 64-byte partition table (max 4 primary partitions, max `2 TB` disk), and the 2-byte signature `0x55AA`. On modern UEFI disks, it reads the **GPT (GUID Partition Table)** (up to 128 partitions, disks up to `9.4 ZB`) and launches an `.efi` bootloader from the EFI System Partition (such as **GRUB2** on Linux or `bootmgfw.efi` on Windows).',
          '**Step 5 — Kernel Initialisation:** The bootloader loads the compressed OS kernel image (e.g., `vmlinuz`) and initial RAM disk (`initramfs`) into RAM and transfers CPU control. The kernel sets up memory management, mounts the root filesystem (`/`), probes hardware drivers, and spawns the very first user-space process with **PID 1** (`init` or `systemd` on Linux).',
          '**Step 6 — Services and Login:** PID 1 starts background daemons (networking, logging, display manager) and finally presents the graphical login screen or command-line shell prompt.'
        ] },
        { t: 'callout', kind: 'exam', title: 'Cold Boot vs Warm Boot & MBR vs GPT', text: '**Cold Boot (Hard Boot)** starts from a completely powered-off state and runs full hardware initialisation + POST. **Warm Boot (Soft Boot)** restarts an already powered-on machine (e.g., `reboot` or Restart) without cutting power. Remember: **MBR** = 512 bytes, max 4 primary partitions, max `2 TB`; **GPT** = UEFI standard, supports >`2 TB` and 128 partitions.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Monolithic** (Linux) sab kuch kernel mein rakhta hai—sabse tez, par ek driver crash poora system gira sakta hai. **Microkernel** (QNX/Mach) drivers ko user mode mein rakhta hai—zyada safe, par message passing se thoda slow. **Hybrid** (Windows/macOS) dono ka mix hai. Booting order rat lo: **Power-On → BIOS/UEFI → POST → MBR/GPT Bootloader (GRUB) → Kernel + PID 1 (`init`/`systemd`) → Login**.' }
      ]
    },
    {
      id: 't4',
      title: '4. File Concepts, Access Methods and Directory Structures (Hard vs Symbolic Links)',
      level: 1,
      blocks: [
        { t: 'p', text: 'A **file** is a named collection of related information recorded on secondary storage (HDD, SSD, USB, optical media). From the user’s viewpoint, a file is the smallest logical unit of persistent storage: data cannot be written to secondary storage unless it lives inside a file. The operating system abstracts away physical platters, cylinders and flash pages, presenting a clean byte stream or structured sequence of records.' },
        { t: 'h', text: 'File attributes and core operations' },
        { t: 'p', text: 'Every file carries metadata called **file attributes**, stored in directory entries or inodes rather than inside the file’s own data blocks: **Name** (human-readable string), **Identifier** (unique numeric tag like a Unix inode number), **Type** (executable, text, binary, directory), **Location** (pointer to device and starting block/index), **Size** (current bytes or blocks), **Protection** (who can read, write or execute), and **Time, date and user ID** (creation, last modification, last access timestamps for security and backups).' },
        { t: 'p', text: 'The OS supports six core **file operations**: `create` (allocate space and add a directory entry), `write` (write bytes at the current write pointer), `read` (read bytes at the current read pointer), `reposition` / `seek` (`lseek`, moving the file-position pointer without actual I/O), `delete` (free disk blocks and remove directory entry), and `truncate` (erase contents to size `0` while keeping attributes and directory entry intact). To avoid searching directories on every read/write, an OS maintains a **system-wide open-file table** (holding disk location, file size and open count) and a **per-process open-file table** (holding each process’s independent current file pointer and access rights).' },
        { t: 'h', text: 'File Access Methods: Sequential, Direct and Indexed' },
        { t: 'table', title: 'Comparison of the three file access methods', head: ['Access method', 'How records are read/written', 'Best suited for', 'Key limitation'], rows: [
          ['Sequential access', 'Processed in strict order one record after another (`read_next`, `write_next`, `rewind`)', 'Magnetic tapes, log files, compilers, text editors', 'Cannot jump directly to record `k` without scanning `1..k−1`'],
          ['Direct (Random) access', 'File viewed as numbered fixed-length blocks/records; jump straight to block `n` (`read(n)`, `write(n)`)', 'Databases, airline reservation, random disk lookups', 'Requires knowing the logical block/record number'],
          ['Indexed access', 'Builds a small **index** mapping keys to block pointers; search index (e.g., binary search / B+ tree), then direct-access the block', 'Large searchable databases (student roll numbers, banking)', 'Extra storage and update overhead to maintain the index']
        ] },
        { t: 'h', text: 'Directory Structures: Single-level to General-graph' },
        { t: 'p', text: 'Disks hold millions of files, so file systems organise them using **directories** (folders)—special files that map human-readable filenames to internal file metadata (such as inode numbers). Textbooks classify directory designs into five increasingly capable structures:' },
        { t: 'list', items: [
          '**Single-Level Directory:** All files for all users sit in one flat directory. Simple to implement, but causes severe **naming collisions** (two users cannot both name a file `notes.txt`) and offers zero grouping.',
          '**Two-Level Directory:** Gives each user a private **User File Directory (UFD)** beneath a single **Master File Directory (MFD)**. Solves name collisions across users and isolates user spaces, but still does not let a single user create subdirectories to group their own projects, and sharing files between users is awkward.',
          '**Tree-Structured Directory:** Generalises the two-level model into an arbitrary hierarchy of subdirectories rooted at `/` (Linux) or `C:\\` (Windows). Supports **absolute paths** (starting from root, e.g., `/home/aryan/os.pdf`) and **relative paths** (starting from the current working directory, e.g., `./os.pdf` or `../notes.txt`). Allows clean grouping and efficient search, but forbids direct file sharing across branches (every file has exactly one parent).',
          '**Acyclic-Graph Directory:** Extends the tree by allowing **shared files and subdirectories** to appear in multiple directories simultaneously without creating cycles. Implemented in Unix/Linux using **links**—either **Hard Links** or **Symbolic (Soft) Links**. Must carefully handle deletion (using reference counts) so shared data is not destroyed prematurely.',
          '**General-Graph Directory:** Permits **cycles** (a subdirectory can link back to an ancestor directory). While maximally flexible, traversing the directory can fall into **infinite loops** unless the OS caps search depth or marks visited nodes, and simple reference counting fails to reclaim self-referencing cycles—requiring expensive **garbage collection**.'
        ] },
        { t: 'h', text: 'Hard Link vs Symbolic (Soft) Link — exam favourite' },
        { t: 'table', title: 'Hard Link vs Symbolic (Soft) Link in Unix/Linux', head: ['Property', 'Hard Link (`ln target link`)', 'Symbolic / Soft Link (`ln -s target link`)'], rows: [
          ['What it stores', 'A new directory entry pointing to the **exact same inode number**', 'A **separate new inode** whose data is the **text path** of the target'],
          ['Link count of target inode', 'Increments by `+1`', 'Unchanged'],
          ['If original file is deleted', 'Data **survives**! Link stays 100% valid until link count drops to `0`', 'Becomes a **dangling / broken link** (target path no longer exists)'],
          ['Cross different filesystems/partitions?', '**No** (inode numbers are unique only within one filesystem)', '**Yes** (stores a path string, so it crosses partitions freely)'],
          ['Can link to directories?', 'Disallowed for normal users (prevents cycles in filesystem)', '**Yes** (standard way to alias directories)']
        ] },
        { t: 'example', n: '4.1', level: 2, title: 'Tracing inode link count for hard vs symbolic links', problem: 'A newly created file `report.pdf` has inode `#5080` and link count `1`. You run `ln report.pdf copy_h.pdf` (hard link) and `ln -s report.pdf copy_s.pdf` (symbolic link). Then you delete `report.pdf`. State the link count at each step and whether `copy_h.pdf` and `copy_s.pdf` can still be read.', recognise: 'Hard link shares inode `#5080` and increments its link count; symlink gets a brand-new inode storing the string `"report.pdf"`.', method: 'Track inode `#5080` link count after each command.', steps: [
          'Initially: `report.pdf` → inode `#5080`, link count = `1`.',
          'After `ln report.pdf copy_h.pdf`: `copy_h.pdf` also points to inode `#5080`; link count rises to `2`.',
          'After `ln -s report.pdf copy_s.pdf`: `copy_s.pdf` gets a new inode (e.g., `#5081`) containing `"report.pdf"`; inode `#5080` link count stays `2`.',
          'After deleting `report.pdf`: directory entry `report.pdf` is removed; inode `#5080` link count drops from `2` to `1`. Since link count > `0`, the data blocks are NOT freed.',
          'Reading `copy_h.pdf` succeeds normally. Reading `copy_s.pdf` fails with "No such file or directory" (dangling symlink).'
        ], answer: 'Final link count of inode `#5080` is `1`; `copy_h.pdf` remains readable while `copy_s.pdf` breaks.', verify: 'Disk blocks are freed only when both link count = 0 and no process holds the file open.' },
        { t: 'hinglish', text: '**Hinglish recap:** Directory types mein **Tree** sabse aam hai (absolute vs relative path), par file share karne ke liye **Acyclic-Graph** chahiye. **Hard link** same inode share karta hai (original delete hone par bhi data bacha rehta hai); **Soft/Symbolic link** ek shortcut hai jiska alag inode hota hai (original delete hote hi link toot jaata hai).' }
      ]
    },
    {
      id: 't5',
      title: '5. File Allocation Methods: Contiguous, Linked (FAT), Indexed and Unix Inodes',
      level: 2,
      blocks: [
        { t: 'p', text: 'Once a file system decides how to name and organise files in directories, it must solve a physical storage problem: **how to map a file’s logical blocks onto physical disk blocks** so that disk space is used efficiently and files can be accessed quickly. Three classic allocation strategies—**Contiguous**, **Linked**, and **Indexed**—form the backbone of every real filesystem, culminating in the celebrated **Unix inode**.' },
        { t: 'h', text: '1. Contiguous Allocation' },
        { t: 'p', text: 'In **Contiguous Allocation**, every file occupies a set of **adjacent (consecutive) blocks** on disk. The directory entry needs only two numbers: the **starting block address (`start`)** and the **length (`L` blocks)**. If a file starts at block `19` and has length `6`, it occupies blocks `19, 20, 21, 22, 23, 24`. Both sequential and direct (random) access are blazingly fast: accessing block `i` of the file is simply `start + i` with a single disk seek.' },
        { t: 'p', text: 'However, contiguous allocation suffers from two major drawbacks: **external fragmentation** (as files are created and deleted, free space shatters into tiny scattered holes that may total plenty of space yet cannot fit a large new file, requiring expensive **compaction**) and **difficulty growing a file** (if the block immediately after the file is already occupied, the entire file must be copied to a larger contiguous hole). It works best for read-only media like **CD-ROMs / DVDs** where file sizes are fixed in advance.' },
        { t: 'h', text: '2. Linked Allocation and File Allocation Table (FAT)' },
        { t: 'p', text: 'In **Linked Allocation**, a file is a linked list of disk blocks scattered anywhere on the disk. The directory holds pointers to the **first** and **last** blocks, and each data block reserves a few bytes (e.g., `4 bytes`) for a pointer to the next block (with `-1` or `EOF` in the final block). **External fragmentation is completely eliminated**—any single free block can satisfy a request, and files can grow dynamically without ever being moved.' },
        { t: 'p', text: 'The drawbacks are equally clear: **no direct (random) access** (to reach block `500`, the disk head must sequentially read blocks `0` through `499`—500 disk seeks!), **pointer space overhead** inside every block, and **poor reliability** (a single corrupted pointer loses the entire remainder of the file). MS-DOS and USB flash drives (**FAT16 / FAT32**) fix random-access slowness with a **File Allocation Table (FAT)**: all block pointers are pulled out of the data blocks and packed into one dedicated table at the start of the partition. The FAT can be cached in RAM, allowing fast in-memory chain traversal without spinning the disk head.' },
        { t: 'h', text: '3. Indexed Allocation and the Unix Inode' },
        { t: 'p', text: 'In **Indexed Allocation**, all pointers to a file’s data blocks are gathered into one dedicated **index block**. The directory entry simply stores the address of that index block, and entry `i` of the index block points directly to the `i`-th data block of the file. This gives the best of both worlds: **fast direct (random) access** AND **zero external fragmentation**.' },
        { t: 'p', text: 'How big should the index block be? A tiny file wastes an entire index block, while a huge file may need more pointers than fit in a single block. **Unix / Linux filesystems (UFS, ext2, ext3)** solve this brilliantly using a **combined multi-level index scheme** inside each file’s **inode** (typically containing **12 direct pointers**, **1 single indirect**, **1 double indirect**, and **1 triple indirect pointer**):' },
        { t: 'svg', svg: inodeSvg, title: 'Unix inode multi-level pointer layout', caption: 'Small files (up to 12 blocks) need zero extra index-block reads; large files seamlessly expand through 1, 2 or 3 levels of indirection.' },
        { t: 'table', title: 'Comparison of Contiguous, Linked, FAT and Indexed allocation', head: ['Method', 'External frag?', 'Random access', 'File growth', 'Pointer overhead / key risk'], rows: [
          ['Contiguous', '**Yes** (needs compaction)', 'Fastest (`O(1)`)', 'Very hard', 'Minimal (start + length); used on CDs/DVDs'],
          ['Linked', '**No**', 'Very slow (`O(n)`)', 'Easy (any free block)', 'Pointer inside every block; 1 broken pointer breaks chain'],
          ['FAT (table-linked)', '**No**', 'Fast if FAT cached in RAM', 'Easy', 'FAT size grows with disk size; head still seeks for data'],
          ['Indexed / Unix Inode', '**No**', 'Fast (`O(1)` via 1–3 levels)', 'Easy up to max inode size', '1+ index blocks per file; scales cleanly to TB']
        ] },
        { t: 'formula', name: 'Unix Inode Maximum File Size', html: 'P = B / p &nbsp;&nbsp;|&nbsp;&nbsp; Max Size = (d + P + P^{2} + P^{3}) × B', vars: [['B', 'disk block size in bytes'], ['p', 'disk block pointer (address) size in bytes'], ['P', 'number of pointers fitting in one index block (floor(B / p))'], ['d', 'number of direct block pointers in the inode (commonly 10 or 12)']] },
        { t: 'callout', kind: 'shortcut', title: 'Powers-of-2 speed trick for inode numericals', text: 'Never multiply large decimals by hand! Express `B` and `p` as powers of 2: `1 KB = 2^{10}`, `4 KB = 2^{12}`, `1 MB = 2^{20}`, `1 GB = 2^{30}`, `1 TB = 2^{40}`. If `B = 4 KB = 2^{12}` and `p = 4 B = 2^{2}`, then `P = 2^{10}`, so `P^{3} × B = 2^{30} × 2^{12} = 2^{42} B = 4 TB` in 3 seconds!' },
        { t: 'example', n: '5.1', level: 3, title: 'Classic Unix inode maximum file size (4 KB block, 4 B pointer)', problem: 'A Unix filesystem uses a `4 KB` disk block size and `4-byte` block pointers. Each inode contains `12` direct pointers, `1` single indirect, `1` double indirect, and `1` triple indirect pointer. Calculate the maximum possible file size.', recognise: 'Inode max file size → find pointers per block P = B / p, then sum direct + single + double + triple indirect capacities.', method: 'Use powers of 2: 4 KB = 2^{12} B, 4 B = 2^{2} B.', steps: [
          'Pointers per index block: P = 4096 / 4 = 1024 = 2^{10}.',
          'Direct blocks: 12 × 4 KB = 48 KB.',
          'Single indirect: P × 4 KB = 2^{10} × 2^{12} B = 2^{22} B = 4 MB.',
          'Double indirect: P^{2} × 4 KB = 2^{20} × 2^{12} B = 2^{32} B = 4 GB.',
          'Triple indirect: P^{3} × 4 KB = 2^{30} × 2^{12} B = 2^{42} B = 4 TB.',
          'Total max file size = 4 TB + 4 GB + 4 MB + 48 KB ≈ 4.004 TB.'
        ], answer: '4 TB + 4 GB + 4 MB + 48 KB (approximately 4.004 TB).', verify: 'Triple indirect dominates: 2^{30} × 4 KB = 4 × 2^{40} B = 4 TB.' },
        { t: 'example', n: '5.2', level: 2, title: 'Inode max file size with 1 KB blocks (no triple indirect)', problem: 'An inode has `10` direct pointers, `1` single indirect pointer, and `1` double indirect pointer (no triple indirect). If the block size is `1 KB` and each disk address takes `4 bytes`, what is the exact maximum file size in KB?', recognise: 'Compute P = 1024 / 4 = 256, then sum (10 + P + P^{2}) × 1 KB.', method: 'Evaluate each tier in KB and add.', steps: [
          'Pointers per block: P = 1024 / 4 = 256.',
          'Direct: 10 × 1 KB = 10 KB.',
          'Single indirect: 256 × 1 KB = 256 KB.',
          'Double indirect: 256^{2} × 1 KB = 65,536 KB (= 64 MB).',
          'Total = 65,536 + 256 + 10 = 65,802 KB (≈ 64.26 MB).'
        ], answer: '65,802 KB (approximately 64.26 MB).', verify: '65,536 + 266 = 65,802 KB.' },
        { t: 'example', n: '5.3', level: 2, title: 'Blocks required under Linked vs Contiguous allocation', problem: 'A disk has `4 KB` (`4096 B`) blocks. In linked allocation, each block reserves `4 bytes` for the pointer to the next block. How many blocks are needed to store a `100 KB` (`102,400 B`) file using linked allocation vs contiguous allocation?', recognise: 'Usable data per block in linked allocation is B − pointer_size = 4092 B; always take ceiling.', method: 'Compute ceil(fileSize / usableBytesPerBlock).', steps: [
          'Contiguous allocation: 102,400 / 4096 = 25.0 → exactly 25 blocks.',
          'Linked allocation usable bytes per block = 4096 − 4 = 4092 bytes.',
          'Blocks needed = ceil(102,400 / 4092) = ceil(25.0244) = 26 blocks.'
        ], answer: '26 blocks for linked allocation (vs 25 blocks for contiguous allocation).', verify: '25 × 4092 = 102,300 B < 102,400 B, so a 26th block is required for the remaining 100 bytes.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Contiguous** mein random access tez hai par **external fragmentation** hoti hai. **Linked** mein fragmentation nahi hoti par random access slow hai (FAT ise RAM mein table rakhkar tez banata hai). **Unix Inode** sabse best hai: 12 direct + single + double + triple indirect pointers, aur exam mein `P = B / p` se `2` ki powers mein max file size seconds mein nikal aata hai!' }
      ]
    },
    {
      id: 't6',
      title: '6. Free-Space Management: Bit Vector (Bitmap), Linked Free List, Grouping and Counting',
      level: 2,
      blocks: [
        { t: 'p', text: 'Because disk space is finite, the operating system must constantly track which disk blocks are currently **free** so it can reuse blocks freed by deleted files. Maintaining a **free-space list** efficiently is critical: if finding a free block takes multiple disk reads, creating or writing files becomes painfully slow. Four standard free-space management techniques are tested in OS exams.' },
        { t: 'h', text: '1. Bit Vector (Bitmap)' },
        { t: 'p', text: 'The most widely used method represents every disk block with a **single bit**: typically `1` means the block is **free** and `0` means the block is **allocated** (note that some systems invert this convention, so always read the question carefully—Galvin uses `1 = free, 0 = allocated`). For example, if blocks `2, 3, 4, 5, 8, 9, 10, 11` are free and others are allocated, the bitmap starts with `001111001111...`.' },
        { t: 'p', text: 'The main advantage of a bitmap is **simplicity and speed in finding the first free block or `n` consecutive free blocks** (essential for contiguous allocation). Modern CPUs include single-cycle bit-scan instructions (like `BSF` / `CTZ`) that scan an entire 32-bit or 64-bit word at once to locate the first `1` bit. The main drawback is **memory footprint**: the bitmap works fast only if kept in RAM, and on a huge disk (say `1 TB` with `4 KB` blocks), the bitmap takes `32 MB` of RAM.' },
        { t: 'formula', name: 'Bit Vector Size and First Free Block Number', html: 'Bitmap Bytes = (Total Disk Size / Block Size) / 8 &nbsp;&nbsp;|&nbsp;&nbsp; Block # = (bits per word) × (zero words) + offset', vars: [['Total Disk Size / Block Size', 'total number of blocks on the disk (1 bit per block)'], ['zero words', 'number of consecutive all-0 words before the first non-zero word'], ['offset', '0-indexed position of the first 1 bit inside that non-zero word']] },
        { t: 'h', text: '2. Linked Free List, Grouping and Counting' },
        { t: 'list', items: [
          '**Linked Free List:** Links all free disk blocks together in a chain, keeping only a single pointer to the **first free block** in a special disk location and caching it in RAM. Each free block contains the address of the next free block. **Advantage:** zero wasted space (pointers live inside already-free blocks!). **Disadvantage:** traversing the list requires reading each free block from disk (terrible I/O cost), and finding `n` contiguous free blocks is very slow.',
          '**Grouping:** A clever modification of the linked free list. Instead of storing just `1` pointer per free block, the first free block stores the addresses of **`n` free blocks**: the first `n − 1` addresses point to actual free blocks, while the `n`-th address points to another free block that holds the next `n` free-block addresses. This lets the OS locate hundreds of free blocks with just a single disk read!',
          '**Counting:** Takes advantage of the fact that files are often allocated and deleted in **contiguous runs** of several blocks at once. Instead of listing every free block address individually, each entry in the free list stores just a pair: **(starting free block address, count `n` of contiguous free blocks following it)**. Whenever free space consists of large contiguous chunks (like after deleting a `50 MB` video), the counting list is dramatically shorter than a plain linked list.'
        ] },
        { t: 'table', title: 'Comparison of the four Free-Space Management methods', head: ['Method', 'How free blocks are tracked', 'Key advantage', 'Key disadvantage'], rows: [
          ['Bit Vector (Bitmap)', '1 bit per block (`1` = free, `0` = allocated)', 'Very fast to find first free or `n` contiguous blocks using CPU word ops', 'Consumes RAM/disk proportional to total disk blocks'],
          ['Linked Free List', 'Head pointer → free block → next free block', 'No extra space overhead (uses free blocks themselves)', 'Slow traversal (1 disk I/O per block); poor for contiguous runs'],
          ['Grouping', 'First free block stores `n − 1` free addresses + 1 pointer to next group block', 'Finds large batches of free blocks in 1 disk read', 'Slightly more complex pointer updates'],
          ['Counting', 'List of `(start_address, contiguous_count)` pairs', 'Very compact when free space forms contiguous runs', 'Shrinks less if disk is heavily fragmented into single blocks']
        ] },
        { t: 'example', n: '6.1', level: 2, title: 'Calculating Free-Space Bitmap size and disk blocks occupied', problem: 'A `16 GB` hard disk uses `4 KB` blocks and manages free space with a bit vector (1 bit per block). Calculate (a) the size of the bitmap in KB, and (b) how many `4 KB` disk blocks are needed to store the bitmap itself.', recognise: 'Total blocks = Disk size / Block size; Bitmap bytes = Total blocks / 8; Bitmap blocks = Bitmap bytes / Block size.', method: 'Convert all sizes to powers of 2.', steps: [
          'Total disk size = 16 GB = 2^{4} × 2^{30} = 2^{34} bytes.',
          'Block size = 4 KB = 2^{12} bytes.',
          'Total blocks = 2^{34} / 2^{12} = 2^{22} blocks (= 4,194,304 blocks).',
          'Bitmap size = 2^{22} bits = 2^{22} / 8 bytes = 2^{19} bytes = 512 KB.',
          'Number of 4 KB blocks to store the bitmap = 512 KB / 4 KB = 128 blocks.'
        ], answer: 'Bitmap size = 512 KB; occupies 128 disk blocks.', verify: '128 blocks × 4 KB = 512 KB = 512 × 1024 × 8 = 4,194,304 bits = 4,194,304 blocks.' },
        { t: 'example', n: '6.2', level: 1, title: 'Finding the first free block number from a 32-bit word bitmap', problem: 'A filesystem stores its free-space bitmap (`1 = free, 0 = allocated`) in 32-bit words. Words `0` through `4` are all `0`, and word `5` has its first `1` bit at 0-indexed offset `11`. What is the block number of the first free block?', recognise: 'Apply Galvin’s word-offset formula: Block # = (bits per word) × (number of 0-value words) + offset.', method: 'Substitute 32 bits/word, 5 zero words, offset 11.', steps: [
          'Bits skipped in words 0, 1, 2, 3, 4 = 5 × 32 = 160 blocks (blocks 0..159 are all allocated).',
          'Add the offset of the first `1` bit inside word 5: 160 + 11 = 171.'
        ], answer: 'Block number 171.', verify: 'Word 5 covers blocks 160 to 191; offset 11 within [160..191] is 160 + 11 = 171.' },
        { t: 'hinglish', text: '**Hinglish recap:** Free-space manage karne ke 4 tareeke hain: **Bit Vector (Bitmap)** har block ke liye 1 bit rakhta hai (size = `Total Blocks / 8` bytes), **Linked List** free blocks ko chain mein jodta hai, **Grouping** ek free block mein `n−1` free blocks ke addresses ek saath rakhta hai, aur **Counting** `(start, length)` pairs store karta hai.' }
      ]
    },
    {
      id: 't7',
      title: '7. Magnetic Disk Structure, Access Time and Disk Scheduling Algorithms',
      level: 2,
      blocks: [
        { t: 'p', text: 'Hard Disk Drives (HDDs) are mechanical secondary-storage devices built from one or more circular magnetic **platters** spinning on a central spindle at high speed (typically `5400`, `7200`, `10,000` or `15,000 RPM`). Each platter has two magnetic **surfaces**, and each surface is divided into thousands of concentric circles called **tracks**. Each track is sliced into fixed-size arcs called **sectors** (traditionally `512 bytes` or `4 KB`, the smallest physical transfer unit). The set of all tracks at the exact same arm position across all surfaces forms a **cylinder**.' },
        { t: 'h', text: 'Disk Access Time: Seek + Rotational Latency + Transfer' },
        { t: 'p', text: 'Reading or writing a disk sector involves three sequential delays. **Seek Time** is the time taken by the mechanical actuator arm to move the read/write head radially to the target cylinder (typically `3–12 ms`—usually the largest delay). **Rotational Latency** is the time spent waiting for the desired sector to spin under the head once it is on the right track; on average, the disk rotates **half a revolution**, so `Avg Rotational Latency = (1 / 2) × (60 / RPM)` seconds. **Transfer Time** is the time to actually read/write the bytes as they pass beneath the head (`Bytes / Transfer Rate`).' },
        { t: 'formula', name: 'Disk Access Time & Average Rotational Latency', html: 'Access Time = Seek Time + Rotational Latency + Transfer Time &nbsp;&nbsp;|&nbsp;&nbsp; Avg Rotational Latency = (1 / 2) × (60 / RPM) s', vars: [['RPM', 'disk rotation speed in revolutions per minute'], ['1 / (2 × RPM)', 'half a revolution in minutes (= 30 / RPM seconds = 30,000 / RPM ms)'], ['Seek Time', 'dominant mechanical delay minimised by disk scheduling algorithms']] },
        { t: 'h', text: 'The six Disk Scheduling Algorithms' },
        { t: 'p', text: 'Because **seek time** is directly proportional to the number of cylinders the disk arm travels, the OS schedules pending disk I/O requests in an order that minimises **total head movement (total cylinders traversed)**. Every exam question on disk scheduling gives a cylinder range (e.g., `0–199`), a starting head position, a direction (for SCAN/LOOK variants), and a request queue:' },
        { t: 'list', items: [
          '**FCFS (First-Come, First-Served):** Services requests in exact arrival order. Completely fair with **zero starvation**, but causes wild back-and-forth head swings and very high total seek distance.',
          '**SSTF (Shortest Seek Time First):** Always moves the head to the pending request **closest** to the current cylinder (greedy algorithm). Slashes total head movement dramatically, but can cause **starvation** of distant requests if new nearby requests keep arriving.',
          '**SCAN (Elevator Algorithm):** The disk arm sweeps from one end of the disk to the **very last cylinder (`0` or `max`)**, servicing every request in its path, then reverses direction and sweeps back. Eliminates starvation, though requests just behind the head wait a full sweep.',
          '**C-SCAN (Circular SCAN):** Designed to give more **uniform wait times** than SCAN. The head sweeps in one direction to the extreme end (e.g., `199`), services requests on the way, then jumps immediately back to the opposite end (`0`) **without servicing requests on the return trip**, and starts sweeping forward again.',
          '**LOOK:** A practical improvement over SCAN—the head sweeps in one direction only as far as the **last pending request** in that direction (it "looks" ahead and does **not** waste time going all the way to empty end cylinders `0` or `199`), then reverses immediately.',
          '**C-LOOK:** The circular version of LOOK—sweeps to the **highest (or lowest) pending request**, jumps directly to the **lowest (or highest) pending request** on the other side, and continues sweeping in the same direction.'
        ] },
        { t: 'svg', svg: diskSchedSvg, title: 'Head movement across all six algorithms (Galvin classic queue)', caption: 'On queue 98, 183, 37, 122, 14, 124, 65, 67 with head at 53, FCFS moves 640 cylinders while LOOK (toward 0) needs only 208 cylinders—a 67.5% reduction.' },
        { t: 'callout', kind: 'trap', title: 'C-SCAN and C-LOOK return jump convention', text: 'In **Silberschatz/Galvin** (and most Indian university/GATE/STET exams), the fast return jump from `199 → 0` (C-SCAN) or `183 → 14` (C-LOOK) **IS counted** in total head movement (`+199` or `+169`). A few questions explicitly say *"ignore return jump"*. Always check the phrasing—we show both numbers below so you never get caught off guard!' },
        { t: 'example', n: '7.1', level: 2, title: 'Disk rotational latency and total sector access time', problem: 'A hard disk spins at `7200 RPM` and has an average seek time of `8 ms`. Each track contains `512` sectors of `512 bytes` each. Calculate (a) one full rotation time, (b) average rotational latency, (c) transfer time for 1 sector, and (d) total average access time to read 1 sector.', recognise: 'Convert RPM to revolutions per second (7200 / 60 = 120 rev/s), then compute full rotation, half rotation, and 1/512 of a rotation.', method: 'T_rot = 1000 / (RPM / 60) ms; Avg latency = T_rot / 2; Transfer = T_rot / 512.', steps: [
          'Revolutions per second = 7200 / 60 = 120 rev/s.',
          'Time for 1 full rotation = 1000 ms / 120 = 8.333 ms.',
          'Average rotational latency = 8.333 / 2 = 4.167 ms (or 30,000 / 7200 = 4.167 ms).',
          'Transfer time for 1 sector (out of 512 on the track) = 8.333 / 512 = 0.0163 ms.',
          'Total average access time = 8 + 4.167 + 0.016 = 12.183 ms.'
        ], answer: 'Full rotation = 8.33 ms; Avg rotational latency = 4.17 ms; Transfer = 0.016 ms; Total access time ≈ 12.18 ms.', verify: 'Seek (8 ms) + rotational latency (4.17 ms) account for 99.9% of the delay.' },
        { t: 'example', n: '7.2', level: 1, title: 'FCFS Disk Scheduling (Galvin classic queue)', problem: 'A disk has 200 cylinders (`0–199`). The head starts at cylinder `53` and the pending queue is `98, 183, 37, 122, 14, 124, 65, 67`. Find total head movement using **FCFS**.', recognise: 'Service requests in exact given order and sum absolute differences |next − current|.', method: 'Trace 53 → 98 → 183 → 37 → 122 → 14 → 124 → 65 → 67.', steps: [
          '|98 − 53| = 45',
          '|183 − 98| = 85',
          '|37 − 183| = 146',
          '|122 − 37| = 85',
          '|14 − 122| = 108',
          '|124 − 14| = 110',
          '|65 − 124| = 59',
          '|67 − 65| = 2',
          'Total head movement = 45 + 85 + 146 + 85 + 108 + 110 + 59 + 2 = 640 cylinders.'
        ], answer: '640 cylinders.', verify: '45 + 85 = 130; +146 = 276; +85 = 361; +108 = 469; +110 = 579; +59 = 638; +2 = 640.' },
        { t: 'example', n: '7.3', level: 2, title: 'SSTF Disk Scheduling (Galvin classic queue)', problem: 'Using the same queue `98, 183, 37, 122, 14, 124, 65, 67` with head at `53`, find the service order and total head movement using **SSTF**.', recognise: 'At every step, pick the unvisited cylinder with minimum |candidate − current|.', method: 'Greedy nearest-neighbour traversal.', steps: [
          'From 53: closest is 65 (|65 − 53| = 12).',
          'From 65: closest is 67 (|67 − 65| = 2).',
          'From 67: compare 37 (dist 30) vs 98 (dist 31) → pick 37 (30).',
          'From 37: closest is 14 (|14 − 37| = 23).',
          'From 14: remaining are 98, 122, 124, 183 → sweep upward: 14 → 98 (84) → 122 (24) → 124 (2) → 183 (59).',
          'Total = 12 + 2 + 30 + 23 + 84 + 24 + 2 + 59 = 236 cylinders.'
        ], answer: 'Order: 53 → 65 → 67 → 37 → 14 → 98 → 122 → 124 → 183; Total = 236 cylinders.', verify: 'Shortcut by turning points: (67 − 53) + (67 − 14) + (183 − 14) = 14 + 53 + 169 = 236.' },
        { t: 'example', n: '7.4', level: 2, title: 'SCAN (Elevator) Disk Scheduling toward cylinder 0', problem: 'Using the same queue `98, 183, 37, 122, 14, 124, 65, 67` (`0–199`), head at `53`, moving **toward 0 first**, find total head movement using **SCAN**.', recognise: 'SCAN goes all the way to the disk boundary `0` before reversing to the highest request `183`.', method: 'Shortcut: (start − 0) + (max_req − 0).', steps: [
          'Sort queue: 14, 37, 65, 67, 98, 122, 124, 183.',
          'Move toward 0: 53 → 37 → 14 → 0 (distance = 53 − 0 = 53 cylinders).',
          'Reverse and service remaining upward: 0 → 65 → 67 → 98 → 122 → 124 → 183 (distance = 183 − 0 = 183 cylinders).',
          'Total head movement = 53 + 183 = 236 cylinders.'
        ], answer: '236 cylinders (note: if moving toward 199 first, (199 − 53) + (199 − 14) = 146 + 185 = 331 cylinders).', verify: '53 + 183 = 236 cylinders.' },
        { t: 'example', n: '7.5', level: 2, title: 'C-SCAN Disk Scheduling toward cylinder 199', problem: 'Using the same queue `98, 183, 37, 122, 14, 124, 65, 67` (`0–199`), head at `53`, moving **toward 199 first**, find total head movement using **C-SCAN**.', recognise: 'C-SCAN sweeps 53 → 199, jumps 199 → 0, then sweeps 0 → 37.', method: 'Sum (199 − 53) + (199 − 0) + (37 − 0).', steps: [
          'Sweep upward to end: 53 → 65 → 67 → 98 → 122 → 124 → 183 → 199 (distance = 199 − 53 = 146).',
          'Circular jump to cylinder 0: 199 → 0 (distance = 199).',
          'Continue upward for remaining requests: 0 → 14 → 37 (distance = 37 − 0 = 37).',
          'Total head movement = 146 + 199 + 37 = 382 cylinders (or 146 + 37 = 183 if return jump is excluded).'
        ], answer: '382 cylinders (183 cylinders if the return jump is not counted).', verify: '146 + 199 = 345; 345 + 37 = 382.' },
        { t: 'example', n: '7.6', level: 2, title: 'LOOK (toward 0) and C-LOOK (toward 199) on the classic queue', problem: 'On the same queue `98, 183, 37, 122, 14, 124, 65, 67` (`0–199`), head at `53`, compute total head movement for (a) **LOOK** moving toward `0` first, and (b) **C-LOOK** moving toward `199` first.', recognise: 'LOOK/C-LOOK turn around at the extreme *pending requests* (`14` and `183`) instead of hitting `0` or `199`.', method: 'LOOK: (53 − 14) + (183 − 14). C-LOOK: (183 − 53) + (183 − 14) + (37 − 14).', steps: [
          'LOOK (toward 0): 53 → 37 → 14, then reverse directly to 65 → 67 → 98 → 122 → 124 → 183.',
          'LOOK total = (53 − 14) + (183 − 14) = 39 + 169 = 208 cylinders.',
          'C-LOOK (toward 199): 53 → 65 → 67 → 98 → 122 → 124 → 183, jump to 14, then 14 → 37.',
          'C-LOOK total (with jump) = (183 − 53) + (183 − 14) + (37 − 14) = 130 + 169 + 23 = 322 cylinders (without jump: 130 + 23 = 153 cylinders).'
        ], answer: 'LOOK = 208 cylinders; C-LOOK = 322 cylinders (153 without jump).', verify: 'LOOK saves 2 × 14 = 28 cylinders compared to SCAN (236 − 28 = 208).' },
        { t: 'hinglish', text: '**Hinglish recap:** Disk access time = **Seek + Rotational Latency (`30,000/RPM` ms) + Transfer**. Scheduling mein **FCFS** sabse aasaan par sabse zyada seek, **SSTF** nearest pick karta hai (starvation risk), **SCAN** lift ki tarah end (`0` ya `199`) tak jaata hai, **LOOK** aakhiri request par hi mud jaata hai, aur **C-SCAN/C-LOOK** ek hi direction mein serve karke wapas jump maarte hain.' }
      ]
    },
    {
      id: 't8',
      title: '8. RAID Levels (0, 1, 2, 3, 4, 5, 6 and 10): Striping, Mirroring, Parity and Capacity',
      level: 2,
      blocks: [
        { t: 'p', text: '**RAID** stands for **Redundant Array of Independent Disks** (originally *Inexpensive Disks*, introduced by Patterson, Gibson and Katz at UC Berkeley in 1988). Instead of buying one fragile, expensive drive, RAID combines multiple ordinary physical disks into a single logical volume to achieve two goals: **higher performance** (through parallel I/O via **striping**) and **higher reliability / fault tolerance** (through **mirroring** or **parity** so data survives disk failures without downtime).' },
        { t: 'p', text: 'Three fundamental building blocks power every RAID level: **Striping** splits data across multiple disks so reads and writes run in parallel (multiplying throughput); **Mirroring** writes identical copies onto separate disks (instant failover, fast reads, 50% capacity cost); and **Parity** computes bitwise **XOR** across data blocks so any single lost block can be mathematically reconstructed on the fly using far less space than full mirroring.' },
        { t: 'svg', svg: raidSvg, title: 'RAID 0 vs RAID 1 vs RAID 5 block layout', caption: 'RAID 0 stripes for raw speed with zero safety; RAID 1 mirrors every block; RAID 5 rotates parity blocks across all disks to avoid a single parity-disk bottleneck.' },
        { t: 'h', text: 'Breakdown of every standard RAID level' },
        { t: 'list', items: [
          '**RAID 0 (Block-Level Striping, NO Redundancy):** Splits data evenly across `N ≥ 2` disks. Delivers maximum read/write speed and `100%` usable capacity, but has **zero fault tolerance**—if even **1 disk fails, the entire array’s data is lost** (actually *less* reliable than a single disk!). Used for scratch disks and video editing caches.',
          '**RAID 1 (Mirroring):** Duplicates every block across pairs of disks (`N ≥ 2`, even). Usable capacity is `N / 2` (`50%` efficiency). Reads are fast (can read from either copy in parallel), writes update both mirrors, and recovery is trivial—just copy the surviving mirror.',
          '**RAID 2 (Bit-Level Striping + Hamming ECC):** Stripes data one bit at a time and stores **Hamming error-correcting codes** on dedicated parity disks. Rarely used today because modern hard drives already have built-in ECC.',
          '**RAID 3 (Byte-Level Striping + Dedicated Parity Disk):** Stripes bytes across `N − 1` data disks and stores XOR parity on `1` dedicated parity disk (min `3` disks). Synchronised spindles give high sequential throughput, but the single parity disk bottlenecks random writes.',
          '**RAID 4 (Block-Level Striping + Dedicated Parity Disk):** Stripes full blocks across `N − 1` disks with `1` dedicated parity disk (min `3` disks). Allows independent parallel reads, but every single write must update the **same dedicated parity disk**, creating a severe write bottleneck.',
          '**RAID 5 (Block-Level Striping + Distributed Parity):** The industry workhorse! Requires **minimum 3 disks**. Stripes data blocks across all `N` disks and **rotates the XOR parity block** across every disk so no single disk becomes a write bottleneck. Usable capacity is **`(N − 1) × C`**, and it survives **any 1 disk failure**.',
          '**RAID 6 (Block-Level Striping + Dual Distributed Parity):** Requires **minimum 4 disks**. Computes **two independent parity blocks** (`P` and `Q`, using XOR and Reed-Solomon/Galois math) distributed across all drives. Usable capacity is **`(N − 2) × C`**, and it survives **any 2 simultaneous disk failures**—critical for huge multi-TB drives where a second drive may fail during a long rebuild.',
          '**RAID 10 / RAID 1+0 (Stripe of Mirrors):** Requires **minimum 4 disks** (even number). First mirrors disks into RAID 1 pairs, then stripes RAID 0 across those pairs. Gives `50%` usable capacity (`(N / 2) × C`), blazing random read/write performance (no parity math overhead!), and survives `1` failure in *every* mirrored pair (guaranteed `1` failure, up to `N/2` if in distinct pairs). Preferred over RAID 0+1 because losing 1 disk degrades only its pair rather than half the array.'
        ] },
        { t: 'table', title: 'Master RAID comparison table (N identical disks of capacity C)', head: ['RAID Level', 'Min disks', 'Technique', 'Usable capacity', 'Fault tolerance'], rows: [
          ['RAID 0', '2', 'Block striping (no redundancy)', '`N × C` (`100%`)', '0 disks (any failure loses all data)'],
          ['RAID 1', '2', 'Disk mirroring', '`(N / 2) × C` (`50%`)', '1 disk per mirrored pair'],
          ['RAID 2', '3', 'Bit striping + Hamming code', 'Varies (ECC disks)', '1 disk (detects/corrects bit errors)'],
          ['RAID 3', '3', 'Byte striping + dedicated parity', '`(N − 1) × C`', '1 disk'],
          ['RAID 4', '3', 'Block striping + dedicated parity', '`(N − 1) × C`', '1 disk (parity disk bottleneck)'],
          ['RAID 5', '3', 'Block striping + distributed parity', '`(N − 1) × C`', 'Any **1** disk failure'],
          ['RAID 6', '4', 'Block striping + dual distributed parity', '`(N − 2) × C`', 'Any **2** simultaneous disk failures'],
          ['RAID 10 (1+0)', '4 (even)', 'Striped mirrors (RAID 1 then RAID 0)', '`(N / 2) × C` (`50%`)', '1 disk per pair (guaranteed 1, up to `N/2`)']
        ] },
        { t: 'callout', kind: 'exam', title: 'Top 4 RAID exam questions', text: '(1) Which RAID level provides **zero fault tolerance**? **RAID 0**. (2) Minimum disks for **RAID 5** = **3**; for **RAID 6** and **RAID 10** = **4**. (3) How does RAID 5 improve on RAID 4? **Distributes parity** across all disks to eliminate the single parity-disk write bottleneck. (4) Which RAID survives **2 simultaneous failures**? **RAID 6**.' },
        { t: 'example', n: '8.1', level: 2, title: 'Usable capacity and efficiency across RAID 0, 1, 5, 6 and 10', problem: 'A server has `6` identical `2 TB` hard drives. Compute the usable storage capacity, storage efficiency (%), and guaranteed fault tolerance for **RAID 0, RAID 1, RAID 5, RAID 6, and RAID 10**.', recognise: 'Plug N = 6 and C = 2 TB (total raw = 12 TB) into each RAID capacity formula.', method: 'Efficiency = (Usable / 12 TB) × 100%.', steps: [
          'RAID 0: 6 × 2 TB = 12 TB (100% efficiency), 0 disk failures tolerated.',
          'RAID 1 (3 mirrored pairs): (6 / 2) × 2 TB = 6 TB (50% efficiency), 1 disk per pair tolerated.',
          'RAID 5: (6 − 1) × 2 TB = 10 TB (10 / 12 = 83.33% efficiency), any 1 disk failure tolerated.',
          'RAID 6: (6 − 2) × 2 TB = 8 TB (8 / 12 = 66.67% efficiency), any 2 simultaneous failures tolerated.',
          'RAID 10: (6 / 2) × 2 TB = 6 TB (50% efficiency), 1 failure per pair tolerated (guaranteed 1, up to 3).'
        ], answer: 'RAID 0: 12 TB; RAID 1: 6 TB; RAID 5: 10 TB; RAID 6: 8 TB; RAID 10: 6 TB.', verify: 'Check RAID 5 + 1 parity disk = 10 + 2 = 12 TB; RAID 6 + 2 parity disks = 8 + 4 = 12 TB.' },
        { t: 'example', n: '8.2', level: 3, title: 'RAID 5 XOR parity calculation and failed-disk recovery', problem: 'A 4-disk RAID 5 stripe holds three 8-bit data blocks `D1 = 10110010`, `D2 = 01101101`, `D3 = 11001011` and parity block `P`. (a) Compute `P`. (b) Suppose Disk 2 fails—show how the RAID controller reconstructs `D2` from `D1`, `D3` and `P`.', recognise: 'RAID 5 parity uses bitwise XOR (same bits → 0, different bits → 1). Since A ⊕ A = 0, XORing all surviving blocks recovers the missing one.', method: 'P = D1 ⊕ D2 ⊕ D3; then D2 = D1 ⊕ D3 ⊕ P.', steps: [
          'Step 1: D1 ⊕ D2 = 10110010 ⊕ 01101101 = 11011111.',
          'Step 2: P = (D1 ⊕ D2) ⊕ D3 = 11011111 ⊕ 11001011 = 00010100.',
          'Recovery when D2 is lost: first compute D1 ⊕ D3 = 10110010 ⊕ 11001011 = 01111001.',
          'Now XOR with P: 01111001 ⊕ 00010100 = 01101101 — which matches the original D2 bit-for-bit!'
        ], answer: 'Parity P = 00010100; reconstructed D2 = 01101101.', verify: 'Each bit column across (D1, D2, D3, P) has an even number of 1s (even parity).' },
        { t: 'hinglish', text: '**Hinglish recap:** **RAID 0** = sirf speed, zero backup. **RAID 1** = mirror (50% space). **RAID 5** = distributed XOR parity, kam se kam **3 disks**, usable `(N−1)`, **1 disk failure** jhelta hai. **RAID 6** = dual parity, kam se kam **4 disks**, usable `(N−2)`, **2 simultaneous failures** jhelta hai. **RAID 10** = mirrors par striping (50% space, sabse tez safe option).' }
      ]
    },
    {
      id: 't9',
      title: '9. Linux & Windows Basics, Directory Hierarchy, Permissions and Essential Commands',
      level: 1,
      blocks: [
        { t: 'p', text: 'STET Paper II and BPSC TRE Computer Science routinely include practical questions on **Linux vs Windows** basics—how files are organised, how permissions work, and what everyday shell commands, pipes and redirection operators do. Knowing these cold converts practical OS questions into effortless free marks.' },
        { t: 'h', text: 'Linux Filesystem Hierarchy Standard (FHS) vs Windows Drives' },
        { t: 'p', text: 'Unlike Windows—which assigns separate drive letters (`C:\\`, `D:\\`, `E:\\`) to each partition and uses backslashes (`\\`) with case-insensitive filenames—**Linux unites every disk, partition and device under a single inverted tree rooted at `/` (root)**, uses forward slashes (`/`), and is strictly **case-sensitive** (`Report.txt` and `report.txt` are two distinct files!).' },
        { t: 'table', title: 'Essential Linux top-level directories', head: ['Directory', 'Purpose & contents'], rows: [
          ['`/`', 'The **root directory** — top of the entire Linux filesystem hierarchy'],
          ['`/bin`', 'Essential user **binary executables** (`ls`, `cp`, `mv`, `cat`, `rm`, `bash`)'],
          ['`/sbin`', 'System administration binaries (`fsck`, `mount`, `reboot`, `iptables`)'],
          ['`/etc`', 'System-wide **configuration files** (`/etc/passwd`, `/etc/fstab`, `/etc/hosts`)'],
          ['`/home`', 'Personal home directories for regular users (e.g., `/home/aryan`); root user’s home is `/root`'],
          ['`/var`', '**Variable data** that changes frequently: system logs (`/var/log`), mail spools, caches, databases'],
          ['`/dev`', '**Device files** representing hardware (e.g., `/dev/sda`, `/dev/null`, `/dev/tty`) — "everything is a file"'],
          ['`/proc`', 'Virtual in-memory filesystem exposing live kernel & process info (`/proc/cpuinfo`, `/proc/meminfo`)'],
          ['`/tmp`', 'Temporary files accessible to all users, typically cleared on reboot'],
          ['`/usr`', 'User applications, libraries, documentation (`/usr/bin`, `/usr/lib`, `/usr/share`)']
        ] },
        { t: 'h', text: 'Linux File Permissions (`rwx` and `chmod`)' },
        { t: 'p', text: 'Running `ls -l` prints a 10-character permission string such as `-rwxr-xr--`. Character `1` indicates the **file type** (`-` = regular file, `d` = directory, `l` = symbolic link). The remaining 9 characters form **three 3-bit groups**: characters `2–4` for **User/Owner (`u`)**, `5–7` for **Group (`g`)**, and `8–10` for **Others (`o`)**. Inside each group, `r` (read) = `4`, `w` (write) = `2`, and `x` (execute) = `1` (`-` = `0`). Adding the values in each triplet produces the 3-digit **octal `chmod` code** (from `000` to `777`).' },
        { t: 'h', text: 'Pipes (`|`) and Redirection (`>`, `>>`, `<`)' },
        { t: 'p', text: 'Every Linux process opens three standard streams: **stdin (`0`)** (keyboard), **stdout (`1`)** (screen) and **stderr (`2`)** (error messages). A **pipe (`|`)** connects the `stdout` of the left command directly into the `stdin` of the right command (e.g., `ps aux | grep firefox`). Output redirection **`>`** sends `stdout` to a file, **overwriting** any existing content; **`>>`** **appends** to the end of the file without erasing previous lines; and **`<`** feeds a file into a command’s `stdin`.' },
        { t: 'table', title: 'Essential Linux commands and Windows CMD equivalents', head: ['Task', 'Linux command', 'Windows CMD equivalent', 'Key notes / common flags'], rows: [
          ['List directory contents', '`ls` (`ls -la`)', '`dir`', '`-l` = long details, `-a` = show hidden files starting with `.`'],
          ['Change directory', '`cd dir` (`cd ..`)', '`cd dir` (`cd ..`)', '`cd ~` or `cd` jumps to home directory'],
          ['Print working directory', '`pwd`', '`cd` (no arguments)', 'Shows full absolute path of current folder'],
          ['Create directory', '`mkdir name`', '`mkdir name` / `md`', '`mkdir -p a/b/c` creates parent folders too'],
          ['Remove file / folder', '`rm file`, `rm -r dir`', '`del file`, `rmdir /s dir`', '`-r` recursive, `-f` force (no confirmation — be careful!)'],
          ['Copy file / folder', '`cp src dst`', '`copy` / `xcopy`', '`cp -r` copies directories recursively'],
          ['Move or rename', '`mv old new`', '`move` / `ren`', 'Same command both moves and renames in Linux'],
          ['Display file content', '`cat file`', '`type file`', 'Also concatenates multiple files (`cat a b > c`)'],
          ['Search text pattern', '`grep "pat" file`', '`findstr "pat" file`', '`grep -i` ignores case; `-n` shows line numbers'],
          ['Change permissions', '`chmod 755 file`', '`icacls` / `attrib`', 'Symbolic form: `chmod u+x script.sh`'],
          ['List running processes', '`ps` (`ps aux`)', '`tasklist`', 'Static snapshot of running processes and PIDs'],
          ['Live process monitor', '`top` / `htop`', 'Task Manager', 'Dynamic real-time CPU & RAM monitor'],
          ['Terminate a process', '`kill PID` (`kill -9`)', '`taskkill /PID`', '`SIGTERM` (15) asks nicely; `SIGKILL` (9) forces immediate kill'],
          ['Command manual / help', '`man cmd`', '`help cmd` / `cmd /?`', 'Opens official Linux manual pages']
        ] },
        { t: 'example', n: '9.1', level: 1, title: 'Converting between Linux rwx strings and chmod octal codes', problem: '(a) What permission string does `chmod 754 deploy.sh` set on a regular file? (b) What 3-digit octal code corresponds to `-rw-r-----`?', recognise: 'Map r = 4, w = 2, x = 1 for each of Owner (u), Group (g), Others (o).', method: 'Decompose each octal digit into 4 + 2 + 1, and sum each rwx triplet back into a digit.', steps: [
          'Part (a): `7` = 4 + 2 + 1 = `rwx` (owner); `5` = 4 + 0 + 1 = `r-x` (group); `4` = 4 + 0 + 0 = `r--` (others).',
          'Prefix `-` for regular file → `-rwxr-xr--`.',
          'Part (b): Drop leading `-` (regular file). Triplets are `rw-`, `r--`, `---`.',
          'Owner `rw-` = 4 + 2 + 0 = `6`; Group `r--` = 4 + 0 + 0 = `4`; Others `---` = 0 + 0 + 0 = `0` → octal `640`.'
        ], answer: '(a) `-rwxr-xr--`   (b) `chmod 640`.', verify: 'Check `640`: 6 = rw-, 4 = r--, 0 = --- → `-rw-r-----`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Linux mein sab kuch `/` root se shuru hota hai aur filenames **case-sensitive** hote hain (`/etc` = config, `/bin` = commands, `/home` = user data, `/var` = logs). Permissions mein bas `r=4, w=2, x=1` yaad rakho (`755` = `rwxr-xr-x`). Pipe `|` ek command ka output doosre ka input banata hai; `>` overwrite karta hai aur `>>` append karta hai!' }
      ]
    },
    {
      id: 't10',
      title: '10. Exam facts, OS intro & storage traps and interactive disk scheduling lab',
      level: 2,
      blocks: [
        { t: 'p', text: 'Before moving on to OS.2 (Processes, Threads & CPU Scheduling) and OS.4 (Memory Management), use the interactive disk scheduling lab and the high-frequency trap table below to lock in every formula, distinction and numerical shortcut from OS.1 and OS.5.' },
        { t: 'lab', lab: 'disk', name: 'Disk scheduling lab', text: 'Compare total head movement across FCFS, SSTF, SCAN, C-SCAN, LOOK and C-LOOK on any cylinder queue.' },
        { t: 'h', text: 'High-frequency STET & BPSC TRE exam traps' },
        { t: 'table', title: 'Common exam traps vs exact textbook truth', head: ['Common student trap', 'Exact textbook truth'], rows: [
          ['"The Shell is part of the Kernel"', 'False — the **Shell** is a **User Mode** program that talks to the Kernel via system calls.'],
          ['"Mode bit = 1 means Kernel Mode"', 'Standard Galvin convention: **Mode bit = 0 → Kernel Mode**, **Mode bit = 1 → User Mode**.'],
          ['"printf() is a system call"', 'False — `printf()` is a **C library function** that internally invokes the `write()` system call.'],
          ['"Multiprogramming and Multiprocessing are the same"', 'False — **Multiprogramming** runs multiple jobs on **1 CPU**; **Multiprocessing** uses **2+ physical CPUs**.'],
          ['"Deleting the original file breaks a Hard Link"', 'False — a **Hard Link** shares the same inode, so data survives until link count = 0. Only a **Symbolic Link** breaks.'],
          ['"Linked allocation suffers from external fragmentation"', 'False — only **Contiguous** allocation suffers from external fragmentation; Linked and Indexed have **zero** external fragmentation.'],
          ['"SCAN stops at the last pending request"', 'False — **SCAN** goes all the way to the disk end (`0` or `max`). **LOOK** stops at the last pending request.'],
          ['"RAID 0 tolerates 1 disk failure"', 'False — **RAID 0** has **zero redundancy**; losing any 1 disk destroys the entire array.'],
          ['"Linux `>` appends to a file"', 'False — `>` **overwrites** the file; **`>>`** appends to the file.']
        ] },
        { t: 'callout', kind: 'recognise', title: 'How to spot OS.1 & OS.5 exam questions in 5 seconds', text: 'See **trap / mode bit / fork / open** → Dual-mode System Calls. See **POST / MBR / GRUB / PID 1** → Booting sequence. See **direct + single + double + triple indirect** → `P = B / p`, sum in powers of 2. See **disk size + block size + bitmap** → `(Disk / Block) / 8` bytes. See **RPM** → Avg rotational latency = `30,000 / RPM` ms. See **cylinder queue** → Sort first for SCAN/LOOK/C-SCAN/C-LOOK, keep raw order for FCFS, pick nearest for SSTF. See **N disks + RAID 5/6/10** → `N−1`, `N−2`, `N/2`.' },
        { t: 'callout', kind: 'mistake', title: 'Three numerical errors that cost easy marks', text: '(1) Forgetting to divide by **8** when converting bitmap bits to bytes. (2) Using full rotation `60 / RPM` instead of **half rotation** `30 / RPM` for *average* rotational latency. (3) Forgetting `fork()`’s original parent when a question asks specifically for **child processes** (`2^{n} − 1`, not `2^{n}`).' },
        { t: 'h', text: 'Rapid 5-minute revision strategy' },
        { t: 'list', items: [
          '**Drill the 4 core numericals:** Practice one Unix inode calculation (`4 KB` block, `4 B` pointer → `~4 TB`), one bitmap calculation (`16 GB` disk, `4 KB` block → `512 KB`), one rotational latency (`7200 RPM` → `4.17 ms`), and one full 6-algorithm disk queue trace in the lab above.',
          '**Memorise the 3 comparison tables:** OS types (especially Multiprogramming vs Time-sharing vs Multiprocessing vs Hard/Soft RTOS), Allocation methods (Contiguous vs Linked/FAT vs Indexed), and RAID levels (0, 1, 5, 6, 10 min disks, capacity and fault tolerance).',
          '**Keep Linux commands muscle-memory sharp:** Group them into navigation (`ls`, `cd`, `pwd`), files (`mkdir`, `rm`, `cp`, `mv`, `cat`, `grep`), permissions (`chmod`, `r=4, w=2, x=1`), and processes (`ps`, `top`, `kill`).'
        ] },
        { t: 'hinglish', text: '**Hinglish recap:** Exam se pehle bas 4 numericals (inode, bitmap, rotational latency, disk scheduling) aur 3 tables (OS types, RAID levels, Linux commands) revise kar lo. Upar ka **Disk Scheduling Lab** chala kar FCFS, SSTF, SCAN aur LOOK ka farq khud dekh lo—OS.1 aur OS.5 se aane wala har sawal 100% sahi hoga!' }
      ]
    }
  ],
  summary: {
    points: [
      'An OS manages hardware resources (CPU, RAM, files, I/O, security) and provides a convenient interface; the Kernel runs in privileged Kernel Mode (mode bit 0) while the Shell runs in User Mode (mode bit 1).',
      'System calls (fork, exec, wait, open, read, write) transition from User Mode to Kernel Mode via a software interrupt (trap) and return to User Mode on completion.',
      'OS types: Batch (no interaction), Spooling (disk buffer for slow I/O), Multiprogramming (maximise CPU utilisation, 1 − p^{n}), Time-sharing (minimise response time via time quantum), Multiprocessing (2+ physical CPUs), Hard RTOS (zero missed deadlines) vs Soft RTOS, Distributed and Embedded.',
      'Architectures: Monolithic (fastest, Linux), Microkernel (safest, drivers in user space, Mach/QNX), Layered (strict hierarchy), Hybrid (Windows NT, macOS XNU). Booting order: Power-On → BIOS/UEFI → POST → MBR/GPT Bootloader (GRUB) → Kernel + PID 1 (init/systemd) → Login.',
      'File access: Sequential, Direct (Random), Indexed. Directories: Single-level, Two-level, Tree, Acyclic-graph (Hard links share inode & survive target deletion; Symbolic links store path & break on deletion), General-graph (cycles need garbage collection).',
      'File allocation: Contiguous (fast random access, external fragmentation), Linked/FAT (no external frag, sequential unless FAT cached), Indexed/Unix inode (direct + single/double/triple indirect pointers; P = B / p).',
      'Free-space management: Bit Vector (Bitmap, 1 bit/block, Block # = bits_per_word × zero_words + offset), Linked Free List, Grouping (n − 1 addresses + next group pointer), Counting (start, length pairs).',
      'Disk access time = Seek + Avg Rotational Latency (30,000 / RPM ms) + Transfer. Disk scheduling: FCFS (fair, high seek), SSTF (greedy, starvation risk), SCAN (hits disk ends), C-SCAN (uniform wait, circular), LOOK/C-LOOK (reverses at extreme pending request).',
      'RAID: RAID 0 (striping, N usable, 0 fault tolerance), RAID 1 (mirroring, N/2), RAID 5 (distributed XOR parity, min 3 disks, N − 1 usable, 1 failure), RAID 6 (dual parity, min 4 disks, N − 2 usable, 2 failures), RAID 10 (min 4 disks, N/2 usable, 1 failure per pair).',
      'Linux uses a single `/` root tree, case-sensitive names, rwx permissions (r=4, w=2, x=1 via chmod), pipes (`|`) and redirection (`>` overwrite, `>>` append).'
    ],
    terms: [
      ['Kernel vs Shell', 'Privileged OS core in Kernel Mode vs user-space command interpreter (`bash`, `cmd`).'],
      ['System Call', 'Controlled software trap allowing a user-mode process to request a kernel service.'],
      ['SPOOLing', 'Simultaneous Peripheral Operations On-Line: using disk as a high-speed buffer for slow I/O.'],
      ['Hard vs Soft RTOS', 'Hard RTOS forbids any deadline miss (avionics, pacemakers); Soft RTOS tolerates occasional misses (streaming).'],
      ['POST & Bootloader', 'Power-On Self-Test checks hardware; Bootloader (MBR/GPT, GRUB) loads the OS kernel into RAM.'],
      ['Hard vs Symbolic Link', 'Hard link shares the same inode; Symbolic (soft) link has its own inode storing a pathname.'],
      ['Unix Inode', 'Metadata structure storing file attributes plus direct, single, double and triple indirect block pointers.'],
      ['Bit Vector (Bitmap)', 'Free-space map using 1 bit per disk block (`1` = free, `0` = allocated).'],
      ['Rotational Latency', 'Average half-rotation wait time for a sector to spin under the disk head: `1 / (2 × RPM)` minutes.'],
      ['RAID 5 / RAID 6', 'Block striping with distributed single parity (min 3 disks, 1 failure) or dual parity (min 4 disks, 2 failures).']
    ],
    mistakes: [
      'Confusing the Shell with the Kernel, or treating C library functions like `printf()` as system calls.',
      'Mixing up Multiprogramming (1 CPU, switch on I/O) with Multiprocessing (2+ CPUs in parallel).',
      'Claiming Linked or Indexed allocation suffers from external fragmentation (only Contiguous does).',
      'Forgetting to divide total disk blocks by 8 when converting free-space bitmap size from bits to bytes.',
      'Using full rotation time `60 / RPM` instead of average half-rotation `30 / RPM` for average rotational latency.',
      'Making SCAN stop at the last request (that is LOOK) or making LOOK go to cylinder 0/199 (that is SCAN).',
      'Thinking RAID 0 tolerates 1 disk failure (it tolerates 0) or that RAID 5 needs only 2 disks (minimum is 3).'
    ]
  },
  formulaSheet: [
    ['Processes after n unconditional fork() calls', 'Total = 2^{n}; New children = 2^{n} − 1'],
    ['Multiprogramming CPU utilisation', '1 − p^{n} (p = I/O wait fraction, n = jobs in RAM)'],
    ['Pointers per index block (Unix inode)', 'P = floor(Block Size B / Pointer Size p)'],
    ['Unix inode max file size', '(d + P + P^{2} + P^{3}) × B'],
    ['Free-space bitmap size (bytes)', '(Total Disk Size / Block Size) / 8'],
    ['First free block # (bit vector)', '(bits per word) × (zero words) + offset of first 1 bit'],
    ['Average rotational latency (ms)', '30,000 / RPM (= half of 1 revolution)'],
    ['Total disk access time', 'Seek Time + Avg Rotational Latency + Transfer Time'],
    ['RAID usable capacity (N disks of size C)', 'RAID 0: N·C | RAID 1 & 10: (N/2)·C | RAID 5: (N−1)·C | RAID 6: (N−2)·C']
  ],
  exam: {
    focus: [
      'Direct conceptual MCQs on Kernel vs Shell, dual-mode operation (mode bit 0/1), and POSIX system calls (`fork`, `exec`, `wait`, `open`, `read`, `write`).',
      'Distinguishing OS types (Batch, Spooling, Multiprogramming, Time-sharing, Multiprocessing, Hard vs Soft RTOS) and OS kernel structures (Monolithic vs Microkernel vs Hybrid).',
      'Exact booting sequence (Power-On → BIOS/UEFI → POST → MBR/GPT → GRUB → Kernel init → Login) and MBR vs GPT limits.',
      'Hard link vs Symbolic link behaviour, file allocation trade-offs, and Unix inode maximum file size numericals.',
      'Free-space bitmap size calculations, disk rotational latency (`30,000 / RPM`), and FCFS/SSTF/SCAN/C-SCAN/LOOK/C-LOOK head movement.',
      'RAID 0/1/5/6/10 minimum disks, usable capacity, fault tolerance, and essential Linux directories, `chmod` octal values and CLI commands.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'Abraham Silberschatz, Peter B. Galvin & Greg Gagne, Operating System Concepts, 10th ed. (Chapters 1, 2, 11, 13, 14)' },
    { label: 'Andrew S. Tanenbaum & Herbert Bos, Modern Operating Systems, 4th ed. (Chapters 1, 4, 5)' },
    { label: 'Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau, Operating Systems: Three Easy Pieces (OSTEP — Persistence)' },
    { label: 'NCERT Class 11 Computer Science — Chapter 1: Computer System (Operating System basics)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which component of an operating system resides permanently in memory and interacts directly with the hardware in privileged mode?', options: ['Shell', 'Kernel', 'Compiler', 'Text editor'], answer: 1, explain: 'The Kernel is the resident privileged core (mode bit 0) that manages hardware directly; the Shell is a user-mode command interpreter.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'In standard dual-mode CPU operation (Galvin convention), what value of the hardware mode bit indicates Kernel Mode?', options: ['0', '1', '2', '3'], answer: 0, explain: 'Mode bit = 0 represents Kernel (supervisor) Mode; mode bit = 1 represents User Mode.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'How does a user-mode program request a privileged service such as reading a disk file from the operating system?', options: ['Direct jump to kernel RAM', 'System call (software trap)', 'Polling the BIOS', 'Disabling CPU interrupts'], answer: 1, explain: 'User programs invoke system calls, which trigger a controlled software trap switching the CPU from User Mode to Kernel Mode.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'M', q: 'Which of the following POSIX system calls creates a new child process by duplicating the calling process?', options: ['exec()', 'wait()', 'fork()', 'open()'], answer: 2, explain: '`fork()` duplicates the calling process; `exec()` replaces the process image with a new program.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'M', q: 'A C program executes four consecutive unconditional `fork()` calls (`fork(); fork(); fork(); fork();`). How many NEW child processes are created?', options: ['4', '8', '15', '16'], answer: 2, explain: 'Total processes = 2^{4} = 16. Excluding the 1 original parent process gives 16 − 1 = 15 new child processes.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'M', q: 'Which statement about `printf()` and `write()` in Linux/C is accurate?', options: ['Both are raw system calls', 'printf() is a library function that internally invokes the write() system call', 'write() is a library function that invokes printf()', 'Neither crosses into kernel mode'], answer: 1, explain: '`printf()` formats strings in user space (C standard library) and calls the `write()` system call to output bytes.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'E', q: 'What does SPOOLing stand for in operating systems?', options: ['Sequential Process Operation On-Line', 'Simultaneous Peripheral Operations On-Line', 'Standard Peripheral Output Organisation Layer', 'System Process Off-Line Loading'], answer: 1, explain: 'SPOOLing (Simultaneous Peripheral Operations On-Line) uses disk as a fast buffer between the CPU and slow peripherals like printers.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'E', q: 'The primary objective of a Multiprogramming operating system is to:', options: ['Minimise user response time', 'Maximise CPU utilisation', 'Guarantee hard real-time deadlines', 'Run on multiple physical CPUs'], answer: 1, explain: 'Multiprogramming keeps multiple jobs in RAM so whenever one waits for I/O, another uses the CPU—maximising CPU utilisation.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: 'In a multiprogramming system with 3 processes in RAM where each process spends 50% of its time waiting for I/O, what is the expected CPU utilisation?', options: ['50.0%', '75.0%', '87.5%', '93.75%'], answer: 2, explain: 'CPU utilisation = 1 − p^{n} = 1 − (0.5)^{3} = 1 − 0.125 = 0.875 = 87.5%.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'E', q: 'An aircraft flight-control system or cardiac pacemaker where missing a single deadline causes catastrophic failure requires a:', options: ['Batch OS', 'Time-sharing OS', 'Soft Real-Time OS', 'Hard Real-Time OS'], answer: 3, explain: 'A Hard RTOS guarantees strict deterministic deadlines with zero tolerance for misses.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'Which operating system architecture moves device drivers and file systems into User Mode servers to maximise fault isolation?', options: ['Monolithic kernel', 'Microkernel', 'Simple MS-DOS structure', 'Single-layer batch monitor'], answer: 1, explain: 'Microkernels (like QNX and Mach) keep only minimal IPC/scheduling in kernel space and run drivers/FS as isolated user-space servers.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'E', q: 'Linux is classically classified as which type of kernel architecture (enhanced with Loadable Kernel Modules)?', options: ['Pure microkernel', 'Monolithic kernel', 'Exokernel', 'Unikernel'], answer: 1, explain: 'Linux is a monolithic kernel that supports dynamically Loadable Kernel Modules (LKMs).', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'E', q: 'Which sequence represents the correct order of stages during computer booting?', options: ['POST → BIOS → Kernel → Bootloader → Login', 'Power-On → BIOS/UEFI → POST → Bootloader (GRUB) → Kernel init → Login', 'Power-On → Bootloader → POST → BIOS → Login', 'BIOS → Kernel → POST → MBR → Login'], answer: 1, explain: 'Booting runs Power-On → BIOS/UEFI firmware → POST hardware check → MBR/GPT Bootloader → Kernel init (PID 1) → Login.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'M', q: 'What is the maximum disk size supported by a legacy 512-byte Master Boot Record (MBR) partition table (with 512-byte sectors)?', options: ['512 GB', '2 TB', '16 TB', '128 TB'], answer: 1, explain: 'MBR uses 32-bit LBA sector counts: 2^{32} × 512 B = 2 TB. Disks larger than 2 TB require GPT (UEFI).', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'E', q: 'Which file access method allows jumping straight to logical block `k` without reading blocks `0` through `k − 1`?', options: ['Sequential access', 'Direct (Random) access', 'Tape-stream access', 'Linear scan access'], answer: 1, explain: 'Direct (random) access views a file as numbered blocks and reads or writes any block `k` directly.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'Which directory structure allows shared files and subdirectories without permitting cycles?', options: ['Single-level directory', 'Two-level directory', 'Tree-structured directory', 'Acyclic-graph directory'], answer: 3, explain: 'An acyclic-graph directory supports shared files/directories (via links) while forbidding cycles.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'You create a hard link `b.txt` to an existing file `a.txt`, and then delete `a.txt`. What happens when you open `b.txt`?', options: ['It fails with a broken-link error', 'It opens normally and contains all original data', 'It opens as an empty 0-byte file', 'The filesystem automatically crashes'], answer: 1, explain: 'A hard link shares the same inode as `a.txt`. Deleting `a.txt` only drops the link count from 2 to 1, so the data remains intact.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'M', q: 'Which statement is TRUE about a symbolic (soft) link compared to a hard link in Linux?', options: ['A symbolic link shares the exact same inode number as the target', 'A symbolic link can point to a file on a different filesystem or partition', 'Deleting the target file keeps a symbolic link valid', 'A symbolic link increments the target inode link count'], answer: 1, explain: 'Because a symbolic link has its own inode storing a pathname string, it can cross filesystems and link to directories—unlike hard links.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'Which file allocation method provides the fastest random access but suffers severely from external fragmentation?', options: ['Contiguous allocation', 'Linked allocation', 'Indexed allocation', 'FAT allocation'], answer: 0, explain: 'Contiguous allocation computes block `i` as `start + i` in O(1) time, but free space fragments into scattered holes.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'M', q: 'How does the MS-DOS / USB FAT (File Allocation Table) filesystem improve upon basic linked allocation?', options: ['It eliminates all disk blocks', 'It moves block pointers into one table that can be cached in RAM for faster random access', 'It requires all files to be strictly contiguous', 'It uses triple indirect inodes'], answer: 1, explain: 'FAT extracts next-block pointers into a dedicated table; caching the FAT in RAM lets the OS follow block chains without disk seeks.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'H', q: 'A Unix inode has 12 direct pointers, 1 single indirect, and 1 double indirect pointer (no triple indirect). With 2 KB blocks and 4-byte block pointers, how many data blocks can the double indirect pointer alone address?', options: ['512 blocks', '262,144 blocks', '1,048,576 blocks', '65,536 blocks'], answer: 1, explain: 'Pointers per block P = 2048 / 4 = 512. Double indirect addresses P^{2} = 512^{2} = 262,144 blocks.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'H', q: 'A Unix filesystem has 4 KB disk blocks and 4-byte block pointers. Each inode has 12 direct, 1 single indirect, 1 double indirect, and 1 triple indirect pointer. The maximum file size is approximately:', options: ['4 MB', '4 GB', '4 TB', '64 TB'], answer: 2, explain: 'P = 4096 / 4 = 1024 = 2^{10}. Triple indirect gives P^{3} × 4 KB = 2^{30} × 2^{12} B = 2^{42} B = 4 TB (plus 4 GB + 4 MB + 48 KB).', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'M', q: 'A 32 GB hard disk uses 4 KB blocks and tracks free space with a bit vector (1 bit per block). How much memory does the bitmap require?', options: ['256 KB', '512 KB', '1 MB', '4 MB'], answer: 2, explain: 'Total blocks = 32 GB / 4 KB = 2^{35} / 2^{12} = 2^{23} blocks. Bitmap size = 2^{23} bits = 2^{20} bytes = 1 MB.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'In a free-space bitmap using 32-bit words (`1 = free`), words 0, 1 and 2 are all 0, and word 3 has its first `1` at 0-indexed offset 7. What is the first free block number?', options: ['71', '96', '103', '135'], answer: 2, explain: 'Block # = 32 × 3 + 7 = 96 + 7 = 103.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'E', q: 'Which free-space management technique stores `(starting_block_address, number_of_contiguous_free_blocks)` pairs?', options: ['Bit vector', 'Linked free list', 'Grouping', 'Counting'], answer: 3, explain: 'Counting stores the starting address and length of each contiguous run of free blocks.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'M', q: 'A magnetic hard disk spins at 6000 RPM. What is its average rotational latency?', options: ['2.5 ms', '5.0 ms', '10.0 ms', '20.0 ms'], answer: 1, explain: 'One full rotation = 60,000 / 6000 = 10 ms; average rotational latency = half a rotation = 10 / 2 = 5.0 ms.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'E', q: 'Which disk scheduling algorithm is also known as the Elevator algorithm?', options: ['FCFS', 'SSTF', 'SCAN', 'C-LOOK'], answer: 2, explain: 'SCAN sweeps back and forth from one end of the disk to the other like an elevator serving floors along its path.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'M', q: 'Which disk scheduling algorithm can cause starvation of requests located far from the current head position?', options: ['FCFS', 'SSTF', 'SCAN', 'C-SCAN'], answer: 1, explain: 'SSTF always picks the closest request; a continuous stream of nearby requests can starve a distant cylinder indefinitely.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'H', q: 'A disk (cylinders 0–199) has head at `50` and pending queue `82, 170, 43, 140, 24, 16, 190`. What is the total head movement using **SCAN** moving toward `199` first?', options: ['315 cylinders', '332 cylinders', '349 cylinders', '642 cylinders'], answer: 1, explain: 'SCAN toward 199: moves 50 → 199 (149 cylinders), then reverses 199 → 16 (183 cylinders). Total = 149 + 183 = 332 cylinders.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'H', q: 'Using the same queue `82, 170, 43, 140, 24, 16, 190` (`0–199`), head at `50`, moving toward `199` first, what is the total head movement using **LOOK**?', options: ['296 cylinders', '314 cylinders', '332 cylinders', '340 cylinders'], answer: 1, explain: 'LOOK stops at highest request 190 (190 − 50 = 140), then reverses to lowest request 16 (190 − 16 = 174). Total = 140 + 174 = 314 cylinders.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'E', q: 'Which RAID level provides maximum performance through striping but offers ZERO fault tolerance?', options: ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 10'], answer: 0, explain: 'RAID 0 uses pure block striping with no mirroring or parity; failure of any single drive loses the entire array.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'M', q: 'An array of 5 identical 4 TB disks is configured in **RAID 5**. What is the usable storage capacity and how many simultaneous disk failures can it survive?', options: ['20 TB, 0 failures', '16 TB, 1 failure', '12 TB, 2 failures', '10 TB, 2 failures'], answer: 1, explain: 'RAID 5 usable capacity = (N − 1) × C = (5 − 1) × 4 TB = 16 TB, and it survives any 1 disk failure.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'M', q: 'What is the minimum number of disks required for **RAID 6**, and how many simultaneous disk failures can it tolerate?', options: ['3 disks, 1 failure', '3 disks, 2 failures', '4 disks, 2 failures', '4 disks, 3 failures'], answer: 2, explain: 'RAID 6 stores dual distributed parity (P and Q), requiring at least 4 disks and tolerating any 2 simultaneous disk failures.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'E', q: 'In Linux, which directory stores system-wide configuration files such as `passwd` and `fstab`?', options: ['/bin', '/etc', '/var', '/dev'], answer: 1, explain: '`/etc` holds host-specific system configuration files; `/bin` holds binaries, `/var` holds logs/variable data, and `/dev` holds device files.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'Which Linux command grants read, write and execute to the owner, read and execute to the group, and read-only to others on `run.sh`?', options: ['chmod 644 run.sh', 'chmod 754 run.sh', 'chmod 755 run.sh', 'chmod 764 run.sh'], answer: 1, explain: 'Owner rwx = 4+2+1 = 7; Group r-x = 4+0+1 = 5; Others r-- = 4+0+0 = 4 → `chmod 754 run.sh`.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'E', q: 'In a Linux shell, what is the difference between `cmd > out.txt` and `cmd >> out.txt`?', options: ['`>` appends and `>>` overwrites', '`>` overwrites `out.txt` while `>>` appends to `out.txt`', '`>` redirects stderr and `>>` redirects stdin', 'Both commands behave identically'], answer: 1, explain: 'Single `>` truncates/overwrites the destination file; double `>>` appends output to the end of the file.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Kernel vs Shell in one sentence?', a: 'The Kernel is the privileged OS core (mode bit 0) managing hardware; the Shell is a user-mode command interpreter (`bash`, `cmd`) calling kernel services via system calls.' },
    { q: 'Mode bit values for Kernel Mode vs User Mode?', a: 'Mode bit = 0 → Kernel Mode (Ring 0); Mode bit = 1 → User Mode (Ring 3).' },
    { q: 'Total processes and new children after n unconditional fork() calls?', a: 'Total processes = 2^{n}; new child processes = 2^{n} − 1.' },
    { q: 'What does SPOOLing stand for and what does it use as a buffer?', a: 'Simultaneous Peripheral Operations On-Line; uses magnetic disk as a fast buffer for slow peripherals like printers.' },
    { q: 'Primary goal of Multiprogramming vs Time-sharing vs Multiprocessing?', a: 'Multiprogramming = maximise CPU utilisation (1 CPU); Time-sharing = minimise response time (time slice); Multiprocessing = true parallelism (2+ physical CPUs).' },
    { q: 'Hard RTOS vs Soft RTOS?', a: 'Hard RTOS guarantees strict deadlines with zero tolerance for misses (pacemakers, avionics); Soft RTOS tolerates occasional misses with degraded quality (streaming).' },
    { q: 'Monolithic vs Microkernel vs Hybrid OS examples?', a: 'Monolithic = Linux; Microkernel = QNX, Mach, MINIX 3; Hybrid = Windows NT/10/11, macOS (XNU).' },
    { q: 'Six stages of the OS booting sequence?', a: 'Power-On → BIOS/UEFI → POST → MBR/GPT Bootloader (GRUB) → Kernel Init (PID 1: init/systemd) → User Login.' },
    { q: 'Hard link vs Symbolic (soft) link when the original file is deleted?', a: 'Hard link shares the same inode so data survives (until link count = 0); Symbolic link stores a pathname and becomes a broken/dangling link.' },
    { q: 'Which file allocation method has external fragmentation vs no random access?', a: 'Contiguous has external fragmentation (but fastest random access); Linked has no external fragmentation (but only sequential access unless using cached FAT).' },
    { q: 'Unix inode max file size formula?', a: 'P = B / p pointers per block; Max Size = (d + P + P^{2} + P^{3}) × B.' },
    { q: 'Free-space bitmap size formula and first free block formula?', a: 'Size = (Disk Size / Block Size) / 8 bytes; Block # = (bits per word) × (zero words) + offset of first 1 bit.' },
    { q: 'Average rotational latency formula in milliseconds?', a: 'Avg Rotational Latency = 30,000 / RPM ms (= half of one full disk revolution).' },
    { q: 'Key difference between SCAN and LOOK disk scheduling?', a: 'SCAN travels all the way to the extreme disk ends (0 or max); LOOK reverses at the furthest pending request.' },
    { q: 'RAID 0 vs RAID 1 vs RAID 5 vs RAID 6 usable capacity & fault tolerance?', a: 'RAID 0: N, 0 faults; RAID 1: N/2, 1/pair; RAID 5: N − 1 (min 3), 1 fault; RAID 6: N − 2 (min 4), 2 faults.' },
    { q: 'What is RAID 10 (1+0)?', a: 'Stripe of mirrors (RAID 1 pairs striped with RAID 0): min 4 disks, N/2 usable capacity, survives 1 failure per mirrored pair.' },
    { q: 'Linux `/etc`, `/bin`, `/home`, `/var`, `/dev` roles?', a: '`/etc` = config files, `/bin` = user binaries, `/home` = user folders, `/var` = variable logs/spools, `/dev` = device files.' },
    { q: 'Linux `chmod` octal values for r, w, x and `>` vs `>>`?', a: 'r = 4, w = 2, x = 1 (e.g., `754` = `rwxr-xr--`). `>` overwrites output file; `>>` appends.' }
  ]
});
})();
