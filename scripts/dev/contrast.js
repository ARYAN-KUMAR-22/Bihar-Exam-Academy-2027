/* WCAG contrast check for the colour tokens in app/css/app.css, in light and dark themes.
   Run: node scripts/dev/contrast.js   (exit code 1 if a text pair is below 4.5:1) */
const fs = require('fs');
const css = fs.readFileSync(__dirname + '/../../app/css/app.css', 'utf8');
const block = (sel) => { const i = css.indexOf(sel + ' {'); return css.slice(i, css.indexOf('}', i)); };
const parse = (t) => Object.fromEntries([...t.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})/g)].map(m => [m[1], m[2]]));
const light = parse(block(':root')), dark = Object.assign({}, light, parse(block('[data-theme="dark"]')));
const lum = (h) => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
// [text token, background token] pairs actually used in app.css
const pairs = [['ink', 'bg'], ['ink', 'surface'], ['ink', 'surface2'], ['ink2', 'surface'], ['ink2', 'surface2'], ['muted', 'bg'], ['muted', 'surface'], ['muted', 'surface2'],
  ['brand', 'bg'], ['brand', 'surface'], ['brand-ink', 'brand'], ['accent', 'surface'], ['ok', 'surface'], ['bad', 'surface'], ['warn', 'surface'],
  ['ink', 'brand-soft'], ['ink', 'accent-soft'], ['ink', 'ok-soft'], ['ink', 'bad-soft'], ['ink', 'warn-soft'],
  ['on-strong', 'accent'], ['on-strong', 'bad'], ['on-strong', 'ok'], ['on-strong', 'review'], ['find-ink', 'find'], ['ink', 'hl'],
  ['tk-k', 'surface'], ['tk-s', 'surface'], ['tk-n', 'surface'], ['tk-c', 'surface'],
  ['stet-ink', 'stet-bg'], ['tre-ink', 'tre-bg'], ['cce-ink', 'cce-bg']];
let fails = 0;
for (const [name, T] of [['light', light], ['dark', dark]]) for (const [f, b] of pairs) {
  if (!T[f] || !T[b]) { console.log('MISSING', name, f, b); fails++; continue; }
  const r = ratio(T[f], T[b]); if (r < 4.5) { fails++; console.log('FAIL', name, f, 'on', b, r.toFixed(2)); }
}
console.log((fails ? 'FAIL ' : 'PASS ') + (pairs.length * 2 - fails) + ' / ' + pairs.length * 2 + ' colour pairs at 4.5:1 or better');
process.exit(fails ? 1 : 0);
