/* Boot: builds the catalogue, wires the app chrome (nav, theme, search, menu, badges) and renders the first page. */
(function () {
  'use strict';
  var BEA = window.BEA, S = BEA.state;

  BEA.activeNav = function (nav) {
    BEA.$$('.nav a').forEach(function (a) { a.classList.toggle('on', !!nav && a.getAttribute('data-nav') === nav); if (a.classList.contains('on')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    document.body.classList.remove('menu-open'); var mb = document.getElementById('menuBtn'); if (mb) mb.setAttribute('aria-expanded', 'false');
  };
  BEA.applyTheme = function () {
    var t = S.settings.theme; if (t === 'auto') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    document.documentElement.style.setProperty('--font', S.settings.font + 'px');
  };
  BEA.updateChrome = function () {
    var due = BEA.srsDue().length, b = document.getElementById('dueBadge');
    if (b) { b.hidden = !due; b.textContent = due; b.setAttribute('aria-label', due + ' revision items due'); }
    var pp = document.getElementById('pathPill'); if (pp) { pp.textContent = BEA.PATHS[S.profile.path].name + (BEA.planDay() ? ' · Day ' + Math.min(Math.max(BEA.planDay(), 0), 150) : ''); pp.title = 'Preparation path — change in Settings'; }
  };

  try { BEA.buildCatalog(); }
  catch (e) { document.getElementById('main').innerHTML = BEA.errorBox(e); console.error(e); return; }

  BEA.applyTheme();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { if (S.settings.theme === 'auto') BEA.applyTheme(); });
  document.getElementById('themeBtn').onclick = function () {
    var cur = document.documentElement.getAttribute('data-theme');
    S.settings.theme = cur === 'dark' ? 'light' : 'dark'; BEA.save(); BEA.applyTheme();
  };
  document.getElementById('menuBtn').onclick = function () { var on = document.body.classList.toggle('menu-open'); this.setAttribute('aria-expanded', on); };
  document.getElementById('topSearch').onsubmit = function (e) { e.preventDefault(); var v = document.getElementById('q').value.trim(); if (v) BEA.go('#/search?q=' + encodeURIComponent(v)); };
  document.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '');
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(tag)) { e.preventDefault(); document.getElementById('q').focus(); }
    if (e.key === 'Escape' && document.body.classList.contains('focus')) { document.body.classList.remove('focus'); var f = document.getElementById('focusBtn'); if (f) f.textContent = 'Focus mode'; }
  });
  // reading progress line for lessons
  var line = document.getElementById('readProgress');
  window.addEventListener('scroll', function () {
    if (!document.body.classList.contains('reader-mode')) { line.style.width = '0'; return; }
    var h = document.documentElement.scrollHeight - innerHeight; line.style.width = (h > 0 ? Math.min(100, 100 * scrollY / h) : 0) + '%';
  }, { passive: true });
  window.addEventListener('hashchange', function () { document.body.classList.remove('focus'); });
  BEA.onSave(function () { BEA.updateChrome(); });
  BEA.updateChrome();
  BEA.render();
  if (location.protocol === 'file:') console.info('Running from file:// — everything works; START.bat (local server) is recommended for the most reliable storage.');
})();
