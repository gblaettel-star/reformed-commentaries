#!/usr/bin/env python3
"""boxes.py BOOK [BOOK...] — print every “Where Christians differ” box in the given books, as plain text,
with its location (book chapter | ref [paragraph]) and the paragraphs just before and after it for context.
Use the location with show.py to see the raw HTML."""
import json,re,html,sys,os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
plain=lambda s: html.unescape(re.sub(r'<[^>]+>','',s)).strip()
for book in sys.argv[1:]:
    d=json.load(open(f'{ROOT}/data/{book}.json'))
    for ch,v in d.items():
        if not isinstance(v,dict): continue
        for e in v.get('verseByVerse',[]) or []:
            if e.get('sectionBreak'): continue
            ps=re.findall(r'<p>.*?</p>',e.get('commentary',''),re.S)
            for i,p in enumerate(ps):
                if not re.search(r'<strong>Where Christians differ', p): continue
                print(f'### {book} {ch} | {html.unescape(e.get("ref",""))} [{i}]')
                if i>0: print('  (before)',plain(ps[i-1])[:300])
                print(plain(p))
                if i+1<len(ps): print('  (after)',plain(ps[i+1])[:300])
                print()
