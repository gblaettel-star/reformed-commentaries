#!/usr/bin/env python3
"""Build the search index the app's Search screen reads (search/).

Run from anywhere; publish.sh runs it before every commit, so the index always
matches the text.  Output is deterministic: an unchanged commentary gives
byte-identical files, so nothing new is committed.

  search/places.json   every searchable place: book, chapter, verse entry, field
  search/w-XX.json     words starting with XX -> the places that contain them
  search/r-PAGE.json   the plain text of each entry on a Reference page, for result snippets
  search/p-XX.json     word pairs, for "exact phrase" searches (see pair_keys)

The German commentary (data/de) has an index of its own in search/de/, made the same
way but with German rules (see build_german); what is not in German is not in it.

A "place" is one block of commentary as the reader shows it: a verse entry's
commentary (or its study note), a section's overview / Theology / Then & Now,
or a chapter's Overview / Theology / Then & Now / For Reflection / article.  On the
Reference pages and Monthly Prayer, a place is one whole entry (a term, a figure,
a month's prayer); its "book" number counts on past the books, into REFS.

The word rules here must match sxWords() in index.html.
"""
import json, os, re, sys, unicodedata, html, glob, functools
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from js_literal import literal

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'search')

STOP = set('''a an and are as at be but by for from had has have he her hers him his i if in into is it its
me my no not of on or our she so than that the their them then there these they this those to us was we were
what when which who whom will with you your yours'''.split())

# Fields, in the order the reader shows them.  Verse-entry fields first, then chapter fields.
FIELDS = ['c', 'n', 'so', 'st', 'se', 'o', 't', 'e', 'r', 'sec', 'ref', 'es']
VERSE_FIELDS = [('commentary', 'c'), ('note', 'n')]
SECTION_FIELDS = [('sectionOverview', 'so'), ('theology', 'st'), ('examples', 'se')]
CHAPTER_FIELDS = [('t', 'theology'), ('e', 'examples'), ('r', 'reflection'), ('es', 'essay')]

# The Reference pages and Monthly Prayer: page, its entries' list in the page's
# script, title, short name for the filter, and the id each entry's card has on
# the page (as the page's own script makes it).
by_name = lambda prefix: lambda e, i: prefix + re.sub(r'[^a-zA-Z]', '_', e['name'])
REFS = [
    ('dictionary', 'TERMS', 'Theological Dictionary', 'Dictionary', lambda e, i: 'term-' + e['anchor']),
    ('figures', 'FIGURES', 'Theological Figures', 'Figures', lambda e, i: e['anchor']),
    ('philosophers', 'PHILOSOPHERS', 'Philosophers & Christian Thought', 'Philosophers', by_name('phil-')),
    ('heresies', 'HERESIES', "Heresies & the Church's Response", 'Heresies', by_name('heresy-')),
    ('councils', 'COUNCILS', 'Church Councils', 'Councils', by_name('council-')),
    ('creeds', 'CREEDS', 'Creeds & Confessions', 'Creeds', by_name('creed-')),
    ('solas', 'SOLAS', 'The Five Solas', 'Solas', lambda e, i: e['id']),
    ('westminster', 'WCF', 'The Westminster Confession', 'Westminster', lambda e, i: e['id']),
    ('confession1689', 'LBC', 'The 1689 Baptist Confession', '1689', lambda e, i: e['id']),
    ('heidelberg', 'HC', 'The Heidelberg Catechism', 'Heidelberg', lambda e, i: e['id']),
    ('baptist-catechism', 'HC', 'The Baptist Catechism', 'Baptist Catechism', lambda e, i: e['id']),
    ('helvetic', 'WCF', 'The Second Helvetic Confession', 'Helvetic', lambda e, i: e['id']),
    ('calvin', 'INST', 'Calvin’s Institutes in Brief', 'Calvin', lambda e, i: e['id']),
    ('mishnah', 'MISH', 'The Mishnah and the New Testament', 'Mishnah', lambda e, i: e['id']),
    ('josephus', 'MISH', 'Josephus and the New Testament', 'Josephus', lambda e, i: e['id']),
    ('early-church', 'MISH', 'The Early Church after the Apostles', 'Early Church', lambda e, i: e['id']),
    ('bible-people', 'TERMS', 'People of the Bible', 'People', lambda e, i: 'term-' + e['anchor']),
    ('bible-world', 'TERMS', 'The Bible’s World', 'Bible’s World', lambda e, i: 'term-' + e['anchor']),
    ('grammar', 'TERMS', 'Grammar for Bible Readers', 'Grammar', lambda e, i: 'term-' + e['anchor']),
    ('hard-sayings', 'TERMS', 'Hard Sayings of the Bible', 'Hard Sayings', lambda e, i: 'term-' + e['anchor']),
    ('miracles', 'TERMS', 'Miracles of the Bible', 'Miracles', lambda e, i: 'term-' + e['anchor']),
    ('timeline', 'TIMELINE', 'Bible Timeline & Maps', 'Timeline', lambda e, i: 'tl-' + e['id']),
    ('prayer', 'MONTHS', 'Monthly Prayer', 'Prayer', lambda e, i: 'card-%d' % i),
]
# Keys that hold ids and sorting codes rather than text the reader sees.
REF_SKIP = {'anchor', 'letter', 'book', 'order', 'kind', 'era', 'id', 'yearSort', 'icon', 'see', 'sort', 'her', 'map'}


def plain(h):
    return html.unescape(re.sub(r'<[^>]+>', ' ', h or ''))


def fold(s):
    s = unicodedata.normalize('NFD', s)
    return ''.join(ch for ch in s if not unicodedata.combining(ch)).lower()


def words(text, stop=STOP):
    return {w for w in re.findall(r'[a-z]+', fold(text)) if len(w) > 1 and w not in stop}


# Phrases.  Each pair of neighbouring words, with the small words between them
# ("fruit of the spirit", "faith alone"), is hashed into one of PAIR_BUCKETS
# buckets; a bucket lists the places holding any pair that lands in it.  A
# phrase's places are those in all its pairs' buckets that also hold all its
# words; Search then checks the text itself when it shows them.  Storing the
# pairs themselves would take some 45 MB; the buckets take a fraction of that.
# pair_keys() and fnv() must match sxPairKeys() and sxFnv() in index.html.
PAIR_BITS = 18
PAIR_BUCKETS = 1 << PAIR_BITS
PAIR_SHARD_BITS = 10          # 2^(18-10) = 256 files, search/p-00.json … p-ff.json
MAX_GAP = 3                   # more small words than this in a row break the chain


def pair_keys(text, stop=STOP):
    keys, prev, gap = set(), None, []
    for t in re.findall(r'[a-z]+', fold(text)):
        if len(t) > 1 and t not in stop:
            if prev:
                keys.add(' '.join([prev] + gap + [t]))
            prev, gap = t, []
        else:
            gap.append(t)
            if len(gap) > MAX_GAP:
                prev, gap = None, []
    return keys


@functools.lru_cache(maxsize=None)
def fnv(s):
    h = 0x811c9dc5
    for ch in s.encode('ascii'):
        h = ((h ^ ch) * 0x01000193) & 0xffffffff
    return h


def verses(ref):
    m = re.match(r'\s*(?:vv?\.\s*)?(\d+(?::\d+)?(?:\s*(?:–|-|&ndash;)\s*\d+(?::\d+)?)?)', ref or '')
    return m.group(1).replace('&ndash;', '–').replace('-', '–').replace(' ', '') if m else ''


def entry_text(v, key=None):
    if key in REF_SKIP:
        return ''
    if isinstance(v, dict):
        return ' '.join(entry_text(x, k) for k, x in v.items())
    if isinstance(v, list):
        return ' '.join(entry_text(x) for x in v)
    return plain(v) if isinstance(v, str) else str(v) if isinstance(v, int) and key == 'year' else ''


def book_ids():
    src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    block = src[src.index('const BOOKS = ['):]
    block = block[:block.index('];')]
    return re.findall(r"\{\s*id:'([a-z0-9-]+)'", block)


def main():
    books = book_ids()
    places, index = [], {}

    pairs = {}

    def add(b, k, i, f, label, text):
        text = text if f == 'ref' else plain(text)
        ws = words(text)
        if not ws:
            return
        p = len(places)
        places.append([b, k, i, FIELDS.index(f), label])
        for w in ws:
            index.setdefault(w, []).append(p)
        for h in {fnv(key) % PAIR_BUCKETS for key in pair_keys(text)}:
            pairs.setdefault(h, []).append(p)

    for b, bid in enumerate(books):
        path = os.path.join(ROOT, 'data', bid + '.json')
        if not os.path.exists(path):
            continue
        data = json.load(open(path, encoding='utf-8'))
        for k in sorted(data, key=lambda x: int(x) if x.isdigit() else 10**6):
            ch = data[k]
            if not isinstance(ch, dict):
                continue
            add(b, k, -1, 'o', '', (ch.get('bigPicture') or '') + ' ' + (ch.get('overview') or ch.get('intro') or ''))
            for i, v in enumerate(ch.get('verseByVerse') or []):
                lab = verses(v.get('ref')) or re.sub(r'\s+', ' ', plain(v.get('ref')))[:60].strip()
                fields = SECTION_FIELDS if v.get('sectionBreak') else VERSE_FIELDS
                for key, f in fields:
                    if isinstance(v.get(key), str):
                        add(b, k, i, f, lab, v[key])
            for i, s in enumerate(ch.get('sections') or []):
                add(b, k, i, 'sec', verses(s.get('ref')) or plain(s.get('title'))[:60], s.get('commentary'))
            for f, key in CHAPTER_FIELDS:
                if isinstance(ch.get(key), str):
                    add(b, k, -1, f, '', ch[key])

    os.makedirs(OUT, exist_ok=True)
    keep = set()
    for r, (page, var, title, short, card) in enumerate(REFS):
        entries = literal(open(os.path.join(ROOT, page + '.html'), encoding='utf-8').read(), var)
        texts = []
        for i, e in enumerate(entries):
            t = re.sub(r'\s+', ' ', entry_text(e)).strip()
            texts.append(t)
            add(len(books) + r, card(e, i), i, 'ref', re.sub(r'\s+', ' ', plain(e.get('name') or e['latin'])).strip(), t)
        name = 'r-' + page + '.json'
        keep.add(name)
        write(os.path.join(OUT, name), texts)

    pshards = {}
    for h in sorted(pairs):
        pshards.setdefault('%02x' % (h >> PAIR_SHARD_BITS), {})[base36(h & ((1 << PAIR_SHARD_BITS) - 1))] = deltas(pairs[h])
    for key, d in pshards.items():
        name = 'p-' + key + '.json'
        keep.add(name)
        write(os.path.join(OUT, name), d)

    shards = {}
    for w in sorted(index):
        shards.setdefault(w[:2], {})[w] = deltas(index[w])

    for key, d in shards.items():
        name = 'w-' + key + '.json'
        keep.add(name)
        write(os.path.join(OUT, name), d)
    write(os.path.join(OUT, 'places.json'),
          {'v': 1, 'pairs': {'bits': PAIR_BITS, 'shardBits': PAIR_SHARD_BITS, 'gap': MAX_GAP, 'shards': sorted(pshards)}, 'books': books, 'refs': [[p, t, sh] for p, _, t, sh, _ in REFS], 'fields': FIELDS, 'shards': sorted(shards), 'places': places})
    keep.add('places.json')
    # "Related studies" and "Studies on this chapter" (scripts/build_related.py)
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    sys.dont_write_bytecode = True
    import build_related
    write(os.path.join(OUT, 'related.json'), build_related.build())
    # Search by meaning: fingerprints of chapters, studies and entries (scripts/build_semantic.py)
    import build_hard_sayings
    build_hard_sayings.build()
    import build_semantic
    build_semantic.build()
    # German chapters whose English has changed since translation (notes/tools/de_track.py)
    sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'notes', 'tools'))
    import de_track
    stale = de_track.stale_json()
    print('German: %d chapter(s) behind the English' % sum(len(c) for c in stale.values()) if stale else 'German: up to date with the English')
    keep.add('related.json')
    # the commentary's own words, the commonest first, to put typing slips right (sxRight in index.html)
    known = sorted((w for w, ids in index.items() if len(w) > 3 and len(ids) > 2), key=lambda w: (-len(index[w]), w))
    write(os.path.join(OUT, 'spell.json'), ' '.join(known)); keep.add('spell.json')
    for old in os.listdir(OUT):
        if old not in keep and old != 'de':
            os.remove(os.path.join(OUT, old))
    build_german()
    print('search index: %d places, %d words, %d shards' % (len(places), len(index), len(shards)))


def german_stop():
    """The German small words: one list, kept in index.html (SX_STOP_DE)."""
    src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    return set(re.search(r"var SX_STOP_DE = '([a-z ]+)';", src).group(1).split())


# First parts that do not make a compound noun (Untergang, Widerspruch, Nichtglaube)
NO_HEAD = set('''unter uber wider wieder gegen nicht durch hinter zwischen hinaus hinein heraus herein zuruck zusammen
voraus vorbei entgegen selbst'''.split())


def compounds(index, caps):
    """German compounds, by their last part: Sündenvergebung also stands under "vergebung~",
    so that Vergebung finds it.  Only nouns, and only where both parts are words of the commentary."""
    noun = {w for w in index if caps.get(w, (0, 1))[0] * 2 > caps.get(w, (0, 1))[1]}
    heads = {w for w in noun if len(w) > 4 and len(index[w]) > 2}
    extra = {}
    for w in noun:
        for i in range(4, len(w) - 4):
            a, b = w[:i], w[i:]
            if b not in heads or a in NO_HEAD: continue
            if any(x in index for x in (a, a[:-1] if a[-1] in 'sne' else a, a[:-2] if a[-2:] in ('en', 'es', 'er') else a, a + 'e', a + 'en') if len(x) > 2):
                extra.setdefault(b + '~', set()).update(index[w])
                break
    return {k: sorted(v) for k, v in extra.items()}


def build_german():
    """search/de/: the German chapters and studies. Places, words and pairs as in the English index."""
    out = os.path.join(OUT, 'de'); os.makedirs(out, exist_ok=True)
    stop, books, places, index, pairs, caps, forms = german_stop(), book_ids(), [], {}, {}, {}, {}

    def add(b, k, i, f, label, text):
        text = unicodedata.normalize('NFC', plain(text))
        ws = words(text, stop)
        if not ws: return
        p = len(places); places.append([b, k, i, FIELDS.index(f), label])
        for w in ws: index.setdefault(w, []).append(p)
        for h in {fnv(key) % PAIR_BUCKETS for key in pair_keys(text, stop)}: pairs.setdefault(h, []).append(p)
        for o in re.findall(r'[^\W\d_]+', text):
            w = folded(o)
            if len(w) > 3:
                c = caps.setdefault(w, [0, 0]); c[0] += o[0].isupper(); c[1] += 1
                fs = forms.setdefault(w, {}); fs[o] = fs.get(o, 0) + 1

    for b, bid in enumerate(books):
        path = os.path.join(ROOT, 'data', 'de', bid + '.json')
        if not os.path.exists(path): continue
        data = json.load(open(path, encoding='utf-8'))
        for k in sorted(data, key=int):
            ch = data[k]
            add(b, k, -1, 'o', '', (ch.get('bigPicture') or '') + ' ' + (ch.get('overview') or ch.get('intro') or ''))
            for i, v in enumerate(ch.get('verseByVerse') or []):
                ref = re.sub(r'(\d),(?=\d)', r'\1:', plain(v.get('ref')))    # 9,11 -> 9:11, as in the English index
                lab = verses(ref) or re.sub(r'\s+', ' ', plain(v.get('ref')))[:60].strip()
                for key, f in (SECTION_FIELDS if v.get('sectionBreak') else VERSE_FIELDS):
                    if isinstance(v.get(key), str): add(b, k, i, f, lab, v[key])
            for f, key in CHAPTER_FIELDS:
                if isinstance(ch.get(key), str):
                    add(b, k, -1, f, plain(ch.get('title')).strip() if f == 'es' and k != '0' else '', ch[key])

    for w, ids in compounds(index, caps).items(): index[w] = ids
    keep = {'places.json', 'spell.json'}
    pshards, shards = {}, {}
    for h in sorted(pairs):
        pshards.setdefault('%02x' % (h >> PAIR_SHARD_BITS), {})[base36(h & ((1 << PAIR_SHARD_BITS) - 1))] = deltas(pairs[h])
    for w in sorted(index): shards.setdefault(w[:2], {})[w] = deltas(index[w])
    for pre, group in (('p-', pshards), ('w-', shards)):
        for key, d in group.items():
            keep.add(pre + key + '.json'); write(os.path.join(out, pre + key + '.json'), d)
    write(os.path.join(out, 'places.json'), {'v': 1, 'pairs': {'bits': PAIR_BITS, 'shardBits': PAIR_SHARD_BITS, 'gap': MAX_GAP, 'shards': sorted(pshards)},
          'books': books, 'refs': [], 'fields': FIELDS, 'shards': sorted(shards), 'places': places})
    # the commentary's own words as it writes them (Sünde), the commonest first, to put typing slips right
    known = sorted((w for w, ids in index.items() if len(w) > 3 and len(ids) > 2 and w in forms), key=lambda w: (-len(index[w]), w))
    write(os.path.join(out, 'spell.json'), ' '.join(min(forms[w], key=lambda o: (-forms[w][o], o)) for w in known))
    for old in os.listdir(out):
        if old not in keep: os.remove(os.path.join(out, old))
    print('German search index: %d places, %d words, %d shards' % (len(places), len(index), len(shards)))


folded = functools.lru_cache(maxsize=None)(fold)


def deltas(ids):
    """Place numbers, in order, as base-36 gaps: "3,1a,2" is places 3, 49, 51."""
    prev, out = 0, []
    for p in ids:
        out.append(base36(p - prev)); prev = p
    return ','.join(out)


def base36(n):
    s = ''
    while True:
        n, r = divmod(n, 36)
        s = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + s
        if not n:
            return s


def write(path, obj):
    new = json.dumps(obj, ensure_ascii=False, separators=(',', ':'), sort_keys=True)
    try:
        if open(path, encoding='utf-8').read() == new:
            return
    except FileNotFoundError:
        pass
    open(path, 'w', encoding='utf-8').write(new)


if __name__ == '__main__':
    sys.exit(main())
