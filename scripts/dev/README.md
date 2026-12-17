# Developer checks (optional)

These scripts are for development only. The app never needs them: it still runs by opening `index.html` or `START.bat`.

They load the real app in a simulated browser (Node.js 18+ and the `jsdom` package):

```
npm install jsdom            # once, in any folder on NODE_PATH
npx http-server -p 5190 .    # or any static server on port 5190 (START.bat also works)
node scripts/dev/run-engine-tests.js   # tests/tests.html → PASS n/n
node scripts/dev/audit.js              # measures every chapter, PYQ data and routes → scripts/dev/out/audit.json
node scripts/dev/validate-content.js   # structural content checks → docs/CONTENT_VALIDATION_REPORT.md
```

Set `BEA_URL` to test another address, e.g. `BEA_URL=https://aryan-kumar-22.github.io/Bihar-Exam-Academy-2027/`.
jsdom has no layout engine, so these checks do not replace a look in a real browser.
