/* FULL CHAPTER — Multimedia (STET Paper II CS, unit "Multimedia").
   Fills the gaps listed on the Syllabus page: audio (sampling, bit depth, MIDI, file-size numericals), text and fonts,
   animation and video (frame rate, codecs, video-size numericals), multimedia project design and authoring tools; plus
   basics, applications, graphics recap, compression and trends.
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("Multimedia chapter") with app/js/engines.js. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function box(x, y, w, h, fill, title, sub) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="var(--line)"/>' + t(x + w / 2, y + (sub ? 20 : h / 2 + 5), title, { bold: true, anchor: 'middle', size: 12 }) + (sub ? t(x + w / 2, y + 36, sub, { size: 10.5, fill: 'var(--ink2)', anchor: 'middle' }) : ''); }
function arrow(x1, y1, x2, y2, col) { col = col || 'var(--ink2)'; var a = Math.atan2(y2 - y1, x2 - x1), h = 7;
  return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + col + '" stroke-width="1.6" fill="none"/><path d="M' + (x2 - h * Math.cos(a - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.45)).toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.45)).toFixed(1) + '" stroke="' + col + '" stroke-width="1.6" fill="none"/>'; }

/* 1. Sampling and quantisation of a sound wave (3-bit = 8 levels) */
var sampleSvg = (function () {
  var o = '<svg viewBox="0 0 660 290" role="img" aria-label="A smooth sound wave (one and a half cycles of a sine wave) drawn over a grid of 8 horizontal quantisation levels numbered 0 to 7. Vertical lines mark 16 equally spaced sampling instants. At each instant the wave value is rounded to the nearest level, shown as a dot, and the dots are joined as a staircase. The gap between the wave and the staircase is the quantisation error. Labels: sampling interval T equals 1 divided by the sampling rate; 3 bits per sample gives 2 to the power 3 equals 8 levels." style="' + S + '">';
  var X0 = 60, X1 = 620, Y0 = 30, Y1 = 230, N = 16, L = 8;
  for (var l = 0; l < L; l++) { var y = Y1 - (l + 0.5) * (Y1 - Y0) / L; o += '<path d="M' + X0 + ',' + y.toFixed(1) + ' L' + X1 + ',' + y.toFixed(1) + '" stroke="var(--line)" stroke-dasharray="3 3"/>' + t(X0 - 10, y + 4, String(l), { anchor: 'end', size: 11, fill: 'var(--ink2)' }); }
  function f(x) { return Math.sin((x - X0) / (X1 - X0) * 3 * Math.PI); }
  function yv(v) { return (Y0 + Y1) / 2 - v * (Y1 - Y0) / 2 * 0.92; }
  var d = ''; for (var x = X0; x <= X1; x += 4) d += (x === X0 ? 'M' : ' L') + x + ',' + yv(f(x)).toFixed(1);
  o += '<path d="' + d + '" stroke="var(--brand)" stroke-width="2.4" fill="none"/>';
  var st = '';
  for (var i = 0; i < N; i++) {
    var xs = X0 + (i + 0.5) * (X1 - X0) / N, v = f(xs), lv = Math.max(0, Math.min(L - 1, Math.round((v * 0.92 + 1) / 2 * L - 0.5))), yq = Y1 - (lv + 0.5) * (Y1 - Y0) / L;
    o += '<path d="M' + xs.toFixed(1) + ',' + Y0 + ' L' + xs.toFixed(1) + ',' + Y1 + '" stroke="var(--muted)" stroke-width="0.8"/>';
    st += (i ? ' L' : 'M') + xs.toFixed(1) + ',' + yq.toFixed(1) + (i < N - 1 ? ' L' + (xs + (X1 - X0) / N).toFixed(1) + ',' + yq.toFixed(1) : '');
    o += '<circle cx="' + xs.toFixed(1) + '" cy="' + yq.toFixed(1) + '" r="4.5" fill="var(--accent)"/>';
  }
  o += '<path d="' + st + '" stroke="var(--accent)" stroke-width="1.8" fill="none"/>';
  o += t(340, 254, 'sampling instants: one every T = 1 / sampling rate', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  o += t(340, 276, 'smooth curve: original wave · dots and steps: stored values (3 bits → 8 levels) · gap = quantisation error', { anchor: 'middle', size: 11, fill: 'var(--muted)' });
  o += t(22, 20, 'level', { size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 2. Key frames and tweening */
var tweenSvg = (function () {
  var o = '<svg viewBox="0 0 660 220" role="img" aria-label="A timeline of 7 frames. Frame 1 and frame 7 are key frames drawn by the animator: a ball at x = 20 and at x = 80. Frames 2 to 6 are in-betweens filled in by the software: the ball at x = 30, 40, 50, 60, 70, equally spaced. Below, a note: step = (80 − 20) / (7 − 1) = 10." style="' + S + '">';
  for (var k = 0; k < 7; k++) {
    var x = 40 + k * 86, key = k === 0 || k === 6;
    o += '<rect x="' + x + '" y="20" width="76" height="110" rx="6" fill="' + (key ? 'var(--accent-soft)' : 'var(--surface)') + '" stroke="' + (key ? 'var(--accent)' : 'var(--line)') + '"' + (key ? ' stroke-width="2"' : '') + '/>';
    o += '<circle cx="' + (x + 10 + k * 9.3).toFixed(1) + '" cy="82" r="9" fill="var(--brand)"/>';
    o += t(x + 38, 40, 'frame ' + (k + 1), { anchor: 'middle', size: 11, bold: key }) + t(x + 38, 120, 'x = ' + (20 + 10 * k), { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  }
  o += t(78, 152, 'key frame', { anchor: 'middle', size: 12, bold: true, fill: 'var(--accent)' }) + t(594, 152, 'key frame', { anchor: 'middle', size: 12, bold: true, fill: 'var(--accent)' }) + t(336, 152, 'in-betweens (made by the software)', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  o += t(330, 190, 'step = (end − start) ÷ (frames − 1) = (80 − 20) ÷ 6 = 10', { anchor: 'middle', size: 13, bold: true });
  o += t(330, 210, 'The animator draws only the key frames; tweening fills the rest.', { anchor: 'middle', size: 11, fill: 'var(--muted)' });
  return o + '</svg>';
})();

/* 3. Chroma subsampling patterns */
var chromaSvg = (function () {
  var o = '<svg viewBox="0 0 660 230" role="img" aria-label="Three 4 by 2 blocks of pixels. In 4:4:4 every pixel has its own brightness (Y) and its own colour sample: 8 colour samples. In 4:2:2 colour is shared by pairs of pixels side by side: 4 colour samples. In 4:2:0 colour is shared by each 2 by 2 square: 2 colour samples. Brightness is kept for every pixel in all three. At 8 bits per sample this gives 24, 16 and 12 bits per pixel." style="' + S + '">';
  [['4:4:4', 1, 1, '24 bits per pixel'], ['4:2:2', 2, 1, '16 bits per pixel'], ['4:2:0', 2, 2, '12 bits per pixel']].forEach(function (p, i) {
    var X = 30 + i * 215, Y = 40, c = 40;
    o += t(X + 80, 26, p[0], { anchor: 'middle', bold: true, size: 15 });
    for (var r = 0; r < 2; r++) for (var q = 0; q < 4; q++) o += '<rect x="' + (X + q * c) + '" y="' + (Y + r * c) + '" width="' + c + '" height="' + c + '" fill="var(--surface)" stroke="var(--line)"/>' + t(X + q * c + 20, Y + r * c + 25, 'Y', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
    for (var r2 = 0; r2 < 2; r2 += p[2]) for (var q2 = 0; q2 < 4; q2 += p[1]) o += '<rect x="' + (X + q2 * c + 3) + '" y="' + (Y + r2 * c + 3) + '" width="' + (p[1] * c - 6) + '" height="' + (p[2] * c - 6) + '" rx="6" fill="var(--accent)" opacity="0.28" stroke="var(--accent)"/>';
    o += t(X + 80, 150, (p[1] * p[2] === 1 ? 8 : p[1] * p[2] === 2 ? 4 : 2) + ' colour samples per 8 pixels', { anchor: 'middle', size: 11 }) + t(X + 80, 170, p[3], { anchor: 'middle', size: 12, bold: true });
  });
  o += t(330, 210, 'Y = brightness, kept for every pixel. Shaded = one shared colour (Cb, Cr) sample.', { anchor: 'middle', size: 11, fill: 'var(--muted)' });
  return o + '</svg>';
})();

/* 4. MPEG group of pictures */
var gopSvg = (function () {
  var o = '<svg viewBox="0 0 660 200" role="img" aria-label="A group of pictures in display order: I, B, B, P, B, B, P, then the next I. The I frame is coded on its own. Each P frame is predicted from the previous I or P frame (arrows forward). Each B frame is predicted from both the I or P frame before it and the one after it (arrows from both sides). I frames are largest, P smaller, B smallest." style="' + S + '">';
  var F = ['I', 'B', 'B', 'P', 'B', 'B', 'P', 'I'], col = { I: 'var(--brand-soft)', P: 'var(--accent-soft)', B: 'var(--surface)' }, H = { I: 70, P: 54, B: 40 };
  F.forEach(function (f, i) { var x = 30 + i * 78, h = H[f]; o += '<rect x="' + x + '" y="' + (120 - h) + '" width="60" height="' + h + '" rx="5" fill="' + col[f] + '" stroke="var(--line)"/>' + t(x + 30, 120 - h / 2 + 5, f, { anchor: 'middle', bold: true, size: 15 }) + t(x + 30, 140, String(i + 1), { anchor: 'middle', size: 11, fill: 'var(--ink2)' }); });
  function arc(a, b, c) { var x1 = 60 + a * 78, x2 = 60 + b * 78; o += '<path d="M' + x1 + ',' + (120 - H[F[a]]) + ' Q' + ((x1 + x2) / 2) + ',' + (c || 10) + ' ' + x2 + ',' + (120 - H[F[b]]) + '" stroke="var(--ink2)" stroke-width="1.3" fill="none" stroke-dasharray="' + (F[b] === 'B' ? '4 3' : '0') + '"/>'; }
  arc(0, 3, 8); arc(3, 6, 8);
  [1, 2].forEach(function (b) { arc(0, b, 38); arc(3, b, 38); }); [4, 5].forEach(function (b) { arc(3, b, 46); arc(6, b, 46); });
  o += t(330, 168, 'display order: I B B P B B P | next GOP · solid: P from the past · dashed: B from both sides', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(330, 190, 'I = intra (coded alone, largest) · P = predicted · B = bi-directional (smallest)', { anchor: 'middle', size: 11, fill: 'var(--muted)' });
  return o + '</svg>';
})();

/* 5. Navigation structures */
var navSvg = (function () {
  var o = '<svg viewBox="0 0 660 200" role="img" aria-label="Four navigation structures. Linear: screens one after another in a row. Hierarchical: a tree with a main menu at the top and branches below. Non-linear: screens linked freely to each other in a web. Composite: mostly linear or hierarchical with some free links across." style="' + S + '">';
  function node(x, y) { return '<rect x="' + (x - 13) + '" y="' + (y - 9) + '" width="26" height="18" rx="3" fill="var(--surface2)" stroke="var(--ink2)"/>'; }
  function ln(a, b, c, d, dash) { return '<path d="M' + a + ',' + b + ' L' + c + ',' + d + '" stroke="var(--ink2)" stroke-width="1.3"' + (dash ? ' stroke-dasharray="4 3"' : '') + '/>'; }
  o += t(82, 24, 'Linear', { anchor: 'middle', bold: true }); [20, 61, 102, 143].forEach(function (x, i) { if (i) o += ln(x - 28, 90, x - 13, 90); o += node(x, 90); });
  o += t(248, 24, 'Hierarchical', { anchor: 'middle', bold: true }) + ln(248, 59, 212, 101) + ln(248, 59, 284, 101) + ln(212, 119, 192, 151) + ln(212, 119, 232, 151) + ln(284, 119, 284, 151) + node(248, 50) + node(212, 110) + node(284, 110) + node(192, 160) + node(232, 160) + node(284, 160);
  o += t(414, 24, 'Non-linear', { anchor: 'middle', bold: true }); var P = [[380, 60], [450, 55], [470, 120], [400, 150], [360, 110]];
  [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [1, 3], [4, 2]].forEach(function (e) { o += ln(P[e[0]][0], P[e[0]][1], P[e[1]][0], P[e[1]][1]); }); P.forEach(function (p) { o += node(p[0], p[1]); });
  o += t(585, 24, 'Composite', { anchor: 'middle', bold: true }) + ln(585, 59, 550, 101) + ln(585, 59, 620, 101) + ln(550, 110, 620, 110, true) + ln(550, 119, 550, 151) + ln(550, 160, 620, 110, true) + node(585, 50) + node(550, 110) + node(620, 110) + node(550, 160);
  o += t(330, 192, 'Dashed lines in “composite” are the extra free links added to a mainly hierarchical design.', { anchor: 'middle', size: 11, fill: 'var(--muted)' });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-multimedia', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 330,
  title: 'Multimedia: Text, Audio, Images, Animation, Video, Project Design and Authoring Tools',
  sources: [
    { label: 'Standard texts this chapter is aligned with (concepts, not copied text): Tay Vaughan, Multimedia: Making It Work (elements of multimedia, text and fonts, MIDI vs digital audio, project stages: planning and costing, designing and producing, testing, delivering; navigation structures; authoring metaphors); Ze-Nian Li & Mark S. Drew, Fundamentals of Multimedia (sampling, Nyquist, quantisation and SNR, colour models, chroma subsampling, MPEG frame types); Ralf Steinmetz & Klara Nahrstedt, Multimedia: Computing, Communications and Applications.' },
    { label: 'Fixed technical values from the published standards: CD audio (Red Book) 44.1 kHz, 16-bit, stereo; telephone speech (ITU-T G.711) 8 kHz, 8-bit, 64 kbit/s; MIDI 1.0 (1983) with 16 channels and General MIDI 128 instruments; television systems PAL (625 lines, 25 frames/s) and NTSC (525 lines, 29.97 frames/s); ITU-R BT.601 Y′CbCr sampling (4:4:4, 4:2:2, 4:2:0); MPEG-1 (Video CD; MP3 = MPEG-1 Audio Layer III), MPEG-2 (DVD, digital TV), H.264/AVC (= MPEG-4 Part 10), H.265/HEVC; Unicode and UTF-8 (1 to 4 bytes per character; Devanagari letters take 3 bytes). The SNR rule 6.02n + 1.76 dB is the standard result for a full-scale sine wave.' },
    { label: 'Syllabus: STET Computer Science (Paper II) unit “Multimedia” as reported (docs/OFFICIAL_SYLLABUS_REGISTER.md): basics and applications; audio; graphics; text; animation; video; project design; tools; trends.' },
    { label: 'Calculation engine: app/js/engines.js (E.audioSize, E.audioQuant, E.sampling, E.imageSize, E.videoSize, E.streamSize, E.compression, E.rle, E.tween). Every engine-tagged example is recomputed by tests/tests.html → “Multimedia chapter”.' }
  ],
  verifiedNote: 'Original explanations written for this platform. Standard values (CD audio, G.711, MIDI, PAL and NTSC, chroma subsampling, MPEG frame types) follow the published standards named in the sources. File sizes use 1 MB = 10⁶ bytes and 1 GB = 10⁹ bytes unless an example says otherwise; some books use 1 MB = 2²⁰ bytes, and the example notes show the difference where it matters. Software names are given as examples of each kind of tool, not as recommendations. No verified previous-year question text on multimedia is available in this project’s sources, so none is shown as a PYQ; all practice questions are labelled AI-generated.',
  intro: {
    about: 'Multimedia means using more than one medium — text, images, sound, animation and video — together, usually under computer control and often interactively. The Emerging Technologies notes (EMG.3) already cover raster and vector graphics, line drawing and the basics of compression. This chapter adds what the STET unit asks for beyond that: text and fonts, how sound is turned into numbers (sampling, bit depth, MIDI) and how big audio files are, animation and video (frame rate, colour sampling, codecs and video-size numericals), and how a multimedia project is planned, designed, built, tested and delivered with authoring tools. Every size calculation is solved step by step and re-checked by the engine.',
    why: 'Multimedia is a full unit of the STET Computer Science syllabus, and its numericals are among the easiest marks in the paper once the method is clear: audio file size, the Nyquist rate, levels for a bit depth, image size, raw video size, compressed size from a bitrate. Fact questions ask about MIDI, file formats, codecs, frame rates of PAL and NTSC, I/P/B frames, kinds of authoring tools and project stages. As a teacher you will also build multimedia lessons for Class 11–12, so the project-design section is directly useful.',
    outcomes: [
      'Define multimedia, hypermedia and interactive multimedia; list its elements and applications',
      'Explain typefaces and fonts, points, bitmap and outline fonts, ASCII and Unicode',
      'Calculate image size and number of colours from resolution and colour depth',
      'Explain sampling, the Nyquist theorem, aliasing, quantisation, bit depth and SNR',
      'Calculate the size and bitrate of uncompressed audio, and of compressed audio from its bitrate',
      'Compare MIDI with digital audio and name common audio formats',
      'Explain key frames, tweening, cel and computer animation; compute frames and in-between values',
      'Describe PAL and NTSC, interlaced and progressive scan, resolutions and chroma subsampling; calculate raw video size',
      'Explain video compression with I, P and B frames, and name codecs and containers; calculate compressed size and ratio',
      'Encode data with run-length encoding and judge when it helps',
      'Describe the stages of a multimedia project, storyboards and navigation structures',
      'Classify authoring tools (page-based, icon-based, time-based) and name tools for each medium'
    ],
    prereq: ['Raster and vector graphics, compression basics (chapter EMG.3)', 'Binary numbers and powers of 2 (chapter DL.1)', 'A/D conversion: sampling and quantisation in hardware (Data Converters chapter)']
  },
  topics: [
  /* ------------------------------------------------------------ 1 */
  { id: 'm1', title: '1. What multimedia is', level: 1, blocks: [
    { t: 'p', text: '**Multimedia** is any combination of **text, images (graphics), sound, animation and video** delivered by a computer or other electronic means. A textbook page has text and pictures; a television programme has video and sound; but we usually call something multimedia when a computer presents several media together and the user can **interact** with it — click, choose, replay, answer.' },
    { t: 'table', head: ['Term', 'Meaning', 'Example'], rows: [
      ['Linear multimedia', 'plays from start to end; the user does not control the order', 'a cinema film, a video lecture'],
      ['Interactive (non-linear) multimedia', 'the user controls what comes next', 'an e-learning module with menus and quizzes, a game'],
      ['Hypertext', 'text with links to other text', 'a web page of text with links'],
      ['Hypermedia', 'links between any media, not only text', 'a web page where a picture links to a video'],
      ['Multimedia system', 'hardware and software that capture, store, process and present several media', 'a PC with editing software, a smartphone']] },
    { t: 'p', text: 'A **multimedia system** has four groups of parts. **Capture devices** turn the real world into data: keyboard, scanner, camera, microphone, graphics tablet. **Storage** keeps the large files: SSDs and hard disks, memory cards, optical discs, cloud storage. **Processing** edits and compresses: the CPU, the GPU (graphics card) and special chips that encode and decode video. **Presentation devices** play the result: monitor, projector, speakers, headphones, VR headset. Software ties these together: media editors, players, authoring tools and the operating system’s media framework.' },
    { t: 'p', text: 'Three properties make multimedia harder to handle than plain text. **Size**: a single minute of raw video can be gigabytes (topic 8), so compression is essential. **Timing**: sound and pictures must stay in step (lip-sync); a delay of a fraction of a second is noticeable. **Integration**: the media come from different tools and formats but must work as one product with consistent navigation. Most of this chapter is about these three problems and how standards solve them.' },
    { t: 'p', text: 'Each medium is either **discrete (static)** — it does not change with time, like text and still images — or **continuous (time-based)** — it has meaning only when played over time, like audio, video and animation. Continuous media need steady delivery: a video that pauses to load is annoying, while a slow-loading picture is only a small delay. This is why audio and video need the most storage, bandwidth and compression.' },
    { t: 'list', items: ['**Education**: e-learning modules, smart classes, animated science experiments, language labs, virtual labs; national platforms such as SWAYAM and DIKSHA use video and interactive content.', '**Entertainment**: films, music, games, streaming platforms.', '**Business**: presentations, product demos, training, advertisements, video conferencing.', '**Public information**: kiosks at railway stations, museums, government awareness campaigns.', '**Medicine and engineering**: medical imaging, simulations, 3D models, virtual reality training.', '**Web and mobile**: almost every website and app mixes text, images, audio and video.'] },
    { t: 'callout', kind: 'analogy', text: 'A good teacher already “does multimedia”: she talks (audio), writes on the board (text), draws a diagram (graphics), shows a model moving (animation) and lets students ask questions (interaction). A multimedia lesson puts the same mix on a screen.' },
    { t: 'hinglish', text: 'Multimedia = text + chitra + awaaz + animation + video, sab ek saath, computer se. Jab user khud chunta hai aage kya dekhna hai, tab woh interactive multimedia hai. Audio-video “time-based” hain, isliye sabse zyada jagah aur bandwidth lete hain.' },
    { t: 'check', id: 'm1c', q: { type: 'mcq', q: 'Which of these is a continuous (time-based) medium?', options: ['text', 'a photograph', 'audio', 'a logo'], answer: 2, explain: 'Audio has meaning only when played over time.' } }
  ] },
  /* ------------------------------------------------------------ 2 */
  { id: 'm2', title: '2. Text and fonts', level: 2, blocks: [
    { t: 'p', text: 'Text is the most important element in most multimedia: menus, titles, instructions, captions. A **typeface** is a family of letter designs (for example Times, Arial, Noto Sans Devanagari); a **font** is one particular size and style of a typeface (Arial Bold 14 point). **Serif** typefaces have small strokes at the ends of letters and suit long printed text; **sans-serif** typefaces have none and are usually clearer on screens; **monospaced** typefaces give every letter the same width and are used for code.' },
    { t: 'table', title: 'Words used for text layout', head: ['Term', 'Meaning'], rows: [['Point (pt)', 'unit of font size; 72 points = 1 inch'], ['Leading', 'vertical space between lines'], ['Kerning', 'adjusting the space between a particular pair of letters (AV, To)'], ['Tracking', 'adjusting the space evenly across a whole word or line'], ['Alignment', 'left, right, centred, justified'], ['Anti-aliasing', 'smoothing the jagged edges of letters on screen with in-between shades']] },
    { t: 'p', text: '**Bitmap fonts** store each letter as a grid of dots for one size — they look jagged when scaled. **Outline (vector) fonts** store each letter as curves, so one file draws every size smoothly. The main outline formats are **PostScript Type 1** (Adobe), **TrueType** (Apple, released around 1991, also used by Windows) and **OpenType** (Microsoft and Adobe, which can hold thousands of characters and is good for Indian scripts). Web pages can load fonts with CSS `@font-face` (WOFF, WOFF2 files).' },
    { t: 'p', text: 'A computer stores text as **character codes**. **ASCII** uses 7 bits (128 characters: English letters, digits, punctuation, control codes). **ISCII** was an Indian 8-bit standard for Indian scripts. **Unicode** gives every character of every script one number (a code point such as U+0915 for क). **UTF-8** stores a code point in 1 to 4 bytes: English letters take 1 byte, Devanagari letters take 3 bytes. Using Unicode with OpenType fonts is how Hindi text displays correctly on modern computers and phones.' },
    { t: 'callout', kind: 'tip', text: 'Text design rules for screens: use few typefaces (two is usually enough), a size of at least 12–14 pt for body text, strong contrast between text and background, short lines, and plenty of white space. Never write important information only in a picture — screen readers and search engines cannot read it.' },
    { t: 'example', n: '2.1', level: 1, title: 'From points to inches and millimetres',
      problem: 'How tall is 12-point text, in inches and in millimetres? How many points is a heading 1 inch tall? (1 inch = 25.4 mm.)',
      steps: ['72 pt = 1 inch, so 12 pt = 12 ÷ 72 = **1/6 inch ≈ 0.167 inch**.', 'In mm: 25.4 ÷ 6 ≈ **4.23 mm**.', 'A 1-inch heading = **72 pt**.'],
      answer: '12 pt ≈ 0.167 inch ≈ 4.23 mm; a 1-inch heading is 72 pt.', verify: '6 lines of 12-pt text without leading fill 1 inch ✓.' },
    { t: 'example', n: '2.2', level: 2, title: 'How many bytes does a word take in UTF-8?',
      problem: 'Find the UTF-8 size of “Bihar” and of “नमस्ते” (न म स ् त े — 6 Unicode code points).',
      recognise: 'Count code points, not visible letters: a vowel sign or halant is its own code point.',
      steps: ['“Bihar” = 5 English letters × 1 byte = **5 bytes**.', '“नमस्ते” = 6 Devanagari code points × 3 bytes = **18 bytes**.'],
      answer: '5 bytes and 18 bytes.', verify: 'Devanagari code points lie between U+0900 and U+097F, which UTF-8 stores in 3 bytes ✓.' },
    { t: 'check', id: 'm2c', q: { type: 'mcq', q: 'A font that stores letters as curves and scales smoothly to any size is a:', options: ['bitmap font', 'outline font', 'monospaced font', 'raster font'], answer: 1, explain: 'TrueType and OpenType are outline fonts.' } }
  ] },
  /* ------------------------------------------------------------ 3 */
  { id: 'm3', title: '3. Images and graphics in multimedia', level: 2, blocks: [
    { t: 'p', text: 'Chapter EMG.3 explains raster (bitmap) and vector graphics, resolution and image formats. Here we add the numbers you need for multimedia planning. A raster image is a grid of **pixels**. Its **resolution** is width × height in pixels (1920 × 1080), or pixel density (PPI on screens, DPI in print). Its **colour depth** (bits per pixel, bpp) decides how many colours each pixel can show: **colours = 2^bpp**.' },
    { t: 'table', head: ['Colour depth', 'Colours', 'Use'], rows: [['1 bit', '2 (black and white)', 'line art, fax'], ['8 bits', '256', 'greyscale, or indexed colour with a palette (GIF)'], ['16 bits', '65,536 (high colour)', 'older displays'], ['24 bits', 'about 16.7 million (true colour)', 'photos: 8 bits each for red, green, blue'], ['32 bits', '16.7 million + 8-bit alpha (transparency)', 'images with transparent parts']] },
    { t: 'formula', html: 'Image size (bytes) = width × height × bits per pixel ÷ 8', name: 'Uncompressed image size', vars: [['width × height', 'pixels'], ['bits per pixel', 'colour depth']] },
    { t: 'p', text: '**Colour models**: **RGB** (red, green, blue) is additive and used by screens and cameras; **CMYK** is subtractive and used in printing; **HSV/HSL** (hue, saturation, value/lightness) matches how people describe colour and is used in colour pickers; **YUV / Y′CbCr** separates brightness (Y) from colour (Cb, Cr) and is used in video and JPEG because the eye is more sensitive to brightness than to colour (topic 8). **Indexed colour** stores a palette of up to 256 colours and gives each pixel a palette number, so each pixel needs only 8 bits.' },
    { t: 'example', n: '3.1', level: 1, title: 'Size of a full-HD true-colour image',
      engine: { fn: 'imageSize', args: [1920, 1080, 24], expect: { pixels: 2073600, bytes: 6220800, colours: 16777216 } },
      problem: 'Find the uncompressed size of a 1920 × 1080 image in 24-bit colour, and the number of colours possible.',
      steps: ['Pixels = 1920 × 1080 = **20,73,600**.', 'Bytes = 20,73,600 × 24 ÷ 8 = 20,73,600 × 3 = **62,20,800 bytes ≈ 6.22 MB**.', 'Colours = 2²⁴ = **1,67,77,216** (about 16.7 million).'],
      answer: '≈ 6.22 MB (5.93 MiB if 1 MB = 2²⁰ bytes); 16,777,216 colours.', verify: '3 bytes per pixel × about 2.07 million pixels ≈ 6.2 million bytes ✓.' },
    { t: 'example', n: '3.2', level: 1, title: 'A palette image',
      engine: { fn: 'imageSize', args: [640, 480, 8], expect: { bytes: 307200, colours: 256 } },
      problem: 'A 640 × 480 image uses an 8-bit palette. Find its size without the palette, and how many different colours it can show.',
      steps: ['Bytes = 640 × 480 × 8 ÷ 8 = **3,07,200 bytes** (300 KiB).', 'Colours = 2⁸ = **256** (the palette itself adds 256 × 3 = 768 bytes).'],
      answer: '3,07,200 bytes plus a 768-byte palette; 256 colours.', verify: 'The same image in 24-bit colour would be three times larger: 9,21,600 bytes ✓.' },
    { t: 'table', title: 'Raster vs vector graphics in a multimedia project', head: ['Point', 'Raster (bitmap)', 'Vector'], rows: [['Stores', 'a colour for every pixel', 'shapes as maths: lines, curves, fills'], ['Best for', 'photographs, scanned pictures, textures', 'logos, icons, diagrams, maps, text'], ['Scaling', 'blurs or gets blocky when enlarged', 'stays sharp at any size'], ['File size depends on', 'number of pixels and colour depth', 'number and complexity of shapes'], ['Formats', 'JPEG, PNG, GIF, BMP, TIFF, WebP', 'SVG, EPS, PDF (vector parts), AI'], ['Free editors', 'GIMP, Krita', 'Inkscape']] },
    { t: 'p', text: 'Choosing an image format is a frequent exam and practical question. **JPEG** (lossy) for photographs; **PNG** (lossless, supports transparency) for screenshots, diagrams and images with text; **GIF** (lossless but only 256 colours, supports simple animation) for small animations; **SVG** (vector, text-based XML) for icons and diagrams on web pages; **WebP** and **AVIF** (newer, smaller files) for the modern web; **TIFF** (lossless, many options) for printing and archiving; **BMP** (usually uncompressed) is simple but large. For a lesson module, use PNG or SVG for diagrams so labels stay crisp, and JPEG or WebP at a sensible quality for photographs.' },
    { t: 'check', id: 'm3c', q: { type: 'mcq', q: 'How many colours can a 16-bit image show?', options: ['16', '256', '65,536', '16.7 million'], answer: 2, explain: '2¹⁶ = 65,536.' } }
  ] },
  /* ------------------------------------------------------------ 4 */
  { id: 'm4', title: '4. Sound: what it is and how we hear it', level: 1, blocks: [
    { t: 'p', text: '**Sound** is a pressure wave travelling through air (or another medium) caused by something vibrating — a guitar string, our vocal cords, a loudspeaker cone. A microphone turns this pressure wave into a changing electrical voltage, an **analog** signal. Two properties matter most.' },
    { t: 'table', head: ['Property', 'Meaning', 'Unit', 'We hear it as'], rows: [['Frequency', 'number of vibrations per second', 'hertz (Hz)', 'pitch: high or low'], ['Amplitude', 'size of the pressure change', 'decibels (dB) for loudness levels', 'loudness'], ['Waveform / harmonics', 'the shape of the wave, the mix of frequencies', '—', 'timbre: why a flute and a violin sound different on the same note']] },
    { t: 'p', text: 'Human hearing covers roughly **20 Hz to 20 kHz** (the upper limit falls with age). Speech is mostly below about 4 kHz, which is why telephones carry only up to about 3.4 kHz and still sound understandable. Sounds below 20 Hz are **infrasound**; above 20 kHz, **ultrasound**. The **decibel** scale is logarithmic: every **+6 dB** roughly doubles the amplitude of the signal, and every +10 dB is heard as roughly twice as loud.' },
    { t: 'p', text: 'To store or edit sound on a computer, the analog signal must be turned into numbers by an **analog-to-digital converter (ADC)** — the sound card or the microphone chip in a phone. For playback a **digital-to-analog converter (DAC)** turns the numbers back into a voltage for the speaker. The two decisions in this conversion — how often to measure (**sampling rate**) and how precisely (**bit depth**) — decide quality and file size. They are the subject of the next topic.' },
    { t: 'p', text: 'Sound travels in air at about **343 m/s** (at 20 °C). The length of one wave, the **wavelength λ**, follows from **v = f × λ**. Low notes have long waves (a 20 Hz wave is about 17 m long), which is why bass passes through walls and needs large speakers; high notes have short waves (a 20 kHz wave is about 1.7 cm) and are easily blocked. A **period** is the time for one wave: T = 1 ÷ f.' },
    { t: 'example', n: '4.1', level: 1, title: 'Wavelength and period of a note',
      problem: 'Find the wavelength and period of a 440 Hz tone (the musical note A) in air, taking the speed of sound as 343 m/s.',
      steps: ['λ = v ÷ f = 343 ÷ 440 ≈ **0.78 m**.', 'T = 1 ÷ 440 ≈ 0.002273 s ≈ **2.27 ms**.'],
      answer: 'About 0.78 m long; one wave every 2.27 ms.', verify: '0.78 × 440 ≈ 343 ✓.' },
    { t: 'p', text: 'Loudness levels are compared in **decibels**: the difference between two signal amplitudes A₁ and A₂ is **20 × log₁₀(A₂ ÷ A₁) dB** (for powers it is 10 × log₁₀). So doubling the amplitude adds about 6 dB, and ten times the amplitude adds 20 dB. Audio editors show levels in **dBFS** (decibels relative to full scale): 0 dBFS is the largest number the file can hold, and normal speech recordings sit around −20 to −6 dBFS so that loud moments do not **clip** (go above the maximum and distort).' },
    { t: 'example', n: '4.2', level: 2, title: 'Decibels from an amplitude ratio',
      problem: 'A recording is made louder so that its amplitude becomes 4 times larger. By how many decibels does its level rise? If it was peaking at −15 dBFS, will it clip?',
      steps: ['Rise = 20 × log₁₀(4) = 20 × 0.602 ≈ **12.04 dB**.', 'New peak ≈ −15 + 12.04 = **−2.96 dBFS**.', 'This is below 0 dBFS, so it does **not** clip, but there is only about 3 dB of headroom left.'],
      answer: 'About +12 dB; the peak is near −3 dBFS, just below clipping.', verify: '4 = 2 × 2, and each doubling adds about 6 dB: 6 + 6 = 12 ✓.' },
    { t: 'callout', kind: 'example', text: 'In Bihar’s smart classrooms a teacher records an explanation on a phone. The phone’s microphone produces an analog voltage; its ADC samples it thousands of times a second; the app compresses the numbers into an AAC or MP3 file that students can replay on any device.' },
    { t: 'check', id: 'm4c', q: { type: 'mcq', q: 'The pitch of a sound depends mainly on its:', options: ['amplitude', 'frequency', 'bit depth', 'file format'], answer: 1, explain: 'Higher frequency = higher pitch.' } }
  ] },
  /* ------------------------------------------------------------ 5 */
  { id: 'm5', title: '5. Digitising audio: sampling, bit depth and file size', level: 3, blocks: [
    { t: 'p', text: '**Sampling** means measuring the signal at equal time intervals. The **sampling rate** fs (samples per second, Hz) is how often. **Quantisation** means rounding each measured value to the nearest of a fixed set of levels. With **n bits per sample (bit depth)** there are **2ⁿ levels**. The result — a list of numbers, one per sample — is **PCM (pulse code modulation)** audio, the format inside WAV and audio CDs.' },
    { t: 'svg', title: 'Sampling and quantisation (3 bits = 8 levels)', svg: sampleSvg, caption: 'More samples per second follow the wave more closely in time; more bits per sample follow it more closely in height.' },
    { t: 'p', text: '**The Nyquist sampling theorem**: to record a signal whose highest frequency is f_max without losing information, sample at **more than twice f_max**. The minimum rate 2·f_max is the **Nyquist rate**. If you sample too slowly, high frequencies come back as false lower frequencies — **aliasing**. A tone of frequency f sampled at fs (too low) is heard at **|f − k·fs|** for the nearest whole number k. To stop this, an **anti-aliasing (low-pass) filter** removes frequencies above fs/2 before sampling. CDs use 44.1 kHz, just over twice the 20 kHz limit of hearing.' },
    { t: 'p', text: '**Bit depth** sets the precision. The rounding error (quantisation noise) shrinks as bits increase: each extra bit halves the step size and adds about **6 dB** of dynamic range. For a full-scale sine wave the signal-to-quantisation-noise ratio is **SNR ≈ 6.02n + 1.76 dB**. 8-bit audio (≈ 50 dB) sounds noisy; 16-bit (≈ 98 dB) is CD quality; 24-bit is used in studios to leave room for editing.' },
    { t: 'formula', html: 'Bitrate (bits/s) = sampling rate × bit depth × channels;  size (bytes) = bitrate × seconds ÷ 8', name: 'Uncompressed (PCM) audio', vars: [['channels', '1 = mono, 2 = stereo, 6 = 5.1 surround'], ['seconds', 'duration']] },
    { t: 'table', title: 'Standard audio settings', head: ['Use', 'Sampling rate', 'Bit depth', 'Channels', 'Bitrate'], rows: [['Telephone (G.711)', '8 kHz', '8', '1', '64 kbit/s'], ['Audio CD', '44.1 kHz', '16', '2', '1,411.2 kbit/s'], ['Video and DVD audio', '48 kHz', '16 or 24', '2 or more', '1,536 kbit/s at 16-bit stereo'], ['Studio recording', '48 or 96 kHz', '24', 'many', 'high']] },
    { t: 'example', n: '5.1', level: 2, title: 'Nyquist rate and aliasing',
      engine: { fn: 'sampling', args: [5000, 8000], expect: { nyquistRate: 10000, ok: false, heardAt: 3000 } },
      problem: 'A 5 kHz whistle is recorded with a sampling rate of 8 kHz. What is the Nyquist rate for this tone? Is 8 kHz enough? If not, at what frequency is the tone heard on playback?',
      recognise: 'Nyquist rate = 2 × highest frequency. If fs is less, find the alias |f − k·fs| with the nearest k.',
      steps: ['Nyquist rate = 2 × 5 = **10 kHz**.', '8 kHz is less than 10 kHz → **not enough**; aliasing happens.', 'Nearest multiple of 8 kHz to 5 kHz is 8 kHz (k = 1): alias = |5 − 8| = **3 kHz**.'],
      answer: 'Nyquist rate 10 kHz; 8 kHz is too low; the whistle is heard as a false 3 kHz tone.',
      verify: 'A correctly sampled 3 kHz tone (needs only 6 kHz) gives exactly the same samples at 8 kHz ✓ — that is why the two cannot be told apart.' },
    { t: 'example', n: '5.2', level: 2, title: 'Levels and SNR for a bit depth',
      engine: { fn: 'audioQuant', args: [16], expect: { levels: 65536, snrDb: 98.08 } },
      problem: 'How many quantisation levels does 16-bit audio have, and what is its theoretical SNR for a full-scale sine wave? Compare with 8-bit.',
      steps: ['Levels = 2¹⁶ = **65,536**.', 'SNR ≈ 6.02 × 16 + 1.76 = 96.32 + 1.76 = **98.08 dB**.', '8-bit: 2⁸ = 256 levels; SNR ≈ 6.02 × 8 + 1.76 = 49.92 dB.'],
      answer: '65,536 levels and about 98 dB; 8-bit gives only 256 levels and about 50 dB.',
      verify: '8 more bits → 8 × 6.02 ≈ 48 dB better ✓.' },
    { t: 'example', n: '5.3', level: 2, title: 'Size of one minute of CD audio',
      engine: { fn: 'audioSize', args: [44100, 16, 2, 60], expect: { bitsPerSecond: 1411200, bytes: 10584000 } },
      problem: 'Find the bitrate and the size of 1 minute of CD-quality audio (44.1 kHz, 16-bit, stereo).',
      recognise: 'Multiply the three settings for the bitrate, then multiply by time and divide by 8 for bytes.',
      steps: ['Bitrate = 44,100 × 16 × 2 = **14,11,200 bit/s = 1,411.2 kbit/s**.', 'Bits in 60 s = 14,11,200 × 60 = 8,46,72,000 bits.', 'Bytes = 8,46,72,000 ÷ 8 = **1,05,84,000 bytes ≈ 10.58 MB** (≈ 10.09 MiB).'],
      answer: '1,411.2 kbit/s; about 10.6 MB per minute.', verify: 'A 74-minute CD: 10.584 × 74 ≈ 783 MB of audio ✓ (CDs store audio without the extra error-correction space used for data).' },
    { t: 'example', n: '5.4', level: 1, title: 'Telephone-quality speech',
      engine: { fn: 'audioSize', args: [8000, 8, 1, 1], expect: { kbps: 64, bytes: 8000 } },
      problem: 'Telephone speech uses 8 kHz sampling, 8 bits, mono. Find the bitrate and the storage for one second and for a 3-minute call.',
      steps: ['Bitrate = 8,000 × 8 × 1 = **64,000 bit/s = 64 kbit/s**.', 'One second = 64,000 ÷ 8 = **8,000 bytes**.', '3 minutes = 180 s × 8,000 = **14,40,000 bytes ≈ 1.44 MB**.'],
      answer: '64 kbit/s; 8 kB per second; about 1.44 MB for 3 minutes.', verify: 'Highest frequency it can carry = 8 ÷ 2 = 4 kHz, enough for speech ✓.' },
    { t: 'example', n: '5.5', level: 2, title: 'A 3-minute studio recording',
      engine: { fn: 'audioSize', args: [48000, 24, 2, 180], expect: { kbps: 2304, mb: 51.84 } },
      problem: 'A song is recorded at 48 kHz, 24-bit, stereo, for 3 minutes. How big is the file?',
      steps: ['Bitrate = 48,000 × 24 × 2 = 23,04,000 bit/s = **2,304 kbit/s**.', 'Size = 23,04,000 × 180 ÷ 8 = **5,18,40,000 bytes = 51.84 MB**.'],
      answer: '51.84 MB.', verify: 'About 1.6 times CD’s bitrate (2,304 ÷ 1,411.2) ✓.' },
    { t: 'callout', kind: 'trap', text: 'Three traps: (1) Nyquist rate is **twice** the highest frequency, not equal to it; (2) bit depth sets **levels = 2ⁿ**, not n levels; (3) forgetting the number of **channels** halves a stereo answer.' },
    { t: 'check', id: 'm5c', q: { type: 'mcq', q: 'To record frequencies up to 15 kHz without aliasing, the sampling rate must be more than:', options: ['7.5 kHz', '15 kHz', '30 kHz', '45 kHz'], answer: 2, explain: 'Nyquist rate = 2 × 15 = 30 kHz.' } }
  ] },
  /* ------------------------------------------------------------ 6 */
  { id: 'm6', title: '6. MIDI, audio formats and audio compression', level: 2, blocks: [
    { t: 'p', text: '**MIDI (Musical Instrument Digital Interface)** is a standard, published in **1983**, that lets electronic instruments, computers and synthesisers talk to each other. A MIDI file does **not** contain sound. It contains **instructions**: which note to play, on which of **16 channels**, how hard (velocity), when to start and stop, which instrument. A **synthesiser** (hardware or software) turns these instructions into sound. **General MIDI** fixes a list of **128 instruments** so that a file sounds roughly the same on any GM device. A note-on message is just 3 bytes (status, note number, velocity).' },
    { t: 'example', n: '6.1', level: 2, title: 'How small is a MIDI melody?',
      problem: 'A simple melody has 400 notes. Each note needs a note-on and a note-off message of 3 bytes each, plus about 1 byte of timing information per message. Estimate the size, and compare with 2 minutes of CD audio.',
      steps: ['Messages = 400 × 2 = 800.', 'Bytes ≈ 800 × (3 + 1) = **3,200 bytes ≈ 3.2 kB**.', 'CD audio for 120 s = 14,11,200 × 120 ÷ 8 = **2,11,68,000 bytes ≈ 21.2 MB**.', 'Ratio ≈ 2,11,68,000 ÷ 3,200 ≈ **6,615 : 1**.'],
      answer: 'About 3.2 kB for MIDI against about 21 MB of CD audio — thousands of times smaller.',
      verify: 'This is why early games and websites used MIDI music; the cost is that it cannot hold speech and its sound depends on the playback synthesiser ✓.' },
    { t: 'table', title: 'MIDI vs digital (sampled) audio', head: ['Point', 'MIDI', 'Digital audio (WAV, MP3)'], rows: [['What is stored', 'performance instructions (notes, timing)', 'samples of the actual sound wave'], ['File size', 'very small (kilobytes for a whole song)', 'large (megabytes per minute)'], ['Editing', 'easy: change notes, tempo, instrument', 'harder: edit the waveform'], ['Speech and natural sounds', 'cannot record speech', 'records anything'], ['Sound quality', 'depends on the playback synthesiser', 'same on every device'], ['Use', 'music composition, background music, keyboards', 'speech, songs, sound effects, narration']] },
    { t: 'table', title: 'Audio file formats', head: ['Format', 'Type', 'Note'], rows: [['WAV, AIFF', 'uncompressed PCM (usually)', 'large; used in editing'], ['FLAC, ALAC', 'lossless compression', 'about half size; original restored exactly'], ['MP3', 'lossy (MPEG-1 Audio Layer III)', 'most common; 128–320 kbit/s'], ['AAC', 'lossy (MPEG-2/MPEG-4)', 'better quality than MP3 at the same bitrate; used by phones and streaming'], ['Ogg Vorbis, Opus', 'lossy, open', 'Opus is used for voice calls and web audio'], ['MIDI (.mid)', 'instructions, not audio', 'tiny files']] },
    { t: 'p', text: '**Lossy audio compression** (MP3, AAC) uses **psychoacoustics** — how we hear. A loud sound hides (**masks**) a quieter sound at a nearby frequency, and we cannot hear sounds below a threshold that depends on frequency. The encoder spends bits only on what we can hear, and throws the rest away. Compressed audio is described by its **bitrate**, so its size is simply bitrate × time.' },
    { t: 'formula', html: 'Compressed size (bytes) = bitrate (bit/s) × seconds ÷ 8;  compression ratio = original size ÷ compressed size', name: 'Compressed media size', vars: [['bitrate', 'from the file’s settings, e.g. 128 kbit/s']] },
    { t: 'example', n: '6.2', level: 2, title: 'MP3 size and compression ratio',
      engine: { fn: 'compression', args: [42336000, 3840000], expect: { ratio: 11.025 } },
      problem: 'A 4-minute song is stored as a 128 kbit/s MP3. Find the MP3 size and its compression ratio compared with CD-quality PCM.',
      steps: ['MP3 size = 1,28,000 × 240 ÷ 8 = **38,40,000 bytes = 3.84 MB**.', 'CD PCM for 240 s = 14,11,200 × 240 ÷ 8 = **4,23,36,000 bytes ≈ 42.3 MB**.', 'Ratio = 4,23,36,000 ÷ 38,40,000 = **11.025 ≈ 11 : 1**.'],
      answer: '3.84 MB; about 11 : 1 (the bitrate ratio 1,411.2 ÷ 128 gives the same answer).',
      verify: 'Ratio of sizes = ratio of bitrates when the time is the same ✓.' },
    { t: 'example', n: '6.3', level: 1, title: 'Size of a streamed podcast',
      engine: { fn: 'streamSize', args: [128, 240], expect: { bytes: 3840000, mb: 3.84 } },
      problem: 'Check the MP3 size of Example 6.2 with the bitrate formula, then find the data used by a 30-minute podcast at 64 kbit/s.',
      steps: ['128 kbit/s × 240 s = 30,720 kbit = 3,840 kB = **3.84 MB** ✓.', 'Podcast: 64,000 × 1,800 ÷ 8 = **14,400,000 bytes = 14.4 MB**.'],
      answer: '3.84 MB; 14.4 MB for the podcast.', verify: 'Half the bitrate, 7.5 times the time: 3.84 × 0.5 × 7.5 = 14.4 ✓.' },
    { t: 'check', id: 'm6c', q: { type: 'mcq', q: 'A MIDI file stores:', options: ['samples of the sound wave', 'compressed speech', 'instructions such as notes and timing', 'video frames'], answer: 2, explain: 'A synthesiser turns MIDI instructions into sound.' } }
  ] },
  /* ------------------------------------------------------------ 7 */
  { id: 'm7', title: '7. Animation', level: 2, blocks: [
    { t: 'p', text: '**Animation** is the illusion of movement made by showing a series of still pictures (frames) quickly, each slightly different from the last. It works because of **persistence of vision** and the brain’s tendency to see smooth motion in quickly changing images. Cinema uses **24 frames per second (fps)**; television uses 25 (PAL) or about 30 (NTSC); simple web animations use 12–15 fps; games aim for 60 fps or more.' },
    { t: 'table', title: 'Kinds of animation', head: ['Kind', 'How it is made'], rows: [
      ['Cel (traditional) animation', 'every frame drawn by hand on transparent sheets (cels) laid over a painted background'],
      ['Key-frame animation with tweening', 'the animator draws only key frames (important poses); the computer fills the in-between frames'],
      ['Path animation', 'an object moves along a drawn path (a car along a road)'],
      ['Morphing', 'one shape changes smoothly into another (a face into another face)'],
      ['Sprite animation', 'small moving images (sprites) over a fixed background — common in 2D games'],
      ['Stop-motion', 'real objects (clay, toys) moved a little and photographed frame by frame'],
      ['3D computer animation', 'models are built, given a skeleton (rigging), posed in key frames and **rendered** into images with lights and cameras'],
      ['Motion capture', 'sensors on a real actor record movement that drives a 3D character']] },
    { t: 'svg', title: 'Key frames and tweening', svg: tweenSvg, caption: 'Linear tweening moves the object by the same step in every frame.' },
    { t: 'p', text: '**Tweening** (from “in-betweening”) calculates the frames between two key frames. **Linear** tweening moves by equal steps; **ease-in / ease-out** starts or ends slowly for natural movement. In 3D, **forward kinematics** moves a chain of joints from the shoulder outward; **inverse kinematics** works backward from where the hand must reach. On the web, animation is made with GIF (frames), CSS animations and transitions, SVG animation, JavaScript with the canvas element, or video.' },
    { t: 'formula', html: 'Frames = fps × seconds;  tween step = (end value − start value) ÷ (frames − 1)', name: 'Frames and tweening', vars: [['frames', 'counted including both key frames']] },
    { t: 'example', n: '7.1', level: 1, title: 'How many frames to draw?',
      problem: 'A 10-second cartoon runs at 24 fps. How many frames does it have? If the animator draws one key frame every 6 frames and the software tweens the rest, how many frames does the animator draw?',
      steps: ['Frames = 24 × 10 = **240**.', 'Key frames: frames 1, 7, 13, …, 235 → 240 ÷ 6 = 40, plus the last frame 240 to end the movement = **41** key frames.', 'In-betweens made by the software = 240 − 41 = **199**.'],
      answer: '240 frames; the animator draws about 41, the computer makes about 199.',
      verify: 'Hand-drawn cel animation would need all 240 drawings — tweening saves about 83 % of the drawing ✓.' },
    { t: 'example', n: '7.2', level: 2, title: 'Linear tweening of a position',
      engine: { fn: 'tween', args: [20, 80, 7], expect: { step: 10, values: [20, 30, 40, 50, 60, 70, 80], inBetweens: 5 } },
      problem: 'A ball is at x = 20 in key frame 1 and at x = 80 in key frame 7. Find its position in every frame with linear tweening.',
      steps: ['Frames = 7, so there are 6 gaps.', 'Step = (80 − 20) ÷ (7 − 1) = **10**.', 'Positions: **20, 30, 40, 50, 60, 70, 80**; frames 2–6 are the 5 in-betweens.'],
      answer: '20, 30, 40, 50, 60, 70, 80.', verify: 'Last value = 20 + 6 × 10 = 80 ✓ (the picture above shows the same frames).' },
    { t: 'check', id: 'm7c', q: { type: 'mcq', q: 'Generating the frames between two key frames automatically is called:', options: ['morphing', 'tweening', 'rendering', 'rigging'], answer: 1, explain: 'Tweening = in-betweening.' } }
  ] },
  /* ------------------------------------------------------------ 8 */
  { id: 'm8', title: '8. Video: standards, resolution and colour sampling', level: 3, blocks: [
    { t: 'p', text: '**Video** is a sequence of frames shown at a fixed **frame rate**, with synchronised audio. Old analog television drew each frame as lines scanned across the screen. The main analog standards were **PAL** (625 lines, 25 frames per second, used in India and much of Europe and Asia), **NTSC** (525 lines, 29.97 frames per second, USA and Japan) and **SECAM** (625 lines, France and parts of Eastern Europe). Analog TV used **interlaced** scanning: each frame was sent as two **fields**, first the odd lines then the even lines, giving 50 or 60 fields per second with less bandwidth. Computer screens and modern video use **progressive** scanning, drawing all lines of a frame in order (the “p” in 1080p; “i” in 1080i means interlaced).' },
    { t: 'table', title: 'Common digital video resolutions', head: ['Name', 'Pixels', 'Aspect ratio'], rows: [['SD (PAL)', '720 × 576', '4:3 or 16:9'], ['HD (720p)', '1280 × 720', '16:9'], ['Full HD (1080p)', '1920 × 1080', '16:9'], ['4K UHD', '3840 × 2160', '16:9'], ['8K UHD', '7680 × 4320', '16:9']] },
    { t: 'p', text: 'Video is usually stored as **Y′CbCr**: brightness (luma, Y) plus two colour-difference signals (chroma, Cb and Cr). The eye notices detail in brightness far more than in colour, so video systems keep Y for every pixel but store colour for groups of pixels — **chroma subsampling**. The notation J:a:b describes a block 4 pixels wide and 2 rows high.' },
    { t: 'svg', title: 'Chroma subsampling 4:4:4, 4:2:2 and 4:2:0', svg: chromaSvg, caption: '4:2:0 halves the data of 4:4:4 with little visible loss — used by DVDs, digital TV, most streaming and phone cameras.' },
    { t: 'formula', html: 'Frame size = width × height × bits per pixel ÷ 8;  data rate = frame size × fps;  total = data rate × seconds', name: 'Uncompressed video', vars: [['bits per pixel', '24 for 4:4:4, 16 for 4:2:2, 12 for 4:2:0 (8-bit samples)']] },
    { t: 'example', n: '8.1', level: 3, title: 'One minute of raw Full-HD video',
      engine: { fn: 'videoSize', args: [1920, 1080, 24, 25, 60], expect: { frameBytes: 6220800, frames: 1500, mbps: 1244.16, totalBytes: 9331200000 } },
      problem: 'Find the uncompressed size of 1 minute of 1920 × 1080 video at 25 fps in 24-bit colour (4:4:4), and its bitrate. Ignore audio.',
      recognise: 'Frame size first (as for an image), then × fps for the rate, then × time.',
      steps: ['Frame = 1920 × 1080 × 3 bytes = **62,20,800 bytes** (≈ 6.22 MB).', 'Per second = 62,20,800 × 25 = 15,55,20,000 bytes/s → × 8 = **1,244.16 Mbit/s**.', 'Frames in a minute = 25 × 60 = 1,500; total = 62,20,800 × 1,500 = **9,33,12,00,000 bytes ≈ 9.33 GB**.'],
      answer: 'About 9.33 GB per minute; about 1.24 Gbit/s.',
      verify: 'A 4.7 GB DVD could hold only about 30 seconds of such raw video — compression is essential ✓.' },
    { t: 'example', n: '8.2', level: 2, title: 'What 4:2:0 saves',
      engine: { fn: 'videoSize', args: [1920, 1080, 12, 30, 10], expect: { frameBytes: 3110400, totalBytes: 933120000 } },
      problem: 'A phone records 10 s of 1080p at 30 fps with 4:2:0 sampling (12 bits per pixel). Find the raw size, and compare with 4:4:4.',
      steps: ['Frame = 1920 × 1080 × 12 ÷ 8 = **31,10,400 bytes** (half of 62,20,800).', 'Frames = 30 × 10 = 300; total = 31,10,400 × 300 = **93,31,20,000 bytes ≈ 933 MB**.', '4:4:4 would need twice as much: ≈ 1.87 GB.'],
      answer: '≈ 933 MB raw, half the 4:4:4 size.', verify: '12 ÷ 24 = 0.5 ✓. The phone then compresses this further with H.264 or H.265 to about 20–50 MB.' },
    { t: 'check', id: 'm8c', q: { type: 'mcq', q: 'The PAL television system, used in India, has:', options: ['525 lines, 29.97 fps', '625 lines, 25 fps', '1080 lines, 60 fps', '720 lines, 24 fps'], answer: 1, explain: 'PAL: 625 lines, 25 frames (50 fields) per second.' } }
  ] },
  /* ------------------------------------------------------------ 9 */
  { id: 'm9', title: '9. Video compression, codecs, containers and streaming', level: 3, blocks: [
    { t: 'p', text: 'Raw video is enormous (topic 8), so all practical video is compressed. A **codec** (coder–decoder) is the method or software that compresses and decompresses it. Video codecs remove two kinds of redundancy. **Spatial redundancy** inside one frame (large areas of similar colour) is removed much like JPEG: the frame is split into blocks, transformed (DCT), and fine detail is quantised away. **Temporal redundancy** between frames (most of the picture does not change from one frame to the next) is removed by **motion compensation**: the encoder finds where each block moved from in a previous frame and stores only the motion vector and the small difference.' },
    { t: 'svg', title: 'A group of pictures (GOP)', svg: gopSvg, caption: 'I frames allow jumping into the video; P and B frames give most of the saving.' },
    { t: 'table', title: 'MPEG frame types', head: ['Frame', 'Coded from', 'Size', 'Note'], rows: [['I (intra)', 'itself only', 'largest', 'a starting point; needed for seeking and recovering from errors'], ['P (predicted)', 'the previous I or P frame', 'medium', 'forward prediction'], ['B (bi-directional)', 'the I/P frames before and after it', 'smallest', 'needs a future frame, so frames are sent out of display order']] },
    { t: 'table', title: 'Codecs and standards', head: ['Standard', 'Main use', 'Note'], rows: [['MPEG-1', 'Video CD; MP3 audio', 'about 1.5 Mbit/s for video and audio together'], ['MPEG-2', 'DVD, digital TV broadcast', 'interlaced video support'], ['H.264 / AVC (MPEG-4 Part 10)', 'Blu-ray, streaming, video calls, phones', 'about half the bitrate of MPEG-2 for similar quality'], ['H.265 / HEVC', '4K streaming, newer phones', 'about half the bitrate of H.264 for similar quality'], ['VP9, AV1', 'web video (open, royalty-free aims)', 'used by large streaming sites'], ['Motion JPEG', 'some cameras', 'every frame is a JPEG — no temporal compression']] },
    { t: 'p', text: 'A **container** (file format) holds the compressed video, audio, subtitles and timing together: **MP4**, **MKV**, **AVI**, **MOV**, **WebM**. The container is not the codec — an MP4 file usually holds H.264 or H.265 video with AAC audio. **Streaming** sends video in small pieces that play while the rest downloads. **Adaptive bitrate streaming** (HLS, MPEG-DASH) keeps several versions at different bitrates and switches automatically to match the viewer’s network speed — this is why a video drops to lower quality when the signal weakens instead of stopping.' },
    { t: 'example', n: '9.1', level: 2, title: 'Size of a compressed video lesson',
      engine: { fn: 'streamSize', args: [5000, 600], expect: { mb: 375 } },
      problem: 'A 10-minute Full-HD lesson is encoded with H.264 at 5 Mbit/s (video and audio together). How big is the file, and what is its compression ratio compared with raw 4:2:0 video at 25 fps?',
      steps: ['Size = 50,00,000 × 600 ÷ 8 = **37,50,00,000 bytes = 375 MB**.', 'Raw 4:2:0 at 25 fps = 31,10,400 × 25 × 600 = 46,65,60,00,000 bytes ≈ 46.7 GB.', 'Ratio ≈ 46,656 ÷ 375 ≈ **124 : 1**.'],
      answer: '375 MB; about 124 : 1 compression.', verify: 'A ratio around 100:1 or more is normal for H.264 at this quality ✓.' },
    { t: 'example', n: '9.2', level: 2, title: 'Counting frame types in a GOP',
      problem: 'A video uses the GOP pattern I B B P B B P B B P B B (12 frames) and runs at 24 fps. How many I, P and B frames are there per GOP and per second? How often can a player jump in (start at an I frame)?',
      steps: ['Per GOP: I = **1**, P = **3**, B = **8** (1 + 3 + 8 = 12).', 'GOPs per second = 24 ÷ 12 = 2 → per second: 2 I, 6 P, 16 B.', 'An I frame every 12 frames = every **0.5 s**, so seeking lands within half a second.'],
      answer: '1 I, 3 P, 8 B per GOP; 2 I, 6 P, 16 B per second; a jump-in point every 0.5 s.', verify: 'Counts add up to 24 per second ✓. A longer GOP saves bits but makes seeking slower.' },
    { t: 'example', n: '9.3', level: 1, title: 'How much video fits on a DVD?',
      problem: 'How many minutes of 5 Mbit/s video fit on a 4.7 GB single-layer DVD (1 GB = 10⁹ bytes)?',
      steps: ['Capacity in bits = 4.7 × 10⁹ × 8 = 37.6 × 10⁹ bits.', 'Time = 37.6 × 10⁹ ÷ (5 × 10⁶) = **7,520 s**.', '7,520 ÷ 60 ≈ **125 minutes**.'],
      answer: 'About 125 minutes (just over 2 hours).', verify: 'At 10 Mbit/s it would be half: about 63 minutes ✓.' },
    { t: 'check', id: 'm9c', q: { type: 'mcq', q: 'Which frame type is coded without reference to any other frame?', options: ['I frame', 'P frame', 'B frame', 'none'], answer: 0, explain: 'Intra frames are self-contained.' } }
  ] },
  /* ------------------------------------------------------------ 10 */
  { id: 'm10', title: '10. Compression methods: lossless and lossy', level: 2, blocks: [
    { t: 'p', text: 'All media compression is either **lossless** — the original can be rebuilt exactly (needed for text, programs, medical images, master recordings) — or **lossy** — some information is thrown away forever for much smaller files (photos, music, video for viewing). Chapter EMG.3 lists the formats; here we work through the methods.' },
    { t: 'table', head: ['Method', 'Type', 'Idea', 'Used in'], rows: [
      ['Run-length encoding (RLE)', 'lossless', 'replace a run of repeated symbols with count + symbol', 'BMP (option), fax, simple graphics'],
      ['Huffman coding', 'lossless', 'short codes for common symbols, long codes for rare ones (variable-length, prefix-free)', 'JPEG, MP3, ZIP (with other steps)'],
      ['LZW / LZ77 (dictionary)', 'lossless', 'replace repeated strings with references to a dictionary', 'GIF, TIFF, ZIP, PNG (DEFLATE)'],
      ['Transform coding (DCT) + quantisation', 'lossy', 'convert blocks to frequencies and drop fine detail', 'JPEG, MPEG video'],
      ['Psychoacoustic coding', 'lossy', 'drop sounds that are masked or too quiet to hear', 'MP3, AAC'],
      ['Motion compensation', 'lossy (with DCT)', 'code only the change between frames', 'MPEG, H.264, H.265']] },
    { t: 'steps', title: 'How JPEG compresses a photo', items: ['Convert RGB to Y′CbCr and usually subsample the colour (4:2:0).', 'Split each channel into 8 × 8 pixel blocks.', 'Apply the discrete cosine transform (DCT) to each block: 64 frequency coefficients.', 'Quantise: divide by a table and round — high frequencies (fine detail) mostly become 0. This is where quality is lost; the quality setting controls the table.', 'Read the coefficients in a zig-zag order so the zeros group together, then run-length and Huffman encode them (lossless).'] },
    { t: 'example', n: '10.1', level: 1, title: 'Run-length encoding a row of pixels',
      engine: { fn: 'rle', args: ['WWWWWWWWWWWWBWWWWWWWWWWWWBBB'], expect: { encoded: '12W1B12W3B', originalLength: 28, encodedLength: 10, ratio: 2.8 } },
      problem: 'A row of a black-and-white scan reads WWWWWWWWWWWWBWWWWWWWWWWWWBBB (W = white, B = black). Encode it with RLE (count followed by symbol) and find the compression ratio in characters.',
      steps: ['Runs: 12 W, 1 B, 12 W, 3 B.', 'Encoded: **12W1B12W3B**.', 'Original 28 characters; encoded 10 characters → ratio 28 ÷ 10 = **2.8 : 1**.'],
      answer: '12W1B12W3B; ratio 2.8 : 1.', verify: 'Decoding gives 12 + 1 + 12 + 3 = 28 symbols in the same order ✓.' },
    { t: 'example', n: '10.2', level: 2, title: 'When RLE makes a file bigger',
      engine: { fn: 'rle', args: ['ABABAB'], expect: { encoded: '1A1B1A1B1A1B', encodedLength: 12, ratio: 0.5 } },
      problem: 'Encode ABABAB with the same RLE scheme. What happens?',
      steps: ['Every run has length 1: 1A 1B 1A 1B 1A 1B.', 'Encoded = **1A1B1A1B1A1B**, 12 characters — **twice** the original 6.'],
      answer: 'The output doubles (ratio 0.5): RLE suits long runs, not data that changes every symbol.',
      verify: 'This is why photos (few long runs) are not compressed with RLE alone ✓.' },
    { t: 'callout', kind: 'mistake', text: 'Saving a JPEG again and again loses a little more quality each time (generation loss). Edit from the original or a lossless copy (PNG, TIFF), and export to JPEG only at the end.' },
    { t: 'check', id: 'm10c', q: { type: 'mcq', q: 'Which step in JPEG is where information is lost?', options: ['colour conversion', 'DCT', 'quantisation', 'Huffman coding'], answer: 2, explain: 'Rounding the DCT coefficients discards detail.' } }
  ] },
  /* ------------------------------------------------------------ 11 */
  { id: 'm11', title: '11. Designing a multimedia project', level: 2, blocks: [
    { t: 'p', text: 'A multimedia project — an e-learning module, a kiosk, an educational game — is built in stages, like any software project. Tay Vaughan’s widely used description has four: **planning and costing**, **designing and producing**, **testing**, and **delivering**.' },
    { t: 'table', head: ['Stage', 'What happens', 'Outputs'], rows: [
      ['1. Planning and costing', 'define the aim, audience, content and platform; estimate time, money, skills and equipment; check copyright of material', 'proposal, budget, schedule, content outline'],
      ['2. Designing and producing', 'design the structure and screens, then create and assemble the media', 'storyboard, flowchart, scripts, graphics, audio, video, the working program'],
      ['3. Testing', 'check that everything works and meets the aim; alpha test (inside the team), beta test (with real users)', 'bug lists, fixes, user feedback'],
      ['4. Delivering', 'package and give it to users: web, app store, USB/DVD, LMS; with help files and support', 'final product, documentation']] },
    { t: 'p', text: 'A **storyboard** is a sequence of sketches, one per screen or scene, showing what appears, the text, narration, sound and links — the blueprint of the project. A **flowchart** or **navigation map** shows how screens connect. Good projects follow user-interface principles: consistent layout and buttons, clear navigation (the user always knows where they are and how to go back), feedback for every action, readable text, captions for audio, and accessibility for users with disabilities.' },
    { t: 'svg', title: 'Navigation structures', svg: navSvg, caption: 'Choose linear for a guided lesson, hierarchical for a reference module, non-linear for exploration, composite for most real projects.' },
    { t: 'list', items: ['**Linear**: one screen after another, like a book — good for step-by-step lessons.', '**Hierarchical**: a tree of menus — good for organised reference material.', '**Non-linear**: free links between screens — good for exploration, but users can get lost.', '**Composite**: a mix, usually hierarchical with some cross links — the most common in practice.'] },
    { t: 'p', text: 'A typical **team**: a producer or project manager, a subject-matter expert (the teacher), an instructional designer, a script writer, graphic artists and animators, audio and video specialists, and a programmer or authoring specialist. In a school, one teacher may do most of these jobs with free tools. **Copyright**: use your own material, public-domain or openly licensed material (Creative Commons), and give credit as the licence asks.' },
    { t: 'example', n: '11.1', level: 2, title: 'Planning the size of a lesson module',
      problem: 'A Class 11 module has 20 screens, each with one 1280 × 720 PNG image (about 0.5 MB after compression), 1 minute of narration in 64 kbit/s AAC, and 4 short videos of 2 minutes each at 2 Mbit/s. Estimate the download size.',
      steps: ['Images: 20 × 0.5 MB = 10 MB.', 'Narration: 20 min × 60 s × 64,000 ÷ 8 = 9,600,000 bytes = 9.6 MB.', 'Videos: 8 min × 60 s × 2,000,000 ÷ 8 = 120,000,000 bytes = 120 MB.', 'Total ≈ 10 + 9.6 + 120 = **≈ 140 MB**.'],
      answer: 'About 140 MB — video is about 86 % of it.', verify: 'To fit slow village connections, cut the video bitrate or offer audio-only and lower-resolution versions ✓.' },
    { t: 'check', id: 'm11c', q: { type: 'mcq', q: 'A sequence of sketches showing each screen’s content, narration and links is a:', options: ['flowchart', 'storyboard', 'timeline', 'codec'], answer: 1, explain: 'The storyboard is the project’s blueprint.' } }
  ] },
  /* ------------------------------------------------------------ 12 */
  { id: 'm12', title: '12. Authoring tools and multimedia software', level: 2, blocks: [
    { t: 'p', text: '**Authoring tools** let a designer assemble text, images, sound, animation and video into an interactive product, often with little programming. Vaughan groups them by their **metaphor** (way of organising the project):' },
    { t: 'table', head: ['Kind of authoring tool', 'How you build', 'Classic examples', 'Modern equivalents'], rows: [
      ['Card- or page-based', 'the project is a stack of cards or pages; links and scripts move between them', 'HyperCard, ToolBook', 'presentation software (PowerPoint, LibreOffice Impress), web pages, e-book tools'],
      ['Icon-based, event-driven (flowline)', 'drag icons for actions (show image, play sound, wait, branch) onto a flowchart', 'Authorware, IconAuthor', 'visual e-learning builders, block-based tools such as Scratch'],
      ['Time-based', 'media are placed on a timeline with tracks and frames, like a film', 'Director, Flash (support ended in 2020)', 'Adobe Animate, video editors, HTML5 animation tools']] },
    { t: 'p', text: 'Features to look for in an authoring tool: editing of each medium, organising and navigation, programming or scripting for interaction, support for many file formats, playback and delivery options (web, Windows, Android), and cost. Today most multimedia is delivered on the **web**: HTML5 has `audio` and `video` elements, the `canvas` element for drawing, CSS for animation, and JavaScript for interaction — all free and running in every browser.' },
    { t: 'table', title: 'Tools for each medium (free and open-source examples first)', head: ['Medium', 'Free / open-source', 'Commercial'], rows: [['Images', 'GIMP, Inkscape (vector), Krita', 'Adobe Photoshop, Illustrator'], ['Audio', 'Audacity, MuseScore (MIDI/notation)', 'Adobe Audition'], ['Video', 'OpenShot, Kdenlive, Shotcut', 'Adobe Premiere Pro, Final Cut Pro'], ['Animation and 3D', 'Blender, Synfig, OpenToonz', 'Adobe Animate, Maya, 3ds Max'], ['Screen recording', 'OBS Studio', 'Camtasia'], ['Presentation / authoring', 'LibreOffice Impress, H5P, Scratch', 'PowerPoint, Articulate Storyline']] },
    { t: 'p', text: '**Hardware**: input devices (scanner, digital camera, microphone, graphics tablet, webcam, MIDI keyboard), output devices (monitor, projector, speakers, headphones, printer), storage (SSD, memory cards, cloud), and a **sound card** (ADC and DAC) and **graphics card (GPU)** for rendering and video encoding. For a school, a laptop, a USB microphone, a projector and free software are enough to start.' },
    { t: 'table', title: 'Choosing an authoring tool: questions to ask', head: ['Question', 'Why it matters'], rows: [['Which platforms must it run on?', 'web, Windows, Android; a tool that exports HTML5 runs almost everywhere'], ['How much interaction is needed?', 'simple branching suits page-based tools; quizzes with scoring may need scripting or H5P-type tools'], ['Who will build and update it?', 'a teacher without programming skills needs a visual tool; a programmer may prefer HTML and JavaScript'], ['Which media formats must it accept?', 'MP4/H.264 video, MP3/AAC audio, PNG/JPEG/SVG images are the safest choices'], ['Cost and licence', 'free and open-source tools avoid yearly fees and can be shared with students'], ['Accessibility', 'support for captions, keyboard use and readable text']] },
    { t: 'callout', kind: 'bihar', text: 'For TRE classrooms in Bihar, free tools matter: a teacher can record with Audacity or OBS, edit with OpenShot, draw diagrams in Inkscape and build interactive quizzes with H5P or LibreOffice Impress — no licence fees and they run on ordinary laptops.' },
    { t: 'check', id: 'm12c', q: { type: 'mcq', q: 'Macromedia Director and Flash are examples of which kind of authoring tool?', options: ['card-based', 'icon-based', 'time-based', 'database-based'], answer: 2, explain: 'Both arrange media on a timeline of frames.' } }
  ] },
  /* ------------------------------------------------------------ 13 */
  { id: 'm13', title: '13. Trends in multimedia', level: 2, blocks: [
    { t: 'list', items: ['**Streaming everywhere**: music, video and live classes delivered with adaptive bitrate streaming; content delivery networks keep copies near users.', '**Better codecs**: H.265 and AV1 give the same quality at much lower bitrates, making 4K and HD on mobile data practical.', '**Virtual reality (VR)**: a headset shows a fully computer-made 3D world; **augmented reality (AR)** adds digital objects to the real view through a phone camera; **mixed reality (MR)** lets them interact. 360° video lets viewers look around a recorded scene.', '**3D and game engines** (Unity, Unreal, Godot) are used for simulations, virtual labs and training, not only games.', '**AI in media**: automatic captions and translation, noise removal, upscaling, text-to-speech and speech-to-text; also **deepfakes** — convincing fake audio and video — which make media literacy and checking sources important.', '**E-learning and MOOCs**: video lectures with quizzes; national platforms such as SWAYAM and DIKSHA host multimedia course material.', '**Accessibility**: captions, audio description, transcripts and screen-reader support are now expected, and often legally required for public services.'] },
    { t: 'p', text: '**Why streaming quality changes with your connection**: a streaming service keeps the same video at several bitrates (for example 0.4, 1, 2.5 and 5 Mbit/s). The player measures how fast pieces are arriving and asks for the highest bitrate the connection can keep up with. Data used per hour is simply bitrate × 3,600 ÷ 8, so the choice of quality decides how much of a mobile data pack is used — an important point for students who study on phones.' },
    { t: 'example', n: '13.1', level: 1, title: 'Mobile data used by online classes',
      engine: { fn: 'streamSize', args: [1000, 3600], expect: { mb: 450 } },
      problem: 'A student watches a 1-hour live class at 1 Mbit/s (a typical 480p stream). How much data does it use? How many such hours fit in a 1.5 GB daily pack?',
      steps: ['Data = 10,00,000 × 3,600 ÷ 8 = **45,00,00,000 bytes = 450 MB**.', 'Hours = 1,500 ÷ 450 ≈ **3.3 hours**.', 'At 2.5 Mbit/s (720p) the same hour would use 1,125 MB, so only about 1.3 hours fit.'],
      answer: '450 MB per hour; about 3 hours a day on a 1.5 GB pack at that quality.',
      verify: 'Data per hour in MB = bitrate in Mbit/s × 450 (since 3,600 ÷ 8 = 450): 1 × 450 = 450 ✓.' },
    { t: 'p', text: 'Other directions worth knowing: **cloud gaming** (the game runs on a server and is streamed as video), **interactive video** (choices inside the video), **podcasts and short-form video** as learning formats, **volumetric video and digital humans** for virtual events, and **haptics** (touch feedback) in controllers and phones. For a teacher the practical trend is simple: lessons are increasingly a mix of short videos, interactive questions and downloadable notes that work on low-cost phones and slow connections.' },
    { t: 'callout', kind: 'warn', text: 'Deepfake videos and cloned voices are used in frauds. Teach students to check unusual messages through another channel (call the person back on a known number) before acting, especially if money is asked for.' },
    { t: 'check', id: 'm13c', q: { type: 'mcq', q: 'Adding digital objects to a live camera view of the real world is:', options: ['virtual reality', 'augmented reality', 'motion capture', 'tweening'], answer: 1, explain: 'AR augments the real view; VR replaces it.' } }
  ] },
  /* ------------------------------------------------------------ 14 */
  { id: 'm14', title: '14. Exam facts, traps and method summary', level: 2, blocks: [
    { t: 'table', title: 'Quick facts', head: ['Topic', 'Fact'], rows: [
      ['Elements', 'text, images, audio, animation, video (+ interaction)'], ['72 points', '1 inch'], ['ASCII / UTF-8', '7 bits, 128 characters / 1–4 bytes; Devanagari 3 bytes'],
      ['Outline fonts', 'PostScript Type 1, TrueType, OpenType'], ['Hearing range', 'about 20 Hz – 20 kHz'], ['Nyquist rate', '2 × highest frequency'],
      ['Levels', '2ⁿ for n bits'], ['SNR', '≈ 6.02n + 1.76 dB'], ['CD audio', '44.1 kHz, 16-bit, stereo, 1,411.2 kbit/s'], ['Telephone', '8 kHz, 8-bit, mono, 64 kbit/s'],
      ['MIDI', '1983; instructions not sound; 16 channels; General MIDI 128 instruments'], ['MP3', 'MPEG-1 Audio Layer III (lossy)'],
      ['Frame rates', 'film 24; PAL 25 (625 lines); NTSC 29.97 (525 lines)'], ['Chroma', '4:4:4 = 24 bpp, 4:2:2 = 16, 4:2:0 = 12'],
      ['Frame types', 'I (self), P (from past), B (both sides, smallest)'], ['H.264', 'MPEG-4 Part 10, AVC'], ['Containers', 'MP4, MKV, AVI, MOV, WebM'],
      ['Project stages', 'planning and costing → designing and producing → testing → delivering'], ['Navigation', 'linear, hierarchical, non-linear, composite'], ['Authoring', 'card/page-based, icon-based, time-based']] },
    { t: 'callout', kind: 'trap', text: 'Five traps: (1) bits vs bytes — divide by 8 for bytes; (2) MB as 10⁶ vs 2²⁰ bytes — follow the question; (3) a container (MP4) is not a codec (H.264); (4) MIDI cannot store speech; (5) B frames are the smallest, not the largest.' },
    { t: 'steps', title: 'Method summary for numericals', items: ['Image: w × h × bpp ÷ 8 bytes; colours = 2^bpp.', 'Audio: rate × bits × channels = bit/s; × seconds ÷ 8 = bytes.', 'Nyquist: fs > 2·f_max; alias = |f − k·fs|.', 'Bit depth: levels 2ⁿ; SNR ≈ 6.02n + 1.76 dB.', 'Video: frame bytes × fps × seconds; bpp 24/16/12 for 4:4:4/4:2:2/4:2:0.', 'Compressed: bitrate × seconds ÷ 8; ratio = original ÷ compressed.', 'Animation: frames = fps × seconds; tween step = (end − start) ÷ (frames − 1).', 'RLE: count + symbol per run; helps only with long runs.'] },
    { t: 'hinglish', text: 'Formula yaad: Audio = rate × bit × channel × time ÷ 8. Video = width × height × bpp ÷ 8 × fps × time. Nyquist = do guna. MIDI = sirf instructions, awaaz nahi. I frame sabse bada, B sabse chhota.' },
    { t: 'lab', lab: 'multimedia', name: 'Multimedia size calculator', text: 'Try your own settings: audio size and quality, aliasing, image and video sizes, compression ratio, RLE and tweening.' }
  ] }
  ],
  exam: {
    prelims: ['Definition, elements, linear vs interactive, hypermedia, applications', 'Typeface vs font, points, serif/sans-serif, bitmap vs outline fonts, ASCII, Unicode, UTF-8', 'Colour depth and image size numericals; colour models', 'Sound: frequency, amplitude, hearing range', 'Sampling, Nyquist theorem, aliasing, quantisation, bit depth, SNR', 'Audio size and bitrate numericals; CD and telephone settings', 'MIDI vs digital audio; audio formats; psychoacoustic compression', 'Animation kinds, key frames, tweening, frame counts', 'PAL, NTSC, interlaced vs progressive, resolutions, chroma subsampling; raw video size', 'Codecs, containers, I/P/B frames, GOP, streaming', 'RLE, Huffman, LZW, JPEG steps', 'Project stages, storyboard, navigation structures, team', 'Authoring tool types and examples; multimedia hardware and software', 'Trends: streaming, VR/AR, AI media, accessibility'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on multimedia is available in this project’s verified sources, so none is shown as a PYQ. Multimedia is a full unit of the STET Computer Science syllabus (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['Multimedia = text, images, audio, animation and video together under computer control, usually interactive; hypermedia links any media.', 'Discrete media (text, images) vs continuous media (audio, video, animation), which need steady delivery.', 'Typeface = design family; font = one size and style; 72 pt = 1 inch; outline fonts (TrueType, OpenType) scale smoothly; Unicode/UTF-8 for all scripts.', 'Image bytes = w × h × bpp ÷ 8; colours = 2^bpp; RGB for screens, CMYK for print, Y′CbCr for video.', 'Sound: frequency → pitch, amplitude → loudness; hearing 20 Hz–20 kHz.', 'Sampling > 2·f_max (Nyquist) to avoid aliasing; n bits → 2ⁿ levels, SNR ≈ 6.02n + 1.76 dB.', 'PCM size = rate × bits × channels × seconds ÷ 8; CD = 1,411.2 kbit/s ≈ 10.6 MB per minute.', 'MIDI stores instructions (16 channels, 128 GM instruments), tiny files, cannot record speech.', 'MP3/AAC: lossy, psychoacoustic masking; compressed size = bitrate × time.', 'Animation: frames = fps × time; key frames + tweening; cel, path, morphing, sprite, stop-motion, 3D, motion capture.', 'Video: PAL 625 lines 25 fps (India), NTSC 525 lines 29.97 fps; interlaced vs progressive; 4:2:0 halves raw size.', 'Codecs remove spatial and temporal redundancy; I/P/B frames in a GOP; MPEG-1, MPEG-2, H.264, H.265, AV1; containers MP4, MKV.', 'Lossless (RLE, Huffman, LZW) vs lossy (DCT + quantisation, psychoacoustic, motion compensation).', 'Project: planning and costing → designing and producing → testing → delivering; storyboard; linear, hierarchical, non-linear, composite navigation.', 'Authoring tools: card/page-based, icon-based, time-based; free tools: GIMP, Inkscape, Audacity, OpenShot, Blender, OBS.'],
    dates: [['1983', 'MIDI 1.0 specification'], ['1987', 'HyperCard released by Apple'], ['about 1991', 'TrueType fonts released'], ['1993', 'MPEG-1 standard (Video CD, MP3)'], ['2003', 'H.264 / AVC standard'], ['2013', 'H.265 / HEVC standard'], ['2020', 'Adobe ends support for Flash Player']],
    terms: [['Sampling rate', 'samples taken per second'], ['Bit depth', 'bits per sample; sets the number of levels'], ['Aliasing', 'false low frequency from sampling too slowly'], ['PCM', 'uncompressed sampled audio'], ['Codec', 'coder-decoder that compresses media'], ['Container', 'file format that holds compressed streams'], ['GOP', 'group of pictures starting with an I frame'], ['Chroma subsampling', 'storing colour at lower resolution than brightness'], ['Tweening', 'automatic in-between frames'], ['Storyboard', 'sketch plan of every screen or scene'], ['Kerning', 'space adjustment between a pair of letters']],
    memory: ['Audio size: “R-B-C-T by 8” — Rate × Bits × Channels × Time ÷ 8.', 'Nyquist: “double the top”.', 'I-P-B: Independent, Previous, Both.', 'Vaughan stages: “Plan, Produce, Test, Deliver”.']
  },
  formulaSheet: [['Image size', 'w × h × bpp ÷ 8 bytes; colours 2^bpp'], ['Audio bitrate', 'rate × bits × channels'], ['Audio size', 'bitrate × seconds ÷ 8'], ['Nyquist rate', '2 × f_max'], ['Alias frequency', '|f − k·fs| (nearest k)'], ['Levels and SNR', '2ⁿ; ≈ 6.02n + 1.76 dB'], ['Video size', 'w × h × bpp ÷ 8 × fps × seconds'], ['Compressed size', 'bitrate × seconds ÷ 8'], ['Compression ratio', 'original ÷ compressed'], ['Frames and tween step', 'fps × seconds; (end − start) ÷ (frames − 1)'], ['Font size', '72 pt = 1 inch']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'Which is NOT one of the basic elements of multimedia?', options: ['text', 'audio', 'compiler', 'video'], answer: 2, explain: 'Elements: text, images, audio, animation, video.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'Links between pictures, sounds and videos (not only text) make:', options: ['hypertext', 'hypermedia', 'a codec', 'a GOP'], answer: 1, explain: 'Hypermedia extends hypertext to all media.', label: 'AI-generated practice' },
    { id: 'q3', type: 'mcq', difficulty: 'E', q: 'How many points make one inch?', options: ['12', '36', '72', '96'], answer: 2, explain: '72 pt = 1 inch.', label: 'AI-generated practice' },
    { id: 'q4', type: 'mcq', difficulty: 'M', q: 'Adjusting the space between the letters A and V specifically is called:', options: ['leading', 'kerning', 'tracking', 'aliasing'], answer: 1, explain: 'Kerning is for a pair; tracking for a whole line.', label: 'AI-generated practice' },
    { id: 'q5', type: 'mcq', difficulty: 'M', q: 'In UTF-8, a Devanagari letter such as क takes:', options: ['1 byte', '2 bytes', '3 bytes', '4 bytes'], answer: 2, explain: 'Code points U+0900–U+097F use 3 bytes.', label: 'AI-generated practice' },
    { id: 'q6', type: 'mcq', difficulty: 'M', q: 'An 800 × 600 image in 24-bit colour, uncompressed, takes:', options: ['4,80,000 bytes', '14,40,000 bytes', '1,15,20,000 bytes', '3,60,000 bytes'], answer: 1, explain: '800 × 600 × 3 = 14,40,000 bytes.', label: 'AI-generated practice', engine: { fn: 'imageSize', args: [800, 600, 24], expect: { bytes: 1440000 } } },
    { id: 'q7', type: 'mcq', difficulty: 'E', q: 'A 4-bit image can show how many colours?', options: ['4', '8', '16', '256'], answer: 2, explain: '2⁴ = 16.', label: 'AI-generated practice', engine: { fn: 'imageSize', args: [100, 100, 4], expect: { colours: 16 } } },
    { id: 'q8', type: 'mcq', difficulty: 'E', q: 'The colour model used by printers is:', options: ['RGB', 'CMYK', 'Y′CbCr', 'HSV'], answer: 1, explain: 'Printing mixes inks: cyan, magenta, yellow, black.', label: 'AI-generated practice' },
    { id: 'q9', type: 'mcq', difficulty: 'E', q: 'The loudness of a sound depends mainly on its:', options: ['frequency', 'amplitude', 'sampling rate', 'codec'], answer: 1, explain: 'Bigger amplitude = louder.', label: 'AI-generated practice' },
    { id: 'q10', type: 'mcq', difficulty: 'M', q: 'A signal contains frequencies up to 22 kHz. The minimum (Nyquist) sampling rate is:', options: ['11 kHz', '22 kHz', '44 kHz', '88 kHz'], answer: 2, explain: '2 × 22 = 44 kHz.', label: 'AI-generated practice', engine: { fn: 'sampling', args: [22000, 48000], expect: { nyquistRate: 44000 } } },
    { id: 'q11', type: 'mcq', difficulty: 'H', q: 'A 7 kHz tone is sampled at 10 kHz. It is heard at:', options: ['3 kHz', '5 kHz', '7 kHz', '17 kHz'], answer: 0, explain: '|7 − 10| = 3 kHz (aliasing, since 10 is less than 14).', label: 'AI-generated practice', engine: { fn: 'sampling', args: [7000, 10000], expect: { ok: false, heardAt: 3000 } } },
    { id: 'q12', type: 'mcq', difficulty: 'E', q: '8-bit audio has how many quantisation levels?', options: ['8', '16', '128', '256'], answer: 3, explain: '2⁸ = 256.', label: 'AI-generated practice', engine: { fn: 'audioQuant', args: [8], expect: { levels: 256 } } },
    { id: 'q13', type: 'mcq', difficulty: 'M', q: 'Each extra bit of bit depth improves the SNR by about:', options: ['1 dB', '3 dB', '6 dB', '10 dB'], answer: 2, explain: 'About 6.02 dB per bit.', label: 'AI-generated practice' },
    { id: 'q14', type: 'mcq', difficulty: 'M', q: 'The bitrate of CD audio is:', options: ['64 kbit/s', '128 kbit/s', '705.6 kbit/s', '1,411.2 kbit/s'], answer: 3, explain: '44,100 × 16 × 2 = 1,411,200 bit/s.', label: 'AI-generated practice', engine: { fn: 'audioSize', args: [44100, 16, 2, 1], expect: { kbps: 1411.2 } } },
    { id: 'q15', type: 'mcq', difficulty: 'H', q: 'Uncompressed mono audio, 22,050 Hz, 8-bit, 10 seconds, takes:', options: ['22,050 bytes', '2,20,500 bytes', '4,41,000 bytes', '17,64,000 bytes'], answer: 1, explain: '22,050 × 8 × 1 × 10 ÷ 8 = 2,20,500 bytes.', label: 'AI-generated practice', engine: { fn: 'audioSize', args: [22050, 8, 1, 10], expect: { bytes: 220500 } } },
    { id: 'q16', type: 'mcq', difficulty: 'H', q: 'Stereo, 48 kHz, 16-bit audio for 1 minute is about:', options: ['5.76 MB', '11.52 MB', '23.04 MB', '2.88 MB'], answer: 1, explain: '48,000 × 16 × 2 × 60 ÷ 8 = 11,520,000 bytes.', label: 'AI-generated practice', engine: { fn: 'audioSize', args: [48000, 16, 2, 60], expect: { mb: 11.52 } } },
    { id: 'q17', type: 'mcq', difficulty: 'E', q: 'A MIDI file cannot be used to store:', options: ['a piano melody', 'drum patterns', 'a recorded speech', 'the tempo of a song'], answer: 2, explain: 'MIDI holds note instructions, not recorded sound.', label: 'AI-generated practice' },
    { id: 'q18', type: 'mcq', difficulty: 'M', q: 'The number of channels in a single MIDI connection is:', options: ['2', '8', '16', '128'], answer: 2, explain: '16 channels; 128 is the number of General MIDI instruments.', label: 'AI-generated practice' },
    { id: 'q19', type: 'mcq', difficulty: 'E', q: 'MP3 is short for:', options: ['MPEG-1 Audio Layer III', 'MPEG-3', 'Multimedia Player 3', 'MIDI Protocol 3'], answer: 0, explain: 'There is no separate MPEG-3 standard behind it.', label: 'AI-generated practice' },
    { id: 'q20', type: 'mcq', difficulty: 'M', q: 'A 5-minute song at 192 kbit/s takes:', options: ['0.96 MB', '5.76 MB', '7.2 MB', '57.6 MB'], answer: 2, explain: '192,000 × 300 ÷ 8 = 7,200,000 bytes.', label: 'AI-generated practice', engine: { fn: 'streamSize', args: [192, 300], expect: { mb: 7.2 } } },
    { id: 'q21', type: 'mcq', difficulty: 'E', q: 'Cinema film normally runs at:', options: ['12 fps', '24 fps', '50 fps', '100 fps'], answer: 1, explain: '24 frames per second.', label: 'AI-generated practice' },
    { id: 'q22', type: 'mcq', difficulty: 'M', q: 'Changing one image smoothly into another (a face into a lion) is:', options: ['tweening', 'morphing', 'rendering', 'kerning'], answer: 1, explain: 'Morphing transforms one shape into another.', label: 'AI-generated practice' },
    { id: 'q23', type: 'mcq', difficulty: 'H', q: 'Key frames at x = 0 (frame 1) and x = 100 (frame 5). With linear tweening, x in frame 3 is:', options: ['25', '40', '50', '60'], answer: 2, explain: 'Step = 100 ÷ 4 = 25; frame 3 = 50.', label: 'AI-generated practice', engine: { fn: 'tween', args: [0, 100, 5], expect: { values: [0, 25, 50, 75, 100] } } },
    { id: 'q24', type: 'mcq', difficulty: 'M', q: 'Sending each frame as two fields of odd and even lines is called:', options: ['progressive scan', 'interlaced scan', 'chroma subsampling', 'streaming'], answer: 1, explain: 'Interlacing, used by analog TV.', label: 'AI-generated practice' },
    { id: 'q25', type: 'mcq', difficulty: 'E', q: 'NTSC television uses:', options: ['625 lines, 25 fps', '525 lines, 29.97 fps', '1080 lines, 24 fps', '576 lines, 30 fps'], answer: 1, explain: 'NTSC: 525 lines, about 30 fps.', label: 'AI-generated practice' },
    { id: 'q26', type: 'mcq', difficulty: 'H', q: 'One raw 640 × 480 frame in 24-bit colour, at 30 fps, gives a data rate of about:', options: ['0.92 MB/s', '9.2 MB/s', '27.6 MB/s', '276 MB/s'], answer: 2, explain: '9,21,600 × 30 = 2,76,48,000 bytes/s.', label: 'AI-generated practice', engine: { fn: 'videoSize', args: [640, 480, 24, 30, 1], expect: { bytesPerSecond: 27648000 } } },
    { id: 'q27', type: 'mcq', difficulty: 'M', q: 'Compared with 4:4:4, 4:2:0 chroma subsampling reduces raw video data to:', options: ['three quarters', 'two thirds', 'one half', 'one third'], answer: 2, explain: '12 bpp instead of 24.', label: 'AI-generated practice' },
    { id: 'q28', type: 'mcq', difficulty: 'E', q: 'The smallest frame type in MPEG video is usually the:', options: ['I frame', 'P frame', 'B frame', 'key frame'], answer: 2, explain: 'B frames are predicted from both sides.', label: 'AI-generated practice' },
    { id: 'q29', type: 'mcq', difficulty: 'M', q: 'Which of these is a container, not a codec?', options: ['H.264', 'H.265', 'MP4', 'AV1'], answer: 2, explain: 'MP4 holds streams coded by codecs.', label: 'AI-generated practice' },
    { id: 'q30', type: 'mcq', difficulty: 'H', q: 'A 100 MB original is compressed to 8 MB. The compression ratio is:', options: ['8 : 1', '12.5 : 1', '92 : 1', '0.08 : 1'], answer: 1, explain: '100 ÷ 8 = 12.5.', label: 'AI-generated practice', engine: { fn: 'compression', args: [100, 8], expect: { ratio: 12.5, savedPct: 92 } } },
    { id: 'q31', type: 'mcq', difficulty: 'M', q: 'RLE of AAAAABBBCC is:', options: ['5A3B2C', 'A5B3C2', '532ABC', 'AB5C'], answer: 0, explain: 'Count then symbol for each run.', label: 'AI-generated practice', engine: { fn: 'rle', args: ['AAAAABBBCC'], expect: { encoded: '5A3B2C' } } },
    { id: 'q32', type: 'mcq', difficulty: 'E', q: 'Which compression is lossless?', options: ['JPEG', 'MP3', 'PNG', 'H.264'], answer: 2, explain: 'PNG uses DEFLATE, a lossless method.', label: 'AI-generated practice' },
    { id: 'q33', type: 'mcq', difficulty: 'M', q: 'In Vaughan’s project stages, alpha and beta testing come in:', options: ['planning and costing', 'designing and producing', 'testing', 'delivering'], answer: 2, explain: 'Alpha inside the team, beta with real users.', label: 'AI-generated practice' },
    { id: 'q34', type: 'mcq', difficulty: 'M', q: 'A navigation structure built as a tree of menus is:', options: ['linear', 'hierarchical', 'non-linear', 'random'], answer: 1, explain: 'Hierarchical = tree.', label: 'AI-generated practice' },
    { id: 'q35', type: 'mcq', difficulty: 'M', q: 'HyperCard and ToolBook are examples of:', options: ['time-based authoring tools', 'card- or page-based authoring tools', 'icon-based authoring tools', 'video codecs'], answer: 1, explain: 'Projects are stacks of cards or pages.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Multimedia elements?', a: 'Text, images, audio, animation, video (+ interaction).' }, { q: 'Hypertext vs hypermedia?', a: 'Hypertext links text; hypermedia links any media.' },
    { q: 'Typeface vs font?', a: 'Typeface = design family; font = one size and style of it.' }, { q: 'Bitmap vs outline font?', a: 'Bitmap: dots for one size, jagged when scaled. Outline: curves, smooth at any size (TrueType, OpenType).' },
    { q: 'Image size formula?', a: 'w × h × bpp ÷ 8 bytes; colours = 2^bpp.' }, { q: 'Nyquist theorem?', a: 'Sample at more than twice the highest frequency, or aliasing occurs.' },
    { q: 'Levels and SNR for n bits?', a: '2ⁿ levels; SNR ≈ 6.02n + 1.76 dB.' }, { q: 'Audio size formula?', a: 'rate × bits × channels × seconds ÷ 8 bytes.' },
    { q: 'CD audio settings?', a: '44.1 kHz, 16-bit, stereo = 1,411.2 kbit/s ≈ 10.6 MB/min.' }, { q: 'MIDI?', a: '1983 standard; note instructions, not sound; 16 channels; General MIDI 128 instruments.' },
    { q: 'Tweening?', a: 'Software makes in-between frames from key frames; step = (end − start) ÷ (frames − 1).' }, { q: 'PAL vs NTSC?', a: 'PAL 625 lines, 25 fps (India); NTSC 525 lines, 29.97 fps.' },
    { q: 'Chroma subsampling?', a: '4:4:4 = 24 bpp, 4:2:2 = 16, 4:2:0 = 12 (colour stored at lower resolution).' }, { q: 'I, P, B frames?', a: 'I: self-contained; P: from previous I/P; B: from both sides, smallest.' },
    { q: 'Codec vs container?', a: 'Codec compresses (H.264, AAC); container holds streams (MP4, MKV).' }, { q: 'RLE?', a: 'Count + symbol per run; good for long runs, bad for alternating data.' },
    { q: 'Vaughan’s project stages?', a: 'Planning and costing; designing and producing; testing; delivering.' }, { q: 'Authoring tool types?', a: 'Card/page-based (HyperCard), icon-based (Authorware), time-based (Director, Flash/Animate).' }
  ]
});
})();
