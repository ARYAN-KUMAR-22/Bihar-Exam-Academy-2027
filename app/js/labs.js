/* Virtual laboratories: user interfaces over the engines in engines.js. Every lab shows intermediate steps. */
(function () {
  'use strict';
  var BEA = window.BEA, E = BEA.E, esc = BEA.esc, md = BEA.md;
  var LABS = BEA.LABS = [];
  function lab(o) { LABS.push(o); }
  function nums(s) { return String(s).split(/[\s,]+/).filter(Boolean).map(function (x) { if (isNaN(+x)) throw new Error('"' + x + '" is not a number.'); return +x; }); }
  function f2(x) { return Math.round(x * 100) / 100; }
  function wire(el, run, samples) {
    var out = el.querySelector('.out');
    var go = function () { try { out.innerHTML = run(); BEA.runAfter(); } catch (e) { out.innerHTML = '<p class="err">' + esc(e.message) + '</p>'; } };
    el.querySelector('form').addEventListener('submit', function (ev) { ev.preventDefault(); go(); });
    BEA.$$('[data-sample]', el).forEach(function (b) { b.addEventListener('click', function () { var s = samples[+b.getAttribute('data-sample')]; Object.keys(s.v).forEach(function (k) { var inp = el.querySelector('[name=' + k + ']'); if (inp) inp.value = s.v[k]; }); go(); }); });
    go();
  }
  function shell(form, samples, method) {
    return '<div class="lab"><div class="card"><form>' + form + '<div class="row" style="margin-top:12px"><button class="btn">Calculate</button></div></form>' +
      (samples && samples.length ? '<div style="margin-top:14px"><div class="small muted">Sample problems</div><div class="row" style="margin-top:6px">' + samples.map(function (s, i) { return '<button type="button" class="btn quiet sm" data-sample="' + i + '">' + esc(s.name) + '</button>'; }).join('') + '</div></div>' : '') +
      (method ? '<details style="margin-top:14px"><summary>Method</summary><div class="small">' + method + '</div></details>' : '') +
      '</div><div class="card out" aria-live="polite"></div></div>';
  }
  function input(name, label, val, type) { return '<label class="f" for="lab-' + name + '">' + label + '</label><input id="lab-' + name + '" name="' + name + '" type="' + (type || 'text') + '" value="' + esc(val) + '" style="width:100%">'; }
  function select(name, label, opts, val) { return '<label class="f" for="lab-' + name + '">' + label + '</label><select id="lab-' + name + '" name="' + name + '" style="width:100%">' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === val ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>'; }
  function v(el, n) { return el.querySelector('[name=' + n + ']').value; }
  function table(head, rows) { return '<div class="tbl-scroll"><table class="data"><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }

  /* ---------- 1. Number system converter ---------- */
  lab({ id: 'base', name: 'Number system converter', group: 'Digital logic', exams: ['STET', 'TRE'], desc: 'Convert between bases 2–16 with fractions, showing every division and multiplication.',
    render: function (el) {
      var S = [{ name: '(156)₁₀ → binary', v: { num: '156', from: '10', to: '2' } }, { name: '(10.625)₁₀ → binary', v: { num: '10.625', from: '10', to: '2' } }, { name: '(3AF)₁₆ → decimal', v: { num: '3AF', from: '16', to: '10' } }, { name: '(0.1)₁₀ → binary (non-terminating)', v: { num: '0.1', from: '10', to: '2' } }, { name: '(745)₈ → hex', v: { num: '745', from: '8', to: '16' } }];
      var bases = [['2', 'Binary (2)'], ['8', 'Octal (8)'], ['10', 'Decimal (10)'], ['16', 'Hexadecimal (16)'], ['3', 'Base 3'], ['5', 'Base 5']];
      el.innerHTML = shell(input('num', 'Number', '156') + select('from', 'From base', bases, '10') + select('to', 'To base', bases, '2'), S,
        'Any base → decimal: multiply each digit by base^position and add. Decimal → base b: integer part by repeated division by b (remainders read bottom-up); fraction by repeated multiplication by b (integer parts read top-down). Binary ↔ octal/hex: group 3 or 4 bits from the binary point.');
      wire(el, function () {
        var from = +v(el, 'from'), to = +v(el, 'to'), r = E.convertBase(v(el, 'num'), from, to, 10);
        var extra = '';
        if (to === 8 || to === 16) { var b = E.convertBase(v(el, 'num'), from, 2, 0).result.split('.')[0]; extra = '<p class="small"><strong>Grouping shortcut:</strong> binary ' + b + ' → groups of ' + (to === 8 ? 3 : 4) + ': ' + E.groupBits(b, to === 8 ? 3 : 4).join(' ') + '</p>'; }
        return '<h3>Result</h3><p style="font-size:1.3em"><code>(' + esc(v(el, 'num').toUpperCase()) + ')<sub>' + from + '</sub> = (' + r.result + ')<sub>' + to + '</sub></code></p>' + (r.exact ? '' : '<p class="callout limit">This fraction does not terminate in base ' + to + '; the answer is truncated.</p>') +
          '<h3>Steps</h3>' + r.steps.map(function (s) { return '<div class="trace">' + md(s) + '</div>'; }).join('<br>') + extra;
      }, S);
    } });

  /* ---------- 2. Binary arithmetic & complements ---------- */
  lab({ id: 'complement', name: 'Binary arithmetic & complements', group: 'Digital logic', exams: ['STET', 'TRE'], desc: 'Sign-magnitude, 1’s and 2’s complement for n bits, ranges, and binary addition with carries.',
    render: function (el) {
      var S = [{ name: '−18 in 8 bits', v: { val: '-18', bits: '8', a: '1011', b: '0110' } }, { name: '−128 in 8 bits', v: { val: '-128', bits: '8', a: '1111', b: '0001' } }, { name: '+45 in 8 bits', v: { val: '45', bits: '8', a: '101101', b: '11011' } }];
      el.innerHTML = shell(input('val', 'Decimal integer', '-18') + input('bits', 'Number of bits', '8', 'number') + '<hr>' + input('a', 'Binary A (for addition)', '1011') + input('b', 'Binary B', '0110'), S,
        '2’s complement of −x = invert the bits of +x and add 1 (or: copy bits from the right up to and including the first 1, then invert the rest). n-bit 2’s complement range: −2^(n−1) to 2^(n−1)−1.');
      wire(el, function () {
        var bits = +v(el, 'bits'); if (!(bits >= 2 && bits <= 32)) throw new Error('Bits must be 2–32.');
        var c = E.complements(+v(el, 'val'), bits), s = E.addBinary(v(el, 'a'), v(el, 'b'));
        return '<h3>Representations of ' + esc(v(el, 'val')) + ' in ' + bits + ' bits</h3>' + table(['Form', 'Bits', 'Range for ' + bits + ' bits'], [
          ['Magnitude |x|', c.magnitude, '—'], ['Sign-magnitude', c.signMagnitude || '<span class="err">not representable</span>', c.ranges.signMagnitude.join(' to ')],
          ['1’s complement', c.ones || '<span class="err">not representable</span>', c.ranges.ones.join(' to ')], ['2’s complement', c.twos, c.ranges.twos.join(' to ')], ['Unsigned', '—', c.ranges.unsigned.join(' to ')]]) +
          (+v(el, 'val') < 0 ? '<p class="small">2’s complement steps: +' + Math.abs(+v(el, 'val')) + ' = ' + c.magnitude + ' → invert → ' + c.magnitude.split('').map(function (b) { return b === '0' ? 1 : 0; }).join('') + ' → add 1 → ' + c.twos + '</p>' : '') +
          '<h3>Binary addition</h3><div class="trace">  carry ' + s.carries + '\n    ' + v(el, 'a').padStart(s.sum.length) + '\n  + ' + v(el, 'b').padStart(s.sum.length) + '\n  ' + '-'.repeat(s.sum.length + 2) + '\n    ' + s.sum + (s.carryOut ? '\n(final carry 1 — in fixed-width arithmetic this is the carry-out)' : '') + '</div>';
      }, S);
    } });

  /* ---------- 2b. Binary arithmetic II & IEEE 754 ---------- */
  lab({ id: 'ieee754', name: 'Binary arithmetic and IEEE 754 lab', group: 'Digital logic', exams: ['STET', 'TRE'], desc: 'Subtract by 1’s or 2’s complement, add signed numbers and see overflow, multiply and divide in binary, and encode or decode IEEE 754 single and double precision.',
    render: function (el) {
      function mn(x) { return String(x).replace(/^-/, '−'); }
      var S = [{ name: '1010 − 0111 (2’s complement)', v: { op: 'sub2', a: '1010', b: '0111', bits: '8' } }, { name: '0111 − 1010 (negative answer)', v: { op: 'sub2', a: '0111', b: '1010', bits: '8' } }, { name: '1010 − 0111 (1’s complement)', v: { op: 'sub1', a: '1010', b: '0111', bits: '8' } },
        { name: '+100 + +50 in 8 bits (overflow)', v: { op: 'signed', a: '100', b: '50', bits: '8' } }, { name: '1101 × 101', v: { op: 'mul', a: '1101', b: '101', bits: '8' } }, { name: '11011 ÷ 101', v: { op: 'div', a: '11011', b: '101', bits: '8' } },
        { name: '−13.625 → IEEE 754 single', v: { op: 'enc32', a: '-13.625', b: '', bits: '8' } }, { name: '0.1 → single (rounded)', v: { op: 'enc32', a: '0.1', b: '', bits: '8' } }, { name: 'Decode C15A0000', v: { op: 'dec', a: 'C15A0000', b: '', bits: '8' } }];
      var ops = [['sub2', 'A − B by 2’s complement (binary)'], ['sub1', 'A − B by 1’s complement (binary)'], ['signed', 'Signed addition A + B (decimal integers, n-bit 2’s complement)'], ['mul', 'A × B (binary, shift and add)'], ['div', 'A ÷ B (binary long division)'], ['enc32', 'Encode decimal A in IEEE 754 single (32-bit)'], ['enc64', 'Encode decimal A in IEEE 754 double (64-bit)'], ['dec', 'Decode A (8 or 16 hex digits, or 32/64 bits)']];
      el.innerHTML = shell(select('op', 'Operation', ops, 'sub2') + input('a', 'A', '1010') + input('b', 'B (not used for IEEE 754)', '0111') + input('bits', 'Bits for signed addition', '8', 'number'), S,
        '2’s complement subtraction: add the 2’s complement of B; a carry out means the answer is positive (drop the carry), no carry means negative (re-complement). 1’s complement: add the carry back (end-around carry). Signed overflow: both inputs have the same sign but the result has the other sign. IEEE 754: value = (−1)^S × 1.M × 2^(E − bias), bias 127 (single) or 1023 (double).');
      wire(el, function () {
        var op = v(el, 'op'), a = v(el, 'a').trim(), b = v(el, 'b').trim(), r;
        if (op === 'sub2' || op === 'sub1') {
          r = E.subComplement(a, b, op === 'sub2' ? '2' : '1');
          return '<h3>Result</h3><p style="font-size:1.25em"><code>' + esc(a) + ' − ' + esc(b) + ' = ' + (r.negative ? '−' : '') + r.magnitude + '</code> = ' + mn(r.value) + '</p><h3>Steps</h3>' + r.steps.map(function (s) { return '<div class="trace">' + esc(s) + '</div>'; }).join('<br>') + '<p class="small">Check in decimal: ' + parseInt(a, 2) + ' − ' + parseInt(b, 2) + ' = ' + mn(r.check) + '.</p>';
        }
        if (op === 'signed') {
          var n = +v(el, 'bits'); if (!(n >= 2 && n <= 32)) throw new Error('Bits must be 2–32.');
          if (!/^-?\d+$/.test(a) || !/^-?\d+$/.test(b)) throw new Error('For signed addition give A and B as decimal integers, such as -20 and 45.');
          var lo = -Math.pow(2, n - 1), hi = Math.pow(2, n - 1) - 1; if (+a < lo || +a > hi || +b < lo || +b > hi) throw new Error('Each number must be in the ' + n + '-bit range ' + mn(lo) + ' to ' + hi + '.');
          r = E.signedAdd(+a, +b, n);
          return '<h3>' + esc(a) + ' + ' + esc(b) + ' in ' + n + '-bit 2’s complement</h3><div class="trace">    ' + r.a + '   (' + esc(a) + ')\n  + ' + r.b + '   (' + esc(b) + ')\n  ' + '-'.repeat(n + 2) + '\n  ' + (r.carryOut ? '1 ' : '  ') + r.sum + (r.carryOut ? '   (carry out 1 is ignored)' : '') + '</div>' +
            (r.overflow ? '<p class="callout limit"><strong>Overflow.</strong> Both inputs have sign bit ' + r.a[0] + ' but the result has sign bit ' + r.sum[0] + '. The true sum ' + mn(r.trueSum) + ' is outside ' + mn(lo) + ' to ' + hi + '; the pattern reads as ' + mn(r.value) + '.</p>' : '<p>No overflow. Result = <strong>' + mn(r.value) + '</strong>' + (r.a[0] !== r.b[0] ? ' (inputs of different sign can never overflow).' : '.') + '</p>');
        }
        if (op === 'mul') {
          r = E.binMul(a, b); var w = r.product.length;
          return '<h3>Result</h3><p style="font-size:1.25em"><code>' + esc(a) + ' × ' + esc(b) + ' = ' + r.product + '</code> = ' + mn(r.check) + '</p><h3>Partial products</h3><div class="trace">' + r.partials.map(function (p, i) { return '  ' + p.padStart(w) + '   (multiplier bit ' + i + ')'; }).join('\n') + '\n  ' + '-'.repeat(w) + '\n  ' + r.product + '</div><p class="small">Check: ' + parseInt(a, 2) + ' × ' + parseInt(b, 2) + ' = ' + r.decimal + '.</p>';
        }
        if (op === 'div') {
          r = E.binDiv(a, b);
          return '<h3>Result</h3><p style="font-size:1.25em"><code>' + esc(a) + ' ÷ ' + esc(b) + '</code>: quotient <code>' + r.quotient + '</code> (' + r.qDec + '), remainder <code>' + r.remainder + '</code> (' + r.rDec + ')</p><h3>Steps</h3>' + r.steps.map(function (s) { return '<div class="trace">' + esc(s) + '</div>'; }).join('<br>') + '<p class="small">Check: ' + r.qDec + ' × ' + parseInt(b, 2) + ' + ' + r.rDec + ' = ' + (r.qDec * parseInt(b, 2) + r.rDec) + '.</p>';
        }
        if (op === 'enc32' || op === 'enc64') {
          r = E.ieee754(a, op === 'enc64' ? 64 : 32);
          return '<h3>' + esc(a) + ' in IEEE 754 ' + (op === 'enc64' ? 'double' : 'single') + ' precision</h3>' + table(['Field', 'Bits', 'Meaning'], [['Sign', '<code>' + r.sign + '</code>', r.sign === '1' ? 'negative' : 'positive'], ['Exponent', '<code>' + r.exponent + '</code>', r.kind === 'normal' ? r.biasedExponent + ' = ' + mn(r.unbiased) + ' + bias ' + r.bias : r.kind], ['Fraction', '<code style="word-break:break-all">' + r.mantissa + '</code>', 'bits after the hidden 1']]) +
            '<p>Hex: <code>' + r.hex + '</code> · kind: ' + r.kind + '</p>' + (r.steps.length ? '<h3>Steps</h3>' + r.steps.map(function (s) { return '<div class="trace">' + esc(s) + '</div>'; }).join('<br>') : '') +
            (r.exact ? '<p class="small">Stored exactly.</p>' : '<p class="callout limit">Not exact: the stored value is ' + mn(r.stored) + '.</p>');
        }
        r = E.ieee754Decode(a);
        return '<h3>Decoding ' + esc(a) + ' (' + (r.precision === 32 ? 'single' : 'double') + ' precision)</h3>' + table(['Field', 'Bits', 'Meaning'], [['Sign', '<code>' + r.sign + '</code>', r.sign === '1' ? 'negative' : 'positive'], ['Exponent', '<code>' + r.exponent + '</code>', r.biasedExponent + (r.kind === 'normal' ? ' − bias = ' + mn(r.unbiased) : ' (' + r.kind + ')')], ['Fraction', '<code style="word-break:break-all">' + r.mantissa + '</code>', 'significand ' + r.significand]]) +
          '<p style="font-size:1.25em">Value = <strong>' + mn(r.value) + '</strong>' + (r.kind === 'normal' ? ' = ' + (r.sign === '1' ? '−' : '') + r.significand + ' × 2^' + mn(r.unbiased) : '') + '</p>';
      }, S);
    } });

  /* ---------- 3. K-map / Boolean minimiser ---------- */
  lab({ id: 'kmap', name: 'K-map & Boolean minimiser', group: 'Digital logic', exams: ['STET', 'TRE'], desc: 'Minimal SOP from minterms and don’t-cares (2–4 variables) with prime implicants and the K-map grid.',
    render: function (el) {
      var S = [{ name: 'Σm(0,1,2,5,6,7)', v: { nv: '3', m: '0,1,2,5,6,7', d: '' } }, { name: 'Σm(1,3,7,11,15)+d(0,2,5)', v: { nv: '4', m: '1,3,7,11,15', d: '0,2,5' } }, { name: 'Σm(0,2,8,10) corners', v: { nv: '4', m: '0,2,8,10', d: '' } }, { name: 'Σm(4,5,6,7,12,13,14,15)', v: { nv: '4', m: '4,5,6,7,12,13,14,15', d: '' } }];
      el.innerHTML = shell(select('nv', 'Variables', [['2', '2 (A, B)'], ['3', '3 (A, B, C)'], ['4', '4 (A, B, C, D)']], '4') + input('m', 'Minterms (comma separated)', '1,3,7,11,15') + input('d', 'Don’t-cares (optional)', '0,2,5'), S,
        'Group 1s (and useful X) in rectangles of 1, 2, 4, 8 cells, as large as possible, wrapping around edges. Every group is a prime implicant; a PI that alone covers some 1 is essential. Take all essential PIs, then the fewest extra PIs to cover the remaining 1s. This lab uses the Quine–McCluskey method, which gives the same result as a correct K-map.');
      wire(el, function () {
        var nv = +v(el, 'nv'), m = v(el, 'm') ? nums(v(el, 'm')) : [], d = v(el, 'd') ? nums(v(el, 'd')) : [];
        var r = E.minimize(nv, m, d);
        var rb = nv === 2 ? 1 : 2, cb = nv - rb, rows = rb === 1 ? [0, 1] : [0, 1, 3, 2], cols = cb === 1 ? [0, 1] : [0, 1, 3, 2];
        var V = 'ABCD', rl = V.slice(0, rb), cl = V.slice(rb, nv);
        var bin = function (x, n) { var s = x.toString(2); while (s.length < n) s = '0' + s; return s; };
        var grid = '<table class="kmap"><tr><th>' + rl + '\\' + cl + '</th>' + cols.map(function (c) { return '<th>' + bin(c, cb) + '</th>'; }).join('') + '</tr>' + rows.map(function (rr) {
          return '<tr><th>' + bin(rr, rb) + '</th>' + cols.map(function (c) { var mt = (rr << cb) | c; var on = m.indexOf(mt) >= 0, x = d.indexOf(mt) >= 0; return '<td class="' + (on ? 'on' : x ? 'x' : '') + '">' + (on ? 1 : x ? 'X' : 0) + '<sub class="muted">' + mt + '</sub></td>'; }).join('') + '</tr>';
        }).join('') + '</table>';
        return '<h3>Minimal SOP</h3><p style="font-size:1.3em"><code>F = ' + esc(r.sop) + '</code></p><h3>K-map (Gray-code order)</h3>' + grid +
          '<h3>Prime implicants</h3>' + table(['Pattern', 'Term', 'Covers', 'Essential?', 'Used?'], r.pis.map(function (p) { return [p.t, esc(p.term), p.ms.join(', '), r.essential.indexOf(p) >= 0 ? 'Yes' : 'No', r.cover.indexOf(p) >= 0 ? '✓' : '']; })) +
          '<p class="small muted">Pattern: 1 = variable true, 0 = complemented, – = eliminated (the variable changes inside the group).</p>';
      }, S);
    } });

  /* ---------- 3a. Boolean expression lab ---------- */
  lab({ id: 'boolean', name: 'Boolean expression lab', group: 'Digital logic', exams: ['STET', 'TRE'], desc: 'Type a Boolean expression to get its truth table, Σm and ΠM lists, canonical SOP and POS, minimal SOP and POS, complement and dual; compare two expressions for equality.',
    render: function (el) {
      var S = [{ name: 'AB′ + C', v: { f: "AB' + C", g: '' } }, { name: 'Consensus: AB + A′C + BC = AB + A′C?', v: { f: "AB + A'C + BC", g: "AB + A'C" } }, { name: 'De Morgan check: (AB)′ = A′B′?', v: { f: "(AB)'", g: "A'B'" } },
        { name: 'A + BC = (A + B)(A + C)?', v: { f: 'A + BC', g: '(A + B)(A + C)' } }, { name: 'Odd parity A ⊕ B ⊕ C', v: { f: 'A^B^C', g: '' } }, { name: 'AB + A(B + C) + B(B + C)', v: { f: 'AB + A(B + C) + B(B + C)', g: '' } }];
      el.innerHTML = shell(input('f', 'Expression F', "AB' + C") + input('g', 'Second expression G (optional, to test F = G)', ''), S,
        'Write variables as capital letters. NOT: A\' (or ~A, !A). AND: AB, A·B, A*B or A&B. OR: A + B (or A|B). XOR: A ^ B or A ⊕ B. Brackets work as usual. Order: NOT, then AND, then XOR, then OR. The minimal forms use the Quine–McCluskey method with an exact search, so they are guaranteed minimal (when several answers are equally small, one is shown).');
      wire(el, function () {
        var f = v(el, 'f'), g = v(el, 'g').trim(), r = E.boolExpr(f), c = E.boolComplement(f), d = E.boolDual(f), V = r.vars.split('');
        var out = '<h3>Truth table of F(' + V.join(', ') + ')</h3>' + (r.n <= 5 ? table(['m'].concat(V, ['F']), r.rows.map(function (x) { return [x.m].concat(x.bits.split(''), ['<strong>' + x.f + '</strong>']); })) : '<p class="small">' + r.rows.length + ' rows (table hidden for more than 5 variables).</p>') +
          table(['Form', 'F'], [['Minterm list', '<code>' + r.sigma + '</code>'], ['Maxterm list', '<code>' + r.pi + '</code>'], ['Canonical SOP', '<code style="word-break:break-word">' + esc(r.canonicalSop) + '</code>'], ['Canonical POS', '<code style="word-break:break-word">' + esc(r.canonicalPos) + '</code>'],
            ['Minimal SOP', '<strong><code>' + esc(r.minimalSop) + '</code></strong>'], ['Minimal POS', '<strong><code>' + esc(r.minimalPos) + '</code></strong>'], ['Complement F′ (De Morgan)', '<code>' + esc(c.complement) + '</code>'], ['Dual of F', '<code>' + esc(d.dual) + '</code>']]);
        if (g) { var q = E.boolEquiv(f, g); out += '<h3>Is F = G?</h3>' + (q.equal ? '<p class="callout">Yes. F and G have the same truth table: both are Σm(' + q.left.join(', ') + ') over ' + q.vars.split('').join(', ') + '.</p>' : '<p class="callout limit">No. They differ in ' + q.differAt.length + ' row(s): ' + q.vars + ' = ' + q.differAt.join(', ') + '. F = Σm(' + q.left.join(', ') + '), G = Σm(' + q.right.join(', ') + ').</p>'); }
        return out;
      }, S);
    } });

  /* ---------- 3c. Combinational circuits lab ---------- */
  lab({ id: 'combo', name: 'Combinational circuits lab', group: 'Digital logic', exams: ['STET', 'TRE'], desc: 'Trace a ripple-carry addition, add in BCD, implement a function with a MUX, read decoder, priority-encoder and comparator outputs, convert codes, and find seven-segment and parity bits.',
    render: function (el) {
      var S = [{ name: '1011 + 0110 ripple trace', v: { op: 'ripple', a: '1011', b: '0110', c: '0' } }, { name: 'BCD 58 + 67', v: { op: 'bcd', a: '58', b: '67', c: '' } },
        { name: 'MUX for Σm(1,3,5,6)', v: { op: 'mux', a: '3', b: '1,3,5,6', c: '' } }, { name: 'Decoder input 101', v: { op: 'dec', a: '101', b: '', c: '0' } },
        { name: 'Priority encoder 00101100', v: { op: 'prio', a: '00101100', b: '', c: '' } }, { name: 'Compare 1011 and 1001', v: { op: 'cmp', a: '1011', b: '1001', c: '' } },
        { name: 'Binary 1011 → Gray', v: { op: 'conv', a: '1011', b: 'bin', c: 'gray' } }, { name: 'Decimal 59 → Excess-3', v: { op: 'conv', a: '59', b: 'dec', c: 'xs3' } },
        { name: 'Seven segments for 2', v: { op: 'seg', a: '2', b: '', c: '' } }, { name: 'Even parity for 1011001', v: { op: 'par', a: '1011001', b: '', c: 'even' } }];
      var ops = [['ripple', 'Ripple-carry addition (A, B binary; C = carry in)'], ['bcd', 'BCD addition (A, B decimal)'], ['mux', 'MUX implementation (A = number of variables, B = minterms, C = don’t-cares)'], ['dec', 'Decoder outputs (A = binary input; C = 1 for active-low)'], ['prio', 'Priority encoder (A = inputs written Dn−1 … D0)'], ['cmp', 'Magnitude comparator (A, B binary)'], ['conv', 'Code conversion (A = value, B = from, C = to: dec, bin, gray, bcd, xs3, w2421)'], ['seg', 'Seven-segment pattern (A = digit 0–9)'], ['par', 'Parity bit and check (A = bits, C = even or odd)']];
      el.innerHTML = shell(select('op', 'Circuit', ops, 'ripple') + input('a', 'A', '1011') + input('b', 'B', '0110') + input('c', 'C', '0'), S,
        'Full adder: S = A ⊕ B ⊕ Cin, Cout = AB + Cin(A ⊕ B). BCD: add 0110 when a digit sum is above 9 or carries. A 2ⁿ:1 MUX makes any function of n + 1 variables (inputs 0, 1, the last variable or its complement). A decoder output is one minterm. A priority encoder gives the highest active input. A comparator decides at the first unequal bit from the MSB. Binary → Gray: copy the MSB, then XOR neighbours.');
      function list(s) { s = String(s).trim(); if (!s) return []; return s.split(/[\s,]+/).map(function (x) { if (!/^\d+$/.test(x)) throw new Error('Give minterms as whole numbers separated by commas.'); return +x; }); }
      wire(el, function () {
        var op = v(el, 'op'), a = v(el, 'a').trim(), b = v(el, 'b').trim(), c = v(el, 'c').trim(), r;
        if (op === 'ripple') {
          r = E.rippleAdd(a, b, c === '1' ? 1 : 0);
          return '<h3>Result</h3><p style="font-size:1.25em"><code>' + esc(a) + ' + ' + esc(b) + (c === '1' ? ' + 1' : '') + ' = ' + r.cout + ' ' + r.sum + '</code> = ' + r.value + '</p>' +
            table(['Stage', 'Ai', 'Bi', 'Carry in', 'Sum', 'Carry out'], r.stages.map(function (s) { return [String(s.stage), String(s.a), String(s.b), String(s.cin), '<strong>' + s.sum + '</strong>', String(s.cout)]; })) + '<p class="small">Stage 0 is the least significant bit. Each carry out is the next stage’s carry in.</p>';
        }
        if (op === 'bcd') {
          r = E.bcdAdd(a, b);
          return '<h3>' + esc(a) + ' + ' + esc(b) + ' in BCD = <code>' + r.bcd + '</code> (' + r.decimal + ')</h3>' + table(['Digit A', 'Digit B', 'Carry in', 'Binary sum', 'Correct?', 'Digit out', 'Carry out'], r.steps.map(function (s) { return ['<code>' + s.a + '</code>', '<code>' + s.b + '</code>', String(s.cin), '<code>' + s.binarySum + '</code>', s.correction ? 'yes: + 0110 → <code>' + s.corrected + '</code>' : 'no', '<strong><code>' + s.digit + '</code></strong>', String(s.cout)]; })) + '<p class="small">Digits are listed from the most significant. ' + r.corrections + ' correction(s) needed.</p>';
        }
        if (op === 'mux') {
          r = E.muxImplement(+a, list(b), list(c));
          return '<h3>Use a ' + r.size + ' MUX</h3><p>Select lines: <strong>' + r.select.join(', ') + '</strong> (first is the most significant); data variable: <strong>' + r.dataVar + '</strong>.</p>' + table(['Input', 'Connect to'], r.inputs.map(function (x, i) { return ['I' + i, '<strong>' + x.replace(/'/g, '′') + '</strong>']; }));
        }
        if (op === 'dec') {
          r = E.decoder(a, 1, c === '1');
          return '<h3>' + a.length + '-to-' + r.lines + ' decoder, input ' + esc(a) + '</h3><p>Active output: <strong>' + r.active + '</strong></p><p>Outputs D' + (r.lines - 1) + ' … D0 (' + (c === '1' ? 'active-low' : 'active-high') + '): <code>' + r.outputs + '</code></p>';
        }
        if (op === 'prio') {
          r = E.priorityEncode(a);
          return '<h3>Priority encoder</h3><p>Highest active input: <strong>' + r.winner + '</strong></p><p>Code: <code>' + r.code + '</code> · Valid V = ' + r.valid + '</p>' + (r.valid ? '' : '<p class="small">No input is active, so the code is meaningless and V = 0.</p>');
        }
        if (op === 'cmp') {
          r = E.magCompare(a, b);
          return '<h3>Result: ' + r.result + '</h3><p>Bit-equal signals x (MSB first): <code>' + r.x + '</code></p><p>' + (r.eq ? 'Every bit pair is equal.' : 'Decided at bit ' + r.decidedAtBit + ' (0 = least significant), the first unequal bit from the top.') + '</p>';
        }
        if (op === 'conv') {
          var names = { dec: 'decimal', bin: 'binary', gray: 'Gray', bcd: 'BCD 8421', xs3: 'Excess-3', w2421: '2421' };
          if (!names[b] || !names[c]) throw new Error('B and C must each be one of: dec, bin, gray, bcd, xs3, w2421.');
          r = E.codeConvert(a, b, c);
          return '<h3>' + names[b] + ' ' + esc(a) + ' → ' + names[c] + '</h3><p style="font-size:1.25em"><code>' + r.result + '</code></p><p class="small">Decimal value: ' + r.decimal + '.</p>';
        }
        if (op === 'seg') {
          r = E.sevenSeg(a);
          return '<h3>Digit ' + esc(a) + '</h3><p>Segments on: <strong>' + r.segments.split('').join(', ') + '</strong> (' + r.count + ')</p><p>abcdefg common cathode (1 = on): <code>' + r.bits + '</code><br>abcdefg common anode (0 = on): <code>' + r.commonAnode + '</code></p>';
        }
        var ev = c.toLowerCase() !== 'odd';
        r = E.parity(a, ev); var k = E.parityCheck(a, ev);
        return '<h3>' + (ev ? 'Even' : 'Odd') + ' parity</h3><p>Number of 1s: ' + r.ones + '. Parity bit to send: <strong>' + r.parityBit + '</strong>; word sent: <code>' + r.sent + '</code></p><p class="small">If ' + esc(a) + ' is a received word (parity bit included), the checker says: ' + k.verdict + '.</p>';
      }, S);
    } });

  /* ---------- 3b. D/A and A/D converter calculator ---------- */
  lab({ id: 'converter', name: 'D/A and A/D converter calculator', group: 'Digital logic', exams: ['STET', 'TRE'], desc: 'DAC step size, output and % resolution; ADC output code and quantisation error; a successive-approximation trace; flash, SAR and counter conversion times.',
    render: function (el) {
      var S = [{ name: '4-bit DAC, Vref 10 V, 1010', v: { bits: '4', volt: '10', conv: 'ref', code: '1010', vin: '6.3', clk: '1' } },
        { name: '8-bit DAC, full scale 10.2 V', v: { bits: '8', volt: '10.2', conv: 'fs', code: '10000000', vin: '3.463', clk: '1' } },
        { name: '8-bit ADC 0–5.12 V, Vin 3.463 V', v: { bits: '8', volt: '5.12', conv: 'ref', code: '10101101', vin: '3.463', clk: '1' } },
        { name: '4-bit SAR, step 1 V, Vin 10.4 V', v: { bits: '4', volt: '16', conv: 'ref', code: '1010', vin: '10.4', clk: '1' } }];
      el.innerHTML = shell(input('bits', 'Number of bits n', '4', 'number') + input('volt', 'Voltage (V_ref, or full-scale output)', '10') +
        select('conv', 'The voltage above is…', [['ref', 'V_ref (step = V_ref / 2ⁿ; ADC range 0 to V_ref)'], ['fs', 'full-scale output (step = V_FS / (2ⁿ − 1))']], 'ref') +
        input('code', 'DAC digital input (binary)', '1010') + input('vin', 'ADC analog input V_in (volts)', '6.3') + input('clk', 'Clock frequency (MHz)', '1'), S,
        'DAC: V_out = step × D. Step = V_ref / 2ⁿ when the reference is given, or V_FS / (2ⁿ − 1) when the full-scale output is given; % resolution = 100 / (2ⁿ − 1). ADC: code = whole part of V_in / step. Successive approximation tries each bit from the MSB and keeps it if the DAC output ≤ V_in (n clocks). Flash needs 2ⁿ − 1 comparators; a counter ADC needs up to 2ⁿ − 1 clocks.');
      wire(el, function () {
        var n = +v(el, 'bits'), V = +v(el, 'volt'), conv = v(el, 'conv'), code = v(el, 'code').trim(), vin = +v(el, 'vin'), f = +v(el, 'clk') * 1e6;
        if (!(n >= 1 && n <= 16)) throw new Error('Bits must be 1–16.');
        if (!(V > 0)) throw new Error('Voltage must be more than 0.');
        if (!(f > 0)) throw new Error('Clock must be more than 0 MHz.');
        if (code.length > n) throw new Error('The DAC input has more than ' + n + ' bits.');
        var d = E.dac(n, V, code, conv), step = d.step, vref = conv === 'fs' ? step * Math.pow(2, n) : V;
        var a = E.adc(n, vref, vin), s = E.sar(n, step, vin), tm = E.adcTimes(n, f);
        function us(x) { return f2(x * 1e6) + ' µs'; }
        return '<h3>D/A converter</h3><p style="font-size:1.2em"><code>V_out = ' + d.out + ' V</code></p>' + d.steps.map(function (x) { return '<div class="trace">' + esc(x) + '</div>'; }).join('') +
          table(['Quantity', 'Value'], [['Levels 2ⁿ', d.levels], ['Step size (1 LSB)', d.step + ' V'], ['Full-scale output (all 1s)', d.fullScale + ' V'], ['% resolution 100/(2ⁿ − 1)', f2(d.pctResolution * 1000) / 1000 + ' %']]) +
          '<h3>A/D converter (range 0 to ' + f2(vref * 1000) / 1000 + ' V)</h3>' + (a.clipped ? '<p class="err">V_in is above the range; the output is stuck at all 1s.</p>' : '') +
          '<div class="trace">' + esc('V_in / step = ' + vin + ' / ' + a.step + ' = ' + a.ratio + ' → whole part ' + a.code + ' = ' + a.binary + '₂') + '</div>' +
          '<p class="small">Quantisation error (rounding down) = ' + a.quantError + ' V. A rounding ADC would give ' + E.adc(n, vref, vin, 'round').binary + '.</p>' +
          '<h3>Successive-approximation trace</h3>' + table(['Clock', 'Trial code', 'DAC output', 'DAC ≤ V_in?', 'Bit'], s.trace.map(function (r, i) { return [i + 1, '<code>' + r.trial + '</code>', r.vdac + ' V', r.keep ? 'yes' : 'no', r.keep ? 'keep 1' : 'clear to 0']; })) +
          '<p>Result <code>' + s.binary + '</code> after ' + s.clocks + ' clocks.</p>' +
          '<h3>Conversion time at ' + v(el, 'clk') + ' MHz</h3>' + table(['ADC type', 'Work', 'Time'], [['Flash', tm.flashComparators + ' comparators, one step', '1 clock'], ['Successive approximation', n + ' clocks', us(tm.sarTime)], ['Counter (ramp), worst case', tm.counterWorstClocks + ' clocks', us(tm.counterWorstTime)]]);
      }, S);
    } });

  /* ---------- 3c. ALU and 8051 calculator ---------- */
  lab({ id: 'alu', name: 'ALU and 8051 calculator', group: 'Computer architecture', exams: ['STET', 'TRE'], desc: 'Every row of a 4-bit ALU function table for your A and B; carry look-ahead generate, propagate and carries; 8-bit flags; 8051 timer initial value and TH1 for a baud rate.',
    render: function (el) {
      var S = [{ name: 'A = 0110, B = 0011, subtract', v: { a: '0110', b: '0011', sel: '0101', ha: '7F', hb: '01', fosc: '12', delay: '1000', baud: '9600', smod: '0' } },
        { name: 'CLA: 1011 + 0110', v: { a: '1011', b: '0110', sel: '0010', ha: 'FF', hb: '01', fosc: '11.0592', delay: '5000', baud: '9600', smod: '0' } },
        { name: '8051 at 11.0592 MHz, 4800 baud', v: { a: '1001', b: '0011', sel: '0101', ha: '3A', hb: '4C', fosc: '11.0592', delay: '5000', baud: '4800', smod: '0' } }];
      el.innerHTML = shell(input('a', 'A (binary, up to 8 bits)', '0110') + input('b', 'B (binary, same length)', '0011') +
        select('sel', 'Select code S2 S1 S0 Cin', ['0000', '0001', '0010', '0011', '0100', '0101', '0110', '0111', '1000', '1010', '1100', '1110'].map(function (c) { return [c, c]; }), '0101') +
        input('ha', '8-bit addition for flags: first number (hex)', '7F') + input('hb', 'Second number (hex)', '01') +
        input('fosc', '8051 crystal frequency (MHz)', '12') + input('delay', 'Timer delay wanted (µs)', '1000') + input('baud', 'Baud rate wanted', '9600') +
        select('smod', 'SMOD (PCON bit 7)', [['0', '0 (normal)'], ['1', '1 (double the baud rate)']], '0'), S,
        'ALU (Mano): S2 = 0 is arithmetic, where S1 S0 put 0, B, B′ or all 1s on the adder’s second input and Cin is added; S2 = 1 is logic (AND, OR, XOR, NOT A). CLA: Gᵢ = AᵢBᵢ, Pᵢ = Aᵢ ⊕ Bᵢ, Cᵢ₊₁ = Gᵢ + PᵢCᵢ. Flags: V = 1 when two numbers of the same sign give a result of the other sign; P here is even parity (8085 style; the 8051’s P flag is 1 for odd parity of A). 8051: machine cycle = 12 / f_osc; timer value = 65536 − delay / cycle; TH1 = 256 − 2^SMOD × f_osc / (384 × baud).');
      wire(el, function () {
        var a = v(el, 'a').trim(), b = v(el, 'b').trim(), n = Math.max(a.length, b.length);
        if (!(n >= 1 && n <= 8)) throw new Error('A and B must be 1 to 8 bits.');
        while (a.length < n) a = '0' + a; while (b.length < n) b = '0' + b;
        var r = E.alu(v(el, 'sel'), a, b, n), c = E.cla(a, b, 0, n), fl = E.flags8(v(el, 'ha'), v(el, 'hb'));
        var codes = ['0000', '0001', '0010', '0011', '0100', '0101', '0110', '0111', '1000', '1010', '1100', '1110'];
        var out = '<h3>ALU output for ' + esc(v(el, 'sel')) + '</h3><p style="font-size:1.2em"><code>F = ' + r.F + '</code>' + (r.cout != null ? ' &nbsp;carry-out ' + r.cout : '') + '</p><p class="small">' + esc(r.op) + (r.y ? ' · adder’s second input Y = ' + r.y : '') + '</p>' +
          '<h3>Whole function table for A = ' + a + ', B = ' + b + '</h3>' + table(['S2 S1 S0 Cin', 'Operation', 'F', 'Carry-out'], codes.map(function (x) { var q = E.alu(x, a, b, n); return [x, esc(q.op), '<code>' + q.F + '</code>', q.cout == null ? '—' : q.cout]; })) +
          '<h3>Carry look-ahead for A + B (C₀ = 0)</h3>' + table(['Bit i', 'Aᵢ', 'Bᵢ', 'Gᵢ = AᵢBᵢ', 'Pᵢ = Aᵢ⊕Bᵢ', 'Cᵢ', 'Cᵢ₊₁', 'Sᵢ = Pᵢ⊕Cᵢ'], c.G.map(function (g, i) { return [i, a[n - 1 - i], b[n - 1 - i], g, c.P[i], c.C[i], c.C[i + 1], c.P[i] ^ c.C[i]]; })) +
          '<p>Sum <code>' + c.sum + '</code>, carry-out ' + c.cout + ' (value ' + c.value + ').</p>' +
          '<h3>Flags after ' + esc(v(el, 'ha').toUpperCase()) + 'H + ' + esc(v(el, 'hb').toUpperCase()) + 'H</h3>' + table(['Result', 'C', 'Z', 'S', 'V', 'P (even)', 'AC'], [[fl.result + 'H', fl.C, fl.Z, fl.S, fl.V, fl.P, fl.AC]]);
        var f = +v(el, 'fosc'), d = +v(el, 'delay'), bd = +v(el, 'baud');
        if (!(f > 0)) throw new Error('Crystal frequency must be more than 0 MHz.');
        if (!(d > 0)) throw new Error('Delay must be more than 0 µs.');
        if (!(bd > 0)) throw new Error('Baud rate must be more than 0.');
        var t = E.timer51(f, d), br = E.baud51(f, bd, +v(el, 'smod'));
        out += '<h3>8051 timer (mode 1)</h3><div class="trace">' + esc('Machine cycle = 12 / ' + f + ' MHz = ' + t.cycleUs + ' µs; counts = ' + d + ' / ' + t.cycleUs + ' = ' + t.count + '; initial value = 65536 − ' + Math.round(t.count) + ' = ' + t.init + ' = ' + t.hex + 'H') + '</div>' +
          '<p class="small">Load TH = ' + t.hex.slice(0, 2) + 'H, TL = ' + t.hex.slice(2) + 'H. Longest single run: ' + t.maxDelayUs + ' µs.' + (Math.abs(t.count - Math.round(t.count)) > 1e-6 ? ' The count is not a whole number, so the delay is rounded to the nearest count.' : '') + '</p>';
        out += '<h3>8051 baud rate (serial mode 1, Timer 1 mode 2)</h3>';
        if (br.th1 < 0 || br.th1 > 255) out += '<p class="err">This baud rate needs a divisor of ' + br.divisor + ', which does not fit in TH1 (1 to 256).</p>';
        else out += '<div class="trace">' + esc('256 − TH1 = ' + (+v(el, 'smod') ? 2 : 1) + ' × ' + f + ' MHz / 384 / ' + bd + ' = ' + br.divisor + ' → TH1 = ' + br.th1 + ' = ' + br.hex + 'H') + '</div>' +
          (br.exact ? '<p class="small">Exact: the baud rate is ' + br.actualBaud + '.</p>' : '<p class="small">Not exact: the nearest TH1 gives ' + br.actualBaud + ' baud. This is why 11.0592 MHz crystals are used.</p>');
        return out;
      }, S);
    } });

  /* ---------- 3d. Protection and security calculator ---------- */
  lab({ id: 'protection', name: 'Protection and security calculator', group: 'Operating systems', exams: ['STET', 'TRE'], desc: 'UNIX permissions between octal and rwx (with setuid, setgid, sticky), umask results, access matrix to access control lists and capability lists with a request check, and password-space counting.',
    render: function (el) {
      var MX = 'D1: F1 read; F3 read\nD2: Printer print\nD3: F2 read; F3 execute\nD4: F1 read,write; F3 read,write';
      var S = [{ name: 'chmod 754, umask 022, textbook matrix', v: { perm: '754', mask: '022', mx: MX, req: 'D3 F3 read', n: '26', len: '4', rate: '1000' } },
        { name: 'passwd (setuid), umask 027', v: { perm: '-rwsr-xr-x', mask: '027', mx: MX, req: 'D4 F1 write', n: '62', len: '8', rate: '1000000000' } },
        { name: '/tmp (sticky), copy right', v: { perm: '1777', mask: '077', mx: 'D1: F owner; G read\nD2: F read*\nD3: G read,write', req: 'D2 F read', n: '10', len: '4', rate: '1' } }];
      el.innerHTML = shell(input('perm', 'Permission: octal (754, 4755) or rwx string (rwxr-xr--)', '754') + input('mask', 'umask (octal)', '022') +
        '<label class="f" for="lab-mx">Access matrix: one line per domain — Domain: object rights; object rights</label><textarea id="lab-mx" name="mx" rows="5">' + esc(MX) + '</textarea>' +
        input('req', 'Request to check: domain object right', 'D3 F3 read') + input('n', 'Password: number of possible characters N', '26', 'number') + input('len', 'Password length L', '4', 'number') + input('rate', 'Guesses per second', '1000'), S,
        'Permissions: r = 4, w = 2, x = 1 for owner, group and others; setuid 4000, setgid 2000, sticky 1000. umask: new file = 666 AND NOT umask, new directory = 777 AND NOT umask. An access control list is one column of the matrix (kept with the object); a capability list is one row (kept with the domain). A right with * (read*) may be copied. Password space = N^L; worst-case time = N^L / rate, average half.');
      wire(el, function () {
        var p = E.perm(v(el, 'perm')), u = E.umask(v(el, 'mask')), m = E.accessMatrix(v(el, 'mx'), v(el, 'req')), N = +v(el, 'n'), L = +v(el, 'len'), R = +v(el, 'rate');
        if (L > 64) throw new Error('Length must be 64 or less.');
        var pw = E.pwSpace(N, L, R);
        function dur(sec) { return sec < 120 ? f2(sec) + ' s' : sec < 7200 ? f2(sec / 60) + ' minutes' : sec < 172800 ? f2(sec / 3600) + ' hours' : sec < 63072000 ? f2(sec / 86400) + ' days' : (sec / 31536000).toPrecision(3) + ' years'; }
        function big(x) { return x < 1e15 ? Math.round(x).toLocaleString('en-IN') : x.toExponential(3); }
        var cell = function (d, o) { var c = (m.caps[d] || []).filter(function (x) { return x.object === o; })[0]; return c ? esc(c.rights.join(', ')) : ''; };
        return '<h3>Permission</h3><p style="font-size:1.2em"><code>' + p.octal + '</code> = <code>' + p.symbolic + '</code></p>' +
          table(['Who', 'Rights'], [['Owner (u)', p.owner], ['Group (g)', p.group], ['Others (o)', p.others]]) +
          '<p class="small">' + (p.setuid ? 'setuid is on: the program runs with its owner’s user ID. ' : '') + (p.setgid ? 'setgid is on: it runs with the file’s group ID. ' : '') + (p.sticky ? 'Sticky bit is on: in a shared directory only a file’s owner may delete it. ' : '') + (p.special ? '' : 'No special bits.') + '</p>' +
          '<h3>umask ' + esc(v(el, 'mask')) + '</h3>' + table(['New', 'Start', 'Result', 'rwx'], [['File', '666', u.file, '<code>' + u.fileSym + '</code>'], ['Directory', '777', u.dir, '<code>' + u.dirSym + '</code>']]) +
          '<h3>Access matrix</h3>' + table(['Domain'].concat(m.objects.map(esc)), m.domains.map(function (d) { return [esc(d)].concat(m.objects.map(function (o) { return cell(d, o); })); })) +
          '<h4>Access control lists (one per object = columns)</h4>' + table(['Object', 'ACL'], m.objects.map(function (o) { return [esc(o), m.acl[o].map(function (x) { return esc(x.domain) + ': ' + esc(x.rights.join(', ')); }).join('; ')]; })) +
          '<h4>Capability lists (one per domain = rows)</h4>' + table(['Domain', 'Capabilities'], m.domains.map(function (d) { return [esc(d), m.caps[d].length ? m.caps[d].map(function (x) { return esc(x.object) + ': ' + esc(x.rights.join(', ')); }).join('; ') : '(none)']; })) +
          (m.request ? '<p><strong>Request ' + esc(m.request.domain + ' ' + m.request.right + ' ' + m.request.object) + ':</strong> cell = {' + esc(m.request.cell) + '} → ' + (m.request.allowed ? '<span class="ok">allowed</span>' : '<span class="err">denied</span>') + '</p>' : '') +
          '<h3>Password space</h3><div class="trace">' + esc(N + '^' + L + ' = ' + big(pw.combos) + ' passwords; strength ' + f2(pw.bits) + ' bits') + '</div>' +
          '<p>Trying all at ' + big(R) + ' per second: <strong>' + dur(pw.seconds) + '</strong> (average ' + dur(pw.avgSeconds) + ').</p>';
      }, S);
    } });

  /* ---------- 4. CPU scheduling ---------- */
  lab({ id: 'cpu', name: 'CPU scheduling simulator', group: 'Operating systems', exams: ['STET', 'TRE'], desc: 'FCFS, SJF, SRTF, priority, Round Robin, HRRN, LJF and LRTF with Gantt chart, CT, TAT, WT and RT.',
    render: function (el) {
      var S = [{ name: 'FCFS classic (convoy)', v: { algo: 'FCFS', procs: 'P1 0 24\nP2 0 3\nP3 0 3', q: '2' } }, { name: 'SRTF with arrivals', v: { algo: 'SRTF', procs: 'P1 0 8\nP2 1 4\nP3 2 9\nP4 3 5', q: '2' } }, { name: 'RR q=2', v: { algo: 'RR', procs: 'P1 0 5\nP2 1 3\nP3 2 1\nP4 3 2\nP5 4 3', q: '2' } }, { name: 'Priority (non-pre-emptive)', v: { algo: 'PRI', procs: 'P1 0 10 3\nP2 0 1 1\nP3 0 2 4\nP4 0 1 5\nP5 0 5 2', q: '2' } }, { name: 'HRRN (five jobs)', v: { algo: 'HRRN', procs: 'A 0 3\nB 2 6\nC 4 4\nD 6 5\nE 8 2', q: '2' } }, { name: 'LRTF', v: { algo: 'LRTF', procs: 'P1 0 2\nP2 0 4\nP3 0 8', q: '2' } }];
      el.innerHTML = shell(select('algo', 'Algorithm', [['FCFS', 'FCFS'], ['SJF', 'SJF (non-pre-emptive)'], ['SRTF', 'SRTF (pre-emptive SJF)'], ['PRI', 'Priority (non-pre-emptive)'], ['PPRI', 'Priority (pre-emptive)'], ['RR', 'Round Robin'], ['HRRN', 'HRRN (highest response ratio next)'], ['LJF', 'LJF (longest job first)'], ['LRTF', 'LRTF (longest remaining time first)']], 'SRTF') +
        '<label class="f" for="lab-procs">Processes: one per line — name arrival burst [priority]</label><textarea id="lab-procs" name="procs" rows="6">P1 0 8\nP2 1 4\nP3 2 9\nP4 3 5</textarea>' + input('q', 'Time quantum (RR)', '2', 'number'), S,
        'CT = completion time; TAT = CT − AT; WT = TAT − BT; RT = first start − AT. Ties are broken by arrival time, then by input order. Lower priority number = higher priority. In Round Robin, a process that arrives during a time slice joins the ready queue <em>before</em> the pre-empted process (the usual textbook convention; some books differ — check the question).');
      wire(el, function () {
        var procs = v(el, 'procs').trim().split(/\n+/).map(function (l, i) { var p = l.trim().split(/\s+/); if (p.length < 3) throw new Error('Line ' + (i + 1) + ': write name arrival burst.'); return { id: p[0], at: +p[1], bt: +p[2], pr: +(p[3] || 0) }; });
        var algo = v(el, 'algo'), r = E.schedule(procs, algo, +v(el, 'q')), tot = r.makespan;
        var g = '<div class="gantt">' + r.gantt.map(function (s, i) { return '<div class="' + (s.id ? '' : 'idle') + '" style="flex:' + (s.e - s.s) + '">' + (s.id || 'idle') + (i === 0 ? '<span>' + s.s + '</span>' : '') + '<em>' + s.e + '</em></div>'; }).join('') + '</div>';
        return '<h3>Gantt chart</h3>' + g + table(['Process', 'AT', 'BT'].concat(algo.indexOf('PRI') >= 0 ? ['Priority'] : []).concat(['CT', 'TAT = CT−AT', 'WT = TAT−BT', 'RT']), r.rows.map(function (x) { return [x.id, x.at, x.bt].concat(algo.indexOf('PRI') >= 0 ? [x.pr] : []).concat([x.ct, x.tat, x.wt, x.rt]); })) +
          '<p><strong>Average TAT</strong> = ' + f2(r.avgTAT) + ' · <strong>Average WT</strong> = ' + f2(r.avgWT) + ' · <strong>Average RT</strong> = ' + f2(r.avgRT) + '</p><p class="small">Schedule length ' + tot + ' · CPU utilisation ' + Math.round(r.utilisation * 100) + '% · throughput ' + f2(r.throughput) + ' processes per time unit</p>';
      }, S);
    } });

  /* ---------- 5. Page replacement ---------- */
  lab({ id: 'paging', name: 'Page replacement simulator', group: 'Operating systems', exams: ['STET', 'TRE'], desc: 'FIFO, LRU and Optimal with frame-by-frame table, hits and page faults. Shows Belady’s anomaly.',
    render: function (el) {
      var S = [{ name: 'Galvin string, 3 frames', v: { refs: '7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1', fr: '3', algo: 'LRU' } }, { name: 'Belady: FIFO 3 frames', v: { refs: '1 2 3 4 1 2 5 1 2 3 4 5', fr: '3', algo: 'FIFO' } }, { name: 'Belady: FIFO 4 frames', v: { refs: '1 2 3 4 1 2 5 1 2 3 4 5', fr: '4', algo: 'FIFO' } }];
      el.innerHTML = shell(input('refs', 'Reference string (spaces or commas)', '7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1') + input('fr', 'Frames', '3', 'number') + select('algo', 'Algorithm', [['FIFO', 'FIFO'], ['LRU', 'LRU'], ['OPT', 'Optimal (OPT)']], 'LRU'), S,
        'FIFO replaces the page loaded earliest. LRU replaces the page whose last use is furthest in the past. OPT replaces the page whose next use is furthest in the future (ties among pages never used again: the earliest loaded). Compare all three below.');
      wire(el, function () {
        var refs = nums(v(el, 'refs')), fr = +v(el, 'fr'), r = E.pageReplace(refs, fr, v(el, 'algo'));
        var head = '<tr><th>Ref</th>' + r.steps.map(function (s) { return '<th>' + s.ref + '</th>'; }).join('') + '</tr>';
        var body = ''; for (var i = 0; i < fr; i++) body += '<tr><th>F' + (i + 1) + '</th>' + r.steps.map(function (s) { return '<td>' + (s.frames[i] === undefined ? '' : s.frames[i]) + '</td>'; }).join('') + '</tr>';
        body += '<tr><th></th>' + r.steps.map(function (s) { return '<td class="' + (s.hit ? 'cell-hit' : 'cell-miss') + '">' + (s.hit ? 'H' : 'F') + '</td>'; }).join('') + '</tr>';
        var cmp = ['FIFO', 'LRU', 'OPT'].map(function (a) { return [a, E.pageReplace(refs, fr, a).faults]; });
        return '<h3>' + v(el, 'algo') + ' with ' + fr + ' frames</h3><div class="tbl-scroll"><table>' + head + body + '</table></div><p><strong>Page faults = ' + r.faults + '</strong>, hits = ' + r.hits + ', hit ratio = ' + r.hits + '/' + refs.length + ' = ' + f2(r.hitRatio * 100) + '%</p>' +
          '<h3>All algorithms on this string</h3>' + table(['Algorithm', 'Faults'], cmp);
      }, S);
    } });

  /* ---------- 6. Banker's algorithm ---------- */
  lab({ id: 'banker', name: 'Banker’s algorithm', group: 'Operating systems', exams: ['STET', 'TRE'], desc: 'Need matrix, safety check with the work vector at each step, and resource-request check.',
    render: function (el) {
      var S = [{ name: 'Galvin 5×3 (safe)', v: { alloc: '0 1 0\n2 0 0\n3 0 2\n2 1 1\n0 0 2', max: '7 5 3\n3 2 2\n9 0 2\n2 2 2\n4 3 3', avail: '3 3 2', req: '1: 1 0 2' } }, { name: 'Unsafe state', v: { alloc: '0 1 0\n2 0 0\n3 0 2', max: '7 5 3\n3 2 2\n9 0 2', avail: '1 1 0', req: '' } }];
      el.innerHTML = shell('<label class="f">Allocation (one process per line)</label><textarea name="alloc" rows="5">0 1 0\n2 0 0\n3 0 2\n2 1 1\n0 0 2</textarea><label class="f">Max</label><textarea name="max" rows="5">7 5 3\n3 2 2\n9 0 2\n2 2 2\n4 3 3</textarea>' + input('avail', 'Available', '3 3 2') + input('req', 'Optional request "process: amounts" (e.g. 1: 1 0 2)', '1: 1 0 2'), S,
        'Need = Max − Allocation. Work = Available. Repeatedly find an unfinished process with Need ≤ Work; pretend it finishes and releases its allocation (Work += Allocation). If all finish, the state is safe and the order is a safe sequence. This lab scans P0, P1, … in order each round, so it finds the sequence most textbooks show; other safe sequences may also exist.');
      wire(el, function () {
        var mat = function (s) { return s.trim().split(/\n+/).map(nums); };
        var alloc = mat(v(el, 'alloc')), max = mat(v(el, 'max')), avail = nums(v(el, 'avail'));
        if (alloc.length !== max.length) throw new Error('Allocation and Max must have the same number of rows.');
        var r = E.banker(alloc, max, avail);
        var out = '<h3>Need = Max − Allocation</h3>' + table(['Process', 'Allocation', 'Max', 'Need'], alloc.map(function (a, i) { return ['P' + i, a.join(' '), max[i].join(' '), r.need[i].join(' ')]; })) +
          '<h3>Safety algorithm</h3><ol class="lab-steps">' + r.steps.map(function (s) { return '<li>P' + s.p + ': Need ' + s.need.join(' ') + (s.ok ? ' ≤ ' : ' ≰ ') + 'Work ' + s.work.join(' ') + (s.ok ? ' → runs, Work = ' + s.workAfter.join(' ') : ' → wait') + '</li>'; }).join('') + '</ol>' +
          '<p style="font-size:1.1em"><strong>' + (r.safe ? 'SAFE. Safe sequence: &lt;' + r.sequence.map(function (i) { return 'P' + i; }).join(', ') + '&gt;' : 'UNSAFE: no order lets every process finish (processes left: ' + alloc.map(function (x, i) { return i; }).filter(function (i) { return r.sequence.indexOf(i) < 0; }).map(function (i) { return 'P' + i; }).join(', ') + ')') + '</strong></p>';
        var rq = v(el, 'req').trim();
        if (rq) { var p = rq.split(':'); if (p.length !== 2) throw new Error('Write the request like 1: 1 0 2'); var res = E.bankerRequest(alloc, max, avail, +p[0], nums(p[1])); out += '<h3>Request by P' + (+p[0]) + ' = (' + nums(p[1]).join(', ') + ')</h3><p>' + (res.granted ? '✓ ' : '✗ ') + esc(res.reason) + '</p>'; }
        return out;
      }, S);
    } });

  /* ---------- 6b. Synchronization and deadlock ---------- */
  lab({ id: 'sync', name: 'Synchronization and deadlock lab', group: 'Operating systems', exams: ['STET', 'TRE'], desc: 'List every result of a race on a shared variable, trace a semaphore, find a cycle in a resource-allocation or wait-for graph, run the deadlock-detection algorithm and find the minimum resources that make deadlock impossible.',
    render: function (el) {
      var S = [{ name: 'Race: x = 5, +1 and −1', v: { op: 'race', a: '5', b: '+1', c: '-1' } }, { name: 'Semaphore 10, 6 P and 4 V', v: { op: 'sem', a: '10', b: 'P P P P P P V V V V', c: '' } },
        { name: 'Semaphore 3, five waits', v: { op: 'sem', a: '3', b: 'P P P P P', c: '' } }, { name: 'RAG cycle P1, P2', v: { op: 'cycle', a: 'P1->R1, R1->P2, P2->R2, R2->P1', b: '', c: '' } },
        { name: 'Wait-for chain (no cycle)', v: { op: 'cycle', a: 'P1->P2, P2->P3, P3->P4', b: '', c: '' } },
        { name: 'Detection: no deadlock', v: { op: 'detect', a: '0 1 0\n2 0 0\n3 0 3\n2 1 1\n0 0 2', b: '0 0 0\n2 0 2\n0 0 0\n1 0 0\n0 0 2', c: '0 0 0' } },
        { name: 'Detection: deadlock', v: { op: 'detect', a: '0 1 0\n2 0 0\n3 0 3\n2 1 1\n0 0 2', b: '0 0 0\n2 0 2\n0 0 1\n1 0 0\n0 0 2', c: '0 0 0' } },
        { name: 'Minimum units for needs 3, 3, 3', v: { op: 'min', a: '3 3 3', b: '', c: '' } }];
      var ops = [['race', 'Race outcomes (A = starting x, B and C = each thread’s operation such as +1, -2, *2)'], ['sem', 'Semaphore trace (A = initial value, B = P and V operations)'], ['cycle', 'Cycle in a graph (A = edges such as P1->R1, R1->P2)'], ['detect', 'Deadlock detection (A = Allocation, B = Request, one process per line; C = Available)'], ['min', 'Minimum resources (A = each process’s maximum need)']];
      el.innerHTML = shell(select('op', 'Question', ops, 'race') + '<label class="f">A</label><textarea name="a" rows="5">5</textarea><label class="f">B</label><textarea name="b" rows="5">+1</textarea>' + input('c', 'C', '-1'), S,
        'A race tries every order of the two threads’ load, change and store steps. A semaphore value is initial − P + V, and −k means k processes are blocked. With one instance per resource, a cycle in the graph means deadlock. Detection works like the Banker’s safety check but compares the current Request with Work; a process holding nothing counts as finished. Deadlock is impossible when the units are at least Σ(need − 1) + 1.');
      function mat(s) { return String(s).trim().split(/\n+/).map(nums); }
      wire(el, function () {
        var op = v(el, 'op'), a = v(el, 'a').trim(), b = v(el, 'b').trim(), c = v(el, 'c').trim(), r;
        if (op === 'race') {
          r = E.raceValues(+a, b, c);
          return '<h3>Possible final values: ' + r.values.join(', ') + '</h3><p>Correct (serial) result' + (r.serialResults.length > 1 ? 's' : '') + ': <strong>' + r.serialResults.join(' or ') + '</strong>. ' + r.interleavings + ' interleavings were tried.</p>' +
            table(['Final x', 'One order that gives it', 'Correct?'], r.values.map(function (x) { return [String(x), '<code>' + esc(r.example[x]) + '</code>', r.serialResults.indexOf(x) >= 0 ? 'yes' : 'no: an update was lost']; }));
        }
        if (op === 'sem') {
          r = E.semaphoreTrace(+a, b);
          return '<h3>Final value: ' + r.final + '</h3><p>' + r.p + ' P (wait) and ' + r.v + ' V (signal): ' + esc(a) + ' − ' + r.p + ' + ' + r.v + ' = ' + r.final + '. Blocked at the end: <strong>' + r.blocked + '</strong>.</p>' +
            table(['Step', 'Operation', 'Value', 'Blocked'], r.steps.map(function (s, i) { return [String(i + 1), s.op, String(s.value), String(s.blocked)]; }));
        }
        if (op === 'cycle') {
          r = E.graphCycle(a);
          return r.cycle ? '<h3>Cycle found: ' + esc(r.path) + '</h3><p>If every resource in it has one instance, the processes ' + esc(r.processes.join(', ') || 'in it') + ' are deadlocked. With several instances, deadlock is possible but not certain.</p>' : '<h3>No cycle</h3><p>No cycle means no deadlock.</p>';
        }
        if (op === 'detect') {
          var al = mat(a), rq = mat(b); if (al.length !== rq.length) throw new Error('Allocation and Request must have the same number of rows.');
          r = E.deadlockDetect(al, rq, nums(c));
          return '<h3>' + (r.deadlock ? 'Deadlock: ' + r.deadlocked.map(function (i) { return 'P' + i; }).join(', ') : 'No deadlock') + '</h3><p>Finishing order found: ' + (r.order.map(function (i) { return 'P' + i; }).join(', ') || 'none') + '. Final Work: (' + r.finalWork.join(' ') + ').</p>';
        }
        r = E.deadlockFreeMin(a);
        return '<h3>Minimum units: ' + r.minimum + '</h3><p>Worst case: every process holds one unit fewer than its maximum, ' + r.worstHold + ' units in all. One more unit lets some process finish, so ' + r.worstHold + ' + 1 = ' + r.minimum + '.</p>';
      }, S);
    } });

  /* ---------- 6c. Memory management (OS.4) ---------- */
  lab({ id: 'memory', name: 'Memory management lab', group: 'Operating systems', exams: ['STET', 'TRE'], desc: 'Place requests with first, best, worst and next fit; translate paged and segmented addresses; find the bits and table sizes of a paging system; compute effective access time with a TLB or with page faults; find a working set.',
    render: function (el) {
      var S = [{ name: 'Holes 100 500 200 300 600', v: { op: 'fit', a: '100 500 200 300 600', b: '212 417 112 426', c: '' } },
        { name: 'Holes 200 400 600 500 300 250', v: { op: 'fit', a: '200 400 600 500 300 250', b: '357 210 468 491', c: '' } },
        { name: 'Paging: address 2500, 1 KB pages', v: { op: 'addr', a: '2500', b: '1 4 5 7', c: '1024' } },
        { name: 'Page fault: address 1300', v: { op: 'addr', a: '1300', b: '3 6 x 2', c: '512' } },
        { name: 'Sizes: 32-bit, 1 GB, 4 KB, 4 B', v: { op: 'sizes', a: '32', b: '1073741824', c: '4096 4' } },
        { name: 'TLB: h 0.8, 20 ns, 100 ns', v: { op: 'tlb', a: '0.8', b: '20 100', c: '1' } },
        { name: 'Page faults: p 0.001, 200 ns, 8 ms', v: { op: 'fault', a: '0.001', b: '200 8000000', c: '220' } },
        { name: 'Segment (2, 500)', v: { op: 'seg', a: '219 600\n2300 14\n90 100\n1327 580\n1952 96', b: '2', c: '500' } },
        { name: 'Working set, Δ = 10, t = 10', v: { op: 'ws', a: '2 6 1 5 7 7 7 7 5 1 6 2 3 4 1 2 3 4 4 4 3 4 3 4 4 4', b: '10', c: '10' } }];
      var ops = [['fit', 'Placement (A = holes in memory order, B = requests in order)'], ['addr', 'Paged address (A = logical address, B = page table: frame of page 0, 1, 2 …, x = not in memory, C = page size)'], ['sizes', 'Paging sizes (A = logical address bits, B = physical memory in bytes or blank, C = page size and entry size in bytes)'], ['tlb', 'TLB effective access time (A = hit ratio, B = TLB time and memory time, C = levels of page table)'], ['fault', 'Demand paging (A = fault rate p, B = memory time and fault service time in ns, C = target EAT, optional)'], ['seg', 'Segmented address (A = base and limit, one segment per line, B = segment, C = offset)'], ['ws', 'Working set (A = reference string, B = window Δ, C = time t)']];
      el.innerHTML = shell(select('op', 'Question', ops, 'fit') + '<label class="f">A</label><textarea name="a" rows="5">100 500 200 300 600</textarea><label class="f">B</label><textarea name="b" rows="3">212 417 112 426</textarea>' + input('c', 'C', ''), S,
        'First fit takes the first hole big enough, best fit the smallest, worst fit the largest, next fit continues from the last hole used; the leftover stays in the list. Paging: p = address ÷ page size, d = remainder, physical = frame × page size + d. TLB: EAT = h(t + m) + (1 − h)(t + (k + 1)m) for k levels. Demand paging: EAT = (1 − p)m + p × service. Segment: base + d if d < limit, else trap.');
      function f(x) { return String(+(+x).toPrecision(8)); }
      wire(el, function () {
        var op = v(el, 'op'), a = v(el, 'a').trim(), b = v(el, 'b').trim(), c = v(el, 'c').trim(), r;
        if (op === 'fit') {
          var algos = ['first', 'best', 'worst', 'next'], res = algos.map(function (k) { return E.memFit(a, b, k); }), reqs = nums(b);
          var all = algos.filter(function (k, i) { return !res[i].unallocated.length; });
          return '<h3>' + (all.length ? 'Every request placed by: ' + all.join(', ') + ' fit' : 'No strategy places every request') + '</h3>' +
            table(['Request'].concat(algos.map(function (k) { return k + ' fit'; })), reqs.map(function (q, j) { return [q + 'K'].concat(res.map(function (x) { var p = x.placed[j]; return p === 'wait' ? 'waits' : p + 'K → left ' + x.assignments[j].left + 'K'; })); })) +
            '<p class="small">Holes at the end: ' + algos.map(function (k, i) { return k + ' fit ' + res[i].holesAfter.join(', '); }).join(' · ') + '.</p>';
        }
        if (op === 'addr') {
          r = E.pageAddress(+a, +c, b);
          return '<h3>' + (r.valid ? 'Physical address ' + r.physical : esc(r.result)) + '</h3><p>Page p = ⌊' + a + ' ÷ ' + c + '⌋ = <strong>' + r.page + '</strong>, offset d = <strong>' + r.offset + '</strong> (' + r.offsetBits + ' offset bits).' + (r.valid ? ' Page ' + r.page + ' is in frame ' + r.frame + ', so physical = ' + r.frame + ' × ' + c + ' + ' + r.offset + ' = <strong>' + r.physical + '</strong>.' : '') + '</p>';
        }
        if (op === 'sizes') {
          var pc = nums(c), o = { logicalBits: +a, pageBytes: pc[0] }; if (pc[1]) o.pteBytes = pc[1]; if (b) o.physicalBytes = +b;
          r = E.pagingSizes(o);
          var rows = [['Offset bits', String(r.offsetBits)], ['Page-number bits', String(r.pageBits)], ['Number of pages', String(r.pages)]];
          if (r.frames != null) rows.push(['Frame-number bits', String(r.frameBits)], ['Number of frames', String(r.frames)]);
          if (r.pageTableBytes != null) rows.push(['Page-table size (bytes)', String(r.pageTableBytes)], ['Entries in one page', String(r.ptePerPage)], ['Pages of page table', String(r.tablePages)], ['Levels so each table fits a page', String(r.levels)]);
          return '<h3>' + r.pageBits + '-bit page number, ' + r.offsetBits + '-bit offset</h3>' + table(['Quantity', 'Value'], rows);
        }
        if (op === 'tlb') {
          var tm = nums(b); r = E.tlbEat(+a, tm[0], tm[1], +c || 1);
          return '<h3>EAT = ' + f(r.eat) + ' ns</h3><p>Hit: ' + f(r.hit) + ' ns. Miss: ' + f(r.miss) + ' ns. EAT = ' + a + ' × ' + f(r.hit) + ' + ' + f(1 - a) + ' × ' + f(r.miss) + ' = <strong>' + f(r.eat) + ' ns</strong>. Without a TLB every access would take ' + f(r.noTlb) + ' ns.</p>';
        }
        if (op === 'fault') {
          var ms = nums(b); r = E.faultEat(+a, ms[0], ms[1]);
          var out = '<h3>EAT = ' + f(r.eat) + ' ns</h3><p>EAT = (1 − ' + a + ') × ' + ms[0] + ' + ' + a + ' × ' + ms[1] + ' = <strong>' + f(r.eat) + ' ns</strong>, ' + f(r.slowdown) + ' times the memory time.</p>';
          if (c) { var mx = E.maxFaultRate(ms[0], ms[1], +c); out += '<p>For EAT ≤ ' + c + ' ns the fault rate must be at most <strong>' + mx.p + '</strong> (about one fault in ' + mx.onceIn + ' accesses).</p>'; }
          return out;
        }
        if (op === 'seg') {
          r = E.segAddress(String(a).split(/\n+/).map(nums), +b, +c);
          return '<h3>' + (r.valid ? 'Physical address ' + r.physical : 'Trap') + '</h3><p>Segment ' + b + ': base ' + r.base + ', limit ' + r.limit + '. ' + (r.valid ? c + ' &lt; ' + r.limit + ', so physical = ' + r.base + ' + ' + c + ' = <strong>' + r.physical + '</strong>.' : esc(r.result) + '.') + '</p>';
        }
        r = E.workingSet(a, +b, +c);
        return '<h3>Working set {' + r.set.join(', ') + '}, size ' + r.size + '</h3><p>References ' + Math.max(1, c - b + 1) + ' to ' + c + ': ' + r.window.join(' ') + '. Distinct pages: ' + r.set.join(', ') + '.</p>';
      }, S);
    } });

  /* ---------- 6d. Data link layer (CN.3) ---------- */
  lab({ id: 'datalink', name: 'Data link layer lab', group: 'Computer networks', exams: ['STET', 'TRE'], desc: 'Bit and byte stuffing, Hamming distance, two-dimensional parity, the one’s-complement checksum, CRC polynomials, link efficiency with a window, Go-Back-N and selective-repeat window sizes, ALOHA throughput, CSMA/CD minimum frame and back-off.',
    render: function (el) {
      var S = [{ name: 'Bit stuffing (Tanenbaum)', v: { op: 'stuff', a: '011011111111111111110010', b: '', c: '' } },
        { name: 'Unstuff a received frame', v: { op: 'unstuff', a: '011011111011111011111010010', b: '', c: '' } },
        { name: 'Byte stuffing', v: { op: 'byte', a: 'A FLAG B ESC C', b: '', c: '' } },
        { name: 'Hamming distance of a code', v: { op: 'hd', a: '00000 01011 10101 11110', b: '', c: '' } },
        { name: '2D parity: build', v: { op: 'par2d', a: '1100111 1011101 0111001 0101001', b: '', c: '' } },
        { name: '2D parity: locate an error', v: { op: 'par2dchk', a: '11001111 10101011 01110010 01010011 01010101', b: '', c: '' } },
        { name: 'Checksum of four 8-bit words', v: { op: 'checksum', a: '10110011 10101011 01011010 11010101', b: '', c: '' } },
        { name: 'Checksum check at receiver', v: { op: 'cscheck', a: '10110011 10101011 01011010 11010101 01110000', b: '', c: '' } },
        { name: 'CRC polynomial x^4+x+1', v: { op: 'poly', a: 'x^4+x+1', b: '', c: '' } },
        { name: 'Satellite link, window 1', v: { op: 'eff', a: '8000 1000000', b: '36000000 300000000', c: '1' } },
        { name: 'Window sizes, m = 3', v: { op: 'window', a: '3', b: '7', c: '' } },
        { name: 'Pure ALOHA, 1000 frames/s', v: { op: 'aloha', a: '1', b: '200000 200 1000', c: 'pure' } },
        { name: 'CSMA/CD, 10 Mbps, 2500 m', v: { op: 'csmacd', a: '10000000', b: '2500 200000000', c: '3' } }];
      var ops = [['stuff', 'Bit stuffing (A = data bits)'], ['unstuff', 'Bit unstuffing (A = bits received between flags)'], ['byte', 'Byte stuffing (A = bytes separated by spaces; FLAG and ESC are the special bytes)'], ['hd', 'Hamming distance (A = codewords separated by spaces)'], ['par2d', 'Two-dimensional even parity: build (A = data rows)'], ['par2dchk', 'Two-dimensional even parity: check (A = received rows including the parity row)'], ['checksum', 'One’s-complement checksum (A = words of equal length)'], ['cscheck', 'Checksum check at the receiver (A = words and the checksum)'], ['poly', 'CRC generator: polynomial ↔ bits (A = x^4+x+1 or 10011)'], ['eff', 'Link efficiency (A = frame bits and bandwidth in bps, B = distance in m and speed in m/s, C = window W)'], ['window', 'Window sizes (A = sequence-number bits m, B = window wanted, optional)'], ['aloha', 'ALOHA (A = load G, B = bandwidth, frame bits and frames per second (optional), C = pure or slotted)'], ['csmacd', 'CSMA/CD (A = bandwidth in bps, B = distance in m and speed in m/s, or Tp in seconds, C = collision count n)']];
      el.innerHTML = shell(select('op', 'Question', ops, 'stuff') + '<label class="f">A</label><textarea name="a" rows="3">011011111111111111110010</textarea>' + input('b', 'B', '') + input('c', 'C', ''), S,
        'Bit stuffing: a 0 after every five consecutive 1s; flag 01111110. Byte stuffing: ESC before every FLAG or ESC. A code detects dmin − 1 errors and corrects ⌊(dmin − 1)/2⌋. Checksum: add with wrap-around carry, then complement; the receiver must get all 1s. Efficiency = min(1, W ÷ (1 + 2a)), a = Tp ÷ Tt. GBN windows 2^m − 1 and 1; SR windows 2^(m − 1). Pure ALOHA S = G·e^(−2G), slotted S = G·e^(−G). CSMA/CD: minimum frame = 2 × Tp × bandwidth.');
      function f(x) { return String(+(+x).toPrecision(8)); }
      wire(el, function () {
        var op = v(el, 'op'), a = v(el, 'a').trim(), b = v(el, 'b').trim(), c = v(el, 'c').trim(), r;
        if (op === 'stuff') { r = E.bitStuff(a); return '<h3>Sent: ' + r.stuffed + '</h3><p>' + r.inserted + ' stuffed 0' + (r.inserted === 1 ? '' : 's') + (r.positions.length ? ' (after bit positions ' + r.positions.join(', ') + ' of the output)' : '') + '. With flags: <code>' + r.framed + '</code>.</p>'; }
        if (op === 'unstuff') { r = E.bitUnstuff(a); return '<h3>Data: ' + r.data + '</h3><p>' + r.removed + ' stuffed 0' + (r.removed === 1 ? '' : 's') + ' removed (each 0 that followed five 1s).</p>'; }
        if (op === 'byte') { r = E.byteStuff(a); return '<h3>Frame: ' + esc(r.framed) + '</h3><p>' + r.added + ' ESC byte' + (r.added === 1 ? '' : 's') + ' added. Stuffed data: ' + esc(r.stuffed) + '.</p>'; }
        if (op === 'hd') { r = E.hammingDistance(a); return '<h3>dmin = ' + r.dmin + ': detects ' + r.detect + ', corrects ' + r.correct + '</h3>' + table(['Pair', 'Distance'], r.pairs.map(function (p) { return [p.a + ' and ' + p.b, String(p.d)]; })); }
        if (op === 'par2d') { r = E.parity2D(a); return '<h3>Parity row ' + r.parityRow + '</h3>' + table(['Row', 'Data + parity'], r.block.map(function (x, i) { return [i < r.rowParity.length ? String(i + 1) : 'parity row', x]; })) + '<p class="small">Sent: ' + r.sent + '</p>'; }
        if (op === 'par2dchk') { r = E.parity2DCheck(a); return '<h3>' + esc(r.verdict) + '</h3><p>Failing rows: ' + (r.badRows.join(', ') || 'none') + '. Failing columns: ' + (r.badCols.join(', ') || 'none') + '.' + (r.errorAt ? ' The bad bit is at row ' + r.errorAt[0] + ', column ' + r.errorAt[1] + '; flip it to correct.' : '') + '</p>'; }
        if (op === 'checksum') { r = E.checksum(a); return '<h3>Checksum ' + r.checksum + '</h3>' + table(['Step', 'Running sum'], r.steps.map(function (s) { var p = s.split(' → '); return [p[0], p[1]]; })) + '<p>Sum ' + r.sum + ', complement <strong>' + r.checksum + '</strong>.</p>'; }
        if (op === 'cscheck') { r = E.checksumCheck(a); return '<h3>' + esc(r.verdict) + '</h3><p>Sum of all words with the checksum: ' + r.sum + (r.ok ? ' (all 1s).' : ' (not all 1s).') + '</p>'; }
        if (op === 'poly') { r = E.polyBits(a); return '<h3>' + r.poly + ' = ' + r.bits + '</h3><p>Degree ' + r.degree + ': append ' + r.degree + ' zeros, and the CRC is ' + r.degree + ' bits.</p>'; }
        if (op === 'eff') {
          var lr = nums(a), ds = nums(b); r = E.linkEfficiency({ L: lr[0], R: lr[1], d: ds[0], s: ds[1], W: +c || 1 });
          return '<h3>Efficiency ' + f(r.percent) + '%</h3>' + table(['Quantity', 'Value'], [['Tt = L ÷ B', f(r.tt * 1000) + ' ms'], ['Tp = d ÷ v', f(r.tp * 1000) + ' ms'], ['a = Tp ÷ Tt', f(r.a)], ['Efficiency min(1, W ÷ (1 + 2a))', f(r.efficiency)], ['Throughput', f(r.throughput) + ' bps'], ['Window for 100%', String(r.windowFor100)]]);
        }
        if (op === 'window') {
          r = E.windowSizes(+a); var out = '<h3>' + r.sequenceNumbers + ' sequence numbers (' + r.range + ')</h3>' + table(['Protocol', 'Sender window', 'Receiver window'], [['Go-Back-N', String(r.gbnSender), String(r.gbnReceiver)], ['Selective repeat', String(r.srSender), String(r.srReceiver)]]);
          if (b) out += '<p>For a window of ' + b + ': Go-Back-N needs ' + E.seqBits(+b, 'GBN').bits + ' bits, selective repeat ' + E.seqBits(+b, 'SR').bits + ' bits.</p>';
          return out;
        }
        if (op === 'aloha') {
          var type = /slot/i.test(c) ? 'slotted' : 'pure', bb = nums(b);
          if (bb.length === 3) { var q = E.alohaFrames(bb[0], bb[1], bb[2], type); return '<h3>' + q.perSecond + ' frames per second get through</h3><p>Frame time ' + f(q.frameTime * 1000) + ' ms, G = ' + f(q.G) + ', S = ' + q.S + ' (' + type + ' ALOHA).</p>'; }
          r = E.aloha(+a, type); return '<h3>S = ' + r.S + ' (' + r.percent + '%)</h3><p>' + type + ' ALOHA reaches its maximum ' + r.maxS + ' at G = ' + r.maxAtG + '.</p>';
        }
        var bv = nums(b), o = bv.length >= 2 ? { R: +a, d: bv[0], s: bv[1], L: 512 } : { R: +a, tp: bv[0] };
        r = E.csmacdFrame(o); var out2 = '<h3>Minimum frame ' + f(r.minBits) + ' bits (' + f(r.minBytes) + ' bytes)</h3><p>Tp = ' + f(r.tp * 1e6) + ' μs; minimum frame = 2 × Tp × bandwidth.' + (r.maxDistance ? ' With 512-bit frames the longest distance is ' + f(r.maxDistance) + ' m.' : '') + '</p>';
        if (c) { var k = E.backoff(+c); out2 += '<p>After collision ' + c + ': k from ' + k.range[0] + ' to ' + k.range[1] + ' (' + k.choices + ' choices), longest wait ' + f(k.maxWait) + ' μs, chance two stations pick the same k ' + f(k.sameChoice) + '.</p>'; }
        return out2;
      }, S);
    } });

  lab({ id: 'memorg', name: 'Memory organization lab', group: 'Computer architecture', exams: ['STET', 'TRE'], desc: 'Address and data lines of a chip, building a memory from chips with a decoder, low-order and high-order interleaving, average access time in both models, the hit ratio needed, two-level caches, splitting an address into tag, index and offset, a cache simulator with LRU or FIFO, write-through and write-back times and the cost of a hierarchy.',
    render: function (el) {
      var S = [{ name: 'Lines of a 64K × 8 chip', v: { op: 'chip', a: '64K 8', b: '', c: '' } },
        { name: '2K × 8 from 128 × 8 chips (Mano)', v: { op: 'chips', a: '2K 8', b: '128 8', c: '' } },
        { name: '64K × 16 from 16K × 8 chips', v: { op: 'chips', a: '64K 16', b: '16K 8', c: '' } },
        { name: 'Low-order interleaving, 4 modules', v: { op: 'interleave', a: '13 37 26', b: '4', c: 'low' } },
        { name: 'High-order interleaving, 64 words', v: { op: 'interleave', a: '13 37 50', b: '4 64', c: 'high' } },
        { name: 'Average access time, h = 0.9', v: { op: 'time', a: '0.9 10 100', b: '', c: '' } },
        { name: 'Hit ratio needed for 20 ns', v: { op: 'need', a: '20 10 100', b: '', c: '' } },
        { name: 'Miss penalty of an 8-word block', v: { op: 'penalty', a: '1 0.05 8 10', b: '', c: '' } },
        { name: 'Two-level cache', v: { op: 'amat2', a: '1 0.05 10 0.2 100', b: '', c: '' } },
        { name: 'Direct mapped: address 0x1A2B', v: { op: 'map', a: '0x1A2B', b: '16 2048 16', c: '1' } },
        { name: '4-way: address 1000', v: { op: 'map', a: '1000', b: '16 2048 16', c: '4' } },
        { name: 'Simulate 2-way LRU', v: { op: 'sim', a: '0 8 0 6 8', b: '4 2', c: 'LRU' } },
        { name: 'FIFO, fully associative, 3 lines', v: { op: 'sim', a: '1 2 3 4 1 2 5 1 2 3 4 5', b: '3 3', c: 'FIFO' } },
        { name: 'Write-through and write-back', v: { op: 'write', a: '0.8 0.9 10 100', b: '0.3', c: '' } },
        { name: 'Cost of a two-level memory', v: { op: 'cost', a: '1024 0.1 65536 0.001', b: '', c: '' } }];
      var ops = [['chip', 'Chip lines (A = words and width, e.g. 1K 8)'], ['chips', 'Memory from chips (A = memory words and width, B = chip words and width)'], ['interleave', 'Interleaving (A = addresses, B = modules and, for high-order, total words, C = low or high)'], ['time', 'Average access time (A = h, Tc, Tm)'], ['need', 'Hit ratio needed (A = target time, Tc, Tm)'], ['penalty', 'Miss penalty and AMAT (A = hit time, miss rate, words per block, time per word, optional first-word time)'], ['amat2', 'Two-level cache (A = t1, m1, t2, m2, Tm)'], ['map', 'Address split and mapping (A = address, decimal or 0x hex; B = address bits, cache bytes, block bytes; C = ways: 1 direct, 0 fully associative)'], ['sim', 'Cache simulator (A = block references, B = lines and ways, C = LRU or FIFO)'], ['write', 'Write policies (A = read fraction, h, Tc, Tm; B = fraction of misses with a dirty block)'], ['cost', 'Cost per bit (A = size and cost per bit for each level)']];
      el.innerHTML = shell(select('op', 'Question', ops, 'chip') + '<label class="f">A</label><textarea name="a" rows="2">64K 8</textarea>' + input('b', 'B', '') + input('c', 'C', ''), S,
        'A W × w chip needs log₂ W address lines and w data lines. Chips = (W ÷ chip words) × (w ÷ chip width); decoder inputs = log₂ W − log₂ chip words. Low-order module = A mod m. Simultaneous T = h·Tc + (1 − h)·Tm; hierarchical T = Tc + (1 − h)·Tm. AMAT = hit time + miss rate × miss penalty. Offset = log₂ block, index = log₂ lines (or sets), tag = the rest. K is 1024 and M is 1024 × 1024.');
      function f(x) { return String(+(+x).toPrecision(8)); }
      function two(s) { var p = String(s).trim().split(/[\s,×x*]+/); return [p[0], +p[1]]; }
      wire(el, function () {
        var op = v(el, 'op'), a = v(el, 'a').trim(), b = v(el, 'b').trim(), c = v(el, 'c').trim(), r, n;
        if (op === 'chip') { var p = two(a); r = E.chipLines(p[0], p[1]); return '<h3>' + r.addressLines + ' address lines, ' + r.dataLines + ' data lines</h3><p>Capacity ' + r.capacityBits + ' bits = ' + r.capacityBytes + ' bytes. Address plus data pins: ' + r.pins + '.</p>'; }
        if (op === 'chips') { var m = two(a), ch = two(b); r = E.memChips(m[0], m[1], ch[0], ch[1]); return '<h3>' + r.chips + ' chips: ' + r.rows + ' row' + (r.rows === 1 ? '' : 's') + ' of ' + r.perRow + '</h3>' + table(['Quantity', 'Value'], [['Address lines of the memory', String(r.addressLines)], ['Lines to every chip', String(r.chipAddressLines)], ['Decoder', r.decoderInputs ? r.decoder + ' (' + r.decoderInputs + ' inputs)' : 'none needed'], ['Data lines', String(r.dataLines)]]); }
        if (op === 'interleave') { n = nums(b); var mode = /high/i.test(c) ? 'high' : 'low';
          return table(['Address', 'Module', 'Word in module'], nums(a).map(function (x) { var q = E.interleave(x, n[0], mode, n[1]); return [String(x), String(q.module), String(q.word)]; })) + '<p class="small">' + (mode === 'low' ? 'Low-order: module = address mod ' + n[0] + '.' : 'High-order: module = ⌊address ÷ ' + (n[1] / n[0]) + '⌋.') + ' With low-order interleaving, ' + n[0] + ' consecutive words can be read from the ' + n[0] + ' modules at the same time.</p>'; }
        if (op === 'time') { n = nums(a); var hi = E.cacheTime(n[0], n[1], n[2]), si = E.cacheTime(n[0], n[1], n[2], 'simultaneous');
          return '<h3>Hierarchical ' + f(hi.tavg) + ', simultaneous ' + f(si.tavg) + '</h3>' + table(['Model', 'Formula', 'Average', 'Speed-up over Tm'], [['Hierarchical', 'Tc + (1 − h)·Tm', f(hi.tavg), f(hi.speedup)], ['Simultaneous', 'h·Tc + (1 − h)·Tm', f(si.tavg), f(si.speedup)]]); }
        if (op === 'need') { n = nums(a); var h1 = E.hitRatioFor(n[0], n[1], n[2]), h2 = E.hitRatioFor(n[0], n[1], n[2], 'simultaneous');
          return '<h3>h = ' + f(h1.h) + ' (hierarchical), ' + f(h2.h) + ' (simultaneous)</h3><p>Hierarchical: h = 1 − (T − Tc) ÷ Tm. Simultaneous: h = (Tm − T) ÷ (Tm − Tc).</p>'; }
        if (op === 'penalty') { n = nums(a); r = E.missPenalty(n[0], n[1], n[2], n[3], n[4]); return '<h3>Miss penalty ' + f(r.penalty) + ', AMAT ' + f(r.amat) + '</h3><p>' + (n[4] ? 'Penalty = first word + (b − 1) × time per word.' : 'Penalty = words per block × time per word.') + ' AMAT = hit time + miss rate × penalty.</p>'; }
        if (op === 'amat2') { n = nums(a); r = E.amat2(n[0], n[1], n[2], n[3], n[4]); return '<h3>AMAT ' + f(r.amat) + '</h3>' + table(['Quantity', 'Value'], [['Time of an L1 miss = t2 + m2 × Tm', f(r.l2Time)], ['Global miss rate m1 × m2', f(r.globalMiss)], ['AMAT without the L2', f(r.withoutL2)]]); }
        if (op === 'map') { n = nums(b); r = E.cacheMap(a, { addrBits: n[0], cacheBytes: n[1], blockBytes: n[2], ways: c === '' ? 1 : +c });
          var kind = r.sets === 1 ? 'fully associative' : (r.sets === r.lines ? 'direct mapped' : (r.lines / r.sets) + '-way set associative');
          return '<h3>' + (r.sets === 1 ? 'Any line' : (r.sets === r.lines ? 'Line ' : 'Set ') + r.index) + ', tag ' + r.tag + ', offset ' + r.offset + '</h3>' + table(['Field', 'Bits', 'Value'], [['Tag', String(r.tagBits), String(r.tag)], [r.sets === r.lines ? 'Line' : 'Set', String(r.indexBits), r.indexBits ? String(r.index) : '(none)'], ['Offset', String(r.offsetBits), String(r.offset)]]) + '<p>' + kind + ', ' + r.lines + ' lines, ' + r.sets + ' set' + (r.sets === 1 ? '' : 's') + '. Block number ' + r.block + '. Address: <code>' + r.fields + '</code>.</p>'; }
        if (op === 'sim') { n = nums(b); r = E.cacheSim(a, n[0], n[1] || 1, /fifo/i.test(c) ? 'FIFO' : 'LRU');
          return '<h3>' + r.hits + ' hit' + (r.hits === 1 ? '' : 's') + ', ' + r.misses + ' miss' + (r.misses === 1 ? '' : 'es') + ' (hit ratio ' + f(r.hitRatio) + ')</h3>' + table(['Block', 'Set', 'Result', 'Evicted'], r.trace.map(function (s) { return [String(s.ref), String(s.set), s.hit ? 'hit' : 'miss', s.evicted == null ? '' : String(s.evicted)]; })) + '<p>' + r.sets + ' set' + (r.sets === 1 ? '' : 's') + ' of ' + r.ways + ', ' + r.policy + '. Pattern ' + r.pattern + '; ' + r.compulsory + ' compulsory misses. Final contents: ' + r.final.map(function (x, i) { return 'set ' + i + ' {' + x.join(', ') + '}'; }).join('; ') + '.</p>'; }
        if (op === 'write') { n = nums(a); var wt = E.writeThroughTime(n[0], n[1], n[2], n[3]), wb = E.writeBackTime(n[1], n[2], n[3], +b || 0);
          return '<h3>Write-through ' + f(wt.tavg) + ', write-back ' + f(wb.tavg) + '</h3>' + table(['Policy', 'Working', 'Average'], [['Write-through (each write takes Tm)', 'reads ' + f(wt.read) + ' × ' + n[0] + ' + writes ' + f(wt.write) + ' × ' + f(1 - n[0]), f(wt.tavg)], ['Write-back (dirty blocks written on eviction)', 'Tc + (1 − h) × ' + f(wb.missPenalty), f(wb.tavg)]]); }
        n = nums(a); var lv = []; for (var i = 0; i + 1 < n.length; i += 2) lv.push([n[i], n[i + 1]]); r = E.memCost(lv);
        return '<h3>Average ' + f(r.perBit) + ' per bit</h3><p>Total cost ' + f(r.total) + ' for ' + r.size + ' bits.</p>';
      }, S);
    } });

  lab({ id: 'pipeline', name: 'Pipelining lab', group: 'Computer architecture', exams: ['STET', 'TRE'], desc: 'Pipeline time and speed-up for equal or unequal stages, the space-time diagram, stall cycles, CPI with hazards and branch penalties, RAW, WAR and WAW hazards in a code sequence, Amdahl’s law, 8086 physical addresses and CPU time and MIPS.',
    render: function (el) {
      var S = [{ name: '4 stages of 10 ns, 100 instructions', v: { op: 'perf', a: '4 100 10', b: '', c: '' } },
        { name: '5 stages, 10 instructions', v: { op: 'perf', a: '5 10 1', b: '', c: '' } },
        { name: 'Unequal stages 5 8 6 7 ns, latch 1 ns', v: { op: 'perf', a: '100', b: '5 8 6 7', c: '1' } },
        { name: 'Stages 150 120 160 140 110 ps, latch 10', v: { op: 'perf', a: '1000', b: '150 120 160 140 110', c: '10' } },
        { name: 'Space-time diagram, k = 5, n = 4', v: { op: 'spacetime', a: '5 4', b: '', c: '' } },
        { name: '4 stall cycles, cycle 2 ns', v: { op: 'stall', a: '5 10 4 2', b: '', c: '' } },
        { name: 'CPI: 20% branches, 3-cycle penalty', v: { op: 'cpi', a: '1 5', b: '0.2 3', c: '' } },
        { name: 'CPI: loads 12.5% (1), branches 10% (2)', v: { op: 'cpi', a: '1 5', b: '0.125 1 0.1 2', c: '' } },
        { name: 'Branch prediction 60% right', v: { op: 'branch', a: '0.2 0.6 3', b: '', c: '' } },
        { name: 'Hazards in four instructions', v: { op: 'hazards', a: 'ADD R1, R2, R3; SUB R4, R1, R5; AND R6, R1, R7; OR R1, R8, R9', b: '3', c: '' } },
        { name: 'Load, add, store', v: { op: 'hazards', a: 'LW R1, 0(R2); ADD R3, R1, R4; SW R3, 4(R2)', b: '3', c: '' } },
        { name: 'Amdahl: 90% parallel on 10 cores', v: { op: 'amdahl', a: '0.9 10', b: '', c: '' } },
        { name: 'Parallel part needed for speed-up 5 on 10', v: { op: 'fraction', a: '5 10', b: '', c: '' } },
        { name: '8086: 1000H:2345H', v: { op: 'phys', a: '1000', b: '2345', c: '' } },
        { name: 'CPU time: 10⁶ instructions, CPI 2, 500 MHz', v: { op: 'cpu', a: '1000000 2 500', b: '', c: '' } }];
      var ops = [['perf', 'Pipeline performance (A = k, n, stage delay; or A = n, B = unequal stage delays, C = latch delay)'], ['spacetime', 'Space-time diagram (A = k, n)'], ['stall', 'Time with stalls (A = k, n, stall cycles, cycle time)'], ['cpi', 'CPI with hazards (A = base CPI, k; B = pairs of fraction and penalty)'], ['branch', 'Branch prediction (A = branch fraction, prediction accuracy, penalty, optional base CPI)'], ['hazards', 'Find hazards (A = instructions separated by ;, B = how far back to look)'], ['amdahl', 'Amdahl’s law (A = parallel fraction, processors)'], ['fraction', 'Parallel part needed (A = target speed-up, processors)'], ['phys', '8086 physical address (A = segment in hex, B = offset in hex)'], ['cpu', 'CPU time and MIPS (A = instructions, CPI, clock in MHz)']];
      el.innerHTML = shell(select('op', 'Question', ops, 'perf') + '<label class="f">A</label><textarea name="a" rows="2">4 100 10</textarea>' + input('b', 'B', '') + input('c', 'C', ''), S,
        'Pipelined time = (k + n − 1) × cycle. Non-pipelined time = n × (sum of stage delays). Speed-up S = non-pipelined ÷ pipelined; it tends to k for equal stages and no latch. Efficiency = S ÷ k. With unequal stages, cycle = slowest stage + latch delay. CPI with stalls = base CPI + Σ (fraction × penalty). Amdahl: S = 1 ÷ ((1 − f) + f ÷ p). 8086 physical address = segment × 10H + offset.');
      function f(x) { return String(+(+x).toPrecision(8)); }
      wire(el, function () {
        var op = v(el, 'op'), a = v(el, 'a').trim(), b = v(el, 'b').trim(), c = v(el, 'c').trim(), r, n;
        if (op === 'perf') { n = nums(a);
          r = b ? E.pipePerf({ delays: nums(b), latch: +c || 0, n: n[0] }) : E.pipePerf({ k: n[0], n: n[1], tp: n[2] });
          return '<h3>Speed-up ' + f(r.speedup) + ' (pipelined ' + f(r.pipelined) + ' vs ' + f(r.nonPipelined) + ')</h3>' + table(['Quantity', 'Value'], [['Stages k', String(r.k)], ['Instructions n', String(r.n)], ['Clock cycle', f(r.cycle)], ['Cycles k + n − 1', String(r.cycles)], ['Pipelined time', f(r.pipelined)], ['Non-pipelined time', f(r.nonPipelined)], ['Efficiency S ÷ k', f(r.efficiency)], ['Throughput (instructions per time unit)', f(r.throughput)], ['Latency of one instruction', f(r.latency)], ['Maximum speed-up (n very large)', f(r.maxSpeedup)]]); }
        if (op === 'spacetime') { n = nums(a); r = E.spaceTime(n[0], n[1]); var head = ['Stage']; for (var i = 1; i <= r.cycles; i++) head.push('c' + i);
          return '<h3>' + r.cycles + ' cycles: k + n − 1 = ' + n[0] + ' + ' + n[1] + ' − 1</h3>' + table(head, r.grid.map(function (row, s) { return ['S' + (s + 1)].concat(row.map(function (x) { return x ? 'I' + x : ''; })); })) + '<p>I1 finishes in cycle ' + r.firstOut + '; after that one instruction finishes every cycle (cycles ' + r.completes.join(', ') + ').</p>'; }
        if (op === 'stall') { n = nums(a); r = E.pipeStall(n[0], n[1], n[2], n[3]); return '<h3>' + r.cycles + ' cycles, time ' + f(r.time) + '</h3><p>Cycles = k + n − 1 + stalls = ' + n[0] + ' + ' + n[1] + ' − 1 + ' + n[2] + '. Without stalls: ' + r.ideal + ' cycles.</p>'; }
        if (op === 'cpi') { n = nums(a); var m = nums(b), pr = []; for (var j = 0; j + 1 < m.length; j += 2) pr.push([m[j], m[j + 1]]); r = E.pipeCpi(n[0], pr, n[1]);
          return '<h3>CPI ' + f(r.cpi) + ', speed-up ' + f(r.speedup) + '</h3>' + table(['Cause', 'Fraction × penalty'], pr.map(function (p) { return [p[0] + ' × ' + p[1], f(p[0] * p[1])]; }).concat([['Stall CPI', f(r.stallCpi)]])) + '<p>Speed-up over an unpipelined machine = k ÷ CPI = ' + n[1] + ' ÷ ' + f(r.cpi) + ' (ideal ' + f(r.idealSpeedup) + ').</p>'; }
        if (op === 'branch') { n = nums(a); r = E.branchCpi(n[0], n[1], n[2], n.length > 3 ? n[3] : 1); return '<h3>CPI ' + f(r.cpi) + '</h3><p>Extra cycles per instruction = branch fraction × (1 − accuracy) × penalty = ' + f(r.extra) + '. The machine is ' + f(r.slowdown) + ' times slower than with no branch penalty.</p>'; }
        if (op === 'hazards') { r = E.hazards(a, +b || 3);
          return '<h3>' + r.raw + ' RAW, ' + r.war + ' WAR, ' + r.waw + ' WAW</h3>' + table(['#', 'Instruction', 'Writes', 'Reads'], r.instructions.map(function (x) { return ['I' + x.i, esc(x.text), x.dst || '—', x.src.join(', ') || '—']; })) + (r.hazards.length ? table(['Type', 'Register', 'Between'], r.hazards.map(function (h) { return [h.type, h.reg, 'I' + h.from + ' → I' + h.to]; })) : '<p>No hazards in this window.</p>') + '<p class="small">RAW: a later instruction reads what an earlier one writes (a true dependence). WAR and WAW are name dependences, removed by register renaming. Stores and branches write no register.</p>'; }
        if (op === 'amdahl') { n = nums(a); r = E.amdahl(n[0], n[1]); return '<h3>Speed-up ' + f(r.speedup) + '</h3><p>S = 1 ÷ ((1 − ' + n[0] + ') + ' + n[0] + ' ÷ ' + n[1] + '). Efficiency S ÷ p = ' + f(r.efficiency) + '. Even with unlimited processors the speed-up cannot pass 1 ÷ (1 − f) = ' + f(r.limit) + '.</p>'; }
        if (op === 'fraction') { n = nums(a); r = E.amdahlFraction(n[0], n[1]); return '<h3>f = ' + f(r.f) + ' (' + f(r.percent) + '% must run in parallel)</h3><p>From S = 1 ÷ ((1 − f) + f ÷ p): f = (1 − 1 ÷ S) ÷ (1 − 1 ÷ p).</p>'; }
        if (op === 'phys') { r = E.phys8086(a, b); return '<h3>Physical address ' + r.physical + 'H</h3><p>Segment × 10H = ' + r.segmentBase + 'H; add the offset. Decimal ' + r.decimal + '. This segment covers ' + r.segmentBase + 'H to ' + r.segmentEnd + 'H (64 KB). Addresses wrap round at 1 MB.</p>'; }
        n = nums(a); r = E.cpuPerf(n[0], n[1], n[2]);
        return '<h3>CPU time ' + f(r.ms) + ' ms, ' + f(r.mips) + ' MIPS</h3><p>Cycles = instructions × CPI = ' + r.cycles + '. Time = cycles ÷ clock rate. MIPS = clock in MHz ÷ CPI.</p>';
      }, S);
    } });

  lab({ id: 'complexity', name: 'Complexity lab', group: 'Algorithms', exams: ['STET', 'TRE'], desc: 'Count loop iterations, put functions in order of growth, compare two functions, find c and n₀ for Big-O or Omega, apply the Master theorem, work out a recurrence level by level, and find running times, the largest input for a time limit and crossover points.',
    render: function (el) {
      var S = [{ name: 'Doubling loop, n = 16', v: { op: 'loops', a: 'i=1; i<=n; i*=2', b: '16', c: '' } },
        { name: 'Dependent nested loop, n = 10', v: { op: 'loops', a: 'i=1; i<=n; i++ | j=1; j<=i; j++', b: '10', c: '' } },
        { name: 'Linear outer, doubling inner, n = 8', v: { op: 'loops', a: 'i=1; i<=n; i++ | j=1; j<=n; j*=2', b: '8', c: '' } },
        { name: 'Order seven functions', v: { op: 'order', a: 'n^3, 2^n, n log n, sqrt n, n!, log n, n^2', b: '', c: '' } },
        { name: 'Compare n log n with n^1.1', v: { op: 'compare', a: 'n log n', b: 'n^1.1', c: '' } },
        { name: 'n₀ for 3n + 2 ≤ 4n', v: { op: 'n0', a: '2 3', b: '4', c: '1' } },
        { name: 'n₀ for 10n² + 4n + 2 ≤ 11n²', v: { op: 'n0', a: '2 4 10', b: '11', c: '2' } },
        { name: 'Master: merge sort 2T(n/2) + n', v: { op: 'master', a: '2 2 1', b: '', c: '' } },
        { name: 'Master: Strassen 7T(n/2) + n²', v: { op: 'master', a: '7 2 2', b: '', c: '' } },
        { name: 'Master: 2T(n/2) + n log n (extended)', v: { op: 'master', a: '2 2 1 1', b: '', c: '' } },
        { name: 'Tree levels of 8T(n/2) + n², n = 8', v: { op: 'recurrence', a: 'div 8 2', b: 'n^2', c: '8 1' } },
        { name: 'Tower of Hanoi 2T(n − 1) + 1, n = 10', v: { op: 'recurrence', a: 'sub 2 1', b: '1', c: '10 1' } },
        { name: 'Largest n in 1 s for 2ⁿ', v: { op: 'maxn', a: '2^n', b: '1', c: '100000000' } },
        { name: 'n log n sort of a million items', v: { op: 'runtime', a: 'n log n', b: '1000000', c: '100000000' } },
        { name: 'Crossover 8n² vs 64 n log n', v: { op: 'crossover', a: '8n^2', b: '64 n log n', c: '' } },
        { name: 'Linear search, 100 items', v: { op: 'linear', a: '100 1', b: '', c: '' } },
        { name: 'Doubling array, 17 insertions', v: { op: 'amortized', a: '17 2', b: '', c: '' } }];
      var ops = [['loops', 'Count loop iterations (A = loop headers separated by |, B = n)'], ['order', 'Order functions by growth (A = functions separated by commas)'], ['compare', 'Compare two functions (A = f(n), B = g(n))'], ['n0', 'Find n₀ (A = coefficients of f from constant upwards, B = c, C = power of n in g, add “omega” for a lower bound)'], ['master', 'Master theorem (A = a, b, k and optional p for f(n) = nᵏ logᵖ n)'], ['recurrence', 'Evaluate a recurrence (A = “div a b” or “sub a d”, B = f(n), C = n and T(base))'], ['maxn', 'Largest n in a time limit (A = steps f(n), B = seconds, C = steps per second)'], ['runtime', 'Running time (A = steps f(n), B = n, C = steps per second)'], ['crossover', 'Crossover point (A = f(n), B = g(n), C = search limit): first n from which f stays above g'], ['linear', 'Linear search cases (A = n, probability the key is present)'], ['amortized', 'Growing array (A = insertions, growth factor)']];
      el.innerHTML = shell(select('op', 'Question', ops, 'loops') + '<label class="f">A</label><textarea name="a" rows="2">i=1; i<=n; i*=2</textarea>' + input('b', 'B', '16') + input('c', 'C', ''), S,
        'Functions use n, + − * / ^, log (base 2), ln, sqrt, floor, ceil and n! (for example 3n^2 + 5n, n log n, 2^n). Loop headers are written as in C, such as i=1; i<=n; i*=2. A loop that adds a constant runs about n times; one that multiplies or divides runs about log n times; nested loops multiply. Master theorem: compare f(n) with n^(log_b a).');
      function f(x) { return String(+(+x).toPrecision(8)); }
      wire(el, function () {
        var op = v(el, 'op'), a = v(el, 'a').trim(), b = v(el, 'b').trim(), c = v(el, 'c').trim(), r, n;
        if (op === 'loops') { var hs = a.split('|').map(function (h) { return h.trim(); }).filter(Boolean); r = E.loopCount.apply(null, [+b].concat(hs));
          return '<h3>The innermost statement runs ' + r.count + ' times</h3>' + table(['Loop', 'Header', 'Runs (total)'], hs.map(function (h, i) { return [String(i + 1), esc(h), String(r.perLoop[i])]; })) + '<p class="small">Each row counts how many times that loop’s body runs in total, for n = ' + esc(b) + '.</p>'; }
        if (op === 'order') { r = E.growthRank(a); return '<h3>' + esc(r.text) + '</h3><p>Slowest-growing on the left. “=” means the two grow at the same rate (Θ of each other).</p>'; }
        if (op === 'compare') { r = E.growthCompare(a, b); return '<h3>' + esc(r.relation) + '</h3><p>f(n) = ' + esc(a) + ', g(n) = ' + esc(b) + '. ' + (r.cmp < 0 ? 'f grows strictly slower than g.' : r.cmp > 0 ? 'f grows strictly faster than g.' : 'f and g grow at the same rate.') + '</p>'; }
        if (op === 'n0') { var kk = c.split(/\s+/); r = E.findN0(nums(a), +b, +kk[0], /omega/i.test(c) ? 'omega' : undefined);
          return r.holds ? '<h3>n₀ = ' + r.n0 + '</h3><p>The inequality ' + (/omega/i.test(c) ? 'f(n) ≥ ' : 'f(n) ≤ ') + b + '·n^' + kk[0] + ' holds for every n ≥ ' + r.n0 + '.</p>' : '<h3>No n₀ for c = ' + esc(b) + '</h3><p>' + esc(r.note || 'The bound fails for large n with this c.') + '</p>'; }
        if (op === 'master') { n = nums(a); r = E.master(n[0], n[1], n[2], n[3] || 0);
          return '<h3>' + esc(r.result) + ' (Case ' + r.caseNo + (r.basic ? '' : ', extended form') + ')</h3>' + table(['Quantity', 'Value'], [['a, b', n[0] + ', ' + n[1]], ['n^(log_b a)', esc(r.nE) + ' (log_b a = ' + f(r.e) + ')'], ['f(n)', esc(r.f)], ['Comparison', r.caseNo === 1 ? 'f(n) is polynomially smaller: leaves win' : r.caseNo === 2 ? 'f(n) matches n^(log_b a) up to log factors: multiply by log n' : 'f(n) is polynomially larger: root wins']]) + (r.basic ? '' : '<p class="small">The basic three-case theorem does not cover this f(n); the extended Case 2 (or its variants) does.</p>'); }
        if (op === 'recurrence') { var p = a.split(/\s+/), cn = nums(c), o = p[0] === 'sub' ? { form: 'sub', a: +p[1], d: +p[2], f: b || '0', base: cn.length > 1 ? cn[1] : 1, n: cn[0] } : { form: 'div', a: +p[1], b: +p[2], f: b || '0', base: cn.length > 1 ? cn[1] : 1, n: cn[0] };
          r = E.recEval(o);
          return '<h3>T(' + cn[0] + ') = ' + f(r.value) + '</h3>' + (r.levels ? table(['Level', 'Nodes', 'Size', 'Cost each', 'Level total'], r.levels.map(function (l) { return [l.leaves ? 'leaves' : String(l.depth), String(l.nodes), f(l.size), f(l.each), f(l.total)]; })) + '<p>The total is the sum of the level totals. Tree height (levels above the leaves): ' + r.height + '.</p>' : '<p>Worked out by repeating T(n) = ' + p[1] + '·T(n − ' + p[2] + ') + f(n) down to the base value.</p>'); }
        if (op === 'maxn') { r = E.maxN(a, +b, +c || 1e8); return '<h3>Largest n = ' + r.n + '</h3><p>' + esc(a) + ' at n = ' + r.n + ' needs ' + f(r.ops) + ' steps; at n = ' + (r.n + 1) + ' it needs ' + f(r.next) + ', more than ' + f(+b * (+c || 1e8)) + ' allowed.</p>'; }
        if (op === 'runtime') { r = E.runTime(a, +b, +c || 1e8); return '<h3>' + f(r.seconds) + ' seconds</h3><p>' + f(r.ops) + ' steps ÷ ' + f(+c || 1e8) + ' steps per second. That is about ' + f(r.seconds / 3600) + ' hours.</p>'; }
        if (op === 'crossover') { r = E.crossover(a, b, +c || undefined); return r.n0 === null ? '<h3>No crossover found</h3><p>' + esc(a) + ' does not stay above ' + esc(b) + ' within the search limit. Try swapping A and B.</p>' : '<h3>From n = ' + r.n0 + ', ' + esc(a) + ' stays above ' + esc(b) + '</h3><p>At n = ' + r.lastNotGreater + ' it is still not larger.</p>'; }
        if (op === 'linear') { n = nums(a); r = E.linearAvg(n[0], n.length > 1 ? n[1] : 1); return '<h3>Average ' + f(r.average) + ' comparisons</h3>' + table(['Case', 'Comparisons'], [['Best (key first)', String(r.best)], ['Worst (key last or absent)', String(r.worst)], ['Average if found', f(r.successful)], ['If not found', String(r.unsuccessful)], ['Overall average', f(r.average)]]); }
        n = nums(a); r = E.dynArray(n[0], n[1] || 2);
        return '<h3>Amortized cost ' + f(r.amortized) + ' per insertion</h3><p>' + n[0] + ' writes plus ' + r.copies + ' copies = ' + r.total + '. The array grew ' + r.resizes + ' times (when full at sizes ' + r.at.join(', ') + ') and now has capacity ' + r.capacity + '.</p>';
      }, S);
    } });

  /* ---------- 7. Disk scheduling ---------- */
  lab({ id: 'disk', name: 'Disk scheduling simulator', group: 'Operating systems', exams: ['STET', 'TRE'], desc: 'FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK with service order and total head movement.',
    render: function (el) {
      var S = [{ name: 'Galvin queue, head 53', v: { reqs: '98 183 37 122 14 124 65 67', head: '53', size: '200', algo: 'SSTF', dir: 'up' } }, { name: 'Same queue, SCAN ↑', v: { reqs: '98 183 37 122 14 124 65 67', head: '53', size: '200', algo: 'SCAN', dir: 'up' } }];
      el.innerHTML = shell(input('reqs', 'Request queue', '98 183 37 122 14 124 65 67') + input('head', 'Initial head position', '53', 'number') + input('size', 'Number of cylinders (0 … n−1)', '200', 'number') +
        select('algo', 'Algorithm', [['FCFS', 'FCFS'], ['SSTF', 'SSTF'], ['SCAN', 'SCAN (elevator)'], ['CSCAN', 'C-SCAN'], ['LOOK', 'LOOK'], ['CLOOK', 'C-LOOK']], 'SSTF') + select('dir', 'Initial direction', [['up', 'Towards higher cylinders'], ['down', 'Towards lower cylinders']], 'up') +
        '<label class="f"><input type="checkbox" name="jump" checked> Count the return jump of C-SCAN / C-LOOK in total movement</label>', S,
        'Total head movement = sum of |next − current| over the service order. SCAN goes to the last cylinder before reversing; LOOK reverses at the last request. C-SCAN/C-LOOK return to the other end without serving; whether that return jump is counted differs between textbooks — the exam question usually says. Both totals are shown.');
      wire(el, function () {
        var r = E.disk(nums(v(el, 'reqs')), +v(el, 'head'), v(el, 'algo'), { size: +v(el, 'size'), dir: v(el, 'dir'), countJump: el.querySelector('[name=jump]').checked });
        return '<h3>Service order</h3><p>' + r.path.join(' → ') + '</p>' + table(['Move', 'Distance'], r.moves.map(function (m) { return [m.from + ' → ' + m.to + (m.jump ? ' (return jump)' : ''), m.d]; })) +
          '<p style="font-size:1.1em"><strong>Total head movement = ' + r.total + ' cylinders</strong>' + (r.jumpDistance ? ' (without the return jump: ' + (el.querySelector('[name=jump]').checked ? r.total - r.jumpDistance : r.total) + '; with it: ' + (el.querySelector('[name=jump]').checked ? r.total : r.total + r.jumpDistance) + ')' : '') + '</p>';
      }, S);
    } });

  /* ---------- 8. Attribute closure / candidate keys / normal form ---------- */
  lab({ id: 'fd', name: 'Closure, candidate key & normal-form lab', group: 'DBMS', exams: ['STET', 'TRE'], desc: 'Attribute closure, all candidate keys, prime attributes, minimal cover, highest normal form and BCNF decomposition — every step shown.',
    render: function (el, query) {
      var S = [{ name: 'R(ABCDEF) classic', v: { R: 'ABCDEF', fds: 'AB->C, C->D, D->E, E->F', x: 'AB' } }, { name: 'Many keys: R(ABCD)', v: { R: 'ABCD', fds: 'A->B, B->C, C->D, D->A', x: 'A' } }, { name: 'Two keys: R(ABCDE)', v: { R: 'ABCDE', fds: 'AB->C, C->D, D->B, D->E', x: 'AD' } }, { name: '3NF not BCNF', v: { R: 'ABC', fds: 'AB->C, C->B', x: 'C' } }, { name: 'Student-course (2NF violation)', v: { R: 'SCNGT', fds: 'S->N, C->T, SC->G', x: 'SC' } }];
      var pre = query && query.preset && S.filter(function (s) { return s.name === query.preset; })[0];
      el.innerHTML = shell(input('R', 'Relation attributes (single letters)', pre ? pre.v.R : 'ABCDEF') + '<label class="f" for="lab-fds">Functional dependencies</label><textarea id="lab-fds" name="fds" rows="3">' + esc(pre ? pre.v.fds : 'AB->C, C->D, D->E, E->F') + '</textarea>' + input('x', 'Find the closure of', pre ? pre.v.x : 'AB'), S,
        'Closure X⁺: start with X; whenever the left side of an FD is inside X⁺, add its right side; stop when nothing changes. Candidate keys: attributes that never appear on a right side must be in every key; attributes that appear only on right sides are in no key; try the remaining attributes in increasing size and keep only minimal sets whose closure is all of R.');
      wire(el, function () {
        var R = v(el, 'R').replace(/[^A-Z]/g, ''), fds = E.parseFDs(v(el, 'fds'));
        if (!R) throw new Error('Enter the attributes of R, e.g. ABCDE.');
        fds.forEach(function (f) { (f.l + f.r).split('').forEach(function (a) { if (R.indexOf(a) < 0) throw new Error('Attribute ' + a + ' in an FD is not in R.'); }); });
        var X = v(el, 'x').replace(/[^A-Z]/g, ''), cl = E.closure(X, fds), ck = E.candidateKeys(R, fds), nf = E.normalForm(R, fds), mc = E.minimalCover(fds), bc = E.bcnfDecompose(R, fds);
        return '<h3>1 · Closure of ' + esc(X) + '</h3><ol class="lab-steps">' + cl.steps.map(function (s) { return '<li>' + esc(s.note) + '</li>'; }).join('') + '</ol><p><strong>' + esc(X) + '⁺ = {' + cl.closure + '}</strong> → ' + (cl.closure.length === R.length ? esc(X) + ' is a superkey.' : 'not a superkey (missing ' + R.split('').filter(function (a) { return cl.closure.indexOf(a) < 0; }).join('') + ').') + '</p>' +
          '<h3>2 · Candidate keys</h3><ul><li>Never on a right side (must be in every key): <strong>' + (ck.must || '—') + '</strong></li><li>Only on right sides (in no key): <strong>' + (ck.never || '—') + '</strong></li><li>To be tested: <strong>' + (ck.middle || '—') + '</strong></li></ul>' +
          table(['Tried', 'Closure', 'Key?'], ck.tried.map(function (t) { return [t.set, '{' + t.closure + '}', t.key ? '<strong>yes</strong>' : 'no']; })) +
          '<p><strong>Candidate keys: ' + ck.keys.join(', ') + '</strong> · Prime attributes: ' + (ck.prime || '—') + ' · Non-prime: ' + (ck.nonPrime || '—') + '</p><p class="small muted">Supersets of a key found earlier are skipped because they cannot be minimal.</p>' +
          '<h3>3 · Highest normal form: ' + nf.nf + '</h3>' + ['2NF', '3NF', 'BCNF'].map(function (k) { return '<p class="small"><strong>' + k + ' violations:</strong> ' + (nf.violations[k].length ? nf.violations[k].map(esc).join('; ') : 'none') + '</p>'; }).join('') +
          '<h3>4 · Minimal (canonical) cover</h3><ol class="lab-steps">' + mc.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
          '<h3>5 · BCNF decomposition</h3><ol class="lab-steps">' + bc.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol><p>Result: ' + bc.relations.map(function (r) { return 'R(' + r + ')'; }).join(', ') + ' — lossless; dependency preserving: ' + (E.preserves(bc.relations, fds).all ? 'yes' : '<strong>no</strong>') + '</p>';
      }, S);
    } });

  /* ---------- 9. Lossless join & dependency preservation ---------- */
  lab({ id: 'decomp', name: 'Decomposition checker', group: 'DBMS', exams: ['STET', 'TRE'], desc: 'Is a decomposition lossless? Is it dependency preserving?',
    render: function (el) {
      var S = [{ name: 'Lossless & preserving', v: { fds: 'A->B, B->C', parts: 'AB, BC' } }, { name: 'Lossy', v: { fds: 'A->B, C->D', parts: 'AB, CD' } }, { name: 'Lossless, not preserving', v: { fds: 'AB->C, C->B', parts: 'AC, BC' } }];
      el.innerHTML = shell('<label class="f">Functional dependencies</label><textarea name="fds" rows="2">A->B, B->C</textarea>' + input('parts', 'Decomposition (comma separated, two relations for the lossless test)', 'AB, BC'), S,
        'Binary lossless-join test: R1 ⋈ R2 is lossless if (R1 ∩ R2) → R1 or (R1 ∩ R2) → R2, i.e. the common attributes are a key of one side. Dependency preservation: each FD must be derivable from FDs that lie inside single relations (tested with the restricted-closure algorithm).');
      wire(el, function () {
        var fds = E.parseFDs(v(el, 'fds')), parts = v(el, 'parts').split(/[,;]+/).map(function (s) { return s.replace(/[^A-Z]/g, ''); }).filter(Boolean);
        if (parts.length < 2) throw new Error('Give at least two relations.');
        var out = '';
        if (parts.length === 2) { var l = E.losslessBinary(parts[0], parts[1], fds); out += '<h3>Lossless join?</h3><p>R1 ∩ R2 = {' + (l.common || '∅') + '}. ' + esc(l.reason) + '</p><p><strong>' + (l.lossless ? 'Lossless' : 'Lossy') + '</strong></p>'; }
        else out += '<p class="small muted">Lossless test here handles two relations; for more, decompose one pair at a time.</p>';
        var p = E.preserves(parts, fds);
        return out + '<h3>Dependency preserving?</h3>' + table(['FD', 'Derived from the parts?'], p.detail.map(function (d) { return [d.fd, d.preserved ? 'yes' : '<strong>no</strong>']; })) + '<p><strong>' + (p.all ? 'Dependency preserving' : 'Not dependency preserving') + '</strong></p>';
      }, S);
    } });

  /* ---------- 9c. ER design lab (DB.1, DB.2) ---------- */
  lab({ id: 'er', name: 'ER design lab', group: 'DBMS', exams: ['STET', 'TRE'], desc: 'Type an ER design and get every table with its primary and foreign keys and the mapping rule used; count the smallest and largest relationship pairs; check a specialisation mapping; put SQL commands in DDL, DML, DQL, DCL or TCL.',
    render: function (el) {
      var D1 = 'entity Employee: eid*, name(first last), {phone}, [age], dob, salary\nentity Department: dno*, dname\nweak Dependent of Employee: depname*, relation\nentity Project: pno*, pname\nrel WorksIn: Employee! N:1 Department!\nrel Manages: Employee 1:1 Department!; since\nrel WorksOn: Employee M:N Project; hours\nrel DepOf: Employee 1:N Dependent!',
        D2 = 'entity Person: pid*, name\nentity Passport: pno*, issued\nrel Holds: Person! 1:1 Passport!',
        D3 = 'entity Supplier: sid*, sname\nentity Part: pid*, pname\nentity Project: jid*, jname\nrel Supplies: Supplier, Part, Project; qty\nentity Emp: eid*, name\nrel Supervises: Emp 1:N Emp';
      var S = [{ name: 'Company design (Example 11.1)', v: { er: D1, m: '4', n: '10', card: '1:N', ta: 'no', tb: 'yes', k: '3', tot: 'yes', dis: 'yes', meth: 'super+sub', sql: 'TRUNCATE TABLE result_2026\nDELETE FROM result_2026\nGRANT SELECT ON student TO clerk\nSAVEPOINT s1' } },
        { name: 'Merged 1:1, M:N pairs, overlapping specialisation', v: { er: D2, m: '3', n: '5', card: 'M:N', ta: 'yes', tb: 'yes', k: '2', tot: 'no', dis: 'no', meth: 'single-type', sql: 'CREATE TABLE audit (id INT)\nSELECT * FROM student\nCOMMIT' } },
        { name: 'Ternary and recursive relationships, impossible 1:1', v: { er: D3, m: '6', n: '4', card: '1:1', ta: 'yes', tb: 'no', k: '2', tot: 'no', dis: 'no', meth: 'single-flags', sql: 'ALTER TABLE emp ADD email VARCHAR(40)\nUPDATE emp SET salary = salary * 1.1\nREVOKE INSERT ON emp FROM clerk\nROLLBACK' } }];
      var yn = [['no', 'partial'], ['yes', 'total']];
      el.innerHTML = shell('<label class="f" for="lab-er">ER design, one line each: <code>entity Name: key*, attr, comp(part part), {multivalued}, [derived]</code>, <code>weak Name of Owner: partialkey*, attr</code>, <code>rel Name: A 1:N B; attributes</code> (add ! after an entity name for total participation; list three entities for a ternary relationship)</label><textarea id="lab-er" name="er" rows="8">' + esc(D1) + '</textarea>' +
        '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">' + input('m', 'Pairs: entities in A (m)', '4', 'number') + input('n', 'Entities in B (n)', '10', 'number') + select('card', 'Cardinality A : B', [['1:1', '1:1'], ['1:N', '1:N'], ['N:1', 'N:1'], ['M:N', 'M:N']], '1:N') + select('ta', 'A participation', yn, 'no') + select('tb', 'B participation', yn, 'yes') + '</div>' +
        '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">' + input('k', 'Specialisation: number of subclasses', '3', 'number') + select('tot', 'Completeness', yn, 'yes') + select('dis', 'Disjointness', [['yes', 'disjoint'], ['no', 'overlapping']], 'yes') + select('meth', 'Mapping', [['super+sub', 'superclass table + subclass tables'], ['sub-only', 'subclass tables only'], ['single-type', 'one table, one type column'], ['single-flags', 'one table, a flag per subclass']], 'super+sub') + '</div>' +
        '<label class="f" for="lab-sql">SQL statements to classify, one per line</label><textarea id="lab-sql" name="sql" rows="4">TRUNCATE TABLE result_2026\nDELETE FROM result_2026\nGRANT SELECT ON student TO clerk\nSAVEPOINT s1</textarea>', S,
        'Mapping rules: strong entity → table (composite stored as parts, derived left out); weak entity → table with owner key + partial key; multivalued attribute → own table; 1:N → foreign key in the N side; 1:1 → foreign key in the total side (merge if both total); M:N and n-ary → own table with all keys. Pairs: 1:1 max = min(m, n); 1:N max = n; M:N max = m × n; the minimum comes from total participation.');
      wire(el, function () {
        var r = E.erToTables(v(el, 'er')), out = '<h3>' + r.count + ' table' + (r.count === 1 ? '' : 's') + '</h3>';
        out += table(['Table', 'Columns (primary key in bold)', 'Foreign keys'], r.tables.map(function (T) {
          return [esc(T.name), T.cols.map(function (c) { return T.pk.indexOf(c) >= 0 ? '<strong><u>' + esc(c) + '</u></strong>' : esc(c); }).join(', '), T.fk.length ? T.fk.map(function (f) { return esc(f.cols.join(', ')) + ' → ' + esc(f.ref); }).join('; ') : '—'];
        }));
        out += '<ol class="small">' + r.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>';
        var p = E.erPairs(v(el, 'm'), v(el, 'n'), v(el, 'card'), v(el, 'ta') === 'yes', v(el, 'tb') === 'yes');
        out += '<h3>Relationship pairs</h3><p>' + (p.feasible ? 'Smallest <strong>' + p.min + '</strong>, largest <strong>' + p.max + '</strong>.' : '<strong>Impossible</strong>: ' + esc(p.reason) + ' (largest possible is ' + p.max + ').') + '</p>';
        var sp = E.specMap(v(el, 'k'), v(el, 'tot') === 'yes', v(el, 'dis') === 'yes', v(el, 'meth'));
        out += '<h3>Specialisation mapping</h3><p><strong>' + sp.tables + ' table' + (sp.tables === 1 ? '' : 's') + '</strong>, ' + (sp.valid ? 'allowed' : '<strong>not allowed</strong>') + '. ' + esc(sp.note) + '</p>';
        var lines = v(el, 'sql').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
        if (lines.length) out += '<h3>SQL sub-languages</h3>' + table(['Statement', 'Group', 'Note'], lines.map(function (s) {
          try { var k = E.sqlKind(s); return ['<code>' + esc(s) + '</code>', '<strong>' + k.kind + '</strong>', esc(k.meaning) + (k.autoCommit ? '; commits by itself in Oracle and MySQL' : '')]; } catch (e) { return ['<code>' + esc(s) + '</code>', '?', esc(e.message)]; }
        }));
        return out;
      }, S);
    } });

  /* ---------- 9d. Relational algebra lab (DB.3) ---------- */
  lab({ id: 'relalg', name: 'Relational algebra lab', group: 'DBMS', exams: ['STET', 'TRE'], desc: 'Run relational algebra queries (σ, π, ρ, ∪, ∩, −, ×, joins, outer joins, ÷) on a small database and see the result, its degree and cardinality and each step; count super keys; get result-size bounds; trace CASCADE, SET NULL and RESTRICT.',
    render: function (el) {
      var DB = 'Student(roll, name, dept)\n1, Asha, CS\n2, Ravi, EE\n3, Meena, CS\n4, Kunal, ME\n5, Neha, CS\n\nCourse(cid, title, dept)\nC1, DBMS, CS\nC2, OS, CS\nE1, Circuits, EE\nM1, Thermo, ME\n\nEnrol(roll, cid)\n1, C1\n1, C2\n2, E1\n3, C1\n3, C2\n4, C1',
        EMP = '1, NULL\n2, 1\n3, 1\n4, 2\n5, 4\n6, 3';
      var S = [{ name: 'CS students who are enrolled (join)', v: { db: DB, q: 'π[name](σ[dept = \'CS\'](Student) ⋈ Enrol)', ra: 'ABCD', keys: 'A, B', op: 'cross', r: '5', s: '4', m: '3', n: '3', c: '0', fk: EMP, del: '2', act: 'cascade' } },
        { name: 'Every CS course (division)', v: { db: DB, q: 'Enrol ÷ π[cid](σ[dept = \'CS\'](Course))', ra: 'ABCD', keys: 'AB->C, C->D, D->A', op: 'divide', r: '6', s: '2', m: '2', n: '1', c: '0', fk: EMP, del: '1', act: 'set null' } },
        { name: 'Full outer join and the dept trap', v: { db: DB, q: 'π[name, title]((π[roll, name](Student) ⟗ Enrol) ⟗ π[cid, title](Course))', ra: 'ABCDE', keys: 'AB, CD', op: 'join-fk', r: '600', s: '40', m: '4', n: '3', c: '1', fk: EMP, del: '4', act: 'restrict' } }];
      var ops = [['select', 'σ selection'], ['project', 'π projection'], ['project-key', 'π on a list with a key'], ['union', '∪ union'], ['intersect', '∩ intersection'], ['minus', '− difference'], ['cross', '× product'], ['join', '⋈ natural join'], ['join-key', '⋈ on a key of S'], ['join-fk', '⋈ on a NOT NULL foreign key'], ['ljoin', '⟕ left outer join'], ['fjoin', '⟗ full outer join'], ['divide', '÷ division']];
      el.innerHTML = shell('<label class="f" for="lab-db">Database: a header line <code>Name(a, b, c)</code> then one row per line, values separated by commas (NULL for null); a blank line between relations</label><textarea id="lab-db" name="db" rows="9">' + esc(DB) + '</textarea>' +
        input('q', 'Query: σ[cond](R), π[a, b](R), ρ[T](R) or ρ[T(a, b)](R), R ∪ S, R ∩ S, R − S, R × S, R ⋈ S, R ⋈[cond] S, R ⟕ S, R ⟖ S, R ⟗ S, R ÷ S (words select, project, rename, union, intersect, minus, cross, join, ljoin, rjoin, fjoin, divide also work)', 'π[name](σ[dept = \'CS\'](Student) ⋈ Enrol)') +
        '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">' + input('ra', 'Super keys: attributes (one letter each)', 'ABCD') + input('keys', 'Candidate keys (A, BC) or FDs (AB->C, C->D)', 'A, B') + '</div>' +
        '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(120px,1fr))">' + select('op', 'Size bounds: operator', ops, 'cross') + input('r', '|R|', '5', 'number') + input('s', '|S|', '4', 'number') + input('m', 'degree of R', '3', 'number') + input('n', 'degree of S', '3', 'number') + input('c', 'common attributes', '0', 'number') + '</div>' +
        '<label class="f" for="lab-fk">Self-referencing table Emp(eid, mgr): one “eid, mgr” pair per line</label><textarea id="lab-fk" name="fk" rows="5">' + esc(EMP) + '</textarea>' +
        '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">' + input('del', 'Delete eid', '2', 'number') + select('act', 'ON DELETE', [['cascade', 'CASCADE'], ['set null', 'SET NULL'], ['restrict', 'RESTRICT / NO ACTION']], 'cascade') + '</div>', S,
        'The lab uses set semantics, as relational algebra does: every result is a set, so duplicate rows are removed. Natural joins match every attribute with the same name. Super keys = attribute sets that contain a candidate key (2^(n−k) for one key, inclusion–exclusion for more).');
      wire(el, function () {
        var out = '', r;
        try {
          r = E.relAlg(v(el, 'q'), v(el, 'db'));
          out += '<h3>Result: degree ' + r.degree + ', cardinality ' + r.cardinality + '</h3>';
          out += r.rows.length ? table(r.attrs.map(esc), r.rows.map(function (row) { return row.map(function (x) { return x === null ? '<em>NULL</em>' : esc(String(x)); }); })) : '<p><strong>Empty relation</strong> (columns: ' + esc(r.attrs.join(', ')) + ').</p>';
          out += '<ol class="small">' + r.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>';
        } catch (e) { out += '<h3>Query error</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var kt = v(el, 'keys'), k = E.superKeys(v(el, 'ra').replace(/[^A-Za-z]/g, ''), kt.indexOf('->') >= 0 ? kt : kt.split(/[\s,]+/).filter(Boolean));
          out += '<h3>Super keys</h3><p>Candidate keys: <strong>' + esc(k.keys.join(', ')) + '</strong>. Super keys: <strong>' + k.count + '</strong> of the ' + k.total + ' non-empty attribute sets.' + (k.list ? ' List: ' + esc(k.list.join(', ')) + '.' : '') + '</p>';
        } catch (e) { out += '<h3>Super keys</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var b = E.raBounds(v(el, 'op'), +v(el, 'r'), +v(el, 's'), +v(el, 'm'), +v(el, 'n'), +v(el, 'c'));
          out += '<h3>Size bounds</h3><p>' + (b.degree == null ? 'Degree: the length of the projection list. ' : 'Degree <strong>' + b.degree + '</strong>. ') + 'Rows: from <strong>' + b.min + '</strong> to <strong>' + b.max + '</strong>. ' + esc(b.note) + '.</p>';
        } catch (e) { out += '<h3>Size bounds</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var rows = v(el, 'fk').split('\n').map(function (x) { return x.trim(); }).filter(Boolean).map(function (x) { var p = x.split(/[\s,]+/); return [+p[0], /^(null|-)?$/i.test(p[1] || '') ? null : +p[1]]; });
          var c = E.cascadeDelete(rows, +v(el, 'del'), v(el, 'act'));
          out += '<h3>ON DELETE ' + esc(v(el, 'act').toUpperCase()) + '</h3><p>' + (c.allowed ? 'Deleted: <strong>' + esc(c.deleted.join(', ')) + '</strong>' + (c.setNull && c.setNull.length ? '; mgr set to NULL for <strong>' + esc(c.setNull.join(', ')) + '</strong>' : '') + '.' : '<strong>Rejected</strong>: employee ' + esc(c.blockedBy.join(', ')) + ' still refer' + (c.blockedBy.length === 1 ? 's' : '') + ' to it.') + ' Remaining rows: ' + esc(c.remaining.map(function (x) { return '(' + x[0] + ', ' + (x[1] === null ? 'NULL' : x[1]) + ')'; }).join(' ')) + '.</p>';
        } catch (e) { out += '<h3>Referential actions</h3><p>' + esc(e.message) + '</p>'; }
        return out;
      }, S);
    } });

  /* ---------- 9c. SQL ---------- */
  lab({ id: 'sql', name: 'SQL lab', group: 'DBMS', exams: ['STET', 'TRE'], desc: 'Run SQL scripts (CREATE, INSERT, UPDATE, DELETE, SELECT with joins, GROUP BY, subqueries, set operations, views, transactions) on the Student–Course–Enrol or Emp database, or on your own tables, and see every statement’s result and every constraint error.',
    render: function (el) {
      var DBS = {
        college: 'Student(roll, name, dept, city, marks)\n1, Asha, CS, Patna, 82\n2, Ravi, EE, Gaya, 67\n3, Meena, CS, Patna, 91\n4, Kunal, ME, Muzaffarpur, NULL\n5, Neha, CS, Bhagalpur, 74\n6, Imran, EE, Patna, 58\n7, Pooja, ME, Gaya, 88\n\nCourse(cid, title, dept, credits)\nC1, DBMS, CS, 4\nC2, OS, CS, 4\nC3, Python, CS, 3\nE1, Circuits, EE, 4\nM1, Thermo, ME, 3\nX1, Ethics, HS, 2\n\nEnrol(roll, cid, grade)\n1, C1, A\n1, C2, B\n2, E1, B\n3, C1, A\n3, C2, A\n3, C3, B\n5, C1, C\n6, E1, NULL\n7, M1, A',
        emp: 'Emp(eid, ename, salary, mgr)\n1, Rakesh, 90000, NULL\n2, Sunita, 60000, 1\n3, Vikas, 55000, 1\n4, Anil, 40000, 2\n5, Priya, 42000, 2\n6, Mohan, 30000, 3\n7, Geeta, 55000, 3',
        none: ''
      };
      var S = [{ name: 'Joins, GROUP BY and HAVING', v: { db: 'college', q: "SELECT c.title, COUNT(e.roll) AS students\nFROM Course c LEFT JOIN Enrol e ON c.cid = e.cid\nGROUP BY c.title\nORDER BY students DESC;\n\nSELECT dept, COUNT(*), AVG(marks)\nFROM Student GROUP BY dept HAVING AVG(marks) > 70;" } },
        { name: 'Second highest salary and the NOT IN trap', v: { db: 'emp', q: "SELECT MAX(salary) FROM Emp\nWHERE salary < (SELECT MAX(salary) FROM Emp);\n\nSELECT ename FROM Emp WHERE eid NOT IN (SELECT mgr FROM Emp);\n\nSELECT ename FROM Emp e\nWHERE NOT EXISTS (SELECT * FROM Emp x WHERE x.mgr = e.eid);" } },
        { name: 'Constraints and a transaction', v: { db: 'none', q: "CREATE TABLE Acc (id INT PRIMARY KEY, bal INT CHECK (bal >= 0));\nINSERT INTO Acc VALUES (1, 5000), (2, 1000);\nINSERT INTO Acc VALUES (1, 300);\nSTART TRANSACTION;\nUPDATE Acc SET bal = bal + 7000 WHERE id = 2;\nUPDATE Acc SET bal = bal - 7000 WHERE id = 1;\nROLLBACK;\nSELECT * FROM Acc;" } }];
      el.innerHTML = shell(select('db', 'Start from', [['college', 'Student, Course, Enrol (chapter database)'], ['emp', 'Emp (employees and managers)'], ['none', 'Empty database (create your own tables)']], 'college') +
        '<label class="f" for="lab-q">SQL script: end each statement with a semicolon</label><textarea id="lab-q" name="q" rows="10" spellcheck="false" style="font-family:monospace">' + esc(S[0].v.q) + '</textarea>', S,
        'Each statement runs in order; a statement that breaks a constraint fails as a whole and the next one still runs. Text comparison is case-sensitive, NULL sorts first in ascending order (as in MySQL), and each statement auto-commits unless you START TRANSACTION. DDL commits an open transaction. GRANT and REVOKE are accepted but change nothing, because the lab has one user.');
      wire(el, function () {
        var r, out = '';
        try { r = E.sql(v(el, 'q'), DBS[v(el, 'db')] || ''); } catch (e) { return '<h3>Error</h3><p>' + esc(e.message) + '</p>'; }
        if (!r.results.length) return '<p>No statement found. End each statement with a semicolon.</p>';
        out += '<p><strong>' + r.results.length + '</strong> statement' + (r.results.length === 1 ? '' : 's') + ' run' + (r.failed.length ? ', <strong>' + r.failed.length + ' failed</strong> (number ' + r.failed.join(', ') + ')' : ', all succeeded') + '.</p>';
        r.results.forEach(function (x, i) {
          out += '<h3>' + (i + 1) + '. <code>' + esc(x.sql.length > 90 ? x.sql.slice(0, 87) + '…' : x.sql) + '</code></h3>';
          if (!x.ok) { out += '<p><strong>Error:</strong> ' + esc(x.error) + '</p>'; return; }
          if (x.cols) {
            out += x.rows.length ? table(x.cols.map(esc), x.rows.map(function (row) { return row.map(function (c) { return c === null ? '<em>NULL</em>' : esc(E.sqlShow(c)); }); })) : '<p>Empty result (columns: ' + esc(x.cols.join(', ')) + ').</p>';
            out += '<p class="small">' + x.rows.length + ' row' + (x.rows.length === 1 ? '' : 's') + '.</p>';
          } else out += '<p>' + esc(x.msg) + '</p>';
          if (x.notes && x.notes.length) out += '<p class="small">' + esc(x.notes.join(' ')) + '</p>';
        });
        var names = Object.keys(r.tables || {});
        if (names.length) out += '<h3>Tables now</h3><p class="small">' + names.map(function (n) { return esc(n) + ' (' + r.tables[n].count + ' rows: ' + esc(r.tables[n].cols.join(', ')) + ')'; }).join('; ') + '.</p>';
        return out;
      }, S);
    } });

  /* ---------- 9d. Transactions ---------- */
  lab({ id: 'txn', name: 'Transactions lab', group: 'DBMS', exams: ['STET', 'TRE'], desc: 'Enter a schedule such as R1(A) W2(A) C1 and get its precedence graph, conflict and view serializability, equivalent serial orders and recoverability class; trace timestamp ordering with or without Thomas’ write rule; check a lock sequence for two-phase locking; recover from an undo/redo log with a checkpoint; and count schedules.',
    render: function (el) {
      var S = [{ name: 'Precedence graph with a cycle', v: { sched: 'R2(A) R1(B) W2(A) R3(A) W1(B) W3(B) W2(B)', ts: '', thomas: 'no', tpl: 'LS(A) R(A) LX(B) R(B) W(B) U(A) U(B) C', log: '<T1 start> <T1, A, 100, 50> <T1 commit> <T2 start> <T2, B, 200, 300>', mode: 'immediate', counts: '2, 2' } },
        { name: 'View serializable, blind writes, Thomas’ rule', v: { sched: 'R1(A) W2(A) W1(A) W3(A)', ts: 'T1=10, T2=20, T3=30', thomas: 'yes', tpl: 'LS(A) LX(B) R(A) W(B) U(A) C U(B)', log: '<T1 start> <T1, A, 500> <T1, B, 700> <T1 commit> <T2 start> <T2, C, 300> <T3 start> <T3, A, 450> <T3 commit>', mode: 'deferred', counts: '3, 4' } },
        { name: 'Cascading rollback and a checkpoint', v: { sched: 'W1(A) R2(A) W2(B) R3(B) A1', ts: '', thomas: 'no', tpl: 'LS(A) R(A) U(A) LX(B) W(B) U(B)', log: '<T1 start> <T1, A, 50, 80> <T2 start> <T2, B, 100, 90> <T1 commit> <checkpoint T2> <T3 start> <T3, C, 30, 40> <T2, A, 80, 60> <T3 commit> <T4 start> <T4, B, 90, 70>', mode: 'immediate', counts: '3, 3, 3' } }];
      var f = S[0].v;
      el.innerHTML = shell(input('sched', 'Schedule: R1(A) = T1 reads A, W2(B) = T2 writes B, C1 = T1 commits, A1 = T1 aborts', f.sched) +
        input('ts', 'Timestamps for timestamp ordering (blank = T1=1, T2=2, …)', f.ts) +
        select('thomas', 'Thomas’ write rule', [['no', 'off (basic timestamp ordering)'], ['yes', 'on']], f.thomas) +
        input('tpl', 'One transaction’s lock sequence: LS(A) shared, LX(A) exclusive, U(A) unlock, R(A), W(A), C commit', f.tpl) +
        '<label class="f" for="lab-log">Log at the crash: &lt;T1 start&gt; &lt;T1, A, old, new&gt; &lt;T1 commit&gt; &lt;checkpoint T2&gt;</label><textarea id="lab-log" name="log" rows="4" spellcheck="false" style="font-family:monospace">' + esc(f.log) + '</textarea>' +
        select('mode', 'Update method', [['immediate', 'immediate update (undo and redo)'], ['deferred', 'deferred update (redo only; log new values)']], f.mode) +
        input('counts', 'Number of operations in each transaction, for counting schedules', f.counts), S,
        'Conflicts are checked between operations of different transactions on the same item where at least one is a write. Commit and abort marks are used only for the recoverability class and are ignored by the serializability tests, which consider committed transactions. In the log, the checkpoint lists the transactions active at that moment.');
      wire(el, function () {
        var out = '', s = v(el, 'sched');
        try {
          var c = E.conflictSerial(s);
          out += '<h3>Conflict serializability</h3>';
          out += c.edges.length ? table(['Edge', 'Because'], c.edges.map(function (e) { return ['T' + e[0] + ' → T' + e[1], esc(e[2])]; })) : '<p>No conflicting operations, so the precedence graph has no edges.</p>';
          out += '<p>' + (c.serializable ? '<strong>Conflict serializable.</strong> Equivalent serial order' + (c.orders.length > 1 ? 's' : '') + ': <strong>' + esc(c.orders.join('; ')) + '</strong>.' : '<strong>Not conflict serializable</strong>: cycle ' + esc(c.cycle.map(function (x) { return 'T' + x; }).join(' → ')) + '.') + ' Conflicting pairs: ' + c.conflictCount + '.</p>';
        } catch (e) { return '<h3>Schedule error</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var w = E.viewSerial(s);
          out += '<h3>View serializability</h3><p>' + (w.serializable ? '<strong>View serializable</strong>, equivalent to <strong>' + esc(w.orders.join('; ')) + '</strong>.' : '<strong>Not view serializable.</strong>') + (w.blindWriters.length ? ' Blind writes by ' + esc(w.blindWriters.join(', ')) + '.' : ' No blind writes.') + '</p><p class="small">Reads: ' + esc(w.readsFrom.join('; ') || 'none') + '. Final writes: ' + esc(w.finalWrites.join('; ') || 'none') + '.</p>';
        } catch (e) { out += '<h3>View serializability</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var r = E.recoverability(s);
          out += '<h3>Recoverability</h3><p>Class: <strong>' + esc(r.classification) + '</strong>.</p>' + (r.reasons.length ? '<p class="small">' + esc(r.reasons.join(' ')) + '</p>' : '');
        } catch (e) { out += '<h3>Recoverability</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var t = E.tsOrder(s, v(el, 'ts'), v(el, 'thomas') === 'yes');
          out += '<h3>Timestamp ordering' + (v(el, 'thomas') === 'yes' ? ' with Thomas’ write rule' : '') + '</h3><ol>' + t.steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><p>Rolled back: <strong>' + esc(t.rolledBack.join(', ') || 'none') + '</strong>.' + (t.skipped.length ? ' Not run after the rollback: ' + esc(t.skipped.join(', ')) + '.' : '') + ' Final: ' + esc(t.final.join('; ')) + '.</p>';
        } catch (e) { out += '<h3>Timestamp ordering</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var p = E.twoPL(v(el, 'tpl'));
          out += '<h3>Two-phase locking</h3><p>' + (p.twoPhase ? '<strong>Follows 2PL</strong>; lock point <strong>' + esc(p.lockPoint) + '</strong>. ' + (p.rigorous ? 'Rigorous (and strict).' : p.strict ? 'Strict, not rigorous.' : 'Basic only: not strict.') : '<strong>Not 2PL</strong>: ' + esc(p.reason) + '.') + '</p>' + (p.note ? '<p class="small">' + esc(p.note) + '</p>' : '');
        } catch (e) { out += '<h3>Two-phase locking</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var g = E.logRecover(v(el, 'log'), v(el, 'mode'));
          out += '<h3>Recovery (' + esc(v(el, 'mode')) + ' update)</h3><p>Redo: <strong>' + esc(g.redo.join(', ') || 'none') + '</strong>. ' + (v(el, 'mode') === 'deferred' ? 'Discarded: <strong>' + esc(g.discarded.join(', ') || 'none') + '</strong>.' : 'Undo: <strong>' + esc(g.undo.join(', ') || 'none') + '</strong>.') + (g.ignored.length ? ' Ignored (committed before the checkpoint): <strong>' + esc(g.ignored.join(', ')) + '</strong>.' : '') + '</p><ol>' + g.steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><p>Values set by recovery: <strong>' + esc(g.values.join(', ') || 'none') + '</strong>.</p>';
        } catch (e) { out += '<h3>Recovery</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var n = E.scheduleCount(v(el, 'counts'));
          out += '<h3>Counting schedules</h3><p>All schedules: <strong>' + n.total + '</strong>; serial: <strong>' + n.serial + '</strong>; concurrent (non-serial): <strong>' + n.concurrentNonSerial + '</strong>.</p>';
        } catch (e) { out += '<h3>Counting schedules</h3><p>' + esc(e.message) + '</p>'; }
        return out;
      }, S);
    } });

  /* ---------- 9e. Data communication ---------- */
  lab({ id: 'datacomm', name: 'Data communication lab', group: 'Computer networks', exams: ['STET', 'TRE'], desc: 'Work out period and wavelength, baud rate, Nyquist and Shannon limits; draw a bit string in every line code and 4B/5B; size a PCM stream; find the bandwidth of ASK, FSK, PSK and QAM; size FDM and TDM links; and compare circuit, message and packet switching delays.',
    render: function (el) {
      var S = [{ name: 'Telephone line', v: { f: '1000', B: '3000', L: '2', snr: '30', bits: '01001110', pcmF: '4000', pcmN: '8', pcmC: '1', mod: 'ask', baud: '50000', d: '1', df: '25000', n: '4', chBw: '4000', guard: '500', rate: '64000', k: '8', framing: '0', msg: '8000', lr: '1000000', hops: '3', prop: '0', setup: '0.5', pkt: '1000', hdr: '0' } },
        { name: 'Shannon then Nyquist (1 MHz, SNR 63)', v: { f: '2400000000', B: '1000000', L: '8', snr: '17.993', bits: '10110001', pcmF: '5000', pcmN: '8', pcmC: '2', mod: 'qam', baud: '6000000', d: '0', df: '0', n: '5', chBw: '100000', guard: '10000', rate: '1000', k: '1', framing: '0', msg: '8000', lr: '1000000', hops: '3', prop: '0.002', setup: '0.5', pkt: '1000', hdr: '100' } },
        { name: 'T-1 line and FSK', v: { f: '50', B: '20000', L: '4', snr: '20', bits: '0000111100001111', pcmF: '20000', pcmN: '16', pcmC: '2', mod: 'bfsk', baud: '25000', d: '1', df: '25000', n: '24', chBw: '4000', guard: '0', rate: '64000', k: '8', framing: '1', msg: '80000', lr: '2000000', hops: '4', prop: '0.001', setup: '0.2', pkt: '2000', hdr: '0' } }];
      var f = S[0].v;
      el.innerHTML = shell(
        '<h3>Signal and rate limits</h3>' + input('f', 'Signal frequency f (Hz)', f.f) + input('B', 'Channel bandwidth B (Hz)', f.B) + input('L', 'Signal levels L (for Nyquist and baud rate)', f.L) + input('snr', 'Signal-to-noise ratio in dB (for Shannon)', f.snr) +
        '<h3>Line coding</h3>' + input('bits', 'Bit string (0s and 1s; a multiple of 4 bits for 4B/5B)', f.bits) +
        '<h3>PCM</h3>' + input('pcmF', 'Highest analog frequency f_max (Hz)', f.pcmF) + input('pcmN', 'Bits per sample n', f.pcmN) + input('pcmC', 'Channels', f.pcmC) +
        '<h3>Digital-to-analog modulation</h3>' + select('mod', 'Method', [['ask', 'ASK'], ['psk', 'PSK'], ['bfsk', 'binary FSK'], ['qam', 'QAM (uses L above as the number of points; the rate box is then the bit rate)']], f.mod) + input('baud', 'Baud rate S (or bit rate N for QAM)', f.baud) + input('d', 'Shaping factor d (0 to 1)', f.d) + input('df', 'Δf for FSK (half the carrier gap, Hz)', f.df) +
        '<h3>Multiplexing</h3>' + input('n', 'Number of inputs n', f.n) + input('chBw', 'FDM: bandwidth of each channel (Hz)', f.chBw) + input('guard', 'FDM: guard band (Hz)', f.guard) + input('rate', 'TDM: rate of each input (bps)', f.rate) + input('k', 'TDM: bits per slot', f.k) + input('framing', 'TDM: framing bits per frame', f.framing) +
        '<h3>Switching</h3>' + input('msg', 'Message size (bits)', f.msg) + input('lr', 'Link rate (bps)', f.lr) + input('hops', 'Number of links (hops)', f.hops) + input('prop', 'Propagation delay per link (s)', f.prop) + input('setup', 'Circuit setup time (s)', f.setup) + input('pkt', 'Packet payload (bits)', f.pkt) + input('hdr', 'Packet header (bits)', f.hdr), S,
        'Nyquist C = 2B log₂ L (noiseless). Shannon C = B log₂(1 + SNR) (noisy). PCM bit rate = 2 f_max × n × channels. ASK and PSK B = (1 + d)S; binary FSK adds 2Δf. FDM = nB + (n − 1) × guard. TDM output = (rate ÷ k) × (n × k + framing). Packet switching = (hops + packets − 1) × packet time + hops × propagation. Line codes follow Forouzan: NRZ-L 0 is +, Manchester 0 is high-to-low, first AMI 1 is +.');
      wire(el, function () {
        var out = '', num = function (name) { var x = +v(el, name); if (v(el, name) === '' || isNaN(x)) throw new Error('"' + name + '" needs a number.'); return x; };
        try {
          var w = E.wave(num('f')), nq = E.nyquist(num('B'), num('L')), sh = E.shannon(num('B'), num('snr'), true), lv = E.nyquistLevels(num('B'), sh.capacity), bb = E.bitBaud(nq.maxRate, num('L'));
          out += '<h3>Signal and rate limits</h3>' + table(['Quantity', 'Value'], [['Period T = 1 ÷ f', w.period + ' s'], ['Wavelength λ = c ÷ f', w.wavelength + ' m'], ['Nyquist maximum bit rate', nq.maxRate + ' bps (' + nq.bitsPerLevel + ' bits per level)'], ['Baud rate at that bit rate', bb.baud + ' baud'], ['SNR as a ratio', sh.snr], ['Shannon capacity', sh.capacity + ' bps'], ['Levels Nyquist needs to reach the Shannon capacity', lv.levels + ' (use ' + lv.wholeLevels + ')']]);
        } catch (e) { out += '<h3>Signal and rate limits</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var bits = v(el, 'bits'), rows = ['nrz-l', 'nrz-i', 'rz', 'manchester', 'diff-manchester', 'ami', 'pseudoternary'].map(function (s) { var c = E.lineCode(bits, s); return [esc(c.scheme), '<code>' + esc(c.text) + '</code>', c.changes]; });
          out += '<h3>Line coding of ' + esc(bits) + '</h3>' + table(['Scheme', 'Levels per bit', 'Level changes'], rows);
          if (bits.length % 4 === 0) { var b = E.block4b5b(bits); out += '<p>4B/5B: <strong>' + esc(b.text) + '</strong> (' + b.outBits + ' bits sent for ' + bits.length + ', overhead ' + b.overhead + ').</p>'; }
          else out += '<p class="small">4B/5B needs a multiple of 4 bits.</p>';
        } catch (e) { out += '<h3>Line coding</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var p = E.pcm(num('pcmF'), num('pcmN'), num('pcmC'));
          out += '<h3>PCM</h3><p>Sampling rate <strong>' + p.samplingRate + '</strong> samples/s per channel, <strong>' + p.levels + '</strong> levels, bit rate <strong>' + p.bitRate + ' bps</strong>, minimum bandwidth about ' + p.minBandwidth + ' Hz, SQNR about <strong>' + p.sqnrDb + ' dB</strong>.</p>';
        } catch (e) { out += '<h3>PCM</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var m = v(el, 'mod'), mb = m === 'qam' ? E.modBandwidth('qam', { N: num('baud'), L: num('L'), d: num('d') }) : E.modBandwidth(m, { S: num('baud'), d: num('d'), df: num('df') });
          out += '<h3>Modulation</h3><p>Bandwidth needed: <strong>' + mb.bandwidth + ' Hz</strong>' + (m === 'qam' ? ' (' + mb.bitsPerSymbol + ' bits per element, ' + mb.baud + ' baud)' : '') + '.</p>';
        } catch (e) { out += '<h3>Modulation</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var fd = E.fdm(num('n'), num('chBw'), num('guard')), td = E.tdm(num('n'), num('rate'), num('k'), num('framing'));
          out += '<h3>Multiplexing</h3>' + table(['Quantity', 'Value'], [['FDM total bandwidth', fd.bandwidth + ' Hz'], ['TDM frame size', td.frameBits + ' bits'], ['TDM frame rate', td.frameRate + ' frames/s'], ['TDM frame duration', td.frameDuration + ' s'], ['TDM output rate', td.outputRate + ' bps'], ['Output bit duration', td.bitDuration + ' s']]);
        } catch (e) { out += '<h3>Multiplexing</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var base = { L: num('msg'), R: num('lr'), hops: num('hops'), prop: num('prop') };
          var c = E.switchDelay({ mode: 'circuit', L: base.L, R: base.R, hops: base.hops, prop: base.prop, setup: num('setup') }), g = E.switchDelay({ mode: 'message', L: base.L, R: base.R, hops: base.hops, prop: base.prop }), k = E.switchDelay({ mode: 'packet', L: base.L, R: base.R, hops: base.hops, prop: base.prop, P: num('pkt'), H: num('hdr') });
          out += '<h3>Switching</h3>' + table(['Method', 'Total time'], [['Circuit (with setup)', c.total + ' s'], ['Message', g.total + ' s'], ['Packet (' + k.packets + ' packets of ' + k.packetTime + ' s)', k.total + ' s']]);
        } catch (e) { out += '<h3>Switching</h3><p>' + esc(e.message) + '</p>'; }
        return out;
      }, S);
    } });

  /* ---------- 9f. Network topologies, layers and devices ---------- */
  lab({ id: 'netmodels', name: 'Network models, topologies & devices lab', group: 'Computer networks', exams: ['STET', 'TRE'], desc: 'Compare links and ports across mesh, star, bus, ring and tree topologies; compute OSI/TCP-IP encapsulation overhead and efficiency; count collision and broadcast domains for hubs, switches, routers and VLANs; and trace Layer-2 switch MAC learning.',
    render: function (el) {
      var S = [
        { name: 'College lab (6 nodes, TCP/IP/Ethernet)', v: { n: '6', payload: '1000', h4: '20', h3: '20', h2: '18', mss: '0', b1t: 'hub', b1h: '4', b1v: '1', b2t: 'switch', b2h: '6', b2v: '1', frames: 'A->B@1\nB->A@2\nC->B@3\nA->C@1\nB->BCAST@2' } },
        { name: 'Large file split into 1460-byte TCP segments', v: { n: '10', payload: '4000', h4: '20', h3: '20', h2: '18', mss: '1460', b1t: 'vlan-switch', b1h: '8', b1v: '3', b2t: 'switch', b2h: '4', b2v: '1', frames: 'H1->H2@1\nH2->H1@2\nH3->H1@1\nH1->H3@1' } },
        { name: 'Small office (4 nodes, UDP + IP + Ethernet)', v: { n: '4', payload: '512', h4: '8', h3: '20', h2: '18', mss: '0', b1t: 'host', b1h: '1', b1v: '1', b2t: 'hub', b2h: '5', b2v: '1', frames: 'P->Q@1\nR->S@2\nQ->P@3\nS->R@4' } }
      ];
      var f = S[0].v;
      function ta(n, label, val, rows) { return '<label class="f" for="lab-' + n + '">' + label + '</label><textarea id="lab-' + n + '" name="' + n + '" rows="' + rows + '">' + esc(val) + '</textarea>'; }
      el.innerHTML = shell(
        '<h3>Topology calculator</h3>' + input('n', 'Number of nodes n (≥ 2)', f.n, 'number') +
        '<h3>Encapsulation overhead</h3>' + input('payload', 'Application payload (bytes)', f.payload, 'number') + input('h4', 'Transport header (bytes, e.g. TCP 20 or UDP 8)', f.h4, 'number') + input('h3', 'Network header (bytes, e.g. IPv4 20)', f.h3, 'number') + input('h2', 'Data link header + trailer (bytes, e.g. Ethernet 18)', f.h2, 'number') + input('mss', 'Max payload per frame / MSS (0 = single frame)', f.mss, 'number') +
        '<h3>Collision & broadcast domains (2-port router)</h3>' +
        select('b1t', 'Router interface 1 connected to', [['host', 'Single host'], ['hub', 'Hub'], ['switch', 'L2 Switch'], ['vlan-switch', 'VLAN Switch']], f.b1t) + input('b1h', 'Hosts on branch 1', f.b1h, 'number') + input('b1v', 'VLANs on branch 1 (if VLAN switch)', f.b1v, 'number') +
        select('b2t', 'Router interface 2 connected to', [['host', 'Single host'], ['hub', 'Hub'], ['switch', 'L2 Switch'], ['vlan-switch', 'VLAN Switch']], f.b2t) + input('b2h', 'Hosts on branch 2', f.b2h, 'number') + input('b2v', 'VLANs on branch 2 (if VLAN switch)', f.b2v, 'number') +
        '<h3>Layer-2 switch MAC learning</h3>' + ta('frames', 'Frames (one per line as SRC->DST@PORT; use BCAST for broadcast)', f.frames, 5), S,
        'Full mesh links = n(n − 1)/2, ports per node = n − 1. Star = n links (plus central hub/switch). Tree = n − 1 links. Efficiency = payload ÷ (payload + headers). Every switch port is a separate collision domain; every router interface (or VLAN) is a separate broadcast domain. A switch learns source MACs and floods unknown or broadcast destinations.');
      wire(el, function () {
        var out = '', num = function (name) { var x = +v(el, name); if (v(el, name) === '' || isNaN(x)) throw new Error('"' + name + '" needs a number.'); return x; };
        try {
          var n = num('n');
          var rows = ['mesh', 'star', 'bus', 'ring', 'dual-ring', 'tree'].map(function (tp) {
            var r = E.topology(tp, n);
            return [tp, r.links, r.portsPerNode == null ? 'varies' : r.portsPerNode, r.spof ? 'Yes' : 'No'];
          });
          out += '<h3>Topologies for n = ' + n + ' nodes</h3>' + table(['Topology', 'Links', 'Ports / node', 'Single point of failure?'], rows);
        } catch (e) { out += '<h3>Topologies</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var enc = E.encap(num('payload'), [num('h4'), num('h3'), num('h2')], num('mss') || 0);
          out += '<h3>Encapsulation</h3>' + table(['Metric', 'Value'], [['Payload', enc.payload + ' B'], ['Frames sent', enc.frames], ['Header + trailer per frame', enc.headerPerFrame + ' B'], ['Total overhead', enc.totalOverhead + ' B'], ['Total bytes on wire', enc.totalBytes + ' B'], ['Overhead %', enc.overheadPct + ' %'], ['Efficiency (goodput)', '<strong>' + enc.efficiencyPct + ' %</strong>']]);
        } catch (e) { out += '<h3>Encapsulation</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var dom = E.domains({ routerBranches: [{ type: v(el, 'b1t'), hosts: num('b1h'), vlans: num('b1v') }, { type: v(el, 'b2t'), hosts: num('b2h'), vlans: num('b2v') }] });
          out += '<h3>Collision & broadcast domains</h3><p>Collision domains: <strong>' + dom.collisionDomains + '</strong> · Broadcast domains: <strong>' + dom.broadcastDomains + '</strong></p>';
        } catch (e) { out += '<h3>Domains</h3><p>' + esc(e.message) + '</p>'; }
        try {
          var lines = v(el, 'frames').split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
          var sw = E.switchTable(lines);
          out += '<h3>Switch MAC learning trace</h3>' + table(['Frame', 'In port', 'Learned?', 'Action', 'Out port(s)'], sw.steps.map(function (s) { return [esc(s.src + ' → ' + s.dst), s.inPort, s.learned ? 'Yes (' + esc(s.src) + '→' + s.inPort + ')' : 'Already known', esc(s.action), esc(s.outPort)]; }));
          out += '<p>Totals: <strong>' + sw.floods + '</strong> flood, <strong>' + sw.forwards + '</strong> forward, <strong>' + sw.filters + '</strong> filter. Final MAC table: <code>' + esc(Object.keys(sw.table).map(function (k) { return k + ':P' + sw.table[k]; }).join(', ')) + '</code></p>';
        } catch (e) { out += '<h3>Switch MAC learning</h3><p>' + esc(e.message) + '</p>'; }
        return out;
      }, S);
    } });

  /* ---------- 10. Subnetting ---------- */
  lab({ id: 'subnet', name: 'Subnetting & CIDR calculator', group: 'Computer networks', exams: ['STET', 'TRE'], desc: 'Network, broadcast, host range, mask, and how many bits to borrow for N subnets — in binary.',
    render: function (el) {
      var S = [{ name: '192.168.10.77/26', v: { ip: '192.168.10.77', p: '26', need: '4' } }, { name: '10.45.200.9/13', v: { ip: '10.45.200.9', p: '13', need: '8' } }, { name: '172.16.5.130/30', v: { ip: '172.16.5.130', p: '30', need: '2' } }];
      el.innerHTML = shell(input('ip', 'IPv4 address', '192.168.10.77') + input('p', 'Prefix length (/n)', '26', 'number') + input('need', 'Optional: subnets needed from this block', '4', 'number'), S,
        'Mask = n ones followed by (32 − n) zeros. Network address = IP AND mask (host bits set to 0). Broadcast = host bits set to 1. Usable hosts = 2^(32−n) − 2 (for /31 and /32 the rules differ). Block size in the interesting octet = 256 − mask octet.');
      wire(el, function () {
        var r = E.subnet(v(el, 'ip'), v(el, 'p')), need = +v(el, 'need'), out = '';
        out += table(['Item', 'Value'], [['Address (binary)', '<code>' + r.binIP + '</code>'], ['Mask /' + v(el, 'p') + ' (binary)', '<code>' + r.binMask + '</code>'], ['Subnet mask', r.mask], ['Wildcard', r.wildcard], ['Network address', '<strong>' + r.network + '</strong>'], ['Broadcast address', '<strong>' + r.broadcast + '</strong>'], ['Usable host range', r.first + ' – ' + r.last], ['Addresses in block', r.size], ['Usable hosts', r.hosts], ['Historical class', r.cls], ['Private (RFC 1918)?', r.private ? 'yes' : 'no']]);
        if (need > 1) { var s = E.subnetsFor(+v(el, 'p'), need); out += '<h3>Dividing into ' + need + ' subnets</h3><p>Borrow ' + s.borrow + ' bits (2^' + s.borrow + ' = ' + s.subnets + ' ≥ ' + need + ') → new prefix /' + s.newPrefix + ', ' + s.hostsEach + ' usable hosts each.</p>'; }
        return out;
      }, S);
    } });

  /* ---------- 10b. Network layer planner ---------- */
  lab({ id: 'iproute', name: 'Network layer planner', group: 'Computer networks', exams: ['STET', 'TRE'], desc: 'Equal subnets (FLSM) with every range listed, a VLSM plan for different-sized LANs, the summary route for several blocks, IPv6 expansion and compression, longest-prefix match on a routing table, and one distance-vector update.',
    render: function (el) {
      var T1 = '10.0.0.0/8 -> R1\n10.1.0.0/16 -> R2\n10.1.5.0/24 -> R3\n0.0.0.0/0 -> ISP', V1 = 'B: A=2, B=0, C=1, D=7\nC: A=5, B=1, C=0, D=2';
      var S = [{ name: 'Chapter examples 8.1, 9.1, 10.1, 11.1, 13.1, 14.1', v: { base: '192.168.10.0/24', np: '27', vbase: '192.168.1.0/24', needs: 'LAN-A: 100\nLAN-B: 50\nLAN-C: 25\nLink-1: 2\nLink-2: 2', blocks: '172.16.12.0/24 172.16.13.0/24 172.16.14.0/24 172.16.15.0/24', v6: '2001:0db8:0000:0000:0000:ff00:0042:8329', rt: T1, dest: '10.1.5.9', self: 'A', links: 'B=2, C=5', vec: V1 } },
        { name: 'Smaller office: /26 split, needs 60/30/10, inexact summary, link-local, default route', v: { base: '10.0.0.0/24', np: '26', vbase: '10.0.0.0/24', needs: '60, 30, 10', blocks: '192.168.1.0/24 192.168.2.0/24', v6: 'fe80::1', rt: T1, dest: '8.8.8.8', self: 'X', links: 'Y=1, Z=4', vec: 'Y: W=6\nZ: W=1' } },
        { name: 'Edge cases: plan too big for the block, address that is not a network, two zero runs', v: { base: '172.16.0.0/16', np: '20', vbase: '192.168.5.0/26', needs: 'Lab: 40\nOffice: 30', blocks: '10.1.4.5/24 10.1.5.0/24', v6: '2001:0:0:1:0:0:0:1', rt: '172.16.0.0/16 -> R1\n172.16.8.0/21 -> R2\n0.0.0.0/0 -> R3', dest: '172.16.12.1', self: 'A', links: 'B=1', vec: 'B: C=3' } }];
      function ta(n, label, val, rows) { return '<label class="f" for="lab-' + n + '">' + label + '</label><textarea id="lab-' + n + '" name="' + n + '" rows="' + rows + '">' + esc(val) + '</textarea>'; }
      el.innerHTML = shell(input('base', 'FLSM: block to divide (address/prefix)', '192.168.10.0/24') + input('np', 'FLSM: new prefix for every subnet', '27', 'number') +
        input('vbase', 'VLSM: block to plan in (address/prefix)', '192.168.1.0/24') + ta('needs', 'VLSM: hosts needed, as name: hosts (one per line or comma separated)', 'LAN-A: 100\nLAN-B: 50\nLAN-C: 25\nLink-1: 2\nLink-2: 2', 5) +
        input('blocks', 'Summary route: blocks to join (space or comma separated)', '172.16.12.0/24 172.16.13.0/24 172.16.14.0/24 172.16.15.0/24') + input('v6', 'IPv6 address (full or short form)', '2001:0db8:0000:0000:0000:ff00:0042:8329') +
        ta('rt', 'Routing table: one “block -> next hop” per line', T1, 4) + input('dest', 'Destination address to forward', '10.1.5.9') +
        input('self', 'Distance vector: this router', 'A') + input('links', 'Its link costs to neighbours (name=cost, …)', 'B=2, C=5') + ta('vec', 'Each neighbour’s advertised vector (neighbour: dest=cost, …)', V1, 3), S,
        'FLSM: borrowed bits = new prefix − old; subnets 2^borrowed; the n-th subnet starts at (n − 1) × block size. VLSM: sort needs largest first; each gets the smallest power of two ≥ hosts + 2, starting right after the previous broadcast. Summary: count the leading bits that all blocks share. IPv6: drop leading zeros in each group, then replace the longest run of two or more zero groups with :: (once). Forwarding: of all matching routes the longest prefix wins. Distance vector: cost to y = min over neighbours v of link(v) + v’s cost to y.');
      function pairs(str) { var o = {}; String(str).split(/[,\n]/).forEach(function (p) { p = p.trim(); if (!p) return; var m = p.match(/^([^=\s]+)\s*=\s*(-?\d+(?:\.\d+)?)$/); if (!m) throw new Error('Write each cost as name=number: “' + p + '”'); o[m[1]] = +m[2]; }); return o; }
      function sec(title, fn) { try { return '<h3>' + title + '</h3>' + fn(); } catch (e) { return '<h3>' + title + '</h3><p class="err">' + esc(e.message) + '</p>'; } }
      wire(el, function () {
        var out = '';
        out += sec('Equal subnets (FLSM)', function () { var b = v(el, 'base').split('/'), f = E.flsm(b[0].trim(), +b[1], +v(el, 'np'));
          return '<p>Borrow ' + f.borrowed + ' bits → <strong>' + f.subnets + ' subnets</strong> of ' + f.size + ' addresses (' + f.hosts + ' usable hosts), mask ' + f.mask + '.</p>' + table(['#', 'Network', 'First host', 'Last host', 'Broadcast'], f.list.map(function (r) { return [r.n, r.network, r.first, r.last, r.broadcast]; })) + (f.listed < f.subnets ? '<p class="small muted">Showing the first ' + f.listed + ' of ' + f.subnets + '.</p>' : ''); });
        out += sec('VLSM plan', function () { var b = v(el, 'vbase').split('/'), r = E.vlsm(b[0].trim(), +b[1], v(el, 'needs'));
          return table(['Name', 'Needs', 'Gets', 'Usable', 'Range (first – last host)', 'Broadcast', 'Unused'], r.allocations.map(function (a) { return a.fits ? [esc(a.name), a.need, '<strong>' + a.network + '/' + a.prefix + '</strong>', a.hosts, a.first + ' – ' + a.last, a.broadcast, a.wasted] : [esc(a.name), a.need, '<span class="err">does not fit</span>', '', '', '', '']; })) +
            '<p>Used ' + r.used + ' of ' + r.total + ' addresses; ' + (r.allFit ? r.free + ' left, next free address ' + r.nextFree + '.' : '<strong>the block is too small for every need.</strong>') + '</p>'; });
        out += sec('Summary route (aggregation)', function () { var a = E.aggregate(v(el, 'blocks'));
          return '<p><strong>' + a.supernet + '</strong> (mask ' + a.mask + '): the blocks share their first ' + a.commonBits + ' bits. The summary holds ' + a.size + ' addresses; the blocks hold ' + a.covered + '. ' + (a.exact ? 'It is <strong>exact</strong>.' : 'It is <strong>not exact</strong>: it also covers ' + a.extra + ' addresses that are not in your blocks.') + '</p>'; });
        out += sec('IPv6', function () { var r = E.ipv6(v(el, 'v6'));
          return table(['Item', 'Value'], [['Full form', '<code>' + r.expanded + '</code>'], ['Shortest form', '<code><strong>' + r.compressed + '</strong></code>'], ['Zero groups replaced by ::', r.zeroGroupsDropped], ['Type', r.type]]); });
        out += sec('Forwarding by longest-prefix match', function () { var r = E.lpm(v(el, 'rt'), v(el, 'dest'));
          return (r.matches.length ? '<p>Matching routes, longest first: ' + r.matches.map(esc).join(', ') + '.</p><p>Send to <strong>' + esc(r.nextHop) + '</strong> (route ' + esc(r.chosen) + ').</p>' : '<p><strong>No route matches</strong>: the packet is dropped and an ICMP “destination unreachable” goes back to the sender.</p>'); });
        out += sec('Distance-vector update', function () { var self = v(el, 'self').trim(), links = pairs(v(el, 'links')), vec = {};
          v(el, 'vec').split('\n').forEach(function (line) { line = line.trim(); if (!line) return; var i = line.indexOf(':'); if (i < 0) throw new Error('Write each vector as neighbour: dest=cost, …'); vec[line.slice(0, i).trim()] = pairs(line.slice(i + 1)); });
          var r = E.dvUpdate(self, links, vec);
          return table(['To', 'Cost', 'Next hop', 'Choices tried'], Object.keys(r).map(function (d) { return [esc(d), r[d].cost == null ? '∞ (unreachable)' : r[d].cost, r[d].via == null ? '–' : esc(r[d].via), (r[d].tries || []).map(esc).join('; ')]; })); });
        return out;
      }, S);
    } });

  /* ---------- 11. CRC ---------- */
  lab({ id: 'crc', name: 'CRC calculator', group: 'Computer networks', exams: ['STET', 'TRE'], desc: 'Modulo-2 long division with every XOR step; transmitted frame and receiver check.',
    render: function (el) {
      var S = [{ name: 'Forouzan: 1001 / 1011', v: { data: '1001', gen: '1011', recv: '1001110' } }, { name: 'Tanenbaum: 1101011111 / 10011', v: { data: '1101011111', gen: '10011', recv: '11010111110010' } }];
      el.innerHTML = shell(input('data', 'Data bits', '1001') + input('gen', 'Generator (divisor) bits', '1011') + input('recv', 'Optional: received frame to check', '1001110'), S,
        'If the generator has r+1 bits, append r zeros to the data and divide by the generator using XOR (no borrows). The r-bit remainder is the CRC; send data + CRC. The receiver divides the whole frame by the generator: remainder 0 means no error detected.');
      wire(el, function () {
        var r = E.crc(v(el, 'data'), v(el, 'gen')), rc = v(el, 'recv').trim();
        var out = '<p>Generator has ' + v(el, 'gen').length + ' bits → append r = ' + r.r + ' zeros: <code>' + r.appended + '</code></p><h3>Division (XOR steps)</h3><div class="trace">' + r.steps.map(function (s) { return 'at bit ' + s.at + ': ' + s.before + ' XOR ' + s.xor + ' = ' + s.after; }).join('\n') + '</div>' +
          '<p><strong>CRC (remainder) = ' + r.remainder + '</strong> → transmitted frame <code>' + r.codeword + '</code></p>';
        if (rc) { var c = E.crcCheck(rc, v(el, 'gen')); out += '<h3>Receiver check</h3><p>Remainder of ' + esc(rc) + ' ÷ ' + esc(v(el, 'gen')) + ' = ' + c.remainder + ' → <strong>' + (c.ok ? 'no error detected' : 'error detected') + '</strong></p>'; }
        return out;
      }, S);
    } });

  /* ---------- 12. Hamming code ---------- */
  lab({ id: 'hamming', name: 'Hamming code tool', group: 'Computer networks', exams: ['STET', 'TRE'], desc: 'Build an even-parity Hamming codeword and locate/correct a single-bit error.',
    render: function (el) {
      var S = [{ name: 'Encode 1011', v: { data: '1011', recv: '0110001' } }, { name: 'Encode 1001101', v: { data: '1001101', recv: '' } }];
      el.innerHTML = shell(input('data', 'Data bits', '1011') + input('recv', 'Optional: received codeword to check', '0110001'), S,
        'Number of parity bits r is the smallest r with 2^r ≥ m + r + 1. Parity bits sit at positions 1, 2, 4, 8 … (numbered from the left in this lab; some books number from the right — the logic is identical). P1 checks positions whose binary index has bit 1 set, P2 bit 2, and so on. At the receiver the failing checks add up to the error position (the syndrome).');
      wire(el, function () {
        var r = E.hammingEncode(v(el, 'data')), out = '<p>m = ' + v(el, 'data').length + ' data bits → r = ' + r.r + ' parity bits (2^' + r.r + ' = ' + Math.pow(2, r.r) + ' ≥ ' + (v(el, 'data').length + r.r + 1) + '), codeword length ' + r.n + '.</p><ol class="lab-steps">' + r.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol><p><strong>Codeword = ' + r.code + '</strong></p>';
        var rc = v(el, 'recv').trim();
        if (rc) { var d = E.hammingDecode(rc); out += '<h3>Checking ' + esc(rc) + '</h3><ol class="lab-steps">' + d.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol><p><strong>' + (d.syndrome ? 'Syndrome = ' + d.syndrome + ' → bit ' + d.syndrome + ' is wrong. Corrected: ' + d.corrected : 'Syndrome 0 → no single-bit error.') + '</strong> Data bits: ' + d.data + '</p>'; }
        return out;
      }, S);
    } });

  /* ---------- 13. Sorting passes ---------- */
  lab({ id: 'sort', name: 'Sorting and searching lab', group: 'Data structures & algorithms', exams: ['STET', 'TRE'], desc: 'Array after every pass of bubble, selection, insertion, Shell, merge, quick, heap, counting, radix and bucket sort; traces of linear, binary, interpolation and jump search; inversion count.',
    render: function (el) {
      var S = [{ name: 'Bubble: 5 1 4 2 8', v: { arr: '5 1 4 2 8', algo: 'bubble', key: '' } }, { name: 'Selection: 64 25 12 22 11', v: { arr: '64 25 12 22 11', algo: 'selection', key: '' } }, { name: 'Insertion: 12 11 13 5 6', v: { arr: '12 11 13 5 6', algo: 'insertion', key: '' } },
        { name: 'Shell: 35 33 42 10 14 19 27 44', v: { arr: '35 33 42 10 14 19 27 44', algo: 'shell', key: '' } }, { name: 'Merge: 38 27 43 3 9 82 10', v: { arr: '38 27 43 3 9 82 10', algo: 'merge', key: '' } },
        { name: 'Quick (Lomuto): 7 2 1 6 8 5 3 4', v: { arr: '7 2 1 6 8 5 3 4', algo: 'quick', key: '' } }, { name: 'Quick (first pivot): 35 50 15 25 80 20 90 45', v: { arr: '35 50 15 25 80 20 90 45', algo: 'quickfirst', key: '' } },
        { name: 'Heap sort: 4 10 3 5 1', v: { arr: '4 10 3 5 1', algo: 'heap', key: '' } }, { name: 'Counting: 2 5 3 0 2 3 0 3', v: { arr: '2 5 3 0 2 3 0 3', algo: 'counting', key: '' } },
        { name: 'Radix: 170 45 75 90 802 24 2 66', v: { arr: '170 45 75 90 802 24 2 66', algo: 'radix', key: '' } }, { name: 'Bucket: 0.78 0.17 0.39 …', v: { arr: '0.78 0.17 0.39 0.26 0.72 0.94 0.21 0.12 0.23 0.68', algo: 'bucket', key: '' } },
        { name: 'Inversions: 1 20 6 4 5', v: { arr: '1 20 6 4 5', algo: 'inversions', key: '' } }, { name: 'Binary search for 42', v: { arr: '3 8 12 17 23 31 42 56 64 77', algo: 'binary', key: '42' } },
        { name: 'Linear search for 3', v: { arr: '12 7 25 3 18', algo: 'linear', key: '3' } }, { name: 'Interpolation search for 64', v: { arr: '1 2 4 8 16 32 64 128', algo: 'interp', key: '64' } },
        { name: 'Jump search for 55', v: { arr: '0 1 1 2 3 5 8 13 21 34 55 89 144 233 377 610', algo: 'jump', key: '55' } }];
      el.innerHTML = shell(input('arr', 'Numbers', '5 1 4 2 8') + select('algo', 'Algorithm', [['bubble', 'Bubble sort (stops early when no swap)'], ['selection', 'Selection sort'], ['insertion', 'Insertion sort'], ['shell', 'Shell sort (gaps n/2, n/4, …, 1)'], ['merge', 'Merge sort'], ['quick', 'Quick sort, Lomuto (last element pivot)'], ['quickfirst', 'Quick sort, first element pivot'], ['heap', 'Heap sort (max-heap)'], ['counting', 'Counting sort (whole numbers ≥ 0)'], ['radix', 'Radix sort, LSD base 10 (whole numbers ≥ 0)'], ['bucket', 'Bucket sort (values in 0 to 1)'], ['inversions', 'Count inversions'], ['linear', 'Linear search'], ['binary', 'Binary search (sorted input)'], ['interp', 'Interpolation search (sorted input)'], ['jump', 'Jump search (sorted input)']], 'bubble') + input('key', 'Key to search for (search algorithms only)', ''), S,
        'Exam questions often ask "the array after the 2nd pass". Bubble: largest element bubbles to the end each pass. Selection: the minimum of the unsorted part is swapped to the front. Insertion: element i is inserted into the sorted prefix; for insertion sort, "swaps" counts element shifts. Merge sort gives the left half the extra element. Binary search uses mid = ⌊(low + high)/2⌋. Indexes start at 0.');
      wire(el, function () {
        var a = nums(v(el, 'arr')), algo = v(el, 'algo'), L = function (x) { return x.join('  '); };
        if (!a.length) throw new Error('Type some numbers first.');
        var start = '<div class="trace">Start   : ' + L(a) + '\n';
        var lines = function (arr, lab) { return arr.map(function (p, i) { var n = (lab || 'Pass ') + (i + 1); while (n.length < 8) n += ' '; return n + ': ' + L(p); }).join('\n'); };
        if (algo === 'bubble' || algo === 'selection' || algo === 'insertion') {
          var r = E.sortTrace(a, algo);
          return start + lines(r.passes) + '</div><p>Comparisons = ' + r.comparisons + ' · ' + (algo === 'insertion' ? 'shifts' : 'swaps') + ' = ' + r.swaps + '</p>';
        }
        if (algo === 'shell') { var sh = E.shellSort(a); return start + sh.passes.map(function (p) { return 'Gap ' + p.gap + (p.gap < 10 ? '   ' : '  ') + ' : ' + L(p.array); }).join('\n') + '</div><p>Comparisons = ' + sh.comparisons + ' · moves = ' + sh.moves + '</p>'; }
        if (algo === 'merge') { var m = E.mergeTrace(a); return table(['Merge', 'Left', 'Right', 'Result', 'Comparisons'], m.merges.map(function (x, i) { return [i + 1, L(x.left), L(x.right), L(x.result), x.comparisons]; })) + '<p>Sorted: ' + L(m.sorted) + ' · total comparisons = ' + m.comparisons + ' · levels = ' + m.levels + '</p>'; }
        if (algo === 'quick' || algo === 'quickfirst') { var q = E.quickTrace(a, algo === 'quick' ? 'lomuto' : 'first'); return table(['Call', 'Range', 'Pivot', 'Pivot lands at', 'Array after'], q.calls.map(function (c, i) { return [i + 1, c.low + ' … ' + c.high, c.pivot, c.pivotIndex, L(c.array)]; })) + '<p>Sorted: ' + L(q.sorted) + ' · partitions = ' + q.partitions + ' · comparisons = ' + q.comparisons + ' · swaps = ' + q.swaps + ' · depth = ' + q.depth + '</p>'; }
        if (algo === 'heap') { var h = E.heapSort(a); return start + 'Heap    : ' + L(h.built) + '\n' + lines(h.passes, 'Out ') + '</div><p>Build swaps = ' + h.buildSwaps + ' · total swaps = ' + h.swaps + '. "Out k" is the array after the k-th maximum is moved to the end.</p>'; }
        if (algo === 'counting') { var c = E.countingSort(a); return table(['Key'].concat(c.count.map(function (_, i) { return i; })), [['Count'].concat(c.count), ['Cumulative'].concat(c.cumulative)]) + '<p>Output (placed from the right): ' + L(c.output) + '</p>'; }
        if (algo === 'radix') { var rx = E.radixSort(a); return start + lines(rx.passes, 'Digit ') + '</div><p>' + rx.digits + ' digit passes, each a stable counting sort on one digit.</p>'; }
        if (algo === 'bucket') { var b = E.bucketSort(a, a.length); return table(['Bucket', 'Values (sorted inside)'], b.buckets.map(function (x, i) { return [i, x.length ? L(x) : '—']; })) + '<p>Sorted: ' + L(b.sorted) + '</p>'; }
        if (algo === 'inversions') { var iv = E.inversions(a); return '<p>Inversions = <b>' + iv.count + '</b> (the most possible for ' + a.length + ' items is ' + iv.max + ').</p>' + (iv.pairs.length ? '<p class="small">Pairs: ' + iv.pairs.slice(0, 60).map(function (p) { return '(' + p[0] + ', ' + p[1] + ')'; }).join(' ') + (iv.pairs.length > 60 ? ' …' : '') + '</p>' : ''); }
        var ks = String(v(el, 'key')).trim(); if (ks === '' || isNaN(+ks)) throw new Error('Type the key to search for.'); var key = +ks;
        if (algo === 'linear') { var ls = E.linSearch(a, key); return '<p>' + (ls.index >= 0 ? 'Found at index ' + ls.index : 'Not found') + ' after ' + ls.comparisons + ' comparison' + (ls.comparisons === 1 ? '' : 's') + '.</p>'; }
        if (algo === 'binary') { var bs = E.binSearch(a, key); return table(['Step', 'low', 'high', 'mid', 'A[mid]', 'Action'], bs.steps.map(function (s2, i) { return [i + 1, s2.low, s2.high, s2.mid, s2.value, esc(s2.action)]; })) + '<p>' + (bs.found ? 'Found at index ' + bs.index : 'Not found') + ' after ' + bs.comparisons + ' comparison' + (bs.comparisons === 1 ? '' : 's') + '.</p>'; }
        if (algo === 'interp') { var is = E.interpSearch(a, key); return table(['Probe', 'low', 'high', 'pos', 'A[pos]'], is.steps.map(function (s2, i) { return [i + 1, s2.low, s2.high, s2.pos, s2.value]; })) + '<p>' + (is.index >= 0 ? 'Found at index ' + is.index : 'Not found') + ' after ' + is.probes + ' probe' + (is.probes === 1 ? '' : 's') + '.</p>'; }
        var js = E.jumpSearch(a, key); return '<p>Step size ' + js.step + ' (⌊√n⌋). ' + js.jumps + ' jump comparison' + (js.jumps === 1 ? '' : 's') + ', then ' + js.linear + ' linear comparison' + (js.linear === 1 ? '' : 's') + (js.block ? ' in indexes ' + js.block[0] + ' … ' + js.block[1] : '') + '. ' + (js.index >= 0 ? 'Found at index ' + js.index : 'Not found') + ' after ' + js.comparisons + ' comparisons in all.</p>';
      }, S);
    } });

  /* ---------- 14. Tree lab: BST / AVL, traversals, rebuild, expression, B-tree, heap, Huffman ---------- */
  lab({ id: 'tree', name: 'Tree lab', group: 'Data structures & algorithms', exams: ['STET', 'TRE'], desc: 'BST and AVL insertion with rotations, BST deletion, rebuilding a tree from two traversals, expression trees, B-tree insertion with splits, heap operations, Huffman codes and binary-tree counts.',
    render: function (el) {
      var S = [{ name: 'BST 50 30 70 20 40 60 80', v: { keys: '50 30 70 20 40 60 80', avl: 'bst', other: '' } }, { name: 'AVL 10 20 30 40 50 25', v: { keys: '10 20 30 40 50 25', avl: 'avl', other: '' } },
        { name: 'BST delete 50 (successor)', v: { keys: '50 30 70 20 40 60 80', avl: 'del', other: '50' } }, { name: 'BST delete 50 (predecessor)', v: { keys: '50 30 70 20 40 60 80', avl: 'delp', other: '50' } },
        { name: 'Rebuild: inorder + preorder', v: { keys: 'D B E A F C G', avl: 'pre', other: 'A B D E C F G' } }, { name: 'Rebuild: inorder + postorder', v: { keys: '4 2 5 1 6 7 3 8', avl: 'post', other: '4 5 2 6 7 8 3 1' } },
        { name: 'Expression (a+b)*c-d/e', v: { keys: '(a+b)*c-d/e', avl: 'expr', other: '' } }, { name: 'Expression (5+3)*(8-2)/4', v: { keys: '(5+3)*(8-2)/4', avl: 'expr', other: '' } },
        { name: 'B-tree order 3: 1 to 7', v: { keys: '1 2 3 4 5 6 7', avl: 'btree', other: '3' } }, { name: 'B-tree order 5: 20 keys', v: { keys: '1 12 8 2 25 5 14 28 17 7 52 16 48 68 3 26 29 53 55 45', avl: 'btree', other: '5' } },
        { name: 'Max-heap: insert, delete twice', v: { keys: '15 10 20 5 30 d d', avl: 'maxheap', other: '' } }, { name: 'Min-heap: insert, delete once', v: { keys: '7 3 9 1 d', avl: 'minheap', other: '' } },
        { name: 'Huffman a45 b13 c12 d16 e9 f5', v: { keys: 'a 45, b 13, c 12, d 16, e 9, f 5', avl: 'huffman', other: '' } }, { name: 'Counts for 7 nodes', v: { keys: '7', avl: 'counts', other: '' } }];
      el.innerHTML = shell(input('keys', 'Keys, traversal, expression or symbols (see the Method)', '50 30 70 20 40 60 80') +
        select('avl', 'What to do', [['bst', 'Binary search tree: insert keys'], ['avl', 'AVL tree: insert keys with rotations'], ['del', 'BST: build, then delete (inorder successor)'], ['delp', 'BST: build, then delete (inorder predecessor)'], ['pre', 'Rebuild from inorder (above) + preorder (below)'], ['post', 'Rebuild from inorder (above) + postorder (below)'], ['expr', 'Expression tree from an infix expression'], ['btree', 'B-tree insertion (order below)'], ['maxheap', 'Max-heap operations (d = delete root)'], ['minheap', 'Min-heap operations (d = delete root)'], ['huffman', 'Huffman codes (symbol weight, …)'], ['counts', 'Binary-tree counts for n nodes']], 'bst') +
        input('other', 'Second input: keys to delete, the other traversal, or the B-tree order', ''), S,
        'Inorder of a BST is always sorted. Preorder = root, left, right; postorder = left, right, root; level order = breadth-first. AVL balance factor = height(left) − height(right) must be −1, 0 or +1; LL/RR need one rotation, LR/RL need two. Rebuilding: the first preorder key (or last postorder key) is the root; split the inorder around it. B-tree of order m: a node holding m keys splits and its key at position ⌊(m − 1)/2⌋ (counting from 0) moves up. Heaps: type numbers to insert and d to delete the root. Huffman: type pairs like “a 45, b 13”; ties go to the node made first, and 0 is the branch to the smaller node. Heights here count edges, except the BST/AVL insert view, which counts nodes on the longest path.');
      wire(el, function () {
        var mode = v(el, 'avl'), raw = String(v(el, 'keys')).trim(), other = String(v(el, 'other')).trim(), L = function (x) { return x.join(' '); };
        var trav = function (r, unit) { return table(['Traversal', 'Order'], [['Preorder', esc(L(r.pre))], ['Inorder', esc(L(r.in))], ['Postorder', esc(L(r.post))], ['Level order', esc(L(r.level))]]) + '<p>Height = ' + r.height + ' ' + unit + (r.leaves != null ? ' · leaves = ' + r.leaves : '') + '</p>'; };
        var steps = function (h, arr) { return arr.length ? '<h3>' + h + '</h3><ol class="lab-steps">' + arr.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' : ''; };
        if (mode === 'bst' || mode === 'avl') {
          var r = E.bst(nums(raw), mode === 'avl');
          return '<div id="treeSvg">' + drawTree(r.root) + '</div>' + steps('Rotations', r.log) + trav(r, '(nodes on the longest root-to-leaf path)');
        }
        if (mode === 'del' || mode === 'delp') {
          if (!other) throw new Error('Type the key(s) to delete in the second box.');
          var d = E.bstDelete(nums(raw), nums(other), mode === 'del' ? 'succ' : 'pred');
          return '<div id="treeSvg">' + drawTree(d.root) + '</div>' + steps('Deletions', d.log) + trav(d, '(edges)');
        }
        if (mode === 'pre' || mode === 'post') {
          var sp = function (x) { return String(x).split(/[\s,]+/).filter(Boolean); };
          if (!other) throw new Error('Type the ' + (mode === 'pre' ? 'preorder' : 'postorder') + ' in the second box.');
          var t = E.treeBuild(sp(raw), sp(other), mode);
          return '<div id="treeSvg">' + drawTree(t.root) + '</div>' + trav(t, '(edges)');
        }
        if (mode === 'expr') {
          var x = E.exprTree(raw);
          return table(['Form', 'Expression'], [['Prefix (preorder)', esc(x.prefix)], ['Postfix (postorder)', esc(x.postfix)], ['Fully bracketed infix', esc(x.infix)]]) + '<p>' + x.nodes + ' nodes, ' + x.leaves + ' leaves (operands), height ' + x.height + (x.value != null ? ' · value = <b>' + x.value + '</b>' : ' · contains letters, so no value') + '</p>';
        }
        if (mode === 'btree') {
          var m = +(other || 3); if (!(m >= 3 && m <= 10)) throw new Error('Type an order from 3 to 10 in the second box.');
          var b = E.btree(nums(raw), m);
          return '<div class="trace">' + b.levels.map(function (lev, i) { return 'Level ' + (i + 1) + ': ' + lev.map(function (n) { return '[' + n.join(' ') + ']'; }).join('  '); }).join('\n') + '</div><p>' + b.height + ' levels · ' + b.nodes + ' nodes · ' + b.splits + ' split' + (b.splits === 1 ? '' : 's') + '</p>' + steps('Splits', b.log);
        }
        if (mode === 'maxheap' || mode === 'minheap') {
          var ops = String(raw).split(/[\s,]+/).filter(Boolean).map(function (o) { if (/^d$/i.test(o)) return 'd'; if (isNaN(+o)) throw new Error('"' + o + '" is not a number or d.'); return +o; });
          var h = E.heapOps(ops, mode === 'maxheap' ? 'max' : 'min');
          return table(['Step', 'Operation', 'Array after'], h.steps.map(function (s, i) { return [i + 1, esc(s.op) + (s.removed != null ? ' (removed ' + s.removed + ')' : ''), '[' + s.heap.join(', ') + ']']; })) + (h.heap.length ? '<div id="treeSvg">' + drawTree(heapNode(h.heap, 0)) + '</div>' : '<p>The heap is empty.</p>');
        }
        if (mode === 'huffman') {
          var pairs = raw.split(/[,;\n]+/).map(function (s) { return s.trim(); }).filter(Boolean).map(function (s) { var p = s.split(/[\s:=]+/); if (p.length !== 2 || isNaN(+p[1]) || +p[1] <= 0) throw new Error('Write each symbol as “name weight”, for example “a 45”.'); return [p[0], +p[1]]; });
          var hf = E.huffman(pairs);
          return table(['Symbol', 'Weight', 'Code', 'Length'], pairs.map(function (p) { return [esc(p[0]), p[1], hf.codes[p[0]], hf.lengths[p[0]]]; })) + steps('Merges (two smallest each time)', hf.merges) + '<p>Total = ' + hf.totalBits + ' · average = ' + hf.avgBits + ' bits per symbol (fixed-length code: ' + hf.fixedBits + ' bits each)</p>';
        }
        var n = +raw; if (!(n >= 1 && n <= 20 && n === Math.floor(n))) throw new Error('Type a whole number of nodes from 1 to 20.');
        var c = E.binTree(n);
        return table(['Quantity', 'Value'], [['Edges', c.edges], ['NULL links', c.nullLinks], ['Smallest height (complete tree)', c.minHeight], ['Largest height (chain)', c.maxHeight], ['Different shapes (Catalan number)', c.shapes], ['Labelled trees (shapes × n!)', c.labelled]]);
      }, S);
    } });
  function heapNode(a, i) { return i < a.length ? { k: a[i], l: heapNode(a, 2 * i + 1), r: heapNode(a, 2 * i + 2) } : null; }
  function drawTree(root) {
    if (!root) return '';
    var pos = [], x = 0, maxD = 0;
    (function walk(n, d) { if (!n) return; walk(n.l, d + 1); pos.push({ n: n, x: x++, d: d }); if (d > maxD) maxD = d; walk(n.r, d + 1); })(root, 0);
    var W = Math.max(300, pos.length * 46), H = (maxD + 1) * 60 + 20;
    pos.forEach(function (p) { p.cx = 30 + p.x * ((W - 60) / Math.max(1, pos.length - 1)); p.cy = 30 + p.d * 60; });
    var find = function (n) { for (var i = 0; i < pos.length; i++) if (pos[i].n === n) return pos[i]; return null; };
    var lines = '', circles = '';
    pos.forEach(function (a) { [a.n.l, a.n.r].forEach(function (c) { if (c) { var b = find(c); lines += '<line x1="' + a.cx + '" y1="' + a.cy + '" x2="' + b.cx + '" y2="' + b.cy + '" stroke="currentColor" opacity=".5"/>'; } }); circles += '<circle cx="' + a.cx + '" cy="' + a.cy + '" r="16" fill="var(--brand-soft)" stroke="var(--brand)"/><text x="' + a.cx + '" y="' + (a.cy + 4) + '" text-anchor="middle" font-size="12" fill="var(--ink)">' + esc(String(a.n.k)) + '</text>'; });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;max-height:360px;color:var(--ink2)" role="img" aria-label="Tree diagram">' + lines + circles + '</svg>';
  }

  /* ---------- 15. Graph algorithms ---------- */
  lab({ id: 'graph', name: 'Graph algorithms lab', group: 'Data structures & algorithms', exams: ['STET', 'TRE'], desc: 'BFS, DFS, Dijkstra, Prim and Kruskal on your own weighted graph, with step tables.',
    render: function (el) {
      var S = [{ name: 'Weighted 5-node graph', v: { edges: 'A-B 4\nA-C 2\nB-C 1\nB-D 5\nC-D 8\nC-E 10\nD-E 2', src: 'A', dir: 'u' } }, { name: 'CLRS Dijkstra (directed)', v: { edges: 's->t 10\ns->y 5\nt->x 1\nt->y 2\ny->t 3\ny->x 9\ny->z 2\nx->z 4\nz->x 6\nz->s 7', src: 's', dir: 'd' } }];
      el.innerHTML = shell('<label class="f" for="lab-edges">Edges, one per line: A-B 4 (or A->B 4 for directed)</label><textarea id="lab-edges" name="edges" rows="7">A-B 4\nA-C 2\nB-C 1\nB-D 5\nC-D 8\nC-E 10\nD-E 2</textarea>' + input('src', 'Start vertex', 'A') + select('dir', 'Graph type', [['u', 'Undirected'], ['d', 'Directed']], 'u'), S,
        'BFS uses a queue (level by level); DFS goes deep first (recursion/stack). Neighbours are visited in alphabetical order, which is the usual exam assumption. Dijkstra: pick the unvisited vertex with the smallest tentative distance, relax its edges. Prim grows one tree from the start; Kruskal adds the cheapest edge that does not form a cycle.');
      wire(el, function () {
        var g = E.parseGraph(v(el, 'edges'), v(el, 'dir') === 'd'), s = v(el, 'src').trim();
        if (!g.adj[s]) throw new Error('Start vertex ' + s + ' is not in the graph.');
        var out = '<p><strong>BFS:</strong> ' + E.bfs(g, s).join(' → ') + '<br><strong>DFS:</strong> ' + E.dfs(g, s).join(' → ') + '</p>';
        try { var d = E.dijkstra(g, s); out += '<h3>Dijkstra from ' + esc(s) + '</h3>' + table(['Step', 'Picked'].concat(g.nodes), d.steps.map(function (st, i) { return [i + 1, st.pick].concat(g.nodes.map(function (n) { return st.dist[n] === Infinity ? '∞' : st.dist[n]; })); })) + table(['Vertex', 'Distance', 'Path'], g.nodes.map(function (n) { return [n, d.dist[n] === Infinity ? '∞' : d.dist[n], d.paths[n] ? d.paths[n].join(' → ') : 'unreachable']; })); } catch (e) { out += '<p class="err">' + esc(e.message) + '</p>'; }
        if (v(el, 'dir') === 'u') { var p = E.prim(g, s), k = E.kruskal(g); out += '<h3>Minimum spanning tree</h3><p><strong>Prim</strong> (from ' + esc(s) + '): ' + p.tree.map(function (e) { return e.u + '-' + e.v + '(' + e.w + ')'; }).join(', ') + ' — total ' + p.total + '</p><p><strong>Kruskal</strong>:</p><ol class="lab-steps">' + k.steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><p>Total weight ' + k.total + (k.spanning ? '' : ' (graph is not connected: spanning forest)') + '</p>'; }
        return out;
      }, S);
    } });

  /* ---------- Array lab (DS.1) ---------- */
  lab({ id: 'array', name: 'Array and matrix storage lab', group: 'Data structures & algorithms', exams: ['STET', 'TRE'], desc: 'Address of any element of a 1-D, 2-D or 3-D array in row-major or column-major order, shifts for insertions and deletions, the position of an element of a triangular or tridiagonal matrix, and the triplet form and transpose of a sparse matrix.',
    render: function (el) {
      var S = [
        { name: '2-D row-major A[1..10][1..15]', v: { mode: 'addr', base: '100', w: '2', bounds: '1..10, 1..15', idx: '5, 8', order: 'row' } },
        { name: '2-D column-major, same array', v: { mode: 'addr', base: '100', w: '2', bounds: '1..10, 1..15', idx: '5, 8', order: 'col' } },
        { name: 'Negative bounds A[-2..2][2..22]', v: { mode: 'addr', base: '1000', w: '4', bounds: '-2..2, 2..22', idx: '1, 5', order: 'row' } },
        { name: '3-D array A[1..5][1..4][1..3]', v: { mode: 'addr', base: '2000', w: '4', bounds: '1..5, 1..4, 1..3', idx: '3, 2, 2', order: 'row' } },
        { name: 'Insert then delete', v: { mode: 'ops', arr: '10 20 30 40 50', ops: 'i 2 15; d 4' } },
        { name: 'Lower triangular a74 (n = 10)', v: { mode: 'mat', n: '10', i: '7', j: '4', kind: 'lower', order: 'row' } },
        { name: 'Tridiagonal a50,51 (n = 100)', v: { mode: 'mat', n: '100', i: '50', j: '51', kind: 'tri', order: 'row' } },
        { name: 'Sparse 4 × 5 matrix', v: { mode: 'sparse', matrix: '0 3 0 0 0; 0 0 0 8 0; 5 0 0 0 6; 0 0 9 0 0' } }];
      el.innerHTML = shell(
        select('mode', 'What to work out', [['addr', 'Address of an array element'], ['ops', 'Insert and delete with shifts'], ['mat', 'Triangular, diagonal or tridiagonal position'], ['sparse', 'Sparse matrix: triplets and transpose']], 'addr') +
        '<div data-m="addr">' + input('base', 'Base address B', '100') + input('w', 'Bytes per element w', '2') +
        input('bounds', 'Index ranges, one per dimension (e.g. 1..10, 1..15)', '1..10, 1..15') + input('idx', 'Indexes of the element (e.g. 5, 8)', '5, 8') + '</div>' +
        '<div data-m="addr mat">' + select('order', 'Storage order', [['row', 'Row-major'], ['col', 'Column-major']], 'row') + '</div>' +
        '<div data-m="ops">' + input('arr', 'Array (space separated)', '10 20 30 40 50') + input('ops', 'Operations: i position value; d position (positions from 1)', 'i 2 15; d 4') + '</div>' +
        '<div data-m="mat">' + input('n', 'Order n of the matrix', '10') + select('kind', 'Matrix kind', [['lower', 'Lower triangular'], ['upper', 'Upper triangular'], ['diag', 'Diagonal'], ['tri', 'Tridiagonal']], 'lower') +
        input('i', 'Row i (from 1)', '7') + input('j', 'Column j (from 1)', '4') + '</div>' +
        '<div data-m="sparse">' + input('matrix', 'Matrix rows separated by ; (numbers by spaces)', '0 3 0 0 0; 0 0 0 8 0; 5 0 0 0 6; 0 0 9 0 0') + '</div>',
        S, 'Row-major: B + w[(i − Lr) × columns + (j − Lc)]. Column-major: B + w[(j − Lc) × rows + (i − Lr)]. Insert at p shifts n − p + 1 elements, delete shifts n − p. Lower triangular row-major k = i(i − 1)/2 + j; tridiagonal k = 2i + j − 2. Triplet form needs 3(t + 1) cells.');
      var show = function () { var md0 = v(el, 'mode'); BEA.$$('[data-m]', el).forEach(function (d) { d.style.display = d.getAttribute('data-m').split(' ').indexOf(md0) >= 0 ? '' : 'none'; }); };
      el.querySelector('[name=mode]').addEventListener('change', show);
      wire(el, function () {
        show();
        var mode = v(el, 'mode');
        if (mode === 'addr') {
          var dims = v(el, 'bounds').split(',').map(function (x) { var m = x.trim().match(/^(-?\d+)\s*(?:\.\.|…|:)\s*(-?\d+)$/); if (!m) throw new Error('Write each range like 1..10 (got "' + x.trim() + '").'); return [+m[1], +m[2]]; });
          var idx = nums(v(el, 'idx')), ord = v(el, 'order'), r = E.arrAddr(+v(el, 'base'), +v(el, 'w'), dims, idx, ord), o = E.arrAddr(+v(el, 'base'), +v(el, 'w'), dims, idx, ord === 'row' ? 'col' : 'row');
          return '<h3>' + (ord === 'row' ? 'Row-major' : 'Column-major') + ' address</h3>' + table(['Quantity', 'Value'], [['Sizes of the dimensions', r.sizes.join(' × ')], ['Elements in the array', r.total], ['Elements before this one', esc(r.terms) + ' = ' + r.offset], ['Address', '<strong>' + v(el, 'base') + ' + ' + v(el, 'w') + ' × ' + r.offset + ' = ' + r.address + '</strong>'], ['Size in bytes', r.bytes], ['Address of the last element', r.last]]) +
            '<p>In ' + (ord === 'row' ? 'column-major' : 'row-major') + ' order the same element would be at ' + o.address + ' (' + o.offset + ' elements before it).</p>';
        }
        if (mode === 'ops') {
          var ops = v(el, 'ops').split(';').map(function (x) { return x.trim(); }).filter(Boolean).map(function (x) { var q = x.split(/\s+/); if (q[0] === 'i' && q.length === 3) return ['i', +q[1], +q[2]]; if (q[0] === 'd' && q.length === 2) return ['d', +q[1]]; throw new Error('Write operations like "i 2 15" or "d 4" (got "' + x + '").'); });
          var a = E.arrOps(nums(v(el, 'arr')), ops);
          return '<h3>Shifts step by step</h3>' + table(['Operation', 'Shifts', 'Array after'], a.steps.map(function (s) { return [esc(s.op), s.shifts, s.array.join(' ')]; })) + '<p><strong>Final array: ' + a.array.join(' ') + '; total shifts ' + a.shifts + '</strong></p>';
        }
        if (mode === 'mat') {
          var m = E.matIndex(+v(el, 'n'), +v(el, 'i'), +v(el, 'j'), v(el, 'kind'), v(el, 'order'));
          return '<h3>Packed storage</h3>' + table(['Quantity', 'Value'], [['Cells stored', m.count], ['Cells in the full matrix', m.full], ['Cells saved', m.saved], ['Position of a<sub>' + v(el, 'i') + ',' + v(el, 'j') + '</sub> (from 1)', m.zero ? 'not stored: this element is always 0' : '<strong>' + m.k + '</strong>']]);
        }
        var M = v(el, 'matrix').split(';').map(function (x) { return x.trim(); }).filter(Boolean).map(nums), sp = E.sparse(M);
        var trip = function (h, list) { return table(['Row', 'Column', 'Value'], [h.map(function (x) { return '<strong>' + x + '</strong>'; })].concat(list)); };
        return '<h3>Triplet form (0-based, header first)</h3>' + trip([sp.rows, sp.cols, sp.nonZero], sp.triplets) + '<h3>Transpose</h3>' + trip([sp.cols, sp.rows, sp.nonZero], sp.transpose) +
          '<p>Dense form ' + sp.denseCells + ' cells; triplet form 3 × (' + sp.nonZero + ' + 1) = ' + sp.tripletCells + ' cells. Sparsity ' + Math.round(sp.sparsity * 100) + '%. ' + (sp.worthIt ? 'The triplet form is smaller.' : 'The triplet form is NOT smaller here.') + '</p>';
      }, S);
    } });

  /* ---------- Linked list lab (DS.2) ---------- */
  lab({ id: 'linkedlist', name: 'Linked list lab', group: 'Data structures & algorithms', exams: ['STET', 'TRE'], desc: 'Run insertions, deletions and searches on singly, doubly or circular lists with the moves and comparisons for each; trace a reversal; find the middle and k-th-from-end nodes; detect a loop with Floyd’s method; solve the Josephus problem; add and multiply polynomials stored as lists.',
    render: function (el) {
      var S = [
        { name: 'Singly list: mixed operations', v: { mode: 'ops', list: '10 20 30 40', ops: 'ib 5; ie 50; ip 3 15; dv 30; s 40', kind: 'single' } },
        { name: 'Doubly list with tail', v: { mode: 'ops', list: '10 20 30 40', ops: 'ie 50; de; dp 2', kind: 'doubletail' } },
        { name: 'Circular list with tail', v: { mode: 'ops', list: '10 20 30', ops: 'ib 5; ie 40; db; de', kind: 'circular' } },
        { name: 'Reverse 1 2 3 4', v: { mode: 'rev', list: '1 2 3 4' } },
        { name: 'Middle and 3rd from end', v: { mode: 'find', list: '3 8 1 9 4 7 2', k: '3' } },
        { name: 'Floyd: 10 nodes, loop to 4', v: { mode: 'floyd', n: '10', k: '4' } },
        { name: 'Josephus n = 7, k = 3', v: { mode: 'jos', n: '7', k: '3' } },
        { name: 'Add two polynomials', v: { mode: 'poly', p: '3x^4 + 2x^2 + 1', q: '5x^3 - 2x^2 + 4x', op: 'add' } },
        { name: 'Multiply (x^2+x+1)(x-1)', v: { mode: 'poly', p: 'x^2 + x + 1', q: 'x - 1', op: 'mul' } }];
      el.innerHTML = shell(
        select('mode', 'What to do', [['ops', 'Insert, delete and search'], ['rev', 'Reverse a list'], ['find', 'Middle node and k-th from the end'], ['floyd', 'Loop detection (Floyd)'], ['jos', 'Josephus problem'], ['poly', 'Polynomial addition or multiplication']], 'ops') +
        '<div data-m="ops rev find">' + input('list', 'List values (space separated, first is the head)', '10 20 30 40') + '</div>' +
        '<div data-m="ops">' + input('ops', 'Operations: ib v, ie v, ip k v, is v (sorted), db, de, dp k, dv v, s v; separated by ;', 'ib 5; ie 50; ip 3 15; dv 30; s 40') +
        select('kind', 'List kind', [['single', 'Singly linked, head only'], ['singletail', 'Singly linked, head and tail'], ['double', 'Doubly linked, head only'], ['doubletail', 'Doubly linked, head and tail'], ['circular', 'Circular, tail pointer only']], 'single') + '</div>' +
        '<div data-m="floyd jos">' + input('n', 'n (number of nodes or people)', '10') + '</div>' +
        '<div data-m="find floyd jos">' + input('k', 'k (k-th from end; node the last node links back to, 0 for none; Josephus step)', '4') + '</div>' +
        '<div data-m="poly">' + input('p', 'P(x), e.g. 3x^4 + 2x^2 + 1', '3x^4 + 2x^2 + 1') + input('q', 'Q(x)', '5x^3 - 2x^2 + 4x') + select('op', 'Operation', [['add', 'P + Q'], ['mul', 'P × Q']], 'add') + '</div>',
        S, 'Insert after p: new→next = p→next, then p→next = new. Moves count p = p→next steps; comparisons count data comparisons. Reversal: next = curr→next; curr→next = prev; prev = curr; curr = next. Floyd: slow 1 step, fast 2 steps; restart one at the head to find the loop start. Polynomial addition merges two lists sorted by decreasing power.');
      var show = function () { var md0 = v(el, 'mode'); BEA.$$('[data-m]', el).forEach(function (d) { d.style.display = d.getAttribute('data-m').split(' ').indexOf(md0) >= 0 ? '' : 'none'; }); };
      el.querySelector('[name=mode]').addEventListener('change', show);
      function poly(sv) {
        var str = sv.replace(/\s+/g, '').replace(/−/g, '-'); if (!str) throw new Error('Enter a polynomial.');
        var terms = str.replace(/-/g, '+-').split('+').filter(Boolean).map(function (tm) {
          var m = tm.match(/^(-?\d*)(x(?:\^(\d+))?)?$/);
          if (!m || ((m[1] === '' || m[1] === '-') && !m[2])) throw new Error('Cannot read the term "' + tm + '". Write terms like 3x^2, -x, 7.');
          var c = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], e = m[2] ? (m[3] ? +m[3] : 1) : 0; return [c, e];
        });
        var mp = {}; terms.forEach(function (x) { mp[x[1]] = (mp[x[1]] || 0) + x[0]; });
        return Object.keys(mp).map(Number).sort(function (a, b) { return b - a; }).filter(function (e) { return mp[e] !== 0; }).map(function (e) { return [mp[e], e]; });
      }
      function nodes(ts) { return ts.map(function (x) { return '[' + x[0] + ' | ' + x[1] + ']'; }).join(' → ') + ' → NULL'; }
      wire(el, function () {
        show();
        var mode = v(el, 'mode');
        if (mode === 'ops') {
          var kd = v(el, 'kind'), opts = { kind: kd.indexOf('double') === 0 ? 'double' : kd === 'circular' ? 'circular' : 'single', tail: /tail/.test(kd) };
          var ops = v(el, 'ops').split(';').map(function (x) { return x.trim(); }).filter(Boolean).map(function (x) {
            var q = x.split(/\s+/), c = q[0], need = { ib: 1, ie: 1, is: 1, dv: 1, s: 1, dp: 1, ip: 2, db: 0, de: 0 }[c];
            if (need == null || q.length !== need + 1) throw new Error('Cannot read the operation "' + x + '".');
            return [c].concat(q.slice(1).map(function (z) { if (isNaN(+z)) throw new Error('"' + z + '" is not a number.'); return +z; }));
          });
          var r = E.llOps(nums(v(el, 'list')), ops, opts), arrowS = opts.kind === 'double' ? ' ⇄ ' : ' → ';
          return '<h3>Step by step</h3>' + table(['Operation', 'Moves', 'Comparisons', 'List after'], r.steps.map(function (s) { return [esc(s.op), s.moves, s.comparisons, (s.list.join(arrowS) || 'empty') + (opts.kind === 'circular' && s.list.length ? ' (→ back to ' + s.list[0] + ')' : '')]; })) +
            '<p><strong>Final list: ' + (r.list.join(arrowS) || 'empty') + '. Total moves ' + r.moves + ', comparisons ' + r.comparisons + '.</strong></p>';
        }
        if (mode === 'rev') {
          var rv = E.llReverse(nums(v(el, 'list')));
          return '<h3>Iterative reversal</h3>' + table(['Iteration', 'prev', 'curr', 'next', 'Reversed part', 'Still to do'], rv.steps.map(function (s, i) { return [i + 1, s.prev == null ? 'NULL' : s.prev, s.curr, s.next == null ? 'NULL' : s.next, s.reversed.join(' → ') + ' → NULL', s.rest.length ? s.rest.join(' → ') + ' → NULL' : '—']; })) +
            '<p><strong>Reversed: ' + rv.reversed.join(' → ') + '; head = ' + rv.head + '; ' + rv.linkChanges + ' links changed.</strong></p>';
        }
        if (mode === 'find') {
          var L = nums(v(el, 'list')), kk = v(el, 'k').trim(), f = E.llFind(L, kk === '' ? null : +kk);
          return '<h3>Two-pointer results</h3>' + table(['Quantity', 'Value'], [['Middle node (slow/fast, second middle when even)', '<strong>' + f.middle + '</strong> at node ' + f.middlePos], ['Loop iterations', f.iterations]].concat(f.kthFromEnd != null ? [[kk + '-th node from the end', '<strong>' + f.kthFromEnd + '</strong> at node ' + f.kthPos]] : []));
        }
        if (mode === 'floyd') {
          var n = +v(el, 'n'), to = +v(el, 'k'); if (!(n >= 1) || !(to >= 0) || to > n) throw new Error('Use n ≥ 1 and a loop target between 0 and n.');
          var fl = E.floyd(n, to);
          return '<h3>Floyd’s cycle detection</h3>' + (fl.loop ? table(['Quantity', 'Value'], [['Slow and fast meet at node', '<strong>' + fl.meetAt + '</strong> after ' + fl.steps + ' steps'], ['Loop starts at node', '<strong>' + fl.loopStart + '</strong> (' + fl.phase2 + ' steps after restarting at node 1)'], ['Loop length', fl.loopLength + ' nodes']]) : '<p><strong>No loop: fast reached NULL after ' + fl.steps + ' steps.</strong></p>');
        }
        if (mode === 'jos') {
          var j = E.josephus(+v(el, 'n'), +v(el, 'k'));
          return '<h3>Josephus problem</h3><p>Order of leaving: ' + j.order.join(', ') + '</p><p><strong>Survivor: ' + j.survivor + '</strong>' + (j.formula ? ' (formula for k = 2: ' + esc(j.formula) + ')' : '') + '</p>';
        }
        var P = poly(v(el, 'p')), Q = poly(v(el, 'q')), res = v(el, 'op') === 'mul' ? E.polyMul(P, Q) : E.polyAdd(P, Q);
        return '<h3>Polynomials as lists (coefficient | exponent)</h3>' + table(['List', 'Nodes'], [['P', nodes(P)], ['Q', nodes(Q)], ['Result', nodes(res.terms)]]) +
          '<p><strong>Result: ' + esc(res.text) + '</strong> (' + (res.products != null ? res.products + ' products before combining' : res.comparisons + ' exponent comparisons') + ', ' + res.nodes + ' nodes).</p>';
      }, S);
    } });

  /* ---------- 16. Stack and queue lab (DS.3) ---------- */
  lab({ id: 'stack', name: 'Stack and queue lab', group: 'Data structures & algorithms', exams: ['STET', 'TRE'], desc: 'Convert infix to postfix and prefix with the stack after each symbol, evaluate postfix and prefix, run push and pop on array, linked and shared stacks, check brackets, test which output orders a stack or deque can give, trace linear and circular queues, deques, priority queues and a queue made of two stacks, and count Tower of Hanoi moves and recursive calls.',
    render: function (el) {
      var S = [
        { name: 'A+B*C-D/E', v: { mode: 'conv', inf: 'A+B*C-D/E', post: '2 3 4 * + 5 -', pre: '- * 2 3 / 8 4' } },
        { name: '(A+B)*(C-D)^E^F', v: { mode: 'conv', inf: '(A+B)*(C-D)^E^F', post: '6 2 3 + - 3 8 2 / + * 2 ^ 3 +', pre: '+ 9 * 2 6' } },
        { name: 'Array stack, MAX 4', v: { mode: 'stack', ops: 'push 10, push 20, push 30, pop, push 40, peek, push 50, push 60, pop, pop', cap: '4' } },
        { name: 'Two stacks in 6 cells', v: { mode: 'two', ops: 'push1 1, push1 2, push2 9, push2 8, push2 7, push1 3, push1 4', cap: '6' } },
        { name: 'Bracket check', v: { mode: 'br', br: '{[(a+b)*c]-(d/e)}' } },
        { name: 'Stack output 4 1 3 2?', v: { mode: 'seq', inp: '1 2 3 4', out: '4 1 3 2', kind: 'stack' } },
        { name: 'Circular queue, MAX 5', v: { mode: 'queue', ops: 'enq 10, enq 20, enq 30, enq 40, enq 50, deq, deq, enq 60, enq 70, deq', cap: '5', qk: 'circular' } },
        { name: 'Deque', v: { mode: 'deque', ops: 'ir 1, ir 2, if 3, ir 4, df, dr', dk: 'none' } },
        { name: 'Priority queue', v: { mode: 'pq', ops: 'ins A 3, ins B 1, ins C 2, ins D 1, del, del, ins E 0, del', pk: 'min' } },
        { name: 'Queue from two stacks', v: { mode: 'tsq', ops: 'enq 1, enq 2, enq 3, deq, enq 4, deq, deq, deq' } },
        { name: 'Tower of Hanoi, 3 disks', v: { mode: 'hanoi', n: '3', k: '', rf: 'fib', rn: '5' } }];
      el.innerHTML = shell(
        select('mode', 'What to do', [['conv', 'Infix → postfix and prefix; evaluate'], ['stack', 'Stack: push, pop, peek'], ['two', 'Two stacks in one array'], ['br', 'Balanced brackets'], ['seq', 'Possible output order?'], ['queue', 'Queue: linear or circular'], ['deque', 'Deque'], ['pq', 'Priority queue'], ['tsq', 'Queue made of two stacks'], ['hanoi', 'Tower of Hanoi and recursion counts']], 'conv') +
        '<div data-m="conv">' + input('inf', 'Infix expression', 'A+B*C-D/E') + input('post', 'Postfix to evaluate (space separated numbers)', '2 3 4 * + 5 -') + input('pre', 'Prefix to evaluate (space separated numbers)', '- * 2 3 / 8 4') + '</div>' +
        '<div data-m="stack two queue deque pq tsq">' + input('ops', 'Operations, separated by commas (see the note below for each mode)', 'push 10, push 20, pop') + '</div>' +
        '<div data-m="stack two queue">' + input('cap', 'Array size MAX (leave empty in stack mode for a linked stack)', '4') + '</div>' +
        '<div data-m="queue">' + select('qk', 'Queue kind', [['linear', 'Linear (front = rear = −1)'], ['circular', 'Circular (front = rear = −1, all MAX cells used)'], ['gap', 'Circular (front = rear = 0, one cell kept empty)']], 'circular') + '</div>' +
        '<div data-m="deque">' + select('dk', 'Restriction', [['none', 'None (both ends)'], ['input', 'Input-restricted (insert at rear only)'], ['output', 'Output-restricted (delete at front only)']], 'none') + '</div>' +
        '<div data-m="pq">' + select('pk', 'Who is served first', [['min', 'Smallest priority number'], ['max', 'Largest priority number']], 'min') + '</div>' +
        '<div data-m="br">' + input('br', 'Expression with brackets', '{[(a+b)*c]-(d/e)}') + '</div>' +
        '<div data-m="seq">' + input('inp', 'Input order (space separated)', '1 2 3 4') + input('out', 'Wanted output order', '4 1 3 2') + select('kind', 'Through a', [['stack', 'Stack'], ['queue', 'Queue'], ['input', 'Input-restricted deque'], ['output', 'Output-restricted deque']], 'stack') + '</div>' +
        '<div data-m="hanoi">' + input('n', 'Number of disks n (1 to 30)', '3', 'number') + input('k', 'Which disk moves at move number (optional)', '') + select('rf', 'Recursive function to count', [['fib', 'Naive Fibonacci fib(n)'], ['fact', 'Factorial fact(n)']], 'fib') + input('rn', 'n for the recursive function', '5', 'number') + '</div>',
        S, 'Operations: stack mode push x, pop, peek; two stacks push1 x, push2 x, pop1, pop2; queue enq x, deq; deque if x, ir x, df, dr; priority queue ins x p, del; two-stack queue enq x, deq. Precedence: ^ (right-associative) > * / > + − (left-associative). Postfix evaluation: first pop is the right operand. Circular queue: next = (i + 1) % MAX; full when (rear + 1) % MAX == front.');
      var show = function () { var md0 = v(el, 'mode'); BEA.$$('[data-m]', el).forEach(function (d) { d.style.display = d.getAttribute('data-m').split(' ').indexOf(md0) >= 0 ? '' : 'none'; }); };
      el.querySelector('[name=mode]').addEventListener('change', show);
      var val = function (z) { return z !== '' && !isNaN(+z) ? +z : z; };
      function ops(allowed) {
        return v(el, 'ops').split(',').map(function (x) { return x.trim(); }).filter(Boolean).map(function (x) {
          var q = x.split(/\s+/), need = allowed[q[0]];
          if (need == null || q.length !== need + 1) throw new Error('Cannot read the operation "' + x + '". Allowed: ' + Object.keys(allowed).join(', ') + '.');
          return [q[0]].concat(q.slice(1).map(val));
        });
      }
      var list = function (a) { return a.length ? a.join(', ') : 'empty'; };
      wire(el, function () {
        show();
        var mode = v(el, 'mode'), cap = +v(el, 'cap');
        if (mode === 'conv') {
          var r = E.infixToPostfix(v(el, 'inf')), p = E.infixToPrefix(v(el, 'inf')), o = '';
          o += '<h3>Infix → postfix</h3>' + table(['Symbol', 'Stack', 'Output'], r.steps.map(function (s) { return [esc(s.tok), esc(s.stack) || '—', esc(s.out) || '—']; })) + '<p><strong>Postfix: ' + esc(r.postfix) + '</strong></p>';
          o += '<h3>Infix → prefix</h3><p>Reversed with brackets swapped: ' + esc(p.reversedInfix) + '</p>' + table(['Symbol', 'Stack', 'Output'], p.steps.map(function (s) { return [esc(s.tok), esc(s.stack) || '—', esc(s.out) || '—']; })) + '<p>Output ' + esc(p.beforeReverse) + ', reversed: <strong>Prefix: ' + esc(p.prefix) + '</strong></p>';
          if (v(el, 'post').trim()) { var ev = E.evalPostfix(v(el, 'post')); o += '<h3>Postfix evaluation</h3><div class="trace">' + ev.steps.map(esc).join('\n') + '</div><p><strong>Value = ' + ev.value + '</strong></p>'; }
          if (v(el, 'pre').trim()) { var ep = E.evalPrefix(v(el, 'pre')); o += '<h3>Prefix evaluation (right to left)</h3><div class="trace">' + ep.steps.map(esc).join('\n') + '</div><p><strong>Prefix value = ' + ep.value + '</strong></p>'; }
          return o;
        }
        if (mode === 'stack') {
          var st = E.stackOps(ops({ push: 1, pop: 0, peek: 0 }), v(el, 'cap').trim() === '' ? 0 : cap);
          return '<h3>Step by step</h3>' + table(['Operation', 'Result', 'Stack (bottom → top)', 'top'], st.steps.map(function (s) { return [esc(s.op), esc(s.result), esc(list(s.stack)), s.top]; })) +
            '<p><strong>Final stack: ' + esc(list(st.stack)) + '; top = ' + st.top + '. Popped: ' + esc(list(st.popped)) + '. Overflows ' + st.overflows + ', underflows ' + st.underflows + '.</strong></p>';
        }
        if (mode === 'two') {
          if (!(cap >= 1)) throw new Error('Enter the array size.');
          var tw = E.twoStacks(cap, ops({ push1: 1, push2: 1, pop1: 0, pop2: 0 }));
          return '<h3>Step by step</h3>' + table(['Operation', 'Result', 'top1', 'top2', 'Stack 1', 'Stack 2']
            , tw.steps.map(function (s) { return [esc(s.op), esc(s.result), s.top1, s.top2, esc(list(s.s1)), esc(list(s.s2))]; })) +
            '<p><strong>top1 = ' + tw.top1 + ', top2 = ' + tw.top2 + ', free cells ' + tw.free + ', overflows ' + tw.overflows + '.</strong></p>';
        }
        if (mode === 'br') {
          var b = E.balanced(v(el, 'br'));
          return '<h3>Bracket stack</h3>' + table(['Position', 'Bracket', 'Action', 'Stack after'], b.steps.map(function (s) { return [s.pos, esc(s.ch), esc(s.action), esc(s.stack) || '—']; })) +
            '<p><strong>' + (b.balanced ? 'Balanced' : 'Not balanced: ' + esc(b.reason) + ' (position ' + b.at + ')') + '. Deepest stack: ' + b.maxDepth + '.</strong></p>';
        }
        if (mode === 'seq') {
          var sq = E.seqPossible(v(el, 'inp').trim().split(/\s+/).map(val), v(el, 'out').trim().split(/\s+/).map(val), v(el, 'kind'));
          return '<p><strong>' + (sq.possible ? 'Possible' : 'Impossible') + '.</strong></p>' + (sq.possible ? '<div class="trace">' + sq.ops.map(esc).join('\n') + '</div>' : '') +
            (sq.count != null ? '<p>Possible output orders for this input: ' + sq.count + ' of ' + sq.permutations + (sq.catalan ? ' (Catalan number ' + sq.catalan + ')' : '') + '.</p>' : '');
        }
        if (mode === 'queue') {
          if (!(cap >= 1)) throw new Error('Enter the array size.');
          var q = E.queueOps(ops({ enq: 1, deq: 0 }), cap, v(el, 'qk'));
          return '<h3>Step by step</h3>' + table(['Operation', 'Result', 'front', 'rear', 'Array cells 0 … ' + (cap - 1)], q.steps.map(function (s) { return [esc(s.op), esc(s.result), s.front, s.rear, s.slots.map(function (x) { return x == null ? '·' : esc(String(x)); }).join(' | ')]; })) +
            '<p><strong>Queue (front → rear): ' + esc(list(q.queue)) + '; front = ' + q.front + ', rear = ' + q.rear + ', count ' + q.count + ' of ' + q.capacity + '. Dequeued: ' + esc(list(q.deleted)) + '. Overflows ' + q.overflows + ', underflows ' + q.underflows + '.</strong></p>';
        }
        if (mode === 'deque') {
          var d = E.dequeOps([], ops({ 'if': 1, ir: 1, df: 0, dr: 0 }), v(el, 'dk') === 'none' ? null : v(el, 'dk'));
          return '<h3>Step by step</h3>' + table(['Operation', 'Result', 'Deque (front → rear)'], d.steps.map(function (s) { return [esc(s.op), esc(s.result), esc(list(s.deque))]; })) + '<p><strong>Deleted: ' + esc(list(d.deleted)) + '; left: ' + esc(list(d.deque)) + '.</strong></p>';
        }
        if (mode === 'pq') {
          var pq = E.pqOps(ops({ ins: 2, del: 0 }), v(el, 'pk'));
          return '<h3>Step by step</h3>' + table(['Operation', 'Result', 'Waiting (value(priority))'], pq.steps.map(function (s) { return [esc(s.op), esc(s.result), esc(list(s.queue))]; })) + '<p><strong>Served: ' + esc(list(pq.deleted)) + '; still waiting: ' + esc(list(pq.remaining)) + '.</strong></p>';
        }
        if (mode === 'tsq') {
          var t2 = E.twoStackQueue(ops({ enq: 1, deq: 0 }));
          return '<h3>Step by step</h3>' + table(['Operation', 'Stack work', 'S1 (bottom → top)', 'S2 (bottom → top)'], t2.steps.map(function (s) { return [esc(s.op), esc(s.result), esc(list(s.s1)), esc(list(s.s2))]; })) +
            '<p><strong>Dequeued: ' + esc(list(t2.deleted)) + '. Pushes ' + t2.pushes + ', pops ' + t2.pops + ' (' + t2.stackOps + ' stack operations), transfers ' + t2.transfers + '.</strong></p>';
        }
        var hk = v(el, 'k').trim(), h = E.hanoi(+v(el, 'n'), hk === '' ? 0 : +hk), rc = E.recTrace(v(el, 'rf'), +v(el, 'rn'));
        return '<h3>Tower of Hanoi (A → C using B)</h3><p><strong>Moves = 2^' + v(el, 'n') + ' − 1 = ' + h.moves + '</strong>; the smallest disk moves ' + h.smallestDiskMoves + ' times, the largest once; recursion depth ' + h.maxDepth + '.' + (h.diskAt ? ' Move ' + hk + ' moves <strong>disk ' + h.diskAt + '</strong>.' : '') + '</p>' +
          (h.list.length ? '<div class="trace">' + h.list.map(function (m, i) { return (i + 1) + '. ' + m; }).join('\n') + '</div>' : '<p>(The move list is shown for up to 6 disks.)</p>') +
          '<h3>Recursive ' + (v(el, 'rf') === 'fib' ? 'fib' : 'fact') + '(' + v(el, 'rn') + ')</h3>' + table(['Quantity', 'Value'], [['Value', rc.value], ['Calls', rc.calls + (rc.formula ? ' (' + rc.formula + ')' : '')], ['Maximum stack depth', rc.maxDepth]]);
      }, S);
    } });

  /* ---------- 17. Cache & performance ---------- */
  lab({ id: 'cache', name: 'Cache mapping & CPU performance', group: 'Computer architecture', exams: ['STET', 'TRE'], desc: 'Tag/index/offset split for direct, set-associative and fully associative caches; EMAT; CPU time, MIPS and pipeline speed-up.',
    render: function (el) {
      var S = [{ name: '64 KB direct, 16 B blocks, 32-bit', v: { addr: '32', cache: '65536', block: '16', ways: '1', h: '0.9', tc: '10', tm: '100', k: '5', n: '100', tp: '10' } }, { name: '4-way, 32 KB, 64 B blocks', v: { addr: '32', cache: '32768', block: '64', ways: '4', h: '0.95', tc: '2', tm: '50', k: '4', n: '1000', tp: '5' } }];
      el.innerHTML = shell(input('addr', 'Address bits', '32', 'number') + input('cache', 'Cache size (bytes)', '65536', 'number') + input('block', 'Block size (bytes)', '16', 'number') + select('ways', 'Mapping', [['1', 'Direct mapped'], ['2', '2-way set associative'], ['4', '4-way set associative'], ['8', '8-way set associative'], ['0', 'Fully associative']], '1') +
        '<hr>' + input('h', 'Hit ratio h', '0.9') + input('tc', 'Cache access time', '10') + input('tm', 'Main-memory access time', '100') + '<hr>' + input('k', 'Pipeline stages k', '5', 'number') + input('n', 'Number of instructions n', '100', 'number') + input('tp', 'Stage time', '10'), S,
        'Offset bits = log₂(block size). Lines = cache ÷ block. Sets = lines ÷ ways. Index bits = log₂(sets) (0 for fully associative). Tag = address bits − index − offset. EMAT (hierarchical) = h·t_c + (1 − h)(t_c + t_m); if cache and memory are accessed simultaneously, h·t_c + (1 − h)·t_m. Pipeline time = (k + n − 1)·t_p; speed-up over non-pipelined = n·k·t_p ÷ (k + n − 1)·t_p.');
      wire(el, function () {
        var c = E.cacheSplit({ addrBits: +v(el, 'addr'), cacheBytes: +v(el, 'cache'), blockBytes: +v(el, 'block'), ways: +v(el, 'ways') });
        var h = +v(el, 'h'); if (!(h >= 0 && h <= 1)) throw new Error('Hit ratio must be between 0 and 1.');
        var p = E.pipeline(+v(el, 'k'), +v(el, 'n'), +v(el, 'tp'));
        return '<h3>Address split</h3><div class="trace">| TAG ' + c.tag + ' bits | ' + (c.index ? 'INDEX ' + c.index + ' bits | ' : '') + 'OFFSET ' + c.offset + ' bits |   total ' + c.addrBits + '</div>' +
          table(['Quantity', 'Working', 'Value'], [['Lines', v(el, 'cache') + ' ÷ ' + v(el, 'block'), c.lines], ['Sets', c.lines + ' ÷ ' + (+v(el, 'ways') || c.lines), c.sets], ['Offset bits', 'log₂ ' + v(el, 'block'), c.offset], ['Index bits', 'log₂ ' + c.sets, c.index], ['Tag bits', c.addrBits + ' − ' + c.index + ' − ' + c.offset, c.tag], ['Tag memory', c.tag + ' × ' + c.lines + ' lines', c.tagStorageBits + ' bits']]) +
          '<h3>Effective memory access time</h3><p>Hierarchical: ' + h + '×' + v(el, 'tc') + ' + ' + f2(1 - h) + '×(' + v(el, 'tc') + '+' + v(el, 'tm') + ') = <strong>' + f2(E.emat(h, +v(el, 'tc'), +v(el, 'tm'))) + '</strong><br>Simultaneous: ' + h + '×' + v(el, 'tc') + ' + ' + f2(1 - h) + '×' + v(el, 'tm') + ' = <strong>' + f2(E.emat(h, +v(el, 'tc'), +v(el, 'tm'), 'simultaneous')) + '</strong></p>' +
          '<h3>Pipeline</h3><p>Pipelined time = (' + v(el, 'k') + ' + ' + v(el, 'n') + ' − 1) × ' + v(el, 'tp') + ' = ' + p.pipelined + '; non-pipelined = ' + v(el, 'n') + ' × ' + v(el, 'k') + ' × ' + v(el, 'tp') + ' = ' + p.nonPipelined + '<br><strong>Speed-up = ' + f2(p.speedup) + '</strong> (maximum k = ' + v(el, 'k') + ' as n → ∞), efficiency ' + f2(p.efficiency * 100) + '%</p>';
      }, S);
    } });

  /* ---------- 18. Transmission & propagation delay ---------- */
  lab({ id: 'delay', name: 'Delay & stop-and-wait calculator', group: 'Computer networks', exams: ['STET', 'TRE'], desc: 'Transmission delay, propagation delay, a = Tp/Tt and stop-and-wait efficiency.',
    render: function (el) {
      var S = [{ name: '1000-bit frame, 1 Mbps, 2000 km', v: { L: '1000', R: '1000000', d: '2000000', s: '200000000' } }];
      el.innerHTML = shell(input('L', 'Frame size L (bits)', '1000') + input('R', 'Bandwidth R (bits per second)', '1000000') + input('d', 'Distance d (metres)', '2000000') + input('s', 'Propagation speed (m/s)', '200000000'), S,
        'Transmission delay T_t = L ÷ R (time to push the bits onto the link). Propagation delay T_p = d ÷ v (time for one bit to travel). a = T_p ÷ T_t. Stop-and-wait efficiency η = 1 ÷ (1 + 2a). Sliding window with window W: η = min(1, W ÷ (1 + 2a)).');
      wire(el, function () {
        var r = E.delays({ L: +v(el, 'L'), R: +v(el, 'R'), d: +v(el, 'd'), s: +v(el, 's') });
        if (!isFinite(r.a)) throw new Error('Enter positive numbers.');
        return table(['Quantity', 'Working', 'Value'], [['T_t', v(el, 'L') + ' ÷ ' + v(el, 'R'), (r.transmission * 1000).toPrecision(4) + ' ms'], ['T_p', v(el, 'd') + ' ÷ ' + v(el, 's'), (r.propagation * 1000).toPrecision(4) + ' ms'], ['a = T_p ÷ T_t', '', r.a.toPrecision(4)], ['Stop-and-wait efficiency', '1 ÷ (1 + 2a)', (r.swEfficiency * 100).toPrecision(4) + '%'], ['Window for 100% use', '≥ 1 + 2a', Math.ceil(1 + 2 * r.a) + ' frames']]);
      }, S);
    } });

  /* ---------- IoT design calculator (chapter cs-iot) ---------- */
  lab({ id: 'iot', name: 'IoT design calculator', group: 'Computer networks', exams: ['STET', 'TRE'], desc: 'Data sent per day by a sensor network, battery life of a duty-cycled node, and MQTT packet counts for QoS 0, 1 and 2.',
    render: function (el) {
      var S = [{ name: 'Field sensor (Example 8.1)', v: { n: '500', bytes: '50', iv: '60', days: '1', cap: '2000', act: '20', slp: '10', on: '100', per: '60', qos: '1', msgs: '10' } },
        { name: 'Factory raw data (Example 7.2)', v: { n: '1000', bytes: '200', iv: '10', days: '1', cap: '3000', act: '25', slp: '0', on: '600', per: '60', qos: '2', msgs: '10' } },
        { name: 'Village pumps, one month', v: { n: '50', bytes: '40', iv: '300', days: '30', cap: '1200', act: '15', slp: '5', on: '200', per: '20', qos: '0', msgs: '100' } }];
      el.innerHTML = shell(input('n', 'Number of devices', '500', 'number') + input('bytes', 'Bytes per message', '50', 'number') + input('iv', 'Seconds between messages (per device)', '60', 'number') + input('days', 'Days', '1', 'number') +
        input('cap', 'Battery capacity (mAh)', '2000', 'number') + input('act', 'Current when awake (mA)', '20', 'number') + input('slp', 'Current when asleep (µA)', '10', 'number') + input('on', 'Awake time per wake-up (ms)', '100', 'number') + input('per', 'Seconds between wake-ups', '60', 'number') +
        select('qos', 'MQTT QoS', [['0', 'QoS 0 (at most once)'], ['1', 'QoS 1 (at least once)'], ['2', 'QoS 2 (exactly once)']], '1') + input('msgs', 'Messages to send', '10', 'number'), S,
        'Messages per device per day = 86 400 ÷ interval. Data = devices × messages × bytes. Duty cycle D = awake time ÷ period. Average current = D × awake current + (1 − D) × sleep current (1 µA = 0.001 mA). Battery life = mAh ÷ average mA (an upper bound: it ignores self-discharge and temperature). MQTT packets per message: QoS 0 = 1, QoS 1 = 2, QoS 2 = 4.');
      wire(el, function () {
        var d = E.iotData(v(el, 'n'), v(el, 'bytes'), v(el, 'iv'), v(el, 'days')), b = E.battery(v(el, 'cap'), v(el, 'act'), v(el, 'slp'), v(el, 'on'), v(el, 'per')), q = E.mqttPackets(v(el, 'qos'), v(el, 'msgs'));
        function size(x) { return x >= 1e9 ? f2(x / 1e9) + ' GB' : x >= 1e6 ? f2(x / 1e6) + ' MB' : x >= 1e3 ? f2(x / 1e3) + ' kB' : f2(x) + ' B'; }
        function life(h) { return h < 48 ? f2(h) + ' hours' : h < 24 * 730 ? f2(h / 24) + ' days' : f2(h / 8760) + ' years'; }
        return '<h3>Data volume</h3>' + table(['Quantity', 'Working', 'Value'], [['Messages per device per day', '86 400 ÷ ' + esc(v(el, 'iv')), Math.round(d.msgsPerDevicePerDay * 100) / 100], ['Total messages', esc(v(el, 'n')) + ' × ' + Math.round(d.msgsPerDevicePerDay * 100) / 100 + ' × ' + esc(v(el, 'days')), Math.round(d.messages).toLocaleString('en-IN')], ['Data', 'messages × ' + esc(v(el, 'bytes')) + ' B', '<strong>' + size(d.bytes) + '</strong>'], ['Average rate', 'devices × bytes × 8 ÷ interval', f2(d.bitsPerSecond) + ' bit/s']]) +
          '<h3>Battery life</h3>' + table(['Quantity', 'Working', 'Value'], [['Duty cycle D', esc(v(el, 'on')) + ' ms ÷ ' + esc(v(el, 'per')) + ' s', f2(b.dutyPct) + ' %'], ['Average current', 'D × ' + esc(v(el, 'act')) + ' + (1 − D) × ' + esc(v(el, 'slp')) + '/1000', b.avgMa.toPrecision(4) + ' mA'], ['Battery life', esc(v(el, 'cap')) + ' ÷ ' + b.avgMa.toPrecision(4), '<strong>' + life(b.hours) + '</strong>'], ['If always awake', esc(v(el, 'cap')) + ' ÷ ' + esc(v(el, 'act')), life(b.alwaysOnHours)]]) +
          '<h3>MQTT</h3><p>QoS ' + esc(v(el, 'qos')) + ' (' + q.guarantee + '): <code>' + q.flow.join(' → ') + '</code> = ' + q.perMessage + ' packet' + (q.perMessage > 1 ? 's' : '') + ' per message; for ' + esc(v(el, 'msgs')) + ' messages: <strong>' + q.total + ' packets</strong>.</p>';
      }, S);
    } });

  /* ---------- AI search and games lab (chapter cs-ai-search) ---------- */
  lab({ id: 'ai-search', name: 'AI search, game-tree and Bayes lab', group: 'Artificial intelligence', exams: ['STET', 'TRE'], desc: 'Trace BFS, DFS, uniform-cost, greedy and A* search step by step on your own graph; minimax value and alpha-beta pruning on a game tree; Bayes’ rule for a test result.',
    render: function (el) {
      var GR = 'S A 1\nS G 12\nA B 3\nA C 1\nB D 3\nC D 1\nC G 2\nD G 3', HV = 'S 4, A 2, B 6, C 2, D 3, G 0';
      var S = [{ name: 'A* on the chapter graph', v: { g: GR, start: 'S', goal: 'G', algo: 'ASTAR', h: HV, und: 'no', tree: '[[3,12,8],[2,4,6],[14,5,2]]', prior: '0.01', sens: '0.9', fp: '0.08' } },
        { name: 'BFS on a tree', v: { g: 'A B\nA C\nB D\nB E\nC F\nC G\nE H\nF I', start: 'A', goal: 'G', algo: 'BFS', h: '', und: 'no', tree: '[[[3,5],[6,9]],[[1,2],[0,-1]]]', prior: '0.02', sens: '0.95', fp: '0.05' } },
        { name: 'UCS on a road map (undirected)', v: { g: 'Patna Gaya 100\nPatna Nalanda 90\nNalanda Gaya 70\nGaya Aurangabad 80\nNalanda Aurangabad 170', start: 'Patna', goal: 'Aurangabad', algo: 'UCS', h: '', und: 'yes', tree: '[[4,7],[2,9]]', prior: '0.001', sens: '0.99', fp: '0.01' } }];
      el.innerHTML = shell('<label class="f" for="lab-g">Graph: one edge per line — from to cost</label><textarea id="lab-g" name="g" rows="6">' + esc(GR) + '</textarea>' +
        input('start', 'Start node', 'S') + input('goal', 'Goal node', 'G') + select('algo', 'Algorithm', [['BFS', 'Breadth-first (BFS)'], ['DFS', 'Depth-first (DFS)'], ['UCS', 'Uniform-cost (UCS)'], ['GREEDY', 'Greedy best-first (h)'], ['ASTAR', 'A* (g + h)']], 'ASTAR') +
        input('h', 'Heuristic h (for greedy and A*): node value, …', HV) + select('und', 'Edges go both ways?', [['no', 'No (directed)'], ['yes', 'Yes (undirected)']], 'no') +
        input('tree', 'Game tree as nested lists (root is MAX), e.g. [[3,12,8],[2,4,6],[14,5,2]]', '[[3,12,8],[2,4,6],[14,5,2]]') +
        input('prior', 'Bayes: P(disease)', '0.01') + input('sens', 'P(positive | disease)', '0.9') + input('fp', 'P(positive | no disease)', '0.08'), S,
        'Conventions (same as the chapter): children are taken in alphabetical order; the goal test is made when a node is taken out of the frontier; BFS marks a node when it is added; DFS behaves like recursive DFS; UCS, greedy and A* break ties by name; A* re-opens a node if it finds a cheaper path to it. Minimax: MAX takes the largest child value, MIN the smallest; alpha-beta prunes the rest of a node’s children once α ≥ β. Bayes: P(D | +) = P(+ | D)P(D) / P(+).');
      wire(el, function () {
        var algo = v(el, 'algo'), r = E.search(v(el, 'g'), v(el, 'start').trim(), v(el, 'goal').trim(), algo, v(el, 'h'), v(el, 'und') === 'yes');
        var tr = r.trace.map(function (x, i) { return [i + 1, esc(x.expand), esc(x.frontier.join(', ') || '(empty)')]; });
        var mm = E.minimax(v(el, 'tree'), false), ab = E.minimax(v(el, 'tree'), true), b = E.bayes(v(el, 'prior'), v(el, 'sens'), v(el, 'fp'));
        return '<h3>' + esc(algo === 'ASTAR' ? 'A*' : algo) + ' search</h3>' + table(['Step', 'Expand', algo === 'DFS' ? 'Frontier after (top of stack first)' : algo === 'BFS' ? 'Frontier after (queue front first)' : 'Frontier after (' + (algo === 'UCS' ? 'g' : algo === 'GREEDY' ? 'h' : 'f = g + h') + ')'], tr) +
          '<p><strong>Expansion order:</strong> ' + esc(r.order.join(', ')) + '</p>' +
          (r.found ? '<p><strong>Path:</strong> ' + esc(r.path.join(' → ')) + ' · <strong>cost ' + r.cost + '</strong> · ' + r.expanded + ' nodes expanded</p>' : '<p class="err">Goal not reached from the start node.</p>') +
          '<h3>Game tree</h3><p>Minimax value <strong>' + mm.value + '</strong>; values of MAX’s moves: ' + mm.childValues.join(', ') + ' → best move ' + mm.bestMove + '.</p>' +
          '<p>Alpha-beta: same value ' + ab.value + '; leaves looked at ' + ab.leavesVisited + ' of ' + ab.totalLeaves + ' (' + esc(ab.visitedLeaves.join(', ')) + '); <strong>' + ab.leavesPruned + ' pruned</strong>.</p>' +
          '<h3>Bayes’ rule</h3><div class="trace">P(+) = ' + esc(v(el, 'sens')) + ' × ' + esc(v(el, 'prior')) + ' + ' + esc(v(el, 'fp')) + ' × (1 − ' + esc(v(el, 'prior')) + ') = ' + b.pPositive.toPrecision(4) + '\nP(D | +) = ' + (+v(el, 'sens') * +v(el, 'prior')).toPrecision(4) + ' ÷ ' + b.pPositive.toPrecision(4) + ' = ' + b.posterior.toPrecision(4) + '</div><p>A positive result means about <strong>' + f2(b.posterior * 100) + ' %</strong> chance of the disease.</p>';
      }, S);
    } });

  /* ---------- E-commerce calculator lab (chapter cs-ecommerce) ---------- */
  lab({ id: 'ecommerce', name: 'E-commerce calculator lab', group: 'E-commerce and data', exams: ['STET', 'TRE'], desc: 'An online shop’s funnel numbers, the money a merchant receives after gateway fees and GST, a toy RSA signature, support-confidence-lift of a basket rule, and the number of cuboids in a data cube.',
    render: function (el) {
      var BK = 'bread, milk\nbread, diaper, beer, eggs\nmilk, diaper, beer, cola\nbread, milk, diaper, beer\nbread, milk, diaper, cola';
      var S = [{ name: 'Chapter shop (Examples 3.2, 7.1, 6.3, 12.1)', v: { vis: '20000', cart: '1200', ord: '300', rev: '450000', amt: '2000', rate: '2', fix: '3', gst: '18', state: 'intra', p: '5', q: '11', e: '3', m: '9', tx: BK, x: 'diaper', y: 'beer', lv: '1, 1, 1' } },
        { name: 'Festival week, inter-state sale', v: { vis: '40000', cart: '2400', ord: '600', rev: '900000', amt: '2500', rate: '1.5', fix: '2', gst: '12', state: 'inter', p: '17', q: '11', e: '7', m: '88', tx: BK, x: 'bread, milk', y: 'diaper', lv: '4, 3, 2' } },
        { name: 'Small sale, tiny RSA', v: { vis: '5000', cart: '400', ord: '100', rev: '60000', amt: '200', rate: '1.8', fix: '0', gst: '18', state: 'intra', p: '3', q: '11', e: '7', m: '2', tx: BK, x: 'beer', y: 'diaper', lv: '1, 1, 1, 1' } }];
      el.innerHTML = shell(input('vis', 'Visits', '20000', 'number') + input('cart', 'Visits with something added to the cart', '1200', 'number') + input('ord', 'Orders', '300', 'number') + input('rev', 'Revenue (₹)', '450000', 'number') +
        input('amt', 'Payment amount (₹)', '2000', 'number') + input('rate', 'Gateway fee (% of amount, assumed)', '2', 'number') + input('fix', 'Fixed fee per payment (₹, assumed)', '3', 'number') + input('gst', 'GST rate (%, assumed)', '18', 'number') +
        select('state', 'Seller and buyer', [['intra', 'Same state (CGST + SGST)'], ['inter', 'Different states (IGST)']], 'intra') +
        input('p', 'RSA prime p', '5', 'number') + input('q', 'RSA prime q', '11', 'number') + input('e', 'Public exponent e', '3', 'number') + input('m', 'Message or hash number m (less than n)', '9', 'number') +
        '<label class="f" for="lab-tx">Shopping baskets: one per line, items separated by commas</label><textarea id="lab-tx" name="tx" rows="5">' + esc(BK) + '</textarea>' +
        input('x', 'Rule: if the basket has (X)', 'diaper') + input('y', 'then it also has (Y)', 'beer') + input('lv', 'Data cube: hierarchy levels of each dimension', '1, 1, 1'), S,
        'Conversion = orders ÷ visits; abandonment = (carts − orders) ÷ carts; AOV = revenue ÷ orders. Gateway: fee = rate × amount + fixed fee; GST is charged on the fee; the merchant gets amount − fee − GST (money rounded to paise). The same GST rate is used for the invoice: half CGST and half SGST within a state, all IGST between states. RSA (teaching sizes only): n = pq, φ = (p − 1)(q − 1), d with e·d mod φ = 1, cipher = mᵉ mod n, signature = mᵈ mod n, verified if signatureᵉ mod n = m. Rule X ⇒ Y: support = baskets with both ÷ all; confidence = both ÷ baskets with X; lift = confidence ÷ (baskets with Y ÷ all). Cuboids = product of (levels + 1).');
      wire(el, function () {
        var f = E.ecomFunnel(v(el, 'vis'), v(el, 'cart'), v(el, 'ord'), v(el, 'rev')), s = E.mdrSettle(v(el, 'amt'), v(el, 'rate'), v(el, 'fix'), v(el, 'gst')),
          g = E.gstInvoice(v(el, 'amt'), v(el, 'gst'), v(el, 'state') === 'inter'), r = E.rsaToy(v(el, 'p'), v(el, 'q'), v(el, 'e'), v(el, 'm')),
          a = E.assocRule(v(el, 'tx'), v(el, 'x'), v(el, 'y')), c = E.cuboids(v(el, 'lv'));
        function rs(x) { return '₹' + (+x).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
        return '<h3>Shop funnel</h3>' + table(['Measure', 'Working', 'Value'], [['Conversion rate', esc(v(el, 'ord')) + ' ÷ ' + esc(v(el, 'vis')), '<strong>' + f2(f.conversionPct) + ' %</strong>'], ['Cart abandonment', '(' + esc(v(el, 'cart')) + ' − ' + esc(v(el, 'ord')) + ') ÷ ' + esc(v(el, 'cart')), f2(f.abandonPct) + ' %'], ['Average order value', esc(v(el, 'rev')) + ' ÷ ' + esc(v(el, 'ord')), rs(f.aov)], ['Revenue per visit', esc(v(el, 'rev')) + ' ÷ ' + esc(v(el, 'vis')), rs(f.revenuePerVisitor)]]) +
          '<h3>Payment settlement</h3>' + table(['Line', 'Working', 'Amount'], [['Gateway fee', esc(v(el, 'rate')) + ' % of ' + esc(v(el, 'amt')) + ' + ' + esc(v(el, 'fix')), rs(s.fee)], ['GST on the fee', esc(v(el, 'gst')) + ' % of ' + f2(s.fee), rs(s.gst)], ['Total deduction', 'fee + GST', rs(s.deduction)], ['Merchant receives', esc(v(el, 'amt')) + ' − ' + f2(s.deduction), '<strong>' + rs(s.net) + '</strong> (' + f2(s.effectivePct) + ' % cost)']]) +
          '<h3>GST on the invoice</h3><p>' + (v(el, 'state') === 'inter' ? 'IGST ' + rs(g.igst) : 'CGST ' + rs(g.cgst) + ' + SGST ' + rs(g.sgst)) + ' = tax ' + rs(g.tax) + '; invoice total <strong>' + rs(g.total) + '</strong>.</p>' +
          '<h3>Toy RSA</h3><div class="trace">n = ' + esc(v(el, 'p')) + ' × ' + esc(v(el, 'q')) + ' = ' + r.n + ';  φ(n) = ' + r.phi + '\nd = ' + r.d + '   (check: ' + esc(v(el, 'e')) + ' × ' + r.d + ' = ' + (+v(el, 'e') * r.d) + ' ≡ 1 mod ' + r.phi + ')\nencrypt: ' + esc(v(el, 'm')) + '^' + esc(v(el, 'e')) + ' mod ' + r.n + ' = ' + r.cipher + ';  decrypt: ' + r.cipher + '^' + r.d + ' mod ' + r.n + ' = ' + r.decrypted + '\nsign: ' + esc(v(el, 'm')) + '^' + r.d + ' mod ' + r.n + ' = ' + r.signature + ';  verify: ' + r.signature + '^' + esc(v(el, 'e')) + ' mod ' + r.n + (r.verified ? ' = m ✓' : ' ≠ m ✗') + '</div>' +
          '<h3>Basket rule</h3>' + table(['Measure', 'Working', 'Value'], [['Support', a.countXY + ' ÷ ' + a.n, '<strong>' + f2(a.supportPct) + ' %</strong>'], ['Confidence', a.countXY + ' ÷ ' + a.countX, '<strong>' + f2(a.confidencePct) + ' %</strong>'], ['Lift', 'confidence ÷ (' + a.countY + ' ÷ ' + a.n + ')', '<strong>' + (a.lift == null ? '—' : f2(a.lift)) + '</strong>' + (a.lift == null ? '' : a.lift > 1 ? ' (bought together more than by chance)' : a.lift < 1 ? ' (less than by chance)' : ' (independent)')]]) +
          '<h3>Data cube</h3><p>' + c.dimensions + ' dimensions → <strong>' + c.cuboids + ' cuboids</strong> (' + c.withoutHierarchies + ' if no dimension had a hierarchy).</p>';
      }, S);
    } });

  /* ---------- 18c. Multimedia size calculator (chapter cs-multimedia) ---------- */
  lab({ id: 'multimedia', name: 'Multimedia size calculator', group: 'Multimedia', exams: ['STET', 'TRE'], desc: 'Size and bitrate of uncompressed audio, quantisation levels and SNR, the Nyquist check with the aliased frequency, image and raw video size, compressed size and ratio, run-length encoding and linear tweening.',
    render: function (el) {
      var S = [{ name: 'CD audio and Full HD (Examples 5.3, 8.1)', v: { rate: '44100', bits: '16', ch: '2', sec: '60', f: '5000', fs: '8000', w: '1920', h: '1080', bpp: '24', fps: '25', vsec: '60', kbps: '5000', csec: '600', rle: 'WWWWWWWWWWWWBWWWWWWWWWWWWBBB', t0: '20', t1: '80', tn: '7' } },
        { name: 'Telephone speech, phone video', v: { rate: '8000', bits: '8', ch: '1', sec: '180', f: '3000', fs: '8000', w: '1920', h: '1080', bpp: '12', fps: '30', vsec: '10', kbps: '64', csec: '1800', rle: 'AAAABBBCCD', t0: '0', t1: '100', tn: '5' } },
        { name: 'Studio song, MP3 copy', v: { rate: '48000', bits: '24', ch: '2', sec: '180', f: '25000', fs: '44100', w: '640', h: '480', bpp: '8', fps: '24', vsec: '5', kbps: '128', csec: '240', rle: 'ABABAB', t0: '10', t1: '-50', tn: '4' } }];
      el.innerHTML = shell(input('rate', 'Sampling rate (Hz)', '44100', 'number') + input('bits', 'Bit depth (bits per sample)', '16', 'number') + input('ch', 'Channels (1 = mono, 2 = stereo)', '2', 'number') + input('sec', 'Audio duration (seconds)', '60', 'number') +
        input('f', 'Highest frequency in the sound (Hz)', '5000', 'number') + input('fs', 'Sampling rate to check (Hz)', '8000', 'number') +
        input('w', 'Width (pixels)', '1920', 'number') + input('h', 'Height (pixels)', '1080', 'number') + input('bpp', 'Bits per pixel (24 = 4:4:4, 16 = 4:2:2, 12 = 4:2:0)', '24', 'number') + input('fps', 'Frames per second', '25', 'number') + input('vsec', 'Video duration (seconds)', '60', 'number') +
        input('kbps', 'Compressed bitrate (kbit/s)', '5000', 'number') + input('csec', 'Compressed media duration (seconds)', '600', 'number') +
        input('rle', 'Symbols to run-length encode', 'WWWWWWWWWWWWBWWWWWWWWWWWWBBB') +
        input('t0', 'Tween: value in the first key frame', '20', 'number') + input('t1', 'Tween: value in the last key frame', '80', 'number') + input('tn', 'Tween: number of frames (both key frames included)', '7', 'number'), S,
        'Audio: bits per second = rate × bits × channels; bytes = that × seconds ÷ 8. Levels = 2ⁿ; SNR ≈ 6.02n + 1.76 dB. Nyquist rate = 2 × highest frequency; if the sampling rate is not more than that, the tone is heard at |f − k·fs| for the nearest whole k. Image or frame bytes = width × height × bits per pixel ÷ 8; video bytes = frame bytes × fps × seconds. Compressed bytes = bitrate × seconds ÷ 8; compression ratio = raw video data rate ÷ compressed data rate. RLE writes each run as count + symbol. Tween step = (last − first) ÷ (frames − 1). Sizes use 1 MB = 10⁶ bytes and 1 GB = 10⁹ bytes.');
      wire(el, function () {
        var a = E.audioSize(v(el, 'rate'), v(el, 'bits'), v(el, 'ch'), v(el, 'sec')), q = E.audioQuant(v(el, 'bits')), sm = E.sampling(v(el, 'f'), v(el, 'fs')),
          vd = E.videoSize(v(el, 'w'), v(el, 'h'), v(el, 'bpp'), v(el, 'fps'), v(el, 'vsec')), im = E.imageSize(v(el, 'w'), v(el, 'h'), v(el, 'bpp')),
          cs = E.streamSize(v(el, 'kbps'), v(el, 'csec')), rawPerSec = vd.bytesPerSecond, cr = E.compression(rawPerSec, +v(el, 'kbps') * 1000 / 8),
          r = E.rle(v(el, 'rle')), tw = E.tween(v(el, 't0'), v(el, 't1'), v(el, 'tn'));
        function n(x) { return (+x).toLocaleString('en-IN'); }
        return '<h3>Uncompressed audio</h3>' + table(['Measure', 'Working', 'Value'], [['Bitrate', esc(v(el, 'rate')) + ' × ' + esc(v(el, 'bits')) + ' × ' + esc(v(el, 'ch')), '<strong>' + n(a.bitsPerSecond) + ' bit/s = ' + a.kbps + ' kbit/s</strong>'], ['Size', n(a.bitsPerSecond) + ' × ' + esc(v(el, 'sec')) + ' ÷ 8', '<strong>' + n(a.bytes) + ' bytes ≈ ' + f2(a.mb) + ' MB</strong>'], ['Levels', '2^' + esc(v(el, 'bits')), n(q.levels)], ['SNR (full-scale sine)', '6.02 × ' + esc(v(el, 'bits')) + ' + 1.76', f2(q.snrDb) + ' dB']]) +
          '<h3>Sampling check</h3><p>Nyquist rate = 2 × ' + n(v(el, 'f')) + ' = <strong>' + n(sm.nyquistRate) + ' Hz</strong>. ' + (sm.ok ? 'A sampling rate of ' + n(v(el, 'fs')) + ' Hz is enough: the tone is recorded correctly.' : 'A sampling rate of ' + n(v(el, 'fs')) + ' Hz is too low: aliasing. The tone is heard at <strong>' + n(sm.heardAt) + ' Hz</strong>.') + '</p>' +
          '<h3>Image and raw video</h3>' + table(['Measure', 'Working', 'Value'], [['One image or frame', esc(v(el, 'w')) + ' × ' + esc(v(el, 'h')) + ' × ' + esc(v(el, 'bpp')) + ' ÷ 8', '<strong>' + n(im.bytes) + ' bytes ≈ ' + f2(im.mb) + ' MB</strong>'], ['Colours possible', '2^' + esc(v(el, 'bpp')), n(im.colours)], ['Raw video data rate', n(vd.frameBytes) + ' × ' + esc(v(el, 'fps')), n(vd.bytesPerSecond) + ' bytes/s = ' + f2(vd.mbps) + ' Mbit/s'], ['Raw video size', esc(v(el, 'fps')) + ' × ' + esc(v(el, 'vsec')) + ' = ' + n(vd.frames) + ' frames', '<strong>' + n(vd.totalBytes) + ' bytes ≈ ' + f2(vd.gb) + ' GB</strong>']]) +
          '<h3>Compressed media</h3><p>' + esc(v(el, 'kbps')) + ' kbit/s × ' + esc(v(el, 'csec')) + ' s ÷ 8 = <strong>' + n(cs.bytes) + ' bytes ≈ ' + f2(cs.mb) + ' MB</strong>. Compared with the raw video above (per second), the compression ratio is about <strong>' + f2(cr.ratio) + ' : 1</strong> (' + f2(cr.savedPct) + ' % saved).</p>' +
          '<h3>Run-length encoding</h3><p>' + esc(v(el, 'rle')) + ' → <strong>' + esc(r.encoded) + '</strong> (' + r.runs + ' runs). ' + r.originalLength + ' symbols become ' + r.encodedLength + ': ratio ' + f2(r.ratio) + (r.ratio < 1 ? ' — the encoded form is longer, because the runs are short.' : '.') + '</p>' +
          '<h3>Linear tweening</h3><p>Step = (' + esc(v(el, 't1')) + ' − ' + esc(v(el, 't0')) + ') ÷ (' + esc(v(el, 'tn')) + ' − 1) = <strong>' + f2(tw.step) + '</strong>. Frames: ' + tw.values.map(function (x) { return f2(x); }).join(', ') + ' (' + tw.inBetweens + ' in-betweens).</p>';
      }, S);
    } });

  /* ---------- 18d. Grammar, PDA and Turing machine lab (chapter cs-toc-cfg-tm) ---------- */
  lab({ id: 'toc', name: 'Grammar, PDA and Turing machine lab', group: 'Theory of computation', exams: ['STET', 'TRE'], desc: 'Nullable, unit, generating and useless symbols of your grammar; whether it is in Chomsky or Greibach normal form; the CYK table for a string; step-by-step traces of a pushdown automaton and a Turing machine; and a check of a Post correspondence sequence.',
    render: function (el) {
      var G1 = 'S -> AB | BC\nA -> BA | a\nB -> CC | b\nC -> AB | a',
        P1 = 'q0,a,Z -> q0,AZ\nq0,a,A -> q0,AA\nq0,b,A -> q1,e\nq1,b,A -> q1,e\nq1,e,Z -> qf,Z',
        T1 = 'q0,0 -> q0,0,R\nq0,1 -> q0,1,R\nq0,_ -> q1,_,L\nq1,1 -> q1,0,L\nq1,0 -> qa,1,S\nq1,_ -> qa,1,S',
        T2 = 'q0,a -> q1,X,R\nq1,a -> q1,a,R\nq1,Y -> q1,Y,R\nq1,b -> q2,Y,L\nq2,Y -> q2,Y,L\nq2,a -> q2,a,L\nq2,X -> q0,X,R\nq0,Y -> q3,Y,R\nq3,Y -> q3,Y,R\nq3,_ -> qa,_,S',
        PC = 'a/baa\nab/aa\nbba/bb';
      var S = [{ name: 'Textbook CYK, aⁿbⁿ PDA, binary increment (Examples 4.1, 7.1, 8.1, 12.2)', v: { g: G1, w: 'baaba', pda: P1, pin: 'aabb', mode: 'final', tm: T1, tin: '1011', pcp: PC, seq: '3, 2, 3, 1' } },
        { name: 'Sipser grammar before CNF, aⁿbⁿ Turing machine', v: { g: 'S -> ASA | aB\nA -> B | S\nB -> b | ε', w: 'ab', pda: P1, pin: 'aab', mode: 'final', tm: T2, tin: 'aabb', pcp: 'ab/a\nb/bb', seq: '1, 2' } },
        { name: 'Grammar with useless symbols, rejected strings', v: { g: 'S -> AB | a\nA -> b\nB -> BC\nC -> c', w: 'a', pda: P1, pin: 'abb', mode: 'final', tm: T2, tin: 'aab', pcp: 'aab/aa\nba/b', seq: '1, 2' } }];
      el.innerHTML = shell('<label class="f" for="lab-g">Grammar: one variable per line, e.g. S -> AB | a (capital letters are variables; ε, e or # means empty)</label><textarea id="lab-g" name="g" rows="5">' + esc(G1) + '</textarea>' +
        input('w', 'String to test with CYK (grammar must be in CNF)', 'baaba') +
        '<label class="f" for="lab-pda">PDA moves: state,input,top -> new state,push (e = nothing; push is written top first)</label><textarea id="lab-pda" name="pda" rows="5">' + esc(P1) + '</textarea>' +
        input('pin', 'PDA input (start q0, stack Z, final state qf)', 'aabb') + select('mode', 'PDA accepts by', [['final', 'final state qf'], ['empty', 'empty stack']], 'final') +
        '<label class="f" for="lab-tm">Turing machine rules: state,read -> new state,write,move (L, R or S; _ is the blank)</label><textarea id="lab-tm" name="tm" rows="6">' + esc(T1) + '</textarea>' +
        input('tin', 'TM input (start q0, accept state qa)', '1011') +
        '<label class="f" for="lab-pcp">PCP tiles: one per line, top/bottom</label><textarea id="lab-pcp" name="pcp" rows="3">' + esc(PC) + '</textarea>' +
        input('seq', 'PCP sequence of tile numbers', '3, 2, 3, 1'), S,
        'Grammar: nullable variables derive ε; a unit pair A ⇒ B comes from rules A → B; a symbol is useless if it generates no terminal string or cannot be reached from the start. CNF allows only A → BC and A → a (and S → ε if S is on no right side); GNF allows only A → a followed by variables. CYK fills the table by substring length and accepts if the start variable is in the top cell. The PDA is searched for any accepting run (it may be non-deterministic) and the shortest one is shown. The TM stops in qa (accept), when no rule applies (reject), or after 2,000 steps (treated as still running). PCP: join the top strings and the bottom strings of the chosen tiles and compare.');
      wire(el, function () {
        var g = v(el, 'g'), an = E.cfgAnalyse(g), nf = E.cfgNormalForm(g), out = '';
        function L(a) { return a.length ? esc(a.join(', ')) : '—'; }
        out += '<h3>Grammar</h3>' + table(['Property', 'Result'], [['Start variable', esc(an.start)], ['Variables', L(an.variables)], ['Nullable', L(an.nullable) + (an.startNullable ? ' (ε is in the language)' : '')], ['Unit pairs', L(an.unitPairs)], ['Generating', L(an.generating)], ['Reachable', L(an.reachable)], ['Useless', '<strong>' + L(an.useless) + '</strong>']]) +
          '<p><strong>Chomsky normal form:</strong> ' + (nf.isCNF ? 'yes' : 'no — ' + esc(nf.notCNF.join('; '))) + '<br><strong>Greibach normal form:</strong> ' + (nf.isGNF ? 'yes' : 'no — ' + esc(nf.notGNF.join('; '))) + '</p>';
        if (nf.isCNF && v(el, 'w').trim()) {
          var c = E.cyk(g, v(el, 'w').trim()), rows = [];
          for (var len = c.n; len >= 1; len--) rows.push(['length ' + len].concat(c.table[len - 1].map(function (x) { return x.length ? '{' + esc(x.join(', ')) + '}' : '∅'; })));
          out += '<h3>CYK for “' + esc(v(el, 'w').trim()) + '”</h3>' + table(['Substring length'].concat(v(el, 'w').trim().split('').map(function (ch, i) { return 'from ' + (i + 1) + ' (' + esc(ch) + ')'; })), rows) +
            '<p>Top cell {' + esc(c.top.join(', ')) + '}: <strong>' + (c.accepted ? 'accepted' : 'rejected') + '</strong>.</p>';
        } else out += '<p>CYK needs the grammar in Chomsky normal form, so it is not run here.</p>';
        var p = E.pda(v(el, 'pda'), v(el, 'pin'), { mode: v(el, 'mode') });
        out += '<h3>PDA on “' + esc(v(el, 'pin')) + '”</h3>' + (p.accepted ? '<div class="trace">' + esc(p.path.join(' ⊢ ')) + '</div><p><strong>Accepted</strong> in ' + p.moves + ' moves.</p>' : '<p><strong>Rejected</strong>: no sequence of moves reads the whole input and ends ' + (v(el, 'mode') === 'empty' ? 'with an empty stack' : 'in qf') + ' (' + p.explored + ' configurations tried).</p>');
        var t = E.tm(v(el, 'tm'), v(el, 'tin'));
        out += '<h3>Turing machine on “' + esc(v(el, 'tin')) + '”</h3><div class="trace">' + esc(t.trace.join('\n')) + (t.steps >= t.trace.length ? '\n…' : '') + '</div><p>' + (t.accepted ? '<strong>Accepted</strong>' : t.halted ? '<strong>Rejected</strong> (stopped in state ' + esc(t.state) + ')' : '<strong>Still running</strong> after ' + t.steps + ' steps') + ' after ' + t.steps + ' steps; tape: <code>' + esc(t.tape || '(blank)') + '</code>.</p>';
        var tiles = v(el, 'pcp').split('\n').map(function (x) { return x.trim(); }).filter(Boolean).map(function (x) { var q = x.split('/'); return [q[0].trim(), (q[1] || '').trim()]; }),
          seq = v(el, 'seq').split(/[\s,]+/).filter(Boolean).map(Number), pc = E.pcp(tiles, seq);
        out += '<h3>Post correspondence</h3><div class="trace">top:    ' + esc(pc.top) + '\nbottom: ' + esc(pc.bottom) + '</div><p>' + (pc.match ? '<strong>Match</strong>: this sequence is a solution.' : '<strong>No match</strong> for this sequence.') + '</p>';
        return out;
      }, S);
    } });

  /* ---------- 18e. Web tools lab (chapter cs-web-server-tools) ---------- */
  lab({ id: 'webtools', name: 'Web tools calculator', group: 'Web technologies', exams: ['STET', 'TRE'], desc: 'The exact request a form sends by GET or POST (encoded data, URL, Content-Length); whether an npm version range accepts a version; the commit graph a list of Git commands makes; LIMIT and OFFSET for a results page; when a cookie expires; and a DOM query on your XML.',
    render: function (el) {
      var X1 = '<library>\n  <book id="b1" lang="en">\n    <title>Let Us C</title>\n    <price>350</price>\n  </book>\n  <book id="b2">\n    <title>Python &amp; You</title>\n    <price>420</price>\n  </book>\n</library>',
        G1 = 'commit "init"\ncheckout -b feature\ncommit "contact form"\ncheckout main\ncommit "fix footer"\nmerge feature',
        G2 = 'commit "init"\ncommit "add login page"\ncheckout -b feature\ncommit "form"\ncommit "validate form"\ncheckout main\nmerge feature';
      var S = [{ name: 'Chapter examples 2.2, 5.1, 8.2, 11.1, 12.1, 13.1', v: { method: 'POST', action: '/login.php', fields: 'user=asha\npass=p@ss 1', range: '^4.18.2', ver: '4.19.0', git: G1, total: '47', per: '10', page: '5', at: '22:30', age: '10800', xml: X1, tag: 'title', attr: '' } },
        { name: 'Search form by GET, tilde range, fast-forward merge', v: { method: 'GET', action: '/search', fields: 'q=bihar stet\npage=2', range: '~4.18.2', ver: '4.19.0', git: G2, total: '47', per: '10', page: '3', at: '10:00', age: '1440', xml: X1, tag: 'book', attr: 'lang' } },
        { name: 'Edge cases: Hindi text, ^0.x range, page past the end, delete cookie, bad XML', v: { method: 'POST', action: '/save', fields: 'name=आशा\ncity=Gaya & Nalanda', range: '^0.2.3', ver: '0.3.0', git: 'commit "a"\nbranch f\nmerge f', total: '47', per: '10', page: '6', at: '09:00', age: '0', xml: '<marks><sub>CS</marks></sub>', tag: '', attr: '' } }];
      el.innerHTML = shell(select('method', 'Form method', [['GET', 'GET'], ['POST', 'POST']], 'POST') + input('action', 'Form action (path)', '/login.php') +
        '<label class="f" for="lab-fields">Form fields: one name=value per line</label><textarea id="lab-fields" name="fields" rows="3">user=asha\npass=p@ss 1</textarea>' +
        input('range', 'npm version range (^, ~, exact, >=, 1.x, *)', '^4.18.2') + input('ver', 'Version to test', '4.19.0') +
        '<label class="f" for="lab-git">Git commands, one per line (commit "msg", branch x, checkout x, checkout -b x, switch x, switch -c x, merge x)</label><textarea id="lab-git" name="git" rows="6">' + esc(G1) + '</textarea>' +
        input('total', 'Total rows (SELECT COUNT(*))', '47', 'number') + input('per', 'Rows per page', '10', 'number') + input('page', 'Page number', '5', 'number') +
        input('at', 'Cookie set at (hh:mm or hh:mm:ss)', '22:30') + input('age', 'Max-Age in seconds', '10800', 'number') +
        '<label class="f" for="lab-xml">XML document</label><textarea id="lab-xml" name="xml" rows="8">' + esc(X1) + '</textarea>' +
        input('tag', 'getElementsByTagName( ) — leave empty to skip', 'title') + input('attr', 'getAttribute( ) on those elements — leave empty to skip', ''), S,
        'Form data: each name and value is encoded (letters, digits and * - . _ stay, a space becomes +, every other UTF-8 byte becomes %XX) and the pairs are joined by &. GET appends it to the action after ?; POST sends it as the body with Content-Length = its length in bytes. npm ranges: ^ allows anything below the next change of the left-most non-zero number; ~ allows only patch changes. Git: each commit gets the next number C1, C2, …; a merge is “already up to date” if the other branch is behind, a fast-forward if the current branch is behind, and otherwise a merge commit with two parents; the log follows first parents. Paging: OFFSET = (page − 1) × rows per page and pages = ⌈total ÷ rows per page⌉. Cookie: expiry = time set + Max-Age; Max-Age 0 deletes it at once. XML: the parser checks one root, closed and properly nested tags and quoted attributes, then builds the element tree.');
      wire(el, function () {
        var out = '', h = E.httpForm(v(el, 'method'), v(el, 'action'), v(el, 'fields'));
        out += '<h3>HTTP request (' + h.method + ')</h3><div class="trace">' + esc(h.requestLine + '\nHost: example.in' + (h.method === 'POST' ? '\nContent-Type: ' + h.contentType + '\nContent-Length: ' + h.contentLength + '\n\n' + h.body : '\n\n(no body)')) + '</div>' +
          '<p>' + (h.inUrl ? 'The data is in the URL (' + h.urlLength + ' characters), so it shows in the address bar, history and server logs. PHP reads it from <code>$_GET</code>.' : 'The data is in the body (' + h.contentLength + ' bytes) and not in the URL. PHP reads it from <code>$_POST</code>. Without HTTPS it is still readable on the network.') + '</p>';
        var sv = E.semver(v(el, 'range'), v(el, 'ver'));
        out += '<h3>npm range</h3><p><code>' + esc(v(el, 'range')) + '</code> allows versions ' + (sv.from ? '≥ ' + esc(sv.from) : 'from any') + (sv.below ? ' and &lt; ' + esc(sv.below) : '') + '. Version <code>' + esc(v(el, 'ver')) + '</code>: <strong>' + (sv.satisfies ? 'allowed' : 'not allowed') + '</strong>.</p>';
        var g = E.git(v(el, 'git'));
        out += '<h3>Git history</h3><ol>' + g.events.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
          table(['Branch', 'Points to'], Object.keys(g.branches).map(function (b) { return [esc(b) + (b === g.head ? ' (HEAD)' : ''), g.branches[b]]; })) +
          '<p>' + g.commits + ' commits; merge commits: ' + (g.mergeCommits.length ? g.mergeCommits.join(', ') : 'none') + '. <code>git log</code> on ' + esc(g.head) + ' (first parents): ' + g.log.join(' → ') + '.</p>';
        var pg = E.paginate(+v(el, 'total'), +v(el, 'per'), +v(el, 'page'));
        out += '<h3>Paging</h3><p>' + pg.pages + ' pages. Page ' + esc(v(el, 'page')) + ': <code>… ORDER BY id ' + pg.sql + '</code> (MySQL short form <code>' + pg.shortSql + '</code>). ' + (pg.exists ? 'It shows rows ' + pg.first + ' to ' + pg.last + ' (' + pg.rowsOnPage + ' rows).' : '<strong>No rows</strong>: this page is past the end, so the script should show “no such page”.') + '</p>';
        var ck = E.cookieExpiry(v(el, 'at'), +v(el, 'age'));
        out += '<h3>Cookie</h3><p>' + (ck.deleteNow ? 'Max-Age 0 or less: the browser <strong>deletes the cookie at once</strong>.' : 'The browser sends the cookie until <strong>' + ck.expiresAt + '</strong>' + (ck.days ? ' (' + ck.days + ' day' + (ck.days > 1 ? 's' : '') + ' later)' : ' the same day') + '.') + '</p>';
        var xd = E.xmlDom(v(el, 'xml'), v(el, 'tag').trim(), v(el, 'attr').trim());
        out += '<h3>XML DOM</h3>' + (!xd.wellFormed ? '<p><strong>Not well-formed</strong>: ' + esc(xd.error) + '</p>' :
          '<p>Well-formed. Root element <code>' + esc(xd.root) + '</code>, ' + xd.elements + ' element nodes, depth ' + xd.depth + '; the root has ' + xd.rootChildren + ' child element' + (xd.rootChildren === 1 ? '' : 's') + '.</p>' +
          (v(el, 'tag').trim() ? table(['#', 'Element', 'textContent'].concat(v(el, 'attr').trim() ? ['getAttribute(\'' + esc(v(el, 'attr').trim()) + '\')'] : []), xd.texts.map(function (tx, i) { return [String(i), esc(v(el, 'tag').trim()), esc(tx)].concat(v(el, 'attr').trim() ? [xd.attrs[i] == null ? 'null' : '"' + esc(xd.attrs[i]) + '"'] : []); })) + '<p>getElementsByTagName(\'' + esc(v(el, 'tag').trim()) + '\').length = <strong>' + xd.matches + '</strong>.</p>' : ''));
        return out;
      }, S);
    } });

  /* ---------- 19. Bihar rivers map quiz (uses the schematic map from the benchmark chapter) ---------- */
  lab({ id: 'bihar-rivers', name: 'Bihar rivers map quiz', group: 'Bihar Special', exams: ['CCE', 'TRE', 'STET'], desc: 'Identify rivers on a schematic map of Bihar and learn which bank of the Ganga they join.',
    render: function (el) {
      BEA.load('content/bihar/bihar-rivers.js').then(function () {
        var M = BEA.data['bihar-river-map'];
        var order = BEA.shuffle(M.rivers.map(function (r) { return r.id; })), i = 0, score = 0;
        var ask = function () {
          if (i >= order.length) { el.querySelector('#rq').innerHTML = '<p><strong>Score ' + score + ' / ' + order.length + '.</strong></p><button class="btn" id="rqAgain">Try again</button>'; el.querySelector('#rqAgain').onclick = function () { order = BEA.shuffle(order); i = 0; score = 0; ask(); }; return; }
          var target = M.rivers.filter(function (r) { return r.id === order[i]; })[0];
          BEA.$$('#bmap [data-river]', el).forEach(function (p) { p.classList.toggle('quiz-hi', p.getAttribute('data-river') === target.id); });
          var opts = BEA.shuffle([target].concat(BEA.shuffle(M.rivers.filter(function (r) { return r.id !== target.id; })).slice(0, 3)));
          el.querySelector('#rq').innerHTML = '<p>Question ' + (i + 1) + ' of ' + order.length + ': which river is highlighted in orange?</p><div class="opts">' + opts.map(function (o) { return '<button class="btn quiet" data-ans="' + o.id + '">' + esc(o.name) + '</button>'; }).join('') + '</div><div id="rqfb"></div>';
          BEA.$$('[data-ans]', el).forEach(function (b) { b.onclick = function () { var ok = b.getAttribute('data-ans') === target.id; if (ok) score++; el.querySelector('#rqfb').innerHTML = '<p class="verdict ' + (ok ? 'ok' : 'bad') + '">' + (ok ? 'Correct' : 'It is the ' + esc(target.name)) + '</p><p class="small">' + esc(target.fact) + '</p><button class="btn sm" id="rqNext">Next</button>'; BEA.$$('[data-ans]', el).forEach(function (x) { x.disabled = true; }); el.querySelector('#rqNext').onclick = function () { i++; ask(); }; }; });
        };
        el.innerHTML = '<div class="lab"><div class="card" id="bmap">' + M.svg + '<p class="small muted">' + esc(M.note) + '</p></div><div class="card" id="rq"></div></div><style>#bmap .quiz-hi{stroke:var(--accent)!important;stroke-width:6!important}</style>';
        ask();
      });
    } });

  /* ---------- 20. Constitution explorer (Fundamental Rights) ---------- */
  lab({ id: 'constitution', name: 'Constitution explorer: Part III', group: 'Polity', exams: ['CCE', 'TRE'], desc: 'Search Articles 12–35: what each says, who can claim it, exceptions and key cases.',
    render: function (el) {
      BEA.load('content/gs-plus/pol-fr-plus.js').then(function () {
        var A = BEA.data['fr-articles'];
        el.innerHTML = '<div class="card"><label class="f" for="cx">Search by article number or word (e.g. 21, writ, foreigners, untouchability)</label><input id="cx" type="search" style="width:100%"><div class="row" style="margin-top:8px"><label><input type="checkbox" id="cxCit"> Only rights limited to citizens</label></div><div id="cxOut" style="margin-top:12px"></div></div>';
        var show = function () {
          var q = el.querySelector('#cx').value.trim().toLowerCase(), cit = el.querySelector('#cxCit').checked;
          var rows = A.filter(function (a) { return (!cit || a.who === 'Citizens only') && (!q || (a.art + ' ' + a.title + ' ' + a.what + ' ' + a.exc + ' ' + a.cases).toLowerCase().indexOf(q) >= 0); });
          el.querySelector('#cxOut').innerHTML = rows.length ? table(['Article', 'Right', 'What it guarantees', 'Who can claim', 'Exceptions / limits', 'Key cases'], rows.map(function (a) { return ['<strong>' + esc(a.art) + '</strong>', esc(a.title), md(a.what), esc(a.who), md(a.exc), md(a.cases)]; })) : '<p class="empty">No article matches.</p>';
        };
        el.querySelector('#cx').addEventListener('input', show); el.querySelector('#cxCit').addEventListener('change', show); show();
      });
    } });
})();
