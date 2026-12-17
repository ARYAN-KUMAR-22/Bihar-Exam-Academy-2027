const { open, until, sleep } = require('./harness');
(async () => {
  const { win, errors } = open('index.html');
  await until(() => win.BEA && win.BEA.cat, 20000); await sleep(300);
  const BEA = win.BEA;
  const pool = await BEA.questionPool({});
  const bySrc = {}; pool.forEach(q => bySrc[q.src] = (bySrc[q.src] || 0) + 1);
  console.log('question pool', pool.length, bySrc);
  const ids = {}; let dupIds = 0; pool.forEach(q => { if (ids[q.id]) dupIds++; ids[q.id] = 1; });
  const nq = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); const txt = {}; let dupTxt = 0; const dupEx = [];
  pool.forEach(q => { const k = nq(q.q); if (txt[k]) { dupTxt++; if (dupEx.length < 8) dupEx.push(q.q.slice(0, 80)); } txt[k] = 1; });
  console.log('dup ids', dupIds, 'dup texts', dupTxt, dupEx);
  const badAns = pool.filter(q => typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.options.length);
  console.log('bad answers', badAns.length);
  const lens = {}; pool.forEach(q => { const n = q.options.length; lens[n] = (lens[n] || 0) + 1; }); console.log('option counts', lens);
  // answer position bias
  const pos = {}; pool.forEach(q => pos[q.answer] = (pos[q.answer] || 0) + 1); console.log('answer position', pos);
  console.log('labs', Object.keys(BEA.LABS || BEA.labs || {}).length, Object.keys(BEA.LABS || BEA.labs || {}).join(','));
  console.log('errors', errors);
  process.exit(0);
})();
