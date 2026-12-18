/* FULL CHAPTER — Protection, Security and Recovery in Operating Systems (STET Paper II CS, unit "Operating System").
   Fills the gap listed on the Syllabus page: "OS protection (domains, access matrix, access control lists, capability lists)
   and OS-level security and recovery". Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an
   `engine` spec are recomputed by tests/tests.html ("Protection chapter") with app/js/engines.js. Practice is AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }

/* 1. Dual mode and protection rings */
var ringsSvg = (function () {
  var o = '<svg viewBox="0 0 640 300" role="img" aria-label="Protection rings drawn as four circles one inside the other. Ring 0 in the centre is the kernel, with the most privilege. Rings 1 and 2 are for device drivers in some designs. Ring 3, the outer ring, is user applications with the least privilege. On the right, dual mode: a mode bit of 0 means kernel mode and 1 means user mode; a system call or interrupt switches to kernel mode and the return switches back." style="' + S + '">';
  var cx = 160, cy = 150, R = [130, 98, 66, 34], F = ['var(--surface2)', 'var(--surface)', 'var(--accent-soft)', 'var(--brand-soft)'];
  R.forEach(function (r, i) { o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + F[i] + '" stroke="var(--line)" stroke-width="1.5"/>'; });
  o += t(cx, cy + 5, 'Ring 0', { anchor: 'middle', bold: true, size: 12 }) + t(cx, cy - 46, 'Ring 1', { anchor: 'middle', size: 11, fill: 'var(--ink2)' }) + t(cx, cy - 78, 'Ring 2', { anchor: 'middle', size: 11, fill: 'var(--ink2)' }) + t(cx, cy - 108, 'Ring 3: user programs', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(cx, cy + 22, 'kernel', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(160, 296, 'more privilege towards the centre', { anchor: 'middle', size: 11, fill: 'var(--muted)' });
  o += '<rect x="340" y="40" width="270" height="70" rx="8" fill="var(--surface)" stroke="var(--brand)" stroke-width="2"/>' + t(475, 68, 'User mode (mode bit = 1)', { anchor: 'middle', bold: true }) + t(475, 90, 'applications; no privileged instructions', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += '<rect x="340" y="190" width="270" height="70" rx="8" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2"/>' + t(475, 218, 'Kernel mode (mode bit = 0)', { anchor: 'middle', bold: true }) + t(475, 240, 'OS code; all instructions allowed', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += '<path d="M420,112 L420,186" stroke="var(--accent)" stroke-width="2.2" fill="none"/><path d="M414,176 L420,188 L426,176" stroke="var(--accent)" stroke-width="2.2" fill="none"/>' + t(410, 145, 'system call,', { anchor: 'end', size: 11, fill: 'var(--accent)' }) + t(410, 160, 'interrupt, trap', { anchor: 'end', size: 11, fill: 'var(--accent)' });
  o += '<path d="M530,188 L530,114" stroke="var(--brand)" stroke-width="2.2" fill="none"/><path d="M524,124 L530,112 L536,124" stroke="var(--brand)" stroke-width="2.2" fill="none"/>' + t(540, 152, 'return from', { size: 11, fill: 'var(--brand)' }) + t(540, 167, 'system call', { size: 11, fill: 'var(--brand)' });
  return o + '</svg>';
})();

/* 2. Access matrix sliced into ACLs (columns) and capability lists (rows) */
var sliceSvg = (function () {
  var doms = ['D1', 'D2', 'D3', 'D4'], objs = ['F1', 'F2', 'F3', 'Printer'], cell = { 'D1F1': 'read', 'D1F3': 'read', 'D2Printer': 'print', 'D3F2': 'read', 'D3F3': 'execute', 'D4F1': 'read, write', 'D4F3': 'read, write' };
  var x0 = 110, y0 = 60, w = 100, h = 38, o = '<svg viewBox="0 0 640 300" role="img" aria-label="An access matrix with domains D1 to D4 as rows and objects F1, F2, F3 and Printer as columns. The column for F3 is highlighted and labelled access control list: it is stored with the object. The row for D4 is highlighted and labelled capability list: it is stored with the domain." style="' + S + '">';
  o += '<rect x="' + (x0 + 2 * w) + '" y="' + (y0 - 30) + '" width="' + w + '" height="' + (h * 4 + 30) + '" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>';
  o += '<rect x="' + (x0 - 80) + '" y="' + (y0 + 3 * h) + '" width="' + (w * 4 + 80) + '" height="' + h + '" fill="none" stroke="var(--brand)" stroke-width="2.5"/>';
  objs.forEach(function (ob, j) { o += t(x0 + j * w + w / 2, y0 - 10, ob, { anchor: 'middle', bold: true }); });
  doms.forEach(function (d, i) {
    o += t(x0 - 40, y0 + i * h + 24, d, { anchor: 'middle', bold: true });
    objs.forEach(function (ob, j) { o += '<rect x="' + (x0 + j * w) + '" y="' + (y0 + i * h) + '" width="' + w + '" height="' + h + '" fill="none" stroke="var(--line)"/>' + t(x0 + j * w + w / 2, y0 + i * h + 24, cell[d + ob] || '', { anchor: 'middle', size: 12 }); });
  });
  o += t(x0 + 2.5 * w, y0 + 4 * h + 28, 'column = access control list of F3', { anchor: 'middle', bold: true, size: 12, fill: 'var(--accent)' }) + t(x0 + 2.5 * w, y0 + 4 * h + 44, '(kept with the object)', { anchor: 'middle', size: 11, fill: 'var(--accent)' });
  o += t(x0 + 4 * w + 12, y0 + 3 * h + 16, 'row = capability', { size: 12, bold: true, fill: 'var(--brand)' }) + t(x0 + 4 * w + 12, y0 + 3 * h + 32, 'list of D4', { size: 12, bold: true, fill: 'var(--brand)' }) + t(x0 + 4 * w + 12, y0 + 3 * h + 48, '(kept with the domain)', { size: 11, fill: 'var(--brand)' });
  return o + '</svg>';
})();

/* 3. Reading a UNIX permission string */
var permSvg = (function () {
  var ch = ['-', 'r', 'w', 'x', 'r', '-', 'x', 'r', '-', '-'], o = '<svg viewBox="0 0 640 230" role="img" aria-label="The permission string -rwxr-x r-- split into parts: the first character is the file type (dash for a regular file, d for a directory), then three groups of three characters for owner, group and others. rwx is 4 plus 2 plus 1 equals 7, r-x is 4 plus 1 equals 5, r-- is 4. So the octal value is 754." style="' + S + '">';
  ch.forEach(function (c, i) { var x = 60 + i * 52; o += '<rect x="' + x + '" y="40" width="46" height="46" rx="6" fill="' + (i === 0 ? 'var(--surface2)' : i < 4 ? 'var(--brand-soft)' : i < 7 ? 'var(--accent-soft)' : 'var(--surface)') + '" stroke="var(--line)"/>' + t(x + 23, 71, c, { anchor: 'middle', bold: true, size: 20 }); });
  o += t(83, 112, 'type', { anchor: 'middle', size: 12, fill: 'var(--ink2)' }) + t(83, 128, '- file, d dir', { anchor: 'middle', size: 11, fill: 'var(--muted)' });
  [['owner (u)', '4 + 2 + 1 = 7', 190], ['group (g)', '4 + 0 + 1 = 5', 346], ['others (o)', '4 + 0 + 0 = 4', 502]].forEach(function (g) { o += '<path d="M' + (g[2] - 70) + ',96 L' + (g[2] - 70) + ',104 L' + (g[2] + 70) + ',104 L' + (g[2] + 70) + ',96" fill="none" stroke="var(--ink2)" stroke-width="1.5"/>' + t(g[2], 124, g[0], { anchor: 'middle', bold: true, size: 13 }) + t(g[2], 144, g[1], { anchor: 'middle', size: 12 }); });
  o += t(320, 185, 'r = 4 (read)   w = 2 (write)   x = 1 (execute)', { anchor: 'middle', size: 13 }) + t(320, 212, 'chmod 754 file  gives  -rwxr-xr--', { anchor: 'middle', size: 14, bold: true, fill: 'var(--brand)' });
  return o + '</svg>';
})();

/* 4. Bell-LaPadula and Biba */
var blpSvg = (function () {
  var lv = ['Top secret', 'Secret', 'Confidential', 'Unclassified'], o = '<svg viewBox="0 0 640 260" role="img" aria-label="Security levels from top: top secret, secret, confidential, unclassified. A subject at the secret level may read secret and lower levels but not top secret: no read up. It may write to secret and higher levels but not lower: no write down. This is the Bell-LaPadula model for confidentiality. The Biba model for integrity reverses both rules." style="' + S + '">';
  lv.forEach(function (l, i) { o += '<rect x="160" y="' + (20 + i * 50) + '" width="200" height="40" rx="6" fill="' + (i === 1 ? 'var(--brand-soft)' : 'var(--surface)') + '" stroke="var(--line)"/>' + t(260, 45 + i * 50, l + (i === 1 ? ' (subject)' : ''), { anchor: 'middle', bold: i === 1 }); });
  function arc(side, y1, y2, col, dash) { var x = side < 0 ? 158 : 362, bx = x + side * 42; return '<path d="M' + x + ',' + y1 + ' C' + bx + ',' + y1 + ' ' + bx + ',' + y2 + ' ' + (x + side * 2) + ',' + y2 + '" fill="none" stroke="' + col + '" stroke-width="2.2"' + (dash ? ' stroke-dasharray="5 3"' : '') + '/>'; }
  o += arc(1, 84, 40, 'var(--bad)') + t(408, 66, '✗ read up', { fill: 'var(--bad)', bold: true, size: 12 });
  o += arc(1, 96, 140, 'var(--ok)') + t(408, 124, '✓ read down', { fill: 'var(--ok)', bold: true, size: 12 });
  o += arc(-1, 84, 40, 'var(--ok)', true) + t(112, 66, '✓ write up', { anchor: 'end', fill: 'var(--ok)', bold: true, size: 12 });
  o += arc(-1, 96, 190, 'var(--bad)', true) + t(112, 150, '✗ write down', { anchor: 'end', fill: 'var(--bad)', bold: true, size: 12 });
  o += t(60, 240, 'dashed = write', { size: 11, fill: 'var(--muted)' }) + t(400, 240, 'solid = read', { size: 11, fill: 'var(--muted)' });
  o += t(500, 30, 'Bell-LaPadula (secrecy):', { bold: true, size: 12 }) + t(500, 48, 'no read up, no write down', { size: 12 }) + t(500, 180, 'Biba (integrity):', { bold: true, size: 12 }) + t(500, 198, 'no read down, no write up', { size: 12 });
  return o + '</svg>';
})();

/* 5. Full, incremental and differential backups */
var backupSvg = (function () {
  var o = '<svg viewBox="0 0 640 250" role="img" aria-label="Two rows of a week of backups. Top row, incremental: a full backup on Sunday, then each day saves only what changed since the previous day, so restoring after Thursday needs Sunday plus Monday, Tuesday, Wednesday and Thursday. Bottom row, differential: a full backup on Sunday, then each day saves everything changed since Sunday, so the boxes grow; restoring after Thursday needs only Sunday and Thursday." style="' + S + '">';
  var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'];
  days.forEach(function (d, i) { o += t(110 + i * 110, 22, d, { anchor: 'middle', bold: true }); });
  function row(y, label, widths, need) {
    var s = t(20, y + 24, label, { size: 12, bold: true });
    widths.forEach(function (w, i) { var x = 110 + i * 110; s += '<rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="36" rx="5" fill="' + (i === 0 ? 'var(--brand-soft)' : 'var(--accent-soft)') + '" stroke="' + (need.indexOf(i) >= 0 ? 'var(--brand)' : 'var(--line)') + '" stroke-width="' + (need.indexOf(i) >= 0 ? 2.5 : 1) + '"/>' + t(x, y + 23, i === 0 ? 'full' : '+Δ', { anchor: 'middle', size: 11 }); });
    return s;
  }
  o += row(40, 'Incr.', [90, 24, 24, 24, 24], [0, 1, 2, 3, 4]) + t(330, 100, 'restore after Thu: full + Mon + Tue + Wed + Thu (5 sets, small daily backups)', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  o += row(130, 'Diff.', [90, 24, 40, 56, 72], [0, 4]) + t(330, 190, 'restore after Thu: full + Thu only (2 sets, but each day’s backup grows)', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  o += t(320, 232, 'Highlighted boxes are the ones you need to restore.', { anchor: 'middle', size: 11, fill: 'var(--muted)' });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-os-protection', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 300,
  title: 'Protection, Security and Recovery in Operating Systems',
  sources: [
    { label: 'Standard text this chapter is aligned with (concepts, not copied text): Silberschatz, Galvin & Gagne, Operating System Concepts — chapters on protection (goals, principles, domains, access matrix and its implementations, revocation) and security (the security problem, program and system threats, user authentication); also the file-system implementation chapter (consistency checking, log-structured file systems, backup and restore).' },
    { label: 'Tanenbaum & Bos, Modern Operating Systems (security chapter: protection domains, ACLs and capabilities, Bell-LaPadula and Biba models, authentication). UNIX permission bits, umask, setuid/setgid/sticky bit follow the POSIX behaviour documented in the chmod and umask manual pages.' },
    { label: 'Syllabus: STET Computer Science (Paper II) unit "Operating System" as reported (docs/OFFICIAL_SYLLABUS_REGISTER.md): "…; protection, security and recovery". This chapter fills the gap shown on the Syllabus page.' },
    { label: 'Calculation engine: app/js/engines.js (E.perm, E.umask, E.pwSpace, E.accessMatrix, E.backupRestore). Every engine-tagged example is recomputed by tests/tests.html → "Protection chapter".' }
  ],
  verifiedNote: 'Original explanations written for this platform, aligned with Silberschatz and Tanenbaum. The access-matrix example uses the classic four-domain, four-object layout found in standard texts, with our own wording. The password-cracking speeds in the examples are round numbers chosen for practice, not measured figures. No verified previous-year question text on OS protection is available in this project’s sources, so none is shown as a PYQ; all practice questions are labelled AI-generated.',
  intro: {
    about: 'An operating system shares one machine among many programs and many users. This chapter is about keeping them from harming each other and about getting the system back after something goes wrong. **Protection** is the set of mechanisms inside the OS that control which process may use which resource: dual mode, protection domains, the access matrix, access control lists and capability lists, and UNIX permissions. **Security** is the wider job of defending the system and its data against attackers: threats such as Trojan horses, viruses and worms, user authentication and passwords, and the main defences. **Recovery** is how the OS restores a consistent state after a crash or a loss: consistency checking, journaling, and full, incremental and differential backups.',
    why: 'The STET Computer Science syllabus lists “protection, security and recovery” in its Operating System unit. Expect one-line questions (access matrix rows and columns, ACL vs capability, the meaning of chmod 754, setuid, Trojan horse vs worm, Bell-LaPadula rules, Orange Book classes) and short numericals (octal ↔ rwx, umask results, password combinations, which backups are needed for a restore).',
    outcomes: [
      'Tell protection from security, and state the principle of least privilege',
      'Explain dual-mode operation, privileged instructions and protection rings',
      'Describe protection domains and domain switching (including UNIX setuid)',
      'Build an access matrix and use the copy, owner, control and switch rights',
      'Convert an access matrix into access control lists and capability lists, and compare them',
      'Convert UNIX permissions between octal and rwx form, and work out umask results',
      'Compare DAC, MAC (Bell-LaPadula, Biba) and RBAC',
      'Name and tell apart program threats (Trojan horse, trap door, logic bomb, buffer overflow, virus) and system threats (worm, port scan, denial of service)',
      'Explain password storage with salted hashes, one-time passwords and multi-factor authentication, and compute a password space',
      'Explain OS recovery: consistency checking, journaling, and full, incremental and differential backups'
    ],
    prereq: ['Processes and system calls (chapter OS.1–OS.2)', 'Files, directories and file systems (chapter OS.5)', 'Binary and octal numbers (chapter DL.1)']
  },
  topics: [
  /* ------------------------------------------------------------ 1 */
  { id: 'p1', title: '1. Protection and security: the goals', level: 1, blocks: [
    { t: 'p', text: 'In a multi-user, multiprogramming system many processes run at once. Without control, one buggy or malicious program could overwrite another program’s memory, read someone else’s files or keep the CPU forever. The OS therefore checks every attempt to use a resource — a file, a memory segment, a printer, the CPU itself — against rules about who may do what.' },
    { t: 'table', head: ['', 'Protection', 'Security'], rows: [['Question it answers', 'Which process or user may use which resource, and how?', 'How is the system defended against attack, inside and outside?'], ['Nature', 'internal mechanism of the OS', 'wider policy and defence, including people and the network'], ['Examples', 'mode bit, access matrix, ACLs, file permissions', 'passwords, encryption, firewalls, antivirus, audit logs'], ['Fails when', 'the rules are wrong or not checked', 'an attacker gets round the rules (e.g. stolen password)']] },
    { t: 'p', text: 'Two design principles run through the whole chapter. The **principle of least privilege** says each program, user and system part should get only the rights it needs for its task, and only for as long as it needs them, so that a mistake or a break-in does limited damage. The **need-to-know principle** is the same idea applied at each moment: a process should be able to reach only the objects it currently needs. A third idea is the **separation of policy and mechanism**: the mechanism (how checks are done) is built into the OS once; the policy (what is allowed) is set by administrators and users and can change without rewriting the OS.' },
    { t: 'callout', kind: 'analogy', text: 'Think of a school. Protection is the set of locks and the register of who holds which key. Security is the whole plan to keep the school safe: the guard at the gate, checking ID cards, the CCTV log, and what to do if a key is stolen.' },
    { t: 'p', text: 'The security problem is often summed up by three goals, the **CIA triad**: **confidentiality** (only the right people can read the data), **integrity** (data is changed only in allowed ways) and **availability** (the system and data are usable when needed). An attack breaks one or more of these: stealing data breaks confidentiality, changing marks breaks integrity, and flooding a server breaks availability.' },
    { t: 'hinglish', text: 'Protection = OS ke andar ke niyam (kaunsa process kaunsi file/memory use kar sakta hai). Security = bahar aur andar dono hamlon se bachav (password, antivirus, firewall). Least privilege = utna hi adhikaar jitna kaam ke liye zaroori.' },
    { t: 'check', id: 'p1c', q: { type: 'mcq', q: 'The principle of least privilege means:', options: ['every user is an administrator', 'each program or user gets only the rights it needs', 'privileges are given to the user with least seniority', 'only the kernel may run programs'], answer: 1, explain: 'Give only the rights needed, so that a mistake or attack does limited damage.' } }
  ] },
  /* ------------------------------------------------------------ 2 */
  { id: 'p2', title: '2. Hardware support: dual mode, privileged instructions and rings', level: 2, blocks: [
    { t: 'p', text: 'Protection starts in the hardware. The CPU has a **mode bit**: **kernel mode** (also called supervisor, system or privileged mode; mode bit 0) and **user mode** (mode bit 1). Instructions that could harm the system — changing the timer, doing I/O directly, turning interrupts off, changing the memory-protection registers, halting the CPU — are **privileged instructions**. They run only in kernel mode; if a user program tries one, the hardware raises a **trap** and the OS stops the program.' },
    { t: 'svg', title: 'Rings and dual mode', svg: ringsSvg, caption: 'Most operating systems use just two levels: kernel (ring 0) and user (ring 3).' },
    { t: 'p', text: 'A user program asks for a protected service through a **system call**. The call causes a trap that switches the CPU to kernel mode and jumps to a fixed OS routine; when the service is done the OS returns to user mode. So user code never runs with kernel privileges. Three other hardware pieces complete the picture: **memory protection** (base and limit registers, or page tables, stop a process from touching memory outside its own space), **I/O protection** (all I/O instructions are privileged) and the **timer** (an interrupt every few milliseconds returns control to the OS so no process can keep the CPU forever).' },
    { t: 'p', text: 'Some processors provide more than two levels, called **protection rings**. Intel x86 has four rings, 0 to 3. MULTICS, an influential 1960s system, used rings numbered 0 to 7: code in ring i can use everything that ring i + 1 can, and more. A ring is really a nested set of protection domains (next section).' },
    { t: 'table', head: ['Privileged (kernel mode only)', 'Non-privileged (allowed in user mode)'], rows: [['set the timer; disable interrupts', 'read the time of day'], ['I/O instructions; load base/limit registers', 'add, compare, jump'], ['switch to kernel mode; halt', 'make a system call (trap instruction)']] },
    { t: 'callout', kind: 'trap', text: '“Read the clock” is not privileged; “set the timer” is. “Switch from user to kernel mode” is privileged (only a trap or interrupt may do it); the trap/system-call instruction itself is not.' },
    { t: 'check', id: 'p2c', q: { type: 'mcq', q: 'Which of these must be a privileged instruction?', options: ['Add two registers', 'Read the time of day', 'Turn off interrupts', 'Make a system call'], answer: 2, explain: 'A user program that could disable interrupts could keep the CPU forever.' } }
  ] },
  /* ------------------------------------------------------------ 3 */
  { id: 'p3', title: '3. Protection domains and domain switching', level: 2, blocks: [
    { t: 'p', text: 'The things the OS protects are called **objects**: hardware objects (CPU, memory segments, printers, disks) and software objects (files, programs, semaphores). Each object has a set of operations — a file can be read, written, executed; a printer can only print. A **process** should be able to use only the objects it is allowed, and only in the allowed ways.' },
    { t: 'p', text: 'A **protection domain** is a set of **access rights**, each written as a pair ⟨object, set of rights⟩. For example D = {⟨file F, {read, write}⟩, ⟨printer, {print}⟩}. Every process runs inside one domain at a time. Domains may overlap: two domains can both have read on the same file.' },
    { t: 'list', items: ['A domain can be a **user**: all processes of that user get the same rights (UNIX: the user ID).', 'A domain can be a **process**: each process has its own rights.', 'A domain can be a **procedure**: each function has its own local rights (very fine-grained).'] },
    { t: 'p', text: 'The link between a process and its domain may be **static** (fixed for the life of the process) or **dynamic** (the process can **switch domain**). Static association makes least privilege hard, because the process would need, for its whole life, every right it ever needs. Dynamic association lets a process switch to a more powerful domain just for the part of the job that needs it.' },
    { t: 'h', text: 'Domain switching in UNIX: setuid' },
    { t: 'p', text: 'In UNIX the domain is the user ID. Each executable file has a **setuid** bit. When a program with setuid on is run, the process takes the user ID of the **file’s owner** (not of the user who ran it) for as long as it runs. The classic example is the `passwd` command: it is owned by root with setuid set, so an ordinary user can run it to change their own password, which means writing to a system file that only root may change. When the program ends, the user is back in their own domain. The **setgid** bit does the same with the group ID.' },
    { t: 'callout', kind: 'warn', text: 'A setuid-root program runs with full administrator rights. A bug in such a program (for example a buffer overflow) can hand an attacker the whole system, so administrators keep the number of setuid programs small. This is least privilege in practice.' },
    { t: 'hinglish', text: 'Domain = ⟨object, rights⟩ ka set. Process ek samay mein ek domain mein chalta hai. UNIX mein domain = user ID. setuid program file ke malik ki ID se chalta hai — jaise passwd root ki ID se chalta hai.' },
    { t: 'check', id: 'p3c', q: { type: 'mcq', q: 'When a user runs a program whose setuid bit is set, the process runs with the user ID of:', options: ['the user who ran it', 'the owner of the program file', 'the root user always', 'the parent process’s group'], answer: 1, explain: 'setuid = set the user ID to the file owner’s for the run.' } }
  ] },
  /* ------------------------------------------------------------ 4 */
  { id: 'p4', title: '4. The access matrix', level: 2, blocks: [
    { t: 'p', text: 'The **access matrix** is the general model of protection. **Rows are domains**, **columns are objects**, and the entry access(i, j) is the set of operations a process in domain Dᵢ may perform on object Oⱼ. The matrix is the **policy**; the OS’s job (the **mechanism**) is to check every operation against it: a process in Dᵢ may do operation op on Oⱼ only if op ∈ access(i, j).' },
    { t: 'table', title: 'An access matrix', head: ['Domain ↓ / Object →', 'F1', 'F2', 'F3', 'Printer'], rows: [['D1', 'read', '', 'read', ''], ['D2', '', '', '', 'print'], ['D3', '', 'read', 'execute', ''], ['D4', 'read, write', '', 'read, write', '']], caption: 'An empty cell means no access at all.' },
    { t: 'example', n: '4.1', level: 1, title: 'Checking a request against the matrix',
      engine: { fn: 'accessMatrix', args: ['D1: F1 read; F3 read\nD2: Printer print\nD3: F2 read; F3 execute\nD4: F1 read,write; F3 read,write', 'D3 F3 read'], expect: { request: { domain: 'D3', object: 'F3', right: 'read', allowed: false, cell: 'execute' } } },
      problem: 'Using the matrix above, may a process in D3 read F3? May a process in D4 write F1?',
      steps: ['Find row D3, column F3: the entry is {execute}.', '“read” is not in {execute} → **denied**. (A program file can be executable without being readable.)', 'Row D4, column F1 is {read, write} → write is **allowed**.'],
      answer: 'D3 reading F3: denied. D4 writing F1: allowed.', verify: 'Always look up the single cell (row = domain, column = object).' },
    { t: 'h', text: 'Special rights that change the matrix' },
    { t: 'p', text: 'A static matrix is not enough: users create files, share them and take back access. The model adds rights that allow controlled changes to the matrix itself:' },
    { t: 'table', head: ['Right', 'Written as', 'Allows'], rows: [
      ['Copy', 'R* (e.g. read*)', 'a process in that domain may copy right R into another domain’s entry in the same column (same object). Variants: transfer (the copier loses R) and limited copy (only R, without the *, is copied)'],
      ['Owner', 'owner', 'a process in that domain may add or remove any right in that object’s column'],
      ['Control', 'control (on a domain object)', 'a process in Dᵢ may remove rights from the row of domain Dⱼ'],
      ['Switch', 'switch (on a domain object)', 'a process in Dᵢ may switch to domain Dⱼ (domains themselves are columns)']] },
    { t: 'example', n: '4.2', level: 2, title: 'Using copy and owner rights',
      problem: 'D2 has {read*} on file F, D1 has {owner} on F, and D3 has nothing on F. (a) What can a process in D2 do for D3? (b) What can a process in D1 do?',
      steps: ['(a) read* means D2 may copy “read” into another domain’s entry for F. It can give D3 {read} (limited copy gives plain read, so D3 cannot pass it on).', '(b) owner on F lets D1 add or remove any right in F’s column: it can give D3 write, or take read away from D2.'],
      answer: '(a) D2 can give D3 read on F. (b) D1 can change every entry in F’s column.', verify: 'Copy works along a column (same object); control works along a row (same domain).' },
    { t: 'callout', kind: 'shortcut', text: 'Copy and owner act on a **column** (one object). Control acts on a **row** (one domain). Switch lets a process move from one row to another.' },
    { t: 'check', id: 'p4c', q: { type: 'mcq', q: 'In an access matrix, the rows and columns represent:', options: ['users and passwords', 'domains and objects', 'objects and domains', 'processes and threads'], answer: 1, explain: 'Rows = domains, columns = objects, entries = sets of rights.' } }
  ] },
  /* ------------------------------------------------------------ 5 */
  { id: 'p5', title: '5. Implementing the matrix: ACLs, capability lists and more', level: 2, blocks: [
    { t: 'p', text: 'A real matrix is huge and mostly empty (a university server may have thousands of users and millions of files, but each user touches few files). So the OS never stores it as a table. There are four main ways to store it:' },
    { t: 'svg', title: 'Slicing the matrix', svg: sliceSvg, caption: 'Store it by column → access control lists. Store it by row → capability lists.' },
    { t: 'table', head: ['Method', 'How it stores the matrix', 'Strength', 'Weakness'], rows: [
      ['Global table', 'a list of triples ⟨domain, object, rights⟩', 'simple', 'too big to keep in memory; hard to give a right to “everyone”'],
      ['Access control list (ACL)', 'each object keeps the list of ⟨domain, rights⟩ for its column', 'easy to see and change who can use an object; easy to revoke', 'checking means searching the list on every access; hard to find everything one domain can do'],
      ['Capability list (C-list)', 'each domain keeps a list of ⟨object, rights⟩ for its row; a capability is like a ticket', 'fast check: holding the capability is the proof', 'hard to revoke (copies may be anywhere); hard to see who can use an object'],
      ['Lock-key', 'each object has a list of locks; each domain a list of keys; access if a key matches a lock', 'flexible, efficient revocation (change the lock)', 'more bookkeeping']] },
    { t: 'example', n: '5.1', level: 2, title: 'Matrix to ACLs and capability lists',
      engine: { fn: 'accessMatrix', args: ['D1: F1 read; F3 read\nD2: Printer print\nD3: F2 read; F3 execute\nD4: F1 read,write; F3 read,write'], expect: { acl: { F1: [{ domain: 'D1', rights: ['read'] }, { domain: 'D4', rights: ['read', 'write'] }], F3: [{ domain: 'D1', rights: ['read'] }, { domain: 'D3', rights: ['execute'] }, { domain: 'D4', rights: ['read', 'write'] }], Printer: [{ domain: 'D2', rights: ['print'] }], F2: [{ domain: 'D3', rights: ['read'] }] } } },
      problem: 'Write the ACL of every object and the capability list of D4 for the matrix in section 4.',
      steps: ['Read each column, skipping empty cells: F1 → (D1, read), (D4, read write).', 'F2 → (D3, read). F3 → (D1, read), (D3, execute), (D4, read write). Printer → (D2, print).', 'Read row D4: capability list = (F1, read write), (F3, read write).'],
      answer: 'ACL(F1) = {D1: read; D4: read, write}; ACL(F2) = {D3: read}; ACL(F3) = {D1: read; D3: execute; D4: read, write}; ACL(Printer) = {D2: print}. C-list(D4) = {F1: read, write; F3: read, write}.', verify: 'Every non-empty cell appears exactly once in the ACLs and exactly once in the C-lists ✓.' },
    { t: 'p', text: '**Capabilities must be protected** from forgery: a process must not be able to make up a capability. Systems do this by keeping C-lists in memory only the OS can touch, or by tagging each memory word in hardware as “capability” or “data”. Historic capability-based systems include Hydra and the Cambridge CAP system.' },
    { t: 'h', text: 'Revocation of access rights' },
    { t: 'p', text: 'Taking a right back raises four questions: is it immediate or delayed, selective (some users) or general (all), partial (some rights) or total, temporary or permanent? With ACLs, revocation is easy: delete the entry from the object’s list. With capabilities it is hard because copies are spread over many domains. Known techniques are **reacquisition** (capabilities are deleted from time to time and must be asked for again), **back-pointers** (the object keeps pointers to all its capabilities), **indirection** (capabilities point to a global table entry that can be deleted) and **keys** (each capability carries a key that must match the object’s master key; changing the master key revokes all).' },
    { t: 'callout', kind: 'fact', text: 'Real systems mix the two: UNIX and Windows (NTFS) keep ACLs (or permission bits) with files and check them once at open(); the open file descriptor then works like a capability for later reads and writes.' },
    { t: 'check', id: 'p5c', q: { type: 'mcq', q: 'A capability list is associated with:', options: ['each object', 'each domain', 'each password', 'each disk block'], answer: 1, explain: 'A C-list is a row of the matrix: everything one domain may do.' } }
  ] },
  /* ------------------------------------------------------------ 6 */
  { id: 'p6', title: '6. UNIX permissions, chmod and umask', level: 2, blocks: [
    { t: 'p', text: 'UNIX and Linux use a compact ACL: every file has an **owner**, a **group**, and nine permission bits — read, write and execute for the owner (u), the group (g) and all others (o). `ls -l` shows them as a 10-character string; the first character is the type (- regular file, d directory, l link). Each group of three is a 3-bit number: r = 4, w = 2, x = 1.' },
    { t: 'svg', title: 'Reading -rwxr-xr--', svg: permSvg, caption: 'Add the values in each group of three to get one octal digit.' },
    { t: 'example', n: '6.1', level: 1, title: 'Octal to rwx',
      engine: { fn: 'perm', args: ['754'], expect: { symbolic: 'rwxr-xr--', owner: 'read write execute', group: 'read execute', others: 'read' } },
      problem: 'What does `chmod 754 report.sh` give?',
      steps: ['7 = 4 + 2 + 1 → rwx for the owner.', '5 = 4 + 1 → r-x for the group.', '4 → r-- for others.'],
      answer: 'rwxr-xr-- : owner read/write/execute, group read/execute, others read only.', verify: 'Back to octal: 4+2+1, 4+0+1, 4+0+0 = 7 5 4 ✓.' },
    { t: 'example', n: '6.2', level: 1, title: 'rwx to octal',
      engine: { fn: 'perm', args: ['rw-r-----'], expect: { octal: '640' } },
      problem: 'Write rw-r----- in octal.',
      steps: ['rw- = 4 + 2 = 6.', 'r-- = 4.', '--- = 0.'],
      answer: '640', verify: '640 is the usual mode for a private file that the group may read ✓.' },
    { t: 'p', text: 'On a **directory**, the same bits mean something different: **r** lets you list the names in it, **w** lets you create, delete or rename files in it, and **x** lets you enter it (cd) and reach files inside. That is why deleting a file depends on the directory’s w bit, not on the file’s own bits.' },
    { t: 'h', text: 'Special bits: setuid, setgid and sticky' },
    { t: 'table', head: ['Bit', 'Octal', 'Shows as', 'Effect'], rows: [['setuid', '4000', 's in owner’s x place (rwsr-xr-x = 4755)', 'program runs with the file owner’s user ID'], ['setgid', '2000', 's in group’s x place', 'program runs with the file’s group ID; on a directory, new files get the directory’s group'], ['sticky', '1000', 't in others’ x place (rwxrwxrwt = 1777)', 'on a shared directory such as /tmp, only a file’s owner (or root) may delete or rename it']], caption: 'A capital S or T means the special bit is set but the underlying x bit is not.' },
    { t: 'example', n: '6.3', level: 2, title: 'Reading special bits',
      engine: { fn: 'perm', args: ['-rwsr-xr-x'], expect: { octal: '4755', setuid: true, sticky: false } },
      problem: '`ls -l /usr/bin/passwd` shows -rwsr-xr-x. What is the octal mode, and what does the s mean?',
      steps: ['The s is in the owner’s execute place → setuid (4000) is set and owner x is set.', 'Bits: rws = 7, r-x = 5, r-x = 5.', 'Mode = 4000 + 755 = **4755**.'],
      answer: '4755; anyone may run passwd, and it then runs with the owner’s (root’s) user ID.', verify: 'This is exactly the setuid example from section 3 ✓.' },
    { t: 'h', text: 'umask: default permissions for new files' },
    { t: 'p', text: 'When a program creates a file, UNIX starts from **666** (rw-rw-rw-) for ordinary files and **777** for directories (new files are not made executable by default), then **removes** the bits that are set in the **umask**. The removal is a bitwise AND with NOT umask, not subtraction — the result is the same as subtraction only when the umask does not try to remove bits that are already 0.' },
    { t: 'formula', html: 'file mode = 666 AND (NOT umask) &nbsp;&nbsp; directory mode = 777 AND (NOT umask)', name: 'umask', vars: [['umask', 'the bits to switch OFF, written in octal (e.g. 022)']] },
    { t: 'example', n: '6.4', level: 2, title: 'Effect of umask 022 and 027',
      engine: { fn: 'umask', args: ['027'], expect: { file: '640', dir: '750' } },
      problem: 'With umask 022, and then with umask 027, what are the permissions of a new file and a new directory?',
      steps: ['umask 022 removes w from group and others: files 666 → **644** (rw-r--r--), directories 777 → **755** (rwxr-xr-x).', 'umask 027 removes w from group, and r, w, x from others: files 666 → **640** (rw-r-----), directories 777 → **750** (rwxr-x---).'],
      answer: '022: 644 and 755. 027: 640 and 750.', verify: 'Others get nothing with 027 ✓.' },
    { t: 'example', n: '6.5', level: 3, title: 'Why umask is not plain subtraction',
      engine: { fn: 'umask', args: ['033'], expect: { file: '644', dir: '744' } },
      problem: 'What file mode does umask 033 give?',
      steps: ['Subtracting would give 666 − 033 = 633, which is wrong.', 'Do it bit by bit: 3 = -wx. The w bit of group and others is removed; their x bit is already 0, so nothing more changes.', 'Group 6 (rw-) → r-- = 4; others 6 → 4. File mode = **644**.'],
      answer: '644 (rw-r--r--); directories get 744.', verify: 'A mask can only switch bits off, never “borrow” ✓.' },
    { t: 'lab', lab: 'protection', name: 'Protection and security calculator', text: 'Convert any permission between octal and rwx, try a umask, turn an access matrix into ACLs and capability lists, and work out a password space.' },
    { t: 'check', id: 'p6c', q: { type: 'mcq', q: 'What permission does `chmod 640 file` set?', options: ['rw-r-----', 'rwxr-----', 'rw-rw----', 'r--r-----'], answer: 0, explain: '6 = rw-, 4 = r--, 0 = ---.' } }
  ] },
  /* ------------------------------------------------------------ 7 */
  { id: 'p7', title: '7. Access control models: DAC, MAC and RBAC', level: 2, blocks: [
    { t: 'table', head: ['Model', 'Who decides access', 'Example'], rows: [
      ['DAC — discretionary access control', 'the owner of each object, at their discretion', 'UNIX permission bits, Windows ACLs: you chmod your own file'],
      ['MAC — mandatory access control', 'the system, from security labels; users cannot override', 'military classification; SELinux policies'],
      ['RBAC — role-based access control', 'rights are given to roles (teacher, clerk, admin); users are given roles', 'a school ERP where a “teacher” role may enter marks']] },
    { t: 'p', text: 'DAC is flexible but weak against Trojan horses: a malicious program run by you has all your rights and can copy your secret file to a public one. MAC stops this because labels travel with the data and the owner cannot lower them. RBAC suits organisations: when a teacher leaves, removing one role takes away all the right rights at once, and least privilege is easy to apply role by role.' },
    { t: 'svg', title: 'Bell-LaPadula rules for a subject at Secret', svg: blpSvg, caption: 'Both are MAC models built on ordered security levels; Biba reverses the four arrows. The system, not the file’s owner, sets the levels.' },
    { t: 'p', text: 'The **Bell-LaPadula** model protects **confidentiality**. Its *simple security property* says a subject may read an object only at its own level or below (**no read up**). Its *-**property** (star property) says a subject may write only at its own level or above (**no write down**), so a secret process cannot leak data into an unclassified file. The **Biba** model protects **integrity** and reverses both rules: **no read down** (do not let low-quality data contaminate you) and **no write up** (do not let a low-integrity subject corrupt trusted data).' },
    { t: 'callout', kind: 'shortcut', text: 'Bell-LaPadula keeps secrets from going DOWN: no read up, no write down. Biba keeps dirt from going UP: no read down, no write up.' },
    { t: 'check', id: 'p7c', q: { type: 'mcq', q: 'The Bell-LaPadula “no write down” rule is mainly meant to protect:', options: ['availability', 'integrity', 'confidentiality', 'performance'], answer: 2, explain: 'It stops secret data being written into a lower-level (less protected) object.' } }
  ] },
  /* ------------------------------------------------------------ 8 */
  { id: 'p8', title: '8. Security threats', level: 2, blocks: [
    { t: 'p', text: 'Security must be applied at four levels: **physical** (locked server rooms), **human** (users tricked into giving passwords — social engineering, phishing), **operating system** (bugs, weak defaults) and **network** (data intercepted or servers flooded). A system is only as secure as its weakest level. Threats to the OS are usually grouped into program threats and system/network threats.' },
    { t: 'table', title: 'Program threats', head: ['Threat', 'What it is', 'How to recognise it in a question'], rows: [
      ['Trojan horse', 'a program that does something harmful while pretending to be useful; it misuses the rights of the user who runs it', '“looks like a game/login screen but steals data”'],
      ['Trap door (back door)', 'a hidden way into a program or system left by its designer, bypassing normal checks', '“secret password known only to the programmer”'],
      ['Logic bomb', 'harmful code that waits until a condition (a date, an event) is true', '“deletes files if the programmer is removed from payroll”'],
      ['Stack / buffer overflow', 'sending more input than a buffer holds, overwriting the return address so the program runs the attacker’s code', '“unchecked input length”, gets(), strcpy()'],
      ['Virus', 'code that attaches itself to a host program or file and spreads when the host runs; needs a host and usually a user action', '“infects other files”']] },
    { t: 'table', title: 'System and network threats', head: ['Threat', 'What it is'], rows: [
      ['Worm', 'a standalone program that copies itself across a network on its own, using a flaw in other systems; needs no host file (the 1988 Morris worm slowed much of the early Internet)'],
      ['Port scanning', 'probing a machine’s ports to find services with known weaknesses; often the first step of an attack'],
      ['Denial of service (DoS)', 'overloading a system so legitimate users cannot use it; distributed DoS (DDoS) uses many machines at once — an attack on availability'],
      ['Spyware, ransomware', 'programs that secretly collect data, or encrypt the user’s files and demand payment']] },
    { t: 'table', title: 'Kinds of virus', head: ['Type', 'Where it hides / how it works'], rows: [['File virus', 'attaches to executable files'], ['Boot virus', 'infects the boot sector; runs before the OS loads'], ['Macro virus', 'written in a document macro language (e.g. in office files)'], ['Polymorphic', 'changes its code each time to escape signature-based detection'], ['Encrypted', 'carries its body encrypted with a small decryptor'], ['Stealth', 'hides its changes from the OS and antivirus'], ['Multipartite', 'infects several parts (boot sector, memory, files)'], ['Armored', 'made hard to analyse and remove']] },
    { t: 'callout', kind: 'trap', text: 'Virus vs worm is the favourite question: a **virus needs a host** program and spreads when the host is run; a **worm is self-contained** and spreads by itself over the network.' },
    { t: 'hinglish', text: 'Trojan = bhala program dikhe par andar se nuksaan. Virus = doosre program se chipakta hai. Worm = khud network par failta hai, host ki zaroorat nahi. Logic bomb = shart poori hone par phatta hai. DoS = server ko itna busy karna ki asli user use na kar sake.' },
    { t: 'check', id: 'p8c', q: { type: 'mcq', q: 'A program that copies itself over a network without needing a host file is a:', options: ['virus', 'worm', 'Trojan horse', 'logic bomb'], answer: 1, explain: 'Worms are standalone and self-propagating.' } }
  ] },
  /* ------------------------------------------------------------ 9 */
  { id: 'p9', title: '9. User authentication and passwords', level: 2, blocks: [
    { t: 'p', text: 'Every protection rule depends on the OS knowing who the user really is. **Authentication** is based on one or more factors: something you **know** (password, PIN), something you **have** (a phone receiving a one-time code, a smart card, a hardware key) and something you **are** (fingerprint, face, iris — biometrics). Using two or more different factors is **multi-factor (two-factor) authentication**; a password plus a code sent to your phone is the everyday example.' },
    { t: 'p', text: 'The OS should never store passwords as plain text. It stores a **one-way hash** of each password: when you log in, it hashes what you type and compares hashes. A **salt** — a random value stored with each user’s hash and mixed into the password before hashing — makes two users with the same password get different hashes and defeats precomputed tables of hashes (rainbow tables). In Linux the hashes live in /etc/shadow, which only root can read; /etc/passwd holds the other account details. **One-time passwords** (OTP) are valid for a single login, so a stolen one is useless afterwards.' },
    { t: 'formula', html: 'number of passwords = N<sup>L</sup> &nbsp;&nbsp; bits of strength = L × log<sub>2</sub> N &nbsp;&nbsp; worst-case time = N<sup>L</sup> / guesses per second', name: 'Password space (brute force)', vars: [['N', 'number of possible characters'], ['L', 'password length'], ['average time', 'half the worst case']] },
    { t: 'example', n: '9.1', level: 2, title: 'A short lowercase password',
      engine: { fn: 'pwSpace', args: [26, 4, 1000], expect: { combos: 456976, seconds: 456.976 } },
      problem: 'A 4-letter password uses only lowercase letters. An attacker can try 1000 guesses a second. How many passwords are possible, and how long does trying all of them take?',
      steps: ['N = 26, L = 4 → 26⁴ = 456 976 passwords.', 'Worst case = 456 976 / 1000 = 456.976 s ≈ 7.6 minutes; on average half of that, about 3.8 minutes.'],
      answer: '456 976 passwords; about 7.6 minutes to try them all.', verify: '26² = 676 and 676² = 456 976 ✓.' },
    { t: 'example', n: '9.2', level: 3, title: 'A longer mixed password',
      engine: { fn: 'pwSpace', args: [62, 8, 1000000000], expect: { combos: 218340105584896 } },
      problem: 'An 8-character password uses lowercase, uppercase and digits (62 characters). At a hypothetical 10⁹ guesses per second, how long does an exhaustive search take?',
      steps: ['N = 62, L = 8 → 62⁸ = 218 340 105 584 896 ≈ 2.18 × 10¹⁴.', 'Time = 2.18 × 10¹⁴ / 10⁹ ≈ 218 340 s ≈ 2.5 days (average ≈ 1.3 days).', 'Strength = 8 × log₂ 62 ≈ 47.6 bits.'],
      answer: 'About 2.18 × 10¹⁴ passwords, about 2.5 days at 10⁹ guesses per second.', verify: 'Each extra character multiplies the time by 62: 9 characters would take about 5 months ✓.' },
    { t: 'callout', kind: 'why', text: 'Length beats complexity: adding characters grows the space exponentially, while adding a few symbols to the alphabet only grows the base. This is why long passphrases are recommended, and why systems slow attackers down with slow hash functions and lock-outs after failed attempts.' },
    { t: 'check', id: 'p9c', q: { type: 'mcq', q: 'Why is a salt added before hashing a password?', options: ['to make the password shorter', 'so that identical passwords give different stored hashes', 'to encrypt the hash with a key', 'so the password can be recovered later'], answer: 1, explain: 'A per-user random salt defeats precomputed hash tables and hides equal passwords.' } }
  ] },
  /* ------------------------------------------------------------ 10 */
  { id: 'p10', title: '10. Defences and security evaluation', level: 2, blocks: [
    { t: 'list', items: ['**Encryption** of files, disks and network traffic (covered in the Network Security chapter): even if data is stolen it cannot be read.', '**Firewalls** filter network traffic between trusted and untrusted networks by address, port and protocol.', '**Intrusion detection systems (IDS)**: signature-based (match known attack patterns) or anomaly-based (flag behaviour that differs from normal).', '**Anti-malware** scanning, mostly signature-based, plus behaviour monitoring.', '**Auditing and logging**: recording logins, failures and file accesses so that attacks can be found and traced.', '**Sandboxing**: running untrusted code with very few rights (least privilege again).', '**Keeping software patched** to close known holes; disabling unneeded services to reduce the attack surface.'] },
    { t: 'h', text: 'The Orange Book (TCSEC)' },
    { t: 'p', text: 'The US Department of Defense’s **Trusted Computer System Evaluation Criteria (TCSEC)**, known as the **Orange Book**, graded systems into four divisions, from least to most secure: **D** (minimal protection), **C** (discretionary protection: C1, C2), **B** (mandatory protection: B1, B2, B3) and **A** (verified protection: A1). It has since been replaced internationally by the **Common Criteria**, but its classes still appear in exams.' },
    { t: 'table', head: ['Class', 'Name', 'Key feature'], rows: [['D', 'Minimal protection', 'evaluated but failed higher classes'], ['C1', 'Discretionary security protection', 'users and permissions (DAC)'], ['C2', 'Controlled access protection', 'DAC per individual user, plus auditing'], ['B1', 'Labeled security protection', 'security labels and mandatory access control'], ['B2', 'Structured protection', 'formal security policy model; covert channels studied'], ['B3', 'Security domains', 'reference monitor; strict separation'], ['A1', 'Verified design', 'formal verification of the design']] },
    { t: 'callout', kind: 'trap', text: 'In the Orange Book, A1 is the highest and D the lowest. Within a division a higher number is stronger (B3 > B1). MAC starts at B1.' },
    { t: 'check', id: 'p10c', q: { type: 'mcq', q: 'In TCSEC (Orange Book), mandatory access control with security labels is first required at class:', options: ['C1', 'C2', 'B1', 'A1'], answer: 2, explain: 'B1, “labeled security protection”.' } }
  ] },
  /* ------------------------------------------------------------ 11 */
  { id: 'p11', title: '11. Recovery: consistency, journaling and backups', level: 2, blocks: [
    { t: 'p', text: 'A crash (power cut, kernel panic) can stop the OS in the middle of updating a file system. Creating a file, for example, changes the directory, the free-space list and an inode or FAT entry; if only some of these reach the disk, the file system is **inconsistent** — blocks may be lost, or marked both free and in use. The OS must detect and repair this, and must also protect users against losing data altogether.' },
    { t: 'table', head: ['Technique', 'How it works'], rows: [
      ['Consistency checking', 'after a crash a checker (fsck in UNIX/Linux, chkdsk in Windows) scans the file-system structures, compares the directory and allocation information and repairs differences; slow on large disks'],
      ['Log-structured / journaling file system', 'each metadata change is first written as a transaction to a log (journal); after a crash the OS replays committed transactions and discards incomplete ones, so recovery takes seconds (ext3/ext4, NTFS, XFS)'],
      ['Copy-on-write and snapshots', 'new data is written to new blocks and pointers are switched at the end, so the old version stays valid; snapshots keep read-only views of earlier states (e.g. ZFS)'],
      ['Backup and restore', 'copies of data on other media (another disk, tape, cloud) to recover from disk failure, deletion or ransomware'],
      ['RAID', 'redundant disks keep data available when a disk fails (see the storage chapter); RAID is not a backup, since a deleted file is deleted on every mirror']] },
    { t: 'h', text: 'Full, incremental and differential backups' },
    { t: 'table', head: ['Type', 'Copies', 'Backup time and space', 'To restore you need'], rows: [
      ['Full', 'everything', 'most', 'the latest full backup only'],
      ['Incremental', 'files changed since the last backup of any kind', 'least each day', 'the last full + every incremental after it, in order'],
      ['Differential', 'files changed since the last full backup', 'grows each day', 'the last full + the latest differential']] },
    { t: 'svg', title: 'A week of backups', svg: backupSvg, caption: 'Incremental saves time when backing up; differential saves time when restoring.' },
    { t: 'example', n: '11.1', level: 2, title: 'Which backups do you need?',
      engine: { fn: 'backupRestore', args: ['incremental', 4], expect: { count: 5 } },
      problem: 'A full backup is taken on day 0 and an incremental backup at the end of each of days 1 to 4. The disk fails on day 5. Which backups are needed to restore, and how many sets is that?',
      steps: ['Incremental backups each hold only the changes of one day.', 'So we need the full (day 0) and every incremental: days 1, 2, 3 and 4, restored in that order.'],
      answer: '5 sets: full + incrementals 1, 2, 3, 4.', verify: 'Missing any one incremental would lose that day’s changes ✓.' },
    { t: 'example', n: '11.2', level: 2, title: 'The same week with differentials',
      engine: { fn: 'backupRestore', args: ['differential', 4], expect: { sets: ['full (day 0)', 'differential day 4'], count: 2 } },
      problem: 'Same as 11.1, but a differential backup is taken at the end of each of days 1 to 4.',
      steps: ['Each differential holds every change since day 0.', 'Day 4’s differential already contains the changes of days 1–4.'],
      answer: '2 sets: full + differential day 4.', verify: 'Faster restore, but day 4’s differential is the largest of the week ✓.' },
    { t: 'callout', kind: 'tip', text: 'A common rule for real backups is 3-2-1: three copies of the data, on two different kinds of media, with one copy kept off-site.' },
    { t: 'check', id: 'p11c', q: { type: 'mcq', q: 'A journaling file system mainly helps by:', options: ['encrypting every file', 'recovering quickly and consistently after a crash', 'compressing data', 'removing the need for backups'], answer: 1, explain: 'Replaying the log restores consistency without a full scan of the disk.' } }
  ] },
  /* ------------------------------------------------------------ 12 */
  { id: 'p12', title: '12. Exam facts, traps and revision', level: 1, blocks: [
    { t: 'table', title: 'One-line facts', head: ['Question', 'Answer'], rows: [
      ['Access matrix rows / columns', 'domains / objects'], ['Column of the matrix', 'access control list (with the object)'], ['Row of the matrix', 'capability list (with the domain)'], ['Easiest to revoke', 'ACL'],
      ['Right shown by *', 'copy right'], ['Mode bit 0 / 1', 'kernel / user'], ['Domain in UNIX', 'user ID'], ['setuid / setgid / sticky in octal', '4000 / 2000 / 1000'],
      ['chmod 755', 'rwxr-xr-x'], ['umask 022 → file / dir', '644 / 755'], ['/tmp permissions', 'drwxrwxrwt (1777)'], ['Bell-LaPadula', 'no read up, no write down (confidentiality)'],
      ['Biba', 'no read down, no write up (integrity)'], ['Highest Orange Book class', 'A1'], ['Worm vs virus', 'worm is standalone; virus needs a host'], ['Restore with incrementals', 'last full + all incrementals since']] },
    { t: 'callout', kind: 'trap', text: 'Five traps: (1) ACL and capability list swapped; (2) umask done by subtraction; (3) “x” on a directory means “enter”, not “run”; (4) Bell-LaPadula and Biba rules swapped; (5) RAID called a backup.' },
    { t: 'steps', title: 'Method summary', items: ['Permission questions: split into three groups of three; r = 4, w = 2, x = 1.', 'umask: start from 666 (file) or 777 (dir) and switch off the mask bits.', 'Access matrix: row = domain, column = object; look up one cell.', 'ACL = read a column; C-list = read a row; skip empty cells.', 'Password space: Nᴸ; time = Nᴸ / rate; average half.', 'Backups: incremental → full + all since; differential → full + latest.'] },
    { t: 'hinglish', text: 'Yaad rakho: matrix ka column = ACL (object ke saath), row = capability list (domain ke saath). chmod: r=4, w=2, x=1. umask 022 → file 644, folder 755. Bell-LaPadula: upar mat padho, neeche mat likho.' }
  ] }
  ],
  exam: {
    prelims: ['Goals and principles of protection; least privilege', 'Dual mode, privileged instructions, rings', 'Domains and setuid', 'Access matrix and special rights', 'ACL vs capability list; revocation', 'UNIX permissions, special bits, umask', 'DAC, MAC (Bell-LaPadula, Biba), RBAC', 'Program and system threats', 'Authentication, hashing, salt, OTP, MFA', 'Orange Book classes', 'Recovery: fsck, journaling, backups'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on OS protection and security is available in this project’s verified sources, so none is shown as a PYQ. The topic is listed in the STET Computer Science syllabus unit on Operating System (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['Protection = internal OS control of who may use which resource; security = defence against attack. Goals: confidentiality, integrity, availability.', 'Least privilege: give only the rights needed, only while needed.', 'Hardware support: mode bit (0 kernel, 1 user), privileged instructions, memory protection, timer; rings 0–3 on x86.', 'A domain is a set of ⟨object, rights⟩ pairs; UNIX domains are user IDs; setuid switches to the file owner’s ID.', 'Access matrix: rows = domains, columns = objects; special rights copy (*), owner, control, switch.', 'ACL = column, stored with the object, easy revocation; capability list = row, stored with the domain, fast checks, hard revocation.', 'UNIX: r = 4, w = 2, x = 1 for owner, group, others; setuid 4000, setgid 2000, sticky 1000; new file = 666 AND NOT umask.', 'DAC (owner decides), MAC (system labels: Bell-LaPadula no read up/no write down; Biba the reverse), RBAC (roles).', 'Threats: Trojan, trap door, logic bomb, buffer overflow, virus (needs host), worm (standalone), port scan, DoS.', 'Store salted password hashes; MFA combines know/have/are; password space Nᴸ.', 'Orange Book: D < C1 < C2 < B1 < B2 < B3 < A1.', 'Recovery: fsck/chkdsk, journaling, snapshots; backups full, incremental (full + all since), differential (full + latest).'],
    dates: [['1960s', 'MULTICS introduces protection rings'], ['1983', 'US DoD Orange Book (TCSEC) first published (reissued 1985)'], ['1988', 'Morris worm spreads across the early Internet']],
    terms: [['Object', 'a resource the OS protects (file, memory, printer…)'], ['Domain', 'a set of access rights ⟨object, rights⟩'], ['Access matrix', 'domains × objects table of rights'], ['ACL', 'per-object list of who may do what'], ['Capability', 'an unforgeable ticket naming an object and rights'], ['setuid', 'run a program with its owner’s user ID'], ['umask', 'bits removed from the default mode of new files'], ['Salt', 'random value mixed into a password before hashing'], ['Journaling', 'logging metadata changes so a crash can be recovered quickly']],
    memory: ['ACL = Attached to the object (column); Capability = Carried by the domain (row).', '“Read 4, Write 2, eXecute 1” — 7 is everything.', 'BLP: “No Read Up, No Write Down” — secrets sink, never rise into view.']
  },
  formulaSheet: [['Permission digit', 'r = 4, w = 2, x = 1 (sum per group)'], ['Special bits', 'setuid 4000, setgid 2000, sticky 1000'], ['umask', 'file = 666 AND NOT mask; dir = 777 AND NOT mask'], ['Password space', 'N^L; bits = L × log₂N'], ['Brute-force time', 'N^L / rate (average half)'], ['Restore set', 'incremental: full + all since; differential: full + latest']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'Protection, as opposed to security, refers to:', options: ['defence against network attackers only', 'internal mechanisms controlling access to resources', 'physical locks on the server room', 'antivirus software'], answer: 1, explain: 'Protection is the OS mechanism; security is the wider defence.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'In dual-mode operation, the mode bit for kernel mode is usually:', options: ['0', '1', '2', '3'], answer: 0, explain: '0 = kernel (monitor) mode, 1 = user mode.', label: 'AI-generated practice' },
    { id: 'q3', type: 'mcq', difficulty: 'M', q: 'Which instruction should be privileged?', options: ['Load base and limit registers', 'Read the clock', 'Add two numbers', 'Compare two registers'], answer: 0, explain: 'Changing memory-protection registers would let a process escape its space.', label: 'AI-generated practice' },
    { id: 'q4', type: 'mcq', difficulty: 'E', q: 'A protection domain is:', options: ['a set of ⟨object, rights⟩ pairs', 'a network address', 'a part of the disk', 'a type of virus'], answer: 0, explain: 'Each domain lists objects and the operations allowed on them.', label: 'AI-generated practice' },
    { id: 'q5', type: 'mcq', difficulty: 'M', q: 'In an access matrix, an access control list corresponds to:', options: ['a row', 'a column', 'a diagonal', 'a single cell'], answer: 1, explain: 'An ACL is one object’s column.', label: 'AI-generated practice' },
    { id: 'q6', type: 'mcq', difficulty: 'M', q: 'Which implementation of the access matrix makes revocation of a right easiest?', options: ['Capability lists', 'Access control lists', 'Global table on tape', 'Passwords'], answer: 1, explain: 'Delete the entry from the object’s ACL; capabilities may be copied everywhere.', label: 'AI-generated practice' },
    { id: 'q7', type: 'mcq', difficulty: 'M', q: 'In the access matrix, “read*” in an entry means:', options: ['read once only', 'read and copy the read right to other domains for that object', 'read all objects', 'read is denied'], answer: 1, explain: 'The asterisk is the copy right.', label: 'AI-generated practice' },
    { id: 'q8', type: 'mcq', difficulty: 'H', q: 'D1: F1 read; D3: F2 read, F3 execute; D4: F1 read,write. May a process in D3 read F3?', options: ['Yes', 'No', 'Only if D4 allows it', 'Only in kernel mode'], answer: 1, explain: 'The cell (D3, F3) is {execute}; read is not in it.', label: 'AI-generated practice', engine: { fn: 'accessMatrix', args: ['D1: F1 read\nD3: F2 read; F3 execute\nD4: F1 read,write', 'D3 F3 read'], expect: { request: { domain: 'D3', object: 'F3', right: 'read', allowed: false, cell: 'execute' } } } },
    { id: 'q9', type: 'mcq', difficulty: 'M', q: 'Which right allows a process in Dᵢ to remove rights from the row of domain Dⱼ?', options: ['copy', 'owner', 'control', 'switch'], answer: 2, explain: 'Control acts on a domain’s row.', label: 'AI-generated practice' },
    { id: 'q10', type: 'mcq', difficulty: 'E', q: '`chmod 755 file` gives:', options: ['rwxr-xr-x', 'rwxrwxr-x', 'rw-r--r--', 'rwxr--r--'], answer: 0, explain: '7 = rwx, 5 = r-x, 5 = r-x.', label: 'AI-generated practice', engine: { fn: 'perm', args: ['755'], expect: { symbolic: 'rwxr-xr-x' } } },
    { id: 'q11', type: 'mcq', difficulty: 'E', q: 'The octal form of rw-r--r-- is:', options: ['644', '640', '664', '744'], answer: 0, explain: 'rw- = 6, r-- = 4, r-- = 4.', label: 'AI-generated practice', engine: { fn: 'perm', args: ['rw-r--r--'], expect: { octal: '644' } } },
    { id: 'q12', type: 'mcq', difficulty: 'M', q: 'With umask 022, a newly created ordinary file gets:', options: ['755', '644', '666', '622'], answer: 1, explain: '666 with group and others’ w removed = 644.', label: 'AI-generated practice', engine: { fn: 'umask', args: ['022'], expect: { file: '644' } } },
    { id: 'q13', type: 'mcq', difficulty: 'H', q: 'With umask 077, a newly created directory gets:', options: ['700', '600', '077', '770'], answer: 0, explain: '777 with all group and others bits removed = 700.', label: 'AI-generated practice', engine: { fn: 'umask', args: ['077'], expect: { dir: '700' } } },
    { id: 'q14', type: 'mcq', difficulty: 'M', q: '`ls -l` shows -rwsr-xr-x. The octal mode is:', options: ['755', '4755', '2755', '1755'], answer: 1, explain: 's in the owner’s x place = setuid (4000) + 755.', label: 'AI-generated practice', engine: { fn: 'perm', args: ['-rwsr-xr-x'], expect: { octal: '4755' } } },
    { id: 'q15', type: 'mcq', difficulty: 'M', q: 'The sticky bit on /tmp ensures that:', options: ['files are never deleted', 'only a file’s owner (or root) can delete it', 'files are stored contiguously', 'everyone can execute all files'], answer: 1, explain: 'drwxrwxrwt: anyone may create, but only the owner may delete.', label: 'AI-generated practice' },
    { id: 'q16', type: 'mcq', difficulty: 'M', q: 'On a UNIX directory, the x (execute) permission allows a user to:', options: ['run the directory', 'list file names only', 'enter the directory and reach files in it', 'delete the directory'], answer: 2, explain: 'x on a directory = search/enter (cd).', label: 'AI-generated practice' },
    { id: 'q17', type: 'mcq', difficulty: 'E', q: 'In which model does the owner of a file decide who may access it?', options: ['MAC', 'DAC', 'Bell-LaPadula', 'Biba'], answer: 1, explain: 'Discretionary access control.', label: 'AI-generated practice' },
    { id: 'q18', type: 'mcq', difficulty: 'M', q: 'The Bell-LaPadula model’s two rules are:', options: ['no read down, no write up', 'no read up, no write down', 'no read up, no write up', 'no read down, no write down'], answer: 1, explain: 'It protects confidentiality: no read up, no write down.', label: 'AI-generated practice' },
    { id: 'q19', type: 'mcq', difficulty: 'M', q: 'The Biba model is concerned mainly with:', options: ['confidentiality', 'integrity', 'availability', 'speed'], answer: 1, explain: 'Biba: no read down, no write up, for integrity.', label: 'AI-generated practice' },
    { id: 'q20', type: 'mcq', difficulty: 'E', q: 'A program that looks useful but secretly misuses the user’s rights is a:', options: ['worm', 'Trojan horse', 'logic bomb', 'port scanner'], answer: 1, explain: 'A Trojan horse hides its harmful action inside a useful-looking program.', label: 'AI-generated practice' },
    { id: 'q21', type: 'mcq', difficulty: 'M', q: 'Harmful code that waits until a particular date or event is a:', options: ['trap door', 'logic bomb', 'worm', 'macro virus'], answer: 1, explain: 'A logic bomb triggers on a condition.', label: 'AI-generated practice' },
    { id: 'q22', type: 'mcq', difficulty: 'M', q: 'A virus that changes its code with every infection to avoid signature detection is:', options: ['stealth', 'polymorphic', 'boot sector', 'macro'], answer: 1, explain: 'Polymorphic viruses mutate their code.', label: 'AI-generated practice' },
    { id: 'q23', type: 'mcq', difficulty: 'E', q: 'A denial-of-service attack mainly affects:', options: ['confidentiality', 'integrity', 'availability', 'authentication'], answer: 2, explain: 'Legitimate users cannot use the service.', label: 'AI-generated practice' },
    { id: 'q24', type: 'mcq', difficulty: 'M', q: 'Using a password and a code from your phone together is an example of:', options: ['single sign-on', 'multi-factor authentication', 'biometric authentication', 'role-based access'], answer: 1, explain: 'Something you know + something you have.', label: 'AI-generated practice' },
    { id: 'q25', type: 'mcq', difficulty: 'H', q: 'How many 4-letter passwords can be made from 26 lowercase letters (repetition allowed)?', options: ['104', '17 576', '358 800', '456 976'], answer: 3, explain: '26⁴ = 456 976.', label: 'AI-generated practice', engine: { fn: 'pwSpace', args: [26, 4, 1], expect: { combos: 456976 } } },
    { id: 'q26', type: 'mcq', difficulty: 'H', q: 'A 4-digit PIN (digits 0–9) is tried at 1 guess per second. The worst-case time to try every PIN is about:', options: ['17 minutes', '2.8 hours', '1.2 days', '11.6 days'], answer: 1, explain: '10⁴ = 10 000 s ≈ 2.8 hours.', label: 'AI-generated practice', engine: { fn: 'pwSpace', args: [10, 4, 1], expect: { seconds: 10000 } } },
    { id: 'q27', type: 'mcq', difficulty: 'M', q: 'In the Orange Book (TCSEC), the highest class is:', options: ['D', 'C2', 'B3', 'A1'], answer: 3, explain: 'A1, verified design.', label: 'AI-generated practice' },
    { id: 'q28', type: 'mcq', difficulty: 'M', q: 'fsck in UNIX is used for:', options: ['file-system consistency checking and repair', 'formatting a disk', 'changing permissions', 'checking passwords'], answer: 0, explain: 'It compares directory and allocation data and repairs differences after a crash.', label: 'AI-generated practice' },
    { id: 'q29', type: 'mcq', difficulty: 'H', q: 'Full backup on day 0, incremental on days 1–6, failure on day 7. Number of backup sets needed to restore:', options: ['2', '6', '7', '8'], answer: 2, explain: 'Full + 6 incrementals = 7.', label: 'AI-generated practice', engine: { fn: 'backupRestore', args: ['incremental', 6], expect: { count: 7 } } },
    { id: 'q30', type: 'mcq', difficulty: 'M', q: 'Which statement about RAID and backups is correct?', options: ['RAID 1 replaces the need for backups', 'RAID protects against disk failure but not against accidental deletion', 'Backups protect only against disk failure', 'RAID 0 adds redundancy'], answer: 1, explain: 'A deletion is copied to every mirror at once; only a backup brings it back.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Protection vs security?', a: 'Protection = internal access control mechanisms; security = defence against attack (people, network, OS).' }, { q: 'CIA triad?', a: 'Confidentiality, integrity, availability.' },
    { q: 'Principle of least privilege?', a: 'Give only the rights needed, only while needed.' }, { q: 'Mode bit?', a: '0 = kernel mode, 1 = user mode.' },
    { q: 'Privileged instruction examples?', a: 'Set timer, disable interrupts, I/O, load base/limit registers, halt.' }, { q: 'Protection domain?', a: 'A set of ⟨object, rights⟩ pairs; a process runs in one at a time.' },
    { q: 'setuid?', a: 'Program runs with the file owner’s user ID (e.g. passwd), octal 4000.' }, { q: 'Access matrix layout?', a: 'Rows = domains, columns = objects, entries = rights.' },
    { q: 'ACL vs capability list?', a: 'ACL = column, kept with object, easy revoke. C-list = row, kept with domain, fast check, hard revoke.' }, { q: 'Copy, owner, control, switch?', a: 'Copy (*) and owner act on a column; control acts on a row; switch moves between domains.' },
    { q: 'r, w, x values?', a: '4, 2, 1. chmod 754 = rwxr-xr--.' }, { q: 'umask 022 result?', a: 'Files 644, directories 755.' },
    { q: 'Sticky bit?', a: '1000; on /tmp only the owner can delete a file (drwxrwxrwt).' }, { q: 'Bell-LaPadula vs Biba?', a: 'BLP (secrecy): no read up, no write down. Biba (integrity): no read down, no write up.' },
    { q: 'Virus vs worm?', a: 'Virus needs a host program; worm is standalone and spreads over the network.' }, { q: 'Why salt a password hash?', a: 'Equal passwords get different hashes; defeats precomputed tables.' },
    { q: 'Orange Book order?', a: 'D, C1, C2, B1, B2, B3, A1 (A1 highest).' }, { q: 'Incremental vs differential restore?', a: 'Incremental: full + all since. Differential: full + latest.' }
  ]
});
})();
