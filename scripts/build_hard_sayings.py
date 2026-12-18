#!/usr/bin/env python3
"""data/hard-sayings.json and data/miracles.json: which verses have an entry in
hard-sayings.html or miracles.html (miracles also carry k:1 for a counterfeit sign).
book id → chapter → [{v1, v2, a: anchor, n: name}]. The reading page puts a
"Hard saying explained" link under the note on those verses. Run by
build_search_index.py (and so by publish.sh)."""
import json, os, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.dont_write_bytecode = True


def build():
    from build_search_index import literal
    for page in ('hard-sayings', 'miracles'):
        src = os.path.join(ROOT, page + '.html')
        if not os.path.exists(src):
            continue
        out = {}
        for e in literal(open(src, encoding='utf-8').read(), 'TERMS'):
            x = {'v1': int(e['v1']), 'v2': int(e['v2']), 'a': e['anchor'], 'n': e['name']}
            if e.get('kind') == 'counterfeit':
                x['k'] = 1
            out.setdefault(e['book'], {}).setdefault(str(e['ch']), []).append(x)
        with open(os.path.join(ROOT, 'data', page + '.json'), 'w', encoding='utf-8') as f:
            json.dump(out, f, ensure_ascii=False, separators=(',', ':'))


if __name__ == '__main__':
    build()
