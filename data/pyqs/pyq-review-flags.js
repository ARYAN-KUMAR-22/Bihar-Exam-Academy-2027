/* PYQ review flags — an overlay on the imported bpsc-prelims.js (that file is NOT edited).
   A flagged question is still shown, with its text, options and the key the library holds,
   but it is NOT auto-scored in tests, because the stored key looks wrong for this text.
   Likely cause: the question text comes from a coaching institute's typeset copy (Drishti),
   while the key was matched by question number; a series or option-order mismatch is possible.
   Clear a flag only after checking the official BPSC booklet and key PDF for the same series. */
BEA.reg.data('pyq-flags', {
  '60th62ndcceprelims-q126': {
    found: '2026-12-17',
    libraryKey: 'Option A ("I and III") from the Final BPSC key, matched by question number',
    reason: 'Equality before law (Art. 14) and protection of life and liberty (Art. 21) are available to every person, aliens included. Freedom of speech (Art. 19) and the cultural right of minorities (Art. 29) are for citizens only. That points to option D ("II and III"), not option A.',
    action: 'Check the official series-D booklet and the Final key PDF in 01_Previous_Year_Papers. If they really say A, mark BPSC\'s key as final and keep the reasoning note.'
  },
  '65thcceprelims-q7': {
    found: '2026-12-17',
    libraryKey: 'Option D ("Quo warranto") from the Provisional BPSC key, matched by question number',
    reason: 'Standard textbooks (Laxmikanth, Basu) describe certiorari as the "curative" writ that quashes an order already made, which is why it is nicknamed the post-mortem writ. Quo warranto questions a person\'s right to hold a public office. So option C looks right, and the stored key may belong to a different question or series.',
    action: 'Check the official series-C booklet, the Provisional key and the Final key (not in the library) for the 65th CCE.'
  }
});
