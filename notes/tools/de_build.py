#!/usr/bin/env python3
"""de_build.py BOOK OUTDIR [N,N…] — assemble data/de/BOOK.json from translated chapters.
With a list of chapter numbers, only those are built (a partly translated book: list
the same chapters in DE_BOOKS in index.html, e.g. exodus: [12]).
OUTDIR holds BOOK-N.json, one translated chapter each (the shape of data/BOOK.json[N]).
The Bible wording is never translated: the chapter `text` and every `quote` are
filled in here from the Elberfelder 1905 (data/de/bible/BOOK.json), by the verses
each note's German reference names ("V. 3–5", "Hebräer 1,1–2")."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.dont_write_bytecode = True
from de_books import ALIAS
from de_verse import chapter
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))

def verses(bid, ch, a, b):
    vs = chapter(bid, ch)
    got = [vs[v] for v in range(a, b + 1) if v in vs]
    if not got: raise SystemExit('no Elberfelder text for %s %d,%d–%d' % (bid, ch, a, b))
    return ' '.join(got)

def vrange(ref):
    m = re.match(r'^\s*VV?\.\s*(\d+)[a-d]?(?:\s*(?:[–—-]|&ndash;)\s*(\d+))?', ref, re.I)
    return (int(m.group(1)), int(m.group(2) or m.group(1))) if m else None

def kv_ref(ref):
    """The parts of a key-verse reference; a one-chapter book gives only the verse (Philemon 17)."""
    ref = re.sub(r'^(\s*(?:Obadja|Philemon|[23]\. ?Johannes|Judas))\s+(\d+)(?!\s*,|\d)', r'\1 1,\2', ref)
    return re.match(r'^\s*(.+?)\s+(\d+),(\d+)(?:\s*[–-]\s*(\d+))?', ref)


def build(book, outdir, only=None):
    en = json.load(open(os.path.join(ROOT, 'data', book + '.json'), encoding='utf-8'))
    bible = json.load(open(os.path.join(ROOT, 'data', 'de', 'bible', book + '.json'), encoding='utf-8'))
    out = {}
    for k, ech in en.items():
        if only and k not in only: continue
        f = os.path.join(outdir, '%s-%s.json' % (book, k))
        if not os.path.exists(f): raise SystemExit('missing ' + f)
        d = json.load(open(f, encoding='utf-8'))
        if 'text' in ech: d['text'] = bible[k]['text'] if k in bible else ech['text']
        if ech.get('ref') == 'Chapter ' + k and d.get('ref', '').strip() in ('', ech['ref']): d['ref'] = 'Kapitel ' + k
        if ech.get('ref') == 'Introduction' and d.get('ref', '').strip() in ('', 'Introduction'): d['ref'] = 'Einleitung'
        for i, (ev, dv) in enumerate(zip(ech.get('verseByVerse', []), d.get('verseByVerse', []))):
            if not ev.get('quote'): continue
            r = vrange(dv.get('ref', '')) or vrange(ev.get('ref', ''))
            if not r: raise SystemExit('%s %s: cannot read the verses of %r' % (book, k, dv.get('ref')))
            dv['quote'] = verses(book, int(k), *r)
        ekv, dkv = ech.get('keyVerse'), d.get('keyVerse')
        if isinstance(ekv, dict) and ekv.get('quote') and isinstance(dkv, dict):
            m = kv_ref(dkv.get('ref', ''))
            if not m or m.group(1).lower() not in ALIAS: raise SystemExit('%s %s: cannot read key verse %r' % (book, k, dkv.get('ref')))
            dkv['quote'] = verses(ALIAS[m.group(1).lower()], int(m.group(2)), int(m.group(3)), int(m.group(4) or m.group(3)))
        # keep the English key order
        out[k] = {key: d[key] for key in list(ech) if key in d}
        for key in d:
            if key not in out[k]: out[k][key] = d[key]
    p = os.path.join(ROOT, 'data', 'de', book + '.json')
    with open(p, 'w', encoding='utf-8') as fh: json.dump(out, fh, ensure_ascii=False, indent=1)
    print('wrote', p, len(out), 'chapters')
    # record which English each chapter was translated from (notes/tools/de_track.py)
    import de_track
    de_track.cmd_baseline(book, list(out))

if __name__ == '__main__':
    build(sys.argv[1], sys.argv[2], sys.argv[3].split(',') if len(sys.argv) > 3 else None)
