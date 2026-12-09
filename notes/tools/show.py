#!/usr/bin/env python3
"""show.py BOOK CHAPTER [REF]  — print the entries of a chapter (or one entry) with numbered paragraphs, raw HTML.
REF is as printed by the listing, e.g. 'vv. 5–6'."""
import json,re,html,sys
ROOT=__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'..','..'))
book,ch=sys.argv[1],sys.argv[2]; ref=sys.argv[3] if len(sys.argv)>3 else None
d=json.load(open(f'{ROOT}/data/{book}.json'))
for e in d[ch]['verseByVerse']:
    r=html.unescape(e.get('ref',''))
    if e.get('sectionBreak'):
        if not ref: print('## SECTION',r)
        continue
    if ref and r!=ref: continue
    print(f'######## {book} {ch} | {r}')
    if not ref: continue
    for i,p in enumerate(re.findall(r'<p>.*?</p>',e.get('commentary',''),re.S)): print(f'[{i}]',p)
    if e.get('note'): print('NOTE:',e['note'])
