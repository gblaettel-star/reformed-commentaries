#!/usr/bin/env python3
"""verse.py book:ch:v [...]  — print the ESV text of verses from the app's data (e.g. isaiah:50:8, 1corinthians:3:1)."""
import json,re,html,sys
ROOT=__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'..','..'))
for a in sys.argv[1:]:
    b,c,v=a.split(':')
    d=json.load(open(f'{ROOT}/data/{b}.json'))
    p=re.split(r'<sup>(\d+)</sup>',d[c]['text'])
    V={p[i]:html.unescape(re.sub(r'<[^>]+>','',p[i+1])).strip() for i in range(1,len(p),2)}
    print(a,'|',V.get(v))
