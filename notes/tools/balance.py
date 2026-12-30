#!/usr/bin/env python3
"""Rule 58: meaning and application carry the note.
Lists the notes in which limits, debates and textual matters take too much room.
  balance.py            one line per New Testament book
  balance.py <book>     the notes of that book over the limit (share, words, chapter, verse)
Only a way to find them: a verse that is itself much disputed or misused may stay over it."""
import json, os, re, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'data')
NT = ("matthew mark luke john acts romans 1corinthians 2corinthians galatians ephesians philippians colossians "
      "1thessalonians 2thessalonians 1timothy 2timothy titus philemon hebrews james 1peter 2peter 1john 2john "
      "3john jude revelation").split()
HEAD = re.compile(r"(Where Christians differ|Textual note|Uncertain wording|What .*not mean)")
VIEW = re.compile(r"This commentary[’']s view")
LIMIT, SHORT = 0.35, 200
strip = lambda s: re.sub('<[^>]+>', ' ', s)
words = lambda s: len(strip(s).split())
# notes looked at and left over the limit on purpose, because the verse itself is disputed or its wording needs explaining
KEEP = {l.strip() for l in open(os.path.join(R, '..', 'notes', 'balance-keep.txt'), encoding='utf-8') if l.strip()}
def heavy(book):
    out, n = [], 0
    for c, ch in json.load(open(f'{R}/{book}.json', encoding='utf-8')).items():
        if c == '0': continue
        for x in ch['verseByVerse']:
            t = x.get('commentary')
            if not t: continue
            n += 1; total = words(t)
            side = sum(words(p) for p in re.findall(r'<p>(.*?)</p>', t, re.S)
                       if HEAD.match(strip(p).strip()) or VIEW.search(p))
            if total > SHORT and side / total > LIMIT and f"{book} {c} {x['ref'].replace('&ndash;', '–')}" not in KEEP:
                out.append((side / total, total, c, x['ref'].replace('&ndash;', '–')))
    return out, n
if len(sys.argv) > 1:
    for r in heavy(sys.argv[1])[0]: print(f'{r[0]:.0%}\t{r[1]}\t{r[2]}\t{r[3]}')
else:
    a = b = 0
    for k in NT:
        h, n = heavy(k); a += len(h); b += n; print(f'{k:16}{len(h):4} of {n}')
    print('all', a, 'of', b)
