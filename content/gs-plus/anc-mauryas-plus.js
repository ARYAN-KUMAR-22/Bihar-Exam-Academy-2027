/* BENCHMARK CHAPTER 4 — The Maurya Empire (extension of the imported BPSC-Saral lesson anc-mauryas).
   The imported lesson (sections 1–7) follows NCERT and stays unchanged. This file adds sections A–I:
   rise of Magadha and the three Mauryan kings, Ashoka's inscriptions edict by edict, administration from the
   Arthashastra and Megasthenes, economy, Bihar's Mauryan sites, art in more depth, the decline debate,
   what BPSC has actually asked (from the PYQ library, with key status), practice and Mains answer writing.
   Facts here are standard textbook facts (NCERT Old/New, R.S. Sharma, Upinder Singh, Romila Thapar) and are
   labelled "added" where they go beyond the NCERT pages cited in the imported lesson. No PYQ is invented. */
(function () {
  var cityBoardSvg = '<svg viewBox="0 0 640 330" role="img" aria-label="Megasthenes’ description of the Pataliputra city council: thirty members in six boards of five; each board has its own work" style="font-family:var(--sans)">' +
    '<rect x="220" y="12" width="200" height="44" rx="8" fill="var(--brand-soft)" stroke="var(--line)"/><text x="320" y="32" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">City council (astynomoi)</text><text x="320" y="49" text-anchor="middle" font-size="12" fill="var(--ink2)">30 members = 6 boards × 5</text>' +
    [['1', 'Industrial arts', 'crafts, wages, raw material'], ['2', 'Foreigners', 'lodging, escort, care, estate'], ['3', 'Births & deaths', 'registration (for tax)'], ['4', 'Trade & commerce', 'markets, weights, measures'], ['5', 'Manufactured goods', 'public sale; new vs old'], ['6', 'Sales tax', 'one-tenth of the price']].map(function (b, i) {
      var x = 12 + i * 105;
      return '<path d="M320,56 L' + (x + 48) + ',110" stroke="var(--ink2)" stroke-width="1.5" fill="none"/>' +
        '<rect x="' + x + '" y="110" width="96" height="150" rx="8" fill="var(--surface2)" stroke="var(--line)"/>' +
        '<text x="' + (x + 48) + '" y="134" text-anchor="middle" font-size="22" font-weight="700" fill="var(--brand)">' + b[0] + '</text>' +
        '<text x="' + (x + 48) + '" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">' + b[1] + '</text>' +
        b[2].split(/, |; /).map(function (s, k) { return '<text x="' + (x + 48) + '" y="' + (182 + k * 16) + '" text-anchor="middle" font-size="11" fill="var(--ink2)">' + s + '</text>'; }).join('') +
        [0, 1, 2, 3, 4].map(function (k) { return '<circle cx="' + (x + 16 + k * 16) + '" cy="244" r="5" fill="var(--accent-soft)" stroke="var(--ink2)"/>'; }).join('');
    }).join('') +
    '<text x="320" y="300" text-anchor="middle" font-size="12" fill="var(--ink2)">Five dots = five members per board. Together the 30 also handled common matters: markets, harbours, temples, public works.</text>' +
    '<text x="320" y="320" text-anchor="middle" font-size="11" fill="var(--muted)">Source: Megasthenes, Indica (fragments preserved by Strabo). The Arthashastra does not describe this council.</text></svg>';

  BEA.reg.extend('anc-mauryas', {
    note: 'Extended for Bihar Exam Academy 2027 (sections A–I below): rise of Magadha, Chandragupta, Bindusara and Ashoka in detail; every class of Ashokan inscription; administration from the Arthashastra and Megasthenes; economy; Bihar’s Mauryan sites; art in depth; the decline debate; real BPSC questions from the PYQ library; practice and Mains answer writing. Sections 1–7 above are the original NCERT-based lesson.',
    prereq: ['No history background needed', 'Know where Bihar, the Ganga and Pataliputra (Patna) are on a map', 'BCE years count down: 321 BCE comes before 261 BCE', 'Read sections 1–7 first; sections A–I go deeper'],
    outcomes: ['Explain why Magadha became the base of the first empire', 'Match each Mauryan king with his foreign contacts and key events', 'Identify an Ashokan inscription from its content, site or script', 'Name Mauryan officials and say whether the Arthashastra or the edicts mention them', 'Locate the Mauryan sites of Bihar by district', 'Write a balanced Mains answer on administration, dhamma, art or decline'],
    summaryPoints: ['Magadha’s rise: iron, fertile land, elephants, safe capitals, river trade; Haryanka → Shishunaga → Nanda → Maurya → Shunga', 'Chandragupta–Seleucus treaty (500 elephants, Megasthenes); Bindusara = Amitrochates (Deimachus); Ashoka’s years: Kalinga 8th, Sambodhi 10th, mahamattas 13th, Lumbini 20th', 'Inscriptions: 14 Major Rock, 7 Pillar (all at Delhi-Topra), name “Asoka” at Maski; Kandahar in Greek and Aramaic; Rummindei — bali freed, bhaga 1/8', 'Officials: Samaharta (revenue), Sannidhata (treasury), adhyakshas; Rajuka, Pradeshika, Yukta, dhamma mahamatta in the edicts; city council 6 × 5', 'Bihar sites: Kumrahar, Bulandibagh, Didarganj (Patna); Barabar, Nagarjuni (Jehanabad); Sasaram (Rohtas); Lauriya Nandangarh, Lauriya Araraj, Rampurwa (Champaran); Kolhua (Vaishali)', 'Decline: Shastri (Brahmanical reaction), Raychaudhuri (pacifism), Thapar (structure), Kosambi (economy); Pushyamitra Shunga c. 185 BCE'],
    sources: [
      { label: 'Added sections A–I: standard textbook facts — NCERT Class 11 “Ancient India” (R.S. Sharma, old NCERT), Chapters 16–17 on Magadha and the Maurya Age; NCERT Class 12 “Themes in Indian History I”, Theme 2' },
      { label: 'Upinder Singh, “A History of Ancient and Early Medieval India” (Pearson), Ch. 7 — inscriptions, administration and the decline debate; Romila Thapar, “Aśoka and the Decline of the Mauryas” (OUP) — interpretation of dhamma and decline' },
      { label: 'Ashokan inscriptions: E. Hultzsch, Corpus Inscriptionum Indicarum Vol. I (1925) — edict numbering and sites. Junagadh rock inscription of Rudradaman I (c. 150 CE) for the Sudarshana lake' },
      { label: 'BPSC questions in section H: this platform’s PYQ library (data/pyqs). Each question shows its exam, question number and whether an official BPSC answer key is in the library' }
    ],
    topics: [
      { id: 'plusA', title: 'A. Before the Mauryas: how Magadha became the strongest kingdom', level: 1, blocks: [
        { t: 'p', text: 'The Maurya Empire did not start from nothing. For about two hundred years before Chandragupta, one kingdom of the Ganga plain — **Magadha**, in today’s south Bihar — kept growing until it swallowed its neighbours. The Mauryas took over a kingdom that was already the strongest in north India.' },
        { t: 'flow', title: 'Dynasties that ruled Magadha (added; dates are approximate)', nodes: [
          { id: 'h', text: '**Haryanka**\nBimbisara, Ajatashatru, Udayin\ncapital Rajagriha → Pataliputra' },
          { id: 's', text: '**Shishunaga**\nShishunaga, Kalashoka\n(2nd Buddhist council at Vaishali)' },
          { id: 'n', text: '**Nanda**\nMahapadma Nanda → Dhana Nanda\nhuge army and treasury' },
          { id: 'm', text: '**Maurya** (c. 321–185 BCE)\nChandragupta → Bindusara → Ashoka', kind: 'key' },
          { id: 'sh', text: '**Shunga** (from c. 185 BCE)\nPushyamitra Shunga' }],
          edges: [['h', 's'], ['s', 'n'], ['n', 'm'], ['m', 'sh']], caption: 'Order to remember: Haryanka → Shishunaga → Nanda → Maurya → Shunga → Kanva. BPSC has asked both “who ruled after the Shishunagas?” and the order Maurya–Shunga–Kanva–Kushana.' },
        { t: 'h', text: 'Why Magadha won' },
        { t: 'cards', items: [
          { icon: '⛰', title: 'Iron', text: 'Rich iron ore near Magadha (the hills of south Bihar and Jharkhand) gave better tools for clearing forests and better weapons.' },
          { icon: '🌾', title: 'Fertile soil', text: 'The middle Ganga plain is well watered and fertile, so farmers produced a surplus that the king could tax.' },
          { icon: '🐘', title: 'Elephants', text: 'Forests to the east supplied elephants — the “tanks” of ancient armies. Greek writers say the Nandas had thousands.' },
          { icon: '🏰', title: 'Safe capitals', text: 'Rajagriha was ringed by five hills; Pataliputra stood near where the Son and the Gandak join the Ganga — rivers on several sides.' },
          { icon: '🚣', title: 'River trade', text: 'The Ganga carried goods east to the sea and west to the upper plain, so tolls and trade filled the treasury.' },
          { icon: '👑', title: 'Ambitious kings', text: 'Bimbisara (marriage alliances, conquest of Anga), Ajatashatru (war with the Vajji confederacy of Vaishali), Mahapadma Nanda.' }] },
        { t: 'callout', kind: 'bihar', text: '**Pataliputra** began as a small fort, Pataligrama, which Ajatashatru fortified against the Vajjis; his successor **Udayin** made it the capital (tradition). It stayed the capital of the Nandas, the Mauryas and later the Guptas — today’s **Patna**.' },
        { t: 'h', text: 'Alexander in the north-west (326 BCE)' },
        { t: 'p', text: 'While the Nandas ruled Magadha, **Alexander of Macedon** crossed into the Punjab in **326 BCE**. He defeated **Porus** at the battle of the **Hydaspes (Jhelum)**, but his army refused to go further east than the **Beas (Hyphasis)** — Greek writers say partly because of reports of the huge Nanda army. Alexander left in 325 BCE and died in 323 BCE. The small kingdoms and Greek garrisons he left behind in the north-west were easy targets for a new power — and that is where Chandragupta’s story begins.' },
        { t: 'callout', kind: 'analogy', text: 'Think of Magadha before the Mauryas as a business that kept buying its rivals. Chandragupta did not build the company; he took it over and then expanded it across the whole country.' },
        { t: 'hinglish', text: 'Magadha jeeta kyunki iske paas loha (iron), upjaau zameen, haathi, surakshit rajdhani aur Ganga ka vyapar tha. Maurya ne ek pehle se taakatwar rajya ko samrajya bana diya.' }
      ] },
      { id: 'plusB', title: 'B. The three great kings: Chandragupta, Bindusara, Ashoka', level: 2, blocks: [
        { t: 'h', text: 'Chandragupta Maurya (c. 321–297 BCE)' },
        { t: 'list', items: [
          'With the help of **Kautilya** (also called **Chanakya** or **Vishnugupta**), he overthrew **Dhana Nanda** and took Pataliputra around **321 BCE**.',
          'He cleared the Greek garrisons from the Punjab and then, around **305 BCE**, fought **Seleucus Nicator**, Alexander’s general who ruled Persia and Bactria.',
          '**Treaty with Seleucus:** Seleucus gave up the north-western provinces — Arachosia (Kandahar), Gedrosia (Baluchistan) and Paropamisadae (Kabul valley); some historians add Aria (Herat). Chandragupta gave **500 elephants**. A marriage alliance was made, and Seleucus sent **Megasthenes** as his ambassador to Pataliputra.',
          'In the west his governor **Pushyagupta** built the **Sudarshana lake** (dam) at Girnar in Saurashtra — we know this from the **Junagadh inscription of Rudradaman** (c. 150 CE), more than 400 years later.',
          '**Jain tradition:** in old age he became a Jain, went south with the monk **Bhadrabahu** to **Shravanabelagola** (Karnataka) during a famine, and died there by fasting (sallekhana). This is tradition, not proved history.'] },
        { t: 'h', text: 'Bindusara (c. 297–273 BCE)' },
        { t: 'list', items: [
          'Greek writers call him **Amitrochates** — from Sanskrit **Amitraghata**, “slayer of enemies”.',
          '**Deimachus** came to his court as ambassador of the Seleucid king **Antiochus I**.',
          'He probably extended the empire into the Deccan; the Buddhist text Divyavadana says a revolt at **Taxila** was put down by prince Ashoka.',
          'He favoured the **Ajivikas**, a sect of ascetics (founder Makkhali Gosala).'] },
        { t: 'h', text: 'Ashoka (c. 268–232 BCE; dates differ by a year or two between books)' },
        { t: 'list', items: [
          'As prince he was governor (viceroy) at **Ujjayini**. Buddhist texts say he fought his brothers, including the eldest, **Susima**, for the throne; his formal coronation came about four years after his father’s death.',
          'In his inscriptions he calls himself **Devanampiya Piyadasi** — “beloved of the gods, of gracious appearance”. The personal name **Asoka** appears only in a few Minor Rock Edicts (Maski, Gujarra, Nittur, Udegolam).',
          '**Kalinga war** in the **8th year** after coronation (about 261 BCE). Rock Edict XIII describes it: **1,50,000** people deported, **1,00,000** killed, and many times that number died afterwards.',
          'After Kalinga he turned to **dhamma**: in the 10th year he visited **Sambodhi** (Bodh Gaya); in the 13th year he created the **dhamma mahamattas**; in the 20th year he visited **Lumbini**.',
          'The **Third Buddhist Council** met at **Pataliputra** (c. 250 BCE) under **Moggaliputta Tissa**; missionaries were sent out, including his son **Mahendra** and daughter **Sanghamitra** to Sri Lanka.'] },
        { t: 'table', title: 'Foreign contacts of the Mauryas (added)', head: ['Mauryan king', 'Foreign ruler', 'Link'], rows: [
          ['Chandragupta', 'Seleucus Nicator (Seleucid)', 'War, then treaty; 500 elephants; ambassador **Megasthenes**'],
          ['Bindusara', 'Antiochus I (Seleucid)', 'Ambassador **Deimachus**'],
          ['Ashoka', 'Five Greek kings named in Rock Edict XIII', 'Antiochus II (Syria), Ptolemy II (Egypt), Antigonus Gonatas (Macedonia), Magas (Cyrene), Alexander (Epirus or Corinth) — dhamma messengers sent']] },
        { t: 'callout', kind: 'trap', text: '**Megasthenes** came to **Chandragupta’s** court, sent by **Seleucus** — not by Alexander, and not to Ashoka. **Deimachus** came to **Bindusara**. Exams swap these two.' },
        { t: 'callout', kind: 'mistake', text: 'Do not write that Ashoka “converted the empire to Buddhism”. He was personally a Buddhist lay follower, but his **dhamma** was a moral code for everyone, and his edicts ask people to respect **all** sects — Brahmanas, Shramanas, Ajivikas and Jains alike.' },
        { t: 'hinglish', text: 'Yaad rakho: Chandragupta + Seleucus + Megasthenes; Bindusara (Amitrochates) + Deimachus; Ashoka + Kalinga + dhamma. Ashoka ka naam “Asoka” sirf kuch Minor Rock Edicts mein hai, baaki jagah “Devanampiya Piyadasi”.' }
      ] },
      { id: 'plusC', title: 'C. Ashoka’s inscriptions, class by class', level: 2, blocks: [
        { t: 'p', text: 'Ashoka is the first Indian ruler who speaks to us **in his own words**. His messages were cut on rocks and polished pillars along roads, at pilgrim sites and at the edges of the empire, so that officials could read them aloud. Because the sites are spread from Afghanistan to Karnataka, they also show us how large the empire was.' },
        { t: 'tree', title: 'Classes of Ashokan inscriptions (Hultzsch’s classification, added)', root: { text: 'Ashokan inscriptions', children: [
          { text: '14 Major Rock Edicts', note: 'Girnar, Kalsi, Shahbazgarhi, Mansehra, Dhauli, Jaugada, Sopara, Yerragudi …' },
          { text: 'Separate Kalinga Edicts', note: 'Dhauli and Jaugada (replace REs XI–XIII there)' },
          { text: 'Minor Rock Edicts', note: 'Sasaram (Bihar), Rupnath, Maski, Gujarra, Brahmagiri, Bairat …' },
          { text: '7 Pillar Edicts', note: 'six pillars; all seven only at Delhi-Topra' },
          { text: 'Minor Pillar Edicts', note: 'Rummindei, Nigali Sagar, Sarnath, Sanchi, Allahabad (Queen’s edict)' },
          { text: 'Cave inscriptions', note: 'Barabar hills, Bihar — gifts to the Ajivikas' }] } },
        { t: 'table', title: 'Major Rock Edicts that exams ask about', head: ['Edict', 'What it says'], rows: [
          ['RE I', 'No killing of animals for sacrifice; no festive gatherings (samaja) that harm dhamma; royal kitchen to cut meat dishes.'],
          ['RE II', 'Medical care for people and animals; herbs, wells and trees along roads. Names neighbours in the south — **Cholas, Pandyas, Satiyaputras, Keralaputras** — and **Tamraparni** (Sri Lanka).'],
          ['RE III', '**Rajukas, Pradeshikas and Yuktas** to go on tour every five years to teach dhamma.'],
          ['RE V', '**Dhamma mahamattas** appointed in the 13th year of the reign.'],
          ['RE VIII', 'Pleasure tours (vihara-yatra) replaced by **dhamma-yatras**; the visit to Sambodhi (Bodh Gaya).'],
          ['RE XII', '**Tolerance** among all sects; restraint in speech (vachaguti) — do not praise your own sect and blame others.'],
          ['RE XIII', '**Kalinga war** and Ashoka’s remorse; conquest by dhamma (dhamma-vijaya) is the best conquest; the five Greek kings.']] },
        { t: 'table', title: 'Other inscriptions you must know', head: ['Inscription', 'Why it matters'], rows: [
          ['Separate Kalinga Edicts (Dhauli, Jaugada)', '“**All men are my children**” — instructions to officials in conquered Kalinga to be just and kind.'],
          ['Minor Rock Edict at **Maski** (and Gujarra)', 'Uses the personal name **Asoka** — this is how scholars proved that Piyadasi and Ashoka were one person (Maski found 1915).'],
          ['**Bhabru (Bairat)** edict', 'Ashoka’s faith in the **Buddha, Dhamma and Sangha**; recommends Buddhist texts. Addressed to the Sangha.'],
          ['**Delhi-Topra** pillar', 'The only pillar with **Pillar Edict VII**; Firoz Shah Tughlaq moved it to Delhi in the 14th century.'],
          ['**Rummindei (Lumbini)** pillar', 'Ashoka visited the Buddha’s birthplace in his 20th year; the village was freed from **bali** and paid only **one-eighth** as **bhaga**.'],
          ['**Allahabad-Kosam** pillar', 'Queen’s edict (gifts of queen **Karuvaki**, mother of Tivara); the schism edict. The same pillar later got **Samudragupta’s** prashasti by Harishena.'],
          ['Sarnath, Sanchi pillars', '**Schism edict** — monks and nuns who split the Sangha to be expelled.'],
          ['**Kandahar** bilingual rock inscription', 'In **Greek and Aramaic** — for the Greek and Iranian-speaking people of Afghanistan.'],
          ['**Barabar caves** (Jehanabad, Bihar)', 'Caves given to the **Ajivikas** in Ashoka’s 12th and 19th years. The nearby **Nagarjuni** caves were given by his grandson **Dasharatha**.']] },
        { t: 'table', title: 'Language and script by region', head: ['Region', 'Language', 'Script'], rows: [
          ['Most of India', 'Prakrit', '**Brahmi** (written left to right)'],
          ['North-west (Shahbazgarhi, Mansehra in Pakistan)', 'Prakrit', '**Kharosthi** (written right to left)'],
          ['Afghanistan (Kandahar, Laghman)', 'Greek and Aramaic', 'Greek and Aramaic']] },
        { t: 'h4', text: 'What dhamma asked of ordinary people (in the edicts’ own terms)' },
        { t: 'list', items: [
          '**Obedience** to mother and father; **respect** for elders and teachers.',
          '**Proper treatment** of slaves (dasas) and servants.',
          '**Generosity** to friends, relatives, Brahmanas and Shramanas (ascetics).',
          '**Not killing** living beings; limits on hunting and meat (RE I; Pillar Edict V lists protected animals).',
          '**Spending little and saving little** (apa-vyayata, apa-bhandata) — moderation.',
          '**Restraint in speech**, honouring other sects (RE XII).',
          'For officials: be impartial, avoid anger and hurry; prisoners to be treated fairly (Separate Kalinga Edicts; Pillar Edict IV gives a three-day respite before execution).'] },
        { t: 'callout', kind: 'analogy', text: 'Think of the edicts as Ashoka’s **public notices**: like a government message painted on a highway board today, they were put where travellers, pilgrims and officials would see them, and officials were told to read them out on fixed days.' },
        { t: 'callout', kind: 'shortcut', text: 'Numbers to remember: **14** Major Rock Edicts, **7** Pillar Edicts, **6** pillars carry them, **1** pillar (Delhi-Topra) has all seven. Of the six pillars, **three are in Bihar**: Lauriya Araraj, Lauriya Nandangarh and Rampurwa.' },
        { t: 'callout', kind: 'recognise', text: 'If a statement mentions **bali** and **one-eighth bhaga**, it is Rummindei. If it mentions **150,000 deported**, it is RE XIII. If it names **Asoka**, it is a Minor Rock Edict (Maski/Gujarra). If it is in **Greek**, it is Kandahar.' },
        { t: 'hinglish', text: 'Rock pe 14, pillar pe 7. Kharosthi daayein se baayein, Brahmi baayein se daayein. Bihar mein Sasaram (Minor Rock Edict), Barabar gufa, aur teen pillar — Lauriya Araraj, Lauriya Nandangarh, Rampurwa.' }
      ] },
      { id: 'plusD', title: 'D. Administration in detail: Arthashastra and Megasthenes', level: 2, blocks: [
        { t: 'p', text: 'We have two very different windows into Mauryan government. The **Arthashastra** of Kautilya is a **manual** — it says how a king *should* rule. **Megasthenes’ Indica** is a foreigner’s **description** of what he saw at Pataliputra, but it survives only as quotations in later Greek writers (Strabo, Arrian, Diodorus). Neither is a government record, so historians check them against Ashoka’s inscriptions.' },
        { t: 'callout', kind: 'source', text: 'The Arthashastra was rediscovered by **R. Shamasastry**, who published it in **1909**. It has **15 books (adhikaranas)**. Many scholars think parts of it were written or revised a few centuries after Chandragupta, so use it as a guide to Mauryan ideas, not as an exact description.' },
        { t: 'tree', title: 'Levels of Mauryan government (added, from the Arthashastra and the edicts)', root: { text: 'King (Raja) — advised by the Mantriparishad (council of ministers)', children: [
          { text: 'Central departments', note: 'Samaharta (revenue), Sannidhata (treasury and stores), Adhyakshas (superintendents)' },
          { text: 'Provinces (5 centres)', note: 'ruled by Kumaras / Aryaputras (princes) as viceroys' },
          { text: 'District (Ahara / Vishaya)', note: 'Pradeshika, Rajuka, Yukta' },
          { text: 'Group of villages', note: 'Gopa and Sthanika (Arthashastra)' },
          { text: 'Village', note: 'Gramika (village headman)' }] } },
        { t: 'table', title: 'Key officials', head: ['Official', 'Work', 'Where named'], rows: [
          ['Samaharta', 'Chief collector of revenue; prepared the budget', 'Arthashastra'],
          ['Sannidhata', 'Treasurer; in charge of treasury and state storehouses', 'Arthashastra'],
          ['Sitadhyaksha', 'Superintendent of agriculture on crown land (sita)', 'Arthashastra'],
          ['Panyadhyaksha', 'Superintendent of commerce (state trade, prices)', 'Arthashastra'],
          ['Shulkadhyaksha', 'Superintendent of tolls and customs', 'Arthashastra'],
          ['Akaradhyaksha / Lohadhyaksha', 'Mines / metal works (state monopoly)', 'Arthashastra'],
          ['Pautavadhyaksha', 'Weights and measures', 'Arthashastra'],
          ['Navadhyaksha', 'Ships and ferries', 'Arthashastra'],
          ['Lakshanadhyaksha', 'Mint (coins)', 'Arthashastra'],
          ['Rajuka', 'Rural administration and land measurement; under Ashoka also justice and dhamma', 'Edicts (RE III, Pillar Edict IV)'],
          ['Pradeshika, Yukta', 'District officers; Yuktas kept accounts', 'Edicts (RE III)'],
          ['Dhamma mahamatta', 'Spread dhamma; welfare of all sects, prisoners, the poor', 'Edicts (RE V)'],
          ['Gudhapurusha', 'Spies — stationary (samstha) and wandering (sanchara)', 'Arthashastra']] },
        { t: 'svg', title: 'Megasthenes on the Pataliputra city council', svg: cityBoardSvg, caption: 'The army was also run by 6 boards of 5 (navy, transport, infantry, cavalry, chariots, elephants) — see section 3 of the lesson. Same number pattern: 6 × 5 = 30.' },
        { t: 'h', text: 'Foreign policy in the Arthashastra: the mandala and six policies' },
        { t: 'p', text: 'Kautilya imagines the king (the **vijigishu**, “one who wants to conquer”) at the centre of a **mandala** — a circle of states. The kingdom next door is the natural **enemy (ari)**; the kingdom beyond the enemy is the natural **friend (mitra)**, because it shares the same enemy; further circles alternate in the same way. A **middle king (madhyama)** and a **neutral king (udasina)** stand outside the circle and can tip the balance. In short: “my neighbour’s neighbour is my friend”.' },
        { t: 'table', title: 'Shadgunya — the six methods of foreign policy (Arthashastra, Book 7)', head: ['Method', 'Meaning', 'When to use it'], rows: [
          ['Sandhi', 'Peace treaty', 'When you are weaker than the enemy'],
          ['Vigraha', 'War / hostility', 'When you are stronger'],
          ['Asana', 'Staying quiet, waiting', 'When both sides are equal'],
          ['Yana', 'Marching to attack', 'When you have the advantage'],
          ['Samshraya', 'Seeking shelter with a stronger king', 'When you are in danger'],
          ['Dvaidhibhava', 'Double policy — peace with one, war with another', 'When it gives the best result']] },
        { t: 'callout', kind: 'why', text: 'Why it matters for the exam: questions ask “Kautilya’s Arthashastra is a book on …”. BPSC’s 63rd Prelims key chose “more than one of the above”, because the book covers **statecraft, economy, law, war and foreign policy** together — the mandala and shadgunya are its foreign-policy part, the adhyakshas its economic part, and the Saptanga (section 3) its theory of the state.' },
        { t: 'h', text: 'Megasthenes’ seven classes' },
        { t: 'p', text: 'Megasthenes wrote that Indian society had **seven classes**: (1) philosophers, (2) farmers, (3) herdsmen and hunters, (4) artisans and traders, (5) soldiers, (6) overseers (inspectors who reported to the king), and (7) councillors and assessors. He also wrote that there were no slaves in India — which other evidence shows is wrong (the Arthashastra has rules for dasas). His seven classes are **occupational groups he saw**, not the Indian varna system.' },
        { t: 'table', title: 'Taxes and revenue (added)', head: ['Term', 'Meaning'], rows: [
          ['Bhaga', 'The king’s share of the crop — usually **one-sixth** in the texts (hence the king is “shadbhagin”)'],
          ['Bali', 'An extra tax or tribute (Lumbini was freed from it)'],
          ['Shulka', 'Tolls and customs on goods'],
          ['Sita', 'Crown land farmed directly for the state']] },
        { t: 'callout', kind: 'exam', text: 'Mains angle: was the empire **highly centralised**? The Arthashastra suggests a tightly controlled state; Romila Thapar and others argue that the core (Magadha) was closely run, while distant provinces and forest peoples were managed more loosely through governors and local chiefs. Present both views.' },
        { t: 'hinglish', text: 'Arthashastra ek “kaise raaj karna chahiye” wali kitaab hai, Indica ek videshi ki aankhon-dekhi. Dono ko Ashoka ke abhilekhon se milakar padho. Megasthenes: shahar mein 30 sadasya, 6 samiti, har samiti mein 5 log.' }
      ] },
      { id: 'plusE', title: 'E. Economy: farms, coins, roads and the Sudarshana lake', level: 2, blocks: [
        { t: 'list', items: [
          '**Agriculture** was the base. The state farmed its own crown land (**sita**) with hired labour and dasas, and settled new villages in uncleared land (Arthashastra calls this janapada-nivesha).',
          '**State control:** mines, metal working, salt and the making of weapons were state monopolies in the Arthashastra’s plan.',
          '**Money:** silver **punch-marked coins** (karshapana; called pana in the Arthashastra) and copper coins circulated widely; salaries in the Arthashastra are given in panas.',
          '**Pottery:** the shiny **Northern Black Polished Ware (NBPW)** is the luxury pottery of this age of cities.',
          '**Guilds (shrenis)** of craftsmen and traders organised production.',
          '**Roads:** the **Uttarapatha** (northern route) linked Taxila with Pataliputra and Tamralipti on the Bengal coast; the Dakshinapatha ran south.'] },
        { t: 'example', n: 'E1', level: 1, title: 'Using the Sudarshana lake to show Mauryan reach', problem: 'The Sudarshana lake is in Gujarat, far from Pataliputra. How does one inscription about it give evidence for **two** Mauryan kings?', recognise: 'A later inscription that looks back on earlier history.', method: 'Read who built what, and who repaired it.', steps: [
          'The **Junagadh (Girnar) rock inscription of Rudradaman I**, a Shaka ruler, is dated about **150 CE**.',
          'It records that the dam was first built by **Pushyagupta**, the provincial governor (rashtriya) of **Chandragupta Maurya**.',
          'It adds that **Tushaspha**, a Yavana (Greek or Iranian) official under **Ashoka**, provided it with conduits (canals).',
          'Rudradaman then repaired it after a storm. (A later repair under the Gupta king Skandagupta is also recorded on the same rock.)'],
          answer: 'One inscription shows Mauryan governors working in Saurashtra under **both Chandragupta and Ashoka** — evidence that the west coast was inside the empire and that the state built irrigation works.', verify: 'The same Girnar rock also carries Ashoka’s 14 Major Rock Edicts, which agrees with the inscription.' },
        { t: 'callout', kind: 'fact', text: 'Two small inscriptions — the **Sohgaura copper plate** (Gorakhpur, UP) and the **Mahasthan** inscription (Bogra, Bangladesh), generally dated to the Mauryan period — speak of storehouses and relief during famine. They show the state kept grain reserves.' },
        { t: 'hinglish', text: 'Sudarshana jheel: Chandragupta ke governor Pushyagupta ne banayi, Ashoka ke adhikari Tushaspha ne nahar jodi, Rudradaman ne marammat karwayi — yeh sab Junagadh abhilekh mein likha hai.' }
      ] },
      { id: 'plusF', title: 'F. Bihar’s Mauryan heritage (map in words)', level: 1, blocks: [
        { t: 'p', text: 'Bihar is the heart of Mauryan history. Many of the most famous objects of the period were found here, and BPSC likes questions that connect a site to a district or a museum.' },
        { t: 'table', title: 'Mauryan sites and finds in Bihar (added)', head: ['Site (district)', 'What is there', 'Exam point'], rows: [
          ['**Kumrahar** (Patna)', 'Remains of an **80-pillared hall** of polished sandstone', 'Excavated early 20th century; often linked to Pataliputra’s palace or an assembly hall'],
          ['**Bulandibagh** (Patna)', 'Remains of a **wooden palisade** (timber wall)', 'Matches Megasthenes’ account of a wooden wall around the city'],
          ['**Didarganj** (Patna)', 'The **Didarganj Yakshi**, a polished stone female figure with a chauri (fly-whisk)', 'Found in 1917; polish like Mauryan pillars, though some scholars date it later'],
          ['**Barabar hills** (Jehanabad)', 'Rock-cut caves for the Ajivikas — **Lomas Rishi**, Sudama and others', 'Lomas Rishi’s doorway copies a wooden hut in stone'],
          ['**Nagarjuni hills** (Jehanabad)', 'Caves given by **Dasharatha**, Ashoka’s grandson', 'Proof that Ajivikas were patronised after Ashoka too'],
          ['**Sasaram** (Rohtas)', '**Minor Rock Edict** of Ashoka', 'The only Ashokan rock edict in Bihar'],
          ['**Lauriya Nandangarh** (West Champaran)', 'Complete pillar with **lion capital**, Pillar Edicts I–VI', 'One of the best-preserved Ashokan pillars standing in its place'],
          ['**Lauriya Araraj** (East Champaran)', 'Pillar with Pillar Edicts I–VI (capital lost)', 'One of the six Pillar-Edict pillars'],
          ['**Rampurwa** (West Champaran)', 'Two pillars: a **bull capital** and a **lion capital**', 'Bull capital now at **Rashtrapati Bhavan**; lion capital in the **Indian Museum, Kolkata**'],
          ['**Kolhua / Basarah-Bakhira** (Vaishali)', 'Pillar with a single **lion capital**, no edict', 'Lion faces north; linked with the Buddha’s last journey']] },
        { t: 'callout', kind: 'bihar', text: 'Quick map: **Patna** (Kumrahar, Bulandibagh, Didarganj), **Jehanabad** (Barabar, Nagarjuni), **Rohtas** (Sasaram edict), **Vaishali** (Kolhua lion), **Champaran** (Lauriya Nandangarh, Lauriya Araraj, Rampurwa). North Bihar has the pillars, south Bihar has the caves and the capital.' },
        { t: 'hinglish', text: 'Champaran mein pillar, Jehanabad mein gufa, Patna mein rajdhani ke avshesh, Rohtas mein Sasaram ka shilalekh, Vaishali mein Kolhua ka singh-stambh.' }
      ] },
      { id: 'plusG', title: 'G. Mauryan art in more depth (BPSC Mains syllabus)', level: 3, blocks: [
        { t: 'p', text: 'Historians split Mauryan art into **court art** (made for the king: pillars, capitals, the palace) and **popular art** (made for or by ordinary patrons: yaksha and yakshi figures, terracotta, early stupas). The Mains syllabus names Mauryan art, so you need to compare, not just list.' },
        { t: 'table', title: 'Court art vs popular art', head: ['', 'Court art', 'Popular art'], rows: [
          ['Patron', 'The emperor', 'Local people, guilds, devotees'],
          ['Examples', 'Pillars and capitals (Sarnath, Rampurwa, Lauriya Nandangarh), Kumrahar hall, Barabar caves', 'Didarganj Yakshi, Parkham Yaksha (Mathura), terracotta figures'],
          ['Material and finish', 'Chunar sandstone with a mirror-like **polish**', 'Stone and terracotta; polish sometimes (Didarganj)'],
          ['Purpose', 'Spread the king’s message (dhamma); royal power', 'Worship of local deities; daily life']] },
        { t: 'table', title: 'Were Mauryan pillars copied from Persia? (added)', head: ['Point', 'Mauryan pillar', 'Achaemenid (Persian) column'], rows: [
          ['Construction', '**Monolithic** — one piece of stone for the shaft', 'Built of several stone pieces (drums)'],
          ['Base', 'No base; shaft goes straight into the ground', 'Has a carved base'],
          ['Surface', 'Smooth, highly polished', 'Usually fluted (grooved)'],
          ['Use', '**Free-standing** pillar with a message', 'Part of a building, holding up a roof'],
          ['Similarity', 'Bell-shaped (inverted lotus) capital and polish', 'Bell-shaped capitals at Persepolis']] },
        { t: 'callout', kind: 'exam', text: 'Balanced view for Mains: the **idea** of polished stone and some motifs may show **Persian and Hellenistic contact** (the Achaemenid empire fell in 330 BCE and its craftsmen may have moved east), but the **free-standing monolithic pillar** carrying a moral message is an **Indian development**.' },
        { t: 'list', title: 'Parts of a Mauryan capital (top to bottom)', ordered: true, items: [
          'Crowning animal — lion, bull or elephant (Sarnath: four lions back to back, once with a dharmachakra on top).',
          'Abacus — round or square slab, carved with animals and wheels (Sarnath: elephant, bull, horse, lion with wheels between them).',
          'Inverted lotus (bell) — the bell-shaped part joining capital and shaft.',
          'Shaft — tall, smooth, tapering monolith, often 12 m or more.'] },
        { t: 'callout', kind: 'fact', text: 'The **Sarnath lion capital** was adopted as the **National Emblem of India on 26 January 1950**; the motto “Satyameva Jayate” below it is from the Mundaka Upanishad. The **dharmachakra** on its abacus is on the national flag.' },
        { t: 'callout', kind: 'example', text: 'Stupas: Buddhist tradition says Ashoka built **84,000 stupas**. Real examples whose original brick core is Mauryan include **Sanchi** (Madhya Pradesh) and **Bharhut**; their famous stone railings and gateways are later (Shunga–Satavahana).' },
        { t: 'hinglish', text: 'Court art = raja ke liye (stambh, mahal); popular art = logon ke liye (yaksha-yakshi). Mauryan stambh ek hi patthar ka, bina base ka, chamakdaar — Persian column tukdon mein aur base ke saath.' }
      ] },
      { id: 'plusH', title: 'H. Why did the empire decline? Four historians, four answers', level: 3, blocks: [
        { t: 'p', text: 'Ashoka died around **232 BCE**. Within about fifty years the empire had broken up. Lists of the later Mauryas differ across sources (names such as **Kunala, Dasharatha, Samprati, Shalishuka**, and the last king **Brihadratha** appear). Around **185 BCE** the commander **Pushyamitra Shunga** killed Brihadratha during a review of the army — the story is told in Bana’s **Harshacharita** — and founded the Shunga dynasty.' },
        { t: 'table', title: 'The decline debate (added)', head: ['Historian', 'Main argument', 'Weakness of the argument'], rows: [
          ['**H.P. Shastri**', '**Brahmanical reaction**: Ashoka’s ban on sacrifices and pro-Buddhist policy angered Brahmanas; Pushyamitra (a Brahmana) led the revolt.', 'Ashoka respected Brahmanas in his edicts; one coup by a general does not show a whole social revolt.'],
          ['**H.C. Raychaudhuri**', '**Ashoka’s pacifism** after Kalinga weakened the army and the will to fight.', 'Ashoka kept the army and warned forest tribes (RE XIII); the empire lasted 50 years after him.'],
          ['**Romila Thapar**', '**Structural causes**: a very centralised administration that depended on the king, officials loyal to persons rather than the state, no shared “national” identity across very different regions, and weak successors; the empire also split into eastern and western parts.', 'Widely accepted as the most complete explanation; still debated in detail.'],
          ['**D.D. Kosambi**', '**Economic crisis**: the state was short of money — he pointed to **debased** (less silver) punch-marked coins and extra taxes.', 'Coin evidence is hard to date precisely.']] },
        { t: 'steps', title: 'How to write the decline answer (method)', items: [
          'Open with dates: Ashoka’s death (c. 232 BCE) and Pushyamitra’s coup (c. 185 BCE).',
          'Group causes: political (weak successors, partition, governors’ oppression), administrative (over-centralisation), economic (finance strain), social/religious (Brahmanical reaction), external (Indo-Greek pressure in the north-west).',
          'Name the historian with each cause — that shows depth.',
          'Weigh them: say which you find stronger and why (most textbooks favour a mix led by structural causes).',
          'Conclude with the legacy: the idea of a pan-Indian empire, dhamma, Pataliputra’s place in later history.'] },
        { t: 'callout', kind: 'trap', text: 'Do not give “Ashoka’s Buddhism” as the single cause. Examiners want **multiple causes, with historians named**, and a judgement.' },
        { t: 'hinglish', text: 'Patan ke chaar kaaran yaad karo: Shastri — Brahman pratikriya; Raychaudhuri — ahimsa se sena kamzor; Thapar — atyadhik kendrikaran aur kamzor uttaradhikari; Kosambi — aarthik sankat.' }
      ] },
      { id: 'plusI', title: 'I. What BPSC has asked: real questions from the PYQ library', level: 2, blocks: [
        { t: 'p', text: 'These are real BPSC CCE Prelims questions on the Mauryas from this platform’s PYQ library. The library’s question text comes from a typeset copy of each paper, and answers come from the BPSC answer key named in each row. Where the library has **no official key**, no answer is given here.' },
        { t: 'table', title: 'BPSC CCE Prelims questions on the Mauryas', head: ['Exam (Q no.)', 'Question (short)', 'Answer per BPSC key in library'], rows: [
          ['63rd (2018) Q52', 'Megasthenes was the ambassador of …', '**Seleucus** (final key)'],
          ['63rd (2018) Q53', 'Kautilya’s Arthashastra is a book on …', '**None of the above/more than one of the above** (final key) — the book covers statecraft, economy and foreign policy together'],
          ['63rd (2018) Q55', 'The central point in Ashoka’s Dhamma is …', '**None of the above/more than one of the above** (final key) — dhamma combined non-violence, respect for elders, tolerance and more'],
          ['63rd (2018) Q56', 'Division of Mauryan society into seven classes is mentioned in …', '**the Indica of Megasthenes** (final key)'],
          ['65th (2019) Q122', 'Name by which Ashoka is generally referred to in his inscriptions', '**Priyadarshi** (provisional key)'],
          ['70th re-exam (2025) Q25', 'The script written on Ashoka’s pillars is …', 'No official key in library — study: Brahmi (most pillars)'],
          ['70th re-exam (2025) Q37', 'Who was the founder of the Maurya Empire?', 'No official key in library — study: Chandragupta Maurya'],
          ['70th re-exam (2025) Q92', 'Which is not associated with Chandragupta Maurya? (Junagadh inscription of Rudradaman / Vishnugupta / Sanchi / Susima)', 'No official key in library — study each: Junagadh (Pushyagupta, his governor), Vishnugupta (Kautilya), Sanchi (Ashoka’s stupa), Susima (Bindusara’s son)']] },
        { t: 'callout', kind: 'warn', text: 'The library links questions to chapters automatically, and some links can be wrong. The “study” notes for the 70th re-exam rows are teaching notes, **not** BPSC answers. Check the official key on the BPSC website when it is published.' },
        { t: 'example', n: 'I1', level: 2, title: 'A BPSC “more than one of the above” question', problem: '63rd CCE Prelims Q55: “The central point in Ashoka’s Dhamma is (a) loyalty to the king (b) peace and non-violence (c) respect to elders (d) religious toleration (e) None of the above/more than one of the above.” The final key gives (e). Why?', recognise: 'Option (e) “more than one of the above” — BPSC’s five-option format since the 63rd exam.', method: 'Test each option against the edicts, not against a one-line definition.', steps: [
          '(b) Non-violence: RE I bans animal sacrifice; RE XIII regrets the Kalinga war — **in dhamma**.',
          '(c) Respect for elders: the edicts repeatedly ask for obedience to mother and father and respect for elders and teachers — **in dhamma**.',
          '(d) Toleration: RE XII asks people to honour all sects — **in dhamma**.',
          '(a) Loyalty to the king is not presented as the core of dhamma.',
          'Because at least three options are central parts of dhamma, no single option (a)–(d) is complete.'],
          answer: '**(e)** — more than one of the given options is a central point of Ashoka’s dhamma (matches the BPSC final key).', shortcut: 'When several options are each true parts of a broad idea (dhamma, Arthashastra’s subject), BPSC often keys “more than one of the above”. Check each option with one piece of evidence before choosing.' },
        { t: 'example', n: 'I2', level: 2, title: 'Matching kings with foreign envoys', problem: 'Match: (1) Megasthenes (2) Deimachus (3) dhamma envoys to five Greek kings — with (A) Ashoka (B) Chandragupta (C) Bindusara.', method: 'Anchor each envoy to the Greek king who sent him, then to the Mauryan king of that time.', steps: [
          'Megasthenes was sent by Seleucus Nicator → Seleucus made the treaty with **Chandragupta** → 1–B.',
          'Deimachus was sent by Antiochus I, son of Seleucus → the next Mauryan king, **Bindusara** → 2–C.',
          'Rock Edict XIII names the five Greek kings to whom dhamma was sent → **Ashoka** → 3–A.'],
          answer: '1–B, 2–C, 3–A', verify: 'Order of Greek kings (Seleucus → Antiochus I → Antiochus II) follows the order of Mauryan kings (Chandragupta → Bindusara → Ashoka).' },
        { t: 'example', n: 'I3', level: 3, title: 'Ordering events with regnal years', problem: 'Arrange in order: (1) Ashoka visits Lumbini (2) Dhamma mahamattas appointed (3) Kalinga war (4) Visit to Sambodhi.', method: 'Ashoka dates events by years after his coronation. Write the year next to each, then sort.', steps: [
          'Kalinga war — 8th year (RE XIII).',
          'Sambodhi (Bodh Gaya) — 10th year (RE VIII).',
          'Dhamma mahamattas — 13th year (RE V).',
          'Lumbini — 20th year (Rummindei pillar).'],
          answer: '3 → 4 → 2 → 1 (Kalinga, Sambodhi, mahamattas, Lumbini)', verify: 'Remorse after Kalinga leads to dhamma, so pilgrimage and dhamma officials must come after the war.' }
      ] }
    ],
    practice: [
      { id: 'mx1', type: 'mcq', difficulty: 'E', q: 'Which dynasty ruled Magadha immediately before the Mauryas?', options: ['Haryanka', 'Shishunaga', 'Nanda', 'Shunga'], answer: 2, explain: 'Chandragupta overthrew Dhana Nanda (c. 321 BCE). Order: Haryanka → Shishunaga → Nanda → Maurya → Shunga.', label: 'AI-generated practice' },
      { id: 'mx2', type: 'mcq', difficulty: 'E', q: 'Megasthenes came to the court of Chandragupta Maurya as the ambassador of:', options: ['Alexander', 'Seleucus Nicator', 'Antiochus I', 'Darius'], answer: 1, explain: 'Seleucus sent Megasthenes after the treaty with Chandragupta.', label: 'AI-generated practice' },
      { id: 'mx3', type: 'mcq', difficulty: 'M', q: 'Greek writers called Bindusara “Amitrochates”. This comes from the Sanskrit word meaning:', options: ['Friend of all', 'Slayer of enemies', 'Beloved of the gods', 'Lord of the earth'], answer: 1, explain: 'Amitraghata = slayer of enemies. “Beloved of the gods” (Devanampiya) is Ashoka’s title.', label: 'AI-generated practice' },
      { id: 'mx4', type: 'mcq', difficulty: 'M', q: 'Which Ashokan inscription records that a village was freed from bali and had to pay only one-eighth as bhaga?', options: ['Maski Minor Rock Edict', 'Rummindei pillar', 'Rock Edict XIII', 'Bhabru edict'], answer: 1, explain: 'Rummindei (Lumbini), the Buddha’s birthplace, visited in Ashoka’s 20th year.', label: 'AI-generated practice' },
      { id: 'mx5', type: 'mcq', difficulty: 'M', q: 'In which inscription does the personal name “Asoka” appear?', options: ['Rock Edict XIII at Shahbazgarhi', 'Maski Minor Rock Edict', 'Delhi-Topra pillar', 'Kandahar bilingual inscription'], answer: 1, explain: 'Maski (and Gujarra, Nittur, Udegolam) use the name Asoka; most edicts say Devanampiya Piyadasi.', label: 'AI-generated practice' },
      { id: 'mx6', type: 'mcq', difficulty: 'H', q: 'Which pillar is the only one to carry all seven Pillar Edicts?', options: ['Lauriya Nandangarh', 'Rampurwa', 'Delhi-Topra', 'Allahabad-Kosam'], answer: 2, explain: 'Pillar Edict VII is found only on the Delhi-Topra pillar, which Firoz Shah Tughlaq moved to Delhi.', label: 'AI-generated practice' },
      { id: 'mx7', type: 'mcq', difficulty: 'M', q: 'The Kandahar bilingual inscription of Ashoka is written in:', options: ['Prakrit and Brahmi', 'Greek and Aramaic', 'Sanskrit and Kharosthi', 'Pali and Greek'], answer: 1, explain: 'Greek and Aramaic, for the people of the Afghan region.', label: 'AI-generated practice' },
      { id: 'mx8', type: 'mcq', difficulty: 'E', q: 'Which official, according to the Arthashastra, was the chief collector of revenue?', options: ['Sannidhata', 'Samaharta', 'Rajuka', 'Gramika'], answer: 1, explain: 'Samaharta collected revenue; Sannidhata was the treasurer.', label: 'AI-generated practice' },
      { id: 'mx9', type: 'mcq', difficulty: 'M', q: 'According to Megasthenes, the city of Pataliputra was run by a council of:', options: ['5 boards of 6 members', '6 boards of 5 members', '7 boards of 5 members', '4 boards of 8 members'], answer: 1, explain: '30 members in 6 boards of 5 — the same pattern as the army boards.', label: 'AI-generated practice' },
      { id: 'mx10', type: 'mcq', difficulty: 'H', q: 'Consider: 1. The Sudarshana lake was built by Pushyagupta, governor of Chandragupta. 2. This is known from an Ashokan Rock Edict at Girnar. Which is/are correct?', options: ['1 only', '2 only', 'Both 1 and 2', 'Neither'], answer: 0, explain: 'Statement 2 is wrong: it is known from the Junagadh inscription of Rudradaman I (c. 150 CE), on the same rock as Ashoka’s edicts.', label: 'AI-generated practice' },
      { id: 'mx11', type: 'mcq', difficulty: 'M', q: 'Which of these Ashokan pillar sites is NOT in Bihar?', options: ['Lauriya Nandangarh', 'Rampurwa', 'Lauriya Araraj', 'Topra'], answer: 3, explain: 'Topra is in Haryana (the pillar is now in Delhi). The other three are in Champaran, Bihar.', label: 'AI-generated practice' },
      { id: 'mx12', type: 'mcq', difficulty: 'M', q: 'The Rampurwa bull capital is now displayed at:', options: ['Patna Museum', 'Indian Museum, Kolkata', 'Rashtrapati Bhavan, New Delhi', 'Sarnath Museum'], answer: 2, explain: 'The bull capital is at Rashtrapati Bhavan; Rampurwa’s lion capital is in the Indian Museum, Kolkata.', label: 'AI-generated practice' },
      { id: 'mx13', type: 'mcq', difficulty: 'M', q: 'The Nagarjuni hill caves near Barabar were given to the Ajivikas by:', options: ['Ashoka', 'Bindusara', 'Dasharatha', 'Pushyamitra Shunga'], answer: 2, explain: 'Dasharatha, Ashoka’s grandson; the Barabar caves were Ashoka’s gifts.', label: 'AI-generated practice' },
      { id: 'mx14', type: 'mcq', difficulty: 'H', q: 'Which historian explained the Mauryan decline mainly as a “Brahmanical reaction” to Ashoka’s policies?', options: ['Romila Thapar', 'H.C. Raychaudhuri', 'H.P. Shastri', 'D.D. Kosambi'], answer: 2, explain: 'Shastri — Brahmanical reaction; Raychaudhuri — pacifism; Thapar — structural/administrative causes; Kosambi — economic crisis.', label: 'AI-generated practice' },
      { id: 'mx15', type: 'mcq', difficulty: 'E', q: 'Who killed the last Mauryan king Brihadratha?', options: ['Pushyamitra Shunga', 'Vasudeva Kanva', 'Kharavela', 'Demetrius'], answer: 0, explain: 'Pushyamitra Shunga, c. 185 BCE (Harshacharita).', label: 'AI-generated practice' },
      { id: 'mx16', type: 'mcq', difficulty: 'M', q: 'Rock Edict II of Ashoka is important because it:', options: ['Describes the Kalinga war', 'Mentions medical care for people and animals and names southern kingdoms', 'Appoints dhamma mahamattas', 'Is written in Greek'], answer: 1, explain: 'RE II: medical treatment and the Cholas, Pandyas, Satiyaputras, Keralaputras and Tamraparni.', label: 'AI-generated practice' },
      { id: 'mx17', type: 'mcq', difficulty: 'H', q: 'Which feature clearly separates an Ashokan pillar from an Achaemenid (Persian) column?', options: ['Bell-shaped capital', 'Polished surface', 'Monolithic free-standing shaft without a base', 'Use of animal figures'], answer: 2, explain: 'Persian columns are built of drums, stand on bases and support roofs; Mauryan pillars are single free-standing monoliths with no base.', label: 'AI-generated practice' },
      { id: 'mx18', type: 'mcq', difficulty: 'M', q: 'Arrange in order: 1. Kalinga war 2. Lumbini visit 3. Appointment of dhamma mahamattas 4. Visit to Sambodhi', options: ['1-4-3-2', '1-3-4-2', '4-1-3-2', '1-4-2-3'], answer: 0, explain: '8th year Kalinga, 10th Sambodhi, 13th mahamattas, 20th Lumbini.', label: 'AI-generated practice' },
      { id: 'mx19', type: 'tf', difficulty: 'E', q: 'True or false: Megasthenes’ Indica survives as a complete book.', answer: false, explain: 'It is lost; only quotations survive in Strabo, Arrian, Diodorus and others.', label: 'AI-generated practice' },
      { id: 'mx20', type: 'multi', difficulty: 'H', q: 'Select ALL officials who are named in Ashoka’s own inscriptions (not only in the Arthashastra).', options: ['Rajuka', 'Samaharta', 'Yukta', 'Dhamma mahamatta', 'Sannidhata'], answer: [0, 2, 3], explain: 'Rajukas, Yuktas (RE III) and dhamma mahamattas (RE V) appear in the edicts; Samaharta and Sannidhata are Arthashastra terms.', label: 'AI-generated practice' },
      { id: 'mx21', type: 'short', difficulty: 'M', q: 'In two lines: why do historians not treat the Arthashastra as an exact description of Mauryan government?', modelAnswer: 'It is a normative manual on how a king should rule, not a record of what happened, and many scholars think parts were written or revised centuries after Chandragupta. So it is checked against Ashoka’s inscriptions and Megasthenes.', label: 'AI-generated practice' }
    ],
    mains: [
      { id: 'mxm1', type: 'mains', q: '“The Mauryan state was a highly centralised bureaucracy.” Critically examine this statement. (Practice question in BPSC Mains GS-I style)', label: 'AI-generated practice (Mains)',
        points: ['Introduction: first pan-Indian empire, capital Pataliputra (Bihar); sources — Arthashastra, Indica, edicts', 'For centralisation: king + mantriparishad; Samaharta, Sannidhata, many adhyakshas; state monopolies (mines, metals); spies; city and army boards (Megasthenes)', 'Ashoka’s edicts: Rajukas, Pradeshikas, Yuktas, dhamma mahamattas; royal orders read out across the empire', 'Against: Arthashastra is normative and possibly later; five provincial centres under princes; forest peoples and frontier regions loosely controlled (Thapar’s core–periphery view); local customs and village life continued', 'Conclusion: centralised core in Magadha, looser control at the edges; centralisation itself is one explanation of the decline'],
        modelAnswer: 'The Mauryas (c. 321–185 BCE) ruled the first empire covering most of the subcontinent from Pataliputra in Bihar. The view that it was a highly centralised bureaucracy rests mainly on Kautilya’s Arthashastra, Megasthenes’ Indica and Ashoka’s inscriptions.\n\nEvidence for centralisation: the Arthashastra describes a king advised by a council of ministers and served by a large staff — the Samaharta for revenue, the Sannidhata for the treasury, and superintendents (adhyakshas) for agriculture, trade, tolls, mines, weights and the mint. Mines and metals were state monopolies, and spies watched officials. Megasthenes saw Pataliputra run by thirty officials in six boards of five, and the army run in the same way. Ashoka’s edicts show orders sent from the centre to Rajukas, Pradeshikas and Yuktas, and new dhamma mahamattas who reported to the king.\n\nLimits: the Arthashastra is a manual of how to rule, and parts may be later than the Mauryas. The empire had five provincial centres governed by princes, and historians such as Romila Thapar argue that only the core around Magadha was closely administered, while frontier areas and forest peoples were controlled loosely, often through local chiefs. Ashoka’s own edicts addressed to forest tribes mix warning with persuasion, which suggests negotiation rather than direct rule.\n\nConclusion: the Mauryan state was highly centralised at its core and in its ambitions, but control weakened with distance. This dependence on the centre and on the king personally is also one reason given for the empire’s quick decline after Ashoka.' },
      { id: 'mxm2', type: 'mains', q: 'Was Ashoka’s Dhamma the same as Buddhism? Discuss with reference to his inscriptions.', label: 'AI-generated practice (Mains)',
        points: ['Introduction: Kalinga war (RE XIII) and Ashoka’s change; personal Buddhism (Bhabru edict, Sambodhi, Lumbini, Third Council)', 'Dhamma as a moral code: obedience to parents, respect for elders and teachers, kindness to slaves and servants, non-violence to animals, generosity to Brahmanas and Shramanas', 'Tolerance: RE XII — honour all sects; gifts to Ajivikas (Barabar caves)', 'Administration of dhamma: mahamattas, dhamma-yatras, welfare (RE II)', 'Differences from Buddhism: no mention of Four Noble Truths, Eightfold Path or nirvana in the rock edicts; aimed at all subjects', 'Conclusion: inspired by Buddhist ethics, but a practical, non-sectarian ethic for a diverse empire'],
        modelAnswer: 'After the Kalinga war, described with regret in Rock Edict XIII, Ashoka turned to what he called dhamma. He was personally a Buddhist: the Bhabru edict declares his faith in the Buddha, the Dhamma and the Sangha, he visited Sambodhi and Lumbini, and a Buddhist council met at Pataliputra in his reign.\n\nHis public dhamma, however, was broader. The edicts ask everyone to obey parents, respect elders and teachers, treat slaves and servants well, avoid killing animals and give generously to Brahmanas and Shramanas. Rock Edict XII asks people to honour all sects and to restrain their speech, and Ashoka gave caves in the Barabar hills to the Ajivikas. Dhamma mahamattas looked after the welfare of all sects, and Rock Edict II speaks of medical care for people and animals.\n\nThe core Buddhist doctrines — the Four Noble Truths, the Eightfold Path and nirvana — do not appear in the rock edicts meant for the public. Dhamma was a practical code of social conduct to hold together a very diverse empire.\n\nSo Ashoka’s dhamma drew on Buddhist ethics and his personal faith, but it was not the same as Buddhism; it was a non-sectarian moral policy of the state.' },
      { id: 'mxm3', type: 'mains', q: 'Mauryan art shows both royal patronage and popular traditions. Discuss with examples from Bihar.', label: 'AI-generated practice (Mains)',
        points: ['Introduction: Mains syllabus topic; court art vs popular art', 'Court art: polished monolithic pillars — Lauriya Nandangarh, Rampurwa (bull and lion capitals), Kolhua; Kumrahar 80-pillared hall; Barabar caves (Lomas Rishi doorway)', 'Persian/Hellenistic contact vs Indian originality (monolithic, no base, free-standing, message-bearing)', 'Popular art: Didarganj Yakshi (Patna), yaksha figures, terracotta', 'Religious architecture: stupas (Sanchi core), cave tradition later at Ajanta/Ellora', 'Conclusion: Bihar as the centre of Mauryan art; legacy — National Emblem from Sarnath capital'] }
    ],
    flashcards: [
      { q: 'Dynasty before the Mauryas in Magadha?', a: 'Nanda (Dhana Nanda was overthrown c. 321 BCE).' },
      { q: 'Who first made Pataliputra the capital?', a: 'Udayin (Haryanka), by tradition; Ajatashatru had fortified Pataligrama.' },
      { q: 'Alexander’s invasion and the river where his army stopped?', a: '326 BCE; the army refused to cross the Beas (Hyphasis).' },
      { q: 'Treaty of Chandragupta with Seleucus — what did Chandragupta give?', a: '500 elephants (and received the north-western provinces).' },
      { q: 'Bindusara’s Greek name and the envoy at his court?', a: 'Amitrochates (Amitraghata); Deimachus, sent by Antiochus I.' },
      { q: 'Ashoka’s regnal years: Kalinga, Sambodhi, mahamattas, Lumbini?', a: '8th, 10th, 13th, 20th.' },
      { q: 'Which edict mentions the five Greek kings?', a: 'Rock Edict XIII.' },
      { q: 'Which edicts use the personal name Asoka?', a: 'Minor Rock Edicts at Maski, Gujarra, Nittur, Udegolam.' },
      { q: 'Only pillar with all seven Pillar Edicts?', a: 'Delhi-Topra.' },
      { q: 'Three Pillar-Edict pillars in Bihar?', a: 'Lauriya Araraj, Lauriya Nandangarh, Rampurwa (Champaran).' },
      { q: 'Only Ashokan rock edict in Bihar?', a: 'Sasaram Minor Rock Edict (Rohtas).' },
      { q: 'Samaharta vs Sannidhata?', a: 'Samaharta = chief revenue collector; Sannidhata = treasurer.' },
      { q: 'Megasthenes’ city council?', a: '30 members in 6 boards of 5.' },
      { q: 'Inscription that records the Sudarshana lake?', a: 'Junagadh inscription of Rudradaman I (c. 150 CE).' },
      { q: 'Decline theories by historian?', a: 'Shastri — Brahmanical reaction; Raychaudhuri — pacifism; Thapar — over-centralisation and weak successors; Kosambi — economic crisis.' },
      { q: 'Where is the Rampurwa bull capital now?', a: 'Rashtrapati Bhavan, New Delhi.' }
    ]
  });
})();
