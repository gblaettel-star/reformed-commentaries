#!/usr/bin/env python3
"""build_related.py: the "Related studies" links, written to search/related.json.

Run by build_search_index.py (and so by publish.sh); never edit the output by hand.

  s: for each study, the studies whose text is most like it (TF-IDF cosine over
     every unit's essay), at most four.
  c: for each Bible chapter ('romans:8'), the studies that quote or cite it most
     ("Romans 8:28", "Psalm 139:13–16"), at least two citations, at most three.
"""
import html, json, math, os, re, unicodedata
from collections import Counter, defaultdict

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))

STOP = set('''a an and are as at be but by for from had has have he her hers him his i if in into is it its me my no not of on or our
she so than that the their them then there these they this those to us was we were what when which who whom will with you your yours
all also any can could did do does even every god how just like may more most much must now one only other out over own said say
says same see should some such them through too under unit up very way well what where while why would yet lord christ jesus
people life man men us upon made make makes many first two three day days thing things time times word words'''.split())

# Bible book names as the studies write them → data file ids.
NAMES = {'genesis':'genesis','exodus':'exodus','leviticus':'leviticus','numbers':'numbers','deuteronomy':'deuteronomy','joshua':'joshua',
 'judges':'judges','ruth':'ruth','1 samuel':'1samuel','2 samuel':'2samuel','1 kings':'1kings','2 kings':'2kings','1 chronicles':'1chronicles',
 '2 chronicles':'2chronicles','ezra':'ezra','nehemiah':'nehemiah','esther':'esther','job':'job','psalm':'psalms','psalms':'psalms',
 'proverbs':'proverbs','ecclesiastes':'ecclesiastes','song of songs':'songofsongs','song of solomon':'songofsongs','isaiah':'isaiah',
 'jeremiah':'jeremiah','lamentations':'lamentations','ezekiel':'ezekiel','daniel':'daniel','hosea':'hosea','joel':'joel','amos':'amos',
 'obadiah':'obadiah','jonah':'jonah','micah':'micah','nahum':'nahum','habakkuk':'habakkuk','zephaniah':'zephaniah','haggai':'haggai',
 'zechariah':'zechariah','malachi':'malachi','matthew':'matthew','mark':'mark','luke':'luke','john':'john','acts':'acts','romans':'romans',
 '1 corinthians':'1corinthians','2 corinthians':'2corinthians','galatians':'galatians','ephesians':'ephesians','philippians':'philippians',
 'colossians':'colossians','1 thessalonians':'1thessalonians','2 thessalonians':'2thessalonians','1 timothy':'1timothy','2 timothy':'2timothy',
 'titus':'titus','philemon':'philemon','hebrews':'hebrews','james':'james','1 peter':'1peter','2 peter':'2peter','1 john':'1john',
 '2 john':'2john','3 john':'3john','jude':'jude','revelation':'revelation'}
CITE = re.compile(r'\b(' + '|'.join(sorted((re.escape(n) for n in NAMES), key=len, reverse=True)) + r')\s+(\d{1,3}):\d', re.I)


def plain(h):
    return html.unescape(re.sub(r'<[^>]+>', ' ', h or ''))


def fold(s):
    s = unicodedata.normalize('NFD', s)
    return ''.join(ch for ch in s if not unicodedata.combining(ch)).lower()


def studies():
    src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    block = src[src.index('const BOOKS = ['):]
    block = block[:block.index('];')]
    return [(m.group(1), m.group(2)) for m in re.finditer(r"\{\s*id:'([a-z0-9-]+)'[^}]*\bgroup:\s*'((?!about')[a-z]+)'", block)]


def build():
    ids, docs, cites, grp = [], [], defaultdict(Counter), {}
    for sid, g in studies():
        grp[sid] = g
        path = os.path.join(ROOT, 'data', sid + '.json')
        if not os.path.exists(path):
            continue
        data = json.load(open(path, encoding='utf-8'))
        text = ' '.join(plain(u.get('title', '')) + ' ' + plain(u.get('essay', '')) for u in data.values() if isinstance(u, dict))
        ids.append(sid)
        docs.append(Counter(w for w in re.findall(r'[a-z]{3,}', fold(text)) if w not in STOP))
        for m in CITE.finditer(text):
            cites[NAMES[m.group(1).lower()] + ':' + m.group(2)][sid] += 1
    n = len(docs)
    df = Counter(w for d in docs for w in d)
    vecs = []
    for d in docs:
        v = {w: (1 + math.log(c)) * math.log(n / df[w]) for w, c in d.items() if df[w] < n * 0.5}
        norm = math.sqrt(sum(x * x for x in v.values())) or 1
        vecs.append({w: x / norm for w, x in v.items()})
    rel = {}
    for i, a in enumerate(vecs):
        sims = []
        for j, b in enumerate(vecs):
            if i != j:
                small, big = (a, b) if len(a) < len(b) else (b, a)
                score = sum(x * big.get(w, 0) for w, x in small.items())
                # a small nudge towards studies on the same shelf of Studies by Topic
                sims.append((score + (0.04 if grp[ids[i]] == grp[ids[j]] else 0), ids[j]))
        sims.sort(reverse=True)
        rel[ids[i]] = [s for score, s in sims[:4] if score > 0.08]
    chap = {}
    for key, cnt in cites.items():
        top = [s for s, c in sorted(cnt.items(), key=lambda x: (-x[1], x[0])) if c >= 2][:3]
        if top:
            chap[key] = top
    return {'s': rel, 'c': chap}


if __name__ == '__main__':
    r = build()
    print(len(r['s']), 'studies,', len(r['c']), 'chapters')
    for k in ['wonders-of-creation', 'bible-and-government', 'trinity', 'losing-a-baby', 'prayer', 'marriage', 'anxiety']:
        print(k, r['s'].get(k))
    for k in ['psalms:139', 'romans:8', 'acts:8', 'genesis:1']:
        print(k, r['c'].get(k))
