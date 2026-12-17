/* FULL CHAPTER — Network layer: IPv4 addressing, classes, subnet masks, CIDR, network/broadcast/host-range calculation,
   FLSM and VLSM, route aggregation, IPv6, NAT, ARP/RARP/ICMP/DHCP and routing (static, distance vector, link state, BGP).
   Covers syllabus chapter CN.4 (STET Paper II CS unit on computer networks; TRE Classes 11–12 CS).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("Network layer chapter") with app/js/engines.js. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="var(--line)"/>'; }
function arrow(x1, y1, x2, y2, col) { col = col || 'var(--ink2)'; var a = Math.atan2(y2 - y1, x2 - x1), h = 7;
  return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + col + '" stroke-width="1.6" fill="none"/><path d="M' + (x2 - h * Math.cos(a - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.45)).toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.45)).toFixed(1) + '" stroke="' + col + '" stroke-width="1.6" fill="none"/>'; }

/* 1. Anatomy of 192.168.1.130/26 */
var anatomySvg = (function () {
  var o = '<svg viewBox="0 0 660 230" role="img" aria-label="The address 192.168.1.130 with prefix /26. Each of the four decimal numbers is one octet of 8 bits: 192 is 11000000, 168 is 10101000, 1 is 00000001 and 130 is 10000010. The first 26 bits are the network part and the last 6 bits are the host part. The mask has 26 ones then 6 zeros: 255.255.255.192. Setting all 6 host bits to 0 gives the network address 192.168.1.128; setting them all to 1 gives the broadcast address 192.168.1.191." style="' + S + '">';
  var oct = ['192', '168', '1', '130'], bins = ['11000000', '10101000', '00000001', '10000010'], X0 = 30, W = 150;
  oct.forEach(function (d, i) { o += t(X0 + i * W + 70, 26, d, { anchor: 'middle', bold: true, size: 15 }); });
  bins.forEach(function (b, i) { b.split('').forEach(function (bit, k) { var idx = i * 8 + k, x = X0 + i * W + k * 17.5; o += rect(x, 40, 16, 26, idx < 26 ? 'var(--brand-soft)' : 'var(--accent-soft)', 2) + t(x + 8, 58, bit, { anchor: 'middle', mono: true, size: 12 }); }); });
  o += '<path d="M' + X0 + ',78 L' + (X0 + 3 * W + 2 * 17.5 - 2) + ',78" stroke="var(--brand)" stroke-width="2"/>' + t(X0 + 230, 96, 'network part: first 26 bits', { anchor: 'middle', size: 12, bold: true });
  o += '<path d="M' + (X0 + 3 * W + 2 * 17.5) + ',78 L' + (X0 + 3 * W + 8 * 17.5 - 2) + ',78" stroke="var(--accent)" stroke-width="2"/>' + t(X0 + 3 * W + 87, 96, 'host: 6 bits', { anchor: 'middle', size: 12, bold: true, fill: 'var(--accent)' });
  o += t(30, 132, 'mask /26 = 11111111.11111111.11111111.11000000 = 255.255.255.192', { mono: true, size: 12 });
  o += t(30, 162, 'host bits all 0 → 192.168.1.128   network address', { mono: true, size: 12 });
  o += t(30, 186, 'host bits all 1 → 192.168.1.191   broadcast address', { mono: true, size: 12 });
  o += t(30, 214, 'usable hosts: .129 to .190  (2⁶ − 2 = 62)', { mono: true, size: 12, fill: 'var(--accent)' });
  return o + '</svg>';
})();

/* 2. Classful address space */
var classSvg = (function () {
  var o = '<svg viewBox="0 0 660 210" role="img" aria-label="The classful address space by first octet. Class A: first bit 0, first octet 0 to 127, half of all addresses, default mask /8. Class B: first bits 10, 128 to 191, a quarter, /16. Class C: first bits 110, 192 to 223, an eighth, /24. Class D: 1110, 224 to 239, multicast. Class E: 1111, 240 to 255, reserved. A, B and C are drawn to scale; D and E are drawn wider so their labels fit." style="' + S + '">';
  var C = [['A', '0…', '0–127', '/8', 280, 'var(--brand-soft)'], ['B', '10…', '128–191', '/16', 140, 'var(--surface2)'], ['C', '110…', '192–223', '/24', 70, 'var(--accent-soft)'], ['D', '1110', '224–239', 'multicast', 75, 'var(--surface)'], ['E', '1111', '240–255', 'reserved', 75, 'var(--surface)']], x = 10;
  C.forEach(function (c) { o += rect(x, 40, c[4], 70, c[5], 0) + t(x + c[4] / 2, 70, c[0], { anchor: 'middle', bold: true, size: 16 }) + t(x + c[4] / 2, 94, c[1], { anchor: 'middle', mono: true, size: 11 }); o += t(x + c[4] / 2, 130, c[2], { anchor: 'middle', size: 11 }) + t(x + c[4] / 2, 148, c[3], { anchor: 'middle', size: 11, fill: 'var(--ink2)' }); x += c[4]; });
  o += t(10, 28, 'first octet and leading bits', { size: 12, fill: 'var(--ink2)' });
  o += t(330, 185, 'A, B and C are drawn to scale: ½, ¼ and ⅛ of all 2³² addresses (D and E are 1/16 each)', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 3. Four /26 blocks of 192.168.1.0/24 */
var blocksSvg = (function () {
  var o = '<svg viewBox="0 0 660 170" role="img" aria-label="The /24 block 192.168.1.0 to 192.168.1.255 split into four /26 blocks of 64 addresses each: .0 to .63, .64 to .127, .128 to .191 and .192 to .255. The address .130 falls in the third block, so its network address is .128 and its broadcast address is .191." style="' + S + '">';
  var X = 30, W = 150;
  for (var i = 0; i < 4; i++) { o += rect(X + i * W, 40, W, 50, i === 2 ? 'var(--brand-soft)' : 'var(--surface2)', 0) + t(X + i * W + W / 2, 62, '.' + (i * 64) + ' – .' + (i * 64 + 63), { anchor: 'middle', bold: true, mono: true, size: 12 }) + t(X + i * W + W / 2, 80, 'block ' + (i + 1), { anchor: 'middle', size: 11, fill: 'var(--ink2)' }); }
  for (var k = 0; k <= 4; k++) o += t(X + k * W + (k ? -4 : 0), 108, String(k * 64), { anchor: k ? 'end' : 'start', size: 11, mono: true });
  var px = X + 2 * W + (130 - 128) * W / 64; o += arrow(px, 140, px, 94, 'var(--accent)') + t(px + 8, 152, '192.168.1.130 lands in block 3 → network .128, broadcast .191', { size: 12, fill: 'var(--accent)' });
  o += t(X, 28, '192.168.1.0/24 cut into /26 blocks: block size = 256 − 192 = 64', { size: 12, bold: true });
  return o + '</svg>';
})();

/* 4. VLSM allocation bar */
var vlsmSvg = (function () {
  var o = '<svg viewBox="0 0 660 160" role="img" aria-label="VLSM plan for 192.168.1.0/24. LAN-A needs 100 hosts and gets .0/25 (128 addresses). LAN-B needs 50 and gets .128/26 (64). LAN-C needs 25 and gets .192/27 (32). Two router links need 2 each and get .224/30 and .228/30 (4 each). Addresses .232 to .255 stay free for later." style="' + S + '">';
  var A = [['LAN-A', '.0/25', 128, 'var(--brand-soft)'], ['LAN-B', '.128/26', 64, 'var(--accent-soft)'], ['LAN-C', '.192/27', 32, 'var(--surface2)'], ['L1', '/30', 4, 'var(--brand-soft)'], ['L2', '/30', 4, 'var(--accent-soft)'], ['free', '.232–.255', 24, 'var(--surface)']], x = 20, k = 600 / 256;
  A.forEach(function (a, i) { var w = a[2] * k; o += rect(x, 40, w, 54, a[3], 0); if (w > 40) o += t(x + w / 2, 62, a[0], { anchor: 'middle', bold: true, size: 12 }) + t(x + w / 2, 80, a[1], { anchor: 'middle', mono: true, size: 11 }); x += w; });
  o += t(20 + 228 * k, 116, '.224/30 and .228/30: two router links', { anchor: 'end', size: 11, fill: 'var(--ink2)' });
  o += t(20, 28, 'Largest need first; each block is the smallest power of two ≥ hosts + 2', { size: 12, bold: true });
  o += t(20, 146, '0', { mono: true, size: 11 }) + t(20 + 128 * k, 146, '128', { mono: true, size: 11, anchor: 'middle' }) + t(20 + 192 * k, 146, '192', { mono: true, size: 11, anchor: 'middle' }) + t(620, 146, '256', { mono: true, size: 11, anchor: 'end' });
  return o + '</svg>';
})();

/* 5. Route aggregation */
var aggSvg = (function () {
  var o = '<svg viewBox="0 0 660 235" role="img" aria-label="Route aggregation. Four office networks 192.168.0.0/24, 192.168.1.0/24, 192.168.2.0/24 and 192.168.3.0/24 sit behind router R1. Instead of four routes, R1 advertises one summary route 192.168.0.0/22 to the internet service provider, because the four blocks share their first 22 bits." style="' + S + '">';
  ['192.168.0.0/24', '192.168.1.0/24', '192.168.2.0/24', '192.168.3.0/24'].forEach(function (n, i) { o += rect(20, 20 + i * 48, 160, 36, 'var(--surface2)') + t(100, 43 + i * 48, n, { anchor: 'middle', mono: true, size: 12 }) + arrow(180, 38 + i * 48, 278, 110); });
  o += rect(280, 85, 90, 50, 'var(--brand-soft)', 25) + t(325, 115, 'R1', { anchor: 'middle', bold: true });
  o += arrow(370, 110, 520, 110, 'var(--accent)') + t(445, 100, '192.168.0.0/22', { anchor: 'middle', mono: true, bold: true, fill: 'var(--accent)', size: 12 }) + t(445, 128, 'one route, not four', { anchor: 'middle', size: 11 });
  o += rect(520, 85, 120, 50, 'var(--surface)', 6) + t(580, 115, 'ISP router', { anchor: 'middle', bold: true, size: 12 });
  o += t(330, 226, 'Third octets 0, 1, 2, 3 = 000000|00 … 000000|11: the first 22 bits are the same', { anchor: 'middle', size: 11, mono: true });
  return o + '</svg>';
})();

/* 6. DHCP DORA */
var doraSvg = (function () {
  var o = '<svg viewBox="0 0 660 230" role="img" aria-label="How a new laptop gets an address from DHCP in four messages, DORA. Discover: the client broadcasts asking for any DHCP server. Offer: the server offers an address such as 192.168.1.50 with a lease time. Request: the client broadcasts that it accepts this offer. Acknowledge: the server confirms, and the client now has its address, mask, default gateway and DNS server." style="' + S + '">';
  o += rect(20, 15, 140, 36, 'var(--surface2)') + t(90, 38, 'new laptop', { anchor: 'middle', bold: true }) + rect(500, 15, 140, 36, 'var(--brand-soft)') + t(570, 38, 'DHCP server', { anchor: 'middle', bold: true });
  o += '<path d="M90,51 L90,220" stroke="var(--line)" stroke-dasharray="4 4"/><path d="M570,51 L570,220" stroke="var(--line)" stroke-dasharray="4 4"/>';
  var M = [['D', 'Discover (broadcast): “any DHCP server?”', 1], ['O', 'Offer: “you can have 192.168.1.50 for 24 h”', 0], ['R', 'Request (broadcast): “I take 192.168.1.50”', 1], ['A', 'Acknowledge: address, mask, gateway, DNS', 0]];
  M.forEach(function (m, i) { var y = 80 + i * 40; o += (m[2] ? arrow(90, y, 570, y) : arrow(570, y, 90, y)) + t(330, y - 7, m[0] + ' — ' + m[1], { anchor: 'middle', size: 12, bold: i === 3 }); });
  return o + '</svg>';
})();

/* 7. Distance-vector network */
var dvSvg = (function () {
  var o = '<svg viewBox="0 0 660 220" role="img" aria-label="A network of four routers for the distance-vector example. Links: A to B cost 2, A to C cost 5, B to C cost 1, B to D cost 7, C to D cost 2. A hears the vectors of its neighbours B and C and works out its best cost to each router: B costs 2 directly, C costs 3 through B, D costs 7 through C." style="' + S + '">';
  var P = { A: [90, 110], B: [270, 40], C: [270, 180], D: [450, 110] };
  function ln(a, b, w) { var p = P[a], q = P[b]; o += '<path d="M' + p[0] + ',' + p[1] + ' L' + q[0] + ',' + q[1] + '" stroke="var(--ink2)" stroke-width="2"/>' + t((p[0] + q[0]) / 2 + 8, (p[1] + q[1]) / 2 - 6, String(w), { bold: true, fill: 'var(--accent)' }); }
  ln('A', 'B', 2); ln('A', 'C', 5); ln('B', 'C', 1); ln('B', 'D', 7); ln('C', 'D', 2);
  Object.keys(P).forEach(function (k) { o += '<circle cx="' + P[k][0] + '" cy="' + P[k][1] + '" r="22" fill="' + (k === 'A' ? 'var(--brand-soft)' : 'var(--surface2)') + '" stroke="var(--ink2)"/>' + t(P[k][0], P[k][1] + 5, k, { anchor: 'middle', bold: true, size: 15 }); });
  o += rect(500, 40, 150, 140, 'var(--surface)', 6) + t(575, 62, 'A’s new table', { anchor: 'middle', bold: true, size: 12 });
  [['to', 'cost', 'via'], ['A', '0', '–'], ['B', '2', 'B'], ['C', '3', 'B'], ['D', '7', 'C']].forEach(function (r, i) { o += t(520, 86 + i * 20, r[0], { size: 12, bold: i === 0, mono: i > 0 }) + t(575, 86 + i * 20, r[1], { size: 12, bold: i === 0, anchor: 'middle', mono: i > 0 }) + t(630, 86 + i * 20, r[2], { size: 12, bold: i === 0, anchor: 'end', mono: i > 0 }); });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-cn-network-layer', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 420,
  title: 'The Network Layer: IPv4 Addressing, Subnetting, CIDR, VLSM, IPv6 and Routing',
  sources: [
    { label: 'Standard textbooks this chapter is aligned with (concepts, not copied text): Behrouz A. Forouzan, Data Communications and Networking (IPv4 classful and classless addressing, subnetting, NAT, IPv6, routing); Andrew S. Tanenbaum & David Wetherall, Computer Networks (network layer, CIDR, routing algorithms, count-to-infinity); James F. Kurose & Keith W. Ross, Computer Networking: A Top-Down Approach (longest-prefix matching, DHCP, distance vector and link state); NCERT Class 12 Computer Science, chapter on computer networks.' },
    { label: 'Standards (facts about addresses and protocols): RFC 791 (IPv4, 1981); RFC 1918 (private address ranges); RFC 4632 (CIDR); RFC 3927 (169.254.0.0/16 link-local); RFC 8200 (IPv6) and RFC 4291 (IPv6 address types); RFC 5952 (recommended text form of IPv6 addresses); RFC 2131 (DHCP); RFC 826 (ARP); RFC 2453 (RIP version 2); RFC 2328 (OSPF version 2); RFC 4271 (BGP-4).' },
    { label: 'Syllabus: STET Computer Science (Paper II), computer networks unit, and the project’s chapter list CN.4 “Network layer” (IPv4 addressing, classes, subnetting, CIDR, subnet mask calculations; IPv6 basics; NAT; ARP, RARP, ICMP, DHCP; static and dynamic routing; RIP, OSPF, BGP). See docs/OFFICIAL_SYLLABUS_REGISTER.md.' },
    { label: 'Calculation engine: app/js/engines.js (E.subnet, E.subnetsFor, E.flsm, E.vlsm, E.aggregate, E.ipv6, E.lpm, E.dvUpdate). Every engine-tagged example is recomputed by tests/tests.html → “Network layer chapter”.' }
  ],
  verifiedNote: 'Original explanations written for this platform. Address ranges, default masks, special addresses and protocol facts follow the RFCs named in the sources; the numbers are the ones those standards define and have not changed in decades. Every network address, broadcast address, host range, subnet list, VLSM plan, summary route, IPv6 form, longest-prefix choice and distance-vector table in the worked examples is recomputed by the platform’s own engines. No verified previous-year question text on this topic is available in this project’s sources, so none is shown as a PYQ; all practice questions are labelled AI-generated.',
  intro: {
    about: 'This chapter teaches how a packet finds its way: the addresses the network layer uses and the routers that read them. It starts from binary, builds up the IPv4 address and its classes, then teaches the one calculation every networks paper asks — given an address and a prefix, find the network address, broadcast address, host range and number of hosts — until you can do it in under a minute. From there it moves to dividing a network into equal subnets (FLSM), unequal subnets (VLSM), joining blocks into one route (aggregation), IPv6 and its short forms, the helper protocols NAT, ARP, ICMP and DHCP, and finally how routers choose a path (longest-prefix match, distance vector, link state, BGP).',
    why: 'Subnetting is the most reliable numerical in any computer networks paper: a single question can ask for the network address, broadcast address, usable range, mask or number of subnets, and every one of them comes from the same few steps. The theory parts (classes, private ranges, IPv6 notation, ARP, DHCP, RIP vs OSPF) are quick one-mark facts. As a Class 11–12 teacher you will also set up a school lab network with exactly these ideas.',
    outcomes: [
      'Convert any octet between decimal and binary and AND an address with a mask',
      'Name the class, default mask, network and host bits of an IPv4 address, and tell public from private and special addresses',
      'Write a mask in binary, decimal and /n form and find its block size',
      'Find the network address, broadcast address, first and last usable host and number of hosts for any address/prefix',
      'Find how many bits to borrow for a given number of subnets or hosts, and list FLSM subnets',
      'Design a VLSM plan for networks of different sizes, largest first',
      'Summarise contiguous blocks into one route and say whether the summary is exact',
      'Expand and compress IPv6 addresses and name their type',
      'Explain NAT, ARP, RARP, ICMP and DHCP (DORA)',
      'Choose a route by longest-prefix match and update a distance-vector table; compare RIP, OSPF and BGP'
    ],
    prereq: ['Binary numbers and place value (chapter DL.1)', 'OSI and TCP/IP layers (chapter CN.2)', 'Network devices: switch vs router (chapter CN.2)']
  },
  topics: [
  /* ------------------------------------------------------------ 1 */
  { id: 'n1', title: '1. What the network layer does and why addresses are hierarchical', level: 1, blocks: [
    { t: 'p', text: 'The **network layer** (layer 3 of OSI, the Internet layer of TCP/IP) moves a packet from the source computer to the destination computer across many networks. It has two jobs. **Addressing**: give every interface a logical address — the **IP address** — that says which network it is on and which host it is within that network. **Routing and forwarding**: each router looks at the destination IP address, picks the next router, and sends the packet on. The data link layer below only carries a frame to the next device on the same link, using a **MAC address**; the network layer carries the packet end to end.' },
    { t: 'table', title: 'MAC address vs IP address', head: ['Point', 'MAC (physical) address', 'IP (logical) address'], rows: [['Layer', 'data link (2)', 'network (3)'], ['Size', '48 bits, written as 6 hex pairs: 3C-52-82-1A-7F-09', 'IPv4 32 bits (192.168.1.10); IPv6 128 bits'], ['Given by', 'the maker, burnt into the network card', 'the network administrator or DHCP; changes when you move'], ['Scope', 'only the local link', 'end to end, across the internet'], ['Structure', 'flat (maker id + serial number)', 'hierarchical: network part + host part']] },
    { t: 'p', text: 'An IP address is **hierarchical** like a postal address. A letter to “House 25, Boring Road, Patna 800001” is first sorted by PIN code, then by road, and only the last postman cares about the house number. Routers on the internet likewise look only at the **network part** of an address; only the last router, on the destination network, needs the **host part**. This is why a router can reach billions of hosts with a routing table of only a few hundred thousand entries.' },
    { t: 'callout', kind: 'analogy', text: 'Network part = PIN code and street; host part = house number. Routers sort by PIN code. The mask tells you where the PIN code ends and the house number begins.' },
    { t: 'hinglish', text: 'Network layer ka kaam hai packet ko source se destination tak pahunchana — chahe beech mein kitne bhi networks ho. Iske liye har device ko IP address milta hai, jiske do hisse hain: network part (kaunsa network) aur host part (us network mein kaunsa computer). Router sirf network part dekhkar raasta chunta hai.' },
    { t: 'check', id: 'n1c', q: { type: 'mcq', q: 'Which address do routers use to forward a packet across the internet?', options: ['MAC address', 'IP address', 'port number', 'URL'], answer: 1, explain: 'The IP (logical) address works end to end; MAC addresses are only for the local link.' } }
  ] },
  /* ------------------------------------------------------------ 2 */
  { id: 'n2', title: '2. Binary prerequisites: octets, place values and the AND operation', level: 1, blocks: [
    { t: 'p', text: 'Every subnetting question is binary underneath, so first make the binary automatic. An IPv4 address is **32 bits**, split into four groups of **8 bits** called **octets**. Each octet is written in decimal, from 0 (00000000) to 255 (11111111). The place values of the 8 bits, from left to right, are **128, 64, 32, 16, 8, 4, 2, 1**.' },
    { t: 'table', title: 'The eight place values (learn this row)', head: ['Bit', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'], rows: [['Value', '128', '64', '32', '16', '8', '4', '2', '1'], ['Running total of ones from the left', '128', '192', '224', '240', '248', '252', '254', '255']] },
    { t: 'steps', title: 'Decimal octet → binary (subtract method)', items: ['Start with the number, for example 130.', 'Go through 128, 64, 32, 16, 8, 4, 2, 1. If the value fits in what is left, write 1 and subtract; otherwise write 0.', '130: 128 fits → 1 (2 left); 64 no → 0; 32 → 0; 16 → 0; 8 → 0; 4 → 0; 2 fits → 1 (0 left); 1 → 0.', 'Result: **10000010**. Check: 128 + 2 = 130 ✓.'] },
    { t: 'p', text: 'The second row of the table is the most useful line in this chapter: a mask octet with ones from the left can only be **0, 128, 192, 224, 240, 248, 252, 254 or 255**. Any other number (for example 255.255.255.200) is not a valid mask.' },
    { t: 'p', text: '**Bitwise AND** gives 1 only when both bits are 1: 1 AND 1 = 1, otherwise 0. **Address AND mask = network address**: where the mask has 1 the address bit is kept; where it has 0 the bit becomes 0. That single rule is the whole of “finding the network address”.' },
    { t: 'example', n: '2.1', level: 1, title: 'AND an address with its mask',
      engine: { fn: 'subnet', args: ['192.168.1.130', 26], expect: { binIP: '11000000.10101000.00000001.10000010', binMask: '11111111.11111111.11111111.11000000', network: '192.168.1.128' } },
      problem: 'Write 192.168.1.130 and the mask 255.255.255.192 in binary and AND them.',
      steps: ['192 = 11000000, 168 = 10101000, 1 = 00000001, 130 = 10000010.', 'Mask: 255 = 11111111 (three times), 192 = 11000000.', 'The first three octets AND 255 stay the same: 192.168.1.', 'Last octet: 10000010 AND 11000000 = **10000000** = 128.', 'Network address: **192.168.1.128**.'],
      answer: '192.168.1.128', verify: 'Only the 4th octet needed work, because the mask is 255 in the first three ✓.' },
    { t: 'callout', kind: 'tip', text: 'Shortcut: an octet where the mask is 255 is copied; where it is 0 it becomes 0. Only the one “interesting” octet (the mask octet that is neither 0 nor 255) needs binary.' },
    { t: 'check', id: 'n2c', q: { type: 'mcq', q: 'Which value can NOT be an octet of a subnet mask?', options: ['192', '248', '250', '254'], answer: 2, explain: '250 = 11111010: its ones are not all on the left.' } }
  ] },
  /* ------------------------------------------------------------ 3 */
  { id: 'n3', title: '3. Classful addressing and special addresses', level: 2, blocks: [
    { t: 'p', text: 'The original IPv4 design (RFC 791, 1981) divided the address space into **classes** by the first bits of the first octet. The class fixed how many bits were the network part, so the mask was implied. This is called **classful addressing**. It is no longer used for routing on the internet (CIDR replaced it in 1993), but exams still ask about it, and the words “class C network” are still common.' },
    { t: 'svg', title: 'The five classes', svg: classSvg, caption: 'The leading bits fix the class; the class fixed the default mask.' },
    { t: 'table', title: 'Classes at a glance', head: ['Class', 'Leading bits', 'First octet', 'Default mask', 'Networks', 'Hosts per network', 'Use'], rows: [['A', '0', '1–126 (0 and 127 reserved)', '255.0.0.0 (/8)', '2⁷ − 2 = 126', '2²⁴ − 2 = 16,777,214', 'very large networks'], ['B', '10', '128–191', '255.255.0.0 (/16)', '2¹⁴ = 16,384', '2¹⁶ − 2 = 65,534', 'medium'], ['C', '110', '192–223', '255.255.255.0 (/24)', '2²¹ = 2,097,152', '2⁸ − 2 = 254', 'small'], ['D', '1110', '224–239', '—', '—', '—', 'multicast (one-to-many)'], ['E', '1111', '240–255', '—', '—', '—', 'reserved, experimental']] },
    { t: 'formula', html: 'networks = 2<sup>network bits − leading bits</sup> &nbsp;·&nbsp; hosts per network = 2<sup>host bits</sup> − 2', name: 'Counting in a classful network', vars: [['− 2', 'the all-zeros host (network address) and all-ones host (broadcast) cannot be given to a computer'], ['class A − 2 networks', 'network 0 and network 127 are reserved']] },
    { t: 'table', title: 'Special addresses', head: ['Address', 'Meaning'], rows: [['0.0.0.0', '“this host” (before it has an address); as a route 0.0.0.0/0 it means the default route'], ['127.0.0.0/8, usually 127.0.0.1', 'loopback: the computer itself (“localhost”); packets never leave the machine'], ['255.255.255.255', 'limited broadcast: every host on this local network'], ['host part all 0s (e.g. 192.168.1.0/24)', 'the network address: names the network itself'], ['host part all 1s (e.g. 192.168.1.255/24)', 'directed broadcast: every host on that network'], ['169.254.0.0/16', 'link-local (APIPA): an address a computer gives itself when no DHCP server answers'], ['224.0.0.0–239.255.255.255', 'multicast groups']] },
    { t: 'example', n: '3.1', level: 1, title: 'Identify the class',
      engine: { fn: 'subnet', args: ['172.20.77.10', 16], expect: { cls: 'B', private: true, network: '172.20.0.0' } },
      problem: 'What class is 172.20.77.10? What is its default mask and its classful network address?',
      steps: ['First octet 172 lies in 128–191 → **class B**.', 'Default mask 255.255.0.0 (/16): first two octets are the network part.', 'Network address: **172.20.0.0**; host part 77.10.', '172.20.x.x is also inside the private range 172.16.0.0–172.31.255.255.'],
      answer: 'Class B, mask 255.255.0.0, network 172.20.0.0 (a private address).', verify: 'Leading bits of 172 = 10101100 start with 10 → class B ✓.' },
    { t: 'callout', kind: 'trap', text: '127.x.x.x is not class A for exam purposes: it is reserved for loopback. That is why class A has 126 usable networks (1–126), not 128.' },
    { t: 'check', id: 'n3c', q: { type: 'mcq', q: 'Hosts per network in class C:', options: ['256', '254', '255', '65,534'], answer: 1, explain: '2⁸ − 2 = 254.' } }
  ] },
  /* ------------------------------------------------------------ 4 */
  { id: 'n4', title: '4. Public and private addresses', level: 1, blocks: [
    { t: 'p', text: 'A **public** address is unique on the whole internet and is given out through regional registries (APNIC for India) and internet service providers. A **private** address (RFC 1918) may be used freely inside any home, school or office, but routers on the internet will not carry packets to it — the same private address is used in millions of places at once. Private networks reach the internet through **NAT** (topic 13), which swaps private addresses for a public one.' },
    { t: 'table', title: 'Private ranges (RFC 1918)', head: ['Range', 'As CIDR', 'Classful view', 'Addresses'], rows: [['10.0.0.0 – 10.255.255.255', '10.0.0.0/8', 'one class A network', '16,777,216'], ['172.16.0.0 – 172.31.255.255', '172.16.0.0/12', '16 class B networks', '1,048,576'], ['192.168.0.0 – 192.168.255.255', '192.168.0.0/16', '256 class C networks', '65,536']] },
    { t: 'example', n: '4.1', level: 1, title: 'Public or private?',
      engine: { fn: 'subnet', args: ['172.32.1.5', 16], expect: { private: false, cls: 'B' } },
      problem: 'Which of 10.4.4.4, 172.32.1.5, 192.168.50.1 and 172.31.200.9 are private?',
      steps: ['10.4.4.4 — inside 10.0.0.0/8 → **private**.', '172.32.1.5 — the 172 private range stops at 172.31 → **public**.', '192.168.50.1 — inside 192.168.0.0/16 → **private**.', '172.31.200.9 — inside 172.16–172.31 → **private**.'],
      answer: 'All except 172.32.1.5 are private.', verify: '172.16.0.0/12 means the second octet runs 16 to 31 (16 values = 2⁴) ✓.' },
    { t: 'callout', kind: 'mistake', text: 'Writing the 172 private range as 172.16.0.0/16. It is /12 — sixteen /16 networks, 172.16 to 172.31.' },
    { t: 'check', id: 'n4c', q: { type: 'mcq', q: 'Which is a private address?', options: ['172.15.0.1', '172.33.0.1', '192.169.1.1', '10.200.1.1'], answer: 3, explain: '10.0.0.0/8 is private; the others are just outside the private ranges.' } }
  ] },
  /* ------------------------------------------------------------ 5 */
  { id: 'n5', title: '5. Subnet masks and CIDR notation', level: 2, blocks: [
    { t: 'p', text: 'A **subnet mask** is a 32-bit pattern of **ones followed by zeros**. The ones mark the network part (including any subnet bits) and the zeros mark the host part. **CIDR notation** (Classless Inter-Domain Routing, 1993) writes the mask as a slash and the number of ones: 255.255.255.192 has 8 + 8 + 8 + 2 = 26 ones, so it is **/26**. CIDR allows any prefix length from /0 to /32, not just /8, /16 and /24, so a provider can give a customer exactly the size it needs.' },
    { t: 'table', title: 'Prefix, mask and block size (last octet)', head: ['Prefix', 'Mask', 'Block size', 'Addresses', 'Usable hosts'], rows: [['/24', '255.255.255.0', '256', '256', '254'], ['/25', '255.255.255.128', '128', '128', '126'], ['/26', '255.255.255.192', '64', '64', '62'], ['/27', '255.255.255.224', '32', '32', '30'], ['/28', '255.255.255.240', '16', '16', '14'], ['/29', '255.255.255.248', '8', '8', '6'], ['/30', '255.255.255.252', '4', '4', '2'], ['/31', '255.255.255.254', '2', '2', '2 (point-to-point links only, RFC 3021)'], ['/32', '255.255.255.255', '1', '1', '1 (a single host route)']] },
    { t: 'formula', html: 'block size = 256 − (interesting mask octet) &nbsp;·&nbsp; addresses = 2<sup>32 − n</sup> &nbsp;·&nbsp; usable hosts = 2<sup>32 − n</sup> − 2', name: 'Mask arithmetic for /n', vars: [['interesting octet', 'the mask octet that is not 255 or 0'], ['32 − n', 'number of host bits'], ['− 2', 'network and broadcast addresses']] },
    { t: 'p', text: 'The same table repeats one octet to the left: /16 to /23 have the interesting octet in the third place. For /20 the mask is 255.255.240.0 and the block size 16 counts in the **third** octet (0, 16, 32, …), with 2¹² = 4,096 addresses per block. The **wildcard mask** (used in router access lists and OSPF) is the mask with ones and zeros swapped: /26 → 0.0.0.63.' },
    { t: 'example', n: '5.1', level: 1, title: 'Prefix ↔ mask',
      engine: { fn: 'subnet', args: ['10.0.0.0', 20], expect: { mask: '255.255.240.0', size: 4096, hosts: 4094, wildcard: '0.0.15.255' } },
      problem: 'Write /20 as a dotted mask and find its addresses, usable hosts and wildcard.',
      steps: ['20 ones = 8 + 8 + 4: 11111111.11111111.11110000.00000000.', 'Third octet 11110000 = 128 + 64 + 32 + 16 = 240 → **255.255.240.0**.', 'Host bits = 32 − 20 = 12 → 2¹² = **4,096** addresses, **4,094** usable.', 'Wildcard = 255 − each octet: **0.0.15.255**.'],
      answer: '255.255.240.0; 4,096 addresses; 4,094 hosts; wildcard 0.0.15.255.', verify: 'Block size in the third octet: 256 − 240 = 16, and 16 × 256 = 4,096 ✓.' },
    { t: 'check', id: 'n5c', q: { type: 'mcq', q: '255.255.255.224 in CIDR notation is:', options: ['/26', '/27', '/28', '/29'], answer: 1, explain: '224 = 11100000: 24 + 3 = 27 ones.' } }
  ] },
  /* ------------------------------------------------------------ 6 */
  { id: 'n6', title: '6. Network address, broadcast address and host range', level: 2, blocks: [
    { t: 'p', text: 'This is the central calculation. Given any address with a prefix, you must find: the **network address** (host bits all 0), the **broadcast address** (host bits all 1), the **first usable host** (network + 1), the **last usable host** (broadcast − 1), the **total addresses** and the **usable hosts**. There are two methods; both always give the same answer.' },
    { t: 'svg', title: 'Anatomy of 192.168.1.130/26', svg: anatomySvg, caption: 'The prefix splits the 32 bits into network and host parts.' },
    { t: 'steps', title: 'Method A — block size (fast)', items: ['Write the mask and find the interesting octet (not 255, not 0).', 'Block size = 256 − interesting octet.', 'In that octet, list multiples of the block size: 0, b, 2b, … The network starts at the largest multiple **≤** the address’s value in that octet.', 'Octets to the left are copied; octets to the right become 0 → network address.', 'Broadcast = next multiple − 1 in the interesting octet, and 255 in every octet to the right.', 'First host = network + 1; last host = broadcast − 1.'] },
    { t: 'steps', title: 'Method B — binary (always works)', items: ['Write the address in binary.', 'Network address: set all host bits (the last 32 − n bits) to 0.', 'Broadcast address: set all host bits to 1.', 'Convert back to decimal.'] },
    { t: 'example', n: '6.1', level: 2, title: 'The classic: 192.168.1.130/26',
      engine: { fn: 'subnet', args: ['192.168.1.130', 26], expect: { network: '192.168.1.128', broadcast: '192.168.1.191', first: '192.168.1.129', last: '192.168.1.190', size: 64, hosts: 62, mask: '255.255.255.192' } },
      problem: 'Find the network address, broadcast address, usable host range, total addresses and usable hosts of 192.168.1.130/26.',
      recognise: 'Prefix /26: the interesting octet is the 4th (24 < 26 < 32).',
      steps: ['**Meaning of /26**: 26 network bits, 32 − 26 = **6 host bits**.', '**Mask**: 11111111.11111111.11111111.11000000 = **255.255.255.192**.', '**Block size** = 256 − 192 = **64**: blocks start at .0, .64, .128, .192.', '**Which block**: 130 lies between 128 and 191 → the block starting at **.128**.', '**Network address** = 192.168.1.128; **broadcast** = next block − 1 = 192 − 1 = **192.168.1.191**.', '**First usable** = .129; **last usable** = .190.', '**Total** = 2⁶ = 64 addresses; **usable** = 64 − 2 = **62**.'],
      answer: 'Network 192.168.1.128; broadcast 192.168.1.191; hosts 192.168.1.129 – 192.168.1.190; 64 addresses, 62 usable.',
      verify: 'Binary check: 130 = 10|000010 → host bits 000000 give 10000000 = 128 and 111111 give 10111111 = 191 ✓.' },
    { t: 'svg', title: 'Where .130 falls', svg: blocksSvg, caption: 'List the blocks; the address picks one.' },
    { t: 'example', n: '6.2', level: 2, title: 'A /27 inside a different block',
      engine: { fn: 'subnet', args: ['10.10.10.77', 27], expect: { network: '10.10.10.64', broadcast: '10.10.10.95', first: '10.10.10.65', last: '10.10.10.94', hosts: 30 } },
      problem: 'Find the network, broadcast and usable range for 10.10.10.77/27.',
      steps: ['/27 → mask 255.255.255.224; block size 256 − 224 = 32.', 'Blocks in the 4th octet: 0, 32, 64, 96 … 77 is in **64–95**.', 'Network **10.10.10.64**, broadcast **10.10.10.95**.', 'Usable **10.10.10.65 – 10.10.10.94**; 2⁵ − 2 = **30** hosts.'],
      answer: '10.10.10.64 – 10.10.10.95; hosts .65 to .94 (30).', verify: '77 = 010|01101: host bits 01101 → 0s give 01000000 = 64 ✓.' },
    { t: 'example', n: '6.3', level: 3, title: 'The interesting octet is the third',
      engine: { fn: 'subnet', args: ['172.20.77.10', 20], expect: { network: '172.20.64.0', broadcast: '172.20.79.255', first: '172.20.64.1', last: '172.20.79.254', hosts: 4094 } },
      problem: 'Find the network and broadcast addresses and the usable range of 172.20.77.10/20.',
      steps: ['/20 → mask 255.255.240.0; the interesting octet is the **third**; block size 256 − 240 = **16**.', 'Blocks in the 3rd octet: 0, 16, 32, 48, 64, 80 … 77 lies in **64–79**.', 'Network: copy 172.20, put 64, and 0 in the 4th octet → **172.20.64.0**.', 'Broadcast: 79 in the 3rd octet and 255 in the 4th → **172.20.79.255**.', 'Usable 172.20.64.1 – 172.20.79.254; 2¹² − 2 = **4,094** hosts.'],
      answer: 'Network 172.20.64.0; broadcast 172.20.79.255; hosts 172.20.64.1 – 172.20.79.254 (4,094).',
      verify: 'A common slip is writing the broadcast as 172.20.79.0 or 172.20.64.255: the 4th octet is entirely host bits, so it is 255 in the broadcast ✓.' },
    { t: 'example', n: '6.4', level: 2, title: 'Is the address usable?',
      engine: { fn: 'subnet', args: ['192.168.5.63', 26], expect: { network: '192.168.5.0', broadcast: '192.168.5.63' } },
      problem: 'Can 192.168.5.63/26 be given to a computer?',
      steps: ['/26 blocks: 0–63, 64–127 …', '63 is the **last** address of block 0–63, so it is the **broadcast** address.', 'It cannot be assigned to a host.'],
      answer: 'No — it is the broadcast address of 192.168.5.0/26.', verify: '63 = 00|111111: all six host bits are 1 ✓.' },
    { t: 'callout', kind: 'mistake', text: 'Three slips cost most marks: (1) using 256 − prefix instead of 256 − mask octet for the block size; (2) choosing the block whose start is just above the address; (3) forgetting that octets to the right of the interesting octet are 0 in the network address and 255 in the broadcast.' },
    { t: 'hinglish', text: 'Trick: 256 minus mask ka “interesting” octet = block size. Us octet mein block size ke multiples likho; address jis block mein gire, uska shuruaat = network address, agle block se ek kam = broadcast. Beech ke sab usable hosts.' },
    { t: 'check', id: 'n6c', q: { type: 'mcq', q: 'The broadcast address of 192.168.0.100/28 is:', options: ['192.168.0.111', '192.168.0.112', '192.168.0.127', '192.168.0.103'], answer: 0, explain: 'Block 16: 96–111.' } }
  ] },
  /* ------------------------------------------------------------ 7 */
  { id: 'n7', title: '7. How many subnets and how many hosts: borrowing bits', level: 2, blocks: [
    { t: 'p', text: '**Subnetting** means taking one network and dividing it into smaller networks by **borrowing** bits from the host part and using them as subnet bits. Borrowing **s** bits makes **2ˢ** subnets; each subnet keeps **h** host bits and so has **2ʰ − 2** usable hosts. Every bit borrowed doubles the number of subnets and halves the size of each.' },
    { t: 'formula', html: 'subnets = 2<sup>s</sup> &nbsp;·&nbsp; hosts per subnet = 2<sup>h</sup> − 2 &nbsp;·&nbsp; new prefix = old prefix + s', name: 'Borrowing bits', vars: [['s', 'bits borrowed from the host part'], ['h', 'host bits left = 32 − new prefix'], ['2ˢ', 'modern (CIDR) rule: the all-zeros and all-ones subnets are usable; very old textbooks used 2ˢ − 2']] },
    { t: 'steps', title: 'Two kinds of design question', items: ['**Need N subnets**: find the smallest s with 2ˢ ≥ N; new prefix = old + s; then hosts = 2^(32 − new) − 2.', '**Need H hosts in each subnet**: find the smallest h with 2ʰ − 2 ≥ H; new prefix = 32 − h; subnets = 2^(new − old).'] },
    { t: 'example', n: '7.1', level: 2, title: 'Six departments from one /24',
      engine: { fn: 'subnetsFor', args: [24, 6], expect: { borrow: 3, newPrefix: 27, subnets: 8, hostsEach: 30 } },
      problem: 'A school has 192.168.10.0/24 and needs 6 separate subnets (one per department). What prefix should each use and how many hosts will each have?',
      steps: ['Smallest s with 2ˢ ≥ 6: 2² = 4 is too few, **2³ = 8** ✓ → borrow **3** bits.', 'New prefix = 24 + 3 = **/27** (mask 255.255.255.224).', 'Host bits = 32 − 27 = 5 → 2⁵ − 2 = **30** hosts per subnet.', '8 subnets are made; 2 are spare for later.'],
      answer: '/27: 8 subnets of 30 hosts each.', verify: '8 × 32 = 256 = the whole /24 ✓.' },
    { t: 'example', n: '7.2', level: 2, title: 'Hosts decide the prefix',
      problem: 'Each subnet must hold 500 hosts. What prefix is needed, and how many such subnets fit in 172.16.0.0/16?',
      steps: ['Smallest h with 2ʰ − 2 ≥ 500: 2⁸ − 2 = 254 too small; 2⁹ − 2 = **510** ✓ → h = 9.', 'New prefix = 32 − 9 = **/23** (mask 255.255.254.0).', 'Subnets = 2^(23 − 16) = 2⁷ = **128**.'],
      answer: '/23, giving 128 subnets of 510 hosts.', verify: '128 × 512 = 65,536 = all of a /16 ✓.' },
    { t: 'callout', kind: 'exam', text: 'If a question says “excluding the all-zeros and all-ones subnets” or follows old classful rules, use 2ˢ − 2 for subnets. Otherwise use 2ˢ (the CIDR rule, standard since RFC 1878 and used by all modern equipment).' },
    { t: 'check', id: 'n7c', q: { type: 'mcq', q: 'Borrowing 4 bits from a /24 gives:', options: ['4 subnets of 62 hosts', '16 subnets of 14 hosts', '16 subnets of 16 hosts', '8 subnets of 30 hosts'], answer: 1, explain: '2⁴ = 16 subnets; /28 → 2⁴ − 2 = 14 hosts.' } }
  ] },
  /* ------------------------------------------------------------ 8 */
  { id: 'n8', title: '8. Fixed-length subnet masking (FLSM): listing the subnets', level: 2, blocks: [
    { t: 'p', text: 'In **FLSM** every subnet gets the same prefix, so they are all the same size. Once you know the block size, listing the subnets is counting: the n-th subnet starts at (n − 1) × block size. For each one, write network, first host, last host and broadcast.' },
    { t: 'example', n: '8.1', level: 2, title: 'Eight /27 subnets of 192.168.10.0/24',
      engine: { fn: 'flsm', args: ['192.168.10.0', 24, 27], expect: { subnets: 8, size: 32, hosts: 30, mask: '255.255.255.224' } },
      problem: 'List the subnets made by dividing 192.168.10.0/24 with a /27 mask.',
      steps: ['Borrowed bits 27 − 24 = 3 → 8 subnets; block size 32; 30 hosts each.', 'Subnet 1: .0 (hosts .1–.30, broadcast .31). Subnet 2: .32 (.33–.62, .63).', 'Subnet 3: .64 (.65–.94, .95). Subnet 4: .96 (.97–.126, .127).', 'Subnet 5: .128 (.129–.158, .159). Subnet 6: .160 (.161–.190, .191).', 'Subnet 7: .192 (.193–.222, .223). Subnet 8: .224 (.225–.254, .255).'],
      answer: '192.168.10.0, .32, .64, .96, .128, .160, .192, .224 — each /27 with 30 hosts.', verify: 'The last broadcast is .255, the end of the /24 ✓.' },
    { t: 'example', n: '8.2', level: 2, title: 'The third subnet',
      engine: { fn: 'flsm', args: ['192.168.10.0', 24, 27], expect: { list: [{ n: 1, network: '192.168.10.0', first: '192.168.10.1', last: '192.168.10.30', broadcast: '192.168.10.31' }, { n: 2, network: '192.168.10.32', first: '192.168.10.33', last: '192.168.10.62', broadcast: '192.168.10.63' }, { n: 3, network: '192.168.10.64', first: '192.168.10.65', last: '192.168.10.94', broadcast: '192.168.10.95' }, { n: 4, network: '192.168.10.96', first: '192.168.10.97', last: '192.168.10.126', broadcast: '192.168.10.127' }, { n: 5, network: '192.168.10.128', first: '192.168.10.129', last: '192.168.10.158', broadcast: '192.168.10.159' }, { n: 6, network: '192.168.10.160', first: '192.168.10.161', last: '192.168.10.190', broadcast: '192.168.10.191' }, { n: 7, network: '192.168.10.192', first: '192.168.10.193', last: '192.168.10.222', broadcast: '192.168.10.223' }, { n: 8, network: '192.168.10.224', first: '192.168.10.225', last: '192.168.10.254', broadcast: '192.168.10.255' }] } },
      problem: 'What is the broadcast address of the 3rd subnet above, and the first host of the 6th?',
      steps: ['3rd subnet starts at (3 − 1) × 32 = 64 → broadcast 64 + 32 − 1 = **95**.', '6th subnet starts at (6 − 1) × 32 = 160 → first host **161**.'],
      answer: '192.168.10.95 and 192.168.10.161.', verify: 'Start of n-th subnet = (n − 1) × block size ✓.' },
    { t: 'callout', kind: 'warn', text: 'FLSM wastes addresses when needs differ: a router-to-router link needs only 2 addresses but would still get a block of 32. VLSM fixes this.' },
    { t: 'check', id: 'n8c', q: { type: 'mcq', q: 'Dividing 10.0.0.0/24 into /26 subnets, the second subnet’s network address is:', options: ['10.0.0.32', '10.0.0.64', '10.0.0.128', '10.0.0.1'], answer: 1, explain: 'Block 64: subnets start at .0, .64, .128, .192.' } }
  ] },
  /* ------------------------------------------------------------ 9 */
  { id: 'n9', title: '9. Variable-length subnet masking (VLSM)', level: 3, blocks: [
    { t: 'p', text: '**VLSM** gives each subnet a different prefix, just large enough for its own number of hosts. It needs a classless routing protocol (RIPv2, OSPF, EIGRP, BGP) that sends the mask with each route. The method is greedy and always works: **sort the needs from largest to smallest**, and give each one the smallest power-of-two block that holds **hosts + 2** addresses, starting each new block right after the previous one. Largest first guarantees that every block begins on a multiple of its own size, which a valid subnet must do.' },
    { t: 'steps', title: 'VLSM method', items: ['List the host needs and sort them, largest first.', 'For each need H, find the smallest h with 2ʰ − 2 ≥ H; prefix = 32 − h; block = 2ʰ.', 'Give the first need the start of the address block.', 'Each next subnet starts at the previous broadcast + 1.', 'Check that the last broadcast is still inside the original block; note what is left free.'] },
    { t: 'example', n: '9.1', level: 3, title: 'A school campus from one /24',
      engine: { fn: 'vlsm', args: ['192.168.1.0', 24, 'LAN-A: 100\nLAN-B: 50\nLAN-C: 25\nLink-1: 2\nLink-2: 2'], expect: { used: 232, free: 24, nextFree: '192.168.1.232', allFit: true } },
      problem: 'Using 192.168.1.0/24, plan subnets for LAN-A 100 hosts, LAN-B 50, LAN-C 25 and two router-to-router links of 2 hosts each.',
      steps: ['Sorted: 100, 50, 25, 2, 2.', 'LAN-A 100: 2⁷ − 2 = 126 ≥ 100 → **/25**, 128 addresses: **192.168.1.0/25** (hosts .1–.126, broadcast .127).', 'LAN-B 50: 2⁶ − 2 = 62 → **/26**: **192.168.1.128/26** (.129–.190, .191).', 'LAN-C 25: 2⁵ − 2 = 30 → **/27**: **192.168.1.192/27** (.193–.222, .223).', 'Link-1: 2² − 2 = 2 → **/30**: **192.168.1.224/30** (.225–.226, .227).', 'Link-2: **192.168.1.228/30** (.229–.230, .231).', 'Used 128 + 64 + 32 + 4 + 4 = 232; free **.232 – .255** (24 addresses) for future growth.'],
      answer: 'LAN-A .0/25, LAN-B .128/26, LAN-C .192/27, links .224/30 and .228/30; .232–.255 free.',
      verify: 'With FLSM /25 for everyone, only 2 subnets would fit; VLSM fits all five ✓.' },
    { t: 'svg', title: 'The VLSM plan', svg: vlsmSvg, caption: 'Biggest block first, then smaller ones packed after it.' },
    { t: 'example', n: '9.2', level: 3, title: 'Checking one allocation',
      engine: { fn: 'vlsm', args: ['192.168.1.0', 24, 'LAN-A: 100\nLAN-B: 50\nLAN-C: 25\nLink-1: 2\nLink-2: 2'], expect: { allocations: [{ name: 'LAN-A', need: 100, prefix: 25, size: 128, hosts: 126, network: '192.168.1.0', first: '192.168.1.1', last: '192.168.1.126', broadcast: '192.168.1.127', mask: '255.255.255.128', wasted: 26, fits: true }, { name: 'LAN-B', need: 50, prefix: 26, size: 64, hosts: 62, network: '192.168.1.128', first: '192.168.1.129', last: '192.168.1.190', broadcast: '192.168.1.191', mask: '255.255.255.192', wasted: 12, fits: true }, { name: 'LAN-C', need: 25, prefix: 27, size: 32, hosts: 30, network: '192.168.1.192', first: '192.168.1.193', last: '192.168.1.222', broadcast: '192.168.1.223', mask: '255.255.255.224', wasted: 5, fits: true }, { name: 'Link-1', need: 2, prefix: 30, size: 4, hosts: 2, network: '192.168.1.224', first: '192.168.1.225', last: '192.168.1.226', broadcast: '192.168.1.227', mask: '255.255.255.252', wasted: 0, fits: true }, { name: 'Link-2', need: 2, prefix: 30, size: 4, hosts: 2, network: '192.168.1.228', first: '192.168.1.229', last: '192.168.1.230', broadcast: '192.168.1.231', mask: '255.255.255.252', wasted: 0, fits: true }] } },
      problem: 'In the plan above, how many addresses are unused inside LAN-A’s own block, and why is it still the right choice?',
      steps: ['LAN-A’s /25 gives 126 usable; 126 − 100 = **26** unused.', 'A /26 would give only 62, too few; blocks only come in powers of two.', 'So /25 is the smallest block that works.'],
      answer: '26 addresses unused, but /25 is the smallest block that holds 100 hosts.', verify: 'The same reasoning gives LAN-B 12 spare and LAN-C 5 spare ✓.' },
    { t: 'callout', kind: 'trap', text: 'Do not allocate in the order the question lists the LANs. If a small /30 is placed first at .0, the /25 can no longer start at .0 and must jump to .128, wasting space or failing to fit.' },
    { t: 'check', id: 'n9c', q: { type: 'mcq', q: 'In VLSM, a LAN that needs 60 hosts gets which prefix?', options: ['/25', '/26', '/27', '/24'], answer: 1, explain: '2⁶ − 2 = 62 ≥ 60.' } }
  ] },
  /* ------------------------------------------------------------ 10 */
  { id: 'n10', title: '10. Route aggregation (supernetting)', level: 3, blocks: [
    { t: 'p', text: '**Route aggregation** (also called summarisation or supernetting) is the opposite of subnetting: several smaller blocks are advertised as **one** larger block. It keeps internet routing tables small. A router that serves 192.168.0.0/24, 192.168.1.0/24, 192.168.2.0/24 and 192.168.3.0/24 can tell its provider just **192.168.0.0/22**.' },
    { t: 'svg', title: 'Four routes become one', svg: aggSvg, caption: 'The summary keeps only the bits the blocks share.' },
    { t: 'steps', title: 'Finding the summary route', items: ['Write the octet where the blocks differ in binary.', 'Count the bits, from the left, that are the same in every block (plus the full octets before it).', 'That count is the summary prefix; the common bits followed by zeros give the summary network.', 'Check: if the summary’s size equals the sum of the blocks, the summary is **exact**; otherwise it also covers addresses that are not yours.'] },
    { t: 'example', n: '10.1', level: 3, title: 'Four contiguous /24s',
      engine: { fn: 'aggregate', args: ['172.16.12.0/24 172.16.13.0/24 172.16.14.0/24 172.16.15.0/24'], expect: { supernet: '172.16.12.0/22', mask: '255.255.252.0', exact: true } },
      problem: 'Summarise 172.16.12.0/24, 172.16.13.0/24, 172.16.14.0/24 and 172.16.15.0/24.',
      steps: ['Third octets: 12 = 000011|00, 13 = 000011|01, 14 = 000011|10, 15 = 000011|11.', 'The first 6 bits of the third octet match: 16 + 6 = **22** common bits.', 'Summary: **172.16.12.0/22** (mask 255.255.252.0).', 'Size 2¹⁰ = 1,024 = 4 × 256 → **exact**.'],
      answer: '172.16.12.0/22, an exact summary.', verify: 'A /22 must start at a multiple of 4 in the third octet; 12 is one ✓.' },
    { t: 'example', n: '10.2', level: 3, title: 'When the summary is not exact',
      engine: { fn: 'aggregate', args: ['192.168.1.0/24 192.168.2.0/24'], expect: { supernet: '192.168.0.0/22', exact: false, extra: 512 } },
      problem: 'A router has 192.168.1.0/24 and 192.168.2.0/24. What single route covers both, and is it exact?',
      steps: ['1 = 000000|01 and 2 = 000000|10: only the first 6 bits match → /22.', 'Summary 192.168.**0**.0/22 covers .0, .1, .2 and .3 — 1,024 addresses.', 'The router owns only 512 of them → **not exact**: .0 and .3 would be advertised by mistake.', 'Better: advertise the two /24s separately (they are not a pair that starts on an even boundary, so they cannot form a /23).'],
      answer: '192.168.0.0/22, but it is not exact (512 extra addresses).', verify: 'A /23 must start at an even third octet: .0/23 or .2/23, neither of which is exactly .1 + .2 ✓.' },
    { t: 'callout', kind: 'exam', text: 'Quick test for an exact summary of 2ᵏ equal blocks: the count must be a power of two and the first block’s number must be a multiple of that count (here 12 is a multiple of 4).' },
    { t: 'check', id: 'n10c', q: { type: 'mcq', q: 'The single summary route for the four blocks 10.4.0.0/16, 10.5.0.0/16, 10.6.0.0/16 and 10.7.0.0/16 is:', options: ['10.4.0.0/14', '10.0.0.0/13', '10.4.0.0/15', '10.4.0.0/16'], answer: 0, explain: '4 = 000001|00 to 7 = 000001|11 share 6 bits of the 2nd octet: 8 + 6 = /14.' } }
  ] },
  /* ------------------------------------------------------------ 11 */
  { id: 'n11', title: '11. IPv6: addresses, short forms and types', level: 2, blocks: [
    { t: 'p', text: 'IPv4 has about 4.3 billion (2³²) addresses, and the registries ran out of fresh blocks during 2011–2019. **IPv6** (RFC 8200) uses **128-bit** addresses — 2¹²⁸, about 3.4 × 10³⁸ — written as **eight groups of four hexadecimal digits** separated by colons, for example 2001:0db8:0000:0000:0000:ff00:0042:8329. Each group is 16 bits.' },
    { t: 'steps', title: 'Two rules for shortening (RFC 5952)', items: ['**Drop leading zeros** in each group: 0db8 → db8, 0042 → 42, 0000 → 0.', '**Replace one run of consecutive all-zero groups by ::** — only once in an address, and use it for the **longest** run (the first one if two runs are equally long). A single zero group is written 0, not ::.', 'To **expand**, count the groups present; :: stands for as many 0000 groups as are needed to make 8.'] },
    { t: 'example', n: '11.1', level: 2, title: 'Compress an IPv6 address',
      engine: { fn: 'ipv6', args: ['2001:0db8:0000:0000:0000:ff00:0042:8329'], expect: { compressed: '2001:db8::ff00:42:8329', zeroGroupsDropped: 3, type: 'global unicast (2000::/3)' } },
      problem: 'Write 2001:0db8:0000:0000:0000:ff00:0042:8329 in its shortest form.',
      steps: ['Drop leading zeros: 2001:db8:0:0:0:ff00:42:8329.', 'The run 0:0:0 (three groups) is the only run → replace with ::.', 'Result: **2001:db8::ff00:42:8329**.'],
      answer: '2001:db8::ff00:42:8329', verify: 'Expanding: 5 groups shown, so :: = 3 zero groups → 8 ✓.' },
    { t: 'example', n: '11.2', level: 3, title: 'Two runs of zeros',
      engine: { fn: 'ipv6', args: ['2001:0:0:1:0:0:0:1'], expect: { compressed: '2001:0:0:1::1', expanded: '2001:0000:0000:0001:0000:0000:0000:0001' } },
      problem: 'Compress 2001:0:0:1:0:0:0:1. Why is 2001::1::1 wrong?',
      steps: ['Runs of zeros: groups 2–3 (two groups) and groups 5–7 (three groups).', 'Use :: for the **longer** run: **2001:0:0:1::1**.', '2001::1::1 is invalid: with two ::, nobody can tell how many zeros each stands for.'],
      answer: '2001:0:0:1::1', verify: 'Expanded: 2001:0000:0000:0001:0000:0000:0000:0001 ✓.' },
    { t: 'example', n: '11.3', level: 1, title: 'Expand and name the type',
      engine: { fn: 'ipv6', args: ['fe80::1'], expect: { expanded: 'fe80:0000:0000:0000:0000:0000:0000:0001', type: 'link-local (fe80::/10)' } },
      problem: 'Expand fe80::1 and say what kind of address it is.',
      steps: ['Groups present: fe80 and 1 → :: stands for 6 zero groups.', 'Expanded: **fe80:0000:0000:0000:0000:0000:0000:0001**.', 'It starts with fe80 → **link-local** (valid only on the local link, made automatically by every IPv6 interface).'],
      answer: 'fe80:0000:0000:0000:0000:0000:0000:0001, link-local.', verify: 'fe80::/10 is the link-local block (RFC 4291) ✓.' },
    { t: 'table', title: 'IPv6 address types', head: ['Prefix', 'Type', 'IPv4 cousin'], rows: [['::1', 'loopback', '127.0.0.1'], ['::', 'unspecified', '0.0.0.0'], ['fe80::/10', 'link-local', '169.254.0.0/16'], ['fc00::/7 (fd00::/8 in practice)', 'unique local', 'private RFC 1918 ranges'], ['2000::/3', 'global unicast (public)', 'public addresses'], ['ff00::/8', 'multicast (IPv6 has no broadcast)', '224.0.0.0/4'], ['(anycast)', 'one address on several hosts; nearest one answers', '—']] },
    { t: 'table', title: 'IPv4 vs IPv6', head: ['Point', 'IPv4', 'IPv6'], rows: [['Address size', '32 bits', '128 bits'], ['Written as', 'dotted decimal', 'colon-separated hex'], ['Header', '20–60 bytes, checksum, options', 'fixed 40 bytes, no checksum, extension headers'], ['Fragmentation', 'routers and sender', 'sender only'], ['Configuration', 'manual or DHCP', 'SLAAC (stateless auto-configuration) or DHCPv6'], ['Broadcast', 'yes', 'no (multicast instead)'], ['IPsec', 'optional add-on', 'designed in (support was mandatory in early RFCs)'], ['NAT', 'common', 'not needed']] },
    { t: 'p', text: 'IPv4 and IPv6 cannot talk to each other directly. The **transition** methods are **dual stack** (devices run both), **tunnelling** (IPv6 packets carried inside IPv4 packets across an IPv4-only part), and **translation** (NAT64 converts between them).' },
    { t: 'check', id: 'n11c', q: { type: 'mcq', q: 'How many bits does an IPv6 address have?', options: ['32', '64', '128', '256'], answer: 2, explain: 'Eight 16-bit groups.' } }
  ] },
  /* ------------------------------------------------------------ 12 */
  { id: 'n12', title: '12. NAT, ARP, RARP, ICMP and DHCP', level: 2, blocks: [
    { t: 'p', text: 'Several helper protocols make IP work in practice. **NAT** (Network Address Translation) runs on the home or school router: when a computer with private address 192.168.1.10 sends a packet out, the router replaces the source address with its own **public** address and remembers the swap in a **translation table**; replies are translated back. The common form, **PAT/NAPT** (“NAT overload”), also changes the source **port**, so hundreds of devices share one public address. NAT saves IPv4 addresses and hides inside hosts, but it breaks the end-to-end idea and makes it hard for outside hosts to start connections inward.' },
    { t: 'table', title: 'A NAT (PAT) translation table', head: ['Inside address:port', 'Translated to', 'Destination'], rows: [['192.168.1.10:51000', '103.21.4.7:40001', '142.250.193.46:443'], ['192.168.1.11:51000', '103.21.4.7:40002', '142.250.193.46:443'], ['192.168.1.25:60512', '103.21.4.7:40003', '20.40.1.5:80']] },
    { t: 'p', text: '**ARP** (Address Resolution Protocol, RFC 826) finds the **MAC** address for a known **IP** address on the same network: the sender broadcasts “Who has 192.168.1.1? Tell 192.168.1.10”, and only the owner replies with its MAC address, which is stored in the **ARP cache**. **RARP** did the reverse (MAC → IP) for diskless machines; it was replaced by BOOTP and then **DHCP**. **ICMP** (Internet Control Message Protocol) carries error and test messages: “destination unreachable”, “time exceeded” (TTL reached 0), and **echo request/reply** used by **ping**; **traceroute** (tracert on Windows) uses the time-exceeded messages to list each router on the path.' },
    { t: 'svg', title: 'DHCP in four messages', svg: doraSvg, caption: 'Discover, Offer, Request, Acknowledge — DORA.' },
    { t: 'p', text: '**DHCP** (Dynamic Host Configuration Protocol, RFC 2131) gives a device its IP address, subnet mask, **default gateway** and **DNS server** automatically, for a fixed **lease** time, in the four steps **DORA**. It runs over UDP (server port 67, client port 68). If no server answers, Windows and other systems give themselves a 169.254.x.x link-local address — a sign that DHCP has failed.' },
    { t: 'table', title: 'Helper protocols in one table', head: ['Protocol', 'Does', 'Layer / carried by'], rows: [['ARP', 'IP → MAC on the local network', 'between 2 and 3; inside Ethernet frames'], ['RARP', 'MAC → IP (obsolete)', 'same'], ['ICMP', 'errors and diagnostics (ping, traceroute)', 'network layer; inside IP'], ['DHCP', 'automatic address, mask, gateway, DNS', 'application; over UDP 67/68'], ['NAT', 'private ↔ public address (and port)', 'on the router']] },
    { t: 'example', n: '12.1', level: 1, title: 'Diagnosing with the address',
      problem: 'A student’s laptop shows IP 169.254.33.7 and cannot open any website. What has gone wrong?',
      steps: ['169.254.0.0/16 is the link-local range that a computer gives itself.', 'It does this only when **no DHCP server answered** its Discover.', 'So check the cable or Wi-Fi connection and whether the DHCP server (usually the router) is working.'],
      answer: 'DHCP failed; the laptop assigned itself a link-local address.', verify: 'A link-local address has no gateway, so it cannot reach the internet ✓.' },
    { t: 'check', id: 'n12c', q: { type: 'mcq', q: 'Which protocol finds the MAC address that belongs to an IP address?', options: ['RARP', 'ARP', 'ICMP', 'DNS'], answer: 1, explain: 'ARP maps IP → MAC.' } }
  ] },
  /* ------------------------------------------------------------ 13 */
  { id: 'n13', title: '13. Forwarding: routing tables and longest-prefix match', level: 2, blocks: [
    { t: 'p', text: 'A router’s **routing table** lists destination blocks and where to send packets for each (the **next hop** and the outgoing interface). When a packet arrives, the router compares its destination address with every entry. Several entries can match, because blocks nest inside one another. The rule is **longest-prefix match**: use the matching entry with the **longest prefix** (the most specific). The entry **0.0.0.0/0** matches everything and is the **default route**, used only when nothing more specific matches.' },
    { t: 'example', n: '13.1', level: 2, title: 'Three entries match',
      engine: { fn: 'lpm', args: ['10.0.0.0/8 -> R1\n10.1.0.0/16 -> R2\n10.1.5.0/24 -> R3\n0.0.0.0/0 -> ISP', '10.1.5.9'], expect: { matches: ['10.1.5.0/24', '10.1.0.0/16', '10.0.0.0/8', '0.0.0.0/0'], chosen: '10.1.5.0/24', nextHop: 'R3' } },
      problem: 'A router has routes 10.0.0.0/8 → R1, 10.1.0.0/16 → R2, 10.1.5.0/24 → R3 and 0.0.0.0/0 → ISP. Where does it send a packet for 10.1.5.9?',
      steps: ['10.1.5.9 matches /8 (10.x.x.x), /16 (10.1.x.x), /24 (10.1.5.x) and /0.', 'Longest prefix: **/24** → next hop **R3**.'],
      answer: 'R3 (via 10.1.5.0/24).', verify: 'The /24 is the most specific description of where 10.1.5.9 lives ✓.' },
    { t: 'example', n: '13.2', level: 2, title: 'Falling back',
      engine: { fn: 'lpm', args: ['10.0.0.0/8 -> R1\n10.1.0.0/16 -> R2\n10.1.5.0/24 -> R3\n0.0.0.0/0 -> ISP', '10.2.3.4'], expect: { chosen: '10.0.0.0/8', nextHop: 'R1' } },
      problem: 'Same table: where do 10.2.3.4 and 8.8.8.8 go?',
      steps: ['10.2.3.4 matches 10.0.0.0/8 and 0.0.0.0/0 (not 10.1.x.x) → **R1**.', '8.8.8.8 matches only 0.0.0.0/0 → **ISP** (default route).'],
      answer: '10.2.3.4 → R1; 8.8.8.8 → ISP.', verify: 'Every address matches /0, so a default route means no packet is dropped for “no route” ✓.' },
    { t: 'callout', kind: 'tip', text: 'Longest-prefix match is what makes aggregation and exceptions work together: a provider can advertise a big summary and still send one smaller block elsewhere with a more specific route.' },
    { t: 'check', id: 'n13c', q: { type: 'mcq', q: 'The default route is written as:', options: ['255.255.255.255/32', '127.0.0.0/8', '0.0.0.0/0', '0.0.0.0/32'], answer: 2, explain: 'Prefix length 0 matches every address.' } }
  ] },
  /* ------------------------------------------------------------ 14 */
  { id: 'n14', title: '14. Routing algorithms and protocols: static, distance vector, link state, BGP', level: 3, blocks: [
    { t: 'p', text: '**Static routing**: the administrator types each route. It is simple, secure and costs no bandwidth, but it does not react if a link fails — good for small networks and for a single default route to the provider. **Dynamic routing**: routers exchange information and recompute routes automatically when the network changes. Dynamic routing protocols fall into two families inside one organisation (**interior gateway protocols**) and one between organisations (**exterior gateway protocol**).' },
    { t: 'p', text: '**Distance vector** (Bellman–Ford): each router keeps a vector of its best known cost to every destination and periodically sends that **whole vector to its neighbours only**. On receiving them, router x recomputes, for every destination y: **D_x(y) = min over neighbours v of [ c(x, v) + D_v(y) ]**. It is simple but slow to converge, and it suffers from the **count-to-infinity** problem: when a link breaks, two routers can keep raising each other’s cost step by step. Fixes: a maximum metric (RIP treats 16 as infinity), **split horizon** (do not advertise a route back to the neighbour you learned it from), **poison reverse** (advertise it back with cost infinity) and hold-down timers. **RIP** (Routing Information Protocol) is the classic example: metric = hop count, maximum 15 hops, updates every 30 seconds.' },
    { t: 'formula', html: 'D<sub>x</sub>(y) = min<sub>v ∈ neighbours(x)</sub> { c(x, v) + D<sub>v</sub>(y) }', name: 'Bellman–Ford equation', vars: [['c(x, v)', 'cost of the direct link from x to neighbour v'], ['D_v(y)', 'v’s advertised cost to destination y'], ['next hop', 'the neighbour v that gives the minimum']] },
    { t: 'svg', title: 'One distance-vector update at A', svg: dvSvg, caption: 'A adds each link cost to what the neighbour advertises and keeps the smallest.' },
    { t: 'example', n: '14.1', level: 3, title: 'Updating A’s table',
      engine: { fn: 'dvUpdate', args: ['A', { B: 2, C: 5 }, { B: { A: 2, B: 0, C: 1, D: 7 }, C: { A: 5, B: 1, C: 0, D: 2 } }], expect: { A: { cost: 0, via: '-' }, B: { cost: 2, via: 'B', tries: ['B: 2 + 0 = 2', 'C: 5 + 1 = 6'] }, C: { cost: 3, via: 'B', tries: ['B: 2 + 1 = 3', 'C: 5 + 0 = 5'] }, D: { cost: 7, via: 'C', tries: ['B: 2 + 7 = 9', 'C: 5 + 2 = 7'] } } },
      problem: 'Router A has links A–B cost 2 and A–C cost 5. B advertises (A 2, B 0, C 1, D 7) and C advertises (A 5, B 1, C 0, D 2). Compute A’s new routing table.',
      steps: ['To B: via B 2 + 0 = **2**; via C 5 + 1 = 6 → 2 via B.', 'To C: via B 2 + 1 = **3**; via C 5 + 0 = 5 → 3 via B (cheaper than the direct link!).', 'To D: via B 2 + 7 = 9; via C 5 + 2 = **7** → 7 via C.', 'Table: A 0; B 2 via B; C 3 via B; D 7 via C.'],
      answer: 'B: 2 (B); C: 3 (B); D: 7 (C).', verify: 'The direct link is not always best: A→B→C costs 3, A→C costs 5 ✓.' },
    { t: 'p', text: '**Link state**: every router floods a small **link-state advertisement** (its own links and their costs) to **all** routers, so each builds the same complete map of the network, and then runs **Dijkstra’s shortest-path algorithm** (see the Algorithms chapter and the Graph lab) from itself. It converges fast and has no count-to-infinity, at the cost of more memory and CPU. **OSPF** (Open Shortest Path First) is the standard example: cost based on link bandwidth, areas to scale, updates only when something changes. **IS-IS** is another.' },
    { t: 'p', text: '**BGP** (Border Gateway Protocol, version 4) connects **autonomous systems (AS)** — the networks of different providers and large organisations — and is what holds the internet together. It is a **path vector** protocol: each route carries the full list of AS numbers it passes through, which prevents loops and lets each AS apply its own **policy** (which provider to prefer, which routes to accept). It runs over TCP port 179.' },
    { t: 'table', title: 'RIP vs OSPF vs BGP', head: ['Point', 'RIP', 'OSPF', 'BGP'], rows: [['Type', 'distance vector', 'link state', 'path vector'], ['Used', 'inside an AS (IGP)', 'inside an AS (IGP)', 'between ASes (EGP)'], ['Metric', 'hop count (max 15)', 'cost (from bandwidth)', 'policy and AS-path attributes'], ['Algorithm', 'Bellman–Ford', 'Dijkstra', 'path selection rules'], ['Updates', 'whole table every 30 s to neighbours', 'changes only, flooded to all routers in the area', 'incremental, over TCP 179'], ['Convergence', 'slow; count-to-infinity', 'fast', 'slow but stable'], ['Carried by', 'UDP 520', 'directly in IP (protocol 89)', 'TCP 179']] },
    { t: 'hinglish', text: 'Distance vector: “padosi se poochho, unka hisaab + link cost jodo, sabse kam rakho” — RIP. Link state: “sabko poora naksha bhejo, phir khud Dijkstra chalao” — OSPF. BGP alag-alag companies (AS) ke beech policy ke hisaab se route chunta hai.' },
    { t: 'check', id: 'n14c', q: { type: 'mcq', q: 'Count-to-infinity is a problem of:', options: ['link state routing', 'distance vector routing', 'static routing', 'BGP only'], answer: 1, explain: 'Routers only know neighbours’ distances, so bad news spreads slowly.' } }
  ] },
  /* ------------------------------------------------------------ 15 */
  { id: 'n15', title: '15. Exam facts, shortcuts, traps and method summary', level: 2, blocks: [
    { t: 'table', title: 'Quick facts', head: ['Topic', 'Fact'], rows: [
      ['IPv4', '32 bits, 4 octets, dotted decimal; about 4.3 billion addresses'], ['Classes', 'A 1–126 /8; B 128–191 /16; C 192–223 /24; D 224–239 multicast; E 240–255 reserved'],
      ['Hosts per class', 'A 16,777,214; B 65,534; C 254'], ['Private', '10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16'], ['Loopback', '127.0.0.1 (127.0.0.0/8); IPv6 ::1'], ['Link-local', '169.254.0.0/16; IPv6 fe80::/10'],
      ['Mask octets', '0, 128, 192, 224, 240, 248, 252, 254, 255'], ['Block size', '256 − interesting mask octet'], ['Hosts', '2^(32 − n) − 2'], ['Subnets', '2^(borrowed bits)'],
      ['/30', '4 addresses, 2 hosts — router links'], ['VLSM', 'largest first; smallest power of two ≥ hosts + 2'], ['Summary', 'count the common leading bits'],
      ['IPv6', '128 bits, 8 hex groups; drop leading zeros; one :: for the longest zero run'], ['ARP / RARP', 'IP → MAC / MAC → IP'], ['DHCP', 'DORA; UDP 67/68'], ['ICMP', 'ping, traceroute, errors'],
      ['LPM', 'longest matching prefix wins; 0.0.0.0/0 default'], ['RIP', 'distance vector, hop count ≤ 15, Bellman–Ford'], ['OSPF', 'link state, Dijkstra'], ['BGP', 'path vector between ASes, TCP 179']] },
    { t: 'callout', kind: 'trap', text: 'Seven traps: (1) 127.x is not a usable class A network; (2) 172.16/12 ends at 172.31; (3) block size uses the mask octet, not the prefix; (4) the broadcast address has 255 in octets right of the interesting one; (5) a /31 or /32 has no separate network and broadcast; (6) :: may appear only once; (7) the most specific route wins, not the first one listed.' },
    { t: 'steps', title: 'Method summary for any address/prefix question', items: ['Prefix → mask (count the ones) → interesting octet → block size.', 'List multiples of the block size in that octet; pick the one at or below the address → network.', 'Next multiple − 1 (and 255 to the right) → broadcast.', 'Network + 1 → first host; broadcast − 1 → last host.', 'Addresses 2^(32 − n); hosts minus 2.', 'Verify with binary if unsure: host bits all 0 / all 1.'] },
    { t: 'hinglish', text: 'Yaad rakho: mask octets sirf 0,128,192,224,240,248,252,254,255. Block = 256 − mask octet. Hosts = 2^(host bits) − 2. VLSM mein sabse bada pehle. IPv6 mein :: sirf ek baar. Router hamesha sabse lamba matching prefix chunta hai.' },
    { t: 'lab', lab: 'subnet', name: 'Subnetting & CIDR calculator', text: 'Type any address and prefix to see it in binary with its mask, network address, broadcast address, host range and class, and how many bits to borrow for N subnets.' },
    { t: 'lab', lab: 'iproute', name: 'Network layer planner', text: 'List FLSM subnets, build a VLSM plan, find a summary route, shorten an IPv6 address, forward a packet by longest-prefix match and run one distance-vector update. The first sample loads this chapter’s worked examples.' }
  ] }
  ],
  exam: {
    prelims: ['Network layer functions; IP vs MAC addresses', 'Binary octets, place values, valid mask values, AND with mask', 'Classes A–E, default masks, networks and hosts per class, special addresses', 'Private (RFC 1918) ranges, loopback, link-local', 'Subnet mask, CIDR /n, block size, wildcard', 'Network, broadcast, first and last host, number of hosts', 'Borrowing bits: number of subnets and hosts', 'FLSM subnet lists', 'VLSM design, largest first', 'Route aggregation and exact summaries', 'IPv6 notation, compression, types; IPv4 vs IPv6; transition', 'NAT/PAT, ARP, RARP, ICMP (ping, traceroute), DHCP (DORA)', 'Routing tables, longest-prefix match, default route', 'Static vs dynamic; distance vector (Bellman–Ford, count-to-infinity), link state (Dijkstra); RIP, OSPF, BGP'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this topic is available in this project’s verified sources, so none is shown as a PYQ. Subnetting and IP addressing are listed in the networks part of the STET Computer Science syllabus (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['The network layer moves packets end to end using hierarchical IP addresses; MAC addresses only cross one link.', 'IPv4 is 32 bits in four octets; place values 128 … 1; mask octets can only be 0, 128, 192, 224, 240, 248, 252, 254, 255.', 'Classes: A 1–126 /8, B 128–191 /16, C 192–223 /24, D multicast, E reserved; 127 is loopback.', 'Private ranges 10/8, 172.16/12, 192.168/16 are reused everywhere and reach the internet through NAT.', 'CIDR writes the mask as /n; block size = 256 − interesting mask octet; addresses 2^(32 − n), hosts 2^(32 − n) − 2.', 'Network address = host bits 0; broadcast = host bits 1; usable hosts lie between them.', 'Borrowing s bits makes 2ˢ subnets; the new prefix is old + s.', 'FLSM gives equal subnets; the n-th starts at (n − 1) × block size.', 'VLSM gives each subnet the smallest block that fits, largest need first.', 'Aggregation advertises the common leading bits of several blocks as one route; check whether it is exact.', 'IPv6 is 128 bits in eight hex groups; drop leading zeros and use :: once for the longest zero run.', 'ARP maps IP to MAC; ICMP carries errors and ping; DHCP assigns addresses by DORA.', 'Routers forward by longest-prefix match, with 0.0.0.0/0 as the default route.', 'RIP is distance vector (Bellman–Ford, hop count), OSPF is link state (Dijkstra), BGP is path vector between autonomous systems.'],
    dates: [['1981', 'IPv4 specified (RFC 791) with classful addresses'], ['1993', 'CIDR replaces classful routing'], ['1994', 'NAT described (RFC 1631); private ranges in RFC 1918 follow in 1996'], ['1998', 'IPv6 specification RFC 2460 (updated as RFC 8200 in 2017)'], ['2011', 'IANA hands out its last free IPv4 blocks to the regional registries']],
    terms: [['Octet', '8 bits of an IPv4 address'], ['Subnet mask', 'ones for network bits, zeros for host bits'], ['CIDR', 'classless addressing written as /n'], ['Block size', '256 − interesting mask octet'], ['Broadcast address', 'host bits all 1'], ['FLSM', 'all subnets the same size'], ['VLSM', 'subnets of different sizes'], ['Supernet', 'one route that covers several blocks'], ['NAT', 'swap private and public addresses'], ['ARP', 'IP → MAC'], ['DHCP', 'automatic address assignment (DORA)'], ['Longest-prefix match', 'most specific route wins'], ['Count-to-infinity', 'slow spread of bad news in distance vector routing']],
    memory: ['Mask ladder: 128, 192, 224, 240, 248, 252, 254, 255 (“add the next half”).', 'A-B-C first octets end at 126, 191, 223.', 'Private: “10, 172.16 to 31, 192.168”.', 'DHCP = DORA: Discover, Offer, Request, Acknowledge.', 'RIP Rumours (from neighbours), OSPF Open map (everyone’s links).']
  },
  formulaSheet: [['Addresses in /n', '2^(32 − n)'], ['Usable hosts', '2^(32 − n) − 2'], ['Block size', '256 − interesting mask octet'], ['Network address', 'address AND mask'], ['Broadcast', 'network OR wildcard'], ['Subnets from s borrowed bits', '2ˢ'], ['Bits for N subnets', 'smallest s with 2ˢ ≥ N'], ['Bits for H hosts', 'smallest h with 2ʰ − 2 ≥ H; prefix 32 − h'], ['Class A/B/C hosts', '16,777,214 / 65,534 / 254'], ['Bellman–Ford', 'D_x(y) = min_v { c(x, v) + D_v(y) }']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'An IPv4 address is made of how many bits?', options: ['16', '32', '64', '128'], answer: 1, explain: 'Four octets of 8 bits.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'The binary form of 224 is:', options: ['11100000', '11110000', '11000000', '11101000'], answer: 0, explain: '128 + 64 + 32 = 224.', label: 'AI-generated practice' },
    { id: 'q3', type: 'mcq', difficulty: 'E', q: '191.10.5.1 belongs to class:', options: ['A', 'B', 'C', 'D'], answer: 1, explain: '128–191 is class B.', label: 'AI-generated practice', engine: { fn: 'subnet', args: ['191.10.5.1', 16], expect: { cls: 'B' } } },
    { id: 'q4', type: 'mcq', difficulty: 'E', q: 'The default mask of a class C address is:', options: ['255.0.0.0', '255.255.0.0', '255.255.255.0', '255.255.255.255'], answer: 2, explain: 'Class C is /24.', label: 'AI-generated practice' },
    { id: 'q5', type: 'mcq', difficulty: 'M', q: 'Number of usable hosts in a class B network:', options: ['65,536', '65,534', '16,384', '254'], answer: 1, explain: '2¹⁶ − 2.', label: 'AI-generated practice' },
    { id: 'q6', type: 'mcq', difficulty: 'E', q: '127.0.0.1 is used for:', options: ['broadcast', 'loopback (the computer itself)', 'multicast', 'the default route'], answer: 1, explain: 'Localhost.', label: 'AI-generated practice' },
    { id: 'q7', type: 'mcq', difficulty: 'M', q: 'Which address is public?', options: ['10.0.0.5', '172.20.1.1', '192.168.100.1', '172.40.1.1'], answer: 3, explain: '172.40 is outside 172.16–172.31.', label: 'AI-generated practice', engine: { fn: 'subnet', args: ['172.40.1.1', 16], expect: { private: false } } },
    { id: 'q8', type: 'mcq', difficulty: 'E', q: '/26 written as a dotted mask is:', options: ['255.255.255.128', '255.255.255.192', '255.255.255.224', '255.255.255.240'], answer: 1, explain: '24 + 2 ones: 11000000 = 192.', label: 'AI-generated practice', engine: { fn: 'subnet', args: ['1.1.1.1', 26], expect: { mask: '255.255.255.192' } } },
    { id: 'q9', type: 'mcq', difficulty: 'M', q: 'The network address of 192.168.1.200/27 is:', options: ['192.168.1.192', '192.168.1.200', '192.168.1.224', '192.168.1.128'], answer: 0, explain: 'Block 32: 192–223.', label: 'AI-generated practice', engine: { fn: 'subnet', args: ['192.168.1.200', 27], expect: { network: '192.168.1.192' } } },
    { id: 'q10', type: 'mcq', difficulty: 'M', q: 'The broadcast address of 10.0.0.70/26 is:', options: ['10.0.0.63', '10.0.0.127', '10.0.0.128', '10.0.0.255'], answer: 1, explain: 'Block 64: 64–127.', label: 'AI-generated practice', engine: { fn: 'subnet', args: ['10.0.0.70', 26], expect: { broadcast: '10.0.0.127' } } },
    { id: 'q11', type: 'mcq', difficulty: 'M', q: 'The last usable host in 172.16.5.0/25 is:', options: ['172.16.5.127', '172.16.5.126', '172.16.5.254', '172.16.5.128'], answer: 1, explain: 'Broadcast .127, so the last host is .126.', label: 'AI-generated practice', engine: { fn: 'subnet', args: ['172.16.5.0', 25], expect: { last: '172.16.5.126' } } },
    { id: 'q12', type: 'mcq', difficulty: 'M', q: 'How many usable hosts does a /29 give?', options: ['8', '6', '4', '14'], answer: 1, explain: '2³ − 2 = 6.', label: 'AI-generated practice', engine: { fn: 'subnet', args: ['10.0.0.0', 29], expect: { hosts: 6 } } },
    { id: 'q13', type: 'mcq', difficulty: 'H', q: 'The network and broadcast addresses of 10.50.100.5/19 are:', options: ['10.50.96.0 and 10.50.127.255', '10.50.64.0 and 10.50.95.255', '10.50.100.0 and 10.50.100.255', '10.50.96.0 and 10.50.96.255'], answer: 0, explain: '/19: block 32 in the 3rd octet; 100 is in 96–127.', label: 'AI-generated practice', engine: { fn: 'subnet', args: ['10.50.100.5', 19], expect: { network: '10.50.96.0', broadcast: '10.50.127.255' } } },
    { id: 'q14', type: 'mcq', difficulty: 'M', q: 'Which is a valid host address in 192.168.10.32/28?', options: ['192.168.10.32', '192.168.10.47', '192.168.10.40', '192.168.10.48'], answer: 2, explain: 'Block 32–47: .32 is the network, .47 the broadcast, .48 is the next block.', label: 'AI-generated practice', engine: { fn: 'subnet', args: ['192.168.10.40', 28], expect: { network: '192.168.10.32', broadcast: '192.168.10.47' } } },
    { id: 'q15', type: 'mcq', difficulty: 'M', q: 'A /24 must be split into at least 10 subnets. What prefix is used?', options: ['/27', '/28', '/26', '/29'], answer: 1, explain: '2⁴ = 16 ≥ 10 → borrow 4 bits → /28.', label: 'AI-generated practice', engine: { fn: 'subnetsFor', args: [24, 10], expect: { newPrefix: 28, subnets: 16, hostsEach: 14 } } },
    { id: 'q16', type: 'mcq', difficulty: 'H', q: 'Each subnet must hold 1,000 hosts. The prefix needed is:', options: ['/21', '/22', '/23', '/20'], answer: 1, explain: '2¹⁰ − 2 = 1,022 ≥ 1,000 → 10 host bits → /22.', label: 'AI-generated practice' },
    { id: 'q17', type: 'mcq', difficulty: 'M', q: 'Dividing 192.168.4.0/24 into /26 subnets, the 4th subnet’s network address is:', options: ['192.168.4.128', '192.168.4.192', '192.168.4.64', '192.168.4.255'], answer: 1, explain: '(4 − 1) × 64 = 192.', label: 'AI-generated practice', engine: { fn: 'flsm', args: ['192.168.4.0', 24, 26], expect: { subnets: 4, size: 64 } } },
    { id: 'q18', type: 'mcq', difficulty: 'H', q: 'In a VLSM plan from 10.0.0.0/24 with needs 60, 30 and 10 (largest first), the 10-host LAN gets:', options: ['10.0.0.96/28', '10.0.0.64/28', '10.0.0.96/27', '10.0.0.112/28'], answer: 0, explain: '60 → .0/26, 30 → .64/27, 10 → .96/28.', label: 'AI-generated practice', engine: { fn: 'vlsm', args: ['10.0.0.0', 24, '60, 30, 10'], expect: { nextFree: '10.0.0.112', used: 112 } } },
    { id: 'q19', type: 'mcq', difficulty: 'M', q: 'A point-to-point link between two routers usually gets which prefix in VLSM?', options: ['/24', '/28', '/30', '/16'], answer: 2, explain: '4 addresses, 2 usable.', label: 'AI-generated practice' },
    { id: 'q20', type: 'mcq', difficulty: 'H', q: 'The summary of 10.1.4.0/24, 10.1.5.0/24, 10.1.6.0/24 and 10.1.7.0/24 is:', options: ['10.1.4.0/22', '10.1.0.0/21', '10.1.4.0/23', '10.1.0.0/16'], answer: 0, explain: '4–7 share the first 6 bits of the 3rd octet: 16 + 6 = 22.', label: 'AI-generated practice', engine: { fn: 'aggregate', args: ['10.1.4.0/24 10.1.5.0/24 10.1.6.0/24 10.1.7.0/24'], expect: { supernet: '10.1.4.0/22', exact: true } } },
    { id: 'q21', type: 'mcq', difficulty: 'H', q: 'Can 192.168.6.0/24 and 192.168.7.0/24 be summarised exactly into one /23?', options: ['yes, 192.168.6.0/23', 'no, they need a /22', 'yes, 192.168.7.0/23', 'no, /24s can never be summarised'], answer: 0, explain: '6 = 0000011|0 and 7 = 0000011|1 share 7 bits; 6 is even.', label: 'AI-generated practice', engine: { fn: 'aggregate', args: ['192.168.6.0/24 192.168.7.0/24'], expect: { supernet: '192.168.6.0/23', exact: true } } },
    { id: 'q22', type: 'mcq', difficulty: 'E', q: 'An IPv6 address is written as:', options: ['four decimal numbers', 'eight groups of hexadecimal digits', 'six pairs of hex digits', 'a 32-bit binary string'], answer: 1, explain: '8 × 16 bits.', label: 'AI-generated practice' },
    { id: 'q23', type: 'mcq', difficulty: 'M', q: 'The shortest form of 2001:0db8:0000:0000:0000:0000:0000:0001 is:', options: ['2001:db8::1', '2001:db8:0::1', '2001:db8::0:1', '2001::db8::1'], answer: 0, explain: 'Drop leading zeros; one :: for the six zero groups.', label: 'AI-generated practice', engine: { fn: 'ipv6', args: ['2001:0db8:0000:0000:0000:0000:0000:0001'], expect: { compressed: '2001:db8::1' } } },
    { id: 'q24', type: 'mcq', difficulty: 'M', q: 'How many zero groups does :: stand for in ff02::1:2?', options: ['4', '5', '6', '3'], answer: 1, explain: '3 groups shown, so :: = 8 − 3 = 5.', label: 'AI-generated practice', engine: { fn: 'ipv6', args: ['ff02::1:2'], expect: { expanded: 'ff02:0000:0000:0000:0000:0000:0001:0002', type: 'multicast (ff00::/8)' } } },
    { id: 'q25', type: 'mcq', difficulty: 'M', q: 'The IPv6 loopback address is:', options: ['::', '::1', 'fe80::1', '127::1'], answer: 1, explain: '::1, like 127.0.0.1.', label: 'AI-generated practice' },
    { id: 'q26', type: 'mcq', difficulty: 'E', q: 'Which protocol automatically gives a computer its IP address, mask, gateway and DNS server?', options: ['ARP', 'DNS', 'DHCP', 'ICMP'], answer: 2, explain: 'DHCP, in four steps DORA.', label: 'AI-generated practice' },
    { id: 'q27', type: 'mcq', difficulty: 'M', q: 'The correct order of DHCP messages is:', options: ['Request, Offer, Discover, Ack', 'Discover, Offer, Request, Ack', 'Offer, Discover, Ack, Request', 'Discover, Request, Offer, Ack'], answer: 1, explain: 'DORA.', label: 'AI-generated practice' },
    { id: 'q28', type: 'mcq', difficulty: 'E', q: 'ping works using which protocol?', options: ['ARP', 'ICMP', 'UDP only', 'DHCP'], answer: 1, explain: 'ICMP echo request and reply.', label: 'AI-generated practice' },
    { id: 'q29', type: 'mcq', difficulty: 'M', q: 'NAT is mainly used to:', options: ['find MAC addresses', 'let many private hosts share a public address', 'encrypt packets', 'assign domain names'], answer: 1, explain: 'It translates private ↔ public addresses (and ports).', label: 'AI-generated practice' },
    { id: 'q30', type: 'mcq', difficulty: 'M', q: 'A router has 172.16.0.0/16 → R1, 172.16.8.0/21 → R2 and 0.0.0.0/0 → R3. A packet for 172.16.12.1 goes to:', options: ['R1', 'R2', 'R3', 'it is dropped'], answer: 1, explain: '172.16.8.0/21 covers 172.16.8.0–172.16.15.255; /21 is longer than /16.', label: 'AI-generated practice', engine: { fn: 'lpm', args: ['172.16.0.0/16 -> R1\n172.16.8.0/21 -> R2\n0.0.0.0/0 -> R3', '172.16.12.1'], expect: { nextHop: 'R2' } } },
    { id: 'q31', type: 'mcq', difficulty: 'M', q: 'With the same table, a packet for 172.16.20.1 goes to:', options: ['R1', 'R2', 'R3', 'it is dropped'], answer: 0, explain: '.20 is outside 8–15, so only the /16 and /0 match.', label: 'AI-generated practice', engine: { fn: 'lpm', args: ['172.16.0.0/16 -> R1\n172.16.8.0/21 -> R2\n0.0.0.0/0 -> R3', '172.16.20.1'], expect: { nextHop: 'R1' } } },
    { id: 'q32', type: 'mcq', difficulty: 'H', q: 'Router X has links X–Y cost 1 and X–Z cost 4. Y advertises cost 6 to W; Z advertises cost 1 to W. X’s cost to W is:', options: ['7', '5', '6', '4'], answer: 1, explain: 'via Y 1 + 6 = 7; via Z 4 + 1 = 5 → 5 via Z.', label: 'AI-generated practice', engine: { fn: 'dvUpdate', args: ['X', { Y: 1, Z: 4 }, { Y: { W: 6 }, Z: { W: 1 } }], expect: { W: { cost: 5, via: 'Z', tries: ['Y: 1 + 6 = 7', 'Z: 4 + 1 = 5'] } } } },
    { id: 'q33', type: 'mcq', difficulty: 'M', q: 'RIP uses which metric?', options: ['bandwidth', 'delay', 'hop count', 'AS path'], answer: 2, explain: 'Maximum 15 hops; 16 = unreachable.', label: 'AI-generated practice' },
    { id: 'q34', type: 'mcq', difficulty: 'M', q: 'OSPF computes shortest paths using:', options: ['Bellman–Ford', 'Dijkstra', 'Kruskal', 'Floyd–Warshall'], answer: 1, explain: 'Link state + Dijkstra.', label: 'AI-generated practice' },
    { id: 'q35', type: 'mcq', difficulty: 'M', q: 'BGP is best described as:', options: ['an interior distance vector protocol', 'a path vector protocol between autonomous systems', 'a link state protocol inside one AS', 'a protocol for assigning IP addresses'], answer: 1, explain: 'Exterior gateway protocol over TCP 179.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'IP vs MAC address?', a: 'IP: logical, 32/128 bits, end to end, layer 3. MAC: physical, 48 bits, one link, layer 2.' }, { q: 'Valid mask octets?', a: '0, 128, 192, 224, 240, 248, 252, 254, 255.' },
    { q: 'Class ranges?', a: 'A 1–126 /8; B 128–191 /16; C 192–223 /24; D 224–239; E 240–255.' }, { q: 'Hosts per class?', a: 'A 16,777,214; B 65,534; C 254.' },
    { q: 'Private ranges?', a: '10.0.0.0/8; 172.16.0.0/12; 192.168.0.0/16.' }, { q: 'Block size?', a: '256 − interesting mask octet.' },
    { q: 'Network and broadcast of 192.168.1.130/26?', a: '192.168.1.128 and 192.168.1.191; hosts .129–.190 (62).' }, { q: 'Hosts in /n?', a: '2^(32 − n) − 2.' },
    { q: 'Subnets from s borrowed bits?', a: '2ˢ; new prefix = old + s.' }, { q: 'VLSM rule?', a: 'Largest need first; smallest block with 2ʰ − 2 ≥ hosts.' },
    { q: 'Summarise 4 contiguous /24s?', a: '/22, starting at a third octet that is a multiple of 4.' }, { q: 'IPv6 shortening rules?', a: 'Drop leading zeros; one :: for the longest run of zero groups.' },
    { q: 'IPv6 special prefixes?', a: '::1 loopback; fe80::/10 link-local; fc00::/7 unique local; 2000::/3 global; ff00::/8 multicast.' }, { q: 'ARP, RARP?', a: 'IP → MAC; MAC → IP (obsolete, replaced by DHCP).' },
    { q: 'DHCP steps?', a: 'Discover, Offer, Request, Acknowledge (DORA); UDP 67/68.' }, { q: 'Longest-prefix match?', a: 'Of all matching routes, use the most specific; 0.0.0.0/0 is the default.' },
    { q: 'Bellman–Ford equation?', a: 'D_x(y) = min over neighbours v of c(x, v) + D_v(y).' }, { q: 'RIP vs OSPF vs BGP?', a: 'Distance vector (hops) / link state (Dijkstra) / path vector between ASes.' }
  ]
});
})();
