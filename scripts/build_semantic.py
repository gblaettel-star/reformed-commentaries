#!/usr/bin/env python3
"""Fingerprint the commentary for "search by meaning" (semantic/items.json, semantic/index.bin).

One item for each Bible chapter, each study unit and each entry on the Reference
pages: its title and the start of its text, turned into 384 numbers by the
model in scripts/semantic_model.py. The app compares a reader's question with
these (semantic.js) and opens the place the search index (search/places.json)
has for the item.

build_search_index.py calls build() after it writes search/places.json. Only
new or changed items are worked out again; the others keep their fingerprints.
Without numpy (or without the model) it leaves semantic/ as it is.
"""
import hashlib, html, json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(ROOT, 'semantic')
PREFER = ['o', 'es', 't', 'e', 'r', 'sec', 'so', 'c', 'n', 'st', 'se']


def plain(h):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', h or ''))).strip()


def collect():
    """[(key, text)] in a fixed order; key = [book id or 'r:page', chapter or card, field, i]."""
    meta = json.load(open(os.path.join(ROOT, 'search', 'places.json'), encoding='utf-8'))
    src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    block = src[src.index('const BOOKS = ['):]; block = block[:block.index('];')]
    titles = {m.group(1): plain(m.group(2)) for m in re.finditer(r"\{\s*id:'([a-z0-9-]+)',\s*title:'((?:[^'\\]|\\.)*)'", block)}
    F, books, nb = meta['fields'], meta['books'], len(meta['books'])
    best, refs = {}, []
    for p in meta['places']:
        b, k, i, f = p[0], p[1], p[2], F[p[3]]
        if b >= nb:
            refs.append((meta['refs'][b - nb][0], k, i, p[4]))
            continue
        cur = best.get((b, k))
        if f in PREFER and (cur is None or PREFER.index(f) < PREFER.index(cur[0])):
            best[(b, k)] = (f, i)
    out, cache = [], {}
    for (b, k), (f, i) in sorted(best.items(), key=lambda x: (x[0][0], int(x[0][1]) if str(x[0][1]).isdigit() else 10**6)):
        bid = books[b]
        if bid not in cache: cache[bid] = json.load(open(os.path.join(ROOT, 'data', bid + '.json'), encoding='utf-8'))
        ch = cache[bid].get(str(k)) or {}
        name = titles.get(bid, bid)
        ref = plain(ch.get('ref'))
        ref = re.sub(r'^Chapter\s+', '', ref)
        head = name + (' ' + ref if ref and ref not in ('Introduction',) and not ref.startswith('Unit') else '')
        if bid == 'psalms' and ref.startswith('Psalm'): head = ref
        tt = plain(ch.get('title') or ch.get('subtitle'))
        if tt and tt != name: head += ': ' + tt
        body = plain(ch.get('bigPicture') or ch.get('overview') or ch.get('intro') or ch.get('essay') or '')
        out.append(([bid, k, f, i], head + '. ' + body[:1200], head[:110]))
    rtexts = {}
    for page, card, i, label in refs:
        if page not in rtexts: rtexts[page] = json.load(open(os.path.join(ROOT, 'search', 'r-' + page + '.json'), encoding='utf-8'))
        out.append((['r:' + page, card, 'ref', i], rtexts[page][i][:1200], label[:110]))
    return out


def build(quiet=False):
    try:
        import numpy as np
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import semantic_model
        if not os.path.exists(os.path.join(DIR, 'model.bin')): raise ImportError('no model')
    except ImportError as e:
        if not quiet: print('search by meaning: not rebuilt (%s)' % e)
        return
    items = collect()
    model_id = hashlib.md5(open(os.path.join(DIR, 'model.bin'), 'rb').read()).hexdigest()[:10]
    old = {}
    try:
        prev = json.load(open(os.path.join(DIR, 'items.json')))
        if prev.get('model') == model_id:
            raw = open(os.path.join(DIR, 'index.bin'), 'rb').read(); N, D = len(prev['items']), prev['dim']
            vq = np.frombuffer(raw, np.int8, N * D).reshape(N, D); vs = np.frombuffer(raw, '<f4', N, N * D + (-(N * D)) % 4)
            for j, it in enumerate(prev['items']): old[it[4]] = vq[j].astype(np.float32) * vs[j]
    except (OSError, ValueError, KeyError):
        pass
    m, vecs, rows, new = None, [], [], 0
    for key, text, title in items:
        h = hashlib.md5(text.encode('utf-8')).hexdigest()[:10]
        if h in old: v = old[h]
        else:
            if m is None: m = semantic_model.Model()
            v = m.encode(text); new += 1
        vecs.append(v); rows.append(key + [h, title])
    V = np.array(vecs, dtype=np.float32)
    sc = np.abs(V).max(axis=1) / 127.0; sc[sc == 0] = 1
    q = np.clip(np.rint(V / sc[:, None]), -127, 127).astype(np.int8)
    raw = q.tobytes(); raw += b'\0' * ((-len(raw)) % 4); raw += sc.astype('<f4').tobytes()
    data = {'v': 1, 'model': model_id, 'dim': int(V.shape[1]), 'hash': hashlib.md5(raw).hexdigest()[:10], 'items': rows}
    js = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    p = os.path.join(DIR, 'items.json')
    if not os.path.exists(p) or open(p, encoding='utf-8').read() != js:
        open(p, 'w', encoding='utf-8').write(js)
        open(os.path.join(DIR, 'index.bin'), 'wb').write(raw)
    if not quiet: print('search by meaning: %d items, %d worked out anew' % (len(rows), new))


if __name__ == '__main__':
    build()
