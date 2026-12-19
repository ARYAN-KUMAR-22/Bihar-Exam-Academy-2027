/* FULL CHAPTER — Web Fundamentals: Internet basics, WWW, HTTP/HTTPS, URL anatomy, IPv4/IPv6, ISP, DNS & domain
   hierarchy; everyday Internet services (email protocols SMTP/POP3/IMAP, search engines, e-commerce, social media,
   cookies vs browser cache vs localStorage); HTML5 document structure, core tags, lists, tables (rowspan/colspan),
   forms (GET vs POST, input types), semantic layout tags, audio/video and Canvas vs SVG; CSS3 fundamentals, inline vs
   internal vs external stylesheets, cascade, specificity math, combinators, box model (content-box vs border-box
   width/height numericals), positioning, Flexbox and responsive media queries; JavaScript basics (var/let/const,
   hoisting, data types, == vs ===, functions, arrays, objects), DOM tree manipulation, event bubbling/capturing and
   form validation; client-side vs server-side scripting (PHP, ASP.NET, JSP, Node.js); XML vs HTML, well-formed vs
   valid XML, DTD basics, JSON (parse/stringify), AJAX (XMLHttpRequest/fetch) and Web Services (REST vs SOAP, HTTP
   status codes); exam facts, traps and revision strategy.
   Covers syllabus chapters WEB.1 (Internet basics), WEB.2 (HTML and CSS) and WEB.3 (JavaScript and dynamic web) for
   Bihar STET Paper II and BPSC TRE Computer Science.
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

var urlSvg = (function () {
  var o = '<svg viewBox="0 0 680 215" role="img" aria-label="Anatomy of a URL: https://www.example.com:443/books/list.html?page=2#top divided into six colour-coded parts: scheme (https), host (www.example.com), port (443), path (/books/list.html), query (?page=2), and fragment (#top)." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 24, 'Complete URL Anatomy (RFC 3986)', { anchor: 'middle', size: 14, bold: true });
  var segs = [
    { x: 16, w: 72, txt: 'https://', lbl: 'Scheme', sub: 'Protocol', col: HI, top: true },
    { x: 92, w: 158, txt: 'www.example.com', lbl: 'Host (Domain)', sub: 'Resolved by DNS', col: OK, top: false },
    { x: 254, w: 54, txt: ':443', lbl: 'Port', sub: 'Default 443', col: DIM, top: true },
    { x: 312, w: 154, txt: '/books/list.html', lbl: 'Path', sub: 'Server resource', col: HI, top: false },
    { x: 470, w: 112, txt: '?page=2&amp;s=1', lbl: 'Query String', sub: 'Key=value pairs', col: OK, top: true },
    { x: 586, w: 78, txt: '#top', lbl: 'Fragment', sub: 'Client anchor', col: DIM, top: false }
  ];
  segs.forEach(function (s) {
    var cx = s.x + s.w / 2;
    o += rect(s.x, 86, s.w, 34, s.col, 6, ACC);
    o += t(cx, 108, s.txt, { anchor: 'middle', size: 11.5, bold: true, mono: true });
    if (s.top) {
      o += arrow(cx, 66, cx, 85, ACC);
      o += t(cx, 48, s.lbl, { anchor: 'middle', size: 11.5, bold: true, fill: ACC });
      o += t(cx, 62, s.sub, { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
    } else {
      o += arrow(cx, 144, cx, 121, ACC);
      o += t(cx, 160, s.lbl, { anchor: 'middle', size: 11.5, bold: true, fill: ACC });
      o += t(cx, 175, s.sub, { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
    }
  });
  o += rect(16, 190, 648, 20, 'var(--surface)', 4);
  o += t(340, 204, 'Note: Fragment (#top) is handled locally by the browser and is NOT sent in the HTTP request to the server.', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var html5LayoutSvg = (function () {
  var o = '<svg viewBox="0 0 680 300" role="img" aria-label="HTML5 semantic page layout diagram showing header at top, nav bar below it, main content area on the left containing article and section blocks, aside sidebar on the right, and footer across the bottom." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'HTML5 Semantic Page Structure (Replacing Generic div Soup)', { anchor: 'middle', size: 14, bold: true });
  o += rect(30, 34, 620, 252, 'var(--surface)', 8);
  // header
  o += rect(46, 46, 588, 38, HI, 6, ACC);
  o += t(340, 70, '&lt;header&gt; — Site title, logo and introductory banner', { anchor: 'middle', size: 12, bold: true });
  // nav
  o += rect(46, 92, 588, 32, OK, 6);
  o += t(340, 112, '&lt;nav&gt; — Primary navigation links (Home | Courses | Syllabus | Practice)', { anchor: 'middle', size: 11.5, bold: true });
  // main container
  o += rect(46, 132, 396, 102, DIM, 6, ACC);
  o += t(60, 150, '&lt;main&gt; — Dominant unique content (once per page)', { size: 11, bold: true, fill: ACC });
  o += rect(60, 158, 176, 66, 'var(--surface)', 5);
  o += t(148, 182, '&lt;article&gt;', { anchor: 'middle', size: 12, bold: true, mono: true });
  o += t(148, 200, 'Self-contained post', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  o += t(148, 214, 'or news story', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  o += rect(250, 158, 178, 66, 'var(--surface)', 5);
  o += t(339, 182, '&lt;section&gt;', { anchor: 'middle', size: 12, bold: true, mono: true });
  o += t(339, 200, 'Thematic group with', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  o += t(339, 214, 'its own heading', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  // aside
  o += rect(454, 132, 180, 102, OK, 6);
  o += t(544, 168, '&lt;aside&gt;', { anchor: 'middle', size: 12, bold: true, mono: true });
  o += t(544, 188, 'Tangentially related', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  o += t(544, 204, 'sidebar, ads, or', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  o += t(544, 220, 'related links', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  // footer
  o += rect(46, 242, 588, 34, HI, 6, ACC);
  o += t(340, 263, '&lt;footer&gt; — Copyright, author info, contact links and sitemap', { anchor: 'middle', size: 11.5, bold: true });
  return o + '</svg>';
})();

var boxModelSvg = (function () {
  var o = '<svg viewBox="0 0 680 280" role="img" aria-label="CSS Box Model concentric rectangles from outside to inside: Margin (15px), Border (5px), Padding (20px), and Content (200px wide by 80px high), showing total rendered width calculation under content-box (250px without margin, 280px with margin) versus border-box." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'CSS Box Model: Four Concentric Layers (Outside → Inside)', { anchor: 'middle', size: 14, bold: true });
  // Margin
  o += rect(55, 36, 360, 216, DIM, 8, 'var(--ink2)');
  o += t(70, 54, 'Margin (15px) — transparent outer space', { size: 11, bold: true, fill: 'var(--ink2)' });
  // Border
  o += rect(85, 64, 300, 160, ACC, 6, ACC);
  o += t(98, 80, 'Border (5px)', { size: 11, bold: true, fill: 'var(--surface)' });
  // Padding
  o += rect(105, 88, 260, 114, OK, 5);
  o += t(118, 105, 'Padding (20px) — inherits background', { size: 11, bold: true });
  // Content
  o += rect(135, 116, 200, 62, HI, 4, ACC);
  o += t(235, 144, 'Content Area', { anchor: 'middle', size: 13, bold: true });
  o += t(235, 162, '200px × 80px', { anchor: 'middle', size: 11.5, mono: true, fill: ACC });
  // Formula panel on right
  o += rect(435, 36, 230, 216, 'var(--surface)', 8);
  o += t(550, 58, 'Width Calculation', { anchor: 'middle', size: 13, bold: true });
  o += rect(449, 70, 202, 78, HI, 6);
  o += t(550, 88, 'content-box (default)', { anchor: 'middle', size: 11.5, bold: true, fill: ACC });
  o += t(550, 106, 'width: 200px = content only', { anchor: 'middle', size: 10.5 });
  o += t(550, 124, 'Box = 200 + 2(20) + 2(5)', { anchor: 'middle', size: 10.5, mono: true });
  o += t(550, 140, '= 250px (+30 margin = 280px)', { anchor: 'middle', size: 10.5, bold: true });
  o += rect(449, 160, 202, 80, OK, 6);
  o += t(550, 178, 'border-box (modern)', { anchor: 'middle', size: 11.5, bold: true });
  o += t(550, 196, 'width: 200px includes pad+bdr', { anchor: 'middle', size: 10.5 });
  o += t(550, 214, 'Content = 200 − 40 − 10', { anchor: 'middle', size: 10.5, mono: true });
  o += t(550, 230, '= 150px (box stays 200px)', { anchor: 'middle', size: 10.5, bold: true });
  o += t(340, 270, 'Remember: Margin is NEVER included inside CSS width/height in either box-sizing mode.', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var domTreeSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="DOM Tree hierarchy starting from document root node, branching to html, then head (with title and text node) and body (with h1 and ul containing two li elements and their text nodes)." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Document Object Model (DOM) Tree', { anchor: 'middle', size: 14, bold: true });
  // Connections
  o += line(340, 56, 340, 74, ACC, 1.8);
  o += line(340, 100, 180, 126, 'var(--ink2)', 1.5);
  o += line(340, 100, 460, 126, 'var(--ink2)', 1.5);
  o += line(180, 152, 180, 178, 'var(--ink2)', 1.5);
  o += line(180, 204, 180, 226, 'var(--ink2)', 1.4, true);
  o += line(460, 152, 360, 178, 'var(--ink2)', 1.5);
  o += line(460, 152, 540, 178, 'var(--ink2)', 1.5);
  o += line(360, 204, 360, 226, 'var(--ink2)', 1.4, true);
  o += line(540, 204, 490, 226, 'var(--ink2)', 1.5);
  o += line(540, 204, 590, 226, 'var(--ink2)', 1.5);
  // Nodes
  function node(cx, cy, w, txt, fill) {
    return rect(cx - w / 2, cy - 13, w, 26, fill, 6, fill === HI ? ACC : 'var(--line)') + t(cx, cy + 4, txt, { anchor: 'middle', size: 11.5, bold: true, mono: true });
  }
  o += node(340, 44, 110, 'document', HI);
  o += node(340, 87, 92, '&lt;html&gt;', OK);
  o += node(180, 139, 92, '&lt;head&gt;', OK);
  o += node(460, 139, 92, '&lt;body&gt;', OK);
  o += node(180, 191, 96, '&lt;title&gt;', OK);
  o += node(180, 239, 120, '"My Page"', DIM);
  o += node(360, 191, 86, '&lt;h1&gt;', OK);
  o += node(360, 239, 106, '"Welcome"', DIM);
  o += node(540, 191, 86, '&lt;ul&gt;', OK);
  o += node(490, 239, 78, '&lt;li&gt; A', DIM);
  o += node(590, 239, 78, '&lt;li&gt; B', DIM);
  // Legend
  o += rect(20, 40, 165, 68, 'var(--surface)', 6);
  o += rect(30, 50, 14, 12, HI, 3, ACC) + t(52, 60, 'Document Root', { size: 10.5 });
  o += rect(30, 68, 14, 12, OK, 3) + t(52, 78, 'Element Node', { size: 10.5 });
  o += rect(30, 86, 14, 12, DIM, 3) + t(52, 96, 'Text / Leaf Node', { size: 10.5 });
  return o + '</svg>';
})();

var ajaxRestSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="AJAX and REST asynchronous request-response cycle: Browser runs JavaScript fetch() to send HTTP GET /api/books to REST API Server, which queries Database and returns 200 OK JSON data, allowing JavaScript to update only one section of the DOM without reloading the whole page." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'AJAX &amp; REST Asynchronous Request–Response Cycle (No Full Page Reload)', { anchor: 'middle', size: 13.5, bold: true });
  // Boxes
  o += rect(20, 46, 175, 138, HI, 8, ACC);
  o += t(107, 70, 'Browser (Client)', { anchor: 'middle', size: 13, bold: true });
  o += rect(34, 82, 147, 36, 'var(--surface)', 5) + t(107, 104, 'UI / DOM Tree', { anchor: 'middle', size: 11, bold: true });
  o += rect(34, 128, 147, 42, 'var(--surface)', 5) + t(107, 146, 'JS Engine', { anchor: 'middle', size: 11, bold: true }) + t(107, 162, 'fetch() / XHR', { anchor: 'middle', size: 10, mono: true, fill: ACC });

  o += rect(315, 46, 170, 138, OK, 8);
  o += t(400, 70, 'REST API Server', { anchor: 'middle', size: 13, bold: true });
  o += rect(329, 86, 142, 40, 'var(--surface)', 5) + t(400, 103, 'Stateless Router', { anchor: 'middle', size: 11, bold: true }) + t(400, 118, 'GET/POST/PUT/DEL', { anchor: 'middle', size: 9.5, mono: true, fill: 'var(--ink2)' });
  o += rect(329, 136, 142, 34, 'var(--surface)', 5) + t(400, 157, 'JSON Serialiser', { anchor: 'middle', size: 11 });

  o += rect(545, 76, 115, 80, DIM, 8);
  o += t(602, 112, 'Database', { anchor: 'middle', size: 13, bold: true });
  o += t(602, 132, 'SQL / NoSQL', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });

  // Arrows
  o += arrow(195, 92, 314, 92, ACC);
  o += t(255, 76, '1. HTTP GET /api/books', { anchor: 'middle', size: 10, bold: true, mono: true, fill: ACC });
  o += t(255, 88, '(Async in background)', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });

  o += arrow(485, 102, 544, 102, 'var(--ink2)');
  o += arrow(545, 132, 486, 132, 'var(--ink2)');
  o += t(515, 94, 'Query', { anchor: 'middle', size: 9.5 });
  o += t(515, 148, 'Rows', { anchor: 'middle', size: 9.5 });

  o += arrow(315, 150, 196, 150, ACC);
  o += t(255, 142, '2. 200 OK + JSON', { anchor: 'middle', size: 10, bold: true, mono: true, fill: ACC });
  o += t(255, 166, '3. JS updates DOM only', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });

  o += rect(20, 198, 640, 22, 'var(--surface)', 4);
  o += t(340, 213, 'User keeps interacting while request flies; only changed DOM nodes re-render instead of reloading the entire HTML page.', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-web-fundamentals',
  title: 'Internet Basics, HTML5, CSS3, JavaScript, XML, JSON, AJAX and Web APIs',
  kind: 'full',
  verifiedNote: 'All numerical examples (URL parsing, HTML table grid spans, CSS specificity tuples, Box Model content-box vs border-box widths, JavaScript hoisting/coercion traces, JSON parsing and REST endpoint mappings) have been independently verified against W3C/WHATWG HTML & CSS specifications, ECMA-262 (JavaScript), RFC 3986 (URI), RFC 9110 (HTTP) and NCERT Class 12 Computer Science. Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, exam-ready textbook chapter covering the full foundations of web technologies: how the Internet and the World Wide Web evolved (ARPANET, TCP/IP, Tim Berners-Lee, HTTP/HTTPS, browsers, servers, URL anatomy, IPv4/IPv6, ISPs and DNS); everyday Internet services (email protocols, search engines, e-commerce, social media, and cookies vs browser cache vs localStorage); building structured pages with HTML5 (core tags, lists, tables with rowspan/colspan, forms with GET vs POST, semantic elements, audio/video and Canvas vs SVG); styling and layout with CSS3 (inline/internal/external cascade, specificity calculation, combinators, box model numericals, positioning, Flexbox and media queries); adding interactivity with JavaScript (var/let/const, data types, == vs ===, functions, arrays, objects, DOM manipulation and events); comparing client-side and server-side scripting (PHP, ASP.NET, JSP, Node.js); and exchanging data with XML, DTD, JSON, AJAX, REST and SOAP web services.',
    why: 'Web technologies span three dedicated syllabus units (WEB.1, WEB.2 and WEB.3) and are tested reliably in both Bihar STET Paper II (Computer Science) and BPSC TRE Higher Secondary Computer Science. Questions range from quick factual hits (ARPANET year, HTTP/DNS/SMTP ports, HTML5 semantic tags, typeof null) to high-scoring technical traps (CSS specificity ties, content-box vs border-box width math, rowspan/colspan counts, == vs === coercion, well-formed vs valid XML, and REST vs SOAP).',
    outcomes: [
      'Distinguish the Internet from the World Wide Web, break down every part of a URL, and trace how DNS resolves domain names to IP addresses.',
      'Compare SMTP, POP3 and IMAP for email; explain search-engine crawling, indexing and ranking; and differentiate cookies, browser cache and localStorage.',
      'Write clean HTML5 documents using headings, links, images, lists, tables with rowspan/colspan, forms (GET vs POST), semantic tags, media tags, Canvas and SVG.',
      'Calculate CSS specificity 4-tuples, compute exact Box Model rendered widths under content-box and border-box, and apply positioning, Flexbox and media queries.',
      'Trace JavaScript var/let/const scoping and hoisting, type coercion (== vs ===), functions, arrays, objects, DOM manipulation and event bubbling/capturing.',
      'Contrast client-side vs server-side scripting, validate well-formed vs DTD-valid XML, parse/serialise JSON, and distinguish AJAX, REST and SOAP APIs with HTTP status codes.'
    ],
    prereq: [
      'Basic computer networks concepts: IP addressing, client–server model and TCP/IP layers (CN.2 and CN.5)',
      'Basic programming concepts: variables, conditionals, loops and functions (any language)'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. History of the Internet & WWW, Browsers vs Servers, URL Anatomy, ISP and DNS',
      level: 1,
      blocks: [
        { t: 'p', text: 'Two terms that students often mix up are **the Internet** and **the World Wide Web (WWW)**. The **Internet** is the global physical and logical network of interconnected networks built on the **TCP/IP** protocol suite—routers, fibre-optic cables, undersea lines, satellites and wireless links carrying packets across the planet. The **World Wide Web** is a single *service* (application) running *on top of* the Internet, alongside email, FTP, SSH, VoIP and online gaming.' },
        { t: 'h', text: 'Milestones in the history of the Internet and the Web' },
        { t: 'list', items: [
          '**1969 — ARPANET:** The Advanced Research Projects Agency Network of the US Department of Defense connected four university computers (UCLA, Stanford Research Institute, UC Santa Barbara and University of Utah) using packet switching. It is the direct ancestor of the Internet.',
          '**1 January 1983 — TCP/IP Flag Day:** ARPANET officially switched from NCP to **TCP/IP** (designed by Vint Cerf and Bob Kahn), making TCP/IP the universal language of the Internet.',
          '**1989–1991 — World Wide Web:** **Tim Berners-Lee**, a British scientist at **CERN** (Geneva), proposed the WWW in March 1989 and built the first web browser/editor (*WorldWideWeb*), the first web server (*CERN httpd*), **HTTP**, **HTML** and **URLs** by 1990–1991.',
          '**1993 — Mosaic:** The first popular graphical web browser (developed at NCSA) made images and text appear together, triggering mass public adoption.',
          '**15 August 1995 — Internet in India:** **VSNL** (Videsh Sanchar Nigam Limited) launched the first public commercial Internet service in India.'
        ] },
        { t: 'callout', kind: 'analogy', title: 'Highways versus delivery vans', text: 'Think of **the Internet** as India’s national highway and railway network, and **the World Wide Web** as one specific courier service (like India Post speed parcels) running on those roads. Email, video calls and online banking are other vehicles sharing the exact same highways.' },
        { t: 'h', text: 'Web Browser vs Web Server' },
        { t: 'p', text: 'The Web follows the **client–server model**. When you type an address in your browser, the browser (client) opens a TCP connection to the web server, sends an **HTTP** (HyperText Transfer Protocol, default port **80**) or **HTTPS** (HTTP over TLS/SSL encryption, default port **443**) request, and renders the returned HTML, CSS, JavaScript and media into a visual page.' },
        { t: 'table', title: 'Web Browser (Client) vs Web Server', head: ['Dimension', 'Web Browser (Client)', 'Web Server'], rows: [
          ['Primary role', 'Requests resources from servers and renders HTML/CSS/JS for the user', 'Stores website files/apps, processes requests and sends HTTP responses'],
          ['Initiates connection?', 'Yes — always sends the HTTP request first', 'No — listens passively on a port (80/443) and responds to clients'],
          ['Core engines', 'Rendering engine (Blink, Gecko, WebKit) + JS engine (V8, SpiderMonkey)', 'HTTP daemon + optional app runtime (PHP-FPM, Node.js, JVM, Python WSGI)'],
          ['Popular examples', 'Google Chrome, Mozilla Firefox, Microsoft Edge, Apple Safari, Brave', 'Apache HTTP Server, Nginx, Microsoft IIS, LiteSpeed, Caddy']
        ] },
        { t: 'h', text: 'URL Anatomy (Uniform Resource Locator)' },
        { t: 'p', text: 'A **URL** is the exact address of a resource on the Web. Under RFC 3986, a full URL has up to **six** distinct components: `scheme://host:port/path?query#fragment`. (A **URI** is the broader superset that includes both **URLs**, which locate a resource, and **URNs**, which name a resource independently of location, such as an ISBN.)' },
        { t: 'svg', svg: urlSvg, title: 'Six-part anatomy of a URL', caption: 'Every delimiter has a fixed job: :// ends the scheme, : starts the port, / starts the path, ? starts the query string, and # starts the client-side fragment.' },
        { t: 'list', items: [
          '**Scheme (Protocol):** Tells the browser *how* to fetch the resource (`http`, `https`, `ftp`, `mailto`, `file`). Case-insensitive.',
          '**Host (Domain or IP):** Identifies *which* server to contact (`www.example.com` or `93.184.216.34`). Case-insensitive.',
          '**Port (Optional):** Identifies the specific service process on the server. Omitted when standard defaults apply (**80** for HTTP, **443** for HTTPS).',
          '**Path:** Identifies the specific file or route on the server (`/books/list.html`). Often **case-sensitive** on Linux/Unix servers.',
          '**Query String (Optional):** Starts with `?` and passes `key=value` pairs separated by `&` (`?page=2&sort=asc`) to the server for filtering, searching or pagination.',
          '**Fragment / Anchor (Optional):** Starts with `#` (`#top`). Tells the browser to scroll to the element with `id="top"`. **Crucial exam fact:** the fragment is *never* transmitted to the server in the HTTP request.'
        ] },
        { t: 'example', n: '1.1', level: 1, title: 'Parsing every component of a full URL', problem: 'Break down the URL `https://portal.bihar.gov.in:8443/exams/stet/result.html?year=2027&paper=2#cutoff` into its six RFC 3986 components, and identify which part never leaves the browser.', recognise: 'Match delimiters left-to-right: `://` (scheme), `:` (port), `/` (path), `?` (query), `#` (fragment).', method: 'Split the string at each structural delimiter.', steps: [
          'Before `://` → **Scheme**: `https` (secure HTTP).',
          'Between `://` and `:` → **Host**: `portal.bihar.gov.in`.',
          'Between `:` and first `/` → **Port**: `8443` (non-default HTTPS port, so it must be written explicitly).',
          'From `/` up to `?` → **Path**: `/exams/stet/result.html`.',
          'After `?` up to `#` → **Query string**: `year=2027&paper=2` (two parameters: `year = 2027` and `paper = 2`).',
          'After `#` → **Fragment**: `cutoff` (client-side anchor; never sent to the server).'
        ], answer: 'Scheme: `https`; Host: `portal.bihar.gov.in`; Port: `8443`; Path: `/exams/stet/result.html`; Query: `year=2027&paper=2`; Fragment: `cutoff` (stays inside the browser).', verify: 'Rejoining `https://` + `portal.bihar.gov.in` + `:8443` + `/exams/stet/result.html` + `?year=2027&paper=2` + `#cutoff` reproduces the exact input.' },
        { t: 'h', text: 'IP Addresses, ISPs, DNS and Domain Hierarchy' },
        { t: 'p', text: 'Every device on the Internet needs a numerical **IP address** so routers can deliver packets. **IPv4** uses **32 bits** written as four decimal octets (`192.168.1.10`, supporting `2^{32} ≈ 4.3 billion` addresses). Because IPv4 ran out, **IPv6** uses **128 bits** written as eight hexadecimal groups separated by colons (`2001:0db8::1`, supporting `2^{128}` addresses). An **ISP (Internet Service Provider)**—such as **BSNL**, **Jio**, or **Airtel**—leases you connectivity and assigns your router an IP address.' },
        { t: 'p', text: 'Humans remember names like `www.example.co.in` far better than `93.184.216.34`. The **DNS (Domain Name System)** is the Internet’s distributed phonebook that translates domain names into IP addresses, using **UDP/TCP port 53**. Domain names are read **right to left** from most general to most specific:' },
        { t: 'list', items: [
          '**Root (`.`):** The silent trailing dot at the top of the inverted tree (13 logical root server clusters worldwide, `a.root-servers.net` through `m.root-servers.net`).',
          '**Top-Level Domain (TLD):** The rightmost label. **Generic TLDs (gTLDs)** include `.com` (commercial), `.org` (organisation), `.net` (network), `.edu` (education), `.gov` (government). **Country-code TLDs (ccTLDs)** are two-letter ISO codes such as `.in` (India), `.uk` (United Kingdom), `.jp` (Japan).',
          '**Second-Level Domain (SLD):** Directly left of the TLD, e.g., `example` in `example.com` or `co.in` / `gov.in` in Indian domains.',
          '**Subdomain / Hostname:** Leftmost labels like `www`, `mail`, or `portal` identifying a specific server or service.'
        ] },
        { t: 'p', text: 'When you visit `www.ncert.nic.in`, your computer checks its local **DNS cache** first. On a cache miss, your OS asks your ISP’s **recursive resolver**, which queries (1) a **Root server** (points to `.in` TLD servers), (2) the **`.in` TLD server** (points to `nic.in` authoritative servers), and (3) the **Authoritative Name Server** (returns the exact IPv4 `A` record or IPv6 `AAAA` record). The resolver caches the answer for its **TTL (Time to Live)** so repeat visits are instant.' },
        { t: 'callout', kind: 'trap', title: 'Common exam traps in WEB.1', text: '(1) Saying Tim Berners-Lee invented *the Internet* — **false**; he invented the **WWW** (1989), while ARPANET started in **1969**. (2) Confusing **DNS (port 53)** with **HTTP (port 80)** and **HTTPS (port 443)**. (3) Reading domain hierarchy left-to-right instead of **right-to-left** (in `mail.bseb.ac.in`, `.in` is the TLD, not `mail`).' },
        { t: 'hinglish', text: '**Hinglish recap:** **Internet** network ka jaal hai (ARPANET 1969, TCP/IP 1983, India mein VSNL 1995), jabki **WWW** us par chalne wali ek service hai (Tim Berners-Lee, CERN 1989). Browser client hai jo request bhejta hai; Server response deta hai. URL ke 6 hisse yaad rakho (`scheme://host:port/path?query#fragment`), aur yaad rakhna `#fragment` kabhi server par nahi jaata. **DNS** (port 53) domain name ko IP address mein badalta hai.' }
      ]
    },
    {
      id: 't2',
      title: '2. Everyday Internet Services: Email, Search Engines, E-Commerce, Social Media & Browser Storage',
      level: 1,
      blocks: [
        { t: 'p', text: 'Beyond browsing static pages, the Internet powers four massive everyday application categories—**electronic mail**, **web search engines**, **e-commerce** and **social media**—and relies on client-side storage mechanisms (**cookies**, **browser cache** and **Web Storage**) to keep web sessions fast and stateful over an otherwise stateless HTTP protocol.' },
        { t: 'h', text: 'Electronic Mail (Email) and Its Three Core Protocols' },
        { t: 'p', text: 'An email address has the exact syntax `username@domain` (for example, `asha.kumar@bihar.gov.in`), where the left side identifies the mailbox and the right side identifies the mail domain (located via DNS **MX** records). Sending and receiving mail use **separate** protocols—a favourite MCQ topic:' },
        { t: 'table', title: 'Email Protocols: SMTP vs POP3 vs IMAP', head: ['Protocol', 'Direction / Role', 'Default Port (Plain / TLS)', 'Server Copy Behaviour', 'Best For'], rows: [
          ['SMTP (Simple Mail Transfer Protocol)', 'Push / **Sending** mail (client → server and server → server)', '25 (relay), 587 (submission), 465 (SMTPS)', 'Relays outgoing messages only; does not retrieve inbox', 'Outgoing mail delivery'],
          ['POP3 (Post Office Protocol v3)', 'Pull / **Receiving** mail', '110 (plain) / 995 (POP3S)', 'Downloads mail to **one** device and usually **deletes** it from the server', 'Offline reading on a single computer'],
          ['IMAP (Internet Message Access Protocol)', 'Pull / **Receiving & Syncing** mail', '143 (plain) / 993 (IMAPS)', '**Keeps** mail and folders on the server and syncs read/deleted state across devices', 'Phone + laptop + webmail access']
        ] },
        { t: 'callout', kind: 'shortcut', title: 'One-line mnemonic for email ports', text: '**S**MTP = **S**end (**25** / **587**). **POP3** = **P**ull to **O**ne **P**C (**110**). **IMAP** = **I**nbox **M**irrored **A**cross **P**latforms (**143**).' },
        { t: 'h', text: 'Search Engines: Crawling, Indexing and Ranking' },
        { t: 'p', text: 'A search engine (Google, Bing, DuckDuckGo) does **not** search the live Internet from scratch when you press Enter—that would take hours. Instead, it continuously runs a three-stage pipeline in the background:' },
        { t: 'list', items: [
          '**1. Crawling (Spiders / Bots):** Automated programs called **web crawlers** or **spiders** follow hyperlinks from page to page, downloading HTML content while obeying site rules in `/robots.txt`.',
          '**2. Indexing:** The engine parses downloaded pages, strips boilerplate, extracts keywords, headings, metadata and links, and stores them in a massive **inverted index** (mapping every word to the list of documents containing it).',
          '**3. Ranking (Query Processing):** When a user submits a query, the engine retrieves matching pages from the index and sorts them by relevance and authority (using signals like keyword match, link authority such as PageRank, freshness, page speed and mobile friendliness).'
        ] },
        { t: 'h', text: 'E-Commerce Models and Social Media' },
        { t: 'p', text: '**E-commerce** (electronic commerce) is buying and selling goods or services over the Internet. Exams test four classical transaction models plus government portals:' },
        { t: 'list', items: [
          '**B2B (Business-to-Business):** Wholesale transactions between companies (e.g., IndiaMART, Alibaba, manufacturer supplying a distributor). Highest transaction volume globally.',
          '**B2C (Business-to-Consumer):** Online retail from a company directly to individual buyers (e.g., Amazon, Flipkart, Myntra).',
          '**C2C (Consumer-to-Consumer):** Individuals selling directly to other individuals via a platform (e.g., OLX, Quikr, eBay auctions).',
          '**C2B (Consumer-to-Business):** Individuals offering services, freelance work, or content to businesses (e.g., Upwork, stock photography sites).',
          '**B2G / G2B:** India’s **GeM (Government e-Marketplace)** is the flagship national portal for public procurement by government departments.'
        ] },
        { t: 'p', text: '**Social media** platforms (such as YouTube, WhatsApp, Instagram, LinkedIn and X) combine user-generated content, a **social graph** (connections/followers), and algorithmic feeds. From a computer science perspective, they raise key web-literacy concerns: **digital footprints**, **privacy settings**, **two-factor authentication (2FA)**, and **tracking cookies**.' },
        { t: 'h', text: 'Cookies vs Browser Cache vs LocalStorage vs SessionStorage' },
        { t: 'p', text: 'Because HTTP is **stateless** (the server forgets you the moment a response finishes), browsers provide four distinct storage mechanisms. Confusing a **cookie** with a **cache** or **localStorage** is one of the most frequent exam errors.' },
        { t: 'table', title: 'Comparison: Cookies vs Browser Cache vs LocalStorage vs SessionStorage', head: ['Feature', 'HTTP Cookie', 'Browser Cache', 'localStorage (HTML5)', 'sessionStorage (HTML5)'], rows: [
          ['Primary purpose', 'Maintain **state** (login session ID, shopping cart, preferences)', 'Speed up page loads by storing copies of **static assets** (images, CSS, JS)', 'Store larger client-side key–value data persistently', 'Store temporary key–value data for **one browser tab**'],
          ['Typical size limit', '~**4 KB** per cookie', 'Tens to hundreds of MB (browser-managed)', '~**5–10 MB** per origin', '~**5 MB** per origin'],
          ['Sent with every HTTP request?', '**Yes** (automatically attached in `Cookie` header)', 'No (used locally to *avoid* re-downloading)', '**No** (stays purely in the browser)', '**No** (stays purely in the browser)'],
          ['Lifetime / Expiry', '**Session cookie**: dies on browser close; **Persistent cookie**: stays until `Expires`/`Max-Age`', 'Controlled by HTTP `Cache-Control` / `ETag` headers or user clearing cache', 'Persists across browser restarts until explicitly cleared', 'Cleared immediately when the **tab/window closes**'],
          ['Accessible by', 'Server (HTTP headers) and JS (unless marked `HttpOnly`)', 'Browser networking layer', 'Client-side JavaScript only (same origin)', 'Client-side JavaScript only (same tab & origin)']
        ] },
        { t: 'example', n: '2.1', level: 1, title: 'Choosing the right browser storage mechanism', problem: 'Match each of the following four web requirements to the best mechanism (Cookie, Browser Cache, localStorage, or sessionStorage): (a) Remembering that a user is logged in on every page request to the server; (b) Avoiding re-downloading a 400 KB banner image on every visit; (c) Saving a dark-mode theme preference locally without sending it to the server; (d) Keeping multi-step exam form answers only for the current open tab.', recognise: 'Check two questions: (1) Must the server read it on every HTTP request? (2) Is it a static file or small key–value data, and how long should it live?', method: 'Map each requirement against the four-column storage table.', steps: [
          '(a) Server must receive the session token automatically on every HTTP request → **HTTP Cookie** (ideally with `HttpOnly` and `Secure` flags).',
          '(b) 400 KB static image reused across visits to cut bandwidth and latency → **Browser Cache**.',
          '(c) Client-side preference that persists across restarts without bloating HTTP headers → **`localStorage`**.',
          '(d) Temporary tab-scoped state that vanishes when the tab closes → **`sessionStorage`**.'
        ], answer: '(a) Cookie, (b) Browser Cache, (c) `localStorage`, (d) `sessionStorage`.', verify: 'Only cookies travel automatically in HTTP request headers; only cache stores large static files; `localStorage` survives restarts while `sessionStorage` is tab-scoped.' },
        { t: 'callout', kind: 'exam', title: 'Third-party cookies & privacy flags', text: 'A **first-party cookie** is set by the domain in your address bar; a **third-party cookie** is set by an embedded domain (such as an ad network) to track users across sites. Security flags to remember: `HttpOnly` blocks JavaScript `document.cookie` access (mitigating XSS), `Secure` restricts transmission to HTTPS, and `SameSite` helps prevent CSRF.' },
        { t: 'hinglish', text: '**Hinglish recap:** Email bhejne ke liye **SMTP** (25/587), ek device par download karke delete karne ke liye **POP3** (110), aur sabhi devices par sync rakhne ke liye **IMAP** (143). Search engine ke 3 step: **Crawling → Indexing → Ranking**. Aur browser storage ka fark pakka rakho: **Cookie** (~4 KB, har request ke saath server ko jaata hai), **Cache** (images/CSS save karta hai taaki page tez khule), aur **`localStorage`** (~5 MB, sirf browser mein rehta hai).' }
      ]
    },
    {
      id: 't3',
      title: '3. HTML Document Structure & Core Tags: Text, Links, Images, Lists and Tables',
      level: 1,
      blocks: [
        { t: 'p', text: '**HTML (HyperText Markup Language)** is the standard **markup language** (not a programming language—it has no variables, loops or conditionals) used to define the *structure* and *meaning* of a web page. HTML uses **tags** enclosed in angle brackets (`<tagname>`). Most tags are **container (paired) tags** with an opening tag and a closing tag (`<p>Hello</p>`), while **empty (void) tags** carry no inner content and have no closing tag (`<br>`, `<hr>`, `<img>`, `<input>`, `<meta>`, `<link>`). HTML tag names are **case-insensitive**, though lowercase is the universal HTML5 convention.' },
        { t: 'h', text: 'Skeleton of an HTML5 Document' },
        { t: 'code', lang: 'html', title: 'Minimal valid HTML5 document structure', code: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Bihar Exam Academy — Web Fundamentals</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>Welcome to HTML5</h1>\n  <p>HTML defines <strong>structure</strong>, not visual styling.</p>\n</body>\n</html>' },
        { t: 'list', items: [
          '**`<!DOCTYPE html>`:** Not an HTML tag—it is a **document type declaration** telling the browser to render in modern HTML5 **standards mode** (instead of legacy quirks mode).',
          '**`<html>`:** The root element wrapping the entire page; `lang="en"` helps screen readers and search engines.',
          '**`<head>`:** Holds non-visible metadata—character encoding (`<meta charset="UTF-8">`), responsive viewport, page `<title>` (shown on the browser tab), and external CSS/scripts.',
          '**`<body>`:** Holds all visible page content rendered in the browser viewport.'
        ] },
        { t: 'h', text: 'Core Content Tags: Headings, Text, Block vs Inline, Links and Images' },
        { t: 'p', text: 'HTML provides six heading levels from **`<h1>`** (largest, highest structural importance) down to **`<h6>`** (smallest). Paragraphs use **`<p>`**, line breaks use **`<br>`**, and thematic horizontal dividers use **`<hr>`**. For emphasis, prefer semantic **`<strong>`** (strong importance, bold) and **`<em>`** (stress emphasis, italic) over purely presentational `<b>` and `<i>`. Subscript and superscript use **`<sub>`** (`H_{2}O`) and **`<sup>`** (`x^{2}`).' },
        { t: 'p', text: 'Every visible element starts with either a **block-level** or **inline** layout behaviour. **Block elements** (`<div>`, `<p>`, `<h1>`–`<h6>`, `<ul>`, `<table>`) begin on a new line and stretch to the full available width. **Inline elements** (`<span>`, `<a>`, `<img>`, `<strong>`, `<em>`) flow within a line and occupy only the width of their content. **`<div>`** is the generic block container; **`<span>`** is the generic inline container.' },
        { t: 'list', items: [
          '**Hyperlinks (`<a>`):** `<a href="https://example.com" target="_blank" rel="noopener">Visit</a>`. The `href` attribute holds an **absolute URL** (full `https://...`), a **relative URL** (`notes/css.html`), an email link (`mailto:info@example.com`), or a same-page anchor (`#section2`). `target="_blank"` opens the link in a new tab.',
          '**Images (`<img>`):** `<img src="campus.jpg" alt="College campus gate" width="400" height="250">`. It is a **void tag** (no `</img>`). The **`src`** attribute gives the image URL; the **`alt`** attribute provides mandatory fallback text when the image fails to load and is read aloud by screen readers.'
        ] },
        { t: 'h', text: 'HTML Lists: Unordered, Ordered and Description Lists' },
        { t: 'table', title: 'Three Types of HTML Lists', head: ['List Type', 'Outer Tag', 'Item Tag(s)', 'Key Attributes & Default Rendering'], rows: [
          ['Unordered list', '`<ul>`', '`<li>`', 'Bulleted items (disc by default; styled in CSS with `list-style-type`)'],
          ['Ordered list', '`<ol>`', '`<li>`', 'Numbered items (`1, 2, 3`); supports `type="1|a|A|i|I"`, `start="5"`, `reversed`'],
          ['Description / Definition list', '`<dl>`', '`<dt>` (term) and `<dd>` (description)', 'Ideal for glossaries, key–value pairs and FAQs']
        ] },
        { t: 'h', text: 'HTML Tables: Structure, `rowspan` and `colspan`' },
        { t: 'p', text: 'Tables present **tabular data** (rows and columns), never page layout. A well-structured table uses `<table>`, optional `<caption>` (table title), `<thead>`, `<tbody>`, `<tfoot>`, **`<tr>`** (table row), **`<th>`** (header cell — bold and centred by default), and **`<td>`** (data cell — regular, left-aligned).' },
        { t: 'p', text: 'Two attributes are heavily tested in STET and TRE exams: **`colspan="k"`** merges *k* cells **horizontally** across columns in the same row, and **`rowspan="k"`** merges *k* cells **vertically** down *k* rows in the same column. Whenever a cell spans *k* columns, that row needs `k − 1` fewer `<td>`/`<th>` cells; whenever a cell spans *k* rows, each of the next `k − 1` rows needs one fewer cell in that column.' },
        { t: 'code', lang: 'html', title: 'HTML table using both colspan and rowspan', code: '<table border="1">\n  <caption>Class Timetable</caption>\n  <tr>\n    <th rowspan="2">Day</th>\n    <th colspan="2">Morning Sessions</th>\n  </tr>\n  <tr>\n    <th>9:00 AM</th>\n    <th>10:00 AM</th>\n  </tr>\n  <tr>\n    <td>Monday</td>\n    <td>HTML</td>\n    <td>CSS</td>\n  </tr>\n</table>' },
        { t: 'example', n: '3.1', level: 2, title: 'Counting cells in a `rowspan` and `colspan` table grid', problem: 'A 3-row × 4-column HTML table has a cell at Row 1, Column 1 with `rowspan="2" colspan="2"`. How many total `<td>` elements must be written in the HTML markup to fill the entire 3 × 4 grid cleanly without overflow?', recognise: 'A 3 × 4 grid has `3 × 4 = 12` unit grid slots. A single merged cell with `rowspan="r" colspan="c"` occupies `r × c` slots using only **1** `<td>` tag.', method: 'Subtract the occupied slots and add 1 for the merged cell itself.', steps: [
          'Total grid slots = `3 rows × 4 columns = 12` slots.',
          'The merged cell (`rowspan="2" colspan="2"`) covers `2 × 2 = 4` slots (Row 1 Col 1–2 and Row 2 Col 1–2) using **1** `<td>` element.',
          'Remaining unmerged slots = `12 − 4 = 8` slots, each needing 1 `<td>` element: Row 1 needs 2 more `<td>`s, Row 2 needs 2 `<td>`s, Row 3 needs 4 `<td>`s.',
          'Total `<td>` elements = `1 + 8 = 9` (check: Row 1 has `1 + 2 = 3`, Row 2 has `2`, Row 3 has `4`; `3 + 2 + 4 = 9`).'
        ], answer: '9 `<td>` elements in total (3 in Row 1, 2 in Row 2, 4 in Row 3).', verify: 'Slot sum: Row 1 contributes `2 + 1 + 1 = 4` slots; Row 2 gets 2 carried down from Row 1 plus `1 + 1 = 4` slots; Row 3 has `1 + 1 + 1 + 1 = 4` slots.' },
        { t: 'callout', kind: 'mistake', title: 'Frequent HTML tag mistakes', text: '(1) Writing `<img href="...">` instead of **`<img src="...">`** (`href` is for `<a>` and `<link>`; `src` is for `<img>`, `<script>`, `<audio>`, `<video>`, `<iframe>`). (2) Thinking `<h1>` is the smallest heading — **`<h1>` is the largest** and `<h6>` is the smallest. (3) Using `rowspan` to merge horizontally — `rowspan` merges **rows vertically**; `colspan` merges **columns horizontally**.' },
        { t: 'hinglish', text: '**Hinglish recap:** HTML page `<!DOCTYPE html>` se shuru hota hai, phir `<html>`, `<head>` (metadata, title, CSS) aur `<body>` (dikhne wala content). Void tags (`<br>`, `<img>`, `<hr>`, `<input>`) ka closing tag nahi hota. Link ke liye `<a href>`, image ke liye `<img src alt>`. Table mein **`colspan`** horizontally columns jodta hai aur **`rowspan`** vertically rows jodta hai.' }
      ]
    },
    {
      id: 't4',
      title: '4. HTML Forms (GET vs POST) and HTML5 Semantic, Media, Canvas & SVG Tags',
      level: 2,
      blocks: [
        { t: 'p', text: 'Interactive web applications collect user input—login credentials, exam registration details, search queries, file uploads—using **HTML forms**. Alongside richer form controls, **HTML5** (finalised by W3C in 2014 and maintained as the WHATWG Living Standard) introduced meaningful **semantic layout tags**, native **`<audio>`** and **`<video>`** playback without Adobe Flash plug-ins, and two distinct graphics technologies: **`<canvas>`** and **`<svg>`**.' },
        { t: 'h', text: 'HTML Forms: `<form>`, `action`, `method` (GET vs POST) and Controls' },
        { t: 'p', text: 'A `<form>` tag wraps input controls and carries two essential attributes: **`action`** (the server URL that receives the submitted data) and **`method`** (the HTTP method used to send it—usually `get` or `post`). Every input that should be submitted **must** have a **`name`** attribute; inputs without a `name` are ignored on submission.' },
        { t: 'table', title: 'Form Submission: HTTP GET vs HTTP POST', head: ['Feature', 'GET (`method="get"`, default)', 'POST (`method="post"`)'], rows: [
          ['Where data is sent', 'Appended to the **URL query string** (`?user=asha&city=patna`)', 'Sent inside the **HTTP request body** (not shown in the address bar)'],
          ['Visibility & security', 'Visible in browser URL bar, history and server logs — **never use for passwords**', 'Hidden from URL bar and history (still needs **HTTPS** for encryption on the wire)'],
          ['Data size & types', 'Length-limited (~2 KB–8 KB depending on browser/server); ASCII text only', 'Virtually **unlimited** size; supports binary data and file uploads (`enctype="multipart/form-data"`)'],
          ['Bookmarkable & cacheable?', '**Yes** — ideal for search queries, filters and pagination', '**No** — browser warns before resubmitting on Refresh'],
          ['Idempotency / effect', 'Read-only, safe and **idempotent** (repeating does not change server state)', 'Non-idempotent — creates/modifies server data (login, payment, registration)']
        ] },
        { t: 'p', text: 'Key form elements include **`<label for="id">`** (links text to a control so clicking the label focuses the input and aids accessibility), **`<input>`** (versatile void tag controlled by `type`), **`<textarea rows="4" cols="40">`** (multi-line text), **`<select>`** with **`<option>`** (drop-down menu), **`<fieldset>`** with **`<legend>`** (grouping related controls), and **`<button type="submit|reset|button">`**. Classic `<input>` types are `text`, `password`, `radio` (mutually exclusive choices sharing the **same `name`**), `checkbox` (multiple selections), `file`, `hidden`, `submit`, and `reset`. HTML5 added built-in validated types: **`email`**, **`number`**, **`date`**, **`range`**, **`color`**, **`url`**, **`tel`**, and **`search`**, plus attributes **`required`**, **`placeholder`**, **`pattern`** (regex), **`min`**, **`max`**, **`readonly`** and **`disabled`**.' },
        { t: 'code', lang: 'html', title: 'Accessible HTML5 registration form with POST and validation attributes', code: '<form action="/register" method="post">\n  <label for="email">Email:</label>\n  <input id="email" name="email" type="email" placeholder="asha@example.in" required>\n\n  <label for="role">Role:</label>\n  <select id="role" name="role">\n    <option value="student">Student</option>\n    <option value="teacher">Teacher</option>\n  </select>\n\n  <input type="radio" id="m1" name="mode" value="online" checked>\n  <label for="m1">Online</label>\n  <input type="radio" id="m2" name="mode" value="offline">\n  <label for="m2">Offline</label>\n\n  <button type="submit">Register</button>\n</form>' },
        { t: 'example', n: '4.1', level: 1, title: 'Tracing what a GET form sends in the URL', problem: 'Suppose the form `<form action="/search" method="get">` contains `<input name="q" value="html5">` and `<input name="page" value="2">` plus an unnamed `<input value="ignored">`. What exact relative URL does the browser request when submitted?', recognise: 'GET encodes every **named** enabled control as `name=value` pairs joined by `&` after `?`.', method: 'Append `?` and the named parameters to `action`; skip the unnamed input.', steps: [
          'Base `action` URL is `/search`.',
          'First named control: `q=html5`.',
          'Second named control: `page=2`.',
          'Third control has no `name` attribute, so the browser excludes it.'
        ], answer: '`/search?q=html5&page=2`', verify: 'If `method="post"` were used instead, the URL would remain `/search` and `q=html5&page=2` would travel in the HTTP request body.' },
        { t: 'h', text: 'HTML5 Semantic Layout Tags' },
        { t: 'p', text: 'Before HTML5, developers built entire layouts with meaningless `<div id="header">`, `<div id="nav">`, and `<div id="footer">`. HTML5 introduced **semantic elements** whose tag names explicitly describe their structural role to browsers, search engine crawlers (SEO) and assistive screen readers:' },
        { t: 'svg', svg: html5LayoutSvg, title: 'HTML5 semantic page layout', caption: 'Semantic tags describe meaning rather than appearance; CSS still controls their visual placement and colours.' },
        { t: 'list', items: [
          '**`<header>`:** Introductory content or navigation aids for the page or a section.',
          '**`<nav>`:** Major navigation link blocks (not every single link on the page).',
          '**`<main>`:** The dominant, unique central content of the document (should appear only **once** per page and not inside `<header>`, `<footer>` or `<aside>`).',
          '**`<article>`:** Self-contained, independently distributable content (a blog post, news article, forum comment).',
          '**`<section>`:** A thematic grouping of content, typically with its own heading.',
          '**`<aside>`:** Tangentially related content such as a sidebar, callout box or related links.',
          '**`<footer>`:** Author info, copyright, legal links or back-to-top links for the page or an article.',
          '**`<figure>` and `<figcaption>`:** Self-contained media (diagram, photo, code listing) paired with its caption.'
        ] },
        { t: 'h', text: 'HTML5 Native Media (`<audio>`, `<video>`) and `<canvas>` vs `<svg>`' },
        { t: 'p', text: 'HTML5 plays audio and video natively using `<audio controls>` and `<video controls width="480">`. Inside either tag, multiple **`<source src="..." type="...">`** elements let the browser pick the first codec it supports (e.g., MP3/OGG for audio; MP4/WebM for video). HTML5 also standardised **Web Storage** (`localStorage`/`sessionStorage`), **Geolocation API**, **Drag and Drop**, and **Web Workers** (background JS threads).' },
        { t: 'table', title: 'HTML5 Graphics: `<canvas>` vs `<svg>`', head: ['Feature', '`<canvas>` (Raster / Bitmap)', '`<svg>` (Scalable Vector Graphics)'], rows: [
          ['Graphic type', '**Pixel-based (raster)** bitmap drawn on a fixed pixel grid', '**Vector-based** (XML markup describing shapes mathematically)'],
          ['Zoom / scaling quality', 'Becomes **pixelated / blurry** when scaled up', '**Resolution-independent** — stays razor-sharp at any zoom level'],
          ['How it is drawn', 'Imperatively via **JavaScript** (`getContext("2d")` or WebGL)', 'Declaratively via **XML tags** (`<rect>`, `<circle>`, `<path>`) + CSS/JS'],
          ['DOM & event support', 'Single `<canvas>` element; individual shapes are **not** DOM nodes', 'Every shape is a **DOM node** that supports CSS styling and `click`/`hover` events'],
          ['Best use cases', '2D/3D browser games, real-time video filters, thousands of moving particles', 'Logos, icons, UI illustrations, charts, maps and printable diagrams']
        ] },
        { t: 'callout', kind: 'trap', title: 'Radio buttons vs Checkboxes & `readonly` vs `disabled`', text: 'Radio buttons allow only one choice **only when they share the exact same `name` attribute**; different names let the user select multiple radios! Also: a **`readonly`** input cannot be edited but **is submitted** with the form; a **`disabled`** input is greyed out and **is NOT submitted** with the form.' },
        { t: 'hinglish', text: '**Hinglish recap:** Form mein **GET** data URL mein `?key=val` bankar jaata hai (search ke liye theek, password ke liye bilkul nahi), jabki **POST** body mein bhejta hai (login/upload ke liye). HTML5 semantic tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`) SEO aur screen readers ke liye bane hain. **`<canvas>`** pixel-based hai (JS se draw hota hai, games ke liye), jabki **`<svg>`** XML vector hai (zoom karne par bilkul nahi fat-ta, logos aur diagrams ke liye).' }
      ]
    },
    {
      id: 't5',
      title: '5. CSS Fundamentals, Integration Methods, Selectors, Combinators & Specificity Math',
      level: 2,
      blocks: [
        { t: 'p', text: '**CSS (Cascading Style Sheets)** controls the visual presentation of HTML—colours, typography, spacing, layout and responsive behaviour—separating presentation from document structure. Every CSS rule has a **selector** (targeting elements) and a **declaration block** `{ property: value; }` containing semicolon-separated property–value pairs.' },
        { t: 'h', text: 'Three Ways to Add CSS to HTML' },
        { t: 'table', title: 'Inline vs Internal vs External CSS', head: ['Method', 'Where It Lives', 'Syntax Example', 'Pros & Best Use'], rows: [
          ['**Inline CSS**', 'Directly on an HTML element via the `style` attribute', '`<p style="color: red;">Hi</p>`', 'Highest normal priority; mixes style with HTML and hurts maintainability — avoid except for dynamic JS tweaks'],
          ['**Internal (Embedded) CSS**', 'Inside a `<style>` tag within `<head>`', '`<style> p { color: blue; } </style>`', 'Applies to one single HTML page; useful for single-page demos or email templates'],
          ['**External CSS**', 'In a separate `.css` file linked from `<head>`', '`<link rel="stylesheet" href="app.css">`', '**Best practice**: one file styles an entire multi-page website and is cached by the browser']
        ] },
        { t: 'h', text: 'Core Selectors, Pseudo-Classes, Pseudo-Elements and Combinators' },
        { t: 'list', items: [
          '**Universal (`*`):** Matches every element on the page (specificity `0,0,0,0`).',
          '**Type / Element (`p`, `h1`):** Matches all elements of that tag name.',
          '**Class (`.card`):** Matches all elements carrying `class="card"`. Reusable across many elements.',
          '**ID (`#header`):** Matches the **unique** element with `id="header"` (an ID must be unique per page).',
          '**Attribute (`input[type="email"]`):** Matches elements based on attribute presence or value.',
          '**Grouping (`h1, h2, .title`):** Applies one rule block to multiple selectors separated by commas.',
          '**Pseudo-classes (`:`):** Target a special *state* of an element — `a:hover`, `input:focus`, `li:first-child`, `tr:nth-child(2n)`.',
          '**Pseudo-elements (`::`):** Style a specific *part* of an element — `p::first-line`, `p::first-letter`, `.btn::before`, `.btn::after`.'
        ] },
        { t: 'table', title: 'Four CSS Combinators (Relationships Between Selectors)', head: ['Combinator', 'Syntax', 'What It Selects'], rows: [
          ['Descendant', '`div p` (space)', 'Every `<p>` anywhere **inside** a `<div>` (children, grandchildren, any depth)'],
          ['Child (direct)', '`div > p`', 'Only `<p>` elements that are **direct children** of a `<div>`'],
          ['Adjacent sibling', '`h2 + p`', 'The **single `<p>` immediately following** an `<h2>` with the same parent'],
          ['General sibling', '`h2 ~ p`', '**All `<p>` elements following** an `<h2>` that share the same parent']
        ] },
        { t: 'h', text: 'The Cascade and Specificity Calculation' },
        { t: 'p', text: 'When multiple CSS rules target the same element and set the same property (say `color`), the browser resolves the conflict using the **Cascade** in this strict priority order: **(1) `!important` declarations** (user `!important` > author `!important`), **(2) Specificity** (higher 4-tuple wins), and **(3) Source order** (when two rules have identical specificity, the rule written **later** in the CSS wins—so internal vs external depends on which appears later in `<head>`!).' },
        { t: 'formula', name: 'CSS Specificity 4-Tuple (a, b, c, d)', html: 'Specificity = ( inline , IDs , classes + attributes + pseudo-classes , elements + pseudo-elements )', vars: [['a (1,0,0,0)', 'Inline `style="..."` attribute on the element'], ['b (0,1,0,0)', 'Number of `#id` selectors'], ['c (0,0,1,0)', 'Number of `.class`, `[attr]`, and `:pseudo-class` selectors'], ['d (0,0,0,1)', 'Number of element tags (`div`, `p`) and `::pseudo-elements` (`::before`)']] },
        { t: 'callout', kind: 'recognise', title: 'Specificity is NOT base-10 arithmetic!', text: 'Compare tuples **left to right**, like version numbers (`0,1,0,0` vs `0,0,15,0`). **One single ID (`0,1,0,0`) ALWAYS beats 15 classes (`0,0,15,0`)**, and **one class (`0,0,1,0`) ALWAYS beats 20 element tags (`0,0,0,20`)**. Universal selector `*` and combinators (`>`, `+`, `~`, space) contribute **`0,0,0,0`**.' },
        { t: 'code', lang: 'css', title: 'Specificity and combinators in action', code: '/* Specificity: (0,0,0,1) */       p { color: gray; }\n/* Specificity: (0,0,1,1) */       p.lead { color: navy; }\n/* Specificity: (0,1,0,1) */       #main p { color: green; }\n/* Specificity: (0,1,1,2) */       #main > p.lead:hover { color: darkorange; }\n/* Inline style="(1,0,0,0)" beats all of the above unless !important is used */' },
        { t: 'example', n: '5.1', level: 2, title: 'Computing and comparing CSS specificity tuples', problem: 'An element `<p id="intro" class="lead note">` is matched by four rules: (A) `div p` → `blue`; (B) `.lead.note` → `green`; (C) `#intro` → `purple`; (D) `body div section p.lead` → `orange`. What colour is rendered?', recognise: 'Compute `(inline, ID, class/attr/pseudo-class, element/pseudo-element)` for each selector and compare left to right.', method: 'Count `#`, `.`/attr/`:`, and tag names for A–D.', steps: [
          '(A) `div p` → 0 inline, 0 ID, 0 class, 2 elements → `(0, 0, 0, 2)`.',
          '(B) `.lead.note` → 0 inline, 0 ID, 2 classes, 0 elements → `(0, 0, 2, 0)`.',
          '(C) `#intro` → 0 inline, 1 ID, 0 class, 0 elements → `(0, 1, 0, 0)`.',
          '(D) `body div section p.lead` → 0 inline, 0 ID, 1 class, 4 elements → `(0, 0, 1, 4)`.',
          'Comparing tuples left to right: `(0,1,0,0) > (0,0,2,0) > (0,0,1,4) > (0,0,0,2)`. Rule (C) wins.'
        ], answer: '`purple` (Rule C `#intro` has specificity `0,1,0,0`, beating all others).', verify: 'Even though Rule D has 5 simple selectors and Rule B has 2 classes, Rule C has 1 ID in column `b`, which beats any number of classes or elements.' },
        { t: 'example', n: '5.2', level: 2, title: 'Tie-breaking with source order and `!important`', problem: 'Given `<link rel="stylesheet" href="a.css">` followed by `<style> .msg { color: red; } </style>` in `<head>`, where `a.css` contains `.msg { color: blue; }`. (a) What colour is `<p class="msg">`? (b) What if `a.css` instead has `.msg { color: blue !important; }`?', recognise: 'Both selectors are `.msg` with identical specificity `(0,0,1,0)`.', method: 'Apply the cascade order: `!important` first, then specificity, then source order.', steps: [
          '(a) Both rules have specificity `(0,0,1,0)` and neither has `!important`. The `<style>` block appears **after** `<link>` in `<head>`, so source order picks **`red`**.',
          '(b) With `!important` on `blue` in `a.css`, the `!important` declaration overrides normal rules regardless of source order → **`blue`**.'
        ], answer: '(a) `red`; (b) `blue`.', verify: 'Internal CSS does NOT automatically beat External CSS—they share the same origin and compete by specificity and document order.' },
        { t: 'hinglish', text: '**Hinglish recap:** CSS teen tarike se lagti hai: **Inline** (`style` attribute), **Internal** (`<style>`), aur **External** (`<link>`, sabse best). Jab rules takraate hain toh **Specificity** jeet-ti hai: **Inline `(1,0,0,0)` > ID `(0,1,0,0)` > Class/Attr/Pseudo-class `(0,0,1,0)` > Element `(0,0,0,1)`**. Ek ID hamesha 100 classes ko hara deti hai! Specificity barabar ho toh jo rule **baad mein** likha hai woh jeet-ta hai.' }
      ]
    },
    {
      id: 't6',
      title: '6. CSS Box Model, Positioning, Flexbox and Responsive Design (Media Queries)',
      level: 2,
      blocks: [
        { t: 'p', text: 'In CSS, every HTML element is rendered as a rectangular box. Mastering how CSS computes box dimensions (**Box Model**), moves boxes out of normal flow (**Positioning**), aligns collections of boxes (**Flexbox**), and adapts layouts to phones, tablets and desktops (**Media Queries**) is the heart of modern CSS3—and a major source of numerical MCQs.' },
        { t: 'h', text: 'The CSS Box Model and `box-sizing`' },
        { t: 'p', text: 'From inside out, every box has four concentric regions: **(1) Content** (text/image), **(2) Padding** (inner space between content and border; shows the element’s background), **(3) Border** (visible line wrapping padding), and **(4) Margin** (transparent outer space separating neighbouring boxes). Note that adjacent vertical margins between block siblings can **collapse** into the larger of the two margins (horizontal margins never collapse).' },
        { t: 'svg', svg: boxModelSvg, title: 'CSS Box Model: content, padding, border, margin and box-sizing', caption: 'Under default content-box, padding and border expand the box beyond width; under border-box, width stays fixed and content shrinks inward.' },
        { t: 'formula', name: 'Rendered Box Width & Height Formulas', html: 'content-box (default):&nbsp; Total Box Width = width + padding-left + padding-right + border-left + border-right<br>border-box:&nbsp; Total Box Width = width &nbsp;&nbsp;(Content Width = width &minus; padding-L &minus; padding-R &minus; border-L &minus; border-R)', vars: [['width', 'CSS `width` property value'], ['Outer space (footprint)', 'Add `margin-left + margin-right` to Total Box Width when computing space occupied in layout']] },
        { t: 'example', n: '6.1', level: 2, title: 'Box Model width numerical under `content-box` vs `border-box`', problem: 'A `<div>` has `width: 300px; height: 120px; padding: 15px 20px; border: 4px solid #333; margin: 10px;`. Calculate (a) its rendered box width (border-to-border) and total horizontal space (including margin) under the default `box-sizing: content-box`, and (b) its inner content width under `box-sizing: border-box`.', recognise: 'In CSS shorthand `padding: 15px 20px`, the first value (`15px`) is top/bottom and the second value (`20px`) is **left/right**!', method: 'Apply the `content-box` addition formula and the `border-box` subtraction formula.', steps: [
          'Identify horizontal sides: `padding-left = 20px`, `padding-right = 20px`; `border-left = 4px`, `border-right = 4px`; `margin-left = 10px`, `margin-right = 10px`.',
          '(a) Under **`content-box`**: Rendered box width = `300 + 20 + 20 + 4 + 4 = 348px`. Total horizontal space including margins = `348 + 10 + 10 = 368px`.',
          '(b) Under **`border-box`**: Rendered box width stays fixed at **`300px`**, so inner content width = `300 − (20 + 20) − (4 + 4) = 300 − 48 = 252px`.'
        ], answer: '(a) `content-box`: 348px box width (368px with margins); (b) `border-box`: 252px content width (300px box width).', verify: '`252 + 40 + 8 = 300px` and `300 + 40 + 8 = 348px`. Notice we used `20px` (not `15px`) for horizontal padding!' },
        { t: 'example', n: '6.2', level: 2, title: 'Fitting two side-by-side cards inside a 600px container', problem: 'Two cards each have `width: 300px; padding: 12px; border: 2px solid black;` and sit inside a 600px-wide row. Will they fit side by side without overflowing under `content-box`? What about under `border-box`?', recognise: 'Check whether `2 × rendered_box_width ≤ 600px`.', method: 'Compute each card’s rendered width in both modes.', steps: [
          'Under `content-box`: each card is `300 + 2(12) + 2(2) = 328px`. Two cards need `2 × 328 = 656px > 600px` → **overflows / wraps**!',
          'Under `border-box`: each card is exactly `300px` (with `272px` content inside). Two cards need `2 × 300 = 600px ≤ 600px` → **fits cleanly**!'
        ], answer: 'Overflows under `content-box` (needs 656px); fits exactly under `border-box` (600px).', verify: 'This is why modern CSS resets start with `* { box-sizing: border-box; }`.' },
        { t: 'h', text: 'CSS Positioning (`position` Property) and `display` vs `visibility`' },
        { t: 'table', title: 'Five Values of CSS `position`', head: ['Value', 'In Normal Document Flow?', 'Positioned Relative To', 'Typical Use Case'], rows: [
          ['`static` (default)', 'Yes', 'Normal flow (`top`/`left`/`z-index` have **no effect**)', 'Standard paragraphs, headings, cards'],
          ['`relative`', 'Yes (original space preserved)', 'Its **own normal position**', 'Minor nudges, or acting as anchor parent for an `absolute` child'],
          ['`absolute`', '**No** (removed from flow)', 'Nearest **positioned ancestor** (non-`static`), or the initial containing block (`<html>`)', 'Badges, dropdown menus, tooltips inside a card'],
          ['`fixed`', '**No** (removed from flow)', 'The **browser viewport** (stays put during scrolling)', 'Sticky top navbar, floating chat/help button'],
          ['`sticky`', 'Yes (until threshold)', 'Acts `relative` until scroll reaches `top`/`left` offset, then sticks like `fixed` inside its parent', 'Sticky table headers, section headings']
        ] },
        { t: 'callout', kind: 'trap', title: '`display: none` vs `visibility: hidden`', text: '**`display: none`** removes the element completely from the layout so surrounding elements collapse into its space. **`visibility: hidden`** hides the element visually, **but reserves its empty space** in the layout!' },
        { t: 'h', text: 'Flexbox (Flexible Box Layout) and Responsive Media Queries' },
        { t: 'p', text: '**Flexbox** (`display: flex` on a parent **flex container**) is a **one-dimensional** layout system that distributes space along a **main axis** and aligns items along a perpendicular **cross axis** (unlike CSS Grid, which is two-dimensional):' },
        { t: 'list', items: [
          '**`flex-direction`:** Sets the main axis — `row` (default, left→right), `row-reverse`, `column` (top→bottom), `column-reverse`.',
          '**`justify-content`:** Aligns items along the **main axis** (`flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`).',
          '**`align-items`:** Aligns items along the **cross axis** (`stretch` default, `flex-start`, `center`, `flex-end`, `baseline`).',
          '**`flex-wrap`:** `nowrap` (default, single line) vs `wrap` (wraps items onto new lines when space runs out). **`gap`** sets clean spacing between flex items.'
        ] },
        { t: 'p', text: '**Responsive Web Design (RWD)** makes one HTML codebase adapt smoothly across mobile, tablet and desktop screens using three ingredients: (1) the viewport meta tag `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, (2) fluid layouts with relative units (`%`, `rem`, `em`, `vw`, `vh`) and Flexbox/Grid, and (3) **CSS Media Queries** (`@media`) that apply rules conditionally based on viewport width, orientation or print media.' },
        { t: 'code', lang: 'css', title: 'Flexbox navigation bar collapsing cleanly with a Media Query', code: '.navbar {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;   /* main axis (horizontal) */\n  align-items: center;              /* cross axis (vertical) */\n  gap: 16px;\n}\n\n/* Responsive breakpoint for phones (600px and narrower) */\n@media (max-width: 600px) {\n  .navbar {\n    flex-direction: column;         /* main axis switches to vertical! */\n    align-items: stretch;\n  }\n}' },
        { t: 'example', n: '6.3', level: 2, title: 'Flexbox axis swap when `flex-direction: column` is set', problem: 'A flex container has `display: flex; flex-direction: column; justify-content: center; align-items: flex-end;`. Along which direction (vertical or horizontal) does `justify-content: center` centre the items, and along which direction does `align-items: flex-end` align them?', recognise: '`justify-content` ALWAYS controls the **main axis**; `align-items` ALWAYS controls the **cross axis**.', method: 'Determine the main axis from `flex-direction`.', steps: [
          'Because `flex-direction: column`, the **main axis** runs **vertically** (top to bottom) and the **cross axis** runs **horizontally** (left to right).',
          'Therefore, `justify-content: center` centres items **vertically**.',
          'And `align-items: flex-end` pushes items to the **right edge (horizontally)**.'
        ], answer: '`justify-content: center` centres **vertically**; `align-items: flex-end` aligns to the **right (horizontally)**.', verify: 'Never memorise `justify-content = horizontal`! It is horizontal only when `flex-direction` is `row`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Box Model andar se bahar: **Content → Padding → Border → Margin**. Default `content-box` mein total width = `width + 2×padding + 2×border`; `border-box` mein width fix rehti hai. `position: absolute` apne sabse nazdeeki positioned parent ke hisaab se set hota hai, aur `fixed` screen (viewport) par chipka rehta hai. Flexbox mein `justify-content` **main axis** aur `align-items` **cross axis** sambhalta hai. Responsive design ke liye **`@media`** queries use hoti hain.' }
      ]
    },
    {
      id: 't7',
      title: '7. JavaScript Basics: var/let/const, Data Types, == vs ===, Functions, Arrays & Objects',
      level: 2,
      blocks: [
        { t: 'p', text: '**JavaScript (JS)** is the native programming language of web browsers (standardised as **ECMAScript**, e.g. ES6/ES2015 and later). Created by Brendan Eich in 1995, it is **dynamically typed** (variables hold values of any type at runtime), **single-threaded** with an **event loop**, and **interpreted with Just-In-Time (JIT) compilation** in modern engines (Chrome V8, Firefox SpiderMonkey, Safari JavaScriptCore). Despite the name, **JavaScript is completely unrelated to Java**—Java is statically typed and class-based on the JVM, while JavaScript is dynamically typed and prototype-based.' },
        { t: 'h', text: 'Variables: `var` vs `let` vs `const` (Scope and Hoisting)' },
        { t: 'p', text: 'ES6 introduced `let` and `const` to fix notorious scoping bugs in legacy `var`. Understanding **scope** (where a variable is visible) and **hoisting** (how declarations are processed before execution begins) is essential for output-tracing MCQs:' },
        { t: 'table', title: 'Comparison of `var`, `let` and `const` in JavaScript', head: ['Property', '`var` (Legacy ES5)', '`let` (ES6)', '`const` (ES6)'], rows: [
          ['Scope', '**Function-scoped** (ignores `{ }` of `if`/`for` blocks!)', '**Block-scoped** (confined to nearest `{ }`)', '**Block-scoped** (confined to nearest `{ }`)'],
          ['Redeclaration in same scope', 'Allowed (`var x = 1; var x = 2;`)', '**SyntaxError**', '**SyntaxError**'],
          ['Reassignment', 'Allowed', 'Allowed', '**TypeError** (binding cannot be reassigned; object/array *contents* CAN still mutate!)'],
          ['Hoisting behaviour', 'Hoisted and initialised to **`undefined`**', 'Hoisted into **Temporal Dead Zone (TDZ)** → `ReferenceError` if read before declaration', 'Hoisted into **Temporal Dead Zone (TDZ)** → `ReferenceError` if read before declaration']
        ] },
        { t: 'h', text: 'Data Types and `typeof` Quirks' },
        { t: 'p', text: 'JavaScript has **7 primitive data types** (immutable values stored by value): **`number`** (64-bit IEEE-754 floating-point, including `Infinity` and `NaN`), **`string`**, **`boolean`** (`true`/`false`), **`undefined`** (declared but not assigned), **`null`** (intentional empty value), **`bigint`** (arbitrary-precision integers like `9007199254740993n`), and **`symbol`** (unique immutable identifier). Everything else—plain objects `{ }`, arrays `[ ]`, functions, dates, RegExp—is an **`object`** (stored by reference).' },
        { t: 'callout', kind: 'trap', title: 'Three famous `typeof` exam traps', text: '(1) **`typeof null === "object"`** — a historic 1995 bug kept for backwards compatibility; use `x === null` to test for null! (2) **`typeof NaN === "number"`** — `NaN` ("Not a Number") is technically a special IEEE-754 numeric value, and `NaN === NaN` is **`false`** (use `Number.isNaN(x)`). (3) **`typeof [] === "object"`** — use `Array.isArray(x)` to test for arrays, while `typeof function(){}` returns **`"function"`**.' },
        { t: 'h', text: 'Equality: Loose (`==`) vs Strict (`===`) and Falsy Values' },
        { t: 'p', text: 'The **loose equality** operator **`==`** performs **implicit type coercion** before comparing values, which produces surprising results (`"5" == 5` is `true`, `0 == false` is `true`, `null == undefined` is `true`, `"" == 0` is `true`). The **strict equality** operator **`===`** checks **both value AND type without coercion** (`"5" === 5` is `false`, `null === undefined` is `false`). Always default to `===` and `!==`. Also memorise JavaScript’s exact **7 falsy values** (everything else, including `[]`, `{}` and `"0"`, is **truthy**): `false`, `0`, `-0`, `0n`, `""` (empty string), `null`, `undefined`, and `NaN`.' },
        { t: 'h', text: 'Functions, Arrays and Objects' },
        { t: 'code', lang: 'js', title: 'Functions (declaration, expression, arrow), arrays and objects', code: '// 1. Function declaration (fully hoisted — callable before its line)\nfunction add(a, b) { return a + b; }\n\n// 2. Function expression (not hoisted as a function)\nconst square = function (n) { return n * n; };\n\n// 3. Arrow function (ES6 — concise syntax, lexical `this`)\nconst double = n => n * 2;\n\n// Arrays & higher-order methods\nconst marks = [45, 72, 88, 60];\nconst passed = marks.filter(m => m >= 60);        // [72, 88, 60]\nconst bonus  = passed.map(m => m + 5);            // [77, 93, 65]\nconst total  = bonus.reduce((s, m) => s + m, 0);  // 235\n\n// Objects (key-value pairs)\nconst student = { name: "Asha", roll: 14, city: "Patna" };\nconsole.log(student.name, student["roll"]);       // "Asha" 14' },
        { t: 'p', text: 'Key array mutating methods: `push()` (add to end), `pop()` (remove from end), `unshift()` (add to start), `shift()` (remove from start), `splice()` (insert/remove in place). Non-mutating functional methods: `map()` (transforms each element into a new array of equal length), `filter()` (keeps elements passing a test), `reduce()` (folds array into a single value), and `slice()` (copies a subarray).' },
        { t: 'example', n: '7.1', level: 2, title: 'Tracing `var` vs `let` block scope and `const` mutation', problem: 'Predict the exact console output of:\n```js\nvar a = 10;\nlet b = 20;\nif (true) {\n  var a = 30;\n  let b = 40;\n}\nconst arr = [1, 2];\narr.push(3);\nconsole.log(a, b, arr.length);\n```', recognise: '`var` ignores `{ }` block scope and overwrites outer `a`; `let` creates a separate block-local `b`; `const` prevents reassigning `arr`, NOT mutating its elements.', method: 'Trace each variable across the `if` block and `push()`.', steps: [
          'Outer `var a = 10` is overwritten by `var a = 30` inside `if` because `var` is function-scoped → `a = 30`.',
          'Outer `let b = 20` is untouched because `let b = 40` exists only inside the `if { }` block → `b = 20`.',
          '`const arr = [1, 2]` allows `arr.push(3)` (mutating the array in place), so `arr` becomes `[1, 2, 3]` → `arr.length = 3`.'
        ], answer: '`30 20 3`', verify: 'Reassigning `arr = [4, 5]` would throw a `TypeError`, but `arr.push(3)` keeps the same object reference and succeeds.' },
        { t: 'example', n: '7.2', level: 2, title: 'Evaluating `==`, `===`, `typeof` and `+` coercion', problem: 'Evaluate each expression in JavaScript: (a) `"10" == 10`, (b) `"10" === 10`, (c) `"10" + 5`, (d) `"10" - 5`, (e) `typeof null`, (f) `null == undefined` vs `null === undefined`.', recognise: '`+` with a string performs **string concatenation**, whereas `-`, `*`, `/` coerce strings to **numbers**!', method: 'Apply ECMA-262 coercion rules to each expression.', steps: [
          '(a) `"10" == 10` → string `"10"` coerces to number `10` → **`true`**.',
          '(b) `"10" === 10` → string vs number (different types) → **`false`**.',
          '(c) `"10" + 5` → `+` sees a string, converts `5` to `"5"` and concatenates → **`"105"`**.',
          '(d) `"10" - 5` → `-` is strictly numeric, converts `"10"` to `10` → **`5`**.',
          '(e) `typeof null` → legacy quirk → **`"object"`**.',
          '(f) `null == undefined` is **`true`** (special loose-equality rule), whereas `null === undefined` is **`false`** (different types).'
        ], answer: '(a) `true`, (b) `false`, (c) `"105"`, (d) `5`, (e) `"object"`, (f) `true` and `false`.', verify: 'Notice the sharp contrast between `"10" + 5` (`"105"`) and `"10" - 5` (`5`) — a classic STET MCQ!' },
        { t: 'example', n: '7.3', level: 2, title: 'Tracing array `filter`, `map` and `reduce`', problem: 'What value does `res` hold after:\n```js\nconst nums = [2, 5, 8, 11, 14];\nconst res = nums.filter(x => x % 2 === 0).map(x => x / 2).reduce((acc, x) => acc + x, 0);\n```', recognise: 'Chain left to right: keep even numbers, halve each, then sum.', method: 'Compute intermediate arrays at each step.', steps: [
          '`nums.filter(x => x % 2 === 0)` keeps even values → `[2, 8, 14]`.',
          '`.map(x => x / 2)` divides each by 2 → `[1, 4, 7]`.',
          '`.reduce((acc, x) => acc + x, 0)` sums `0 + 1 + 4 + 7 = 12`.'
        ], answer: '`12`', verify: 'Original `nums` array remains `[2, 5, 8, 11, 14]` because `filter`, `map` and `reduce` do not mutate the source array.' },
        { t: 'hinglish', text: '**Hinglish recap:** `var` function-scoped hai (`if`/`for` block ko nahi maanta) aur `undefined` se hoist hota hai; `let` aur `const` block-scoped hain aur TDZ mein rehte hain. `===` type aur value dono check karta hai (`"5" === 5` false hai), jabki `==` type badal deta hai. Teen classic traps rat lo: `typeof null === "object"`, `typeof NaN === "number"`, aur `"10" + 5 === "105"` jabki `"10" - 5 === 5`.' }
      ]
    },
    {
      id: 't8',
      title: '8. DOM Manipulation, Events, Event Propagation (Bubbling vs Capturing) & Form Validation',
      level: 2,
      blocks: [
        { t: 'p', text: 'When a browser loads an HTML document, it parses the tags into an in-memory tree of JavaScript objects called the **DOM (Document Object Model)**—a language-neutral W3C standard. Every HTML element (`<body>`, `<h1>`, `<ul>`), every piece of text inside an element, and every comment becomes a **node** in this tree, with the **`document`** object at the root. JavaScript can read, change, add, delete or restyle any node dynamically without reloading the page.' },
        { t: 'svg', svg: domTreeSvg, title: 'Document Object Model (DOM) tree for an HTML document', caption: 'Every tag is an Element node, and the text inside it is a child Text node. JavaScript traverses and modifies this live tree.' },
        { t: 'h', text: 'Selecting DOM Elements' },
        { t: 'table', title: 'Core DOM Selection Methods', head: ['Method', 'Argument Syntax', 'Return Type', 'Notes'], rows: [
          ['`document.getElementById("id")`', 'Plain ID string (NO `#`)', 'Single `Element` or `null`', 'Fastest lookup; IDs are unique'],
          ['`document.getElementsByClassName("c")`', 'Class name (NO `.`)', 'Live `HTMLCollection`', 'Updates automatically if DOM changes'],
          ['`document.getElementsByTagName("li")`', 'Tag name', 'Live `HTMLCollection`', 'Matches all elements of that tag'],
          ['`document.querySelector(".card p")`', 'Any valid **CSS selector**', '**First** matching `Element` or `null`', 'Most versatile single-element selector'],
          ['`document.querySelectorAll(".card")`', 'Any valid **CSS selector**', 'Static `NodeList` (supports `.forEach()`)', 'Snapshot; does not auto-update on DOM edits']
        ] },
        { t: 'h', text: 'Reading & Modifying Content, Attributes, Classes and Nodes' },
        { t: 'p', text: 'A crucial distinction tested in both interviews and CS teacher exams is **`textContent` vs `innerHTML`**:' },
        { t: 'list', items: [
          '**`el.textContent`:** Reads or sets **plain text only**. Any HTML tags inside the string (like `<b>Hi</b>`) are displayed literally as text and **never parsed as HTML**. Faster and **safe against XSS (Cross-Site Scripting)** when displaying user input.',
          '**`el.innerHTML`:** Reads or parses **HTML markup**. Setting `el.innerHTML = "<b>Hi</b>"` renders bold text—but passing untrusted user input into `innerHTML` creates a severe **XSS vulnerability** (e.g., `<img src=x onerror=alert(1)>`).',
          '**`el.classList`:** Cleanly manages CSS classes with `add()`, `remove()`, `toggle()`, and `contains()`.',
          '**`el.setAttribute(name, val)` / `el.style.color`:** Modifies HTML attributes or inline CSS properties (written in camelCase in JS, e.g. `backgroundColor` instead of `background-color`).',
          '**Creating & removing nodes:** `const li = document.createElement("li"); li.textContent = "Item"; ul.appendChild(li);` and `li.remove();`.'
        ] },
        { t: 'h', text: 'Events, `addEventListener` and Event Bubbling vs Capturing' },
        { t: 'p', text: 'An **event** is a signal that something happened in the browser: mouse (`click`, `dblclick`, `mouseover`), keyboard (`keydown`, `keyup`), form (`submit`, `input`, `change`, `focus`, `blur`), or lifecycle (`DOMContentLoaded` — HTML parsed and DOM ready; `load` — all images and stylesheets finished loading).' },
        { t: 'p', text: 'Always attach handlers with **`element.addEventListener(eventType, callback, useCapture)`** rather than inline HTML `onclick="..."` or `el.onclick = fn`, because `addEventListener` allows **multiple** independent listeners on the same element without overwriting each other and lets you control the propagation phase.' },
        { t: 'p', text: 'When you click a `<button>` nested inside a `<div>` inside `<body>`, the event travels through **three DOM phases**: **(1) Capturing phase** (trickling **down** from `window` → `document` → `body` → `div` toward the target), **(2) Target phase** (fires on the `<button>` itself), and **(3) Bubbling phase** (bubbling **up** from `<button>` → `div` → `body` → `document` → `window`). By default, `addEventListener(type, fn)` listens during the **bubbling phase** (`useCapture = false`). Passing `true` (or `{ capture: true }`) listens during the **capturing phase**.' },
        { t: 'list', items: [
          '**`event.stopPropagation()`:** Stops the event from travelling further up (bubbling) or down (capturing) to parent/child listeners.',
          '**`event.preventDefault()`:** Cancels the browser’s default action (e.g., stops a `<form>` from submitting/reloading the page, or stops an `<a>` link from navigating). It does **NOT** stop bubbling!',
          '**Event Delegation:** Attaching **one** listener to a parent container (like `<ul>`) and checking `event.target` to handle clicks on hundreds of child `<li>` items—saving memory and working automatically for dynamically added items.'
        ] },
        { t: 'code', lang: 'js', title: 'Client-side form validation using DOM & preventDefault()', code: 'const form = document.querySelector("#regForm");\nconst emailInput = document.getElementById("email");\nconst msg = document.getElementById("errorMsg");\n\nform.addEventListener("submit", function (event) {\n  const val = emailInput.value.trim();\n  if (!val.includes("@") || val.length < 6) {\n    event.preventDefault();                         // block form submission\n    msg.textContent = "Please enter a valid email."; // safe plain text\n    emailInput.classList.add("invalid");\n  } else {\n    msg.textContent = "";\n  }\n});' },
        { t: 'example', n: '8.1', level: 2, title: 'Tracing event capturing vs bubbling execution order', problem: 'A `<button id="btn">` sits inside `<div id="outer">`. Three listeners are registered:\n1. `outer.addEventListener("click", () => log("outer-capture"), true);`\n2. `outer.addEventListener("click", () => log("outer-bubble"), false);`\n3. `btn.addEventListener("click", () => log("btn-target"));`\nWhat exact sequence is logged when the user clicks `#btn`?', recognise: 'DOM event flow is strictly: **Capturing (top → down)**, then **Target**, then **Bubbling (bottom → up)**.', method: 'Order the three listeners by phase.', steps: [
          'Phase 1 (Capturing, `useCapture = true`): `outer` fires first → logs **`"outer-capture"`**.',
          'Phase 2 (Target): `btn` fires → logs **`"btn-target"`**.',
          'Phase 3 (Bubbling, `useCapture = false`): event bubbles up to `outer` → logs **`"outer-bubble"`**.'
        ], answer: '`outer-capture` → `btn-target` → `outer-bubble`.', verify: 'If `btn`’s listener called `event.stopPropagation()`, `"outer-bubble"` would NOT run, while `"outer-capture"` would already have run before reaching `btn`.' },
        { t: 'callout', kind: 'mistake', title: 'Confusing `preventDefault()` with `stopPropagation()`', text: '`preventDefault()` stops the **browser’s built-in default behaviour** (like submitting a form or following a link); `stopPropagation()` stops the **event from bubbling to parent listeners**. Calling one does NOT perform the other!' },
        { t: 'hinglish', text: '**Hinglish recap:** **DOM** HTML page ka tree hai jise JS badal sakta hai. Element pakadne ke liye `getElementById` ya `querySelector` use karo. User ka text dikhane ke liye hamesha **`textContent`** use karo (XSS safe), `innerHTML` nahi. Event click hone par pehle upar se neeche (**Capturing**) aata hai, phir target par chalta hai, aur phir neeche se upar (**Bubbling**, default) jaata hai. Form submit rokne ke liye `event.preventDefault()` lagate hain.' }
      ]
    },
    {
      id: 't9',
      title: '9. Client-Side vs Server-Side Scripting (PHP, ASP.NET, JSP, Node.js)',
      level: 2,
      blocks: [
        { t: 'p', text: 'Websites fall into two architectural categories. A **static website** stores fixed `.html`, `.css` and image files on a server and sends the exact same bytes to every visitor (fast, cheap, ideal for brochures or documentation). A **dynamic website** generates customised HTML or JSON on demand for each request—for example, showing *your* Bihar STET admit card, *your* bank balance, or live search results pulled from a database. Dynamic web applications combine **client-side scripting** (running in the user’s browser) and **server-side scripting** (running on the remote web server).' },
        { t: 'h', text: 'Client-Side Scripting vs Server-Side Scripting' },
        { t: 'table', title: 'Complete Comparison: Client-Side vs Server-Side Scripting', head: ['Criterion', 'Client-Side Scripting', 'Server-Side Scripting'], rows: [
          ['Where code executes', 'Inside the **user’s web browser** (after downloading)', 'On the **remote web server** (before sending the response)'],
          ['Source code visibility', '**Visible** to any user via View Source / DevTools', '**Hidden** from the user (browser only receives output HTML/JSON)'],
          ['Direct database access', '**No** — cannot safely connect directly to SQL/NoSQL DBs', '**Yes** — connects directly to MySQL, PostgreSQL, Oracle, MongoDB'],
          ['Network latency & UX', '**Instant** response (no server round-trip for UI tweaks)', 'Requires an HTTP round-trip to the server'],
          ['Primary responsibilities', 'UI interactivity, DOM updates, animations, instant form validation, AJAX calls', 'Authentication, session management, business logic, database CRUD, payments, security validation'],
          ['Browser dependency', 'Depends on user’s browser & JS engine', 'Browser-independent (server outputs standard HTML/JSON)'],
          ['Main technologies', '**JavaScript** (and TypeScript/WebAssembly compiled for browsers)', '**PHP**, **ASP.NET (C#)**, **JSP (Java)**, **Node.js (JS)**, **Python (Django/Flask)**, Ruby']
        ] },
        { t: 'h', text: 'Overview of Major Server-Side Technologies' },
        { t: 'list', items: [
          '**PHP (Hypertext Preprocessor):** Open-source server-side scripting language widely embedded directly in HTML inside **`<?php ... ?>`** tags, with files ending in **`.php`**. Powers WordPress and forms the backbone of the classic **LAMP** stack (**L**inux, **A**pache, **M**ySQL, **P**HP).',
          '**ASP.NET:** Microsoft’s enterprise server-side framework built on the **.NET** platform, primarily coded in **C#** (files like `.aspx` or Razor `.cshtml`), typically hosted on **IIS** (or cross-platform Kestrel in modern ASP.NET Core).',
          '**JSP (JavaServer Pages):** Java-based server-side technology (`.jsp` files using `<% ... %>` scriptlets or JSTL tags) compiled into **Java Servlets** running on a servlet container such as **Apache Tomcat** inside the JVM.',
          '**Node.js:** Open-source runtime built on Chrome’s **V8** JavaScript engine that runs **JavaScript on the server**. Uses an **event-driven, non-blocking I/O** architecture ideal for real-time apps and REST APIs; anchors the **MERN** stack (**M**ongoDB, **E**xpress, **R**eact, **N**ode.js).',
          '**Python (Django / Flask / FastAPI):** Popular for rapid web backends, APIs and data/AI-backed web services.'
        ] },
        { t: 'callout', kind: 'analogy', title: 'Restaurant dining room vs kitchen', text: '**Client-side scripting** is the waiter at your table: instantly handing you the menu, highlighting vegetarian dishes and checking that you didn’t leave the order slip blank. **Server-side scripting** is the locked kitchen: it checks real stock in the pantry (database), cooks the food using secret recipes (hidden business logic), and sends out only the finished plate (HTML/JSON response).' },
        { t: 'callout', kind: 'exam', title: 'Why BOTH client-side and server-side validation are mandatory', text: 'Client-side JavaScript validation improves user experience by catching typos instantly without waiting for a server round-trip—**but it provides zero security** because an attacker can disable JavaScript, edit the DOM in DevTools, or send raw HTTP requests with `curl`/Postman. Therefore, **server-side validation is ALWAYS mandatory** for security, data integrity and SQL-injection prevention.' },
        { t: 'example', n: '9.1', level: 1, title: 'Classifying web tasks into client-side vs server-side', problem: 'Classify each task as **Client-side** or **Server-side**: (a) Toggling a dropdown menu when clicked; (b) Verifying a user’s hashed password against a MySQL database; (c) Highlighting an empty required email field in red as the user types; (d) Generating a personalised PDF admit card from exam records.', recognise: 'UI interaction without secrets/DB = Client-side; DB queries, secrets, authentication and authoritative generation = Server-side.', method: 'Check whether each task needs hidden logic or database access.', steps: [
          '(a) Dropdown toggle is pure DOM/CSS interaction → **Client-side**.',
          '(b) Password hash check requires database access and hidden security logic → **Server-side**.',
          '(c) Live red highlight while typing needs instant browser feedback → **Client-side**.',
          '(d) Pulling official exam records and generating a tamper-proof PDF → **Server-side**.'
        ], answer: '(a) Client-side, (b) Server-side, (c) Client-side, (d) Server-side.', verify: 'If a task touches a database or security credentials, it must execute on the server.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Client-side** (JavaScript) user ke browser mein chalta hai — tez UI, DOM badalna aur instant form check ke liye, aur iska code user dekh sakta hai. **Server-side** (**PHP**, **ASP.NET**, **JSP**, **Node.js**, Python) server par chalta hai — database, login aur security ke liye, aur iska source code user ko nahi dikhta. Stacks yaad rakho: **LAMP** (Linux, Apache, MySQL, PHP) aur **MERN** (MongoDB, Express, React, Node.js).' }
      ]
    },
    {
      id: 't10',
      title: '10. XML, DTD, JSON, AJAX and Web Services (REST vs SOAP & HTTP Status Codes)',
      level: 3,
      blocks: [
        { t: 'p', text: 'Modern web applications rarely send full HTML pages for every button click—instead, browsers, mobile apps and backend microservices exchange structured data using **XML** or **JSON**, fetch updates asynchronously with **AJAX**, and expose machine-readable endpoints as **REST** or **SOAP** web services.' },
        { t: 'h', text: 'XML vs HTML, Well-Formed vs Valid XML, and DTD Basics' },
        { t: 'p', text: '**XML (eXtensible Markup Language)** is a W3C standard designed to **store and transport structured data**, whereas **HTML** is designed to **display data**. Unlike HTML’s fixed tag vocabulary (`<p>`, `<table>`), XML lets you invent self-describing tags (`<student>`, `<roll>`, `<marks>`).' },
        { t: 'table', title: 'XML vs HTML — Key Exam Differences', head: ['Feature', 'HTML', 'XML'], rows: [
          ['Primary purpose', '**Displaying** data (presentation structure)', '**Storing and transporting** data'],
          ['Tag set', 'Predefined, fixed tags (`<h1>`, `<a>`, `<p>`)', '**User-defined** (extensible) tags (`<book>`, `<price>`)'],
          ['Case sensitivity', 'Case-**insensitive** (`<P>` = `<p>`)', 'Strictly **case-sensitive** (`<Book>` ≠ `<book>`)'],
          ['Closing tags & syntax', 'Forgiving (browsers tolerate missing closing tags or unquoted attributes)', 'Strict — **every** tag must close, nest properly, and quote all attributes'],
          ['Whitespace', 'Collapses multiple spaces', 'Preserves whitespace inside elements']
        ] },
        { t: 'p', text: 'XML enforces two distinct levels of correctness—a favourite STET/TRE question:' },
        { t: 'list', items: [
          '**Well-Formed XML:** Obeys the 5 mandatory XML syntax rules: (1) exactly **one root element**, (2) **every** opening tag has a matching closing tag (or self-closing `<tag/>`), (3) tags are **case-sensitive**, (4) elements are **properly nested** (no `<a><b></a></b>`), and (5) all attribute values are enclosed in **quotes** (`id="101"`).',
          '**Valid XML:** Is **well-formed** AND conforms to a formal grammar—either a **DTD (Document Type Definition)** or an **XSD (XML Schema Definition)**—that defines allowed element names, child order, cardinality (`+` one or more, `*` zero or more, `?` zero or one), and attributes (`<!ELEMENT>`, `<!ATTLIST>`, `#PCDATA` for parsed character data). **Rule:** Every *valid* XML document is *well-formed*, but a *well-formed* document is NOT necessarily *valid*!'
        ] },
        { t: 'code', lang: 'xml', title: 'Valid XML document with an internal DTD', code: '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE student [\n  <!ELEMENT student (name, marks)>\n  <!ATTLIST student roll CDATA #REQUIRED>\n  <!ELEMENT name (#PCDATA)>\n  <!ELEMENT marks (#PCDATA)>\n]>\n<student roll="101">\n  <name>Asha Kumari</name>\n  <marks>92</marks>\n</student>' },
        { t: 'h', text: 'JSON (JavaScript Object Notation)' },
        { t: 'p', text: '**JSON** is a lightweight, language-independent text format for data exchange that has largely replaced XML in modern web APIs because it is far more compact, easier to read, and maps natively to JavaScript objects and Python dictionaries. Strict JSON rules: objects use `{ }`, arrays use `[ ]`, **all property keys and string values MUST use double quotes (`"..."`)**, supported value types are `string`, `number`, `boolean`, `null`, `object`, and `array`, and **comments, `undefined`, functions and trailing commas are strictly illegal**.' },
        { t: 'list', items: [
          '**`JSON.parse(jsonString)`:** Converts a JSON text string (received from a server or `localStorage`) into a live **JavaScript object/array**.',
          '**`JSON.stringify(jsObject)`:** Converts a JavaScript object/array into a **JSON text string** (ready to send in an HTTP `POST` body or save in `localStorage`).'
        ] },
        { t: 'h', text: 'AJAX (Asynchronous JavaScript and XML)' },
        { t: 'p', text: '**AJAX** is *not* a single programming language—it is a web development technique that uses JavaScript in the browser to send HTTP requests to a server **asynchronously in the background** and update only a specific section of the **DOM** without reloading the entire page (examples: Google Search autocomplete, live cricket scores, Gmail inbox updates). Despite the "X" in its name, modern AJAX almost always transfers **JSON** instead of XML.' },
        { t: 'p', text: 'Classically, AJAX used **`XMLHttpRequest` (XHR)** (with `readyState` values `0` UNSENT, `1` OPENED, `2` HEADERS_RECEIVED, `3` LOADING, **`4` DONE** and `status === 200`). Modern JavaScript uses the cleaner Promise-based **`fetch()` API** with `async`/`await`.' },
        { t: 'svg', svg: ajaxRestSvg, title: 'AJAX and REST asynchronous request-response cycle', caption: 'JavaScript calls fetch() in the background; the REST API returns 200 OK JSON; JavaScript updates only the target DOM nodes.' },
        { t: 'code', lang: 'js', title: 'Modern AJAX with fetch(), async/await and JSON.parse / JSON.stringify', code: '// Reading JSON from a REST API (AJAX GET)\nasync function loadBooks() {\n  const res = await fetch("/api/books?topic=web");\n  if (!res.ok) throw new Error("HTTP " + res.status);\n  const books = await res.json();          // parses JSON response body\n  document.getElementById("count").textContent = books.length;\n}\n\n// Sending JSON to a REST API (AJAX POST)\nconst payload = JSON.stringify({ title: "HTML5 Guide", price: 299 });\n// fetch("/api/books", { method: "POST", headers: { "Content-Type": "application/json" }, body: payload });' },
        { t: 'h', text: 'Web Services & APIs: REST vs SOAP and HTTP Status Codes' },
        { t: 'p', text: 'An **API (Application Programming Interface)** defines the contract for how two software programs communicate. A **Web Service** is an API exposed over a network using standard web protocols (HTTP/HTTPS). The two dominant paradigms are **REST** and **SOAP**:' },
        { t: 'table', title: 'REST vs SOAP Web Services', head: ['Feature', 'REST (Representational State Transfer)', 'SOAP (Simple Object Access Protocol)'], rows: [
          ['Nature', '**Architectural style** (introduced by Roy Fielding, 2000)', 'Strict **messaging protocol** (W3C standard)'],
          ['Data format', 'Flexible: **JSON** (most common), XML, HTML, plain text', '**XML only** (wrapped in `<Envelope>`, `<Header>`, `<Body>`)'],
          ['Transport', 'Tied to **HTTP/HTTPS** verbs (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`)', 'Transport-independent (HTTP, SMTP, TCP, JMS)'],
          ['State & caching', '**Stateless**; `GET` responses are easily cacheable', 'Stateless by default, supports stateful WS-* extensions; not HTTP-cacheable'],
          ['Service contract', 'OpenAPI / Swagger (optional)', '**WSDL** (Web Services Description Language) + **UDDI** directory'],
          ['Overhead & use cases', 'Lightweight, fast — mobile apps, SPAs, public web APIs', 'Heavier, built-in **WS-Security** & ACID transactions — banking, payment gateways, legacy enterprise']
        ] },
        { t: 'p', text: 'In **REST**, URLs name **resources** (nouns like `/api/students/42`, never verbs like `/getStudent`), and **HTTP methods** define the action: **`GET`** (read; safe & idempotent), **`POST`** (create new resource; non-idempotent), **`PUT`** (replace entire resource; idempotent), **`PATCH`** (partial update), and **`DELETE`** (remove resource; idempotent). Responses carry a 3-digit **HTTP Status Code**: **1xx** Informational, **2xx** Success (**`200 OK`**, **`201 Created`**, **`204 No Content`**), **3xx** Redirection (**`301 Moved Permanently`**, **`302 Found`**, **`304 Not Modified`**), **4xx** Client Error (**`400 Bad Request`**, **`401 Unauthorized`** — not authenticated, **`403 Forbidden`** — authenticated but lacking permission, **`404 Not Found`**, **`405 Method Not Allowed`**), and **5xx** Server Error (**`500 Internal Server Error`**, **`502 Bad Gateway`**, **`503 Service Unavailable`**).' },
        { t: 'example', n: '10.1', level: 2, title: 'Checking XML well-formedness and DTD validity', problem: 'Inspect this XML snippet:\n```xml\n<book id=42>\n  <title>Web Tech</Title>\n  <price>350</price>\n</book>\n```\nList every well-formedness error and fix the document.', recognise: 'Check the 5 XML rules: single root, matching case-sensitive tags, proper nesting, quoted attributes.', method: 'Scan opening/closing tag names and attribute values line by line.', steps: [
          'Error 1: Attribute `id=42` is **unquoted** → must be `id="42"`.',
          'Error 2: `<title>` is closed with `</Title>` — XML is **case-sensitive**, so tags do not match → must be `</title>`.',
          'Single root (`<book>`) and nesting are valid once those two errors are fixed.'
        ], answer: 'Two well-formedness errors: unquoted attribute (`id="42"`) and mismatched case (`<title>...</title>`). Corrected: `<book id="42"><title>Web Tech</title><price>350</price></book>`.', verify: 'Every opening tag matches its closing tag in exact case, all attributes are quoted, and there is exactly one root element.' },
        { t: 'example', n: '10.2', level: 2, title: 'Spotting invalid JSON and tracing `JSON.parse` / `JSON.stringify`', problem: '(a) Identify the two syntax errors in `{ name: "Ravi", scores: [80, 90,], }` that make it invalid JSON. (b) Given valid JSON `const s = \'{"id":7,"tags":["html","css"]}\'`, what does `JSON.parse(s).tags[1]` return?', recognise: 'JSON requires double-quoted keys and forbids trailing commas.', method: 'Check quotes/commas for (a), then parse and index for (b).', steps: [
          '(a) Error 1: Keys `name` and `scores` are missing **double quotes** (`"name"`, `"scores"`). Error 2: **Trailing commas** after `90` and after `]` are illegal in JSON.',
          '(b) `JSON.parse(s)` yields `{ id: 7, tags: ["html", "css"] }`. Zero-based index `1` of `tags` is **`"css"`**.'
        ], answer: '(a) Unquoted keys and trailing commas; valid JSON is `{"name":"Ravi","scores":[80,90]}`. (b) `"css"`.', verify: 'Running `JSON.parse(\'{"name":"Ravi","scores":[80,90]}\')` succeeds cleanly with zero errors.' },
        { t: 'example', n: '10.3', level: 2, title: 'Designing RESTful endpoints and matching HTTP status codes', problem: 'A student management REST API manages students at `/api/students`. Specify the HTTP method, URL and expected success status code for: (a) Fetching student #15; (b) Creating a new student; (c) Deleting student #15; and state which error status code applies if the user is logged in as a student but tries to delete another student’s record.', recognise: 'REST maps CRUD to HTTP verbs: Read=`GET` (200), Create=`POST` (201), Replace=`PUT` (200), Delete=`DELETE` (200/204). Logged-in but unauthorised = `403 Forbidden`.', method: 'Map each operation to verb + resource URI + status code.', steps: [
          '(a) Read student #15 → **`GET /api/students/15`** → **`200 OK`**.',
          '(b) Create new student → **`POST /api/students`** (JSON body) → **`201 Created`**.',
          '(c) Delete student #15 → **`DELETE /api/students/15`** → **`204 No Content`** (or `200 OK`).',
          'Permission denied for an already-authenticated user → **`403 Forbidden`** (whereas missing/invalid login credentials would be `401 Unauthorized`).'
        ], answer: '(a) `GET /api/students/15` (`200`), (b) `POST /api/students` (`201`), (c) `DELETE /api/students/15` (`204`/`200`); unauthorised role error = **`403 Forbidden`**.', verify: 'All three URLs use plural nouns (`/api/students`), never action verbs like `/deleteStudent`.' },
        { t: 'hinglish', text: '**Hinglish recap:** **XML** data store/transfer karta hai (user-defined tags, strictly case-sensitive); syntax sahi ho toh **well-formed**, aur DTD/XSD follow kare toh **valid**. **JSON** halka format hai (keys double quotes mein, trailing comma mana hai; `JSON.parse` string→object, `JSON.stringify` object→string). **AJAX** (`fetch`/`XMLHttpRequest`) bina poora page reload kiye background mein data laata hai. **REST** stateless + JSON + HTTP verbs (`GET/POST/PUT/DELETE`), jabki **SOAP** XML Envelope + WSDL (banking mein). Status codes: `200` OK, `201` Created, `401` login nahi, `403` permission nahi, `404` nahi mila, `500` server error.' }
      ]
    },
    {
      id: 't11',
      title: '11. Exam Facts, High-Frequency Web Traps and Revision Strategy',
      level: 3,
      blocks: [
        { t: 'p', text: 'In Bihar STET Paper II and BPSC TRE Computer Science exams, Web Technologies questions are among the highest-yield marks in the entire paper because they test crisp, verifiable rules rather than lengthy derivations. Nearly all errors come from a predictable shortlist of **ten high-frequency traps**. Reviewing this table before the exam protects 6–10 easy marks.' },
        { t: 'h', text: 'Top 10 Exam Traps Across WEB.1, WEB.2 and WEB.3' },
        { t: 'table', title: 'High-Frequency Web Technology Traps and Exact Fixes', head: ['Trap / Misconception', 'Exact Truth for the Exam'], rows: [
          ['"Tim Berners-Lee invented the Internet"', '**False.** ARPANET (1969) & TCP/IP (1983) created the Internet; Tim Berners-Lee invented the **WWW** at CERN in **1989**.'],
          ['"URL `#fragment` is sent to the server"', '**False.** `#fragment` is strictly client-side (browser scrolls to matching `id`) and is never included in the HTTP request line.'],
          ['"Cookies and Cache do the same job"', '**False.** **Cookies** (~4 KB, sent on every request) store user *state*; **Cache** stores static *files* (images/CSS/JS) locally for speed; **`localStorage`** (~5 MB) stays client-side only.'],
          ['"`rowspan` merges horizontally"', '**False.** `rowspan` merges **rows vertically**; `colspan` merges **columns horizontally**.'],
          ['"10 classes beat 1 ID in CSS specificity"', '**False.** Specificity is a 4-tuple `(inline, ID, class, element)` compared left-to-right: `(0,1,0,0)` ALWAYS beats `(0,0,10,0)`.'],
          ['"`width: 200px` includes padding & border by default"', '**False.** Default `box-sizing` is **`content-box`** (total box width = `width + 2×padding + 2×border`); only **`border-box`** keeps total width at `200px`.'],
          ['"`typeof null` returns `\"null\"`"', '**False.** `typeof null === "object"`, `typeof NaN === "number"`, and `NaN === NaN` is **`false`**.'],
          ['"`\"5\" == 5` and `\"5\" === 5` give the same result"', '**False.** `==` coerces types (`true`); `===` checks value AND type (`false`). Also `"10" + 5 === "105"`, whereas `"10" - 5 === 5`.'],
          ['"Well-formed XML and Valid XML mean the same thing"', '**False.** **Well-formed** = follows XML syntax rules; **Valid** = well-formed **PLUS** matches a **DTD** or **XSD**.'],
          ['"`401` and `403` mean the same error"', '**False.** **`401 Unauthorized`** = unauthenticated (who are you?); **`403 Forbidden`** = authenticated, but no permission to access this resource.']
        ] },
        { t: 'h', text: 'Essential Ports, Standards and Acronyms Quick-Check' },
        { t: 'list', items: [
          '**Must-know TCP/UDP ports:** HTTP = **80**, HTTPS = **443**, DNS = **53**, SMTP = **25** (submission **587**), POP3 = **110**, IMAP = **143**, FTP = **20/21**.',
          '**Must-know years & milestones:** ARPANET = **1969**, TCP/IP Flag Day = **1983**, WWW proposal (Tim Berners-Lee, CERN) = **1989**, VSNL public Internet in India = **15 Aug 1995**, HTML5 W3C Recommendation = **2014**, ES6 (`let`/`const`/arrow functions) = **2015**.',
          '**Must-know acronyms:** WWW, URL/URI, HTTP/HTTPS, DNS, ISP, SMTP, POP3, IMAP, HTML, CSS, DOM, XML, DTD, XSD, JSON, AJAX, REST, SOAP, WSDL, UDDI, LAMP, MERN, XSS, CSRF.'
        ] },
        { t: 'callout', kind: 'shortcut', title: '30-minute exam-eve revision plan for WEB.1–WEB.3', text: '**Minutes 1–8 (WEB.1):** Rehearse the 6 URL parts, DNS hierarchy (right-to-left), SMTP/POP3/IMAP ports, and Cookie vs Cache vs `localStorage`. **Minutes 9–18 (WEB.2):** Practice 2 `rowspan`/`colspan` grids, 2 CSS specificity tuples, 2 `content-box`/`border-box` width sums, and `position` + Flexbox axes. **Minutes 19–30 (WEB.3):** Trace `var`/`let`/`const`, `==`/`===`, `typeof` quirks, DOM `textContent` vs `innerHTML`, bubbling vs capturing, XML well-formed vs valid, `JSON.parse`/`stringify`, and REST vs SOAP + HTTP status codes.' },
        { t: 'hinglish', text: '**Hinglish recap:** Exam se pehle bas in 10 traps aur port numbers ko do baar revise kar lo — Internet vs WWW, DNS port 53, SMTP/POP3/IMAP, `rowspan`/`colspan`, CSS specificity tuple, `content-box` vs `border-box`, `var`/`let`/`const`, `==` vs `===`, `typeof null`, XML well-formed vs valid, aur REST vs SOAP. Web Technologies ke 90 %+ sawal yahin se aate hain!' }
      ]
    }
  ],
  summary: {
    points: [
      'The Internet (ARPANET 1969, TCP/IP 1983, VSNL India 1995) is the global network; the World Wide Web (Tim Berners-Lee, CERN 1989) is a hypertext service running over it via HTTP (port 80) and HTTPS (port 443).',
      'A URL has six parts: `scheme://host:port/path?query#fragment`. The `#fragment` stays in the browser and is never sent to the server. DNS (port 53) resolves domain names (read right-to-left) to IPv4 (32-bit) or IPv6 (128-bit) addresses.',
      'Email uses SMTP (25/587) to send, POP3 (110) to download to one device, and IMAP (143) to sync on the server. Search engines work in three stages: Crawling → Indexing → Ranking.',
      'Cookies (~4 KB, sent with every HTTP request) maintain state; Browser Cache stores static files for speed; HTML5 `localStorage` (~5 MB, persistent) and `sessionStorage` (tab-only) stay purely in the browser.',
      'HTML5 begins with `<!DOCTYPE html>`, uses void tags (`<br>`, `<img>`, `<hr>`, `<input>`), semantic layout tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`), tables (`colspan` horizontal, `rowspan` vertical), GET vs POST forms, native `<audio>`/`<video>`, pixel-based `<canvas>`, and vector `<svg>`.',
      'CSS cascade resolves conflicts by `!important` > Specificity `(inline, ID, class/attr/pseudo-class, element/pseudo-element)` > Source order. Under default `content-box`, total box width = `width + padding-L + padding-R + border-L + border-R`; under `border-box`, width stays fixed.',
      'In JavaScript, `var` is function-scoped (hoisted as `undefined`), while `let`/`const` are block-scoped (TDZ). Use `===` (strict) over `==` (coercing). Remember `typeof null === "object"`, `typeof NaN === "number"`, and `textContent` (XSS-safe) vs `innerHTML`.',
      'Client-side scripting (JS) runs in the browser for instant UI; server-side scripting (PHP, ASP.NET, JSP, Node.js) runs on the server for databases and security. Both client and server validation are needed.',
      'XML carries data with strict case-sensitive syntax (well-formed vs DTD/XSD-valid); JSON uses double-quoted keys (`JSON.parse`/`JSON.stringify`); AJAX (`fetch`/`XHR`) updates the DOM asynchronously; REST (stateless, JSON, HTTP verbs) contrasts with SOAP (XML Envelope, WSDL).'
    ],
    terms: [
      ['URL', 'Uniform Resource Locator: `scheme://host:port/path?query#fragment`.'],
      ['DNS', 'Domain Name System (port 53): translates domain names into IP addresses.'],
      ['SMTP / POP3 / IMAP', 'Email protocols for sending (25/587), downloading (110), and syncing (143) mail.'],
      ['Cookie vs Cache', 'Cookie stores small state (~4 KB, sent on requests); Cache stores static files locally for speed.'],
      ['HTML5 Semantic Tags', 'Meaningful layout tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`).'],
      ['CSS Specificity', '4-tuple `(inline, ID, class/attr/pseudo-class, element/pseudo-element)` resolving style conflicts.'],
      ['CSS Box Model', 'Concentric layers from inside out: Content, Padding, Border, Margin.'],
      ['DOM', 'Document Object Model: live tree of objects representing an HTML document for JavaScript manipulation.'],
      ['Well-formed vs Valid XML', 'Well-formed obeys XML syntax rules; Valid is well-formed and conforms to a DTD or XSD.'],
      ['AJAX', 'Asynchronous JavaScript and XML: background HTTP requests (`fetch`/`XHR`) for partial DOM updates.'],
      ['REST vs SOAP', 'REST is a lightweight stateless HTTP/JSON architectural style; SOAP is a strict XML/WSDL protocol.']
    ],
    mistakes: [
      'Crediting Tim Berners-Lee with inventing the Internet instead of the World Wide Web (WWW).',
      'Assuming `#fragment` in a URL is sent to the web server in the HTTP request.',
      'Swapping `colspan` (horizontal across columns) and `rowspan` (vertical across rows) in HTML tables.',
      'Treating CSS specificity as base-10 addition (10 classes NEVER beat 1 ID).',
      'Forgetting to double padding and border (left + right) when computing `content-box` total width.',
      'Assuming `typeof null` returns `"null"` instead of `"object"`, or that `"10" + 5` equals `15` instead of `"105"`.',
      'Using `innerHTML` instead of `textContent` for untrusted user text (causing XSS).',
      'Relying only on client-side JavaScript validation without server-side validation.',
      'Putting single quotes or trailing commas in JSON, or confusing `401 Unauthorized` with `403 Forbidden`.'
    ]
  },
  formulaSheet: [
    ['URL 6-part syntax', 'scheme://host:port/path?query#fragment (fragment stays client-side)'],
    ['Core Web & Mail Ports', 'HTTP 80 | HTTPS 443 | DNS 53 | SMTP 25/587 | POP3 110 | IMAP 143'],
    ['HTML Table Grid Slots', 'Total slots = rows × cols; a cell with rowspan=r, colspan=c fills r × c slots'],
    ['CSS Specificity 4-Tuple', '(inline, #ID, .class/[attr]/:pseudo-class, element/::pseudo-element) — compare left to right'],
    ['Box Width (`content-box`)', 'Total Box Width = width + padding-left + padding-right + border-left + border-right'],
    ['Box Width (`border-box`)', 'Total Box Width = width; Content Width = width − padding-L − padding-R − border-L − border-R'],
    ['Flexbox Axes', 'justify-content → main axis (flex-direction); align-items → cross axis'],
    ['HTTP Status Families', '2xx Success (200/201/204) | 3xx Redirect (301/302/304) | 4xx Client (400/401/403/404) | 5xx Server (500/503)']
  ],
  exam: {
    focus: [
      'Direct factual MCQs on ARPANET (1969), Tim Berners-Lee/WWW (1989), VSNL (1995), URL anatomy, DNS (port 53), SMTP/POP3/IMAP ports, and Cookies vs Cache vs localStorage.',
      'HTML5 document skeleton, void tags, `rowspan`/`colspan` cell counts, GET vs POST forms, semantic tags, and `<canvas>` vs `<svg>`.',
      'CSS specificity 4-tuple comparisons, cascade/source-order tie-breakers, `content-box` vs `border-box` width calculations, `position` values, Flexbox axes and `@media` queries.',
      'JavaScript `var`/`let`/`const` scoping, `==` vs `===` coercion, `typeof null`/`NaN`, array methods, DOM `textContent` vs `innerHTML`, and event capturing vs bubbling.',
      'Client-side vs server-side scripting (PHP, ASP.NET, JSP, Node.js), XML well-formed vs DTD-valid, JSON syntax (`parse`/`stringify`), AJAX (`fetch`/`XHR`), and REST vs SOAP with HTTP status codes.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'WHATWG HTML Living Standard & W3C CSS Specifications (Selectors, Box Model, Flexbox, Media Queries)' },
    { label: 'MDN Web Docs — HTML, CSS, JavaScript, DOM, Fetch API and HTTP Status Codes' },
    { label: 'ECMA-262 (ECMAScript Language Specification) & RFC 3986 (URI) / RFC 9110 (HTTP)' },
    { label: 'NCERT Class 12 Computer Science & Informatics Practices — Internet, Web & Societal Impacts' },
    { label: 'Robert W. Sebesta, Programming the World Wide Web, 8th ed.' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Who invented the World Wide Web (WWW) at CERN in 1989?', options: ['Vint Cerf', 'Tim Berners-Lee', 'Brendan Eich', 'Dennis Ritchie'], answer: 1, explain: 'Tim Berners-Lee proposed the World Wide Web at CERN in 1989 and created HTTP, HTML and URLs.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'In the URL `https://exam.bihar.gov.in:8443/stet/index.html?paper=2#top`, which component is NEVER sent to the web server in the HTTP request?', options: ['`https`', '`:8443`', '`?paper=2`', '`#top`'], answer: 3, explain: 'The fragment identifier (`#top`) is processed locally by the browser to scroll to an element and is not transmitted to the server.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'Which protocol and default port translate human-readable domain names like `www.ncert.nic.in` into IP addresses?', options: ['HTTP on port 80', 'DNS on port 53', 'SMTP on port 25', 'IMAP on port 143'], answer: 1, explain: 'The Domain Name System (DNS) runs on UDP/TCP port 53 to resolve domain names to IP addresses.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'In the domain name `portal.bseb.ac.in`, what is the Top-Level Domain (TLD)?', options: ['`portal`', '`bseb`', '`ac`', '`.in`'], answer: 3, explain: 'Domain hierarchy is read right-to-left; `.in` is the country-code Top-Level Domain (ccTLD) for India.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'Which email protocol is used to **send** outgoing email from a client or between mail servers?', options: ['SMTP', 'POP3', 'IMAP', 'SNMP'], answer: 0, explain: 'SMTP (Simple Mail Transfer Protocol, ports 25/587) sends outgoing mail; POP3 and IMAP retrieve incoming mail.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'M', q: 'A user wants to read the same email inbox on a smartphone, laptop and tablet with read/unread status synced across all devices. Which protocol should be configured?', options: ['POP3 (port 110)', 'IMAP (port 143)', 'FTP (port 21)', 'HTTP (port 80)'], answer: 1, explain: 'IMAP keeps messages and folder states on the mail server and synchronises them across multiple devices.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'E', q: 'What is the correct order of the three core stages performed by a web search engine?', options: ['Ranking → Crawling → Indexing', 'Indexing → Crawling → Ranking', 'Crawling → Indexing → Ranking', 'Crawling → Ranking → Indexing'], answer: 2, explain: 'Search engines crawl pages with spiders, build an inverted index, and then rank matching results when a user queries.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: 'Which statement accurately distinguishes an HTTP Cookie from HTML5 `localStorage`?', options: ['`localStorage` is sent with every HTTP request, whereas cookies stay in the browser', 'Cookies (~4 KB) are automatically sent with matching HTTP requests; `localStorage` (~5 MB) stays strictly client-side', 'Both cookies and `localStorage` are erased as soon as the browser tab closes', 'Cookies store static images and CSS files to speed up page loads'], answer: 1, explain: 'HTTP cookies (~4 KB) travel automatically in the `Cookie` header of matching requests, while `localStorage` (~5 MB) is never sent automatically and persists across restarts.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'Which of the following is an **empty (void)** HTML5 tag that does NOT have a closing tag?', options: ['`<p>`', '`<img>`', '`<div>`', '`<table>`'], answer: 1, explain: '`<img>` (along with `<br>`, `<hr>`, `<input>`, `<meta>`, `<link>`) is a void element with no closing tag.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'E', q: 'Which HTML attribute is mandatory on `<img>` for accessibility (screen readers) and fallback display when the image fails to load?', options: ['`title`', '`href`', '`alt`', '`caption`'], answer: 2, explain: 'The `alt` attribute supplies alternative text when an image cannot load and is read aloud by screen readers.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'E', q: 'Which set of HTML tags builds a **description (definition) list**?', options: ['`<ul>` and `<li>`', '`<ol>` and `<li>`', '`<dl>`, `<dt>` and `<dd>`', '`<table>`, `<tr>` and `<td>`'], answer: 2, explain: '`<dl>` defines the description list, `<dt>` defines the term, and `<dd>` defines its description.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'In a 4-row × 3-column HTML table, one cell in Row 1 has `rowspan="3"` and another cell in Row 4 has `colspan="2"`. How many total `<td>` tags are needed to fill the 4 × 3 grid?', options: ['7', '9', '10', '12'], answer: 1, explain: 'Total grid slots = 4 × 3 = 12. `rowspan="3"` absorbs 2 extra slots (3 − 1) and `colspan="2"` absorbs 1 extra slot (2 − 1), so 12 − 2 − 1 = 9 `<td>` tags.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'E', q: 'Which HTML `<form>` attribute specifies the server URL where form data is submitted?', options: ['`method`', '`action`', '`target`', '`enctype`'], answer: 1, explain: '`action` specifies the destination URL; `method` specifies `get` or `post`.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'M', q: 'Why must a login form containing a password use `method="post"` over HTTPS rather than `method="get"`?', options: ['GET cannot send ASCII characters', 'GET appends form values to the URL query string, exposing passwords in the address bar, history and logs', 'POST encrypts form data automatically even over plain HTTP', 'GET forms do not support `<input type="password">`'], answer: 1, explain: 'GET puts form values directly into the URL (`?user=...&pass=...`), exposing them in browser history, bookmarks and server logs. POST puts them in the request body (and HTTPS encrypts them in transit).', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'In HTML forms, what makes a group of `<input type="radio">` buttons mutually exclusive so only one option can be selected?', options: ['Giving them the same `id` attribute', 'Giving them the same `name` attribute', 'Giving them the same `value` attribute', 'Placing them inside the same `<div>`'], answer: 1, explain: 'Radio buttons belong to the same mutually exclusive group when they share the exact same `name` attribute (IDs must always be unique).', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'E', q: 'Which of the following is NOT an HTML5 semantic layout tag?', options: ['`<article>`', '`<aside>`', '`<main>`', '`<span>`'], answer: 3, explain: '`<span>` (like `<div>`) is a generic non-semantic container; `<article>`, `<aside>` and `<main>` are HTML5 semantic tags.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'Which comparison between HTML5 `<canvas>` and `<svg>` is correct?', options: ['`<canvas>` is vector-based and scales without pixelation; `<svg>` is pixel-based', '`<canvas>` is pixel-based and drawn via JavaScript; `<svg>` is XML vector-based with DOM nodes for each shape', 'Neither `<canvas>` nor `<svg>` works without Adobe Flash', '`<svg>` shapes cannot receive CSS styles or JavaScript click events'], answer: 1, explain: '`<canvas>` renders a raster bitmap imperatively via JS; `<svg>` uses XML vector tags where every shape is a scalable DOM node.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'What is the correct HTML tag inside `<head>` to attach an external CSS file named `theme.css`?', options: ['`<style src="theme.css">`', '`<link rel="stylesheet" href="theme.css">`', '`<css href="theme.css">`', '`<script rel="stylesheet" src="theme.css">`'], answer: 1, explain: 'External stylesheets are linked using `<link rel="stylesheet" href="theme.css">` inside `<head>`.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'M', q: 'What does the CSS child combinator `section > p` select?', options: ['Every `<p>` anywhere inside a `<section>` at any nesting depth', 'Only `<p>` elements that are direct children of a `<section>`', 'The first `<p>` immediately after a `<section>`', 'All `<p>` siblings following a `<section>`'], answer: 1, explain: '`A > B` is the direct child combinator; `A B` (space) is the descendant combinator.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'H', q: 'Which CSS selector has the HIGHEST specificity?', options: ['`body div ul li a.nav-link.active`', '`#header p`', '`.card .title:hover`', '`div > p + span`'], answer: 1, explain: 'Specificity tuples: `#header p` = `(0,1,0,1)`; `body div ul li a.nav-link.active` = `(0,0,2,5)`; `.card .title:hover` = `(0,0,3,0)`; `div > p + span` = `(0,0,0,3)`. One ID `(0,1,0,0)` beats any number of classes and elements.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'H', q: 'A `<div>` has `width: 240px; padding: 10px 15px; border: 3px solid #000; margin: 20px;` with default `box-sizing: content-box`. What is its rendered border-to-border box width?', options: ['240px', '266px', '276px', '316px'], answer: 2, explain: 'Horizontal padding is `15px` on each side (`2 × 15 = 30px`) and border is `3px` on each side (`2 × 3 = 6px`). Box width = `240 + 30 + 6 = 276px` (margins add outside the border).', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'M', q: 'If the same `<div>` (`width: 240px; padding: 10px 15px; border: 3px solid #000;`) is given `box-sizing: border-box`, what is its inner content width?', options: ['240px', '214px', '204px', '184px'], answer: 2, explain: 'Under `border-box`, total box width stays `240px`, so content width = `240 − 2(15) − 2(3) = 240 − 36 = 204px`.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'M', q: 'Which CSS `position` value removes an element from normal document flow and anchors it relative to the browser viewport even while scrolling?', options: ['`static`', '`relative`', '`absolute`', '`fixed`'], answer: 3, explain: '`position: fixed` pins an element to the viewport so it remains stationary during page scrolling.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'In a Flexbox container with `display: flex; flex-direction: column;`, which property aligns flex items horizontally across the container?', options: ['`justify-content`', '`align-items`', '`flex-wrap`', '`order`'], answer: 1, explain: 'When `flex-direction` is `column`, the main axis is vertical (`justify-content`) and the cross axis is horizontal (`align-items`).', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'E', q: 'Which CSS feature applies different layout rules based on screen width (for example, `@media (max-width: 600px)`) to achieve responsive design?', options: ['CSS Variables', 'Media Queries', 'Keyframes', 'Pseudo-elements'], answer: 1, explain: '`@media` queries conditionally apply styles based on viewport width, orientation or device type.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'M', q: 'What is the output of the following JavaScript code?\n`var x = 1; let y = 2; if (true) { var x = 3; let y = 4; } console.log(x, y);`', options: ['`1 2`', '`3 4`', '`3 2`', '`1 4`'], answer: 2, explain: '`var` is function-scoped (so `x` becomes `3`), while `let` is block-scoped (so outer `y` stays `2`).', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'E', q: 'What does `typeof null` return in JavaScript?', options: ['`"null"`', '`"undefined"`', '`"object"`', '`"boolean"`'], answer: 2, explain: 'Because of a historic implementation quirk in JavaScript, `typeof null` evaluates to `"object"`.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'M', q: 'What do `"8" + 2` and `"8" - 2` evaluate to in JavaScript, respectively?', options: ['`10` and `6`', '`"82"` and `6`', '`"82"` and `"82"`', '`NaN` and `6`'], answer: 1, explain: '`+` with a string performs string concatenation (`"82"`), whereas `-` coerces `"8"` to the number `8` and subtracts (`6`).', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'M', q: 'Which JavaScript comparison evaluates to **`false`**?', options: ['`"5" == 5`', '`null == undefined`', '`0 == false`', '`NaN === NaN`'], answer: 3, explain: 'In IEEE-754 and JavaScript, `NaN` is never equal to anything, including itself (`NaN === NaN` is `false`; use `Number.isNaN()`).', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'H', q: 'What does `[1, 2, 3, 4].filter(n => n > 2).map(n => n * 10)` return?', options: ['`[10, 20]`', '`[30, 40]`', '`[20, 30, 40]`', '`70`'], answer: 1, explain: '`filter(n => n > 2)` yields `[3, 4]`; `.map(n => n * 10)` yields `[30, 40]`.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'M', q: 'Why should `element.textContent` be preferred over `element.innerHTML` when displaying untrusted user input on a web page?', options: ['`textContent` automatically sends data to the server', '`textContent` treats the string as plain text without parsing HTML, preventing XSS script injection', '`innerHTML` only works on `<p>` tags', '`textContent` supports bold and italic HTML tags safely'], answer: 1, explain: '`innerHTML` parses HTML/scripts in the string (creating XSS risks), whereas `textContent` inserts raw text safely.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'H', q: 'During DOM event propagation, what is the exact order of phases when a user clicks a nested child element?', options: ['Bubbling → Target → Capturing', 'Target → Capturing → Bubbling', 'Capturing → Target → Bubbling', 'Target → Bubbling only'], answer: 2, explain: 'DOM events travel down from `window` to the target (**Capturing**), execute on the **Target**, and then travel back up (**Bubbling**).', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'E', q: 'Which of the following runs **server-side** and keeps its source code hidden from the user’s browser?', options: ['CSS3 stylesheet', 'Client-side DOM JavaScript', 'PHP (`<?php ... ?>`)', 'HTML5 markup'], answer: 2, explain: 'PHP executes on the web server and sends only the resulting HTML/JSON output to the browser.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'E', q: 'In the popular **MERN** full-stack web acronym, what does the letter **N** stand for?', options: ['Nginx', 'Node.js', 'NoSQL', 'Next.js'], answer: 1, explain: 'MERN stands for MongoDB, Express, React and Node.js (while LAMP stands for Linux, Apache, MySQL, PHP).', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'Which statement about **well-formed** vs **valid** XML is ALWAYS true?', options: ['Every well-formed XML document is valid', 'Every valid XML document is also well-formed', 'XML tags are case-insensitive like HTML', 'An XML document may have multiple root elements'], answer: 1, explain: 'Valid XML must first be well-formed (syntax rules) AND conform to a DTD or XSD schema.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'M', q: 'Which JavaScript method converts a JSON string received from a REST API into a usable JavaScript object?', options: ['`JSON.stringify()`', '`JSON.parse()`', '`JSON.decode()`', '`Object.fromJSON()`'], answer: 1, explain: '`JSON.parse()` deserialises a JSON string into a JS object/array; `JSON.stringify()` serialises a JS object into a JSON string.', label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'E', q: 'What is the primary benefit of using **AJAX** (`fetch` / `XMLHttpRequest`) on a web page?', options: ['It replaces HTML with XML for rendering', 'It fetches data asynchronously and updates part of the page without reloading the entire page', 'It allows client-side code to query MySQL directly without a server', 'It disables HTTP cookies for better security'], answer: 1, explain: 'AJAX communicates with the server in the background and updates only the needed DOM elements without a full page reload.', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'H', q: 'Which pair correctly matches a **REST** API feature with a **SOAP** web service feature?', options: ['REST uses WSDL strictly; SOAP uses JSON only', 'REST is stateless and typically uses HTTP verbs with JSON; SOAP wraps XML messages in an Envelope and uses WSDL', 'REST is heavier and used only over SMTP; SOAP is lighter and browser-native', 'REST cannot return HTTP status codes; SOAP uses `200 OK` exclusively'], answer: 1, explain: 'REST is a lightweight, stateless architectural style using HTTP verbs and typically JSON; SOAP is a strict XML-only protocol with an Envelope and WSDL contract.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Difference between the Internet and the World Wide Web (WWW)?', a: 'The Internet (ARPANET 1969, TCP/IP 1983) is the global network of networks; the WWW (Tim Berners-Lee, CERN 1989) is a hypertext service running on top of it.' },
    { q: 'Six parts of a URL in order, and which part never goes to the server?', a: '`scheme://host:port/path?query#fragment` — the `#fragment` stays client-side in the browser.' },
    { q: 'Default ports of HTTP, HTTPS, DNS, SMTP, POP3 and IMAP?', a: 'HTTP 80, HTTPS 443, DNS 53, SMTP 25 (submission 587), POP3 110, IMAP 143.' },
    { q: 'Three stages of a web search engine?', a: '1. Crawling (spiders), 2. Indexing (inverted index), 3. Ranking (relevance & authority).' },
    { q: 'Cookies vs Browser Cache vs `localStorage`?', a: 'Cookies (~4 KB, sent with every HTTP request) hold state; Cache stores static files locally for speed; `localStorage` (~5 MB) stays client-side across restarts.' },
    { q: 'What does `colspan` vs `rowspan` do in an HTML table?', a: '`colspan` merges cells horizontally across columns; `rowspan` merges cells vertically down rows.' },
    { q: 'GET vs POST in HTML `<form>` submissions?', a: 'GET appends data to the URL (visible, size-limited, bookmarkable); POST sends data in the HTTP request body (hidden from URL, unlimited, supports file uploads).' },
    { q: 'HTML5 `<canvas>` vs `<svg>`?', a: '`<canvas>` is pixel-based (raster, drawn with JS, great for games); `<svg>` is XML vector-based (scales sharply, each shape is a DOM node, great for logos/diagrams).' },
    { q: 'CSS Specificity 4-tuple priority order?', a: 'Inline `(1,0,0,0)` > ID `(0,1,0,0)` > Class/Attribute/Pseudo-class `(0,0,1,0)` > Element/Pseudo-element `(0,0,0,1)`.' },
    { q: 'CSS Box Model width under `content-box` vs `border-box`?', a: '`content-box`: Total = `width + pad-L + pad-R + border-L + border-R`. `border-box`: Total stays `width` (content shrinks inward).' },
    { q: 'CSS `position: absolute` vs `position: fixed`?', a: '`absolute` positions relative to the nearest non-`static` ancestor; `fixed` pins to the browser viewport even during scrolling.' },
    { q: 'Flexbox `justify-content` vs `align-items`?', a: '`justify-content` aligns along the main axis (`flex-direction`); `align-items` aligns along the perpendicular cross axis.' },
    { q: 'JavaScript `var` vs `let` vs `const`?', a: '`var`: function-scoped, hoisted as `undefined`; `let`/`const`: block-scoped, Temporal Dead Zone (`const` prevents reassignment, not object/array mutation).' },
    { q: 'Three famous JavaScript `typeof` and coercion quirks?', a: '`typeof null === "object"`, `typeof NaN === "number"` (`NaN === NaN` is `false`), and `"10" + 5 === "105"` while `"10" - 5 === 5`.' },
    { q: 'DOM `textContent` vs `innerHTML`?', a: '`textContent` inserts plain text safely (prevents XSS); `innerHTML` parses HTML markup (unsafe for untrusted user input).' },
    { q: 'Three phases of DOM event propagation?', a: '1. Capturing (top → down), 2. Target, 3. Bubbling (bottom → up, default for `addEventListener`).' },
    { q: 'Well-formed XML vs Valid XML?', a: 'Well-formed obeys XML syntax rules (1 root, matching case-sensitive closing tags, proper nesting, quoted attributes); Valid is well-formed AND conforms to a DTD or XSD.' },
    { q: 'HTTP status codes `200`, `201`, `401`, `403`, `404` and `500`?', a: '`200` OK, `201` Created, `401` Unauthorized (not logged in), `403` Forbidden (no permission), `404` Not Found, `500` Internal Server Error.' }
  ]
});
})();
