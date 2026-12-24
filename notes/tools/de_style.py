#!/usr/bin/env python3
"""de_style.py FILE [KEY] — telltale signs of translated German in a chapter (JSON).
FILE is a translated chapter, or a whole data/de/BOOK.json with KEY naming the chapter.
Lists each place to look at again, and the figures beside those of the reviewed chapters.
It only points: see notes/de/TRANSLATE.md for what to do."""
import html, json, re, sys
WORDS = r"\b(Akt|Instinkt\w*|Reflex\w*|Kontrolle|kontrollier\w+|dünn\w*|locker\w*|Darunter|darunter liegt|realisier\w+|fokussier\w+|adressier\w+|ultimativ\w*|eventuell|Evidenz|macht Sinn|einmal mehr|am Ende des Tages|sähe es aus|sieht es aus|an beiden Enden|im Voraus|Heilmittel|ist nicht eine?|sind nicht eine?|vollsten|eine Barmherzigkeit|Dieses Kapitel|Dieser Vers|Dieser Abschnitt|Punktetabelle|geschieht in|in einem Wort|unter dem allem)\b"
SKIP = {'quote', 'text', 'type', 'ref'}
def leaves(o, p=''):
    if isinstance(o, dict):
        for k, v in o.items():
            if k not in SKIP: yield from leaves(v, p + '.' + k)
    elif isinstance(o, list):
        for i, v in enumerate(o): yield from leaves(v, '%s[%d]' % (p, i))
    elif isinstance(o, str): yield p, o
def main():
    d = json.load(open(sys.argv[1], encoding='utf-8'))
    if len(sys.argv) > 2: d = d[sys.argv[2]]
    n = words = semi = longs = 0
    for p, s in leaves(d):
        t = re.sub(r'</p>|</li>|<br>', ' \n', s); t = html.unescape(re.sub(r'<[^>]+>', '', t))
        bare = re.sub(r'«[^»]*»', '«…»', t); bare = re.sub(r'\([^)]*\)', '', bare)
        for q in re.split(r'(?<=[.!?])\s+|\n', bare):
            w = len(re.findall(r'\w+', q)); 
            if not w: continue
            n += 1; words += w; semi += q.count(';'); why = []
            if ';' in q: why.append('semicolon')
            if w > 30: why.append('%d words' % w); longs += 1
            if q.count(':') > 1: why.append('colon chain')
            if re.match(r'\s*Nicht\b[^,]*,', q): why.append('Nicht …, …')
            why += ['‹%s›' % m for m in re.findall(WORDS, q)]
            if 'ß' in q or re.search('[“”„"]', q): why.append('ß or quotation mark')
            if why: print('%s | %s | %s' % (p, ', '.join(why), q.strip()[:230]))
    print('sentences %d, words each %.1f (reviewed chapters: 11–14), over 30 words %.1f%% (2%%), semicolons per 1000 words %.1f' % (n, words / n, 100 * longs / n, 1000 * semi / words))
if __name__ == '__main__': main()
