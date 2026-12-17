// semantic.js — "search by meaning" on the reader's own phone.
// A small language model (all-MiniLM-L6-v2, Apache 2.0) turns the reader's question
// into a "meaning fingerprint" of 384 numbers and compares it with the fingerprints
// of every chapter, study unit and reference entry (made beforehand by
// scripts/build_semantic.py), so a question finds what it is about even when its
// words are not in the text. Nothing leaves the phone.
//
// The arithmetic here must match scripts/semantic_model.py, which makes the
// fingerprints of the commentary: the same tokenizer, the same 8-bit weights.
//
// Sem.warm()        fetch and prepare everything (called quietly after the app opens)
// Sem.search(q, n)  -> Promise of [{ key: [book or 'r:page', chapter or card, field, i], score }]
var Sem = (function(){
  var BASE = 'semantic/', ready = null, M = null;

  // model.json and items.json: the network first (they say which model and index are current);
  // the model and index files themselves carry their version in the address, so a kept copy is right.
  function get(url, kind) {
    if (!/\?v=/.test(url)) return fetch(url, { cache: 'no-cache' }).then(function(r){ if (!r.ok) throw 0; if (window.caches) { var c2 = r.clone(); caches.open('sdg-semantic').then(function(c){ c.put(url, c2); }); } return r[kind](); })
      .catch(function(){ return caches.open('sdg-semantic').then(function(c){ return c.match(url); }).then(function(r){ if (!r) throw new Error(url); return r[kind](); }); });
    var net = function(){ return fetch(url).then(function(r){ if (!r.ok) throw new Error(url); return r[kind](); }); };
    if (!window.caches) return net();
    // Kept in the app's cache once fetched, so search by meaning works offline
    return caches.open('sdg-semantic').then(function(c){
      return c.match(url).then(function(r){
        if (r) return r[kind]();
        return fetch(url).then(function(res){ if (!res.ok) throw new Error(url); c.put(url, res.clone()); return res[kind](); });
      });
    }).catch(net);
  }

  function warm() {
    if (!ready) ready = Promise.all([get(BASE + 'model.json', 'json'), get(BASE + 'items.json', 'json')]).then(function(r){
      var meta = r[0], items = r[1], v = '?v=' + (items.model || '');
      return Promise.all([get(BASE + 'model.bin' + v, 'arrayBuffer'), get(BASE + 'vocab.txt' + v, 'text'), get(BASE + 'index.bin?v=' + items.hash, 'arrayBuffer')])
        .then(function(b){ M = build(meta, items, b[0], b[1], b[2]); return M; });
    }).catch(function(e){ ready = null; throw e; });
    return ready;
  }

  function build(meta, items, bin, vocabText, index) {
    var t = {};
    Object.keys(meta.t).forEach(function(name){
      var d = meta.t[name], n = d.s.reduce(function(a, b){ return a * b; }, 1);
      t[name] = d.k === 'i8'
        ? { q: new Int8Array(bin, d.o, n), sc: new Float32Array(bin, d.so, d.s[0]), rows: d.s[0], cols: d.s[1] }
        : { f: new Float32Array(bin, d.o, n) };
    });
    var vocab = {}, words = vocabText.split('\n');
    for (var i = 0; i < words.length; i++) if (words[i]) vocab[words[i]] = i;
    var N = items.items.length, D = meta.dim;
    return { meta: meta, t: t, vocab: vocab, items: items.items, N: N,
             vq: new Int8Array(index, 0, N * D), vs: new Float32Array(index, N * D + ((4 - (N * D) % 4) % 4), N) };
  }

  // ── Tokenizer: BERT uncased word pieces (as basic_tokens() and wordpiece() in the Python) ──
  var PUNCT = /[!-\/:-@\[-`{-~]|\p{P}/u;
  function basicTokens(text) {
    var out = [];
    text = text.replace(/[\t\n\r]/g, ' ').replace(/[\p{Cc}\p{Cf}\u0000\ufffd]/gu, '').replace(/\p{Zs}/gu, ' ');
    text.split(/\s+/).forEach(function(w){
      if (!w) return;
      w = w.toLowerCase().normalize('NFD').replace(/\p{Mn}/gu, '');
      var cur = '';
      for (var c of w) {
        if (PUNCT.test(c)) { if (cur) { out.push(cur); cur = ''; } out.push(c); }
        else cur += c;
      }
      if (cur) out.push(cur);
    });
    return out;
  }
  function wordpiece(word, vocab) {
    if (word.length > 100) return [vocab['[UNK]']];
    var ids = [], start = 0, chars = Array.from(word);
    while (start < chars.length) {
      var end = chars.length, cur = null;
      while (start < end) {
        var sub = (start ? '##' : '') + chars.slice(start, end).join('');
        if (vocab[sub] !== undefined) { cur = vocab[sub]; break; }
        end--;
      }
      if (cur === null) return [vocab['[UNK]']];
      ids.push(cur); start = end;
    }
    return ids;
  }
  function tokens(text) {
    var v = M.vocab, max = M.meta.maxlen, out = [v['[CLS]']], ws = basicTokens(text);
    for (var i = 0; i < ws.length && out.length < max - 1; i++) out = out.concat(wordpiece(ws[i], v));
    out = out.slice(0, max - 1); out.push(v['[SEP]']);
    return out;
  }

  // ── The model ──
  function linear(x, n, name, inDim) {            // x: n × inDim  ->  n × out
    var W = M.t[name + '.w'], b = M.t[name + '.b'].f, out = W.rows, q = W.q, sc = W.sc, y = new Float32Array(n * out);
    for (var r = 0; r < n; r++) {
      var xo = r * inDim, yo = r * out;
      for (var o = 0; o < out; o++) {
        var s = 0, wo = o * inDim;
        for (var i = 0; i < inDim; i++) s += x[xo + i] * q[wo + i];
        y[yo + o] = s * sc[o] + b[o];
      }
    }
    return y;
  }
  function layernorm(x, n, D, g, b) {
    for (var r = 0; r < n; r++) {
      var o = r * D, m = 0, v = 0, i;
      for (i = 0; i < D; i++) m += x[o + i];
      m /= D;
      for (i = 0; i < D; i++) { var d = x[o + i] - m; v += d * d; }
      var inv = 1 / Math.sqrt(v / D + 1e-12);
      for (i = 0; i < D; i++) x[o + i] = (x[o + i] - m) * inv * g[i] + b[i];
    }
  }
  function erf(x) {                                 // Abramowitz and Stegun 7.1.26, as in the Python
    var s = x < 0 ? -1 : 1; x = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * x);
    return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x));
  }
  function embed(text) {
    var ids = tokens(text), n = ids.length, D = M.meta.dim, H = M.meta.heads, hd = D / H, t = M.t;
    var x = new Float32Array(n * D), tok = t.tok, pos = t.pos.f;
    for (var r = 0; r < n; r++) {
      var row = ids[r] * D, s = tok.sc[ids[r]];
      for (var i = 0; i < D; i++) x[r * D + i] = tok.q[row + i] * s + pos[r * D + i];
    }
    layernorm(x, n, D, t['ln0.w'].f, t['ln0.b'].f);
    var scale = 1 / Math.sqrt(hd), att = new Float32Array(n);
    for (var L = 0; L < M.meta.layers; L++) {
      var q = linear(x, n, L + '.q', D), k = linear(x, n, L + '.k', D), v = linear(x, n, L + '.v', D), c = new Float32Array(n * D);
      for (var h = 0; h < H; h++) {
        var ho = h * hd;
        for (var a = 0; a < n; a++) {
          var mx = -Infinity, j, d;
          for (j = 0; j < n; j++) {
            var s2 = 0;
            for (d = 0; d < hd; d++) s2 += q[a * D + ho + d] * k[j * D + ho + d];
            att[j] = s2 * scale; if (att[j] > mx) mx = att[j];
          }
          var sum = 0;
          for (j = 0; j < n; j++) { att[j] = Math.exp(att[j] - mx); sum += att[j]; }
          for (j = 0; j < n; j++) {
            var p = att[j] / sum;
            for (d = 0; d < hd; d++) c[a * D + ho + d] += p * v[j * D + ho + d];
          }
        }
      }
      var o = linear(c, n, L + '.o', D);
      for (var i2 = 0; i2 < n * D; i2++) o[i2] += x[i2];
      layernorm(o, n, D, t[L + '.ln1.w'].f, t[L + '.ln1.b'].f);
      var hmid = linear(o, n, L + '.i', D), FF = t[L + '.i.w'].rows;
      for (var i3 = 0; i3 < hmid.length; i3++) { var z = hmid[i3]; hmid[i3] = 0.5 * z * (1 + erf(z / Math.SQRT2)); }
      var f = linear(hmid, n, L + '.f', FF);
      for (var i4 = 0; i4 < n * D; i4++) f[i4] += o[i4];
      layernorm(f, n, D, t[L + '.ln2.w'].f, t[L + '.ln2.b'].f);
      x = f;
    }
    var e = new Float32Array(D), norm = 0;
    for (var r2 = 0; r2 < n; r2++) for (var i5 = 0; i5 < D; i5++) e[i5] += x[r2 * D + i5] / n;
    for (var i6 = 0; i6 < D; i6++) norm += e[i6] * e[i6];
    norm = Math.sqrt(norm) || 1;
    for (var i7 = 0; i7 < D; i7++) e[i7] /= norm;
    return e;
  }

  function search(q, n) {
    return warm().then(function(){
      var e = embed(q), D = M.meta.dim, res = [];
      for (var j = 0; j < M.N; j++) {
        var s = 0, o = j * D;
        for (var i = 0; i < D; i++) s += e[i] * M.vq[o + i];
        res.push([s * M.vs[j], j]);
      }
      res.sort(function(a, b){ return b[0] - a[0]; });
      return res.slice(0, n || 10).map(function(r){ return { key: M.items[r[1]], score: r[0] }; });
    });
  }

  return { warm: warm, search: search, embed: function(t){ return warm().then(function(){ return Array.from(embed(t)); }); },
           tokens: function(t){ return warm().then(function(){ return tokens(t); }); } };
})();
