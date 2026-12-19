/* FULL CHAPTER — Network basics and models: network goals, criteria and classification by scale (PAN, LAN, CAN, MAN,
   WAN, internetworks); physical and logical topologies (bus, star, ring, dual-ring, mesh, partial mesh, tree, hybrid)
   with exact link, port and fault-tolerance formulas; layered architecture, protocols, interfaces, services,
   encapsulation/decapsulation and PDU overhead calculations; the 7-layer OSI reference model (lower and upper layers);
   the 4-layer and 5-layer TCP/IP protocol suite and OSI vs TCP/IP comparison; addressing across layers (MAC, IP, port,
   application) and hop-by-hop header changes; physical, data-link, network and upper-layer devices (NIC, repeater, hub,
   bridge, L2 switch with MAC learning, modem, router, L3 switch, gateway, WAP, firewall); collision domains and
   broadcast domains (including VLANs); exam facts, traps and revision strategy. Covers syllabus chapter CN.2 (STET Paper
   II and BPSC TRE CS units on computer networks).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples and practice items with an `engine` spec
   are recomputed by tests/tests.html ("CN network models chapter") using app/js/engines.js.
   Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

var scaleSvg = (function () {
  var o = '<svg viewBox="0 0 680 210" role="img" aria-label="Network types ordered by geographical scale: PAN up to 10 metres for personal devices, LAN up to a building or campus, MAN across a city, and WAN across countries or the globe." style="' + S + ';max-width:680px;width:100%">';
  var cols = [
    ['PAN', '1–10 m', 'Desk / person', 'Bluetooth, USB', DIM],
    ['LAN', '10 m–2 km', 'Room / campus', 'Ethernet, Wi-Fi', OK],
    ['MAN', '5–50 km', 'City / metro', 'Cable TV, Metro Eth', HI],
    ['WAN', '100+ km', 'Country / world', 'Internet, MPLS', DIM]
  ];
  cols.forEach(function (c, i) {
    var x = 18 + i * 164;
    o += rect(x, 24, 150, 156, c[4], 8);
    o += t(x + 75, 52, c[0], { anchor: 'middle', size: 17, bold: true });
    o += t(x + 75, 78, c[1], { anchor: 'middle', size: 13, bold: true, fill: ACC });
    o += t(x + 75, 108, c[2], { anchor: 'middle', size: 12 });
    o += t(x + 75, 134, c[3], { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
    o += t(x + 75, 162, i === 0 ? 'Smallest' : i === 3 ? 'Largest' : 'Scale ' + (i + 1), { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
    if (i < 3) o += arrow(x + 150, 102, x + 164, 102, ACC);
  });
  return o + '</svg>';
})();

var topoSvg = (function () {
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="Five network topologies. Bus: four nodes tapped into one backbone cable with terminators at both ends. Star: four nodes connected to a central switch. Ring: four nodes connected in a closed loop. Full mesh: four nodes with six links connecting every pair. Tree: a root connected to two intermediate nodes, each connected to two leaves." style="' + S + ';max-width:680px;width:100%">';
  // Bus
  o += rect(10, 14, 204, 114, 'var(--surface)', 6) + t(112, 34, 'Bus (1 backbone + 2 terminators)', { anchor: 'middle', size: 11, bold: true });
  o += line(32, 74, 192, 74, ACC, 2.5) + rect(24, 67, 8, 14, ACC, 1) + rect(192, 67, 8, 14, ACC, 1);
  [54, 92, 132, 170].forEach(function (x, i) { o += line(x, 74, x, 96) + circ(x, 104, 8, HI) + t(x, 108, String(i + 1), { anchor: 'middle', size: 10, bold: true }); });
  // Star
  o += rect(238, 14, 204, 114, 'var(--surface)', 6) + t(340, 34, 'Star (n links to hub/switch)', { anchor: 'middle', size: 11, bold: true });
  [[282, 56], [398, 56], [282, 110], [398, 110]].forEach(function (p, i) { o += line(340, 82, p[0], p[1]) + circ(p[0], p[1], 9, HI) + t(p[0], p[1] + 4, String(i + 1), { anchor: 'middle', size: 10, bold: true }); });
  o += rect(322, 70, 36, 24, OK, 4, ACC) + t(340, 86, 'SW', { anchor: 'middle', size: 10, bold: true });
  // Ring
  o += rect(466, 14, 204, 114, 'var(--surface)', 6) + t(568, 34, 'Ring (n links, 2 ports/node)', { anchor: 'middle', size: 11, bold: true });
  var rp = [[568, 52], [622, 82], [568, 112], [514, 82]];
  for (var i = 0; i < 4; i++) o += line(rp[i][0], rp[i][1], rp[(i + 1) % 4][0], rp[(i + 1) % 4][1], ACC, 1.8);
  rp.forEach(function (p, idx) { o += circ(p[0], p[1], 9, HI) + t(p[0], p[1] + 4, String(idx + 1), { anchor: 'middle', size: 10, bold: true }); });
  // Full Mesh
  o += rect(60, 144, 250, 114, 'var(--surface)', 6) + t(185, 164, 'Full Mesh (n = 4 → 6 links, 3 ports/node)', { anchor: 'middle', size: 11, bold: true });
  var mp = [[130, 184], [240, 184], [240, 238], [130, 238]];
  for (var a = 0; a < 4; a++) for (var b = a + 1; b < 4; b++) o += line(mp[a][0], mp[a][1], mp[b][0], mp[b][1], ACC, 1.4);
  mp.forEach(function (p, idx) { o += circ(p[0], p[1], 9, HI) + t(p[0], p[1] + 4, String(idx + 1), { anchor: 'middle', size: 10, bold: true }); });
  // Tree
  o += rect(370, 144, 250, 114, 'var(--surface)', 6) + t(495, 164, 'Tree (n = 7 → n − 1 = 6 links)', { anchor: 'middle', size: 11, bold: true });
  o += line(495, 184, 440, 212) + line(495, 184, 550, 212);
  o += line(440, 212, 412, 240) + line(440, 212, 468, 240) + line(550, 212, 522, 240) + line(550, 212, 578, 240);
  [[495, 184, 'R'], [440, 212, 'A'], [550, 212, 'B'], [412, 240, '1'], [468, 240, '2'], [522, 240, '3'], [578, 240, '4']].forEach(function (p) { o += circ(p[0], p[1], 8, p[2] === 'R' ? OK : HI) + t(p[0], p[1] + 4, p[2], { anchor: 'middle', size: 9, bold: true }); });
  return o + '</svg>';
})();

var osiSvg = (function () {
  var o = '<svg viewBox="0 0 680 320" role="img" aria-label="Side-by-side mapping of the 7-layer OSI model to the 4-layer TCP/IP model, showing the protocol data unit at each OSI layer." style="' + S + ';max-width:680px;width:100%">';
  o += t(175, 22, 'OSI Reference Model (7 layers)', { anchor: 'middle', bold: true });
  o += t(395, 22, 'PDU', { anchor: 'middle', bold: true });
  o += t(555, 22, 'TCP/IP Model (4 layers)', { anchor: 'middle', bold: true });
  var osi = [
    ['7. Application', 'Data', HI],
    ['6. Presentation', 'Data', HI],
    ['5. Session', 'Data', HI],
    ['4. Transport', 'Segment', OK],
    ['3. Network', 'Packet', DIM],
    ['2. Data Link', 'Frame', OK],
    ['1. Physical', 'Bit', DIM]
  ];
  osi.forEach(function (r, i) {
    var y = 36 + i * 38;
    o += rect(40, y, 270, 32, r[2], 4) + t(175, y + 20, r[0], { anchor: 'middle', bold: true, size: 12 });
    o += rect(340, y, 110, 32, 'var(--surface)', 4) + t(395, y + 20, r[1], { anchor: 'middle', size: 12, mono: true });
  });
  o += rect(470, 36, 175, 108, HI, 5) + t(557, 86, 'Application', { anchor: 'middle', bold: true, size: 13 }) + t(557, 104, 'HTTP, DNS, SMTP, FTP', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += rect(470, 150, 175, 32, OK, 5) + t(557, 170, 'Transport (TCP, UDP)', { anchor: 'middle', bold: true, size: 12 });
  o += rect(470, 188, 175, 32, DIM, 5) + t(557, 208, 'Internet (IP, ICMP, ARP)', { anchor: 'middle', bold: true, size: 12 });
  o += rect(470, 226, 175, 70, OK, 5) + t(557, 258, 'Network Access', { anchor: 'middle', bold: true, size: 13 }) + t(557, 276, 'Ethernet, Wi-Fi, cables', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var encapSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Encapsulation going down the sender stack: application data gains a transport header to become a segment, a network header to become a packet, and a data-link header and trailer to become a frame before going on the wire as bits." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Encapsulation: each layer wraps the payload from above', { anchor: 'middle', bold: true });
  var rows = [
    ['L7–L5 App', [['Data', 220, HI]]],
    ['L4 Transport', [['H4 (TCP/UDP)', 90, OK], ['Data', 220, HI]]],
    ['L3 Network', [['H3 (IP)', 76, DIM], ['H4', 60, OK], ['Data', 220, HI]]],
    ['L2 Data Link', [['H2 (MAC)', 76, HI], ['H3', 56, DIM], ['H4', 56, OK], ['Data', 220, HI], ['T2 (FCS)', 68, HI]]]
  ];
  rows.forEach(function (r, i) {
    var y = 42 + i * 44, x = 148;
    o += t(20, y + 20, r[0], { bold: true, size: 12 });
    r[1].forEach(function (seg) {
      o += rect(x, y, seg[1], 30, seg[2], 3) + t(x + seg[1] / 2, y + 19, seg[0], { anchor: 'middle', size: 11, bold: true });
      x += seg[1] + 2;
    });
    if (i < 3) o += arrow(104, y + 32, 104, y + 42, ACC);
  });
  o += t(340, 232, 'At the receiver, decapsulation peels off T2/H2 → H3 → H4 in reverse order and hands Data to the app.', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var deviceSvg = (function () {
  var o = '<svg viewBox="0 0 680 235" role="img" aria-label="Network devices mapped to the OSI layers where they operate: Repeater and Hub at Layer 1, Bridge and Switch at Layer 2, Router at Layer 3, and Gateway across Layers 1 to 7." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Where each network device operates in the OSI stack', { anchor: 'middle', bold: true });
  var devs = [
    ['Repeater / Hub', 'Layer 1 (Physical)', 'No address · boosts / repeats bits', 1, DIM],
    ['Bridge / L2 Switch', 'Layer 2 (Data Link)', 'MAC address · learns & forwards frames', 2, OK],
    ['Router', 'Layer 3 (Network)', 'IP address · routes packets across networks', 3, HI],
    ['Gateway', 'Layers 1–7 (All)', 'Translates between different protocols', 4, DIM]
  ];
  devs.forEach(function (d, i) {
    var y = 38 + i * 46;
    o += rect(20, y, 160, 36, d[4], 6) + t(100, y + 22, d[0], { anchor: 'middle', bold: true, size: 12 });
    o += arrow(182, y + 18, 212, y + 18, ACC);
    o += rect(214, y, 150, 36, 'var(--surface)', 6) + t(289, y + 22, d[1], { anchor: 'middle', bold: true, size: 12, fill: ACC });
    o += rect(376, y, 284, 36, 'var(--surface)', 6) + t(390, y + 22, d[2], { size: 12 });
  });
  return o + '</svg>';
})();

var domainSvg = (function () {
  var o = '<svg viewBox="0 0 680 225" role="img" aria-label="Collision domains versus broadcast domains. A 4-port hub has 1 collision domain and 1 broadcast domain. A 4-port switch has 4 collision domains and 1 broadcast domain. A 2-port router connecting two networks creates 2 broadcast domains and separates collision domains on every port." style="' + S + ';max-width:680px;width:100%">';
  var boxes = [
    ['4-port Hub (L1)', '1 collision domain', '1 broadcast domain', 'All ports share one wire', DIM],
    ['4-port Switch (L2)', '4 collision domains', '1 broadcast domain', 'Each port is isolated for collisions', OK],
    ['2-port Router (L3)', '2 collision domains', '2 broadcast domains', 'Blocks broadcasts between ports', HI]
  ];
  boxes.forEach(function (b, i) {
    var x = 18 + i * 218;
    o += rect(x, 22, 202, 182, b[4], 8);
    o += t(x + 101, 52, b[0], { anchor: 'middle', bold: true, size: 14 });
    o += rect(x + 16, 70, 170, 32, 'var(--surface)', 5) + t(x + 101, 90, b[1], { anchor: 'middle', bold: true, size: 12, fill: ACC });
    o += rect(x + 16, 112, 170, 32, 'var(--surface)', 5) + t(x + 101, 132, b[2], { anchor: 'middle', bold: true, size: 12 });
    o += t(x + 101, 174, b[3], { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-cn-network-models',
  title: 'Network Basics, Topologies, OSI & TCP/IP Models and Network Devices',
  kind: 'full',
  verifiedNote: 'Every numerical example and lookup item tagged with an engine spec is recomputed automatically by tests/tests.html ("CN network models chapter") using app/js/engines.js. Concepts follow Forouzan (Data Communications and Networking, 5th ed.), Tanenbaum (Computer Networks, 5th ed.), Kurose & Ross, and NCERT Class 12 Computer Science. Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, exam-ready chapter on how computer networks are classified by scale (PAN, LAN, CAN, MAN, WAN), how nodes are wired in physical and logical topologies, how the 7-layer OSI and 4/5-layer TCP/IP models organise communication through encapsulation, how MAC, IP and port addresses work together, and how repeaters, hubs, bridges, switches, routers and gateways operate — including collision and broadcast domain counting.',
    why: 'Network basics, topologies, OSI layers and network devices are the highest-scoring, most frequently tested questions in both Bihar STET Paper II (Computer Science) and BPSC TRE Higher Secondary Computer Science. Almost every paper asks direct questions on OSI layer responsibilities, PDU names, mesh link counts, TCP/IP mapping, hub vs switch vs router, and collision/broadcast domains.',
    outcomes: [
      'Classify any real-world network as PAN, LAN, CAN, MAN or WAN and distinguish intranet, extranet and the Internet.',
      'Calculate links, ports per node, max hops and single-point-of-failure risks for mesh, star, bus, ring, dual-ring, tree and partial-mesh topologies.',
      'Explain layered architecture, protocols, interfaces, encapsulation/decapsulation, and compute header overhead and link efficiency.',
      'State the exact functions, PDUs, protocols and addressing of all seven OSI layers and map them cleanly to the 4-layer and 5-layer TCP/IP models.',
      'Trace how MAC addresses change hop-by-hop while IP addresses and port numbers stay end-to-end across routers.',
      'Trace Layer-2 switch MAC learning (flood, forward, filter) and count exact collision domains and broadcast domains for hubs, switches, routers and VLANs.'
    ],
    prereq: [
      'CN.1 Data communication basics (simplex/half/full duplex, guided and unguided media, bit rate)',
      'Basic binary and powers of 2 (for 48-bit MAC, 32-bit IPv4 and 16-bit port sizes)'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Computer networks: goals, criteria and classification by scale (PAN, LAN, CAN, MAN, WAN)',
      level: 1,
      blocks: [
        { t: 'p', text: 'A **computer network** is a set of autonomous devices (called **nodes** or **hosts**) connected by communication links so they can share data and resources. Two devices are in a network when a process in one device can exchange information with a process in the other.' },
        { t: 'p', text: 'Forouzan lists three core criteria that judge whether a network is effective: **performance** (measured by transit time, response time, throughput and delay), **reliability** (frequency of failure, recovery time after failure, and robustness against catastrophes), and **security** (protecting data from unauthorised access, modification and loss).' },
        { t: 'callout', kind: 'analogy', title: 'Think of the postal and road system', text: 'A **PAN** is passing a notebook across your desk. A **LAN** is the internal corridor inside one school building. A **MAN** is the city bus network of Patna connecting schools and offices across the city. A **WAN** is the national highway and railway grid connecting Patna, Delhi, Mumbai and London.' },
        { t: 'h', text: 'Classification by geographical scale' },
        { t: 'svg', svg: scaleSvg, title: 'PAN, LAN, MAN and WAN by scale', caption: 'As geographical coverage grows, ownership shifts from a single person or organisation to telecom carriers and ISPs.' },
        { t: 'table', title: 'Comparison of PAN, LAN, CAN, MAN and WAN', head: ['Type', 'Typical range', 'Ownership', 'Typical speed & tech', 'Examples'], rows: [
          ['PAN (Personal Area Network)', '1–10 m', 'One person', '1–480 Mbps (Bluetooth, USB, ZigBee)', 'Phone + Bluetooth earbuds, smartwatch, wireless mouse'],
          ['LAN (Local Area Network)', '10 m–2 km', 'Private (school, office, home)', '100 Mbps–10 Gbps (Ethernet 802.3, Wi-Fi 802.11)', 'College computer lab, office floor, home Wi-Fi'],
          ['CAN (Campus Area Network)', '1–5 km', 'One institution', '1–10 Gbps (fibre backbone + Ethernet)', 'University campus joining engineering, hostel and library LANs'],
          ['MAN (Metropolitan Area Network)', '5–50 km', 'Public or private consortium', '100 Mbps–10 Gbps (Metro Ethernet, cable TV, WiMAX)', 'City-wide cable TV network, municipal bank branches'],
          ['WAN (Wide Area Network)', '100 km to global', 'Leased / shared via ISPs & carriers', 'Variable (fibre, MPLS, 4G/5G, satellite)', 'The Internet, Indian Railways PRS, SBI nationwide core banking']
        ] },
        { t: 'h', text: 'Internetwork, Internet, intranet and extranet' },
        { t: 'list', items: [
          '**Internetwork (internet, small i):** Two or more networks joined together by routers so devices on different networks can communicate.',
          '**The Internet (capital I):** The specific global public internetwork built on the **TCP/IP** protocol suite.',
          '**Intranet:** A private network inside one organisation that uses Internet technologies (web servers, browsers, TCP/IP) restricted to employees or members.',
          '**Extranet:** A controlled extension of an intranet that lets authorised external partners (suppliers, customers) access selected internal resources, usually over a VPN.'
        ] },
        { t: 'hinglish', text: '**Hinglish recap:** Network ka size area ke hisaab se badhta hai — **PAN** (apne aas-paas ~10 m, jaise Bluetooth), **LAN** (ek building ya lab, Ethernet/Wi-Fi), **MAN** (ek poora shahar, jaise cable TV), aur **WAN** (desh ya poori duniya, sabse bada example **Internet**). Intranet sirf company ke andar hota hai; extranet mein trusted bahari partners ko limited access milta hai.' },
        { t: 'callout', kind: 'exam', title: 'STET & TRE quick hits', text: 'Exam questions frequently test: (1) Bluetooth = **PAN** (not LAN); (2) Cable TV network = **MAN**; (3) The Internet = largest **WAN**; (4) Private, high-speed, low-error-rate network inside one building = **LAN**.' }
      ]
    },
    {
      id: 't2',
      title: '2. Network topologies: physical vs logical, types, and link/port calculations',
      level: 1,
      blocks: [
        { t: 'p', text: '**Topology** describes how nodes and links are arranged in a network. There are two views: **physical topology** (how cables and devices are actually wired) and **logical topology** (the path data signals actually follow). For example, an Ethernet hub looks physically like a **star**, but logically behaves like a **bus** because every bit entering one port is broadcast to all other ports.' },
        { t: 'p', text: 'Connections come in two line configurations: **point-to-point** (a dedicated link between exactly two devices, using full link capacity) and **multipoint / multidrop** (more than two devices share a single link, either spatially or by taking turns in time, as in a bus topology).' },
        { t: 'svg', svg: topoSvg, title: 'The five core physical topologies', caption: 'Bus shares one backbone; Star centres on a hub/switch; Ring forms a loop; Full Mesh links every pair; Tree forms a hierarchy with n − 1 links.' },
        { t: 'table', title: 'Topology comparison for n nodes (hosts)', head: ['Topology', 'Links (cables)', 'Ports per node', 'Single point of failure?', 'Key strength & weakness'], rows: [
          ['Full Mesh', 'n(n − 1) / 2', 'n − 1', 'No (highest reliability)', 'Dedicated links, private, fault-tolerant; expensive cabling and many I/O ports'],
          ['Star', 'n (plus 1 central device)', '1 (hub has n ports)', 'Yes (central hub/switch)', 'Easy to add/remove a node; one broken drop cable affects only that host'],
          ['Bus', '1 backbone + n drop lines', '1', 'Yes (backbone cable)', 'Cheapest cable; needs **2 terminators** to stop signal reflections; hard to fault-isolate'],
          ['Ring (unidirectional)', 'n', '2 (in and out)', 'Yes (any broken link/node)', 'Easy to install, equal access via token; one break stops a single ring'],
          ['Dual Ring (FDDI)', '2n', '4', 'No (self-healing)', 'Second counter-rotating ring wraps around a single break'],
          ['Tree (hierarchical)', 'n − 1', 'Varies (1 for leaves)', 'Yes (root / trunk)', 'Scales easily across floors or departments; root failure splits the network'],
          ['Hybrid', 'Sum of sub-topologies', 'Varies', 'Depends on design', 'Combines two or more topologies (e.g., star-bus, star-ring) for real campuses']
        ] },
        { t: 'formula', name: 'Full mesh links and ports', html: 'L = <frac>n(n &minus; 1)</frac> / 2 &nbsp;&nbsp;&nbsp; Ports per node = n &minus; 1', vars: [['n', 'number of devices (nodes)'], ['L', 'number of duplex point-to-point links']] },
        { t: 'callout', kind: 'analogy', title: 'Handshakes in a room', text: 'If **n** students in a classroom each shake hands with every other student once, each student shakes **n − 1** hands. Multiplying **n × (n − 1)** counts every handshake twice (A–B and B–A), so dividing by 2 gives **n(n − 1) / 2** unique handshakes — the exact formula for a full mesh.' },
        { t: 'callout', kind: 'trap', title: 'Duplex vs simplex links in a full mesh', text: 'Standard textbook questions assume **duplex** (two-way) links, giving **n(n − 1) / 2** cables. If a tricky question explicitly specifies **simplex** (one-way) links, you need two links per pair: **n(n − 1)** links and **2(n − 1)** ports per node.' },
        { t: 'example', n: '2.1', level: 1, title: 'Full mesh links and ports for 6 computers', problem: 'Six computers are connected in a full mesh using duplex cables. How many cables are needed in total, and how many I/O ports must each computer have?', recognise: 'Full mesh + duplex links → use L = n(n − 1)/2 and ports = n − 1.', method: 'Substitute n = 6 into both formulas.', steps: [
          'Total duplex links: L = 6 × (6 − 1) / 2 = 6 × 5 / 2 = 15 cables.',
          'Each computer connects directly to the other 5 computers, so ports per computer = 6 − 1 = 5.'
        ], answer: '15 cables in total; 5 ports per computer.', verify: 'Total port ends across all 6 computers = 6 × 5 = 30; each cable uses 2 ends → 30 / 2 = 15 cables.', engine: { fn: 'topology', args: ['mesh', 6], expect: { links: 15, portsPerNode: 5 } } },
        { t: 'example', n: '2.2', level: 2, title: 'Adding one new node to an existing full mesh', problem: 'An existing full mesh has 8 nodes. Two new nodes are added to keep it a full mesh. How many additional cables are required?', recognise: 'Compute full mesh links before (n = 8) and after (n = 10), then subtract.', method: 'ΔL = L(10) − L(8).', steps: [
          'For n = 8: L = 8 × 7 / 2 = 28 links.',
          'For n = 10: L = 10 × 9 / 2 = 45 links.',
          'Additional cables needed = 45 − 28 = 17 cables.'
        ], answer: '17 additional cables (bringing the total to 45).', verify: 'The 9th node adds 8 cables; the 10th node adds 9 cables; 8 + 9 = 17.', engine: { fn: 'topology', args: ['mesh', 10], expect: { links: 45, portsPerNode: 9 } } },
        { t: 'example', n: '2.3', level: 1, title: 'Comparing Star, Ring, Dual-Ring and Tree for 12 nodes', problem: 'Compare the number of links needed to connect 12 computers in a Star, a Ring, a Dual-Ring, and a Tree topology.', recognise: 'Star = n, Ring = n, Dual-Ring = 2n, Tree = n − 1.', method: 'Plug n = 12 into each formula.', steps: [
          'Star: 12 links (one from each PC to the central switch; 1 port per PC, 12 ports on the switch).',
          'Ring: 12 links (each PC has 2 ports; max unidirectional hops = 11, bidirectional = 6).',
          'Dual-Ring: 2 × 12 = 24 links (each PC has 4 ports; survives a single cable break).',
          'Tree: 12 − 1 = 11 links (every connected acyclic graph on n nodes has exactly n − 1 edges).'
        ], answer: 'Star: 12, Ring: 12, Dual-Ring: 24, Tree: 11 links.', verify: 'Mesh would need 12 × 11 / 2 = 66 links — far more than any of these.', engine: { fn: 'topology', args: ['tree', 12], expect: { links: 11, spof: true } } },
        { t: 'example', n: '2.4', level: 2, title: 'Partial mesh link savings', problem: 'A 10-node WAN removes 15 redundant links from a full mesh while staying connected. How many links remain?', recognise: 'Partial mesh = full mesh links minus removed links.', method: 'L_full = 10 × 9 / 2 = 45; subtract 15.', steps: [
          'Full mesh on 10 nodes has 10 × 9 / 2 = 45 links.',
          'Removing 15 links leaves 45 − 15 = 30 links.',
          'Since 30 ≥ 10 − 1 = 9, the network can easily stay connected.'
        ], answer: '30 links remain.', verify: '30 + 15 = 45.', engine: { fn: 'topology', args: ['partial-mesh', 10, { removed: 15 }], expect: { links: 30, savedLinks: 15 } } },
        { t: 'hinglish', text: '**Hinglish recap:** Full mesh mein har device baaki sabse seedha judta hai, isliye links `n(n − 1)/2` aur ports `n − 1` hote hain. Star mein sab ek switch/hub se judte hain (total `n` cables, lekin switch kharab toh poora network band). Bus mein ek backbone cable aur dono taraf **terminators** lagte hain taaki signal wapas reflect na ho.' }
      ]
    },
    {
      id: 't3',
      title: '3. Layered architecture, protocols, encapsulation and PDU overhead',
      level: 1,
      blocks: [
        { t: 'p', text: 'Sending a message across the world involves dozens of jobs: turning bits into electrical or light pulses, detecting corrupted frames, choosing a route across continents, re-ordering out-of-order packets, and formatting web pages. Putting all of that in one giant program would be impossible to maintain. Instead, networks use **layered architecture**: the task is split into a vertical stack of independent layers.' },
        { t: 'terms', items: [
          ['Protocol', 'The set of rules (syntax, semantics and timing) governing communication between peer layers on two different machines (horizontal).'],
          ['Interface', 'The boundary between two adjacent layers on the **same** machine (vertical), defining what operations the lower layer offers the upper layer.'],
          ['Service', 'The set of primitives (operations) a layer provides to the layer directly above it.'],
          ['Protocol stack', 'The complete list of protocols used by a system, one protocol per layer.'],
          ['PDU (Protocol Data Unit)', 'The name of the data block at a specific layer: **Bit** (L1), **Frame** (L2), **Packet** (L3), **Segment** (L4), **Data/Message** (L5–L7).']
        ] },
        { t: 'h', text: 'Encapsulation and decapsulation' },
        { t: 'p', text: 'When a host sends data, the message moves **down** the stack. Each layer wraps the PDU from the layer above by adding its own **header** (control information such as addresses, length and sequence numbers); the Data Link layer also adds a **trailer** (the Frame Check Sequence / CRC) at the end. This wrapping is **encapsulation**. At the receiver, the message moves **up** the stack, and each layer strips off its matching header/trailer (**decapsulation**) before passing the payload upward.' },
        { t: 'svg', svg: encapSvg, title: 'Encapsulation down the sender stack', caption: 'Headers grow as data moves down to the physical medium; decapsulation removes them in reverse order at the receiver.' },
        { t: 'formula', name: 'Header overhead and link efficiency', html: 'Overhead % = <frac>Total headers</frac> / Total bytes &times; 100 &nbsp;&nbsp;&nbsp; Efficiency % = <frac>Payload</frac> / Total bytes &times; 100', vars: [['Total headers', 'frames × (H_L4 + H_L3 + H_L2 + …)'], ['Total bytes', 'Payload + Total headers']] },
        { t: 'callout', kind: 'analogy', title: 'Nested envelopes', text: 'Think of writing a letter (Application Data), putting it in an office envelope with the department name (Transport port), placing that inside a courier pouch with the street address (Network IP), and putting that into a local delivery van crate (Data Link MAC + checksum). Each carrier only reads its own label.' },
        { t: 'example', n: '3.1', level: 2, title: 'Single-frame TCP + IPv4 + Ethernet overhead', problem: 'An application sends 1,000 bytes of payload in one frame using TCP (20 B header), IPv4 (20 B header) and Ethernet (14 B header + 4 B FCS trailer = 18 B). Find the total frame size, overhead percentage and efficiency.', recognise: 'Single frame: sum all headers and divide by total size.', method: 'Header = 20 + 20 + 18 = 58 B; Total = 1000 + 58 = 1058 B.', steps: [
          'Header + trailer per frame = 20 + 20 + 18 = 58 bytes.',
          'Total bytes on wire = 1000 + 58 = 1058 bytes.',
          'Overhead % = (58 / 1058) × 100 = 5.48 %.',
          'Efficiency (goodput) = (1000 / 1058) × 100 = 94.52 %.'
        ], answer: 'Total 1,058 B; overhead 5.48 %; efficiency 94.52 %.', verify: '5.48 + 94.52 = 100.00 %.', engine: { fn: 'encap', args: [1000, [20, 20, 18]], expect: { totalBytes: 1058, totalOverhead: 58, overheadPct: 5.48, efficiencyPct: 94.52 } } },
        { t: 'example', n: '3.2', level: 2, title: 'Multi-frame segmentation with MSS = 1460 bytes', problem: 'A 4,000-byte file is sent over TCP/IPv4/Ethernet (58 B total headers per frame) with a Maximum Segment Size (MSS) of 1,460 bytes. How many frames are sent, and what is the total overhead and efficiency?', recognise: 'Payload > MSS → frames = ceil(payload / MSS), and every frame pays the 58-byte header cost.', method: 'frames = ceil(4000 / 1460) = 3; overhead = 3 × 58.', steps: [
          'Number of frames = ceil(4000 / 1460) = ceil(2.74) = 3 frames (carrying 1460, 1460 and 1080 bytes of payload).',
          'Header per frame = 20 + 20 + 18 = 58 bytes.',
          'Total overhead = 3 × 58 = 174 bytes.',
          'Total bytes transmitted = 4000 + 174 = 4174 bytes.',
          'Overhead % = (174 / 4174) × 100 = 4.17 %; Efficiency = (4000 / 4174) × 100 = 95.83 %.'
        ], answer: '3 frames; 174 B overhead (4.17 %); efficiency 95.83 %.', verify: '1460 + 1460 + 1080 = 4000 B payload; 4.17 + 95.83 = 100 %.', engine: { fn: 'encap', args: [4000, [20, 20, 18], 1460], expect: { frames: 3, totalOverhead: 174, totalBytes: 4174, efficiencyPct: 95.83 } } },
        { t: 'example', n: '3.3', level: 1, title: 'UDP + IPv4 + Ethernet for a 512-byte DNS reply', problem: 'A 512-byte DNS message is wrapped in UDP (8 B), IPv4 (20 B) and Ethernet (18 B). Find the total bytes and efficiency.', recognise: 'UDP header is 8 bytes (not 20).', method: 'Header = 8 + 20 + 18 = 46 B.', steps: [
          'Header + trailer = 8 + 20 + 18 = 46 bytes.',
          'Total bytes = 512 + 46 = 558 bytes.',
          'Efficiency = (512 / 558) × 100 = 91.76 % (overhead = 8.24 %).'
        ], answer: '558 bytes total; efficiency 91.76 %.', verify: '512 + 46 = 558.', engine: { fn: 'encap', args: [512, [8, 20, 18]], expect: { totalBytes: 558, totalOverhead: 46, efficiencyPct: 91.76 } } },
        { t: 'hinglish', text: '**Hinglish recap:** Encapsulation matlab har layer upar se aaye data par apna **header** chipkati hai (aur Data Link layer aakhir mein **trailer** bhi lagati hai). Receiver side par ulta hota hai — **decapsulation** mein har layer apna header hatakar data upar bhejti hai. Jitne zyada chhote packets honge, header overhead utna zyada hoga.' }
      ]
    },
    {
      id: 't4',
      title: '4. The OSI Reference Model — Lower Layers (1 Physical, 2 Data Link, 3 Network)',
      level: 2,
      blocks: [
        { t: 'p', text: 'The **OSI (Open Systems Interconnection)** model was published by **ISO** (International Organization for Standardization) in **1984** as a seven-layer conceptual framework so equipment from different vendors could interoperate. Layers 1, 2 and 3 are called the **network support (lower) layers**: they handle the physical movement of data from one device to another across links and routers.' },
        { t: 'h', text: 'Layer 1 — Physical Layer (PDU: Bit)' },
        { t: 'p', text: 'Responsible for transmitting raw **bits** over a physical medium (copper, fibre, radio). It defines mechanical and electrical specifications of interfaces and cables, bit representation (voltage/light levels, line coding), **data rate** (bits/sec), **bit synchronisation**, physical topology, and transmission mode (simplex, half-duplex, full-duplex). Devices: **repeater, hub, modem, cables**.' },
        { t: 'h', text: 'Layer 2 — Data Link Layer (PDU: Frame)' },
        { t: 'p', text: 'Transforms the raw physical link into a reliable **node-to-node (hop-to-hop)** link between directly connected neighbours. IEEE splits Layer 2 into two sublayers: **LLC (Logical Link Control)** for flow/error control and **MAC (Media Access Control)** for channel access and 48-bit physical addressing. Key responsibilities: **framing**, **physical (MAC) addressing**, **flow control**, **error control** (CRC/parity trailer), and **access control** (CSMA/CD, CSMA/CA). Devices: **bridge, L2 switch, NIC**.' },
        { t: 'h', text: 'Layer 3 — Network Layer (PDU: Packet)' },
        { t: 'p', text: 'Responsible for **source-to-destination (host-to-host)** delivery of individual **packets** across multiple interconnected networks. While Data Link delivers across a single link, the Network layer guides a packet across an entire internetwork. Key responsibilities: **logical (IP) addressing**, **routing** (choosing the best path via RIP, OSPF, BGP), **forwarding**, and **packet fragmentation/reassembly**. Devices: **router, Layer-3 switch**.' },
        { t: 'callout', kind: 'analogy', title: 'Train journey across India', text: 'Moving a parcel from Patna to Mumbai: the **Physical layer** is the steel railway tracks and overhead electric wire; the **Data Link layer** is moving the train safely from one station to the next adjacent station without colliding; the **Network layer** is the railway timetable and junction switches deciding the route Patna → Prayagraj → Itarsi → Mumbai.' },
        { t: 'example', n: '4.1', level: 1, title: 'Identifying lower-layer PDUs and delivery scopes', problem: 'State the PDU, addressing type, and delivery scope of OSI Layers 1, 2 and 3.', recognise: 'Direct OSI layer lookup.', method: 'Check Layer 1 (Bit), Layer 2 (Frame, MAC, hop-to-hop), Layer 3 (Packet, IP, host-to-host).', steps: [
          'Layer 1 (Physical): PDU = Bit; no addressing; bit-by-bit transmission over medium.',
          'Layer 2 (Data Link): PDU = Frame; 48-bit MAC addressing; node-to-node (hop-to-hop) delivery.',
          'Layer 3 (Network): PDU = Packet; logical IP addressing; host-to-host (source-to-destination) delivery.'
        ], answer: 'L1 Bit (none), L2 Frame (MAC, hop-to-hop), L3 Packet (IP, host-to-host).', verify: 'Remember: B-F-P-S-D from bottom to top (Bit, Frame, Packet, Segment, Data).', engine: { fn: 'osiLayer', args: [2], expect: { name: 'Data Link', pdu: 'Frame' } } },
        { t: 'callout', kind: 'trap', title: 'Error control exists at BOTH Layer 2 and Layer 4', text: 'Students often think error detection happens only at one layer. **Layer 2 (Data Link)** detects and handles errors on a single link (hop-to-hop, e.g., Ethernet CRC trailer). **Layer 4 (Transport)** ensures end-to-end error-free delivery between processes across the whole internet (TCP checksum + retransmission).' },
        { t: 'hinglish', text: '**Hinglish recap:** Niche ki teen layers data ko physically ek jagah se doosri jagah pahunchati hain: **L1 Physical** = raw bits aur wires; **L2 Data Link** = frames, MAC address, aur ek hop se agle hop tak safe delivery; **L3 Network** = packets, IP address, aur poora rasta chunna (routing).' }
      ]
    },
    {
      id: 't5',
      title: '5. The OSI Reference Model — Upper Layers (4 Transport, 5 Session, 6 Presentation, 7 Application)',
      level: 2,
      blocks: [
        { t: 'p', text: 'Layer 4 (**Transport**) bridges the lower network-support layers and the upper user-support layers (Layers 5, 6 and 7). Unlike Layers 1–3, which run on every router along the path, Layers 4–7 normally run **only on the source and destination end hosts**.' },
        { t: 'h', text: 'Layer 4 — Transport Layer (PDU: Segment / Datagram)' },
        { t: 'p', text: 'Responsible for **process-to-process (end-to-end)** delivery of the entire message. Key responsibilities: **service-point (port) addressing** (16-bit port numbers so the OS delivers data to the exact app, e.g., browser tab vs email client), **segmentation and reassembly** (numbering segments so they can be re-ordered), **connection control** (connection-oriented TCP or connectionless UDP), **end-to-end flow control**, **end-to-end error control**, and **congestion control**.' },
        { t: 'h', text: 'Layer 5 — Session Layer (PDU: Data)' },
        { t: 'p', text: 'Acts as the network dialog controller. It establishes, maintains, synchronises and terminates **sessions** between communicating applications. Key responsibilities: **dialog control** (deciding half-duplex or full-duplex turn-taking) and **synchronisation** (inserting **checkpoints / sync points** into a long transfer so if a 2,000-page file fails at page 1,520, it resumes from checkpoint 1,500 instead of page 1).' },
        { t: 'h', text: 'Layer 6 — Presentation Layer (PDU: Data)' },
        { t: 'p', text: 'Concerned with the **syntax and semantics** of the information exchanged. Key responsibilities (the famous trio): **translation** (converting between character encodings such as ASCII, EBCDIC, UTF-8, or big-endian/little-endian formats), **encryption and decryption** (protecting privacy, e.g., TLS/SSL concepts), and **compression** (reducing bit count for text, audio and video, e.g., JPEG, MPEG, gzip).' },
        { t: 'h', text: 'Layer 7 — Application Layer (PDU: Data)' },
        { t: 'p', text: 'Closest to the end user. It provides network services directly to user applications (note: Chrome or Outlook is the user program; HTTP, SMTP, DNS and FTP are the Layer-7 **protocols**). Key services: web browsing (HTTP/HTTPS), file transfer (FTP), electronic mail (SMTP, POP3, IMAP), directory services (DNS), remote login (SSH, Telnet) and network management (SNMP).' },
        { t: 'table', title: 'Complete 7-layer OSI cheat sheet (bottom to top)', head: ['Layer', 'Name', 'PDU', 'Core functions', 'Key protocols / examples'], rows: [
          ['7', 'Application', 'Data', 'User network services, resource sharing', 'HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, SSH, Telnet, SNMP'],
          ['6', 'Presentation', 'Data', 'Translation, encryption/decryption, compression', 'ASCII, UTF-8, JPEG, MPEG, TLS/SSL (conceptual)'],
          ['5', 'Session', 'Data', 'Dialog control, synchronisation checkpoints, session teardown', 'NetBIOS, RPC, PPTP, SQL sessions'],
          ['4', 'Transport', 'Segment', 'Process-to-process delivery, port addressing, segmentation, reliability', 'TCP, UDP, SCTP'],
          ['3', 'Network', 'Packet', 'Logical (IP) addressing, routing, forwarding, fragmentation', 'IPv4, IPv6, ICMP, ARP*, RIP, OSPF, BGP'],
          ['2', 'Data Link', 'Frame', 'Framing, MAC addressing, hop-to-hop flow/error & media access', 'Ethernet (802.3), Wi-Fi (802.11), PPP, HDLC'],
          ['1', 'Physical', 'Bit', 'Raw bit transmission, voltages, clock sync, cables & connectors', 'RS-232, DSL, 100BASE-TX, optical fibre, radio']
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Classic OSI mnemonics', text: 'Bottom-to-top (1→7): **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way (Physical, Data Link, Network, Transport, Session, Presentation, Application). Top-to-bottom (7→1): **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing.' },
        { t: 'callout', kind: 'analogy', title: 'International business meeting', text: '**Application (L7)** is the two CEOs discussing a deal. **Presentation (L6)** is the interpreter translating Hindi to Japanese and locking confidential files in a cipher. **Session (L5)** is the secretary scheduling the call, taking minutes (checkpoints) and ending the meeting. **Transport (L4)** is the courier service ensuring every numbered page reaches the exact desk.' },
        { t: 'example', n: '5.1', level: 1, title: 'Mapping functions to OSI upper layers', problem: 'Which OSI layer is responsible for: (a) encryption and compression, (b) checkpoints during a large file transfer, (c) port-based process-to-process delivery, (d) DNS and SMTP?', recognise: 'Match each keyword to its exact OSI layer.', method: 'Recall L4 = ports/process, L5 = dialog/checkpoints, L6 = translate/encrypt/compress, L7 = user protocols.', steps: [
          '(a) Encryption and compression → Layer 6 (Presentation).',
          '(b) Checkpoints / synchronisation → Layer 5 (Session).',
          '(c) Port-based process-to-process delivery → Layer 4 (Transport).',
          '(d) DNS and SMTP → Layer 7 (Application).'
        ], answer: '(a) Presentation (L6), (b) Session (L5), (c) Transport (L4), (d) Application (L7).', verify: 'Checked against OSI layer definitions.', engine: { fn: 'osiLayer', args: ['Presentation'], expect: { number: 6, pdu: 'Data', tcpip4: 'Application' } } },
        { t: 'hinglish', text: '**Hinglish recap:** Upar ki chaar layers end-user aur apps ke liye kaam karti hain: **L4 Transport** (port number se sahi app tak data, TCP/UDP), **L5 Session** (baatcheet shuru/band aur checkpoints), **L6 Presentation** (translation, encryption, compression — exam ka favourite!), aur **L7 Application** (HTTP, FTP, SMTP, DNS).' }
      ]
    },
    {
      id: 't6',
      title: '6. The TCP/IP Protocol Suite and OSI vs TCP/IP comparison',
      level: 2,
      blocks: [
        { t: 'p', text: 'While OSI was designed on paper by ISO as a reference model, the **TCP/IP (Transmission Control Protocol / Internet Protocol)** suite was developed earlier by **DARPA** (for ARPANET) and is the actual protocol stack powering the modern Internet. In exams, you will encounter two standard layer counts for TCP/IP: the original **4-layer model (RFC 1122)** and the **5-layer hybrid model** used by Forouzan and Tanenbaum (which splits Network Access into Physical and Data Link).' },
        { t: 'svg', svg: osiSvg, title: 'OSI 7-layer model vs TCP/IP 4-layer model', caption: 'TCP/IP merges OSI layers 5–7 into Application, and merges OSI layers 1–2 into Network Access (Link).' },
        { t: 'table', title: 'TCP/IP 4-layer and 5-layer models side by side', head: ['TCP/IP (4-layer RFC 1122)', 'TCP/IP (5-layer Forouzan)', 'Equivalent OSI layers', 'Key protocols'], rows: [
          ['4. Application', '5. Application', 'Application (7), Presentation (6), Session (5)', 'HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, SSH, Telnet, SNMP'],
          ['3. Transport', '4. Transport', 'Transport (4)', 'TCP, UDP, SCTP'],
          ['2. Internet', '3. Network', 'Network (3)', 'IPv4, IPv6, ICMP, IGMP, ARP, RARP'],
          ['1. Network Access (Link)', '2. Data Link + 1. Physical', 'Data Link (2) + Physical (1)', 'Ethernet (802.3), Wi-Fi (802.11), PPP, DSL, optical fibre']
        ] },
        { t: 'h', text: 'OSI vs TCP/IP: key differences asked in exams' },
        { t: 'table', title: 'OSI Reference Model vs TCP/IP Protocol Suite', head: ['Feature', 'OSI Model', 'TCP/IP Model'], rows: [
          ['Developed by', 'ISO (1984)', 'DARPA / IETF (1970s)'],
          ['Number of layers', '7 layers (strict)', '4 layers (RFC 1122) or 5 layers (textbook)'],
          ['Order of creation', 'Model designed first; protocols came later', 'Protocols built first; model described them later'],
          ['Role today', 'Reference and teaching model', 'Practical protocol suite of the Internet'],
          ['Session & Presentation', 'Separate dedicated layers (L5, L6)', 'No separate layers — handled inside Application layer'],
          ['Network layer mode', 'Supports both connectionless and connection-oriented', 'Connectionless only (IP)'],
          ['Transport layer mode', 'Connection-oriented only (in classic OSI)', 'Both connection-oriented (TCP) and connectionless (UDP)'],
          ['Service / interface / protocol', 'Clearly distinguishes all three concepts', 'Does not strictly separate services, interfaces and protocols']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Architectural blueprint vs lived-in city', text: 'The **OSI model** is like a neatly planned blueprint drawn by architects before laying a single brick (clean separation, 7 tidy rooms). **TCP/IP** is like an organic city that grew because people needed roads and houses right away — messy on paper, but the one everyone actually lives in.' },
        { t: 'callout', kind: 'mistake', title: '4 layers vs 5 layers in MCQs', text: 'If an MCQ asks "How many layers does the TCP/IP model have?" and the options are `4, 5, 6, 7`, **4** is the standard answer (RFC 1122: Application, Transport, Internet, Network Access). Only pick 5 if the question explicitly mentions the 5-layer TCP/IP model or Forouzan/Tanenbaum.' },
        { t: 'example', n: '6.1', level: 2, title: 'Mapping OSI layers to TCP/IP', problem: 'Map OSI layers 3 (Network) and 6 (Presentation) to their corresponding layers in the 4-layer TCP/IP model.', recognise: 'Use the 7→4 mapping: L5–L7 → Application; L4 → Transport; L3 → Internet; L1–L2 → Network Access.', method: 'Check each layer directly.', steps: [
          'OSI Layer 3 (Network) corresponds to the **Internet** layer in the 4-layer TCP/IP model (carrying IP, ICMP, ARP).',
          'OSI Layer 6 (Presentation) is merged with Session and Application into the **Application** layer in TCP/IP.'
        ], answer: 'L3 → Internet layer; L6 → Application layer.', verify: 'TCP/IP has no separate Presentation or Session layer.', engine: { fn: 'osiLayer', args: [3], expect: { name: 'Network', tcpip4: 'Internet', tcpip5: 'Network' } } },
        { t: 'hinglish', text: '**Hinglish recap:** OSI ek reference model hai (7 layers, pehle model bana fir protocols), jabki **TCP/IP** asli Internet ka practical model hai (4 layers: Application, Transport, Internet, Network Access — pehle protocols bane fir model). TCP/IP mein Session aur Presentation alag layers nahi hote, woh Application layer ke andar merge ho jaate hain.' }
      ]
    },
    {
      id: 't7',
      title: '7. Addressing across layers and hop-by-hop vs end-to-end delivery',
      level: 2,
      blocks: [
        { t: 'p', text: 'A common point of confusion for beginners is why a computer needs **multiple addresses** (a MAC address, an IP address, and port numbers) at the same time. Each address solves a different delivery problem at its own layer.' },
        { t: 'table', title: 'Four levels of addressing in TCP/IP', head: ['Address type', 'Layer', 'Size & format', 'Scope', 'Changes at a router?'], rows: [
          ['Physical (MAC) address', 'Layer 2 (Data Link)', '48 bits (12 hex digits, e.g. `00:1A:2B:3C:4D:5E`)', 'Single local link (LAN)', '**Yes** — rewritten at every hop'],
          ['Logical (IP) address', 'Layer 3 (Network)', '32 bits (IPv4) or 128 bits (IPv6)', 'End-to-end across the Internet', '**No** (except when NAT translates it)'],
          ['Port (service-point) address', 'Layer 4 (Transport)', '16 bits (0–65535; 0–1023 well-known)', 'Process on a host', '**No** (except PAT/NAPT)'],
          ['Application-specific address', 'Layer 7 (Application)', 'Text strings (`aryan@example.com`, URLs)', 'User / resource', 'No']
        ] },
        { t: 'h', text: 'What changes and what stays fixed at a router?' },
        { t: 'p', text: 'Suppose Host A (`IP_A`, `MAC_A`) sends a packet to Host B (`IP_B`, `MAC_B`) through Router R (which has `MAC_R1` on A’s LAN and `MAC_R2` on B’s LAN). On the first hop (A → R), the Ethernet frame carries **source MAC = `MAC_A`, destination MAC = `MAC_R1`**, while the IP packet inside carries **source IP = `IP_A`, destination IP = `IP_B`**. When Router R forwards the packet onto B’s LAN, R strips the old Ethernet frame and creates a brand-new frame with **source MAC = `MAC_R2`, destination MAC = `MAC_B`**, while keeping **source IP = `IP_A`, destination IP = `IP_B`** unchanged!' },
        { t: 'callout', kind: 'analogy', title: 'Flight boarding passes vs final destination tag', text: 'Your checked suitcase has a final destination tag **Patna → London** (like the **IP address** — unchanged for the whole journey). At Delhi transit, the ground crew moves it from Flight 1 to Flight 2 (like the **MAC address** — changes at every hop). Your name on the bag identifies the exact person (like the **port number**).' },
        { t: 'callout', kind: 'trap', title: 'Exam favourite: which header changes at every router?', text: 'At a standard router (without NAT): **Layer-2 (MAC) source and destination addresses change at every hop**, and the IPv4 **TTL** (Time to Live) field decreases by 1 (causing the IP header checksum to be recomputed), while **source IP, destination IP, source port and destination port remain unchanged**.' },
        { t: 'example', n: '7.1', level: 2, title: 'Tracing Layer 2 and Layer 3 addresses across a router', problem: 'Host A (IP 10.0.0.2, MAC AA) sends a packet to Host B (IP 20.0.0.5, MAC BB) through Router R (left port MAC R1, right port MAC R2). Write the (Src MAC, Dst MAC, Src IP, Dst IP) on the link from R to B.', recognise: 'Router rewrites L2 MACs for the outgoing link while keeping L3 IPs end-to-end.', method: 'On link R → B: Src MAC = R2, Dst MAC = BB; Src IP = 10.0.0.2, Dst IP = 20.0.0.5.', steps: [
          'Hop 1 (A → R): L2 = (AA → R1), L3 = (10.0.0.2 → 20.0.0.5).',
          'Router R strips the L2 frame, looks up 20.0.0.5 in its routing table, decrements TTL, and builds a new L2 frame for the right LAN.',
          'Hop 2 (R → B): L2 = (R2 → BB), L3 = (10.0.0.2 → 20.0.0.5).'
        ], answer: 'Src MAC = R2, Dst MAC = BB, Src IP = 10.0.0.2, Dst IP = 20.0.0.5.', verify: 'IPs stay A → B end-to-end; MACs match only the current hop R → B.', engine: { fn: 'osiLayer', args: [4], expect: { name: 'Transport', pdu: 'Segment', addressing: 'Port (service-point, 16-bit)' } } },
        { t: 'hinglish', text: '**Hinglish recap:** Har address ka alag kaam hai: **MAC** (48-bit) sirf agle hop ke liye hota hai aur har router par badal jaata hai; **IP** (32/128-bit) source se final destination tak wahi rehta hai; **Port** (16-bit) batata hai ki computer ke andar kaunse app (browser, mail, game) ko data dena hai.' }
      ]
    },
    {
      id: 't8',
      title: '8. Physical & Data Link layer devices: NIC, Repeater, Hub, Bridge, Switch and Modem',
      level: 2,
      blocks: [
        { t: 'p', text: 'Networking hardware is classified by the **highest OSI layer** it understands and processes. Knowing each device’s layer tells you immediately what address it reads and whether it filters traffic.' },
        { t: 'svg', svg: deviceSvg, title: 'OSI layer mapping of core network devices', caption: 'Higher-layer devices inspect deeper headers and filter traffic more selectively.' },
        { t: 'h', text: 'Layer 1 (Physical) devices' },
        { t: 'list', items: [
          '**Repeater (2 ports, L1):** Receives a weakened or noisy signal, **regenerates** the clean original bit pattern (not a mere analog amplifier, which would also amplify noise), and sends it onto the next segment to extend cable distance. It does **not** filter traffic or read addresses.',
          '**Hub (multi-port repeater, L1):** Connects multiple devices in a physical star, but repeats every incoming bit out of **all other ports** (half-duplex shared bandwidth). Types: **passive hub** (just a wiring connector), **active hub** (regenerates signal using power), **intelligent hub** (adds basic monitoring). All ports share **one collision domain** and **one broadcast domain**.',
          '**Modem (Modulator–Demodulator, L1):** Converts digital signals from a computer/router into analog signals for telephone/cable lines and back.'
        ] },
        { t: 'h', text: 'Layer 2 (Data Link) devices' },
        { t: 'list', items: [
          '**NIC (Network Interface Card, L1–L2):** Connects a host to the network medium and burns in the device’s unique 48-bit **MAC address** (OUI 24 bits + vendor serial 24 bits).',
          '**Bridge (2–4 ports, L2):** Joins two LAN segments and filters frames using a **MAC address table** (forwarding table). If source and destination are on the same segment, the bridge **filters (drops)** the frame so local traffic stays local; otherwise it forwards it. Types: **transparent bridge** (plug-and-play, learns MACs automatically, runs Spanning Tree Protocol to prevent loops) and **source-routing bridge**.',
          '**Layer-2 Switch (multi-port bridge, L2):** High-speed hardware-based multi-port bridge that gives **each port its own dedicated collision domain** and full-duplex bandwidth. Forwarding modes: **store-and-forward** (checks full CRC before forwarding — error-free, slightly higher delay), **cut-through** (forwards as soon as the 6-byte destination MAC is read — lowest latency, may forward corrupted frames), and **fragment-free** (reads first 64 bytes to catch runt collision fragments).'
        ] },
        { t: 'h', text: 'How a learning Layer-2 switch builds its MAC table' },
        { t: 'steps', title: 'Four rules of a transparent learning switch', items: [
          '**Learn on source:** Whenever a frame arrives on port `p` with source MAC `S`, record `S → p` in the MAC table (or refresh its ageing timer).',
          '**Broadcast / multicast:** If destination MAC is `FF:FF:FF:FF:FF:FF`, **flood** the frame out of all ports *except* `p`.',
          '**Unknown unicast:** If destination MAC `D` is not yet in the MAC table, **flood** out of all ports *except* `p`.',
          '**Known unicast:** If `D → q` is in the table: if `q = p`, **filter (drop)** the frame (both hosts are on the same port); if `q ≠ p`, **forward** the frame *only* to port `q`.'
        ] },
        { t: 'callout', kind: 'analogy', title: 'Hub vs Switch in a classroom', text: 'A **hub** is a teacher shouting every private message over a loudspeaker so all 30 students hear it and nobody else can speak at the same time. A **switch** is a quiet monitor who learns every student’s seat number (MAC table) and walks notes directly to the right desk so several pairs can pass notes simultaneously.' },
        { t: 'example', n: '8.1', level: 2, title: 'Tracing a Layer-2 switch MAC table from empty', problem: 'An empty 4-port L2 switch receives five frames in order: (1) A→B on port 1, (2) B→A on port 2, (3) C→B on port 3, (4) A→C on port 1, (5) B→BCAST on port 2. State the action (flood/forward/filter) for each frame and the final MAC table.', recognise: 'Switch learns source MAC first, then looks up destination MAC.', method: 'Apply the 4 learning-switch rules step by step.', steps: [
          'Frame 1 (A→B @ port 1): learn A→1; B is unknown → **flood** (ports 2, 3, 4).',
          'Frame 2 (B→A @ port 2): learn B→2; A is known at port 1 → **forward** to port 1.',
          'Frame 3 (C→B @ port 3): learn C→3; B is known at port 2 → **forward** to port 2.',
          'Frame 4 (A→C @ port 1): A→1 already known; C is known at port 3 → **forward** to port 3.',
          'Frame 5 (B→BCAST @ port 2): B→2 already known; broadcast → **flood** (ports 1, 3, 4).'
        ], answer: '2 floods, 3 forwards, 0 filters. Final MAC table: A:1, B:2, C:3.', verify: 'Only unknown unicast (frame 1) and broadcast (frame 5) are flooded.', engine: { fn: 'switchTable', args: [['A->B@1', 'B->A@2', 'C->B@3', 'A->C@1', 'B->BCAST@2']], expect: { floods: 2, forwards: 3, filters: 0 } } },
        { t: 'example', n: '8.2', level: 2, title: 'Filtering when two hosts share a hub on one switch port', problem: 'Hosts H1 and H3 are connected to a hub plugged into switch port 1; H2 is on port 2. Starting from an empty MAC table, trace: (1) H1→H2 @ port 1, (2) H2→H1 @ port 2, (3) H3→H1 @ port 1, (4) H1→H3 @ port 1.', recognise: 'When both source and destination map to the same port, the switch filters (drops) the frame.', method: 'Learn source MAC, check destination port against incoming port.', steps: [
          'Frame 1 (H1→H2 @ 1): learn H1→1; H2 unknown → **flood**.',
          'Frame 2 (H2→H1 @ 2): learn H2→2; H1 is at 1 → **forward** to port 1.',
          'Frame 3 (H3→H1 @ 1): learn H3→1; H1 is also at port 1 → **filter** (drop; the hub on port 1 already delivered it locally).',
          'Frame 4 (H1→H3 @ 1): H1→1 known; H3 is also at port 1 → **filter** (drop).'
        ], answer: '1 flood, 1 forward, 2 filters. Final table: H1:1, H2:2, H3:1.', verify: 'Frames 3 and 4 stay inside port 1’s segment without wasting port 2’s bandwidth.', engine: { fn: 'switchTable', args: [['H1->H2@1', 'H2->H1@2', 'H3->H1@1', 'H1->H3@1']], expect: { floods: 1, forwards: 1, filters: 2 } } },
        { t: 'hinglish', text: '**Hinglish recap:** Repeater aur Hub **Layer 1** devices hain — unhe MAC ya IP ka kuch pata nahi hota, woh sirf signal aage bhejte hain. Bridge aur Switch **Layer 2** devices hain — woh **MAC address** seekhkar frame sirf sahi port par bhejte hain. Agar destination MAC table mein nahi hai ya broadcast hai, toh switch **flood** karta hai.' }
      ]
    },
    {
      id: 't9',
      title: '9. Network & Upper-layer devices: Router, L3 Switch, Gateway, Access Point and Firewall',
      level: 2,
      blocks: [
        { t: 'p', text: 'Switches connect devices inside the **same** local network (same IP subnet). To connect **different** networks (such as your home LAN `192.168.1.0/24` to your ISP’s network), you need Layer-3 and upper-layer devices.' },
        { t: 'list', items: [
          '**Router (Layer 3 — Network):** Connects two or more distinct IP networks. It inspects the destination **IP address**, consults its **routing table** (using longest-prefix match), decrements TTL, and forwards the packet out the best interface. Routers do **not** forward Layer-2 broadcasts by default, so **every router interface is a separate broadcast domain** (and a separate collision domain). Home Wi-Fi routers combine a router, L2 switch, wireless access point and NAT firewall in one box.',
          '**Layer-3 Switch (Multilayer Switch, L2/L3):** A hardware switch that also routes IP packets between VLANs at wire speed using ASICs.',
          '**Gateway (Layers 1–7 / Application):** Connects two networks that use **completely different protocol architectures** (for example, an email gateway translating between SMTP and a proprietary messaging system, or a VoIP gateway translating SIP/IP to PSTN telephony). Note: in everyday IP settings, **"Default Gateway"** simply means the IP address of your local **router**.',
          '**Wireless Access Point (WAP, L2):** Bridges wireless 802.11 (Wi-Fi) clients onto a wired Ethernet LAN using MAC frames.',
          '**Firewall / Proxy Server (L3–L7):** A packet-filtering firewall inspects IP/port headers (L3–L4); an application-layer gateway / proxy inspects full HTTP/DNS payloads (L7).'
        ] },
        { t: 'table', title: 'Master comparison of network devices', head: ['Device', 'OSI Layer', 'Address used', 'Splits collision domain?', 'Splits broadcast domain?', 'Primary job'], rows: [
          ['Repeater', '1 (Physical)', 'None', 'No', 'No', 'Regenerates weak signal to extend cable length'],
          ['Hub', '1 (Physical)', 'None', 'No', 'No', 'Multi-port repeater; broadcasts bits to all ports'],
          ['Modem', '1 (Physical)', 'None', 'No', 'No', 'Modulates/demodulates digital ↔ analog signals'],
          ['NIC', '1–2', 'MAC (48-bit)', 'No', 'No', 'Connects a host to the network medium'],
          ['Bridge', '2 (Data Link)', 'MAC', 'Yes', 'No', 'Connects 2 LAN segments; filters frames by MAC'],
          ['Switch (L2)', '2 (Data Link)', 'MAC', 'Yes (1 per port)', 'No (unless VLANs)', 'Multi-port bridge; full-duplex frame forwarding'],
          ['Access Point', '2 (Data Link)', 'MAC', 'No (shared RF)', 'No', 'Connects Wi-Fi devices to wired Ethernet'],
          ['Router', '3 (Network)', 'IP', 'Yes (1 per port)', 'Yes (1 per port)', 'Routes packets between different IP networks'],
          ['Gateway', 'All (1–7)', 'All layers', 'Yes', 'Yes', 'Protocol converter between dissimilar networks']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Switch vs Router vs Gateway', text: 'A **switch** is the receptionist inside one office building who directs mail between rooms on the same floor. A **router** is the post office sorting letters between different pin codes (Patna to Gaya). A **gateway** is a customs & translation office converting a courier parcel from one country’s completely different postal system to another.' },
        { t: 'callout', kind: 'exception', title: 'Default Gateway vs Protocol Gateway', text: 'In Windows/Linux IP settings, the **Default Gateway** is your **router’s** IP address (Layer 3). In OSI theory exams, a **Gateway** is defined as a **protocol converter** that can operate at all 7 layers. Read the question wording carefully!' },
        { t: 'example', n: '9.1', level: 1, title: 'Choosing the right device for four scenarios', problem: 'Pick the exact device for each need: (a) boost a fading signal on a long copper segment, (b) connect 24 lab PCs so each gets full dedicated bandwidth, (c) connect two different IP subnets 192.168.1.0/24 and 192.168.2.0/24, (d) connect two networks running completely incompatible protocol stacks.', recognise: 'Match each requirement to its OSI layer.', method: 'L1 boost → Repeater; L2 dedicated ports → Switch; L3 inter-subnet → Router; protocol translation → Gateway.', steps: [
          '(a) Signal regeneration only → **Repeater** (Layer 1).',
          '(b) 24 PCs with dedicated per-port bandwidth → **Layer-2 Switch** (Layer 2).',
          '(c) Forwarding between different IP subnets → **Router** (Layer 3).',
          '(d) Translating between incompatible protocol stacks → **Gateway** (Layers 1–7).'
        ], answer: '(a) Repeater, (b) Switch, (c) Router, (d) Gateway.', verify: 'Verified against device capabilities.', engine: { fn: 'deviceInfo', args: ['router'], expect: { layer: 3, addressUsed: 'IP', splitsCollision: true, splitsBroadcast: true } } },
        { t: 'hinglish', text: '**Hinglish recap:** **Router** Layer 3 par IP address dekhkar alag-alag networks ko jodta hai aur broadcast ko rokta hai. **Gateway** poori tarah alag protocols wale networks ke beech translator ka kaam karta hai (all 7 layers). Ghar ka Wi-Fi router asal mein router + switch + access point ka combo box hota hai.' }
      ]
    },
    {
      id: 't10',
      title: '10. Collision domains, broadcast domains and VLANs',
      level: 3,
      blocks: [
        { t: 'p', text: 'Counting **collision domains** and **broadcast domains** is one of the most popular numerical/diagram questions in GATE, UGC NET, Bihar STET and BPSC TRE. Once you learn the three golden rules, every diagram becomes effortless.' },
        { t: 'terms', items: [
          ['Collision domain', 'A network segment in which two devices transmitting at the same time cause a signal **collision** (shared medium).'],
          ['Broadcast domain', 'The set of all devices that receive a Layer-2 **broadcast frame** (destination `FF:FF:FF:FF:FF:FF`, such as an ARP request) sent by any device in the group.'],
          ['VLAN (Virtual LAN)', 'A logical grouping of switch ports configured in software so one physical switch acts as multiple separate **broadcast domains** without needing extra routers.']
        ] },
        { t: 'svg', svg: domainSvg, title: 'Collision domains vs broadcast domains by device', caption: 'Hubs break neither; Switches break collision domains; Routers (and VLANs) break both.' },
        { t: 'steps', title: 'Three golden counting rules', items: [
          '**Rule 1 (Layer 1 — Hub, Repeater):** Breaks **neither** collision nor broadcast domains. All connected ports remain in **1** collision domain and **1** broadcast domain.',
          '**Rule 2 (Layer 2 — Bridge, Switch):** Breaks **collision domains** (every active port is its own collision domain), but does **not** break broadcast domains (still **1** broadcast domain — unless **VLANs** are configured, in which case `v` VLANs create `v` broadcast domains).',
          '**Rule 3 (Layer 3 — Router):** Breaks **both** collision domains and broadcast domains. Every active router interface starts a new collision domain and a new broadcast domain.'
        ] },
        { t: 'callout', kind: 'analogy', title: 'Rooms and megaphones', text: 'A **collision domain** is a single table where if two people talk at once, their voices clash. A **broadcast domain** is an entire hall where if someone shouts "Attention everyone!" (an ARP broadcast), everyone in the hall hears it. A **switch** puts every person at their own private phone line (separate collision domains, same hall). A **router** builds a soundproof wall between two halls (separate broadcast domains).' },
        { t: 'example', n: '10.1', level: 2, title: 'Single Hub vs Single Switch vs Single Router (8 ports)', problem: 'Compare the collision domains (CD) and broadcast domains (BD) of: (a) an 8-port hub, (b) an 8-port L2 switch, (c) an 8-port switch configured with 3 VLANs, (d) a 4-interface router.', recognise: 'Apply the three golden rules directly.', method: 'Hub: (1,1); Switch: (p,1); VLAN switch: (p,v); Router: (p,p).', steps: [
          '(a) 8-port hub: CD = 1, BD = 1.',
          '(b) 8-port L2 switch: CD = 8, BD = 1.',
          '(c) 8-port switch with 3 VLANs: CD = 8 (1 per port), BD = 3 (1 per VLAN).',
          '(d) 4-interface router: CD = 4, BD = 4.'
        ], answer: 'Hub (1, 1); Switch (8, 1); 3-VLAN Switch (8, 3); 4-port Router (4, 4).', verify: 'VLANs split broadcast domains at Layer 2 without changing per-port collision isolation.', engine: { fn: 'domains', args: [{ device: 'vlan-switch', ports: 8, vlans: 3 }], expect: { collisionDomains: 8, broadcastDomains: 3 } } },
        { t: 'example', n: '10.2', level: 3, title: 'Router connecting a Hub branch and a Switch branch', problem: 'A 2-interface router connects: Interface 1 to a hub with 4 PCs; Interface 2 to an L2 switch with 6 PCs. Find the total number of collision domains and broadcast domains.', recognise: 'Count each router branch separately, then sum.', method: 'Hub branch = 1 CD, 1 BD. Switch branch with 6 hosts + 1 uplink to router = 6 + 1 = 7 CDs, 1 BD.', steps: [
          'Interface 1 (hub + 4 PCs + router port): all share the hub → **1 collision domain**, **1 broadcast domain**.',
          'Interface 2 (switch + 6 PCs + 1 uplink to router): each of the 6 host links is 1 CD, plus the switch–router link is 1 CD → 6 + 1 = **7 collision domains**, and **1 broadcast domain**.',
          'Total collision domains = 1 + 7 = 8. Total broadcast domains = 1 + 1 = 2.'
        ], answer: '8 collision domains and 2 broadcast domains.', verify: 'Do not forget the uplink between the switch and the router — it is its own collision domain!', engine: { fn: 'domains', args: [{ routerBranches: [{ type: 'hub', hosts: 4 }, { type: 'switch', hosts: 6 }] }], expect: { collisionDomains: 8, broadcastDomains: 2 } } },
        { t: 'example', n: '10.3', level: 3, title: 'Two chained switches with no router', problem: 'Two L2 switches are linked together by one uplink cable. Switch 1 has 5 PCs and Switch 2 has 4 PCs. Find the collision domains and broadcast domains.', recognise: 'Chained switches: 1 CD per host link + 1 CD for the inter-switch link; still 1 BD.', method: 'CD = 5 + 4 + 1 = 10; BD = 1.', steps: [
          'Switch 1 host links = 5 collision domains.',
          'Switch 2 host links = 4 collision domains.',
          'Inter-switch uplink cable = 1 collision domain.',
          'Total CD = 5 + 4 + 1 = 10. Since there is no router and no VLANs, all 9 PCs share **1 broadcast domain**.'
        ], answer: '10 collision domains and 1 broadcast domain.', verify: 'Each point-to-point switch link is one collision domain.', engine: { fn: 'domains', args: [{ switches: [5, 4] }], expect: { collisionDomains: 10, broadcastDomains: 1 } } },
        { t: 'example', n: '10.4', level: 3, title: 'Router with a 3-VLAN switch and a normal switch', problem: 'A router’s Interface 1 connects to a VLAN switch (8 hosts split into 3 VLANs, using router-on-a-stick), and Interface 2 connects to a regular switch with 4 hosts. Find total CDs and BDs.', recognise: 'Branch 1: 8 + 1 = 9 CDs, 3 BDs. Branch 2: 4 + 1 = 5 CDs, 1 BD.', method: 'Sum CDs and BDs across both branches.', steps: [
          'Branch 1 (VLAN switch, 8 hosts, 3 VLANs): CD = 8 + 1 = 9; BD = 3.',
          'Branch 2 (L2 switch, 4 hosts): CD = 4 + 1 = 5; BD = 1.',
          'Total CD = 9 + 5 = 14; Total BD = 3 + 1 = 4.'
        ], answer: '14 collision domains and 4 broadcast domains.', verify: 'VLANs multiply broadcast domains; switch ports set collision domains.', engine: { fn: 'domains', args: [{ routerBranches: [{ type: 'vlan-switch', hosts: 8, vlans: 3 }, { type: 'switch', hosts: 4 }] }], expect: { collisionDomains: 14, broadcastDomains: 4 } } },
        { t: 'callout', kind: 'mistake', title: 'Forgetting the switch-to-router uplink', text: 'When a switch with 6 hosts connects to a router, students often answer 6 collision domains instead of **7**. Remember: the cable between the switch and the router is itself a full-duplex point-to-point link, so it counts as 1 extra collision domain.' },
        { t: 'hinglish', text: '**Hinglish recap:** Bas teen rule yaad rakho: **Hub** na collision todta hai na broadcast (1, 1); **Switch** har port par collision domain todta hai par broadcast 1 hi rehta hai (jab tak VLAN na ho); **Router** dono todta hai (har interface alag CD aur alag BD). Switch aur router ke beech ki link ko ginna mat bhoolna!' }
      ]
    },
    {
      id: 't11',
      title: '11. Exam facts, common traps and interactive practice lab',
      level: 2,
      blocks: [
        { t: 'p', text: 'Use this checklist and the interactive lab below to lock in every formula, layer mapping and device rule before moving to CN.3 (Data Link Layer) and CN.4 (Network Layer).' },
        { t: 'lab', lab: 'netmodels', name: 'Network models, topologies & devices lab', text: 'Experiment with node counts across topologies, test TCP/UDP/Ethernet encapsulation efficiency with MSS, count collision/broadcast domains, and trace Layer-2 switch MAC learning step by step.' },
        { t: 'table', title: 'High-frequency STET / TRE exam traps', head: ['Common trap', 'Exact truth'], rows: [
          ['"Hub and Switch both work at Layer 2"', 'False — **Hub is Layer 1** (Physical); **Switch is Layer 2** (Data Link).'],
          ['"Full mesh of n nodes needs n(n − 1) cables"', 'Only for **simplex** links. Standard duplex full mesh needs **n(n − 1) / 2** cables.'],
          ['"Encryption belongs to Session layer"', 'False — **Encryption, compression and translation** belong to **Layer 6 (Presentation)**.'],
          ['"TCP/IP has a Session and Presentation layer"', 'False — TCP/IP merges OSI layers 5, 6 and 7 into its single **Application** layer.'],
          ['"A switch stops broadcast storms"', 'False — a plain L2 switch floods broadcasts to all ports; only a **Router** or **VLAN** splits broadcast domains.'],
          ['"A repeater amplifies an analog signal"', 'Precise distinction: a **repeater regenerates** clean digital bits; an **amplifier** boosts both signal and noise.']
        ] },
        { t: 'callout', kind: 'recognise', title: 'How to spot CN.2 exam questions in 5 seconds', text: 'See **nodes/cables/ports** → Topology formula (`n(n-1)/2`, `n`, `n-1`). See **encryption/routing/framing/checkpoints** → OSI 7-layer table. See **MAC/IP/Port changes** → MAC changes per hop, IP stays end-to-end. See **hub/switch/router + domains** → Hub (1,1), Switch (ports,1), Router (ports,ports).' },
        { t: 'callout', kind: 'limit', title: 'When simple formulas have limits', text: 'The `n(n − 1)/2` formula gives **cable count**, not cable length or cost; in real WANs, full mesh is rarely used beyond a few core routers because cost grows quadratically ($O(n^2)$). Similarly, real Ethernet frames also add an 8-byte preamble/SFD and 12-byte interframe gap at the Physical layer, though textbook encapsulation questions count only the 14 B header + 4 B FCS = 18 B.' },
        { t: 'hinglish', text: '**Hinglish recap:** Exam mein CN.2 ke sawal sabse tez aur 100 % scoring hote hain. Upar ka lab kholkar 2–3 examples khud run kar lo — topology formulas, encapsulation efficiency, domain counting aur switch MAC learning bilkul pakka ho jaayega!' }
      ]
    }
  ],
  summary: {
    points: [
      'Scale order: PAN (~10 m, Bluetooth) < LAN (building/campus, Ethernet/Wi-Fi) < CAN (campus) < MAN (city, cable TV) < WAN (country/global, the Internet).',
      'Full mesh (duplex): n(n − 1)/2 links, n − 1 ports per node, no single point of failure. Star: n links (hub is SPOF). Bus: 1 backbone + 2 terminators. Ring: n links, 2 ports/node. Tree: n − 1 links.',
      'Encapsulation adds headers down the stack (Data → Segment → Packet → Frame → Bits); Data Link also adds a trailer (FCS/CRC). Efficiency = Payload / (Payload + Total Headers).',
      'OSI 7 layers (1→7): Physical (Bit), Data Link (Frame, MAC), Network (Packet, IP/routing), Transport (Segment, ports/end-to-end), Session (dialog/checkpoints), Presentation (translation/encryption/compression), Application (HTTP/FTP/SMTP/DNS).',
      'TCP/IP (4 layers): Network Access (OSI 1–2), Internet (OSI 3), Transport (OSI 4), Application (OSI 5–7). Protocols came before the model; the Internet runs on TCP/IP.',
      'Across a router, Layer-2 MAC addresses change at every hop while Layer-3 IP addresses and Layer-4 ports stay end-to-end (without NAT).',
      'Devices: Repeater/Hub/Modem (L1), NIC/Bridge/L2 Switch/WAP (L2), Router/L3 Switch (L3), Gateway (all layers, protocol translation).',
      'Domains: Hub/Repeater = 1 CD, 1 BD; Switch = 1 CD per port, 1 BD (or v BDs with v VLANs); Router = 1 CD and 1 BD per interface.'
    ],
    terms: [
      ['PAN / LAN / MAN / WAN', 'Personal, Local, Metropolitan, and Wide Area Networks ordered by geographical span.'],
      ['Physical vs Logical topology', 'Actual cable layout versus the path data signals follow.'],
      ['PDU', 'Protocol Data Unit: Bit (L1), Frame (L2), Packet (L3), Segment (L4), Data (L5–L7).'],
      ['Encapsulation', 'Wrapping upper-layer data with a layer’s header (and trailer at L2) before transmission.'],
      ['MAC address', '48-bit physical address used at Layer 2 for hop-to-hop delivery on a LAN.'],
      ['Collision domain', 'Network segment where simultaneous transmissions collide.'],
      ['Broadcast domain', 'Set of devices that receive a Layer-2 broadcast frame (separated by routers or VLANs).'],
      ['Transparent switch', 'Layer-2 switch that learns source MACs automatically and floods, forwards or filters frames.']
    ],
    mistakes: [
      'Writing n(n − 1) instead of n(n − 1)/2 for duplex full-mesh links.',
      'Placing a Hub at Layer 2 or a Switch at Layer 3 (a Hub is Layer 1; a standard Switch is Layer 2).',
      'Assigning encryption or compression to Session or Application instead of Presentation (Layer 6).',
      'Forgetting the inter-switch or switch-to-router uplink when counting collision domains.',
      'Assuming a Layer-2 switch splits broadcast domains (it splits only collision domains unless VLANs are configured).'
    ]
  },
  formulaSheet: [
    ['Full mesh links (duplex)', 'L = n(n − 1) / 2'],
    ['Full mesh ports per node', 'n − 1'],
    ['Star / Ring links', 'n links (Dual-ring = 2n)'],
    ['Tree links', 'n − 1'],
    ['Frames for payload P, max MSS', 'ceil(P / MSS)'],
    ['Encapsulation efficiency', 'Payload / (Payload + frames × headerPerFrame) × 100 %'],
    ['Switch collision / broadcast domains', 'CD = active ports, BD = 1 (or number of VLANs)'],
    ['Router collision / broadcast domains', 'CD = active interfaces, BD = active interfaces']
  ],
  exam: {
    focus: [
      'Direct MCQs on OSI 7 layers, PDU names, and which layer performs encryption, compression, routing, framing and checkpoints.',
      'Mesh link/port numericals (n(n − 1)/2 and n − 1) and topology single-point-of-failure comparisons.',
      'Mapping OSI layers to the 4-layer TCP/IP model and distinguishing OSI vs TCP/IP.',
      'Matching Hub, Repeater, Bridge, Switch, Router and Gateway to their exact OSI layers and addresses.',
      'Counting collision domains and broadcast domains in small hub/switch/router/VLAN diagrams.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'Behrouz A. Forouzan, Data Communications and Networking, 5th ed. (Chapters 1, 2, 15)' },
    { label: 'Andrew S. Tanenbaum & David J. Wetherall, Computer Networks, 5th ed. (Chapter 1)' },
    { label: 'James F. Kurose & Keith W. Ross, Computer Networking: A Top-Down Approach (Chapter 1)' },
    { label: 'NCERT Class 12 Computer Science — Chapter 10: Computer Networks' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Bluetooth connecting a smartphone and wireless earbuds forms a:', options: ['PAN', 'LAN', 'MAN', 'WAN'], answer: 0, explain: 'A Personal Area Network (PAN) covers roughly 1–10 metres around one person.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'A cable television network spanning an entire city is a classic example of a:', options: ['PAN', 'LAN', 'MAN', 'SAN'], answer: 2, explain: 'A Metropolitan Area Network (MAN) covers a city or metropolitan area.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'The Internet is the largest example of a:', options: ['LAN', 'CAN', 'MAN', 'WAN'], answer: 3, explain: 'A Wide Area Network (WAN) spans countries and continents.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'M', q: 'A private company network using web technologies that also grants controlled access to external suppliers is called an:', options: ['Intranet', 'Extranet', 'Ethernet', 'PAN'], answer: 1, explain: 'An intranet is internal-only; extending controlled access to external partners creates an extranet.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'How many duplex cables are needed for a full mesh of 5 computers?', options: ['5', '10', '20', '25'], answer: 1, explain: 'L = n(n − 1) / 2 = 5 × 4 / 2 = 10 cables.', engine: { fn: 'topology', args: ['mesh', 5], expect: { links: 10, portsPerNode: 4 } }, label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'M', q: 'In a full mesh of 8 devices, how many links and how many I/O ports per device are needed?', options: ['28 links, 7 ports', '56 links, 7 ports', '28 links, 8 ports', '64 links, 8 ports'], answer: 0, explain: 'Links = 8 × 7 / 2 = 28; ports per device = 8 − 1 = 7.', engine: { fn: 'topology', args: ['mesh', 8], expect: { links: 28, portsPerNode: 7 } }, label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'A full mesh of 12 routers has how many point-to-point duplex links?', options: ['11', '24', '66', '132'], answer: 2, explain: '12 × 11 / 2 = 66 duplex links.', engine: { fn: 'topology', args: ['mesh', 12], expect: { links: 66 } }, label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'E', q: 'Terminators at both ends of the main cable are required in a:', options: ['Star topology', 'Bus topology', 'Mesh topology', 'Ring topology'], answer: 1, explain: 'Terminators absorb signals at the ends of a bus backbone to prevent reflections.', engine: { fn: 'topology', args: ['bus', 6], expect: { terminators: 2, links: 1 } }, label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'In which topology does failure of a single central device bring down the entire network?', options: ['Full mesh', 'Star', 'Dual ring', 'Partial mesh'], answer: 1, explain: 'All hosts in a star depend on the central hub or switch.', engine: { fn: 'topology', args: ['star', 6], expect: { spof: true, links: 6 } }, label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'A tree topology connecting 15 nodes has exactly how many links?', options: ['14', '15', '30', '105'], answer: 0, explain: 'Any connected tree on n nodes has exactly n − 1 = 14 links.', engine: { fn: 'topology', args: ['tree', 15], expect: { links: 14 } }, label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'A dual-ring topology of 9 nodes uses how many links and how many ports per node?', options: ['9 links, 2 ports', '18 links, 2 ports', '18 links, 4 ports', '36 links, 8 ports'], answer: 2, explain: 'Two rings give 2n = 18 links and 4 ports (two in, two out) per node.', engine: { fn: 'topology', args: ['dual-ring', 9], expect: { links: 18, portsPerNode: 4 } }, label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'A 1000-byte payload is wrapped in TCP (20 B), IPv4 (20 B) and Ethernet (18 B). The total frame size is:', options: ['1040 B', '1058 B', '1064 B', '1018 B'], answer: 1, explain: '1000 + 20 + 20 + 18 = 1058 bytes.', engine: { fn: 'encap', args: [1000, [20, 20, 18]], expect: { totalBytes: 1058 } }, label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'H', q: 'A 5000-byte file is sent with MSS = 1000 B and 50 B of combined headers per frame. What is the transmission efficiency?', options: ['90.91 %', '95.24 %', '96.15 %', '99.01 %'], answer: 1, explain: '5 frames × 50 B = 250 B overhead; total = 5250 B; 5000 / 5250 = 95.24 %.', engine: { fn: 'encap', args: [5000, [50], 1000], expect: { frames: 5, totalOverhead: 250, efficiencyPct: 95.24 } }, label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'H', q: 'A 200-byte payload carries 20 B TCP, 20 B IP and 18 B Ethernet headers. Its overhead percentage is:', options: ['5.48 %', '18.00 %', '22.48 %', '29.00 %'], answer: 2, explain: 'Overhead = 58 / (200 + 58) = 58 / 258 = 22.48 %.', engine: { fn: 'encap', args: [200, [20, 20, 18]], expect: { overheadPct: 22.48 } }, label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'E', q: 'Which OSI layer adds both a header and a trailer during encapsulation?', options: ['Physical', 'Data Link', 'Network', 'Transport'], answer: 1, explain: 'The Data Link layer adds a header (MACs) and a trailer (FCS/CRC) to form a frame.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'E', q: 'The Protocol Data Unit (PDU) at the OSI Transport layer is called a:', options: ['Bit', 'Frame', 'Packet', 'Segment'], answer: 3, explain: 'L1 Bit, L2 Frame, L3 Packet, L4 Segment, L5–L7 Data.', engine: { fn: 'osiLayer', args: [4], expect: { pdu: 'Segment' } }, label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'E', q: 'The PDU at the OSI Data Link layer is called a:', options: ['Frame', 'Packet', 'Segment', 'Cell'], answer: 0, explain: 'The Data Link layer encapsulates packets into frames.', engine: { fn: 'osiLayer', args: [2], expect: { pdu: 'Frame' } }, label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'Which OSI layer is responsible for logical (IP) addressing and routing?', options: ['Data Link', 'Network', 'Transport', 'Session'], answer: 1, explain: 'Layer 3 (Network) handles IP addressing and routing across networks.', engine: { fn: 'osiLayer', args: [3], expect: { name: 'Network' } }, label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'Encryption, decryption, translation and compression are functions of which OSI layer?', options: ['Application', 'Presentation', 'Session', 'Transport'], answer: 1, explain: 'Layer 6 (Presentation) handles data syntax: translation, encryption and compression.', engine: { fn: 'osiLayer', args: ['Presentation'], expect: { number: 6 } }, label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'E', q: 'Dialog control and inserting synchronisation checkpoints belong to the:', options: ['Transport layer', 'Session layer', 'Presentation layer', 'Network layer'], answer: 1, explain: 'Layer 5 (Session) manages dialog control and checkpoints.', engine: { fn: 'osiLayer', args: ['Session'], expect: { number: 5 } }, label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'Process-to-process delivery using 16-bit port numbers is performed by:', options: ['Layer 2 (Data Link)', 'Layer 3 (Network)', 'Layer 4 (Transport)', 'Layer 5 (Session)'], answer: 2, explain: 'Layer 4 (Transport) uses port numbers to deliver segments to the right process.', engine: { fn: 'osiLayer', args: [4], expect: { name: 'Transport' } }, label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'E', q: 'In the 4-layer TCP/IP model, OSI layers 5, 6 and 7 are combined into the:', options: ['Transport layer', 'Internet layer', 'Application layer', 'Network Access layer'], answer: 2, explain: 'TCP/IP merges Session, Presentation and Application into one Application layer.', engine: { fn: 'osiLayer', args: [5], expect: { tcpip4: 'Application' } }, label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'E', q: 'The OSI Network layer corresponds to which layer of the 4-layer TCP/IP model?', options: ['Network Access', 'Internet', 'Transport', 'Application'], answer: 1, explain: 'OSI Layer 3 maps directly to the Internet layer of TCP/IP.', engine: { fn: 'osiLayer', args: [3], expect: { tcpip4: 'Internet' } }, label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'Which statement correctly contrasts OSI and TCP/IP?', options: ['OSI protocols were built before the model', 'TCP/IP has a dedicated Presentation layer', 'OSI was designed as a reference model before its protocols; TCP/IP protocols came first', 'The Internet runs strictly on the 7-layer OSI stack'], answer: 2, explain: 'ISO designed OSI first; DARPA built TCP/IP protocols first and described the model afterwards.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'As an IP packet travels from source to destination across three routers (with no NAT), which addresses change at every router?', options: ['Source and destination IP addresses', 'Source and destination MAC addresses', 'Source and destination port numbers', 'Application URLs'], answer: 1, explain: 'Routers rewrite Layer-2 MAC headers at every hop while keeping IP addresses end-to-end.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'E', q: 'Which network device simply regenerates a weakened signal at the Physical layer without reading any address?', options: ['Repeater', 'Bridge', 'Switch', 'Router'], answer: 0, explain: 'A repeater operates at Layer 1 and regenerates raw bit signals.', engine: { fn: 'deviceInfo', args: ['repeater'], expect: { layer: 1, addressUsed: 'None' } }, label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'E', q: 'A hub operates at which OSI layer?', options: ['Layer 1 (Physical)', 'Layer 2 (Data Link)', 'Layer 3 (Network)', 'Layer 4 (Transport)'], answer: 0, explain: 'A hub is a multi-port repeater operating at Layer 1.', engine: { fn: 'deviceInfo', args: ['hub'], expect: { layer: 1 } }, label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'E', q: 'A Layer-2 switch makes forwarding decisions using:', options: ['IP addresses', 'MAC addresses', 'Port numbers', 'Domain names'], answer: 1, explain: 'A Layer-2 switch learns and looks up 48-bit MAC addresses.', engine: { fn: 'deviceInfo', args: ['switch'], expect: { layer: 2, addressUsed: 'MAC' } }, label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'E', q: 'A device that connects two networks using completely different protocol architectures is a:', options: ['Repeater', 'Hub', 'Switch', 'Gateway'], answer: 3, explain: 'A gateway acts as a protocol converter and can operate across all 7 OSI layers.', engine: { fn: 'deviceInfo', args: ['gateway'], expect: { layer: 7, translatesProtocol: true } }, label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'Which switch forwarding mode checks the full frame CRC before forwarding, guaranteeing no corrupted frames are sent on?', options: ['Cut-through', 'Store-and-forward', 'Fragment-free', 'Hub mode'], answer: 1, explain: 'Store-and-forward buffers the entire frame and verifies its FCS/CRC before forwarding.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'M', q: 'An empty L2 switch receives frames A→B on port 1, then B→A on port 2, then C→A on port 3. How many frames are flooded?', options: ['0', '1', '2', '3'], answer: 1, explain: 'Only frame 1 (A→B) is flooded; by frame 2 and frame 3, A is already learned at port 1.', engine: { fn: 'switchTable', args: [['A->B@1', 'B->A@2', 'C->A@3']], expect: { floods: 1, forwards: 2 } }, label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'H', q: 'If a switch receives a frame on port 2 whose destination MAC is already recorded on port 2, the switch will:', options: ['Flood it to all ports', 'Forward it back out port 2', 'Filter (drop) the frame', 'Send it to the default router'], answer: 2, explain: 'Source and destination are on the same port segment, so the switch filters (drops) the frame.', engine: { fn: 'switchTable', args: [['X->Y@2'], { X: 2, Y: 2 }], expect: { filters: 1, floods: 0, forwards: 0 } }, label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'E', q: 'A 12-port hub creates how many collision domains and broadcast domains?', options: ['12 CD, 1 BD', '1 CD, 1 BD', '12 CD, 12 BD', '1 CD, 12 BD'], answer: 1, explain: 'A hub breaks neither collision nor broadcast domains.', engine: { fn: 'domains', args: [{ device: 'hub', ports: 12 }], expect: { collisionDomains: 1, broadcastDomains: 1 } }, label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'M', q: 'A 16-port Layer-2 switch with no VLANs creates how many collision domains and broadcast domains?', options: ['1 CD, 1 BD', '16 CD, 1 BD', '16 CD, 16 BD', '1 CD, 16 BD'], answer: 1, explain: 'Each switch port is its own collision domain (16), while all ports share 1 broadcast domain.', engine: { fn: 'domains', args: [{ device: 'switch', ports: 16 }], expect: { collisionDomains: 16, broadcastDomains: 1 } }, label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'A 24-port switch divided into 4 VLANs has how many collision domains and broadcast domains?', options: ['4 CD, 4 BD', '24 CD, 1 BD', '24 CD, 4 BD', '4 CD, 24 BD'], answer: 2, explain: 'Each of the 24 ports is a collision domain; each of the 4 VLANs is a separate broadcast domain.', engine: { fn: 'domains', args: [{ device: 'vlan-switch', ports: 24, vlans: 4 }], expect: { collisionDomains: 24, broadcastDomains: 4 } }, label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'A 2-port router connects one port to a hub with 5 PCs and the other port to a switch with 4 PCs. Total collision and broadcast domains are:', options: ['5 CD, 2 BD', '6 CD, 2 BD', '9 CD, 2 BD', '10 CD, 1 BD'], answer: 1, explain: 'Hub branch = 1 CD, 1 BD. Switch branch = 4 host links + 1 uplink to router = 5 CD, 1 BD. Total = 6 CD, 2 BD.', engine: { fn: 'domains', args: [{ routerBranches: [{ type: 'hub', hosts: 5 }, { type: 'switch', hosts: 4 }] }], expect: { collisionDomains: 6, broadcastDomains: 2 } }, label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'H', q: 'Two switches are connected by one cable; Switch 1 has 6 PCs and Switch 2 has 6 PCs (no router, no VLAN). Total collision and broadcast domains are:', options: ['12 CD, 1 BD', '13 CD, 1 BD', '12 CD, 2 BD', '13 CD, 2 BD'], answer: 1, explain: '6 + 6 host links + 1 inter-switch link = 13 collision domains; 1 broadcast domain.', engine: { fn: 'domains', args: [{ switches: [6, 6] }], expect: { collisionDomains: 13, broadcastDomains: 1 } }, label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'M', q: 'Which device separates BOTH collision domains and broadcast domains by default?', options: ['Repeater', 'Hub', 'Bridge', 'Router'], answer: 3, explain: 'Routers operate at Layer 3 and block Layer-2 broadcasts between interfaces.', engine: { fn: 'deviceInfo', args: ['router'], expect: { splitsCollision: true, splitsBroadcast: true } }, label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Order of network types from smallest to largest?', a: 'PAN (~10 m) → LAN (building) → CAN (campus) → MAN (city) → WAN (country/global).' },
    { q: 'Full mesh links and ports per node for n devices?', a: 'n(n − 1)/2 duplex links; n − 1 ports per node.' },
    { q: 'Why does a bus topology need terminators?', a: 'To absorb signals at both ends of the backbone and prevent signal reflection.' },
    { q: 'Number of links in a tree topology of n nodes?', a: 'Exactly n − 1 links.' },
    { q: 'Physical vs logical topology of an Ethernet hub?', a: 'Physically a star; logically a bus (every bit goes to all ports).' },
    { q: 'PDUs of OSI Layers 1 to 7?', a: 'L1 Bit, L2 Frame, L3 Packet, L4 Segment, L5–L7 Data.' },
    { q: 'Which OSI layer adds both header and trailer?', a: 'Layer 2 (Data Link) adds a header and an FCS/CRC trailer.' },
    { q: 'Three core functions of OSI Presentation layer (L6)?', a: 'Translation, encryption/decryption, and compression.' },
    { q: 'Two core functions of OSI Session layer (L5)?', a: 'Dialog control and synchronisation (checkpoints).' },
    { q: 'Four layers of the TCP/IP model (RFC 1122)?', a: 'Network Access, Internet, Transport, Application.' },
    { q: 'Which OSI layers merge into TCP/IP Application?', a: 'Application (7), Presentation (6), and Session (5).' },
    { q: 'Which address changes at every router hop?', a: 'Layer-2 MAC addresses change hop-by-hop; Layer-3 IP addresses stay end-to-end (without NAT).' },
    { q: 'OSI layers of Repeater, Hub, Bridge, Switch, Router, Gateway?', a: 'Repeater/Hub = L1; Bridge/Switch = L2; Router = L3; Gateway = all layers (1–7).' },
    { q: 'What does a learning switch do on an unknown unicast MAC?', a: 'Learns the source MAC, then floods the frame out all ports except the incoming port.' },
    { q: 'When does a switch filter (drop) a frame?', a: 'When the destination MAC is already recorded on the same port the frame arrived on.' },
    { q: 'Collision and broadcast domains of an n-port hub?', a: '1 collision domain, 1 broadcast domain.' },
    { q: 'Collision and broadcast domains of an n-port switch with v VLANs?', a: 'n collision domains, v broadcast domains.' },
    { q: 'Collision and broadcast domains of a k-interface router?', a: 'k collision domains, k broadcast domains.' }
  ]
});
})();
