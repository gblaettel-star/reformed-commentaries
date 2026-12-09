#!/usr/bin/env python3
"""apply.py EDITFILE [--dry]
EDITFILE is Python defining BOOK='matthew' and EDITS=[(chapter:int, ref:str, anchor:str, op, new), ...]
 ref: entry ref as show.py prints it (entities unescaped, e.g. 'vv. 5–6').
 anchor: text that occurs in exactly one <p>…</p> of that entry's commentary (raw HTML).
 op 'after'  : new = one or more complete '<p>…</p>' inserted after that paragraph.
 op 'append' : new = text appended inside that paragraph, before its </p> (start with a space).
 op 'replace': new = (old, replacement) replaced inside that paragraph; old must occur once in it."""
import json,sys,re,html,importlib.util
ROOT=__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'..','..'))
spec=importlib.util.spec_from_file_location('E',sys.argv[1]); E=importlib.util.module_from_spec(spec); spec.loader.exec_module(E)
P=f'{ROOT}/data/{E.BOOK}.json'
raw=open(P).read(); d=json.loads(raw)
for n,(ch,ref,anchor,op,new) in enumerate(E.EDITS):
    if op=='intro_replace':
        old,rep=new; ov=d['0']['overview']; assert ov.count(old)==1,(n,'intro old not found once',old)
        assert not any(b in re.sub(r'<[^>]+>','',rep) for b in ['"',"'",'--']),(n,'straight quote')
        d['0']['overview']=ov.replace(old,rep); continue
    es=[e for e in d[str(ch)]['verseByVerse'] if html.unescape(e.get('ref',''))==ref and not e.get('sectionBreak')]
    assert len(es)==1,(n,ch,ref,'entry not found')
    e=es[0]; c=e['commentary']
    paras=re.findall(r'<p>.*?</p>',c,re.S)
    hits=[p for p in paras if anchor in p]
    assert len(hits)==1,(n,ch,ref,anchor,f'{len(hits)} paragraphs match anchor')
    p=hits[0]; assert c.count(p)==1
    text=new if isinstance(new,str) else new[1]
    plain=re.sub(r'<[^>]+>','',text)
    for bad in ['"',"'"," - "," -- ",'--']:
        assert bad not in plain,(n,ch,ref,'straight quote or hyphen-dash',bad)
    if op=='after':
        assert new.startswith('<p>') and new.endswith('</p>'),(n,'after needs whole <p> blocks')
        c=c.replace(p,p+'\n'+new)
    elif op=='append': c=c.replace(p,p[:-4]+new+'</p>')
    elif op=='replace':
        old,rep=new; assert p.count(old)==1,(n,ch,ref,'replace old text not found once',old); c=c.replace(p,p.replace(old,rep))
    else: raise ValueError(op)
    for t in ('p','strong','em'):
        assert c.count(f'<{t}>')==c.count(f'</{t}>'),(n,ch,ref,'unbalanced',t)
    e['commentary']=c
print('ok',len(E.EDITS),'edits for',E.BOOK)
if '--dry' not in sys.argv:
    out=json.dumps(d,ensure_ascii=False,indent=2)
    if raw.endswith('\n'): out+='\n'
    open(P,'w').write(out); print('written')
