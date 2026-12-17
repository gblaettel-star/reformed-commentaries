#!/usr/bin/env python3
"""The small language model behind "search by meaning" (semantic/).

The model is all-MiniLM-L6-v2 (sentence-transformers, Apache 2.0): it turns a
piece of text into 384 numbers, a "meaning fingerprint", so that texts that
mean similar things get similar numbers. The app runs it on the reader's phone
(semantic.js) to fingerprint a question; scripts/build_semantic.py fingerprints
the commentary's chapters, studies and reference entries with this file.

Both run the same arithmetic on the same weights, stored in the app's own
compact format (semantic/model.bin + model.json): each weight matrix as 8-bit
numbers with one scale per row, which keeps the download near 23 MB.

  python3 scripts/semantic_model.py convert MODEL.safetensors VOCAB.txt
      makes semantic/model.bin, semantic/model.json and semantic/vocab.txt
"""
import json, os, re, struct, sys, unicodedata
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(ROOT, 'semantic')
MAXLEN = 128          # tokens, [CLS] and [SEP] included
LAYERS, HEADS, DIM = 6, 12, 384


# ── Converting the published weights into the app's format ──────────────────
def convert(st_path, vocab_path):
    from safetensors.numpy import load_file
    w = load_file(st_path)
    w = {re.sub(r'^(bert|model)\.', '', k): v.astype(np.float32) for k, v in w.items()}
    tensors = []            # (name, array, 'i8' | 'f32')
    tensors.append(('tok', w['embeddings.word_embeddings.weight'], 'i8'))
    pos = w['embeddings.position_embeddings.weight'][:MAXLEN] + w['embeddings.token_type_embeddings.weight'][0]
    tensors.append(('pos', pos, 'f32'))
    tensors.append(('ln0.w', w['embeddings.LayerNorm.weight'], 'f32'))
    tensors.append(('ln0.b', w['embeddings.LayerNorm.bias'], 'f32'))
    for L in range(LAYERS):
        p = 'encoder.layer.%d.' % L
        for short, name in (('q', 'attention.self.query'), ('k', 'attention.self.key'), ('v', 'attention.self.value'),
                            ('o', 'attention.output.dense'), ('i', 'intermediate.dense'), ('f', 'output.dense')):
            tensors.append(('%d.%s.w' % (L, short), w[p + name + '.weight'], 'i8'))
            tensors.append(('%d.%s.b' % (L, short), w[p + name + '.bias'], 'f32'))
        for short, name in (('ln1', 'attention.output.LayerNorm'), ('ln2', 'output.LayerNorm')):
            tensors.append(('%d.%s.w' % (L, short), w[p + name + '.weight'], 'f32'))
            tensors.append(('%d.%s.b' % (L, short), w[p + name + '.bias'], 'f32'))
    os.makedirs(DIR, exist_ok=True)
    meta, buf = {'maxlen': MAXLEN, 'layers': LAYERS, 'heads': HEADS, 'dim': DIM, 't': {}}, bytearray()
    def pad4():
        while len(buf) % 4: buf.append(0)
    for name, a, kind in tensors:
        if kind == 'i8':
            sc = np.abs(a).max(axis=1) / 127.0
            sc[sc == 0] = 1.0
            q = np.clip(np.rint(a / sc[:, None]), -127, 127).astype(np.int8)
            pad4(); soff = len(buf); buf += sc.astype('<f4').tobytes()
            off = len(buf); buf += q.tobytes()
            meta['t'][name] = {'s': list(a.shape), 'k': 'i8', 'o': off, 'so': soff}
        else:
            pad4(); off = len(buf); buf += a.astype('<f4').tobytes()
            meta['t'][name] = {'s': list(a.shape), 'k': 'f32', 'o': off}
    open(os.path.join(DIR, 'model.bin'), 'wb').write(bytes(buf))
    json.dump(meta, open(os.path.join(DIR, 'model.json'), 'w'), separators=(',', ':'))
    vocab = open(vocab_path, encoding='utf-8').read().split('\n')
    while vocab and vocab[-1] == '': vocab.pop()
    open(os.path.join(DIR, 'vocab.txt'), 'w', encoding='utf-8').write('\n'.join(vocab) + '\n')
    print('semantic/model.bin %.1f MB, %d words' % (len(buf) / 1e6, len(vocab)))


# ── Loading (the 8-bit weights, turned back into numbers exactly as the phone does) ──
class Model:
    def __init__(self):
        meta = json.load(open(os.path.join(DIR, 'model.json')))
        raw = open(os.path.join(DIR, 'model.bin'), 'rb').read()
        self.w = {}
        for name, t in meta['t'].items():
            n = int(np.prod(t['s']))
            if t['k'] == 'i8':
                q = np.frombuffer(raw, np.int8, n, t['o']).reshape(t['s']).astype(np.float32)
                sc = np.frombuffer(raw, '<f4', t['s'][0], t['so']).astype(np.float32)
                self.w[name] = q * sc[:, None]
            else:
                self.w[name] = np.frombuffer(raw, '<f4', n, t['o']).reshape(t['s']).astype(np.float32)
        self.vocab = {w: i for i, w in enumerate(open(os.path.join(DIR, 'vocab.txt'), encoding='utf-8').read().split('\n')) if w}

    # BERT's uncased word-piece tokenizer (must match semantic.js): clean, lower-case,
    # strip accents, split on spaces and on each punctuation mark, then word pieces.
    def tokens(self, text):
        out = [self.vocab['[CLS]']]
        for word in basic_tokens(text):
            out.extend(self.wordpiece(word))
            if len(out) >= MAXLEN - 1: break
        return out[:MAXLEN - 1] + [self.vocab['[SEP]']]

    def wordpiece(self, word):
        if len(word) > 100: return [self.vocab['[UNK]']]
        ids, start = [], 0
        while start < len(word):
            end, cur = len(word), None
            while start < end:
                sub = ('##' if start else '') + word[start:end]
                if sub in self.vocab: cur = self.vocab[sub]; break
                end -= 1
            if cur is None: return [self.vocab['[UNK]']]
            ids.append(cur); start = end
        return ids

    def encode(self, text):
        ids = self.tokens(text)
        w, n = self.w, len(ids)
        x = w['tok'][ids] + w['pos'][:n]
        x = layernorm(x, w['ln0.w'], w['ln0.b'])
        hd = DIM // HEADS
        for L in range(LAYERS):
            g = lambda s: (w['%d.%s.w' % (L, s)], w['%d.%s.b' % (L, s)])
            q = x @ g('q')[0].T + g('q')[1]; k = x @ g('k')[0].T + g('k')[1]; v = x @ g('v')[0].T + g('v')[1]
            q = q.reshape(n, HEADS, hd).transpose(1, 0, 2); k = k.reshape(n, HEADS, hd).transpose(1, 0, 2); v = v.reshape(n, HEADS, hd).transpose(1, 0, 2)
            a = q @ k.transpose(0, 2, 1) / np.sqrt(hd)
            a = np.exp(a - a.max(axis=-1, keepdims=True)); a /= a.sum(axis=-1, keepdims=True)
            c = (a @ v).transpose(1, 0, 2).reshape(n, DIM)
            x = layernorm(x + c @ g('o')[0].T + g('o')[1], w['%d.ln1.w' % L], w['%d.ln1.b' % L])
            h = gelu(x @ g('i')[0].T + g('i')[1])
            x = layernorm(x + h @ g('f')[0].T + g('f')[1], w['%d.ln2.w' % L], w['%d.ln2.b' % L])
        e = x.mean(axis=0)
        return e / max(np.linalg.norm(e), 1e-12)


def is_punct(c):
    o = ord(c)
    return 33 <= o <= 47 or 58 <= o <= 64 or 91 <= o <= 96 or 123 <= o <= 126 or unicodedata.category(c).startswith('P')


def basic_tokens(text):
    clean = []
    for c in text:
        o, cat = ord(c), unicodedata.category(c)
        if o == 0 or o == 0xfffd or (cat in ('Cc', 'Cf') and c not in '\t\n\r'): continue
        clean.append(' ' if c in '\t\n\r' or cat == 'Zs' else c)
    words = []
    for w in ''.join(clean).split():
        w = ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn')
        cur = ''
        for c in w:
            if is_punct(c):
                if cur: words.append(cur); cur = ''
                words.append(c)
            else: cur += c
        if cur: words.append(cur)
    return words


def layernorm(x, g, b):
    m = x.mean(axis=-1, keepdims=True)
    v = ((x - m) ** 2).mean(axis=-1, keepdims=True)
    return (x - m) / np.sqrt(v + 1e-12) * g + b


def erf(x):
    # Abramowitz and Stegun 7.1.26 (the same formula in semantic.js)
    s = np.sign(x); x = np.abs(x)
    t = 1.0 / (1.0 + 0.3275911 * x)
    y = 1.0 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * np.exp(-x * x)
    return s * y


def gelu(x):
    return 0.5 * x * (1.0 + erf(x / np.sqrt(2.0)))


if __name__ == '__main__':
    if sys.argv[1:2] == ['convert']:
        convert(sys.argv[2], sys.argv[3])
    else:
        m = Model()
        for t in sys.argv[1:]:
            print(t, m.tokens(t)[:20], m.encode(t)[:5])
