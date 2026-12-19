#!/usr/bin/env python3
"""de_verse.py REF [REF…] — the Elberfelder 1905 text (Swiss spelling) of a reference.
REF in German form: "Hebräer 1,3", "Hebr 1,1-3", "Psalm 110,1", "1. Mose 15,6", or app form "hebrews:1:3"."""
import json, os, re, sys
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from de_books import DE, ALIAS
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
_c = {}
def chapter(bid, ch):
    if bid not in _c: _c[bid] = json.load(open(os.path.join(ROOT, 'data', 'de', 'bible', bid + '.json'), encoding='utf-8'))
    t = _c[bid].get(str(ch), {}).get('text', '')
    p = re.split(r'<sup>(\d+)</sup>', t)
    return {int(p[i]): p[i + 1].strip() for i in range(1, len(p), 2)}
def parse(ref):
    m = re.match(r'^([a-z0-9]+):(\d+):(\d+)(?:-(\d+))?$', ref)
    if m: return m.group(1), int(m.group(2)), int(m.group(3)), int(m.group(4) or m.group(3))
    m = re.match(r'^\s*(.+?)\s+(\d+),(\d+)(?:\s*[-–]\s*(\d+))?\s*$', ref)
    if not m or m.group(1).lower() not in ALIAS: raise SystemExit('cannot read: ' + ref)
    return ALIAS[m.group(1).lower()], int(m.group(2)), int(m.group(3)), int(m.group(4) or m.group(3))
if __name__ == '__main__':
    for r in sys.argv[1:]:
        bid, ch, a, b = parse(r); vs = chapter(bid, ch)
        print('%s %d,%d%s | %s' % (DE[bid][0], ch, a, ('–%d' % b if b != a else ''), ' '.join(vs.get(v, '[?]') for v in range(a, b + 1))))
