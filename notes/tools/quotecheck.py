#!/usr/bin/env python3
"""quotecheck.py EDITFILE — for each “quoted words” followed by a citation (Book c:v[–w]) or (v. n)/(c:v),
check the quote appears in the cited ESV text. Prints suspects."""
import json,re,html,sys,importlib.util,os
ROOT=__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'..','..'))
D=ROOT+'/data/'
spec=importlib.util.spec_from_file_location('E',sys.argv[1]); E=importlib.util.module_from_spec(spec); spec.loader.exec_module(E)
NAMES={'genesis':'genesis','exodus':'exodus','leviticus':'leviticus','numbers':'numbers','deuteronomy':'deuteronomy','joshua':'joshua','judges':'judges','ruth':'ruth','1 samuel':'1samuel','2 samuel':'2samuel','1 kings':'1kings','2 kings':'2kings','1 chronicles':'1chronicles','2 chronicles':'2chronicles','ezra':'ezra','nehemiah':'nehemiah','esther':'esther','job':'job','psalm':'psalms','psalms':'psalms','proverbs':'proverbs','ecclesiastes':'ecclesiastes','song of songs':'songofsongs','song of solomon':'songofsongs','isaiah':'isaiah','jeremiah':'jeremiah','lamentations':'lamentations','ezekiel':'ezekiel','daniel':'daniel','hosea':'hosea','joel':'joel','amos':'amos','obadiah':'obadiah','jonah':'jonah','micah':'micah','nahum':'nahum','habakkuk':'habakkuk','zephaniah':'zephaniah','haggai':'haggai','zechariah':'zechariah','malachi':'malachi','matthew':'matthew','mark':'mark','luke':'luke','john':'john','acts':'acts','romans':'romans','1 corinthians':'1corinthians','2 corinthians':'2corinthians','galatians':'galatians','ephesians':'ephesians','philippians':'philippians','colossians':'colossians','1 thessalonians':'1thessalonians','2 thessalonians':'2thessalonians','1 timothy':'1timothy','2 timothy':'2timothy','titus':'titus','philemon':'philemon','hebrews':'hebrews','james':'james','1 peter':'1peter','2 peter':'2peter','1 john':'1john','2 john':'2john','3 john':'3john','jude':'jude','revelation':'revelation'}
cache={}
def chap(b,c):
    if b not in cache: cache[b]=json.load(open(D+b+'.json'))
    t=cache[b].get(str(c),{}).get('text','')
    p=re.split(r'<sup>(\d+)</sup>',t)
    return {int(p[i]):html.unescape(re.sub(r'<[^>]+>','',p[i+1])) for i in range(1,len(p),2)}
def norm(s): return re.sub(r'[^a-z0-9]+',' ',s.lower().replace('’',"'").replace('‘',"'")).strip()
bad=0;n=0
for (ch,ref,anchor,op,new) in E.EDITS:
    t=new if isinstance(new,str) else new[1]
    t=html.unescape(re.sub(r'<[^>]+>','',t))
    for m in re.finditer(r'“([^”]{12,})”[^“(]{0,40}?\(([^)]+)\)',t):
        q,cite=m.group(1),m.group(2)
        cite=cite.split(';')[0].strip()
        mm=re.match(r'(?:(\d?\s?[A-Za-z][A-Za-z ]*?)\s+)?(\d+):(\d+)(?:[–-](\d+))?$',cite)
        mv=re.match(r'vv?\.\s*(\d+)(?:[–-](\d+))?$',cite)
        if mm:
            bk=NAMES.get((mm.group(1) or '').strip().lower(),E.BOOK if not mm.group(1) else None)
            if not bk: continue
            c=int(mm.group(2)); a=int(mm.group(3)); z=int(mm.group(4) or a)
        elif mv: bk=E.BOOK; c=ch; a=int(mv.group(1)); z=int(mv.group(2) or a)
        else: continue
        V=chap(bk,c); txt=norm(' '.join(V.get(v,'') for v in range(a,z+1)))
        parts=[norm(x) for x in re.split(r'…|\.\.\.',q) if norm(x)]
        n+=1
        if not txt or not all(p in txt for p in parts):
            bad+=1; print(f'SUSPECT ch{ch} {ref}: “{q}” ({cite}) -> {bk} {c}:{a}-{z}: {txt[:200]}')
print(f'checked {n} cited quotes, {bad} suspect')
