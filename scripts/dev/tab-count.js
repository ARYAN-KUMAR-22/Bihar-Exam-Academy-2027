/* Lists the tabs of every chapter (one line each) so two runs can be diffed. Run with the repo served on :5190. */
const { open, until, sleep } = require('./harness');
(async () => {
  const { win } = open('index.html');
  await until(() => win.BEA && win.BEA.cat && win.document.querySelector('#main .page, #main .ob, #main h1'), 20000);
  const BEA = win.BEA, doc = win.document;
  const go = async (h) => { win.location.hash = h; await sleep(20); await until(() => !doc.querySelector('#main .loading'), 20000); await sleep(60); };
  for (const c of Object.values(BEA.cat.chapters)) {
    await go('#/learn/' + encodeURIComponent(c.id) + '?t=0');
    console.log(c.id + ' ' + [...doc.querySelectorAll('.tabs a')].map(a => a.textContent).join('|'));
  }
  process.exit(0);
})();
