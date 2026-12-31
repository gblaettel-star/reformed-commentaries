#!/usr/bin/env python3
"""de_check.py BOOK KEY FILE — check a German chapter against its English original.
FILE is the translated chapter (JSON, the same shape as data/BOOK.json[KEY]).
Reports: missing or extra fields, a changed number of notes, HTML tags that differ,
ß (Swiss spelling has ss), English quotation marks, quotations «…» followed by a
German reference that are not word for word in the Elberfelder 1905, and Greek or
Hebrew words of the English that the German has lost."""
import html, json, os, re, sys
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from de_books import ALIAS
from de_verse import chapter
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
AUTO = {'quote', 'text'}          # filled in from the Elberfelder by de_build.py

def walk(e, d, path, out):
    if isinstance(e, dict):
        if not isinstance(d, dict): out.append('%s: not an object' % path); return
        for k in e:
            if k not in d and k not in AUTO: out.append('%s.%s: missing' % (path, k))
            elif k in d: walk(e[k], d[k], path + '.' + k, out)
        for k in d:
            if k not in e: out.append('%s.%s: not in the English' % (path, k))
    elif isinstance(e, list):
        if not isinstance(d, list) or len(d) != len(e): out.append('%s: %d items in English, %s in German' % (path, len(e), len(d) if isinstance(d, list) else '?')); return
        for i, (a, b) in enumerate(zip(e, d)): walk(a, b, '%s[%d]' % (path, i), out)
    elif isinstance(e, str) and path.split('.')[-1] not in AUTO and path.split('.')[-1] not in ('type',):
        if not isinstance(d, str): out.append('%s: not text' % path); return
        te = re.findall(r'</?([a-z0-9]+)', e); td = re.findall(r'</?([a-z0-9]+)', d)
        if sorted(te) != sorted(td):   # a study named in the German may carry <em data-study> where the English has plain words
            td = re.findall(r'</?([a-z0-9]+)', re.sub(r'<em data-study="[^"]+">(.*?)</em>', r'\1', d))
        if sorted(te) != sorted(td): out.append('%s: tags differ (%s vs %s)' % (path, ' '.join(te)[:80], ' '.join(td)[:80]))
        if e.strip() and not d.strip(): out.append('%s: empty' % path)

def norm(s): return re.sub(r'[^a-zäöüéèà0-9]+', ' ', s.lower()).strip()

CUR = [None, None]   # the book and chapter being checked, for "(V. 3)"

def quotes(text, path, out):
    t = html.unescape(re.sub(r'<[^>]+>', '', text))
    for m in re.finditer(r'«([^»]{12,})»[^«(]{0,40}?\(([^)]+)\)', t):
        q, cite = m.group(1), m.group(2)
        vm = re.match(r'^(?:vgl\.\s*)?V\.\s*([\d–\-.]+)', cite.strip())
        if vm and CUR[1]:
            bid, ch, vv = CUR[0], CUR[1], vm.group(1)
        else:
            rm = re.match(r'^(?:vgl\.\s*)?((?:[1-5]\.?\s?)?[A-Za-zÄÖÜäöü]+)\s+(\d+),([\d–\-.]+)', cite.strip())
            bm = re.match(r'^(?:vgl\.\s*)?(\d+),([\d–\-.]+)', cite.strip())   # "(10,38)": this book
            if rm and rm.group(1).lower() in ALIAS: bid, ch, vv = ALIAS[rm.group(1).lower()], int(rm.group(2)), rm.group(3)
            elif bm: bid, ch, vv = CUR[0], int(bm.group(1)), bm.group(2)
            else: continue
        vs = chapter(bid, ch)
        nums = [int(x) for x in re.findall(r'\d+', vv)]
        if not nums: continue
        if '–' in vv or '-' in vv: nums = list(range(nums[0], nums[-1] + 1))
        src = norm(' '.join(vs.get(v, '') for v in range(min(nums) - 1, max(nums) + 2)))
        for part in re.split(r'\s*…\s*|\s*\.\.\.\s*', q):
            if part.strip() and norm(part) not in src:
                out.append('%s: quotation not found in %s: «%s»' % (path, cite, part[:90]))

if __name__ == '__main__':
    book, key, f = sys.argv[1], sys.argv[2], sys.argv[3]
    e = json.load(open(os.path.join(ROOT, 'data', book + '.json'), encoding='utf-8'))[key]
    d = json.load(open(f, encoding='utf-8'))
    out = []
    CUR[0], CUR[1] = book, (int(key) if key.isdigit() and int(key) > 0 else None)
    walk(e, d, key, out)
    blob = json.dumps(d, ensure_ascii=False)
    if 'ß' in blob: out.append('ß found %d times (Swiss spelling: ss)' % blob.count('ß'))
    for ch in '“”„':
        if ch in blob: out.append('quotation mark %s found %d times (use «…» and ‹…›)' % (ch, blob.count(ch)))
    def strings(x, p):
        if isinstance(x, dict):
            for k, v in x.items(): yield from strings(v, p + '.' + k)
        elif isinstance(x, list):
            for i, v in enumerate(x): yield from strings(v, '%s[%d]' % (p, i))
        elif isinstance(x, str): yield p, x
    for p, s in strings(d, key):
        if p.split('.')[-1] not in AUTO: quotes(s, p, out)
    # Greek and Hebrew transliterations (words with ē ō ā ī ū ḥ š etc.) must survive
    ent = json.dumps(e, ensure_ascii=False)
    for w in sorted(set(re.findall(r'[A-Za-zʾʿ]*(?:[āēīōūḥṭṣšḇḡḏḵṯəᵊ]|p̄)[A-Za-zāēīōūḥṭṣšḇḡḏḵṯəᵊʾʿ]*', ent))):
        if len(w) > 2 and w.lower() not in blob.lower(): out.append('Greek/Hebrew word missing: ' + w)
    print('\n'.join(out) if out else 'OK')
    print('%d problem(s)' % len(out))
