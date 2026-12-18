const { open, until } = require('./harness');
(async () => {
  const { win, errors } = open('tests/tests.html');
  await until(() => /PASS|FAIL|passed|failed/i.test(win.document.getElementById('sum').textContent) && !/Running/.test(win.document.getElementById('sum').textContent));
  const sum = win.document.getElementById('sum').textContent;
  console.log('SUMMARY:', sum, '| title:', win.document.title);
  [...win.document.querySelectorAll('#out tr')].filter(r => /FAIL|ERROR/.test(r.textContent)).forEach(r => console.log('  ' + r.textContent));
  if (process.env.GROUP) [...win.document.querySelectorAll('#out tr')].filter(r => r.textContent.indexOf(process.env.GROUP) >= 0).forEach(r => console.log('  ' + r.textContent.slice(0, 120)));
  if (errors.length) console.log('ERRORS', errors);
  process.exit(/FAIL/.test(win.document.title) ? 1 : 0);
})();
