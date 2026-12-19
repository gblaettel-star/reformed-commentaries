#!/usr/bin/env python3
"""de_track.py — keep the German translation in step with the English.

For every translated chapter, notes/de/fingerprints.json records a short hash of
each English part it was translated from: each top-level field (title, overview,
theology, keyVerse …) and each verse-by-verse note, in order. The Bible wording
(`text`, every `quote`) is left out: it comes from the Elberfelder, not the English.
When the English changes, the hashes no longer match, and the German part is stale.

  de_track.py status                     every stale German chapter, with what changed
  de_track.py todo BOOK CH [FILE]        write a work file for one stale chapter: for each
                                         part to (re)translate, the old and new English and
                                         the current German (FILE defaults to stdout)
  de_track.py apply BOOK CH PATCH        put the translated parts into data/de/BOOK.json,
                                         fill in the Elberfelder quotes, check the chapter
                                         and record the new fingerprints
  de_track.py baseline BOOK [CH,CH…] [--rev REV]
                                         record fingerprints from the English as it is now,
                                         or as it was at git revision REV
  de_track.py stale-json                 write data/de/stale.json for the app (run by
                                         scripts/build_search_index.py, so by publish.sh)

A PATCH file is JSON: {"fields": {"overview": "<German>", …},
                       "vbv": {"<new index>": {<German note object>}, …}}
Notes that were inserted in the English get a new index; notes that were removed are
dropped; unchanged notes keep their German. Use `todo` to see the indexes.
"""
import difflib, hashlib, json, os, subprocess, sys, tempfile
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
FP = os.path.join(ROOT, 'notes', 'de', 'fingerprints.json')
AUTO = {'text', 'quote'}


def _strip(o):
    if isinstance(o, dict):
        return {k: _strip(v) for k, v in o.items() if k not in AUTO}
    if isinstance(o, list):
        return [_strip(v) for v in o]
    return o


def h(o):
    return hashlib.sha1(json.dumps(_strip(o), ensure_ascii=False, sort_keys=True).encode('utf-8')).hexdigest()[:12]


def fingerprint(ch):
    return {'fields': {k: h(v) for k, v in ch.items() if k not in AUTO and k != 'verseByVerse'},
            'vbv': [h(v) for v in ch.get('verseByVerse', [])]}


def load_fp():
    try:
        return json.load(open(FP, encoding='utf-8'))
    except FileNotFoundError:
        return {}


def save_fp(fp):
    os.makedirs(os.path.dirname(FP), exist_ok=True)
    with open(FP, 'w', encoding='utf-8') as f:
        json.dump(fp, f, ensure_ascii=False, indent=1, sort_keys=True)
        f.write('\n')


def english(book, rev=None):
    if rev:
        raw = subprocess.check_output(['git', 'show', '%s:data/%s.json' % (rev, book)], cwd=ROOT)
        return json.loads(raw)
    return json.load(open(os.path.join(ROOT, 'data', book + '.json'), encoding='utf-8'))


def german(book):
    p = os.path.join(ROOT, 'data', 'de', book + '.json')
    return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else None


def diff(old, new):
    """What changed between two fingerprints: fields changed/added/removed, and the
    verse-by-verse notes as difflib opcodes (old index range -> new index range)."""
    fo, fn = old['fields'], new['fields']
    fields = sorted(k for k in set(fo) | set(fn) if fo.get(k) != fn.get(k))
    ops = [op for op in difflib.SequenceMatcher(None, old['vbv'], new['vbv'], autojunk=False).get_opcodes() if op[0] != 'equal']
    return fields, ops


def stale_all():
    fp, out = load_fp(), {}
    for book in sorted(fp):
        en = english(book)
        for k in sorted(fp[book], key=int):
            if k not in en:
                out.setdefault(book, {})[k] = {'fields': ['(chapter removed in English)'], 'vbv': []}
                continue
            fields, ops = diff(fp[book][k], fingerprint(en[k]))
            if fields or ops:
                new_idx = sorted({j for op in ops for j in range(op[3], op[4])})
                out.setdefault(book, {})[k] = {'fields': fields, 'vbv': new_idx,
                                               'removed': sum(op[2] - op[1] for op in ops if op[0] in ('delete', 'replace')) - sum(op[4] - op[3] for op in ops if op[0] == 'replace')}
    return out


def cmd_status():
    s = stale_all()
    if not s:
        print('German: everything is up to date with the English.')
        return
    n = 0
    for book, chs in s.items():
        for k, d in chs.items():
            parts = d['fields'] + ['note %d' % (i + 1) for i in d['vbv']]
            n += len(parts)
            print('%s %s: %s' % (book, k, ', '.join(parts) or 'notes removed'))
    print('German: %d part(s) to bring up to date.' % n)


def cmd_todo(book, k, outfile=None):
    fp = load_fp()
    old = fp.get(book, {}).get(k)
    if old is None:
        raise SystemExit('%s %s has no German translation on record' % (book, k))
    en, de = english(book)[k], german(book)[k]
    fields, ops = diff(old, fingerprint(en))
    work = {'book': book, 'chapter': k, 'fields': {}, 'vbv': {}, 'removed_german_notes': []}
    for f in fields:
        work['fields'][f] = {'english_now': _strip(en.get(f)), 'german_now': _strip(de.get(f))}
    evbv, dvbv = en.get('verseByVerse', []), de.get('verseByVerse', [])
    for tag, i1, i2, j1, j2 in ops:
        for j in range(j1, j2):
            near = i1 + (j - j1) if tag == 'replace' and i1 + (j - j1) < i2 else None
            work['vbv'][str(j)] = {'english_now': _strip(evbv[j]),
                                   'german_before': _strip(dvbv[near]) if near is not None and near < len(dvbv) else None}
        if tag in ('delete', 'replace'):
            for i in range(i1 + (j2 - j1 if tag == 'replace' else 0), i2):
                if i < len(dvbv):
                    work['removed_german_notes'].append(dvbv[i].get('ref'))
    txt = json.dumps(work, ensure_ascii=False, indent=1)
    if outfile:
        open(outfile, 'w', encoding='utf-8').write(txt + '\n')
        print('wrote', outfile, '-', len(work['fields']), 'field(s),', len(work['vbv']), 'note(s)')
    else:
        print(txt)


def _fill_quotes(book, k, ech, dch):
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import de_build
    if 'text' in ech:
        dch['text'] = german_bible(book)[k]['text']
    for ev, dv in zip(ech.get('verseByVerse', []), dch.get('verseByVerse', [])):
        if not ev.get('quote'):
            continue
        r = de_build.vrange(dv.get('ref', '')) or de_build.vrange(ev.get('ref', ''))
        if not r:
            raise SystemExit('%s %s: cannot read the verses of %r' % (book, k, dv.get('ref')))
        dv['quote'] = de_build.verses(book, int(k), *r)
    ekv, dkv = ech.get('keyVerse'), dch.get('keyVerse')
    if isinstance(ekv, dict) and ekv.get('quote') and isinstance(dkv, dict) and not dkv.get('quote'):
        import re
        from de_books import ALIAS
        m = re.match(r'^\s*(.+?)\s+(\d+),(\d+)(?:\s*[–-]\s*(\d+))?', dkv.get('ref', ''))
        if not m or m.group(1).lower() not in ALIAS:
            raise SystemExit('%s %s: cannot read key verse %r' % (book, k, dkv.get('ref')))
        dkv['quote'] = de_build.verses(ALIAS[m.group(1).lower()], int(m.group(2)), int(m.group(3)), int(m.group(4) or m.group(3)))


def german_bible(book):
    return json.load(open(os.path.join(ROOT, 'data', 'de', 'bible', book + '.json'), encoding='utf-8'))


def cmd_apply(book, k, patchfile):
    fp = load_fp()
    old = fp.get(book, {}).get(k)
    if old is None:
        raise SystemExit('%s %s has no German translation on record' % (book, k))
    patch = json.load(open(patchfile, encoding='utf-8'))
    en_all, de_all = english(book), german(book)
    en, de = en_all[k], de_all[k]
    fields, ops = diff(old, fingerprint(en))
    for f in fields:
        if f in en and f not in patch.get('fields', {}):
            raise SystemExit('the patch lacks field %r' % f)
    new = {}
    for f in en:
        if f == 'verseByVerse':
            continue
        new[f] = patch['fields'][f] if f in fields else de.get(f)
    # verse-by-verse: carry unchanged German notes across, take changed ones from the patch
    dvbv, evbv, nv = de.get('verseByVerse', []), en.get('verseByVerse', []), []
    sm = difflib.SequenceMatcher(None, old['vbv'], fingerprint(en)['vbv'], autojunk=False)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        for j in range(j1, j2):
            if tag == 'equal':
                nv.append(dvbv[i1 + (j - j1)])
            else:
                got = patch.get('vbv', {}).get(str(j))
                if got is None:
                    raise SystemExit('the patch lacks verse-by-verse note %d (%s)' % (j, evbv[j].get('ref')))
                nv.append(got)
    if 'verseByVerse' in en:
        new['verseByVerse'] = nv
    _fill_quotes(book, k, en, new)
    # check the chapter as a whole before saving
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    tmp = tempfile.NamedTemporaryFile('w', suffix='.json', delete=False, encoding='utf-8')
    json.dump({x: y for x, y in new.items() if x != 'text'}, tmp, ensure_ascii=False)
    tmp.close()
    r = subprocess.run([sys.executable, '-B', os.path.join(os.path.dirname(__file__), 'de_check.py'), book, k, tmp.name],
                       capture_output=True, text=True)
    os.unlink(tmp.name)
    print(r.stdout.strip())
    if not r.stdout.strip().endswith(' 0 problem(s)'):
        raise SystemExit('not applied: fix the problems above')
    de_all[k] = {key: new[key] for key in en if key in new}
    with open(os.path.join(ROOT, 'data', 'de', book + '.json'), 'w', encoding='utf-8') as f:
        json.dump(de_all, f, ensure_ascii=False, indent=1)
    fp.setdefault(book, {})[k] = fingerprint(en)
    save_fp(fp)
    print('applied: %s %s now matches the English' % (book, k))


def cmd_baseline(book, chs=None, rev=None):
    fp, en, de = load_fp(), english(book, rev), german(book)
    if de is None:
        raise SystemExit('no data/de/%s.json' % book)
    for k in (chs or list(de)):
        if k not in de:
            raise SystemExit('%s %s is not translated' % (book, k))
        fp.setdefault(book, {})[k] = fingerprint(en[k])
    save_fp(fp)
    print('baseline: %s, %d chapter(s)%s' % (book, len(chs or de), ' from ' + rev if rev else ''))


def stale_json():
    """data/de/stale.json for the app: book -> chapters whose English has moved on."""
    s = stale_all()
    out = {b: sorted((int(k) for k in chs), key=int) for b, chs in s.items()}
    p = os.path.join(ROOT, 'data', 'de', 'stale.json')
    with open(p, 'w', encoding='utf-8') as f:
        json.dump(out, f, separators=(',', ':'))
    return s


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or a[0] == 'status':
        cmd_status()
    elif a[0] == 'todo':
        cmd_todo(a[1], a[2], a[3] if len(a) > 3 else None)
    elif a[0] == 'apply':
        cmd_apply(a[1], a[2], a[3])
    elif a[0] == 'baseline':
        rev = a[a.index('--rev') + 1] if '--rev' in a else None
        rest = [x for x in a[2:] if x not in ('--rev', rev)]
        cmd_baseline(a[1], rest[0].split(',') if rest else None, rev)
    elif a[0] == 'stale-json':
        s = stale_json()
        print('German: %d chapter(s) behind the English' % sum(len(c) for c in s.values()))
    else:
        raise SystemExit(__doc__)
