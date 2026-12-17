/* Verified current-affairs entries shipped with the platform.
   Rule: an entry is added here ONLY after its facts were checked against the named official/reliable source.
   Format (same as the in-app "Add entry" form and the JSON import):
   { id, date:'YYYY-MM-DD', category, title, source, background, explain, relevance, facts:[...], chapter:'<chapter id>',
     mcq:{ q, options:[...], answer:<index> }, mains }
   The list is intentionally empty: no news item was verified for this platform at build time (17 Dec 2026),
   and the app must never invent news. Add your own verified entries in the app (Current affairs → Add entry). */
BEA.reg.data('ca-manual', []);
