/* Dev-only test harness (Node + jsdom). Loads the real app from disk in a simulated browser.
   Usage: node scripts/dev/<script>.js   (needs `npm i jsdom` somewhere on NODE_PATH). */
const path = require('path'), fs = require('fs');
const { JSDOM, VirtualConsole } = require('jsdom');
const ROOT = path.resolve(__dirname, '..', '..');

function open(file, opts) {
  opts = opts || {};
  const errors = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', e => errors.push(String(e && (e.stack || e.message) || e).split('\n')[0]));
  vc.on('error', (...a) => errors.push('console.error: ' + a.join(' ')));
  if (opts.log) vc.on('log', (...a) => console.log('[page]', ...a));
  const url = (process.env.BEA_URL || 'http://localhost:5190/') + file + (opts.hash || '');
  const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const dom = new JSDOM(html, {
    url, runScripts: 'dangerously', resources: 'usable', pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      if (opts.storage) for (const k in opts.storage) w.localStorage.setItem(k, opts.storage[k]);
      w.matchMedia = w.matchMedia || (() => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {} }));
      w.scrollTo = () => {};
      w.HTMLElement.prototype.scrollIntoView = function () {};
      w.HTMLElement.prototype.focus = function () {};
      w.IntersectionObserver = w.IntersectionObserver || class { observe() {} unobserve() {} disconnect() {} };
      w.ResizeObserver = w.ResizeObserver || class { observe() {} unobserve() {} disconnect() {} };
      w.URL.createObjectURL = () => 'blob:x'; w.URL.revokeObjectURL = () => {};
    }
  });
  return { dom, win: dom.window, errors };
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(fn, ms = 15000, step = 50) {
  const t = Date.now();
  while (Date.now() - t < ms) { try { if (fn()) return true; } catch (e) {} await sleep(step); }
  return false;
}
module.exports = { open, sleep, until, ROOT };
